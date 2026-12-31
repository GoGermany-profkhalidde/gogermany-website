import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Globe,
  Headphones,
  Home,
  Layers,
  Mic,
  PenTool,
  Play,
  RotateCcw,
  ShieldCheck,
  Square,
  Timer,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  A1_PROVIDER_TRACKS,
  getA1ProviderExerciseIds,
  type A1TrackChoiceItem,
} from '../data/a1ProviderTracks';
import { getExamProviderSpec } from '../data/examProviders';
import type { PublicVisitorSummary } from '../types/account';
import type {
  ExamLevel,
  ExamProvider,
  ExerciseProgress,
  UiLanguage,
} from '../types/exam';
import { assignUniqueExerciseImages } from '../utils/exerciseImageLogic';
import { pickText, t } from '../utils/i18n';
import { BrandLogo } from './BrandLogo';
import { FooterVisitorBar } from './FooterVisitorBar';
import { OesdB2ModelTestsSection } from './oesdB2/OesdB2ModelTestsSection';
import { ExercisePreviewImage } from './shared/ExercisePreviewImage';

export type ProviderWorkspaceTab =
  | 'overview'
  | 'lesen'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen'
  | 'simulation';

interface ProviderWorkspaceScreenProps {
  level: ExamLevel;
  provider: Exclude<ExamProvider, 'telc'>;
  progressMap: Record<string, ExerciseProgress>;
  visitorSummary: PublicVisitorSummary;
  lang: UiLanguage;
  onChangeLang: (lang: UiLanguage) => void;
  onSaveProgress: (exerciseId: string, score: number, maxScore: number) => void;
  onBackToProviders: () => void;
  onGoHome: () => void;
  onOpenVisitorDetails: () => void;
  onOpenLearningCenter: () => void;
}

const TABS: {
  id: ProviderWorkspaceTab;
  labelDe: string;
  labelAr: string;
}[] = [
  { id: 'overview', labelDe: 'Übersicht', labelAr: 'نظرة عامة' },
  { id: 'lesen', labelDe: 'Lesen', labelAr: 'القراءة' },
  { id: 'hoeren', labelDe: 'Hören', labelAr: 'الاستماع' },
  { id: 'schreiben', labelDe: 'Schreiben', labelAr: 'الكتابة' },
  { id: 'sprechen', labelDe: 'Sprechen', labelAr: 'التحدث' },
  { id: 'simulation', labelDe: 'Modelltest & Simulation', labelAr: 'محاكاة الامتحان' },
];

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function speakTranscript(
  lines: { speaker: string; line: string }[],
  onEnd: () => void
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd();
    return;
  }
  window.speechSynthesis.cancel();
  const joined = lines.map((entry) => entry.line).join(' ... ');
  const utterance = new SpeechSynthesisUtterance(joined);
  utterance.lang = 'de-DE';
  utterance.rate = 0.92;
  utterance.onend = onEnd;
  utterance.onerror = onEnd;
  window.speechSynthesis.speak(utterance);
}

export function ProviderWorkspaceScreen({
  level,
  provider,
  progressMap,
  visitorSummary,
  lang,
  onChangeLang,
  onSaveProgress,
  onBackToProviders,
  onGoHome,
  onOpenVisitorDetails,
  onOpenLearningCenter,
}: ProviderWorkspaceScreenProps) {
  const spec = getExamProviderSpec(provider, level);
  const a1Dataset = level === 'A1' ? A1_PROVIDER_TRACKS[provider] : null;
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const [activeTab, setActiveTab] = useState<ProviderWorkspaceTab>('overview');

  // Reading interactive state: unitId -> { itemNumber -> selectedKey }
  const [readingAnswers, setReadingAnswers] = useState<Record<string, Record<number, string>>>({});
  const [readingChecked, setReadingChecked] = useState<Record<string, boolean>>({});

  // Listening interactive state
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, Record<number, string>>>({});
  const [listeningChecked, setListeningChecked] = useState<Record<string, boolean>>({});
  const [listeningReplays, setListeningReplays] = useState<Record<string, number>>({});
  const [playingUnitId, setPlayingUnitId] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState<Record<string, boolean>>({});

  // Writing interactive state
  const [formInputs, setFormInputs] = useState<Record<string, Record<string, string>>>({});
  const [messageInputs, setMessageInputs] = useState<Record<string, string>>({});
  const [writingChecked, setWritingChecked] = useState<Record<string, boolean>>({});
  const [showModelAnswer, setShowModelAnswer] = useState<Record<string, boolean>>({});

  // Speaking interactive state
  const [revealedSpeakingModels, setRevealedSpeakingModels] = useState<Record<string, boolean>>({});

  // Timed Simulation state
  const [simRunning, setSimRunning] = useState(false);
  const [simSecondsLeft, setSimSecondsLeft] = useState(
    (a1Dataset?.simulationDurationMinutes ?? spec.totalDurationMinutes) * 60
  );
  const [simAnswers, setSimAnswers] = useState<Record<string, string>>({});
  const [simSubmitted, setSimSubmitted] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveTab('overview');
    setSimRunning(false);
    setSimSubmitted(false);
    setSimAnswers({});
    setSimSecondsLeft((a1Dataset?.simulationDurationMinutes ?? spec.totalDurationMinutes) * 60);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingUnitId(null);
  }, [level, provider, a1Dataset?.simulationDurationMinutes, spec.totalDurationMinutes]);

  useEffect(() => {
    if (!simRunning) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }
    timerRef.current = window.setInterval(() => {
      setSimSecondsLeft((prev) => {
        if (prev <= 1) {
          setSimRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [simRunning]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const providerProgress = useMemo(() => {
    if (!a1Dataset) {
      return { completed: 0, total: spec.modules.length, rate: 0 };
    }
    const ids = getA1ProviderExerciseIds(provider);
    const completed = ids.filter((id) => progressMap[id]?.completed).length;
    return {
      completed,
      total: ids.length,
      rate: ids.length > 0 ? Math.round((completed / ids.length) * 100) : 0,
    };
  }, [a1Dataset, provider, progressMap, spec.modules.length]);

  // Combined simulation question bank strictly from THIS provider's A1 dataset
  const simulationItems = useMemo(() => {
    if (!a1Dataset) return [];
    const list: {
      key: string;
      section: string;
      contextTitle: string;
      contextLines: string[];
      item: A1TrackChoiceItem;
    }[] = [];
    for (const unit of a1Dataset.readingUnits) {
      for (const item of unit.items) {
        list.push({
          key: `${unit.id}-${item.number}`,
          section: unit.partLabel,
          contextTitle: unit.passageTitle,
          contextLines: unit.passageLines,
          item,
        });
      }
    }
    for (const unit of a1Dataset.listeningUnits) {
      for (const item of unit.items) {
        list.push({
          key: `${unit.id}-${item.number}`,
          section: unit.partLabel,
          contextTitle: unit.title,
          contextLines: unit.transcript.map((tLine) => `${tLine.speaker}: ${tLine.line}`),
          item,
        });
      }
    }
    return list;
  }, [a1Dataset]);

  const handleCheckReading = (unitId: string, items: A1TrackChoiceItem[]) => {
    const selected = readingAnswers[unitId] ?? {};
    const score = items.reduce(
      (sum, it) => sum + (selected[it.number] === it.correct ? 1 : 0),
      0
    );
    setReadingChecked((prev) => ({ ...prev, [unitId]: true }));
    onSaveProgress(unitId, score, items.length);
  };

  const handleCheckListening = (unitId: string, items: A1TrackChoiceItem[]) => {
    const selected = listeningAnswers[unitId] ?? {};
    const score = items.reduce(
      (sum, it) => sum + (selected[it.number] === it.correct ? 1 : 0),
      0
    );
    setListeningChecked((prev) => ({ ...prev, [unitId]: true }));
    onSaveProgress(unitId, score, items.length);
  };

  const handlePlayAudio = (
    unitId: string,
    maxReplays: number,
    transcript: { speaker: string; line: string }[]
  ) => {
    if (playingUnitId === unitId) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setPlayingUnitId(null);
      return;
    }
    const used = listeningReplays[unitId] ?? 0;
    if (used >= maxReplays) return;
    setListeningReplays((prev) => ({ ...prev, [unitId]: used + 1 }));
    setPlayingUnitId(unitId);
    speakTranscript(transcript, () => setPlayingUnitId(null));
  };

  const handleEvaluateWriting = (unitId: string) => {
    if (!a1Dataset) return;
    const unit = a1Dataset.writingUnits.find((u) => u.id === unitId);
    if (!unit) return;
    const fieldValues = formInputs[unitId] ?? {};
    const formScore = unit.formFields.reduce((sum, field) => {
      const actual = (fieldValues[field.key] ?? '').trim().toLowerCase();
      const expected = field.expected.trim().toLowerCase();
      return sum + (actual.length > 0 && (actual === expected || actual.includes(expected) || expected.includes(actual)) ? 1 : 0);
    }, 0);
    const msg = (messageInputs[unitId] ?? '').trim();
    const wordCount = msg ? msg.split(/\s+/).filter(Boolean).length : 0;
    const lowerMsg = msg.toLowerCase();
    const keywordHits = unit.expectedKeywords.filter((kw) =>
      lowerMsg.includes(kw.toLowerCase())
    ).length;
    const msgScore =
      (wordCount >= unit.minWords ? 2 : wordCount >= Math.floor(unit.minWords * 0.6) ? 1 : 0) +
      Math.min(3, keywordHits);
    const total = formScore + msgScore;
    const maxScore = unit.formFields.length + 5;
    setWritingChecked((prev) => ({ ...prev, [unitId]: true }));
    onSaveProgress(unitId, total, maxScore);
  };

  const handleSubmitSimulation = () => {
    if (!a1Dataset || simulationItems.length === 0) return;
    setSimRunning(false);
    setSimSubmitted(true);
    const score = simulationItems.reduce(
      (sum, entry) => sum + (simAnswers[entry.key] === entry.item.correct ? 1 : 0),
      0
    );
    onSaveProgress(a1Dataset.simulationId, score, simulationItems.length);
  };

  const providerTitle =
    provider === 'goethe' ? `Goethe-Zertifikat ${level}` : `ÖSD ${level}`;

  const uniqueModuleImages = useMemo(
    () =>
      assignUniqueExerciseImages([
        { id: 'lesen', title: `${spec.shortName} Lesen`, skill: 'lesen' },
        { id: 'hoeren', title: `${spec.shortName} Hören`, skill: 'hoeren' },
        { id: 'schreiben', title: `${spec.shortName} Schreiben`, skill: 'schreiben' },
        { id: 'sprechen', title: `${spec.shortName} Sprechen`, skill: 'sprechen' },
        {
          id: 'simulation',
          title: `${spec.shortName} Simulation`,
          skill: provider === 'goethe' ? 'goethe' : 'modelltest',
        },
      ]),
    [spec.shortName, provider]
  );

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F8FAFC] text-slate-900">
      <div>
        {/* Midnight Navy Top Header */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426]/95 text-white backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onGoHome}
                className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
              >
                <BrandLogo variant="dark" showSubtitle size="sm" />
              </button>
              <span className="hidden md:inline-block h-5 w-px bg-white/15" aria-hidden="true" />
              <span className="hidden md:inline-block text-xs font-bold uppercase tracking-wider text-[#FBBF24] whitespace-nowrap">
                {providerTitle}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                data-testid="back-to-providers-btn"
                aria-label={t(lang, 'changeProvider')}
                onClick={onBackToProviders}
                className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 sm:px-3 text-xs font-semibold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <BackIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t(lang, 'changeProvider')}</span>
              </button>

              <button
                type="button"
                onClick={() => onChangeLang(lang === 'de' ? 'ar' : 'de')}
                aria-label="Sprache wechseln"
                data-testid="lang-toggle-btn"
                className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 sm:px-3 text-xs font-bold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <Globe className="hidden sm:block h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>{lang === 'de' ? 'العربية' : 'Deutsch'}</span>
              </button>

              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 sm:px-3 text-xs font-semibold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <Home className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">{t(lang, 'home')}</span>
              </button>

              <button
                type="button"
                onClick={onOpenLearningCenter}
                data-testid="open-learning-center-btn"
                aria-label="Deutsch-Lernzentrum | مركز تعلم اللغة الألمانية"
                className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-[#FBBF24]/60 bg-[#C81E1E] px-2.5 sm:px-3 text-xs font-bold text-white transition-colors hover:bg-[#DC2626] whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                <span className="sm:hidden">Lernzentrum</span>
                <span className="hidden sm:inline">Deutsch-Lernzentrum</span>
              </button>
            </div>
          </div>

          {/* Module Tabs for A1 Interactive Workspace */}
          {a1Dataset && (
            <div className="border-t border-white/10 bg-[#132240]">
              <nav
                aria-label={`${providerTitle} Module`}
                className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-3 py-2 sm:px-6 lg:px-8"
              >
                {TABS.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      data-testid={`provider-tab-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'bg-[#C81E1E] text-white shadow-xs'
                          : 'text-slate-200 hover:bg-white/10 hover:text-[#FBBF24]'
                      }`}
                    >
                      {lang === 'ar' ? tab.labelAr : tab.labelDe}
                    </button>
                  );
                })}
              </nav>
            </div>
          )}
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
          {/* Navy Hero Banner */}
          <section className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0F1B33] via-[#162647] to-[#1A2D54] p-6 sm:p-8 text-white shadow-sm">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'ar'
                      ? `مسار مستقل · ${providerTitle}`
                      : `Getrennte Prüfungsvorbereitung · ${providerTitle}`}
                  </span>
                </div>
                <h1
                  data-testid="provider-workspace-heading"
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
                >
                  {spec.officialName}
                </h1>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {pickText(lang, spec.passingRule)}
                </p>
                {a1Dataset && (
                  <p className="text-xs text-[#FBBF24]/90">
                    {pickText(lang, a1Dataset.badgeText)}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-5 rounded-xl border border-white/15 bg-[#0B1426]/60 px-5 py-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    {lang === 'ar' ? 'المدة' : 'Prüfungsdauer'}
                  </p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-white tabular-nums">
                    {spec.totalDurationMinutes} min
                  </p>
                </div>
                <div className="hidden sm:block h-8 w-px bg-white/15" aria-hidden="true" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    {lang === 'ar' ? 'التقدم' : 'Fortschritt'}
                  </p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-[#FBBF24] tabular-nums">
                    {providerProgress.completed}/{providerProgress.total} ({providerProgress.rate}%)
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FULL INTERACTIVE ÖSD B2 MODEL TESTS (TEST 1, TEST 2, TEST 3) */}
          {provider === 'oesd' && level === 'B2' && <OesdB2ModelTestsSection />}

          {/* Non-A1 Structural Preview (Admin only for Goethe/ÖSD A2 & C1) */}
          {!a1Dataset && !(provider === 'oesd' && level === 'B2') && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                <div>
                  <p className="font-bold">
                    {lang === 'ar'
                      ? `معاينة الهيكل الرسمي لـ ${providerTitle} (للمدير فقط)`
                      : `Admin-Strukturvorschau für ${providerTitle}`}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed">
                    {lang === 'ar'
                      ? 'هذا المستوى مغلق للطلاب حالياً. الهيكل الرسمي والأهداف التعليمية مسجلة هنا بشكل منفصل تماماً عن telc وبقية الجهات.'
                      : 'Dieses Niveau ist für Schüler aktuell gesperrt. Die offizielle Prüfungsstruktur und die Lernziele dieses Anbieters sind hier strikt getrennt hinterlegt.'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {spec.modules.map((mod) => (
                  <div
                    key={mod.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-bold text-slate-900">{pickText(lang, mod.label)}</h2>
                      <span className="font-mono text-xs font-semibold text-[#162647] tabular-nums">
                        {mod.durationMinutes} min · {mod.maxPoints} Pkt.
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {pickText(lang, mod.description)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* FULL INTERACTIVE A1 WORKSPACE (Goethe A1 & ÖSD A1) */}
          {a1Dataset && activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Official Exam Structure Cards */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[#162647]">
                    {lang === 'ar'
                      ? `الأقسام الرسمية لامتحان ${providerTitle}`
                      : `Offizielle Prüfungsstruktur – ${providerTitle}`}
                  </h2>
                  <span className="text-xs font-semibold text-slate-500">
                    {spec.includesSprachbausteine
                      ? 'Inkl. Sprachbausteine'
                      : lang === 'ar'
                        ? 'بدون قسم Sprachbausteine مستقل'
                        : 'Kein separater Teil Sprachbausteine'}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {spec.modules.map((mod) => (
                    <div
                      key={mod.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900">{pickText(lang, mod.label)}</span>
                        <span className="font-mono text-xs font-semibold text-[#C81E1E] tabular-nums">
                          {mod.durationMinutes} min · {mod.maxPoints} Pkt.
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {pickText(lang, mod.description)}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 border-t border-slate-100 pt-3">
                  {pickText(lang, a1Dataset.badgeText)}
                </p>
              </section>

              {/* Direct Module Launch Cards */}
              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    tab: 'lesen' as ProviderWorkspaceTab,
                    skill: 'lesen',
                    icon: <BookOpen className="h-4 w-4 text-[#C81E1E]" />,
                    title: `${spec.shortName} Lesen`,
                    count: `${a1Dataset.readingUnits.length} ${lang === 'ar' ? 'وحدات' : 'Übungsteile'}`,
                    done: a1Dataset.readingUnits.filter((u) => progressMap[u.id]?.completed).length,
                    total: a1Dataset.readingUnits.length,
                  },
                  {
                    tab: 'hoeren' as ProviderWorkspaceTab,
                    skill: 'hoeren',
                    icon: <Headphones className="h-4 w-4 text-[#C81E1E]" />,
                    title: `${spec.shortName} Hören`,
                    count: `${a1Dataset.listeningUnits.length} ${lang === 'ar' ? 'وحدات صوتية' : 'Hörteile'}`,
                    done: a1Dataset.listeningUnits.filter((u) => progressMap[u.id]?.completed).length,
                    total: a1Dataset.listeningUnits.length,
                  },
                  {
                    tab: 'schreiben' as ProviderWorkspaceTab,
                    skill: 'schreiben',
                    icon: <PenTool className="h-4 w-4 text-[#C81E1E]" />,
                    title: `${spec.shortName} Schreiben`,
                    count: `${a1Dataset.writingUnits.length} ${lang === 'ar' ? 'مهام كتابية' : 'Schreibaufgabe'}`,
                    done: a1Dataset.writingUnits.filter((u) => progressMap[u.id]?.completed).length,
                    total: a1Dataset.writingUnits.length,
                  },
                  {
                    tab: 'sprechen' as ProviderWorkspaceTab,
                    skill: 'sprechen',
                    icon: <Mic className="h-4 w-4 text-[#C81E1E]" />,
                    title: `${spec.shortName} Sprechen`,
                    count: `${a1Dataset.speakingUnits[0]?.parts.length ?? 3} ${lang === 'ar' ? 'أجزاء' : 'Prüfungsteile'}`,
                    done: a1Dataset.speakingUnits.filter((u) => progressMap[u.id]?.completed).length,
                    total: a1Dataset.speakingUnits.length,
                  },
                  {
                    tab: 'simulation' as ProviderWorkspaceTab,
                    skill: provider === 'goethe' ? 'goethe' : 'modelltest',
                    icon: <Timer className="h-4 w-4 text-[#C81E1E]" />,
                    title: `${spec.shortName} Simulation`,
                    count: `${a1Dataset.simulationDurationMinutes} min · ${simulationItems.length} Aufgaben`,
                    done: progressMap[a1Dataset.simulationId]?.completed ? 1 : 0,
                    total: 1,
                  },
                ].map((card) => (
                  <article
                    key={card.tab}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#162647] hover:shadow-md"
                  >
                    <ExercisePreviewImage
                      title={card.title}
                      topic={card.count}
                      skill={card.skill}
                      resolvedImage={uniqueModuleImages[card.tab]}
                      accessBadge="free"
                      topLeftBadge={level}
                      isCompleted={card.total > 0 && card.done >= card.total}
                    />

                    <div className="flex flex-1 flex-col justify-between gap-3.5 p-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-[#162647]">
                            {card.icon}
                            <span>{card.count}</span>
                          </span>
                          <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                            {card.done}/{card.total}
                          </span>
                        </div>
                        <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647]">
                          {card.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        data-testid={`launch-module-${card.tab}`}
                        onClick={() => setActiveTab(card.tab)}
                        className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163B77] px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
                      >
                        <span>{lang === 'ar' ? 'ابدأ التدريب' : 'Übung starten'}</span>
                        <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </section>

              {/* Learning Goals */}
              {spec.learningGoals && spec.learningGoals.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#162647]">
                    <Layers className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                    <span>
                      {lang === 'ar'
                        ? `أهداف التعلم في ${providerTitle}`
                        : `Lernziele für ${providerTitle}`}
                    </span>
                  </div>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {spec.learningGoals.map((goal, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        <span>{pickText(lang, goal)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {/* LESEN TAB */}
          {a1Dataset && activeTab === 'lesen' && (
            <div className="space-y-6">
              {a1Dataset.readingUnits.map((unit) => {
                const selected = readingAnswers[unit.id] ?? {};
                const isChecked = readingChecked[unit.id] === true;
                const score = unit.items.reduce(
                  (sum, it) => sum + (selected[it.number] === it.correct ? 1 : 0),
                  0
                );
                return (
                  <article
                    key={unit.id}
                    data-testid={`reading-unit-${unit.id}`}
                    className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                          {spec.shortName} · {unit.partLabel}
                        </span>
                        <h2 className="mt-1 font-display text-xl font-bold text-[#162647]">
                          {unit.title}
                        </h2>
                        <p className="mt-1 text-xs text-slate-600">{unit.instructions}</p>
                      </div>
                      {progressMap[unit.id]?.completed && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {progressMap[unit.id].score}/{progressMap[unit.id].maxScore}
                          </span>
                        </span>
                      )}
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {unit.passageTitle}
                      </p>
                      {unit.passageLines.map((line, i) => (
                        <p key={i} className="text-sm leading-relaxed text-slate-800">
                          {line}
                        </p>
                      ))}
                    </div>

                    <div className="space-y-4">
                      {unit.items.map((item) => {
                        const chosen = selected[item.number];
                        const isCorrect = chosen === item.correct;
                        return (
                          <div
                            key={item.number}
                            className="rounded-xl border border-slate-200 p-4 space-y-3"
                          >
                            <p className="text-sm font-semibold text-slate-900">
                              {item.number}. {item.prompt}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {item.options.map((opt) => {
                                const isPicked = chosen === opt.key;
                                const showRight = isChecked && opt.key === item.correct;
                                const showWrong = isChecked && isPicked && opt.key !== item.correct;
                                return (
                                  <button
                                    key={opt.key}
                                    type="button"
                                    disabled={isChecked}
                                    data-testid={`choice-${unit.id}-${item.number}-${opt.key}`}
                                    onClick={() =>
                                      setReadingAnswers((prev) => ({
                                        ...prev,
                                        [unit.id]: { ...(prev[unit.id] ?? {}), [item.number]: opt.key },
                                      }))
                                    }
                                    className={`rounded-lg border px-4 py-2 text-xs font-semibold transition ${
                                      showRight
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                        : showWrong
                                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                                          : isPicked
                                            ? 'border-[#162647] bg-[#162647] text-white'
                                            : 'border-slate-200 bg-white text-slate-700 hover:border-[#162647]'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                );
                              })}
                            </div>
                            {isChecked && (
                              <div
                                className={`flex items-start gap-2 rounded-lg p-3 text-xs ${
                                  isCorrect
                                    ? 'bg-emerald-50 text-emerald-900'
                                    : 'bg-rose-50 text-rose-900'
                                }`}
                              >
                                {isCorrect ? (
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                ) : (
                                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                                )}
                                <span>{item.explanation}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      {!isChecked ? (
                        <button
                          type="button"
                          data-testid={`check-reading-${unit.id}`}
                          onClick={() => handleCheckReading(unit.id, unit.items)}
                          className="rounded-xl bg-[#C81E1E] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#A81818]"
                        >
                          {lang === 'ar' ? 'تصحيح الإجابات' : 'Antworten prüfen'}
                        </button>
                      ) : (
                        <div className="flex flex-wrap items-center gap-3">
                          <span
                            data-testid={`score-reading-${unit.id}`}
                            className="font-mono text-sm font-bold text-[#162647]"
                          >
                            Ergebnis: {score} / {unit.items.length} (
                            {Math.round((score / unit.items.length) * 100)}%)
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setReadingAnswers((prev) => ({ ...prev, [unit.id]: {} }));
                              setReadingChecked((prev) => ({ ...prev, [unit.id]: false }));
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t(lang, 'reset')}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* HÖREN TAB */}
          {a1Dataset && activeTab === 'hoeren' && (
            <div className="space-y-6">
              {a1Dataset.listeningUnits.map((unit) => {
                const selected = listeningAnswers[unit.id] ?? {};
                const isChecked = listeningChecked[unit.id] === true;
                const usedReplays = listeningReplays[unit.id] ?? 0;
                const remainingReplays = Math.max(0, unit.maxReplays - usedReplays);
                const isPlaying = playingUnitId === unit.id;
                const score = unit.items.reduce(
                  (sum, it) => sum + (selected[it.number] === it.correct ? 1 : 0),
                  0
                );

                return (
                  <article
                    key={unit.id}
                    data-testid={`listening-unit-${unit.id}`}
                    className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                          {spec.shortName} · {unit.partLabel}
                        </span>
                        <h2 className="mt-1 font-display text-xl font-bold text-[#162647]">
                          {unit.title}
                        </h2>
                        <p className="mt-1 text-xs text-slate-600">{unit.instructions}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 tabular-nums">
                        <Volume2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                        <span>
                          {lang === 'ar'
                            ? `مرات الاستماع المتبقية: ${remainingReplays}/${unit.maxReplays}`
                            : `Abspielen übrig: ${remainingReplays} von ${unit.maxReplays}`}
                        </span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-[#0F1B33] p-4 text-white">
                      <button
                        type="button"
                        disabled={!isPlaying && remainingReplays === 0}
                        data-testid={`play-audio-${unit.id}`}
                        onClick={() => handlePlayAudio(unit.id, unit.maxReplays, unit.transcript)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#C81E1E] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#A81818] disabled:cursor-not-allowed disabled:bg-slate-600"
                      >
                        {isPlaying ? (
                          <>
                            <Square className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{lang === 'ar' ? 'إيقاف الصوت' : 'Stoppen'}</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {lang === 'ar' ? 'تشغيل النص الصوتي' : 'Hörtext abspielen'}
                            </span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setShowTranscript((prev) => ({ ...prev, [unit.id]: !prev[unit.id] }))
                        }
                        className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-slate-100 hover:bg-white/20"
                      >
                        {showTranscript[unit.id]
                          ? lang === 'ar'
                            ? 'إخفاء النص'
                            : 'Transkript ausblenden'
                          : lang === 'ar'
                            ? 'عرض النص للتدريب'
                            : 'Transkript anzeigen (Lernhilfe)'}
                      </button>
                    </div>

                    {showTranscript[unit.id] && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-700">
                        {unit.transcript.map((line, i) => (
                          <p key={i}>
                            <strong className="text-[#162647]">{line.speaker}:</strong> {line.line}
                          </p>
                        ))}
                      </div>
                    )}

                    <div className="space-y-4">
                      {unit.items.map((item) => {
                        const chosen = selected[item.number];
                        const isCorrect = chosen === item.correct;
                        return (
                          <div
                            key={item.number}
                            className="rounded-xl border border-slate-200 p-4 space-y-3"
                          >
                            <p className="text-sm font-semibold text-slate-900">
                              {item.number}. {item.prompt}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {item.options.map((opt) => {
                                const isPicked = chosen === opt.key;
                                const showRight = isChecked && opt.key === item.correct;
                                const showWrong = isChecked && isPicked && opt.key !== item.correct;
                                return (
                                  <button
                                    key={opt.key}
                                    type="button"
                                    disabled={isChecked}
                                    onClick={() =>
                                      setListeningAnswers((prev) => ({
                                        ...prev,
                                        [unit.id]: { ...(prev[unit.id] ?? {}), [item.number]: opt.key },
                                      }))
                                    }
                                    className={`rounded-lg border px-4 py-2 text-xs font-semibold transition ${
                                      showRight
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                        : showWrong
                                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                                          : isPicked
                                            ? 'border-[#162647] bg-[#162647] text-white'
                                            : 'border-slate-200 bg-white text-slate-700 hover:border-[#162647]'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                );
                              })}
                            </div>
                            {isChecked && (
                              <div
                                className={`flex items-start gap-2 rounded-lg p-3 text-xs ${
                                  isCorrect
                                    ? 'bg-emerald-50 text-emerald-900'
                                    : 'bg-rose-50 text-rose-900'
                                }`}
                              >
                                {isCorrect ? (
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                ) : (
                                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                                )}
                                <span>{item.explanation}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                      {!isChecked ? (
                        <button
                          type="button"
                          onClick={() => handleCheckListening(unit.id, unit.items)}
                          className="rounded-xl bg-[#C81E1E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#A81818]"
                        >
                          {lang === 'ar' ? 'تصحيح الاستماع' : 'Hörverstehen prüfen'}
                        </button>
                      ) : (
                        <>
                          <span className="font-mono text-sm font-bold text-[#162647]">
                            Ergebnis: {score} / {unit.items.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setListeningAnswers((prev) => ({ ...prev, [unit.id]: {} }));
                              setListeningChecked((prev) => ({ ...prev, [unit.id]: false }));
                              setListeningReplays((prev) => ({ ...prev, [unit.id]: 0 }));
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t(lang, 'reset')}</span>
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* SCHREIBEN TAB */}
          {a1Dataset && activeTab === 'schreiben' && (
            <div className="space-y-6">
              {a1Dataset.writingUnits.map((unit) => {
                const values = formInputs[unit.id] ?? {};
                const msg = messageInputs[unit.id] ?? '';
                const wordCount = msg.trim() ? msg.trim().split(/\s+/).filter(Boolean).length : 0;
                const isChecked = writingChecked[unit.id] === true;
                return (
                  <article
                    key={unit.id}
                    data-testid={`writing-unit-${unit.id}`}
                    className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                          {spec.shortName} · Schreiben ({unit.durationMinutes} min)
                        </span>
                        <h2 className="mt-1 font-display text-xl font-bold text-[#162647]">
                          {unit.title}
                        </h2>
                      </div>
                    </div>

                    {/* Teil 1: Formular */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                      <div>
                        <h3 className="font-bold text-slate-900">{unit.formTitle}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {unit.formContext}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {unit.formFields.map((field) => {
                          const val = values[field.key] ?? '';
                          const matches =
                            val.trim().length > 0 &&
                            (val.trim().toLowerCase() === field.expected.trim().toLowerCase() ||
                              val.trim().toLowerCase().includes(field.expected.trim().toLowerCase()));
                          return (
                            <label key={field.key} className="block space-y-1">
                              <span className="text-xs font-semibold text-slate-700">
                                {field.label}
                              </span>
                              <input
                                type="text"
                                value={val}
                                placeholder={field.hint}
                                onChange={(e) =>
                                  setFormInputs((prev) => ({
                                    ...prev,
                                    [unit.id]: {
                                      ...(prev[unit.id] ?? {}),
                                      [field.key]: e.target.value,
                                    },
                                  }))
                                }
                                className={`w-full rounded-lg border px-3 py-2 text-sm outline-none ${
                                  isChecked
                                    ? matches
                                      ? 'border-emerald-500 bg-emerald-50'
                                      : 'border-rose-400 bg-rose-50'
                                    : 'border-slate-300 bg-white focus:border-[#162647]'
                                }`}
                              />
                              {isChecked && !matches && (
                                <span className="block text-[11px] font-medium text-rose-700">
                                  Lösung: {field.expected}
                                </span>
                              )}
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Teil 2: Kurznachricht */}
                    <div className="rounded-xl border border-slate-200 p-5 space-y-4">
                      <div>
                        <h3 className="font-bold text-slate-900">{unit.messageTitle}</h3>
                        <p className="mt-1 text-xs text-slate-600">{unit.messageScenario}</p>
                        <ul className="mt-2 list-disc ps-5 space-y-1 text-xs text-slate-700">
                          {unit.contentPoints.map((pt, i) => (
                            <li key={i}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <textarea
                          rows={6}
                          value={msg}
                          onChange={(e) =>
                            setMessageInputs((prev) => ({ ...prev, [unit.id]: e.target.value }))
                          }
                          placeholder="Schreiben Sie hier Ihre Nachricht auf Deutsch..."
                          className="w-full rounded-xl border border-slate-300 p-3.5 text-sm leading-relaxed text-slate-900 focus:border-[#162647] focus:outline-none"
                        />
                        <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                          <span>
                            Wörter: <strong>{wordCount}</strong> (Ziel: mind. {unit.minWords})
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleEvaluateWriting(unit.id)}
                        className="rounded-xl bg-[#C81E1E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#A81818]"
                      >
                        {lang === 'ar' ? 'تقييم Formular والرسالة' : 'Formular & Nachricht auswerten'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setShowModelAnswer((prev) => ({ ...prev, [unit.id]: !prev[unit.id] }))
                        }
                        className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        {showModelAnswer[unit.id]
                          ? lang === 'ar'
                            ? 'إخفاء الحل النموذجي'
                            : 'Musterlösung ausblenden'
                          : lang === 'ar'
                            ? 'عرض الحل النموذجي'
                            : 'Musterlösung anzeigen'}
                      </button>
                      {isChecked && progressMap[unit.id] && (
                        <span className="font-mono text-xs font-bold text-emerald-700">
                          Gespeichert: {progressMap[unit.id].score}/{progressMap[unit.id].maxScore} Pkt.
                        </span>
                      )}
                    </div>

                    {showModelAnswer[unit.id] && (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm whitespace-pre-line text-slate-800">
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                          Musterlösung ({spec.shortName})
                        </p>
                        {unit.modelAnswer}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* SPRECHEN TAB */}
          {a1Dataset && activeTab === 'sprechen' && (
            <div className="space-y-6">
              {a1Dataset.speakingUnits.map((unit) => (
                <article
                  key={unit.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                        {spec.shortName} · Sprechen (ca. {unit.durationMinutes} min)
                      </span>
                      <h2 className="mt-1 font-display text-xl font-bold text-[#162647]">
                        {unit.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSaveProgress(unit.id, 1, 1)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                        progressMap[unit.id]?.completed
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#162647] text-white hover:bg-[#1f3560]'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {progressMap[unit.id]?.completed
                          ? lang === 'ar'
                            ? 'تم التدريب ✓'
                            : 'Als geübt markiert ✓'
                          : lang === 'ar'
                            ? 'تأكيد إتمام التدريب'
                            : 'Als geübt markieren'}
                      </span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    {unit.parts.map((part) => {
                      const modelKey = `${unit.id}-p${part.partNumber}`;
                      return (
                        <div
                          key={part.partNumber}
                          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                        >
                          <div className="space-y-2">
                            <h3 className="font-bold text-[#162647]">{part.heading}</h3>
                            <p className="text-xs text-slate-600">{part.instructions}</p>
                            <ul className="space-y-1.5 pt-1">
                              {part.prompts.map((pr, idx) => (
                                <li
                                  key={idx}
                                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800"
                                >
                                  {pr}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedSpeakingModels((prev) => ({
                                  ...prev,
                                  [modelKey]: !prev[modelKey],
                                }))
                              }
                              className="text-xs font-bold text-[#C81E1E] hover:underline"
                            >
                              {revealedSpeakingModels[modelKey]
                                ? 'Beispiel ausblenden'
                                : 'Musterdialog anzeigen'}
                            </button>
                            {revealedSpeakingModels[modelKey] && (
                              <div className="mt-2 space-y-1 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-slate-800">
                                {part.modelLines.map((ml, idx) => (
                                  <p key={idx}>{ml}</p>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Redemittel */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
                    <h3 className="text-sm font-bold text-[#162647]">
                      Wichtige Redemittel für {spec.shortName}
                    </h3>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {unit.redemittel.map((group, idx) => (
                        <div key={idx} className="space-y-1.5">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                            {group.category}
                          </p>
                          <ul className="space-y-1 text-xs text-slate-700">
                            {group.phrases.map((ph, pIdx) => (
                              <li key={pIdx}>• {ph}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* SIMULATION TAB */}
          {a1Dataset && activeTab === 'simulation' && (
            <section
              data-testid="provider-simulation-panel"
              className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                    {spec.shortName} · Prüfungssimulation
                  </span>
                  <h2 className="mt-1 font-display text-xl font-bold text-[#162647]">
                    {a1Dataset.simulationTitle}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    {pickText(lang, a1Dataset.passingRule)}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#0F1B33] px-4 py-2 font-mono text-sm font-bold text-[#FBBF24] tabular-nums">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{formatTimer(simSecondsLeft)}</span>
                  </div>
                  {!simRunning && !simSubmitted && (
                    <button
                      type="button"
                      data-testid="start-simulation-btn"
                      onClick={() => setSimRunning(true)}
                      className="rounded-xl bg-[#C81E1E] px-4 py-2 text-xs font-bold text-white hover:bg-[#A81818]"
                    >
                      {lang === 'ar' ? 'بدء المؤقت' : 'Timer starten'}
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                {simulationItems.map((entry, idx) => {
                  const chosen = simAnswers[entry.key];
                  const isCorrect = chosen === entry.item.correct;
                  return (
                    <div
                      key={entry.key}
                      className="rounded-xl border border-slate-200 p-4 space-y-2.5"
                    >
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Aufgabe {idx + 1} · {entry.section} ({entry.contextTitle})
                      </div>
                      <p className="text-sm font-semibold text-slate-900">{entry.item.prompt}</p>
                      <div className="flex flex-wrap gap-2">
                        {entry.item.options.map((opt) => {
                          const isPicked = chosen === opt.key;
                          const showRight = simSubmitted && opt.key === entry.item.correct;
                          const showWrong = simSubmitted && isPicked && opt.key !== entry.item.correct;
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              disabled={simSubmitted}
                              onClick={() =>
                                setSimAnswers((prev) => ({ ...prev, [entry.key]: opt.key }))
                              }
                              className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${
                                showRight
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                  : showWrong
                                    ? 'border-rose-400 bg-rose-50 text-rose-900'
                                    : isPicked
                                      ? 'border-[#162647] bg-[#162647] text-white'
                                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#162647]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                      {simSubmitted && (
                        <p className={`text-xs ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {entry.item.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                {!simSubmitted ? (
                  <button
                    type="button"
                    data-testid="submit-simulation-btn"
                    onClick={handleSubmitSimulation}
                    className="rounded-xl bg-[#C81E1E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#A81818]"
                  >
                    {lang === 'ar' ? 'تسليم المحاكاة والتقييم' : 'Simulation abgeben & auswerten'}
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-4">
                    {(() => {
                      const score = simulationItems.reduce(
                        (sum, e) => sum + (simAnswers[e.key] === e.item.correct ? 1 : 0),
                        0
                      );
                      const pct =
                        simulationItems.length > 0
                          ? Math.round((score / simulationItems.length) * 100)
                          : 0;
                      const passed = pct >= 60;
                      return (
                        <span
                          className={`font-mono text-sm font-bold ${
                            passed ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {score}/{simulationItems.length} ({pct}%) —{' '}
                          {passed ? 'Bestanden (≥ 60 %)' : 'Noch nicht bestanden (< 60 %)'}
                        </span>
                      );
                    })()}
                    <button
                      type="button"
                      onClick={() => {
                        setSimAnswers({});
                        setSimSubmitted(false);
                        setSimRunning(false);
                        setSimSecondsLeft(a1Dataset.simulationDurationMinutes * 60);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t(lang, 'reset')}</span>
                    </button>
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      </div>

      <FooterVisitorBar
        variant="light"
        visitorSummary={visitorSummary}
        isAdmin={false}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />
    </div>
  );
}
