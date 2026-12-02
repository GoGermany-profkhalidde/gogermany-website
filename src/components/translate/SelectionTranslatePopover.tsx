import { BookOpen, Loader2, RefreshCw, Volume2, VolumeX, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  cacheSelectionTranslation,
  getCachedSelectionTranslation,
  useSelectionTranslate,
} from '../../hooks/useSelectionTranslate';
import { resolveApiUrl } from '../../utils/apiClient';
import {
  TRANSLATION_LANG_TABS,
  computePopoverPosition,
  getGermanArticleTone,
  isSingleWordOrShortPhrase,
  isTranslatableSelection,
  normalizeSelectedText,
  type ComputedPopoverPosition,
  type SelectionRectLike,
  type SelectionTranslationResult,
  type TranslationTargetLang,
} from '../../utils/selectionTranslateLogic';
import {
  speakGermanText,
  stopGermanSpeech,
} from '../learningCenter/LearningCenterSpeech';

interface ActiveSelectionState {
  text: string;
  anchorRect: SelectionRectLike;
  position: ComputedPopoverPosition;
}

const ESTIMATED_POPOVER_WIDTH = 350;
const ESTIMATED_POPOVER_HEIGHT = 270;

function isInsideIgnoredElement(node: Node | null): boolean {
  if (!node) return false;
  const el =
    node.nodeType === Node.ELEMENT_NODE
      ? (node as HTMLElement)
      : node.parentElement;
  if (!el) return false;

  if (el.closest('[data-selection-translate-popover="true"]')) return true;
  if (el.closest('input, textarea, select, [contenteditable="true"]')) return true;
  if (el.closest('button, nav, header, [role="button"], [role="tab"]')) return true;
  return false;
}

function getArticleBadgeClass(article?: string): string {
  const tone = getGermanArticleTone(article);
  if (tone === 'der') return 'bg-blue-100 text-blue-900 border-blue-300';
  if (tone === 'die') return 'bg-rose-100 text-rose-900 border-rose-300';
  if (tone === 'das') return 'bg-emerald-100 text-emerald-900 border-emerald-300';
  if (tone === 'plural') return 'bg-amber-100 text-amber-900 border-amber-300';
  return 'bg-slate-100 text-slate-800 border-slate-300';
}

export function SelectionTranslatePopover() {
  const { isEffectivelyActive, targetLang, setTargetLang } = useSelectionTranslate();

  const [selectionState, setSelectionState] = useState<ActiveSelectionState | null>(null);
  const [result, setResult] = useState<SelectionTranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [retryNonce, setRetryNonce] = useState(0);

  const popoverRef = useRef<HTMLDivElement | null>(null);
  const selectionDebounceRef = useRef<number | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const closePopover = useCallback((clearBrowserSelection = false) => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    stopGermanSpeech();
    setIsSpeaking(false);
    setSelectionState(null);
    setResult(null);
    setErrorMsg(null);
    setLoading(false);
    if (clearBrowserSelection && typeof window !== 'undefined') {
      try {
        window.getSelection()?.removeAllRanges();
      } catch {
        // ignore selection clear errors
      }
    }
  }, []);

  // Immediately close popover whenever paused during a real timed exam simulation
  useEffect(() => {
    if (!isEffectivelyActive && selectionState) {
      closePopover(false);
    }
  }, [isEffectivelyActive, selectionState, closePopover]);

  const inspectCurrentSelection = useCallback(() => {
    if (!isEffectivelyActive || typeof window === 'undefined') return;

    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      return;
    }

    if (
      isInsideIgnoredElement(sel.anchorNode) ||
      isInsideIgnoredElement(sel.focusNode)
    ) {
      return;
    }

    const rawText = sel.toString();
    if (!isTranslatableSelection(rawText)) {
      return;
    }

    const normalized = normalizeSelectedText(rawText);
    const range = sel.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    if (!rect || (rect.width === 0 && rect.height === 0)) {
      return;
    }

    const anchorRect: SelectionRectLike = {
      top: rect.top,
      bottom: rect.bottom,
      left: rect.left,
      width: rect.width,
    };

    const position = computePopoverPosition(
      anchorRect,
      { width: window.innerWidth, height: window.innerHeight },
      { width: ESTIMATED_POPOVER_WIDTH, height: ESTIMATED_POPOVER_HEIGHT }
    );

    setSelectionState((prev) => {
      if (
        prev &&
        prev.text === normalized &&
        Math.abs(prev.anchorRect.top - anchorRect.top) < 4 &&
        Math.abs(prev.anchorRect.left - anchorRect.left) < 4
      ) {
        return prev;
      }
      return { text: normalized, anchorRect, position };
    });
  }, [isEffectivelyActive]);

  useEffect(() => {
    if (!isEffectivelyActive) return;

    const scheduleInspect = (delayMs: number) => {
      if (selectionDebounceRef.current !== null) {
        window.clearTimeout(selectionDebounceRef.current);
      }
      selectionDebounceRef.current = window.setTimeout(() => {
        selectionDebounceRef.current = null;
        inspectCurrentSelection();
      }, delayMs);
    };

    const isTargetInsidePopover = (target: EventTarget | null): boolean => {
      if (target instanceof Element) {
        return Boolean(target.closest('[data-selection-translate-popover="true"]'));
      }
      if (target instanceof Node && target.parentElement) {
        return Boolean(
          target.parentElement.closest('[data-selection-translate-popover="true"]')
        );
      }
      return false;
    };

    const handleMouseUp = (event: MouseEvent) => {
      if (isTargetInsidePopover(event.target)) return;
      scheduleInspect(30);
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (isTargetInsidePopover(event.target)) return;
      scheduleInspect(160);
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePopover(true);
        return;
      }
      if (event.shiftKey) {
        scheduleInspect(60);
      }
    };

    const handleSelectionChange = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        return;
      }
      scheduleInspect(260);
    };

    const handlePointerDownOutside = (event: PointerEvent) => {
      if (isTargetInsidePopover(event.target)) return;
      setSelectionState((current) => {
        if (!current) return null;
        stopGermanSpeech();
        setIsSpeaking(false);
        return null;
      });
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('selectionchange', handleSelectionChange);
    document.addEventListener('pointerdown', handlePointerDownOutside, true);

    return () => {
      if (selectionDebounceRef.current !== null) {
        window.clearTimeout(selectionDebounceRef.current);
        selectionDebounceRef.current = null;
      }
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('selectionchange', handleSelectionChange);
      document.removeEventListener('pointerdown', handlePointerDownOutside, true);
    };
  }, [isEffectivelyActive, inspectCurrentSelection, closePopover]);

  useEffect(() => {
    if (!selectionState) return;
    const initialScrollY = window.scrollY;

    const handleScroll = () => {
      if (Math.abs(window.scrollY - initialScrollY) > 65) {
        closePopover(false);
      }
    };

    const handleResize = () => {
      setSelectionState((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          position: computePopoverPosition(
            prev.anchorRect,
            { width: window.innerWidth, height: window.innerHeight },
            { width: ESTIMATED_POPOVER_WIDTH, height: ESTIMATED_POPOVER_HEIGHT }
          ),
        };
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [selectionState, closePopover]);

  useEffect(() => {
    const text = selectionState?.text;
    if (!text || !isEffectivelyActive) return;

    const cached = getCachedSelectionTranslation(text, targetLang);
    if (cached) {
      setResult(cached);
      setErrorMsg(null);
      setLoading(false);
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setErrorMsg(null);
    setResult(null);

    const run = async () => {
      try {
        const res = await fetch(resolveApiUrl('/api/ai/translate-selection'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, targetLang }),
          signal: controller.signal,
        });
        const data = (await res.json().catch(() => ({}))) as {
          result?: SelectionTranslationResult;
          error?: string;
        };
        if (controller.signal.aborted) return;

        if (!res.ok || !data.result) {
          throw new Error(
            data.error ||
              'Übersetzung & Bedeutung konnte gerade nicht geladen werden. Bitte erneut versuchen.'
          );
        }

        cacheSelectionTranslation(data.result);
        setResult(data.result);
        setErrorMsg(null);
      } catch (err) {
        if (controller.signal.aborted) return;
        const msg =
          err instanceof Error && err.message
            ? err.message
            : 'Verbindungsfehler bei der Übersetzung.';
        setErrorMsg(msg);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void run();

    return () => {
      controller.abort();
    };
  }, [selectionState?.text, targetLang, isEffectivelyActive, retryNonce]);

  const handleSpeak = () => {
    if (!selectionState?.text) return;
    if (isSpeaking) {
      stopGermanSpeech();
      setIsSpeaking(false);
      return;
    }
    const started = speakGermanText(selectionState.text, {
      rate: 0.94,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
    if (started) {
      setIsSpeaking(true);
    }
  };

  if (!selectionState || !isEffectivelyActive) {
    return null;
  }

  const activeLangMeta =
    TRANSLATION_LANG_TABS.find((t) => t.code === targetLang) ?? TRANSLATION_LANG_TABS[0];
  const isShort = isSingleWordOrShortPhrase(selectionState.text);

  return (
    <div
      ref={popoverRef}
      role="dialog"
      aria-label="Markieren & Verstehen: Übersetzung und Bedeutung"
      data-testid="selection-translate-popover"
      data-selection-translate-popover="true"
      data-placement={selectionState.position.placement}
      style={{
        top: `${selectionState.position.top}px`,
        left: `${selectionState.position.left}px`,
        width: `min(350px, calc(100vw - 24px))`,
      }}
      className="fixed z-[85] overflow-hidden rounded-2xl border border-[#FBBF24]/60 bg-white text-slate-900 shadow-[0_18px_48px_rgba(11,20,38,0.42)] ring-1 ring-black/10 select-none"
    >
      {/* Top Bar: Markierter deutscher Text + 🔊 Vorlesen (de-DE) + ✕ Schließen */}
      <div className="bg-gradient-to-r from-[#0B1426] via-[#132240] to-[#162647] px-3.5 py-2.5 text-white">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#FBBF24]">
              🇩🇪 Markieren &amp; Verstehen
            </span>
            <p
              data-testid="selection-translate-source"
              dir="ltr"
              className="mt-0.5 max-h-14 overflow-y-auto text-xs sm:text-sm font-extrabold leading-snug text-white break-words"
            >
              „{selectionState.text}“
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-testid="selection-translate-speak-btn"
              onClick={handleSpeak}
              aria-label={
                isSpeaking
                  ? 'Vorlesen stoppen'
                  : 'Markierten Text auf Deutsch vorlesen'
              }
              title="Auf Deutsch vorlesen (de-DE)"
              className={
                isSpeaking
                  ? 'inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#C81E1E] text-white shadow-sm transition-colors hover:bg-[#A81818] cursor-pointer'
                  : 'inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#FBBF24] text-[#0B1426] shadow-sm transition-colors hover:bg-[#FDE047] cursor-pointer'
              }
            >
              {isSpeaking ? (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              data-testid="selection-translate-close-btn"
              onClick={() => closePopover(true)}
              aria-label="Fenster schließen"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-slate-200 transition-colors hover:bg-white/20 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Sprach-Tabs: 🇸🇦 العربية (Standard) und 🇫🇷 Français */}
      <div
        role="tablist"
        aria-label="Sprache für Übersetzung und Erklärung"
        className="grid grid-cols-2 gap-1 border-b border-slate-200 bg-slate-100 p-1.5"
      >
        {TRANSLATION_LANG_TABS.map((tab) => {
          const active = tab.code === targetLang;
          return (
            <button
              key={tab.code}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={`translate-tab-${tab.code}`}
              onClick={() => setTargetLang(tab.code as TranslationTargetLang)}
              className={
                active
                  ? 'rounded-lg bg-[#0F1B33] px-2.5 py-1.5 text-xs font-extrabold text-white shadow-sm transition-colors cursor-pointer'
                  : 'rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-600 transition-colors hover:bg-white hover:text-slate-900 cursor-pointer'
              }
            >
              <span aria-hidden="true" className="mr-1.5">
                {tab.flag}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Ergebnisbereich: 1) Übersetzung + 2) Bedeutung & Erklärung */}
      <div className="px-3.5 py-3 space-y-2.5">
        {loading && (
          <div
            data-testid="selection-translate-loading"
            className="flex items-center gap-2.5 py-2 text-xs font-semibold text-slate-600"
          >
            <Loader2 className="h-4 w-4 animate-spin text-[#C81E1E] shrink-0" aria-hidden="true" />
            <span>
              Lade Übersetzung &amp; Bedeutung ({activeLangMeta.label})…
            </span>
          </div>
        )}

        {!loading && errorMsg && (
          <div
            data-testid="selection-translate-error"
            className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-900 space-y-2"
          >
            <p className="font-semibold leading-snug">{errorMsg}</p>
            <button
              type="button"
              onClick={() => setRetryNonce((n) => n + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1E325C] cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
              <span>Erneut versuchen</span>
            </button>
          </div>
        )}

        {!loading && !errorMsg && result && (
          <div data-testid="selection-translate-result" className="space-y-2.5">
            {/* 1) Übersetzung */}
            <div
              dir={activeLangMeta.dir}
              className={
                activeLangMeta.dir === 'rtl'
                  ? 'rounded-xl border border-amber-200/90 bg-amber-50/75 px-3 py-2 text-right'
                  : 'rounded-xl border border-sky-200/90 bg-sky-50/75 px-3 py-2 text-left'
              }
            >
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {activeLangMeta.code === 'ar' ? 'الترجمة · Übersetzung' : 'Traduction · Übersetzung'}
              </span>
              <p
                data-testid="selection-translate-output"
                className="mt-0.5 text-sm sm:text-base font-extrabold leading-relaxed text-[#0F1B33] break-words"
              >
                {result.translation}
              </p>
            </div>

            {/* 2) Bedeutung & Erklärung (Artikel, Plural/Verbformen + klare Erklärung) */}
            <div
              data-testid="selection-translate-meaning-box"
              className="rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2.5 space-y-2"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#162647]">
                <BookOpen className="h-3 w-3 text-[#C81E1E] shrink-0" aria-hidden="true" />
                <span>
                  {activeLangMeta.code === 'ar'
                    ? 'Bedeutung & Erklärung · المعنى والشرح'
                    : 'Bedeutung & Erklärung · Sens & usage'}
                </span>
              </div>

              {(isShort || result.article || result.forms) &&
                (result.article || result.wordType || result.forms) && (
                  <div
                    data-testid="selection-translate-grammar-meta"
                    className="flex flex-wrap items-center gap-1.5 text-[11px]"
                  >
                    {result.article && (
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 font-extrabold ${getArticleBadgeClass(
                          result.article
                        )}`}
                      >
                        Artikel: {result.article}
                      </span>
                    )}
                    {result.wordType && (
                      <span className="inline-flex items-center rounded-md border border-slate-200 bg-white px-2 py-0.5 font-bold text-slate-700">
                        {result.wordType}
                      </span>
                    )}
                    {result.forms && (
                      <span className="inline-flex items-center rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-bold text-indigo-900">
                        {result.forms}
                      </span>
                    )}
                  </div>
                )}

              {result.meaningExplanation && (
                <p
                  data-testid="selection-translate-meaning"
                  dir={activeLangMeta.dir}
                  className={
                    activeLangMeta.dir === 'rtl'
                      ? 'text-right text-xs font-medium leading-relaxed text-slate-700'
                      : 'text-left text-xs font-medium leading-relaxed text-slate-700'
                  }
                >
                  {result.meaningExplanation}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
