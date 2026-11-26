import { BookOpen, Globe, Languages, Loader2, Square, Volume2, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CLOUD_RUN_TRANSLATION_ORIGIN,
  computeTooltipPosition,
  inferGermanGrammarHint,
  isSingleGermanWord,
  loadPersistedTranslationMap,
  lookupInstantGermanEntry,
  normalizeSelectedText,
  parseMyMemoryTranslation,
  persistTranslationEntry,
  resolveTranslationEndpointUrl,
  type SelectionTranslationResult,
  type TooltipPosition,
} from '../../utils/selectionTranslatorLogic';

type TranslatorStage = 'idle' | 'trigger' | 'panel';

interface SelectionRectSnapshot {
  top: number;
  bottom: number;
  left: number;
  right: number;
  width: number;
}

const MEMORY_TRANSLATION_CACHE = loadPersistedTranslationMap();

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

async function fetchDirectMyMemoryFallback(
  normalized: string,
  signal: AbortSignal
): Promise<SelectionTranslationResult | null> {
  try {
    const fetchPair = async (langpair: 'de|ar' | 'de|fr'): Promise<string> => {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        normalized
      )}&langpair=${encodeURIComponent(langpair)}`;
      const resp = await fetch(url, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal,
      });
      if (!resp.ok) return '';
      const json = (await resp.json().catch(() => null)) as unknown;
      return parseMyMemoryTranslation(json);
    };

    const [arabic, french] = await Promise.all([
      fetchPair('de|ar'),
      fetchPair('de|fr').catch(() => ''),
    ]);

    if (!arabic) return null;

    const single = isSingleGermanWord(normalized);
    const hint = single ? inferGermanGrammarHint(normalized) : {};
    return {
      original: normalized,
      arabic,
      french: french || normalized,
      isSingleWord: single,
      article: hint.article,
      grammarNoteDe: hint.grammarNoteDe,
      grammarNoteAr: hint.grammarNoteAr,
      source: 'fallback',
    };
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') {
      throw err;
    }
    return null;
  }
}

export function TextSelectionTranslator() {
  const [stage, setStage] = useState<TranslatorStage>('idle');
  const [selectedText, setSelectedText] = useState<string>('');
  const [selectedContext, setSelectedContext] = useState<string>('');
  const [triggerPos, setTriggerPos] = useState<TooltipPosition | null>(null);
  const [panelPos, setPanelPos] = useState<TooltipPosition | null>(null);
  const [result, setResult] = useState<SelectionTranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showFrench, setShowFrench] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const selectDebounceRef = useRef<number | null>(null);
  const autoTranslateTimerRef = useRef<number | null>(null);
  const stageRef = useRef<TranslatorStage>('idle');
  const selectedTextRef = useRef<string>('');
  const selectedContextRef = useRef<string>('');
  const selectionRectRef = useRef<SelectionRectSnapshot | null>(null);

  stageRef.current = stage;
  selectedTextRef.current = selectedText;
  selectedContextRef.current = selectedContext;

  const clearTimers = useCallback(() => {
    if (selectDebounceRef.current !== null) {
      window.clearTimeout(selectDebounceRef.current);
      selectDebounceRef.current = null;
    }
    if (autoTranslateTimerRef.current !== null) {
      window.clearTimeout(autoTranslateTimerRef.current);
      autoTranslateTimerRef.current = null;
    }
  }, []);

  const closePopup = useCallback(() => {
    clearTimers();
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    stageRef.current = 'idle';
    selectedTextRef.current = '';
    selectedContextRef.current = '';
    selectionRectRef.current = null;
    setSpeaking(false);
    setStage('idle');
    setSelectedText('');
    setSelectedContext('');
    setTriggerPos(null);
    setPanelPos(null);
    setResult(null);
    setLoading(false);
    setErrorMsg(null);
  }, [clearTimers]);

  const executeTranslation = useCallback(
    async (textToTranslate: string, contextText: string, rectSnapshot: SelectionRectSnapshot | null) => {
      const normalized = textToTranslate.trim();
      if (!normalized) return;

      if (autoTranslateTimerRef.current !== null) {
        window.clearTimeout(autoTranslateTimerRef.current);
        autoTranslateTimerRef.current = null;
      }

      if (rectSnapshot && typeof window !== 'undefined') {
        const tooltipWidth = Math.min(340, Math.max(260, window.innerWidth - 24));
        const nextPanelPos = computeTooltipPosition(
          rectSnapshot,
          { width: window.innerWidth, height: window.innerHeight },
          { width: tooltipWidth, height: 220 }
        );
        setPanelPos(nextPanelPos);
      }

      stageRef.current = 'panel';
      setStage('panel');
      setErrorMsg(null);

      const cacheKey = normalized.toLowerCase();

      // 1. Instant 0 ms localStorage / Map cache lookup (zero API calls)
      const cached = MEMORY_TRANSLATION_CACHE.get(cacheKey);
      if (cached) {
        setResult(cached);
        setLoading(false);
        setErrorMsg(null);
        return;
      }

      // 2. Instant 0 ms local DaF dictionary lookup (zero API calls for known words)
      const instant = lookupInstantGermanEntry(normalized);
      if (instant) {
        persistTranslationEntry(MEMORY_TRANSLATION_CACHE, cacheKey, instant);
        setResult(instant);
        setLoading(false);
        setErrorMsg(null);
        return;
      }

      // Show immediate morphological grammar hint while fetching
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

      if (abortRef.current) {
        abortRef.current.abort();
      }
      const controller = new AbortController();
      abortRef.current = controller;
      setLoading(true);

      // 3. Try GoGermany backend (gemini-2.5-flash + server-side MyMemory fallback)
      const primaryUrl = resolveTranslationEndpointUrl();
      const endpointsToTry = [primaryUrl];
      const cloudRunFallbackUrl = `${CLOUD_RUN_TRANSLATION_ORIGIN}/api/translate-selection`;
      if (primaryUrl !== cloudRunFallbackUrl && primaryUrl.startsWith('/')) {
        // Keep same-origin first; only fall through to MyMemory if local route fails
      }

      let resolvedResult: SelectionTranslationResult | null = null;

      for (const endpoint of endpointsToTry) {
        try {
          const resp = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: normalized, context: contextText }),
            signal: controller.signal,
          });

          if (!resp.ok) {
            continue;
          }

          const data = (await resp.json()) as {
            original?: string;
            arabic?: string;
            french?: string;
            isSingleWord?: boolean;
            wordType?: string;
            article?: string;
            grammarNoteDe?: string;
            grammarNoteAr?: string;
            provider?: 'gemini' | 'mymemory';
          };

          if (data.arabic && data.arabic.trim()) {
            resolvedResult = {
              original: data.original || normalized,
              arabic: data.arabic.trim(),
              french: (data.french || '').trim(),
              isSingleWord:
                typeof data.isSingleWord === 'boolean'
                  ? data.isSingleWord
                  : isSingleGermanWord(normalized),
              wordType: data.wordType,
              article: data.article,
              grammarNoteDe: data.grammarNoteDe,
              grammarNoteAr: data.grammarNoteAr,
              source: data.provider === 'mymemory' ? 'fallback' : 'ai',
            };
            break;
          }
        } catch (err) {
          if ((err as Error)?.name === 'AbortError') return;
        }
      }

      // 4. Guaranteed automatic client-side fallback via MyMemory API if backend quota/network failed
      if (!resolvedResult) {
        try {
          resolvedResult = await fetchDirectMyMemoryFallback(normalized, controller.signal);
        } catch (err) {
          if ((err as Error)?.name === 'AbortError') return;
        }
      }

      if (controller.signal.aborted) return;

      if (resolvedResult) {
        persistTranslationEntry(MEMORY_TRANSLATION_CACHE, cacheKey, resolvedResult);
        setResult(resolvedResult);
        setLoading(false);
        setErrorMsg(null);
      } else {
        setLoading(false);
        setErrorMsg(
          'Übersetzung kurzzeitig nicht erreichbar. Bitte erneut klicken. / تعذر تحميل الترجمة مؤقتاً.'
        );
      }
    },
    []
  );

  const captureFinishedSelection = useCallback(() => {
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

    const rawSelection = sel.toString().trim();
    const normalized = normalizeSelectedText(rawSelection);
    if (!normalized) return;

    const range = sel.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) return;

    const rectSnapshot: SelectionRectSnapshot = {
      top: rect.top,
      bottom: rect.bottom,
      left: rect.left,
      right: rect.right,
      width: rect.width,
    };

    const contextText = extractSurroundingContext(range);
    const nextTriggerPos = computeTooltipPosition(
      rectSnapshot,
      { width: window.innerWidth, height: window.innerHeight },
      { width: 210, height: 42 }
    );
    const tooltipWidth = Math.min(340, Math.max(260, window.innerWidth - 24));
    const nextPanelPos = computeTooltipPosition(
      rectSnapshot,
      { width: window.innerWidth, height: window.innerHeight },
      { width: tooltipWidth, height: 220 }
    );

    // Save selectedText immediately in React state + refs before browser selection collapses on click
    selectedTextRef.current = normalized;
    selectedContextRef.current = contextText;
    selectionRectRef.current = rectSnapshot;
    stageRef.current = 'trigger';

    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }

    setSelectedText(normalized);
    setSelectedContext(contextText);
    setTriggerPos(nextTriggerPos);
    setPanelPos(nextPanelPos);
    setResult(null);
    setLoading(false);
    setErrorMsg(null);
    setStage('trigger');

    // Start ONE single translation automatically after 400ms standstill (unless clicked earlier)
    if (autoTranslateTimerRef.current !== null) {
      window.clearTimeout(autoTranslateTimerRef.current);
    }
    autoTranslateTimerRef.current = window.setTimeout(() => {
      autoTranslateTimerRef.current = null;
      if (stageRef.current === 'trigger' && selectedTextRef.current === normalized) {
        void executeTranslation(normalized, contextText, rectSnapshot);
      }
    }, 400);
  }, [executeTranslation]);

  // Mount global listeners ONCE so completing one translation never tears down or blocks the next
  useEffect(() => {
    const scheduleAfterSelectionEnd = (delayMs: number) => {
      if (selectDebounceRef.current !== null) {
        window.clearTimeout(selectDebounceRef.current);
      }
      selectDebounceRef.current = window.setTimeout(() => {
        selectDebounceRef.current = null;
        captureFinishedSelection();
      }, delayMs);
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (containerRef.current && containerRef.current.contains(e.target as Node)) return;
      scheduleAfterSelectionEnd(300);
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (containerRef.current && containerRef.current.contains(e.target as Node)) return;
      scheduleAfterSelectionEnd(300);
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (containerRef.current && containerRef.current.contains(e.target as Node)) return;
      if (stageRef.current !== 'idle') {
        closePopup();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && stageRef.current !== 'idle') {
        closePopup();
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    document.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimers();
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('keydown', handleKeyDown);
      if (abortRef.current) {
        abortRef.current.abort();
        abortRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [captureFinishedSelection, clearTimers, closePopup]);

  const handleTriggerClick = () => {
    const text = selectedText || selectedTextRef.current;
    if (!text) return;
    void executeTranslation(text, selectedContext || selectedContextRef.current, selectionRectRef.current);
  };

  const handleSpeak = () => {
    const text = selectedText || selectedTextRef.current;
    if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const textToSpeak = result?.article ? `${result.article} ${text}` : text;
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

  if (stage === 'idle' || !selectedText) return null;

  // Stage 1: Compact floating button "🌐 Übersetzen / ترجمة" directly above selection
  if (stage === 'trigger' && triggerPos) {
    return (
      <div
        ref={containerRef}
        data-selection-translator="true"
        style={{
          position: 'fixed',
          top: `${triggerPos.top}px`,
          left: `${triggerPos.left}px`,
          zIndex: 99999,
        }}
      >
        <button
          type="button"
          data-testid="selection-translate-trigger"
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleTriggerClick}
          className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/80 bg-[#0B1426] px-3.5 py-2 text-xs font-extrabold text-white shadow-[0_12px_32px_rgba(0,0,0,0.55)] ring-1 ring-white/15 transition hover:border-[#FDE047] hover:bg-[#132242]"
        >
          <Globe className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
          <span dir="ltr">Übersetzen</span>
          <span aria-hidden="true" className="text-white/40">
            /
          </span>
          <span dir="rtl" className="text-[#FDE68A]">
            ترجمة
          </span>
        </button>
      </div>
    );
  }

  if (!panelPos) return null;

  // Stage 2: Full interactive translation popup (always z-index: 99999)
  return (
    <div
      ref={containerRef}
      data-selection-translator="true"
      data-testid="selection-translator-popup"
      role="dialog"
      aria-label="Übersetzen / ترجمة"
      style={{
        position: 'fixed',
        top: `${panelPos.top}px`,
        left: `${panelPos.left}px`,
        width: `${Math.min(340, Math.max(260, window.innerWidth - 24))}px`,
        zIndex: 99999,
      }}
      className="overflow-hidden rounded-2xl border border-[#FBBF24]/60 bg-[#0B1426] text-white shadow-[0_18px_48px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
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
            onMouseDown={(e) => e.preventDefault()}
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
            onMouseDown={(e) => e.preventDefault()}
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
            onMouseDown={(e) => e.preventDefault()}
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
            <span
              data-testid="translator-selected-text"
              className="font-display text-sm font-extrabold text-white break-words"
            >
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
          <div className="space-y-2">
            <p className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-amber-200">
              {errorMsg}
            </p>
            <button
              type="button"
              onClick={handleTriggerClick}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FBBF24] px-3 py-1.5 text-[11px] font-extrabold text-[#0B1426] hover:bg-[#FDE047]"
            >
              Erneut versuchen / إعادة المحاولة
            </button>
          </div>
        ) : (
          result && (
            <div className="space-y-2">
              {result.arabic && (
                <div
                  dir="rtl"
                  data-testid="translator-arabic-output"
                  className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-right"
                >
                  <div className="mb-0.5 text-[10px] font-bold text-emerald-300">العربية</div>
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
                  <div className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-300">
                    Français
                  </div>
                  <p className="text-xs font-semibold leading-relaxed text-slate-100">
                    {result.french}
                  </p>
                </div>
              )}

              {(result.grammarNoteDe || result.grammarNoteAr) && (
                <div className="space-y-1 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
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
