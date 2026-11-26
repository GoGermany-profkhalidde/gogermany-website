import { BookOpen, Languages, Loader2, Square, Volume2, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  computeTooltipPosition,
  inferGermanGrammarHint,
  isSingleGermanWord,
  lookupInstantGermanEntry,
  normalizeSelectedText,
  type SelectionTranslationResult,
  type TooltipPosition,
} from '../../utils/selectionTranslatorLogic';

const CLIENT_TRANSLATION_CACHE = new Map<string, SelectionTranslationResult>();

function isIgnoredSelectionTarget(node: Node | null): boolean {
  if (!node) return false;
  const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
  if (!el) return false;
  if (el.closest('[data-selection-translator="true"]')) return true;
  if (el.closest('input, textarea, select, [contenteditable="true"]')) return true;
  return false;
}

function extractSurroundingContext(range: Range): string {
  try {
    const containerText = range.commonAncestorContainer?.textContent || '';
    return containerText.replace(/\s+/g, ' ').trim().slice(0, 220);
  } catch {
    return '';
  }
}

export function TextSelectionTranslator() {
  const [selectedText, setSelectedText] = useState<string>('');
  const [position, setPosition] = useState<TooltipPosition | null>(null);
  const [result, setResult] = useState<SelectionTranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showFrench, setShowFrench] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const popupRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const debounceTimerRef = useRef<number | null>(null);
  const lastProcessedRef = useRef<string>('');

  const closePopup = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setSelectedText('');
    setPosition(null);
    setResult(null);
    setLoading(false);
    setErrorMsg(null);
    lastProcessedRef.current = '';
  }, []);

  const fetchTranslation = useCallback(async (normalized: string, context: string) => {
    const cacheKey = normalized.toLowerCase();
    const cached = CLIENT_TRANSLATION_CACHE.get(cacheKey);
    if (cached) {
      setResult(cached);
      setLoading(false);
      setErrorMsg(null);
      return;
    }

    const instant = lookupInstantGermanEntry(normalized);
    if (instant) {
      setResult(instant);
      CLIENT_TRANSLATION_CACHE.set(cacheKey, instant);
    } else {
      const hint = inferGermanGrammarHint(normalized);
      if (hint.grammarNoteDe || hint.article) {
        setResult({
          original: normalized,
          arabic: '',
          french: '',
          isSingleWord: isSingleGermanWord(normalized),
          article: hint.article,
          grammarNoteDe: hint.grammarNoteDe,
          grammarNoteAr: hint.grammarNoteAr,
          source: 'instant',
        });
      } else {
        setResult(null);
      }
    }

    // For instant single-word dictionary hits with no multi-word context ambiguity,
    // we already have Arabic + French + full grammar! Still enrich multi-word phrases
    // or words not in the instant dictionary via our server-side /api/translate-selection route.
    if (instant && isSingleGermanWord(normalized)) {
      setLoading(false);
      setErrorMsg(null);
      return;
    }

    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setErrorMsg(null);

    try {
      const resp = await fetch('/api/translate-selection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: normalized, context }),
        signal: controller.signal,
      });

      if (!resp.ok) {
        const errBody = (await resp.json().catch(() => null)) as { error?: string } | null;
        throw new Error(errBody?.error || 'Übersetzung momentan nicht verfügbar.');
      }

      const data = (await resp.json()) as {
        original: string;
        arabic: string;
        french: string;
        isSingleWord: boolean;
        wordType?: string;
        article?: string;
        grammarNoteDe?: string;
        grammarNoteAr?: string;
      };

      const aiResult: SelectionTranslationResult = {
        original: data.original || normalized,
        arabic: data.arabic,
        french: data.french,
        isSingleWord: Boolean(data.isSingleWord),
        wordType: data.wordType,
        article: data.article,
        grammarNoteDe: data.grammarNoteDe,
        grammarNoteAr: data.grammarNoteAr,
        source: 'ai',
      };

      CLIENT_TRANSLATION_CACHE.set(cacheKey, aiResult);
      setResult(aiResult);
      setLoading(false);
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return;
      setLoading(false);
      if (!instant) {
        setErrorMsg(
          err instanceof Error && err.message
            ? err.message
            : 'Übersetzung konnte gerade nicht geladen werden.'
        );
      }
    }
  }, []);

  const inspectCurrentSelection = useCallback(() => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
      return;
    }

    if (
      isIgnoredSelectionTarget(sel.anchorNode) ||
      isIgnoredSelectionTarget(sel.focusNode)
    ) {
      return;
    }

    const normalized = normalizeSelectedText(sel.toString());
    if (!normalized) return;

    const range = sel.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) return;

    const tooltipWidth = Math.min(340, Math.max(260, window.innerWidth - 24));
    const nextPos = computeTooltipPosition(
      {
        top: rect.top,
        bottom: rect.bottom,
        left: rect.left,
        right: rect.right,
        width: rect.width,
      },
      { width: window.innerWidth, height: window.innerHeight },
      { width: tooltipWidth, height: 210 }
    );

    setPosition(nextPos);
    setSelectedText(normalized);

    if (lastProcessedRef.current !== normalized.toLowerCase()) {
      lastProcessedRef.current = normalized.toLowerCase();
      const context = extractSurroundingContext(range);
      void fetchTranslation(normalized, context);
    }
  }, [fetchTranslation]);

  useEffect(() => {
    const scheduleInspect = (delayMs: number) => {
      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = window.setTimeout(() => {
        inspectCurrentSelection();
      }, delayMs);
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (popupRef.current && popupRef.current.contains(e.target as Node)) return;
      scheduleInspect(40);
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (popupRef.current && popupRef.current.contains(e.target as Node)) return;
      scheduleInspect(220);
    };

    const handleSelectionChange = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.toString().trim()) {
        // Keep popup open if user just clicked inside the popup (e.g. toggling French or Audio)
        return;
      }
      scheduleInspect(320);
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (popupRef.current && popupRef.current.contains(e.target as Node)) return;
      if (selectedText) {
        closePopup();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePopup();
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    document.addEventListener('selectionchange', handleSelectionChange);
    document.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
      }
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('selectionchange', handleSelectionChange);
      document.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('keydown', handleKeyDown);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [closePopup, inspectCurrentSelection, selectedText]);

  const handleSpeak = () => {
    if (!selectedText || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const textToSpeak = result?.article ? `${result.article} ${selectedText}` : selectedText;
    const utter = new SpeechSynthesisUtterance(textToSpeak);
    utter.lang = 'de-DE';
    utter.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const deVoice = voices.find((v) => v.lang.toLowerCase().startsWith('de'));
    if (deVoice) utter.voice = deVoice;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  if (!selectedText || !position) return null;

  return (
    <div
      ref={popupRef}
      data-selection-translator="true"
      data-testid="selection-translator-popup"
      role="dialog"
      aria-label="Übersetzen / ترجمة"
      style={{
        position: 'fixed',
        top: `${position.top}px`,
        left: `${position.left}px`,
        width: `${Math.min(340, Math.max(260, window.innerWidth - 24))}px`,
      }}
      className="z-[90] overflow-hidden rounded-2xl border border-[#FBBF24]/60 bg-[#0B1426] text-white shadow-[0_18px_48px_rgba(0,0,0,0.55)] ring-1 ring-white/10"
    >
      {/* Top German Flag Accent Strip */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#0B1426] via-[#C81E1E] to-[#FBBF24]"
      />

      {/* Popup Header */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5">
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FBBF24]">
          <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span dir="ltr">Übersetzen</span>
          <span aria-hidden="true" className="text-white/40">
            /
          </span>
          <span dir="rtl">ترجمة</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            data-testid="translator-speak-btn"
            onClick={handleSpeak}
            aria-label="Auf Deutsch vorlesen"
            title="Auf Deutsch vorlesen (de-DE)"
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
              speaking
                ? 'border-red-400/60 bg-red-500/20 text-red-200'
                : 'border-white/15 bg-white/10 text-emerald-300 hover:bg-white/15'
            }`}
          >
            {speaking ? (
              <Square className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3 w-3" aria-hidden="true" />
            )}
            <span>{speaking ? 'Stopp' : 'Vorlesen'}</span>
          </button>

          <button
            type="button"
            data-testid="translator-french-toggle"
            aria-pressed={showFrench}
            onClick={() => setShowFrench((prev) => !prev)}
            className={`rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
              showFrench
                ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
            }`}
          >
            FR
          </button>

          <button
            type="button"
            data-testid="translator-close-btn"
            onClick={closePopup}
            aria-label="Übersetzung schließen"
            className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-2.5 p-3.5 text-xs">
        {/* Selected German Phrase */}
        <div className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2">
          <div className="flex flex-wrap items-baseline gap-1.5">
            {result?.article && (
              <span className="font-mono text-[11px] font-extrabold uppercase text-[#FBBF24]">
                {result.article}
              </span>
            )}
            <span className="font-display text-sm font-extrabold text-white break-words">
              {selectedText}
            </span>
            {result?.wordType && (
              <span className="text-[11px] font-semibold text-slate-400">
                · {result.wordType}
              </span>
            )}
          </div>
        </div>

        {/* Translation Output */}
        {loading && !result?.arabic ? (
          <div className="flex items-center gap-2 py-2 text-slate-300">
            <Loader2 className="h-4 w-4 animate-spin text-[#FBBF24]" aria-hidden="true" />
            <span>Übersetze kontextgerecht… / جارٍ الترجمة…</span>
          </div>
        ) : errorMsg && !result?.arabic ? (
          <p className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-amber-200">
            {errorMsg}
          </p>
        ) : (
          result && (
            <div className="space-y-2">
              {result.arabic && (
                <div
                  dir="rtl"
                  data-testid="translator-arabic-output"
                  className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-right"
                >
                  <div className="text-[10px] font-bold text-emerald-300 mb-0.5">العربية</div>
                  <p className="text-sm font-extrabold leading-relaxed text-white">
                    {result.arabic}
                  </p>
                </div>
              )}

              {showFrench && result.french && (
                <div
                  dir="ltr"
                  data-testid="translator-french-output"
                  className="rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-2 text-left"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300 mb-0.5">
                    Français
                  </div>
                  <p className="text-xs font-semibold leading-relaxed text-slate-100">
                    {result.french}
                  </p>
                </div>
              )}

              {(result.grammarNoteDe || result.grammarNoteAr) && (
                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 space-y-1">
                  <div className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#FBBF24]">
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    <span>Grammatik &amp; Hinweis</span>
                  </div>
                  {result.grammarNoteDe && (
                    <p className="text-[11px] leading-relaxed text-slate-200">
                      {result.grammarNoteDe}
                    </p>
                  )}
                  {result.grammarNoteAr && (
                    <p dir="rtl" className="text-right text-[11px] leading-relaxed text-slate-300">
                      {result.grammarNoteAr}
                    </p>
                  )}
                </div>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}
