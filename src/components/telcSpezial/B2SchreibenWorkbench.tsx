import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Lightbulb,
  Loader2,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Settings,
  Sparkles,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LOGO_SRC } from '../BrandLogo';
import type { B2SchreibenAiEvaluation, B2SchreibenTopic } from '../../types/b2Schreiben';
import {
  B2_SCHREIBEN_SATZBAUSTEINE,
  B2_SCHREIBEN_TARGET_MAX_WORDS,
  B2_SCHREIBEN_TARGET_MIN_WORDS,
  B2_SCHREIBEN_TIMER_SECONDS,
  B2_SCHREIBEN_TRANSFER_TIPP,
  countGermanWords,
  formatCountdownMmSs,
  formatModelLetterBodyText,
  formatModelLetterFullText,
  GERMAN_UMLAUT_KEYS,
  getWordCountStatus,
  insertTextAtCursor,
} from '../../utils/b2SchreibenLogic';
import { resolveApiUrl } from '../../utils/apiClient';

interface B2SchreibenWorkbenchProps {
  topic: B2SchreibenTopic;
  totalTopics: number;
  draftText: string;
  onChangeDraft: (nextText: string) => void;
  onMarkCompleted: (topicId: string) => void;
  onBack: () => void;
  onNavigateTopic: (direction: 'prev' | 'next') => void;
  hasPrev: boolean;
  hasNext: boolean;
}

type EditorFontSize = 'sm' | 'md' | 'lg';

export function B2SchreibenWorkbench({
  topic,
  totalTopics,
  draftText,
  onChangeDraft,
  onMarkCompleted,
  onBack,
  onNavigateTopic,
  hasPrev,
  hasNext,
}: B2SchreibenWorkbenchProps) {
  const [isDark, setIsDark] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSituationAr, setShowSituationAr] = useState(false);
  const [showAufgabeAr, setShowAufgabeAr] = useState(false);
  const [showAllSatzbausteine, setShowAllSatzbausteine] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [confirmClearDraft, setConfirmClearDraft] = useState(false);
  const [editorFontSize, setEditorFontSize] = useState<EditorFontSize>('md');
  const [speechRate, setSpeechRate] = useState<0.85 | 1.0>(1.0);

  // 30-minute countdown timer
  const [secondsLeft, setSecondsLeft] = useState(B2_SCHREIBEN_TIMER_SECONDS);
  const [timerRunning, setTimerRunning] = useState(true);

  // Speech synthesis state
  const [speakingTag, setSpeakingTag] = useState<string | null>(null);

  // Model solution modal ("حل جاهز")
  const [showSolutionModal, setShowSolutionModal] = useState(false);
  const [solutionTab, setSolutionTab] = useState<'letter' | 'ideas'>('letter');
  const [copiedModel, setCopiedModel] = useState(false);

  // Gemini AI evaluation state
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<B2SchreibenAiEvaluation | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const aiResultRef = useRef<HTMLDivElement | null>(null);

  // Reset per-topic transient UI states when switching topics
  useEffect(() => {
    setSecondsLeft(B2_SCHREIBEN_TIMER_SECONDS);
    setTimerRunning(true);
    setShowSituationAr(false);
    setShowAufgabeAr(false);
    setShowSolutionModal(false);
    setAiError(null);
    setAiResult(null);
    setConfirmClearDraft(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingTag(null);
  }, [topic.id]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  // Stop speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const wordCount = useMemo(() => countGermanWords(draftText), [draftText]);
  const wordStatus = useMemo(() => getWordCountStatus(wordCount), [wordCount]);
  const modelFullText = useMemo(() => formatModelLetterFullText(topic), [topic]);
  const modelBodyWordCount = useMemo(
    () => countGermanWords(formatModelLetterBodyText(topic)),
    [topic]
  );

  const speakGerman = (tag: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingTag === tag) {
      window.speechSynthesis.cancel();
      setSpeakingTag(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = speechRate;
    const voices = window.speechSynthesis.getVoices();
    const deVoice = voices.find((v) => v.lang.toLowerCase().startsWith('de'));
    if (deVoice) utterance.voice = deVoice;
    utterance.onend = () => setSpeakingTag(null);
    utterance.onerror = () => setSpeakingTag(null);
    setSpeakingTag(tag);
    window.speechSynthesis.speak(utterance);
  };

  const handleInsertSnippet = (snippet: string) => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? draftText.length;
    const end = el?.selectionEnd ?? draftText.length;
    const { nextValue, nextCaret } = insertTextAtCursor(draftText, snippet, start, end);
    onChangeDraft(nextValue);
    window.requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(nextCaret, nextCaret);
      }
    });
  };

  const handleRunAiCorrection = async () => {
    setAiError(null);
    if (draftText.trim().length < 25) {
      setAiError(
        'Bitte schreiben Sie zuerst mindestens ein paar Sätze (mind. 25 Zeichen), bevor Sie die KI-Korrektur starten. / يرجى كتابة بضع جمل على الأقل قبل طلب تصحيح الذكاء الاصطناعي.'
      );
      return;
    }

    setAiLoading(true);
    try {
      const res = await fetch(resolveApiUrl('/api/ai/evaluate-b2-schreiben'), {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          topicId: topic.id,
          topicTitle: topic.title,
          offerTitle: topic.offerTitle,
          situationPromptDe: topic.situationPromptDe,
          guidePoints: topic.guidePoints.map((gp) => gp.textDe),
          studentText: draftText,
        }),
      });
      const payload = (await res.json().catch(() => ({}))) as {
        evaluation?: B2SchreibenAiEvaluation;
        error?: string;
      };
      if (!res.ok || !payload.evaluation) {
        setAiError(
          payload.error ||
            'Die KI-Korrektur konnte gerade nicht abgeschlossen werden. Bitte versuchen Sie es erneut.'
        );
        return;
      }
      setAiResult(payload.evaluation);
      onMarkCompleted(topic.id);
      window.setTimeout(() => {
        aiResultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } catch {
      setAiError(
        'Verbindung zum Korrektur-Server fehlgeschlagen. Bitte prüfen Sie Ihre Internetverbindung.'
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopyModel = async () => {
    try {
      await navigator.clipboard.writeText(modelFullText);
      setCopiedModel(true);
      window.setTimeout(() => setCopiedModel(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const fontSizeClass =
    editorFontSize === 'sm'
      ? 'text-sm leading-relaxed'
      : editorFontSize === 'lg'
        ? 'text-lg leading-loose'
        : 'text-[15px] leading-relaxed';

  // Explicit dual-theme palettes (zero !important overrides, high contrast in both light & dark)
  const shellBg = isDark
    ? 'bg-slate-950 text-slate-100 border-slate-800'
    : 'bg-[#F4F6FA] text-slate-900 border-slate-200';
  const headerBg = isDark
    ? 'bg-slate-900 border-slate-800'
    : 'bg-white border-slate-200/90';
  const cardBg = isDark
    ? 'bg-slate-900 border-slate-800'
    : 'bg-white border-slate-200/90 shadow-xs';
  const subCardBg = isDark
    ? 'bg-slate-800/70 border-slate-700/80'
    : 'bg-slate-50/90 border-slate-200/80';
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';
  const bodyText = isDark ? 'text-slate-200' : 'text-slate-700';

  return (
    <div
      data-testid="b2-schreiben-workbench"
      data-theme={isDark ? 'dark' : 'light'}
      className={`rounded-2xl border overflow-x-clip transition-colors ${shellBg}`}
    >
      {/* Top Workbench Header Bar */}
      <header
        className={`rounded-t-2xl flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b ${headerBg}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            data-testid="b2-sch-back-btn"
            aria-label="Zurück zur Themenübersicht"
            className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors shrink-0 ${
              isDark
                ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <img
            src={LOGO_SRC}
            alt="GoGermany – Deutsch lernen mit Prof. Khalid"
            data-testid="b2-sch-top-logo"
            className="w-9 h-9 rounded-full object-cover ring-2 ring-[#b45309] shrink-0"
          />

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base sm:text-lg font-extrabold tracking-tight truncate">
                {topic.title}
              </h2>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tracking-wider uppercase shrink-0 ${
                  isDark
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}
              >
                B2 · SCHREIBEN
              </span>
              <button
                type="button"
                onClick={onBack}
                data-testid="b2-sch-all-topics-btn"
                title="Alle 63 Beschwerdethemen anzeigen"
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums border transition-colors cursor-pointer ${
                  isDark
                    ? 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span>
                  {String(topic.topicNumber).padStart(2, '0')} / {totalTopics} · Alle Themen
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Header Controls: 30:00 Timer, Dark/Light Toggle, Settings */}
        <div className="flex items-center gap-2 relative">
          <button
            type="button"
            onClick={() => setTimerRunning((prev) => !prev)}
            data-testid="b2-sch-timer"
            title={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold tabular-nums transition-colors ${
              secondsLeft <= 300
                ? isDark
                  ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                  : 'border-rose-200 bg-rose-50 text-rose-700'
                : isDark
                  ? 'border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            <span>{formatCountdownMmSs(secondsLeft)}</span>
            {timerRunning ? (
              <Pause className="w-3 h-3 opacity-60" />
            ) : (
              <Play className="w-3 h-3 text-emerald-600" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            data-testid="b2-sch-theme-toggle"
            aria-label={isDark ? 'Hellen Modus aktivieren' : 'Dunklen Modus aktivieren'}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors ${
              isDark
                ? 'border-amber-400/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowSettings((prev) => !prev);
              setConfirmClearDraft(false);
            }}
            data-testid="b2-sch-settings-btn"
            aria-label="Einstellungen öffnen"
            className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors ${
              showSettings
                ? 'border-blue-500 bg-blue-600 text-white'
                : isDark
                  ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Settings Popover */}
          {showSettings && (
            <div
              data-testid="b2-sch-settings-popover"
              className={`absolute right-0 top-12 z-30 w-72 rounded-2xl border p-4 shadow-xl space-y-4 ${
                isDark
                  ? 'bg-slate-900 border-slate-700 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  Schreib-Einstellungen
                </span>
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className={`p-1 rounded-lg ${isDark ? 'hover:bg-slate-800' : 'hover:bg-slate-100'}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <div className={`text-xs font-semibold mb-1.5 ${mutedText}`}>
                  Schriftgröße im Editor
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['sm', 'md', 'lg'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setEditorFontSize(sz)}
                      className={`py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        editorFontSize === sz
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : isDark
                            ? 'bg-slate-800 border-slate-700 text-slate-300'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {sz === 'sm' ? 'Klein' : sz === 'md' ? 'Normal' : 'Groß'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className={`text-xs font-semibold mb-1.5 ${mutedText}`}>
                  Vorlese-Tempo (de-DE)
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {([0.85, 1.0] as const).map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setSpeechRate(rate)}
                      className={`py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        speechRate === rate
                          ? 'bg-blue-600 text-white border-blue-600'
                          : isDark
                            ? 'bg-slate-800 border-slate-700 text-slate-300'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {rate === 0.85 ? '0.85× Langsam' : '1.0× Normal'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSecondsLeft(B2_SCHREIBEN_TIMER_SECONDS);
                    setTimerRunning(true);
                    setShowSettings(false);
                  }}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    isDark
                      ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Timer auf 30:00 zurücksetzen
                </button>

                {!confirmClearDraft ? (
                  <button
                    type="button"
                    disabled={!draftText.trim()}
                    onClick={() => setConfirmClearDraft(true)}
                    className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 disabled:opacity-40 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Textentwurf leeren
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onChangeDraft('');
                        setAiResult(null);
                        setConfirmClearDraft(false);
                        setShowSettings(false);
                      }}
                      className="flex-1 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700"
                    >
                      Ja, löschen
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClearDraft(false)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                        isDark ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      Abbrechen
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Split-Screen Body */}
      <div
        className={`p-4 sm:p-5 grid gap-5 ${
          isFullscreen ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
        }`}
      >
        {/* LEFT COLUMN: Card 1 (SITUATION) + Card 2 (AUFGABE) */}
        {!isFullscreen && (
          <div className="lg:col-span-5 space-y-4">
            {/* CARD 1: SITUATION */}
            <section className={`rounded-2xl border overflow-hidden ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 pt-4 pb-3">
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] font-extrabold tracking-[0.14em] uppercase ${mutedText}`}>
                    SITUATION
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      speakGerman(
                        'situation',
                        `${topic.offerTitle}. ${topic.offerLinesDe.join(' ')} ${topic.situationPromptDe}`
                      )
                    }
                    title="Situation vorlesen (de-DE)"
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold border transition-colors ${
                      speakingTag === 'situation'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : isDark
                          ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {speakingTag === 'situation' ? (
                      <VolumeX className="w-3 h-3" />
                    ) : (
                      <Volume2 className="w-3 h-3" />
                    )}
                    <span>de-DE</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-emerald-600 text-white">
                    B2
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                      isDark
                        ? 'bg-slate-800 border-slate-700 text-slate-300'
                        : 'bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    {topic.categoryTagDe}
                  </span>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 space-y-3.5">
                {/* Original PDF Advertisement Box */}
                <div className={`rounded-xl border p-3.5 space-y-2 ${subCardBg}`}>
                  <div className="text-sm font-extrabold tracking-tight">
                    {topic.offerTitle}
                  </div>
                  <div className={`space-y-1.5 text-[13px] leading-relaxed ${bodyText}`}>
                    {topic.offerLinesDe.map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}
                  </div>
                </div>

                {/* Situation Prompt */}
                <p className={`text-sm leading-relaxed font-medium ${bodyText}`}>
                  {topic.situationPromptDe}
                </p>
              </div>

              {/* Expandable Arabic Translation Row: ترجمة النص */}
              <div
                className={`border-t ${
                  isDark ? 'border-slate-800 bg-slate-900/60' : 'border-slate-100 bg-slate-50/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setShowSituationAr((prev) => !prev)}
                  data-testid="b2-sch-toggle-situation-ar"
                  className={`w-full flex items-center justify-between px-4 sm:px-5 py-2.5 text-xs font-bold transition-colors ${
                    isDark ? 'hover:bg-slate-800/70 text-slate-300' : 'hover:bg-slate-100/80 text-slate-700'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-emerald-600">
                    {showSituationAr ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                    <span dir="rtl" lang="ar">
                      {showSituationAr ? 'إخفاء' : 'إظهار'}
                    </span>
                  </span>
                  <span dir="rtl" lang="ar" className="text-xs font-extrabold">
                    ترجمة النص
                  </span>
                </button>

                {showSituationAr && (
                  <div
                    dir="rtl"
                    lang="ar"
                    data-testid="b2-sch-situation-ar"
                    className={`px-4 sm:px-5 pb-4 pt-1 text-sm leading-relaxed ${
                      isDark ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    {topic.situationAr}
                  </div>
                )}
              </div>
            </section>

            {/* CARD 2: AUFGABE */}
            <section className={`rounded-2xl border overflow-hidden ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 pt-4 pb-3">
                <span className={`text-[11px] font-extrabold tracking-[0.14em] uppercase ${mutedText}`}>
                  AUFGABE
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tabular-nums border ${
                    isDark
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
                >
                  150–180 Wörter
                </span>
              </div>

              <div className="px-4 sm:px-5 pb-4 space-y-3">
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  Behandeln Sie entweder drei der folgenden Punkte oder zwei Punkte und einen
                  weiteren Aspekt Ihrer Wahl. Denken Sie an Betreff, Anrede und Schlussformel.
                </p>

                <ol className="space-y-2.5">
                  {topic.guidePoints.map((pt) => (
                    <li key={pt.number} className="flex items-start gap-2.5">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-extrabold shrink-0 mt-0.5">
                        {pt.number}
                      </span>
                      <span className={`text-sm leading-snug font-medium ${bodyText}`}>
                        {pt.textDe}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Expandable Arabic Task Translation + Tipps + Satzbausteine */}
              <div
                className={`border-t ${
                  isDark ? 'border-slate-800 bg-slate-900/60' : 'border-slate-100 bg-slate-50/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setShowAufgabeAr((prev) => !prev)}
                  data-testid="b2-sch-toggle-aufgabe-ar"
                  className={`w-full flex items-center justify-between px-4 sm:px-5 py-2.5 text-xs font-bold transition-colors ${
                    isDark ? 'hover:bg-slate-800/70 text-slate-300' : 'hover:bg-slate-100/80 text-slate-700'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-emerald-600">
                    {showAufgabeAr ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                    <span dir="rtl" lang="ar">
                      {showAufgabeAr ? 'إخفاء' : 'إظهار'}
                    </span>
                  </span>
                  <span dir="rtl" lang="ar" className="text-xs font-extrabold">
                    ترجمة المهمة
                  </span>
                </button>

                {showAufgabeAr && (
                  <div
                    data-testid="b2-sch-aufgabe-ar"
                    className="px-4 sm:px-5 pb-4 pt-1 space-y-3.5"
                  >
                    <p
                      dir="rtl"
                      lang="ar"
                      className={`text-xs leading-relaxed ${mutedText}`}
                    >
                      {topic.aufgabeAr}
                    </p>

                    <ol dir="rtl" lang="ar" className="space-y-1.5">
                      {topic.guidePoints.map((pt) => (
                        <li key={pt.number} className={`text-xs leading-relaxed ${bodyText}`}>
                          <span className="font-extrabold text-emerald-600 ml-1.5">
                            {pt.number}.
                          </span>
                          {pt.textAr}
                        </li>
                      ))}
                    </ol>

                    {/* PDF Tipp */}
                    <div
                      dir="rtl"
                      lang="ar"
                      className={`rounded-xl border p-3 text-xs leading-relaxed ${
                        isDark
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                          : 'bg-amber-50/90 border-amber-200 text-amber-900'
                      }`}
                    >
                      <div className="font-extrabold mb-1 flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                        <span>نصيحة للكتابة (Tipps):</span>
                      </div>
                      <p>{topic.tippAr}</p>
                    </div>

                    {/* Topic-specific Satzbaustein (clickable to insert!) */}
                    <div className={`rounded-xl border p-3 space-y-1.5 ${subCardBg}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">
                          Satzbaustein · Thema {String(topic.topicNumber).padStart(2, '0')}
                        </span>
                        <span dir="rtl" lang="ar" className={`text-[11px] font-bold ${mutedText}`}>
                          {topic.satzbausteinLabelAr}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-xs font-semibold ${bodyText}`}>
                          „{topic.satzbausteinDe}“
                        </p>
                        <button
                          type="button"
                          onClick={() => handleInsertSnippet(`${topic.satzbausteinDe} `)}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-600 text-white hover:bg-emerald-700 shrink-0"
                        >
                          + Einfügen
                        </button>
                      </div>
                    </div>

                    {/* Toggle all 14 PDF Schreibwerkstatt Satzbausteine */}
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowAllSatzbausteine((prev) => !prev)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${
                          isDark
                            ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                          <span>Schreibwerkstatt · Alle 14 Satzbausteine (PDF S. 4–6)</span>
                        </span>
                        {showAllSatzbausteine ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {showAllSatzbausteine && (
                        <div className="mt-2 space-y-2 max-h-72 overflow-y-auto pr-1">
                          <div className={`rounded-xl border p-2.5 text-xs ${subCardBg}`}>
                            <div className="font-extrabold text-blue-600 mb-1">
                              {B2_SCHREIBEN_TRANSFER_TIPP.titleDe}
                            </div>
                            <p className={`italic mb-1 ${bodyText}`}>
                              {B2_SCHREIBEN_TRANSFER_TIPP.exampleDe}
                            </p>
                            <p dir="rtl" lang="ar" className={mutedText}>
                              {B2_SCHREIBEN_TRANSFER_TIPP.tipAr}
                            </p>
                          </div>

                          {B2_SCHREIBEN_SATZBAUSTEINE.map((sb) => (
                            <div
                              key={sb.id}
                              className={`rounded-xl border p-2.5 flex items-start justify-between gap-2 ${subCardBg}`}
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                                  <span className={`text-[11px] font-bold ${mutedText}`}>
                                    {sb.questionDe}
                                  </span>
                                  <span
                                    dir="rtl"
                                    lang="ar"
                                    className="text-[10px] font-bold text-emerald-600"
                                  >
                                    ({sb.labelAr})
                                  </span>
                                </div>
                                <div className={`text-xs font-semibold ${bodyText}`}>
                                  {sb.templateDe}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleInsertSnippet(`${sb.templateDe} `)}
                                className={`px-2 py-1 rounded-lg text-[11px] font-bold border shrink-0 transition-colors ${
                                  isDark
                                    ? 'border-slate-600 bg-slate-700 text-slate-100 hover:bg-emerald-600'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-emerald-600 hover:text-white'
                                }`}
                              >
                                +
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>
        )}

        {/* RIGHT COLUMN: Writing Editor + Umlaut Bar + Live Word Counter + AI Evaluation */}
        <div className={isFullscreen ? 'col-span-1 space-y-4' : 'lg:col-span-7 space-y-4'}>
          <section className={`rounded-2xl border overflow-hidden flex flex-col ${cardBg}`}>
            {/* Editor Toolbar: Umlaut Bar (left) + Word Counter & Fullscreen (right) */}
            <div
              className={`flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b ${
                isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200/80 bg-slate-50/70'
              }`}
            >
              {/* German Umlaut Bar */}
              <div className="flex items-center gap-1.5 flex-wrap" aria-label="Deutsche Sonderzeichen">
                {GERMAN_UMLAUT_KEYS.map((char) => (
                  <button
                    key={char}
                    type="button"
                    data-testid={`b2-sch-umlaut-${char}`}
                    onClick={() => handleInsertSnippet(char)}
                    className={`w-8 h-8 rounded-lg border text-sm font-bold transition-colors ${
                      isDark
                        ? 'border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100 shadow-2xs'
                    }`}
                  >
                    {char}
                  </button>
                ))}
              </div>

              {/* Word Counter + Fullscreen Toggle */}
              <div className="flex items-center gap-2">
                <span
                  data-testid="b2-sch-word-counter"
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold tabular-nums border ${
                    wordStatus === 'optimal'
                      ? isDark
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : wordStatus === 'over-limit'
                        ? isDark
                          ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                        : isDark
                          ? 'bg-slate-800 text-slate-300 border-slate-700'
                          : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  <span>{wordCount}</span>
                  <span className="opacity-60">/</span>
                  <span>
                    {B2_SCHREIBEN_TARGET_MIN_WORDS}–{B2_SCHREIBEN_TARGET_MAX_WORDS}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => setIsFullscreen((prev) => !prev)}
                  data-testid="b2-sch-fullscreen-btn"
                  title={isFullscreen ? 'Split-Screen wiederherstellen' : 'Vollbild-Schreibmodus'}
                  aria-label={isFullscreen ? 'Vollbild verlassen' : 'Vollbild aktivieren'}
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors ${
                    isFullscreen
                      ? 'bg-blue-600 text-white border-blue-600'
                      : isDark
                        ? 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Clean Spacious Textarea */}
            <div className="p-4 sm:p-5 flex-1">
              <textarea
                ref={textareaRef}
                data-testid="b2-sch-editor"
                value={draftText}
                onChange={(e) => onChangeDraft(e.target.value)}
                placeholder="ابدأ في كتابة إجابتك هنا..."
                spellCheck={false}
                rows={isFullscreen ? 18 : 16}
                className={`w-full min-h-[380px] resize-y bg-transparent focus:outline-none placeholder:text-right ${fontSizeClass} ${
                  isDark
                    ? 'text-slate-100 placeholder:text-slate-500'
                    : 'text-slate-900 placeholder:text-slate-400'
                }`}
              />
            </div>

            {/* Subtle Word Progress Strip */}
            <div
              className={`px-4 sm:px-5 py-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] ${
                isDark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'
              }`}
            >
              <span>
                Struktur-Check: Betreff · Sehr geehrte Damen und Herren · 3–4 Leitpunkte · Mit
                freundlichen Grüßen
              </span>
              <span className="font-semibold">
                {wordStatus === 'optimal'
                  ? '✓ Optimale B2-Länge erreicht'
                  : wordStatus === 'over-limit'
                    ? 'Etwas über 180 Wörtern (prüfen)'
                    : wordStatus === 'too-short'
                      ? `Noch ${Math.max(0, B2_SCHREIBEN_TARGET_MIN_WORDS - wordCount)} Wörter bis 150`
                      : 'Automatisch gespeichert'}
              </span>
            </div>
          </section>

          {/* AI Error Banner */}
          {aiError && (
            <div
              data-testid="b2-sch-ai-error"
              className={`rounded-2xl border p-4 flex items-start gap-3 text-sm ${
                isDark
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-500" />
              <div className="flex-1">{aiError}</div>
              <button
                type="button"
                onClick={() => setAiError(null)}
                className="p-1 opacity-70 hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* AI Evaluation Results Card */}
          {aiResult && (
            <section
              ref={aiResultRef}
              data-testid="b2-sch-ai-result"
              className={`rounded-2xl border overflow-hidden ${cardBg}`}
            >
              <div className="px-5 py-4 bg-emerald-600 text-white flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-90">
                    telc Deutsch B2 · Schriftlicher Ausdruck (KI-Auswertung)
                  </div>
                  <div className="text-lg font-extrabold mt-0.5">{aiResult.levelBandDe}</div>
                  <div dir="rtl" lang="ar" className="text-xs opacity-95 mt-0.5">
                    {aiResult.levelBandAr}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black tabular-nums">
                    {aiResult.totalScore} / {aiResult.maxScore}
                  </div>
                  <div className="text-xs font-bold opacity-90">
                    {aiResult.percentage}% · {aiResult.wordCount} Wörter
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-5">
                {/* Formal Checks Strip */}
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Betreff', ok: aiResult.formalCheck.hasBetreff },
                    { label: 'Anrede', ok: aiResult.formalCheck.hasAnrede },
                    { label: 'Grußformel', ok: aiResult.formalCheck.hasGrussformel },
                    {
                      label: `Wortanzahl (${aiResult.wordCount})`,
                      ok: aiResult.formalCheck.wordCountInRange,
                    },
                  ].map((item) => (
                    <span
                      key={item.label}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${
                        item.ok
                          ? isDark
                            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : isDark
                            ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                            : 'bg-amber-50 border-amber-200 text-amber-800'
                      }`}
                    >
                      {item.ok ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5" />
                      )}
                      {item.label}
                    </span>
                  ))}
                </div>

                {/* 4 Official telc B2 Criteria */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {aiResult.criteria.map((c) => {
                    const pct = Math.round((c.score / c.maxScore) * 100);
                    return (
                      <div key={c.id} className={`rounded-xl border p-3.5 space-y-2 ${subCardBg}`}>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-xs font-extrabold">{c.labelDe}</div>
                            <div dir="rtl" lang="ar" className={`text-[11px] ${mutedText}`}>
                              {c.labelAr}
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded-md text-xs font-black bg-emerald-600 text-white tabular-nums shrink-0">
                            {c.grade} · {c.score}/{c.maxScore}
                          </span>
                        </div>
                        <div
                          className={`h-1.5 rounded-full overflow-hidden ${
                            isDark ? 'bg-slate-700' : 'bg-slate-200'
                          }`}
                        >
                          <div
                            className="h-full bg-emerald-500 rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <p className={`text-xs leading-relaxed ${bodyText}`}>{c.commentDe}</p>
                        <p dir="rtl" lang="ar" className={`text-xs leading-relaxed ${mutedText}`}>
                          {c.commentAr}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Bilingual Summary */}
                <div className={`rounded-xl border p-4 space-y-2 ${subCardBg}`}>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
                    Gesamteinschätzung
                  </div>
                  <p className={`text-sm leading-relaxed ${bodyText}`}>{aiResult.summaryDe}</p>
                  <p dir="rtl" lang="ar" className={`text-sm leading-relaxed ${mutedText}`}>
                    {aiResult.summaryAr}
                  </p>
                </div>

                {/* Concrete Error Corrections */}
                {aiResult.corrections.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-rose-600">
                      Konkrete Fehlerkorrekturen ({aiResult.corrections.length})
                    </h3>
                    <div className="space-y-2">
                      {aiResult.corrections.map((err, idx) => (
                        <div
                          key={idx}
                          className={`rounded-xl border p-3 text-xs space-y-1.5 ${subCardBg}`}
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="line-through text-rose-600 font-semibold">
                              {err.original}
                            </span>
                            <span className={mutedText}>→</span>
                            <span className="text-emerald-600 font-extrabold">{err.corrected}</span>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-700'
                              }`}
                            >
                              {err.category}
                            </span>
                          </div>
                          <p className={bodyText}>{err.explanationDe}</p>
                          <p dir="rtl" lang="ar" className={mutedText}>
                            {err.explanationAr}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Improved B2 Version */}
                {aiResult.improvedVersionDe && (
                  <div className={`rounded-xl border p-4 space-y-2.5 ${subCardBg}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                        Verbesserte B2-Version Ihres Briefes
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => speakGerman('improved', aiResult.improvedVersionDe)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border ${
                            speakingTag === 'improved'
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : isDark
                                ? 'bg-slate-800 border-slate-700 text-slate-200'
                                : 'bg-white border-slate-200 text-slate-700'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Vorlesen
                        </button>
                      </div>
                    </div>
                    <p className={`text-sm whitespace-pre-line leading-relaxed ${bodyText}`}>
                      {aiResult.improvedVersionDe}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <footer
        className={`sticky bottom-0 z-20 rounded-b-2xl flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-t shadow-[0_-6px_20px_rgba(15,23,42,0.06)] ${headerBg}`}
      >
        {/* Left: تصحيح AI ✨ + حل جاهز */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={aiLoading}
            onClick={handleRunAiCorrection}
            data-testid="b2-sch-ai-correct-btn"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-sm disabled:opacity-60 transition-colors"
          >
            {aiLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span dir="rtl" lang="ar">
              {aiLoading ? 'جاري التصحيح...' : 'تصحيح AI ✨'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSolutionTab('letter');
              setShowSolutionModal(true);
            }}
            data-testid="b2-sch-solution-btn"
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-extrabold transition-colors ${
              isDark
                ? 'border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700'
                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 shadow-2xs'
            }`}
          >
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <span dir="rtl" lang="ar">
              حل جاهز
            </span>
          </button>
        </div>

        {/* Right: السابق + الموضوع التالي → */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => onNavigateTopic('prev')}
            data-testid="b2-sch-prev-btn"
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-bold disabled:opacity-40 transition-colors ${
              isDark
                ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span dir="rtl" lang="ar">
              السابق
            </span>
          </button>

          <button
            type="button"
            disabled={!hasNext}
            onClick={() => onNavigateTopic('next')}
            data-testid="b2-sch-next-btn"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-extrabold shadow-sm disabled:opacity-40 transition-colors"
          >
            <span dir="rtl" lang="ar">
              الموضوع التالي
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </footer>

      {/* Model Solution Modal ("حل جاهز") */}
      {showSolutionModal && (
        <div
          data-testid="b2-sch-solution-modal"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowSolutionModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-3xl max-h-[88vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {/* Modal Header */}
            <div
              className={`flex items-center justify-between gap-3 px-5 py-4 border-b ${
                isDark ? 'border-slate-800' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-emerald-600 text-white">
                    MUSTERLÖSUNG · B2
                  </span>
                  <span className={`text-xs font-bold ${mutedText}`}>
                    Thema {String(topic.topicNumber).padStart(2, '0')} · {topic.title}
                  </span>
                </div>
                <h3 dir="rtl" lang="ar" className="text-base font-extrabold mt-1">
                  الحل الجاهز · رسالة نموذجية كاملة وأفكار لكل نقطة
                </h3>
              </div>

              <button
                type="button"
                data-testid="b2-sch-close-solution-btn"
                onClick={() => setShowSolutionModal(false)}
                className={`p-2 rounded-xl border transition-colors ${
                  isDark
                    ? 'border-slate-700 bg-slate-800 hover:bg-slate-700'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Sub-Tabs */}
            <div
              className={`flex items-center gap-2 px-5 pt-3 border-b ${
                isDark ? 'border-slate-800' : 'border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => setSolutionTab('letter')}
                className={`px-4 py-2 text-xs font-extrabold border-b-2 transition-colors ${
                  solutionTab === 'letter'
                    ? 'border-emerald-600 text-emerald-600'
                    : `border-transparent ${mutedText}`
                }`}
              >
                Kompletter B2-Musterbrief ({modelBodyWordCount} Wörter)
              </button>
              <button
                type="button"
                onClick={() => setSolutionTab('ideas')}
                className={`px-4 py-2 text-xs font-extrabold border-b-2 transition-colors ${
                  solutionTab === 'ideas'
                    ? 'border-emerald-600 text-emerald-600'
                    : `border-transparent ${mutedText}`
                }`}
              >
                Antwortideen pro Punkt (PDF S. {topic.pdfPage + 1})
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-4">
              {solutionTab === 'letter' ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border ${
                        isDark
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      Brieftext: {modelBodyWordCount} Wörter (ohne Betreff, Anrede &amp; Gruß)
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        data-testid="b2-sch-speak-model-btn"
                        onClick={() => speakGerman('model', modelFullText)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                          speakingTag === 'model'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : isDark
                              ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {speakingTag === 'model' ? (
                          <VolumeX className="w-3.5 h-3.5" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                        <span>{speakingTag === 'model' ? 'Stoppen' : 'Vorlesen (de-DE)'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCopyModel}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                          isDark
                            ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {copiedModel ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedModel ? 'Kopiert!' : 'Kopieren'}</span>
                      </button>
                    </div>
                  </div>

                  <div className={`rounded-2xl border p-5 space-y-3.5 text-sm leading-relaxed ${subCardBg}`}>
                    <div className="font-extrabold">
                      Betreff: {topic.modelLetter.betreff}
                    </div>
                    <div className="font-semibold">{topic.modelLetter.anrede}</div>
                    {topic.modelLetter.bodyParagraphs.map((para, idx) => (
                      <p key={idx} className={bodyText}>
                        {para}
                      </p>
                    ))}
                    <div className="pt-1">
                      <div>{topic.modelLetter.grussformel}</div>
                      <div className="font-bold mt-1">{topic.modelLetter.signature}</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {topic.guidePoints.map((pt) => (
                    <div key={pt.number} className={`rounded-xl border p-4 space-y-1.5 ${subCardBg}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-extrabold">
                            {String(pt.number).padStart(2, '0')}
                          </span>
                          <span className="text-xs font-extrabold">{pt.textDe}</span>
                        </div>
                        <span dir="rtl" lang="ar" className="text-xs font-bold text-emerald-600">
                          {pt.labelAr}
                        </span>
                      </div>
                      <p className={`text-sm font-medium pl-8 ${bodyText}`}>
                        „{pt.sampleIdeaDe}“
                      </p>
                    </div>
                  ))}

                  <div className={`rounded-xl border p-4 space-y-1 ${subCardBg}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                        Satzbaustein zu diesem Thema
                      </span>
                      <span dir="rtl" lang="ar" className={`text-xs font-bold ${mutedText}`}>
                        {topic.satzbausteinLabelAr}
                      </span>
                    </div>
                    <p className={`text-sm font-bold ${bodyText}`}>{topic.satzbausteinDe}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
