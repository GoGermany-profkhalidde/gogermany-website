import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  EyeOff,
  GraduationCap,
  Pause,
  Play,
  RotateCcw,
  Star,
  StickyNote,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  EXAM_PROVIDER_META,
  getExamProviderGuide,
} from '../../data/learningCenter/examProvidersGuideData';
import type {
  BilingualDisplayMode,
  LearningCenterCategory,
  LearningCenterLevel,
  QuizModeFilter,
} from '../../types/learningCenter';
import { ALL_SKILL_LESSONS } from '../../utils/learningCenterQuiz';
import { speakGermanText } from './LearningCenterSpeech';
import { OesdB2ModelTestsSection } from '../oesdB2/OesdB2ModelTestsSection';

interface ExamProvidersHubViewProps {
  mode: 'pruefungsvorbereitung' | 'telc' | 'goethe' | 'oesd' | 'modellpruefungen';
  level: LearningCenterLevel;
  displayMode: BilingualDisplayMode;
  completedTopicIds: string[];
  favoriteIds: string[];
  notesByTopicId: Record<string, string>;
  onToggleComplete: (topicId: string) => void;
  onToggleFavorite: (itemId: string) => void;
  onSaveNote: (itemId: string, note: string) => void;
  onSelectCategory: (cat: LearningCenterCategory) => void;
  onStartQuiz: (mode: QuizModeFilter) => void;
}

const PROVIDERS: ('telc' | 'goethe' | 'oesd')[] = ['telc', 'goethe', 'oesd'];

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ExamProvidersHubView({
  mode,
  level,
  displayMode,
  completedTopicIds,
  favoriteIds,
  notesByTopicId,
  onToggleComplete,
  onToggleFavorite,
  onSaveNote,
  onSelectCategory,
  onStartQuiz,
}: ExamProvidersHubViewProps) {
  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';

  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, string>>({});
  const [showSolution, setShowSolution] = useState(false);
  const [noteOpenId, setNoteOpenId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  // Modellprüfungen simulator state
  const [simProvider, setSimProvider] = useState<'telc' | 'goethe' | 'oesd'>('telc');
  const [simResponse, setSimResponse] = useState('');
  const [simChecks, setSimChecks] = useState<Record<number, boolean>>({});
  const [timerSeconds, setTimerSeconds] = useState(20 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setPracticeAnswers({});
    setShowSolution(false);
    setNoteOpenId(null);
    setSimResponse('');
    setSimChecks({});
    setTimerRunning(false);
    setTimerSeconds(20 * 60);
  }, [mode, level, simProvider]);

  useEffect(() => {
    if (!timerRunning) return;
    const handle = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(handle);
  }, [timerRunning]);

  const openNoteEditor = (id: string) => {
    if (noteOpenId === id) {
      setNoteOpenId(null);
      return;
    }
    setNoteOpenId(id);
    setNoteDraft(notesByTopicId[id] ?? '');
    setNoteSavedToast(false);
  };

  const handleSaveNoteClick = (id: string) => {
    onSaveNote(id, noteDraft);
    setNoteSavedToast(true);
    window.setTimeout(() => setNoteSavedToast(false), 1800);
  };

  /* -------------------- 11. PRÜFUNGSVORBEREITUNG (OVERVIEW) -------------------- */
  if (mode === 'pruefungsvorbereitung') {
    const levelGuides = PROVIDERS.map((p) => getExamProviderGuide(p, level));
    const examTips = ALL_SKILL_LESSONS.filter(
      (l) => l.category === 'pruefungstipps' && l.level === level
    );

    return (
      <div className="space-y-6" data-testid="exam-prep-overview">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wide text-[#C81E1E]">
                Prüfungsbereich A1–C2 · Goethe-Institut · telc · ÖSD
              </p>
              <h2 className="text-xl font-bold text-slate-950">
                Prüfungsvorbereitung · Niveau {level}
              </h2>
              {showAr && (
                <p dir="rtl" lang="ar" className="text-sm text-slate-600">
                  التحضير الشامل لامتحانات telc و Goethe و ÖSD في مستوى {level} مع الهيكلة الرسمية، إدارة الوقت، ونماذج تطبيقية
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectCategory('modellpruefungen')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#162647] transition"
              >
                <GraduationCap className="h-4 w-4 text-[#FBBF24]" />
                <span>Modellprüfungen {level}</span>
              </button>
              <button
                type="button"
                onClick={() => onStartQuiz('mixed')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A61717] transition"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>Niveau-Test {level}</span>
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Hinweis zur Transparenz: Alle Prüfungsleitfäden orientieren sich sachlich an den offiziellen Formaten von telc, Goethe-Institut und ÖSD. Alle enthaltenen Übungs- und Modellaufgaben sind eigenständige GoGermany-Originalaufgaben.
          </p>
        </section>

        {/* 3 Provider Comparison Cards */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {levelGuides.map((guide) => {
            const meta = EXAM_PROVIDER_META[guide.provider];
            return (
              <article
                key={guide.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold uppercase tracking-wide text-[#C81E1E]">
                      {guide.provider.toUpperCase()} · {guide.level}
                    </span>
                    <span className="text-slate-500">
                      {guide.isModular ? 'Modular' : 'Gesamtprüfung'}
                    </span>
                  </div>

                  <div className="space-y-1">
                    {showDe && (
                      <h3 dir="ltr" lang="de" className="text-base font-bold text-slate-950">
                        {guide.officialNameDe}
                      </h3>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-sm font-semibold text-[#0B1426]">
                        {guide.officialNameAr}
                      </p>
                    )}
                  </div>

                  <p className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span>{guide.totalDurationDe}</span>
                  </p>

                  {showDe && (
                    <p dir="ltr" lang="de" className="text-xs text-slate-700 leading-relaxed">
                      {meta.highlightDe}
                    </p>
                  )}
                  {showAr && (
                    <p dir="rtl" lang="ar" className="text-xs text-slate-600 leading-relaxed">
                      {meta.highlightAr}
                    </p>
                  )}

                  <div className="rounded-xl bg-slate-50 p-3 space-y-1 text-xs text-slate-700">
                    <p className="font-semibold text-slate-900">Prüfungsteile ({guide.parts.length}):</p>
                    <ul className="space-y-0.5">
                      {guide.parts.map((part, idx) => (
                        <li key={idx} className="truncate">
                          • {part.partDe} ({part.durationDe})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  type="button"
                  data-testid={`open-provider-guide-${guide.provider}`}
                  onClick={() => onSelectCategory(guide.provider)}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#162647] transition"
                >
                  <span>Leitfaden & Modellaufgabe öffnen</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#FBBF24]" />
                </button>
              </article>
            );
          })}
        </div>

        {/* Integrated Prüfungstipps for active level */}
        {examTips.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-950">
                  Prüfungsstrategien & Tipps · Niveau {level}
                </h3>
                {showAr && (
                  <p dir="rtl" lang="ar" className="text-xs text-slate-600 mt-0.5">
                    استراتيجيات النجاح وإدارة الوقت لمستوى {level}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('pruefungstipps')}
                className="text-xs font-semibold text-[#C81E1E] hover:underline"
              >
                Komplette Lektion öffnen →
              </button>
            </div>
            {examTips.map((tip) => (
              <div key={tip.id} className="space-y-3">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {showDe && (
                    <p dir="ltr" lang="de" className="text-sm text-slate-800 leading-relaxed">
                      {tip.explanationDe}
                    </p>
                  )}
                  {showAr && (
                    <p dir="rtl" lang="ar" className="text-sm text-slate-700 leading-loose">
                      {tip.explanationAr}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                  {tip.keyPoints.map((kp, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1"
                    >
                      {showDe && (
                        <p dir="ltr" lang="de" className="text-xs font-medium text-slate-900">
                          {i + 1}. {kp.de}
                        </p>
                      )}
                      {showAr && (
                        <p dir="rtl" lang="ar" className="text-xs text-slate-700">
                          {kp.ar}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
    );
  }

  /* -------------------- 22. MODELLPRÜFUNGEN SIMULATOR -------------------- */
  if (mode === 'modellpruefungen') {
    const activeGuide = getExamProviderGuide(simProvider, level);
    const task = activeGuide.modelTask;
    const wordCount = simResponse.trim() ? simResponse.trim().split(/\s+/).length : 0;
    const checkedCount = Object.values(simChecks).filter(Boolean).length;

    return (
      <div className="space-y-6" data-testid="modellpruefungen-view">
        {level === 'B2' && simProvider === 'oesd' && <OesdB2ModelTestsSection />}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wide text-[#C81E1E]">
                Original GoGermany Modellprüfungen · Niveau {level}
              </p>
              <h2 className="text-xl font-bold text-slate-950">
                Prüfungssimulator ({simProvider.toUpperCase()} · {level})
              </h2>
              {showAr && (
                <p dir="rtl" lang="ar" className="text-sm text-slate-600">
                  نماذج امتحانات تدريبية أصلية من GoGermany مع مؤقت زمني، قائمة تقييم ذاتي، وحل نموذجي
                </p>
              )}
            </div>

            {/* Live Countdown Timer */}
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <Clock className="h-4 w-4 text-[#C81E1E]" />
              <span className="font-mono text-sm font-bold text-slate-950">
                {formatTimer(timerSeconds)}
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                className="rounded-md bg-[#0B1426] p-1.5 text-white hover:bg-[#162647]"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSeconds(20 * 60);
                }}
                aria-label="Timer zurücksetzen"
                className="rounded-md border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Provider Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap gap-2">
              {PROVIDERS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setSimProvider(p)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-bold transition ${
                    simProvider === p
                      ? 'border-[#0B1426] bg-[#0B1426] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {p === 'oesd' ? 'ÖSD' : p === 'goethe' ? 'Goethe-Zertifikat' : 'telc'} {level}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onStartQuiz('mixed')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C81E1E]/25 bg-[#C81E1E]/5 px-3 py-1.5 text-xs font-semibold text-[#C81E1E] hover:bg-[#C81E1E] hover:text-white transition"
            >
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Interaktiven Gesamt-Test {level} starten</span>
            </button>
          </div>
        </section>

        {/* Active Model Task */}
        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="border-b border-slate-100 pb-4 space-y-1">
            <p className="text-xs font-semibold text-[#C81E1E]">
              {activeGuide.officialNameDe} · {task.partLabelDe}
            </p>
            {showDe && (
              <h3 dir="ltr" lang="de" className="text-lg font-bold text-slate-950">
                {task.titleDe}
              </h3>
            )}
            {showAr && (
              <p dir="rtl" lang="ar" className="text-sm font-semibold text-slate-700">
                {task.titleAr}
              </p>
            )}
          </div>

          {/* Task Instructions */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {showDe && (
              <div dir="ltr" lang="de" className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                <p className="text-xs font-bold uppercase text-[#0B1426]">Aufgabenstellung</p>
                <p className="text-sm text-slate-800 leading-relaxed">{task.instructionsDe}</p>
                <div className="rounded-lg bg-white border border-slate-200 p-3 text-sm text-slate-900 whitespace-pre-line">
                  {task.promptTextDe}
                </div>
              </div>
            )}
            {showAr && (
              <div dir="rtl" lang="ar" className="rounded-xl border border-slate-200 bg-amber-50/40 p-4 space-y-2">
                <p className="text-xs font-bold text-[#0B1426]">شرح المهمة بالعربية</p>
                <p className="text-sm text-slate-800 leading-loose">{task.instructionsAr}</p>
              </div>
            )}
          </div>

          {/* Student Writing / Notes Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <label htmlFor="modell-response" className="font-bold text-slate-900">
                Deine Antwort / Stichpunkte (schriftlich oder zur Sprechvorbereitung)
              </label>
              <span className="font-semibold text-slate-600">{wordCount} Wörter</span>
            </div>
            <textarea
              id="modell-response"
              rows={6}
              value={simResponse}
              onChange={(e) => setSimResponse(e.target.value)}
              placeholder="Schreibe hier deine vollständige Prüfungsantwort oder deine Gliederung..."
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
            />
          </div>

          {/* Self-Evaluation Checklist */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold uppercase tracking-wide text-slate-900">
                Selbstkontrolle nach Prüfungskriterien ({checkedCount}/{task.evaluationChecklistDe.length})
              </h4>
              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#162647]"
              >
                {showSolution ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showSolution ? 'Musterlösung ausblenden' : 'Musterlösung anzeigen'}</span>
              </button>
            </div>
            <div className="space-y-2">
              {task.evaluationChecklistDe.map((item, idx) => (
                <label
                  key={idx}
                  className="flex items-start gap-2.5 text-xs text-slate-800 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(simChecks[idx])}
                    onChange={(e) =>
                      setSimChecks((prev) => ({ ...prev, [idx]: e.target.checked }))
                    }
                    className="mt-0.5 rounded border-slate-300 text-[#0B1426]"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Model Solution */}
          {showSolution && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase text-emerald-900">
                  Musterlösung (GoGermany) · الحل النموذجي
                </p>
                <button
                  type="button"
                  onClick={() => speakGermanText(task.modelSolutionDe)}
                  className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-white px-2.5 py-1 text-xs font-semibold text-emerald-900 hover:bg-emerald-50"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Anhören</span>
                </button>
              </div>
              {showDe && (
                <p
                  dir="ltr"
                  lang="de"
                  className="text-sm text-slate-900 whitespace-pre-line leading-relaxed"
                >
                  {task.modelSolutionDe}
                </p>
              )}
              {showAr && (
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-sm text-slate-700 whitespace-pre-line leading-loose border-t border-emerald-200/70 pt-2.5"
                >
                  {task.modelSolutionAr}
                </p>
              )}
            </div>
          )}
        </article>
      </div>
    );
  }

  /* -------------------- 12/13/14. DEDICATED PROVIDER GUIDE (telc / goethe / oesd) -------------------- */
  const guide = getExamProviderGuide(mode, level);
  const isCompleted = completedTopicIds.includes(guide.id);
  const isFavorite = favoriteIds.includes(guide.id);
  const hasNote = Boolean(notesByTopicId[guide.id]);

  return (
    <div className="space-y-6" data-testid={`exam-provider-view-${mode}`}>
      {mode === 'oesd' && level === 'B2' && <OesdB2ModelTestsSection />}
      <article className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        {/* Header */}
        <div className="border-b border-slate-200 bg-slate-50/80 px-5 py-4 sm:px-6 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 flex-1 min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-[#C81E1E]">
              {guide.provider === 'oesd' ? 'ÖSD' : guide.provider === 'goethe' ? 'Goethe-Institut' : 'telc'}{' '}
              · Niveau {guide.level} · {guide.isModular ? 'Modular ablegbar' : 'Gesamtprüfung'}
            </p>
            {showDe && (
              <h2 dir="ltr" lang="de" className="text-xl font-bold text-slate-950">
                {guide.officialNameDe}
              </h2>
            )}
            {showAr && (
              <p dir="rtl" lang="ar" className="text-base font-semibold text-slate-700">
                {guide.officialNameAr}
              </p>
            )}
            <p className="text-xs text-slate-600 flex items-center gap-1.5 pt-1">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              <span>Prüfungsdauer: {guide.totalDurationDe}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(guide.id)}
              aria-label="Als Favorit speichern"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                isFavorite
                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-amber-400'
              }`}
            >
              <Star className={`h-3.5 w-3.5 ${isFavorite ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span>{isFavorite ? 'Favorit' : 'Merken'}</span>
            </button>

            <button
              type="button"
              onClick={() => openNoteEditor(guide.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                hasNote || noteOpenId === guide.id
                  ? 'border-sky-300 bg-sky-50 text-sky-900'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#0B1426]'
              }`}
            >
              <StickyNote className="h-3.5 w-3.5" />
              <span>Notiz</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleComplete(guide.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                isCompleted
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-[#0B1426]'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{isCompleted ? 'Abgeschlossen' : 'Abschließen'}</span>
            </button>
          </div>
        </div>

        {/* Inline Personal Note Drawer */}
        {noteOpenId === guide.id && (
          <div className="border-b border-slate-200 bg-sky-50/40 px-5 py-4 sm:px-6 space-y-2">
            <label className="text-xs font-bold text-slate-900 block">
              Deine persönliche Prüfungsnotiz ({guide.officialNameDe})
            </label>
            <textarea
              rows={3}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Notiere hier deinen Prüfungstermin, schwierige Teile oder wichtige Redemittel..."
              className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-slate-900 focus:border-[#0B1426] focus:outline-none"
            />
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-emerald-700 font-semibold">
                {noteSavedToast ? 'Notiz gespeichert!' : ''}
              </span>
              <button
                type="button"
                onClick={() => handleSaveNoteClick(guide.id)}
                className="rounded-lg bg-[#0B1426] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#162647]"
              >
                Notiz speichern
              </button>
            </div>
          </div>
        )}

        <div className="p-5 sm:p-6 space-y-7">
          {/* Overview DE + AR */}
          <div
            className={`grid gap-4 ${
              displayMode === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {showDe && (
              <div dir="ltr" lang="de" className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
                <p className="text-xs font-bold uppercase text-[#0B1426]">Überblick & Prüfungsziel</p>
                <p className="text-sm text-slate-800 leading-relaxed">{guide.overviewDe}</p>
              </div>
            )}
            {showAr && (
              <div dir="rtl" lang="ar" className="rounded-xl border border-slate-200 bg-amber-50/40 p-4 space-y-1.5">
                <p className="text-xs font-bold text-[#0B1426]">نظرة عامة وهدف الامتحان</p>
                <p className="text-sm text-slate-800 leading-loose">{guide.overviewAr}</p>
              </div>
            )}
          </div>

          {/* Exam Parts Structure */}
          <section className="space-y-3">
            <h3 className="text-sm font-bold text-slate-950">
              Aufbau & Strategien der Prüfungsteile · هيكل أقسام الامتحان
            </h3>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {guide.parts.map((part, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 dir="ltr" lang="de" className="text-sm font-bold text-slate-950">
                      {part.partDe}
                    </h4>
                    <span className="text-xs font-semibold text-[#C81E1E] shrink-0">
                      {part.durationDe}
                    </span>
                  </div>
                  <p dir="ltr" lang="de" className="text-xs text-slate-600">
                    <strong>Aufgabenarten:</strong> {part.taskTypesDe}
                  </p>
                  {showDe && (
                    <p dir="ltr" lang="de" className="text-xs text-slate-800 leading-relaxed">
                      <strong>Strategie:</strong> {part.strategyDe}
                    </p>
                  )}
                  {showAr && (
                    <p dir="rtl" lang="ar" className="text-xs text-slate-700 leading-relaxed">
                      {part.strategyAr}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Time Management + Criteria */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wide text-[#0B1426]">
                Zeitmanagement-Plan
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-800">
                {guide.timeManagementDe.map((line, i) => (
                  <li key={i} className="leading-relaxed">
                    {i + 1}. {line}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wide text-[#0B1426]">
                Worauf Prüfer besonders achten (Bewertungskriterien)
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-800">
                {guide.criteriaOverviewDe.map((line, i) => (
                  <li key={i} className="leading-relaxed">
                    • {line}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Exam Redemittel with Audio */}
          <section className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-950">
              Wichtige Prüfungs-Redemittel · عبارات أساسية للامتحان
            </h3>
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {guide.redemittel.map((rm, idx) => (
                <div
                  key={idx}
                  className="p-3.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    {showDe && (
                      <p dir="ltr" lang="de" className="text-sm font-semibold text-slate-950">
                        {rm.de}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-xs text-slate-700">
                        {rm.ar}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakGermanText(rm.de)}
                    className="inline-flex items-center gap-1 self-start sm:self-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#0B1426] shrink-0"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Audio</span>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Original GoGermany Model Task */}
          <section className="rounded-2xl border border-slate-200 bg-[#0B1426]/[0.02] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase text-[#C81E1E]">
                  Original GoGermany Modellaufgabe · {guide.modelTask.partLabelDe}
                </p>
                {showDe && (
                  <h3 dir="ltr" lang="de" className="text-base font-bold text-slate-950 mt-0.5">
                    {guide.modelTask.titleDe}
                  </h3>
                )}
                {showAr && (
                  <p dir="rtl" lang="ar" className="text-xs text-slate-700">
                    {guide.modelTask.titleAr}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#162647]"
              >
                {showSolution ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showSolution ? 'Musterlösung verbergen' : 'Musterlösung zeigen'}</span>
              </button>
            </div>

            {showDe && (
              <p dir="ltr" lang="de" className="text-xs text-slate-700 leading-relaxed">
                {guide.modelTask.instructionsDe}
              </p>
            )}
            <div
              dir="ltr"
              lang="de"
              className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-900 whitespace-pre-line"
            >
              {guide.modelTask.promptTextDe}
            </div>

            {showSolution && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase text-emerald-900">
                    Musterlösung & Checkliste
                  </span>
                  <button
                    type="button"
                    onClick={() => speakGermanText(guide.modelTask.modelSolutionDe)}
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-white px-2.5 py-1 text-xs font-semibold text-emerald-900"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Vorlesen</span>
                  </button>
                </div>
                {showDe && (
                  <p dir="ltr" lang="de" className="text-sm text-slate-900 whitespace-pre-line">
                    {guide.modelTask.modelSolutionDe}
                  </p>
                )}
                {showAr && (
                  <p dir="rtl" lang="ar" className="text-sm text-slate-700 whitespace-pre-line leading-loose">
                    {guide.modelTask.modelSolutionAr}
                  </p>
                )}
                <ul className="pt-2 border-t border-emerald-200/70 space-y-1 text-xs text-emerald-950">
                  {guide.modelTask.evaluationChecklistDe.map((c, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <BookmarkCheck className="h-3.5 w-3.5 shrink-0 mt-0.5 text-emerald-700" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Interactive Practice Check */}
          {guide.practiceItems.length > 0 && (
            <section className="space-y-3 pt-2 border-t border-slate-200">
              <h3 className="text-sm font-bold text-slate-950">
                Schnellcheck zur Prüfung · اختبار سريع حول الامتحان
              </h3>
              {guide.practiceItems.map((item, idx) => {
                const picked = practiceAnswers[item.id];
                const isRight = picked === item.correctAnswer;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                  >
                    <div className="space-y-1">
                      {showDe && (
                        <p dir="ltr" lang="de" className="text-sm font-semibold text-slate-900">
                          {idx + 1}. {item.promptDe}
                        </p>
                      )}
                      {showAr && (
                        <p dir="rtl" lang="ar" className="text-sm text-slate-700">
                          {item.promptAr}
                        </p>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {item.options.map((opt) => {
                        const isPicked = picked === opt;
                        const isAnswer = opt === item.correctAnswer;
                        let cls =
                          'border-slate-200 bg-white text-slate-800 hover:border-[#0B1426]/40';
                        if (picked) {
                          if (isAnswer) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                          } else if (isPicked) {
                            cls = 'border-rose-400 bg-rose-50 text-rose-900';
                          }
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            dir="ltr"
                            lang="de"
                            onClick={() =>
                              setPracticeAnswers((prev) => ({ ...prev, [item.id]: opt }))
                            }
                            className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <div
                        className={`rounded-lg border p-3 text-xs space-y-1 ${
                          isRight
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                            : 'border-rose-200 bg-rose-50 text-rose-950'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-semibold">
                          {isRight ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <XCircle className="h-4 w-4 text-rose-600" />
                          )}
                          <span>{isRight ? 'Richtig!' : `Lösung: ${item.correctAnswer}`}</span>
                        </div>
                        {showDe && <p dir="ltr" lang="de">{item.explanationDe}</p>}
                        {showAr && <p dir="rtl" lang="ar">{item.explanationAr}</p>}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          )}
        </div>
      </article>
    </div>
  );
}
