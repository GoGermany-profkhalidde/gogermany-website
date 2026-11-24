import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Edit3,
  Loader2,
  Lock,
  LogIn,
  MessageCircleQuestion,
  Sparkles,
  Star,
  StickyNote,
  Target,
  Trash2,
  TrendingUp,
  UserPlus,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { UserProfile } from '../../types/account';
import type {
  AiTutorAskResponse,
  AiTutorCorrectionResponse,
  AiTutorExplainResponse,
  AiTutorGeneratedExercise,
  BilingualDisplayMode,
  LearningCenterCategory,
  LearningCenterLevel,
  LearningCenterProgress,
  PersonalLearningGoal,
} from '../../types/learningCenter';
import {
  LEARNING_CENTER_LEVELS,
  computeLearningCenterAnalytics,
} from '../../utils/learningCenterQuiz';
import { resolveLearningItemMeta } from '../../utils/learningCenterSearch';
import {
  requestLearningCenterAiAsk,
  requestLearningCenterAiCorrection,
  requestLearningCenterAiExercises,
  requestLearningCenterAiExplain,
} from '../../utils/learningCenterStorage';
import { speakGermanText } from './LearningCenterSpeech';

interface ProgressAndAiTutorViewProps {
  mode: 'progress' | 'ai-tutor';
  level: LearningCenterLevel;
  displayMode: BilingualDisplayMode;
  progress: LearningCenterProgress;
  onJumpTo: (
    level: LearningCenterLevel,
    category: LearningCenterCategory,
    itemId?: string
  ) => void;
  onToggleFavorite: (itemId: string) => void;
  onSaveNote: (itemId: string, note: string) => void;
  onUpdateLearningGoals: (goals: Partial<PersonalLearningGoal>) => void;
  currentUser?: UserProfile | null;
  onOpenLogin?: () => void;
  onOpenRegister?: () => void;
}

type AiAssistantTab = 'ask' | 'explain' | 'correct' | 'exercises';

const SUGGESTED_AI_TOPICS: Record<LearningCenterLevel, string[]> = {
  A1: ['Artikel der, die, das', 'Nominativ und Akkusativ', 'Trennbare Verben'],
  A2: ['Perfekt mit haben und sein', 'Wechselpräpositionen', 'Nebensätze mit weil und dass'],
  B1: ['Relativsätze', 'Konjunktiv II', 'Passiv Präsens und Präteritum'],
  B2: ['Zweiteilige Konnektoren', 'Passiversatzformen', 'Genitivpräpositionen'],
  C1: ['Konjunktiv I indirekte Rede', 'Partizipialattribute', 'Nominalisierung'],
  C2: ['Funktionsverbgefüge & Stilregister', 'Feinheiten des Konjunktiv I/II', 'Komplexe Satzgefüge'],
};

const SUGGESTED_AI_QUESTIONS: Record<LearningCenterLevel, string[]> = {
  A1: [
    'Wann benutze ich „kein“ und wann „nicht“?',
    'Wie stelle ich mich im Vorstellungsgespräch oder im Kurs einfach vor?',
    'Erstelle mir einen 7-Tage-Lernplan für A1 (30 Minuten pro Tag).',
  ],
  A2: [
    'Warum heißt es „ich bin gefahren“ aber „ich habe gearbeitet“?',
    'Wie schreibe ich eine höfliche E-Mail zur Terminverschiebung?',
    'Wann benutze ich „in die Schule“ vs. „in der Schule“?',
  ],
  B1: [
    'Was ist der Unterschied zwischen „weil“, „denn“ und „deshalb“?',
    'Wie bereite ich mich effektiv auf die B1-Prüfung (telc / Goethe / ÖSD) vor?',
    'Welche Redemittel brauche ich für eine Diskussion im Sprechen-Teil?',
  ],
  B2: [
    'Wie vermeide ich typische Fehler bei „obwohl“ vs. „trotz“?',
    'Wie formuliere ich eine überzeugende Beschwerde-E-Mail auf B2-Niveau?',
    'Welche Strategien helfen im B2-Hören und Lesen unter Zeitdruck?',
  ],
  C1: [
    'Wie wandle ich Nebensätze elegant in Nominalstil für telc C1 Hochschule um?',
    'Wann brauche ich Konjunktiv I und wann die Ersatzform Konjunktiv II?',
    'Wie strukturiere ich eine wissenschaftliche Stellungnahme auf C1-Niveau?',
  ],
  C2: [
    'Wie wähle ich treffende Funktionsverbgefüge ohne überladenen Bürokratienstil?',
    'Wie bereite ich mich auf das Goethe-Zertifikat C2 (GDS) Schreiben & Sprechen vor?',
    'Welche subtilen Bedeutungsunterschiede haben Modalpartikeln wie „wohl“, „doch“ und „eben“?',
  ],
};

export function ProgressAndAiTutorView({
  mode,
  level,
  displayMode,
  progress,
  onJumpTo,
  onToggleFavorite,
  onSaveNote,
  onUpdateLearningGoals,
  currentUser = null,
  onOpenLogin,
  onOpenRegister,
}: ProgressAndAiTutorViewProps) {
  const analytics = computeLearningCenterAnalytics(progress);
  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';

  // Learning Goals editor state
  const [goalTargetLevel, setGoalTargetLevel] = useState<LearningCenterLevel>(
    progress.learningGoals.targetLevel
  );
  const [goalDailyMinutes, setGoalDailyMinutes] = useState<number>(
    progress.learningGoals.dailyMinutes
  );
  const [goalWeeklyTopics, setGoalWeeklyTopics] = useState<number>(
    progress.learningGoals.weeklyTopicsGoal
  );
  const [goalCustomText, setGoalCustomText] = useState<string>(
    progress.learningGoals.customGoalText
  );
  const [goalSaved, setGoalSaved] = useState(false);

  // AI Assistant state
  const [aiTab, setAiTab] = useState<AiAssistantTab>('ask');
  const [aiTopic, setAiTopic] = useState(SUGGESTED_AI_TOPICS[level][0]);
  const [aiQuestion, setAiQuestion] = useState(SUGGESTED_AI_QUESTIONS[level][0]);
  const [aiCorrectionInput, setAiCorrectionInput] = useState(
    'Ich lerne Deutsch weil ich möchte arbeiten in Deutschland. Gestern ich habe gegangen zum Arzt.'
  );
  const [aiLoading, setAiLoading] = useState<AiAssistantTab | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiAskResult, setAiAskResult] = useState<AiTutorAskResponse | null>(null);
  const [aiExplanation, setAiExplanation] = useState<AiTutorExplainResponse | null>(null);
  const [aiCorrectionResult, setAiCorrectionResult] =
    useState<AiTutorCorrectionResponse | null>(null);
  const [aiExercises, setAiExercises] = useState<AiTutorGeneratedExercise[]>([]);
  const [aiAnswers, setAiAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    setAiTopic(SUGGESTED_AI_TOPICS[level][0]);
    setAiQuestion(SUGGESTED_AI_QUESTIONS[level][0]);
  }, [level]);

  /* -------------------- PERSONAL LEARNING LIBRARY & PROGRESS A1–C2 -------------------- */
  if (mode === 'progress') {
    const favoriteItems = progress.favoriteIds
      .map((id) => ({ id, meta: resolveLearningItemMeta(id) }))
      .filter((x): x is { id: string; meta: NonNullable<ReturnType<typeof resolveLearningItemMeta>> } =>
        Boolean(x.meta)
      );

    const noteEntries = Object.entries(progress.notesByTopicId).map(([id, text]) => ({
      id,
      text,
      meta: resolveLearningItemMeta(id),
    }));

    const handleSaveGoals = () => {
      onUpdateLearningGoals({
        targetLevel: goalTargetLevel,
        dailyMinutes: goalDailyMinutes,
        weeklyTopicsGoal: goalWeeklyTopics,
        customGoalText: goalCustomText.trim(),
      });
      setGoalSaved(true);
      window.setTimeout(() => setGoalSaved(false), 2000);
    };

    return (
      <div className="space-y-6" data-testid="learning-center-progress-view">
        {/* Top Metrics Summary */}
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Abgeschlossene Themen</p>
            <p className="mt-1 text-2xl font-bold text-slate-950">
              {analytics.completedTopicsCount}{' '}
              <span className="text-sm font-normal text-slate-500">
                / {analytics.totalTopicsCount}
              </span>
            </p>
            {showAr && (
              <p dir="rtl" lang="ar" className="text-xs text-slate-500 mt-1">
                الدروس المكتملة
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Gelernte Wörter</p>
            <p className="mt-1 text-2xl font-bold text-emerald-700">
              {analytics.learnedWordsCount}{' '}
              <span className="text-sm font-normal text-slate-500">
                / {analytics.totalWordsCount}
              </span>
            </p>
            {showAr && (
              <p dir="rtl" lang="ar" className="text-xs text-slate-500 mt-1">
                الكلمات المحفوظة
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Quiz-Durchschnitt</p>
            <p className="mt-1 text-2xl font-bold text-[#0B1426]">
              {analytics.quizAttemptsCount > 0 ? `${analytics.averageQuizPercent}%` : '—'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {analytics.quizAttemptsCount} absolvierte Tests
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Lernbibliothek</p>
            <p className="mt-1 text-2xl font-bold text-amber-700">
              {analytics.favoritesCount + analytics.notesCount}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {analytics.favoritesCount} Favoriten · {analytics.notesCount} Notizen
            </p>
          </div>
        </section>

        {/* Progress per Level (A1–C2) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#C81E1E]" />
              <h2 className="text-base font-bold text-slate-950">
                Fortschritt nach Sprachniveau (A1–C2)
              </h2>
            </div>
            {showAr && (
              <span dir="rtl" lang="ar" className="text-xs text-slate-600">
                التقدم حسب كل مستوى من A1 إلى C2
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {analytics.levelSummaries.map((s) => (
              <button
                key={s.level}
                type="button"
                onClick={() => onJumpTo(s.level, 'grammatik')}
                className="text-left rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5 hover:border-[#0B1426] hover:bg-white transition"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-950">Niveau {s.level}</span>
                  <span className="text-xs font-bold text-[#C81E1E]">{s.overallPercent}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-[#0B1426]"
                    style={{ width: `${s.overallPercent}%` }}
                  />
                </div>
                <div className="text-xs text-slate-600 space-y-0.5">
                  <p>
                    Themen: {s.completedTopics}/{s.totalTopics}
                  </p>
                  <p>
                    Wörter: {s.learnedWords}/{s.totalWords}
                  </p>
                  <p>
                    Quiz: {s.quizAttempts > 0 ? `${s.avgQuizScore}% (${s.quizAttempts})` : 'offen'}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Personal Learning Goals */}
        <section
          className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4"
          data-testid="learning-goals-section"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-[#C81E1E]" />
              <h3 className="text-sm font-bold text-slate-950">
                Persönliche Lernziele · أهدافي التعليمية الشخصية
              </h3>
            </div>
            {goalSaved && (
              <span className="text-xs font-semibold text-emerald-700">
                Lernziel gespeichert!
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="space-y-1 text-xs font-semibold text-slate-700">
              <span>Zielniveau</span>
              <select
                value={goalTargetLevel}
                onChange={(e) => setGoalTargetLevel(e.target.value as LearningCenterLevel)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                {LEARNING_CENTER_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Niveau {lvl}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs font-semibold text-slate-700">
              <span>Tägliche Lernzeit</span>
              <select
                value={goalDailyMinutes}
                onChange={(e) => setGoalDailyMinutes(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                {[15, 30, 45, 60, 90, 120].map((mins) => (
                  <option key={mins} value={mins}>
                    {mins} Minuten / Tag
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs font-semibold text-slate-700">
              <span>Wochenziel (Lektionen)</span>
              <select
                value={goalWeeklyTopics}
                onChange={(e) => setGoalWeeklyTopics(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                {[3, 5, 7, 10, 15].map((cnt) => (
                  <option key={cnt} value={cnt}>
                    {cnt} Themen / Woche
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={goalCustomText}
              onChange={(e) => setGoalCustomText(e.target.value)}
              placeholder="Dein persönliches Ziel, z. B. „Goethe B2 im Herbst bestehen“ oder „Ausbildung in der Pflege starten“..."
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
            />
            <button
              type="button"
              data-testid="save-learning-goals-btn"
              onClick={handleSaveGoals}
              className="rounded-xl bg-[#0B1426] px-4 py-2 text-xs font-semibold text-white hover:bg-[#162647] whitespace-nowrap"
            >
              Lernziel speichern
            </button>
          </div>
        </section>

        {/* Favorites & Personal Notes */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Favorites */}
          <section
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
            data-testid="favorites-list-section"
          >
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
              <h3 className="text-sm font-bold text-slate-950">
                Gespeicherte Favoriten ({favoriteItems.length}) · المفضلة
              </h3>
            </div>
            {favoriteItems.length === 0 ? (
              <p className="text-xs text-slate-600 leading-relaxed">
                Markiere Grammatikthemen, Wörter, Prüfungsleitfäden oder Module mit dem Stern-Symbol („Merken“), um sie hier schnell wiederzufinden.
              </p>
            ) : (
              <div className="space-y-2">
                {favoriteItems.map(({ id, meta }) => (
                  <div
                    key={id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p dir="ltr" className="text-xs font-bold text-slate-900 truncate">
                        [{meta.level}] {meta.titleDe}
                      </p>
                      {showAr && (
                        <p dir="rtl" lang="ar" className="text-xs text-slate-600 truncate">
                          {meta.titleAr}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onJumpTo(meta.level, meta.category, id)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:border-[#0B1426]"
                      >
                        Öffnen
                      </button>
                      <button
                        type="button"
                        aria-label="Aus Favoriten entfernen"
                        onClick={() => onToggleFavorite(id)}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Personal Notes */}
          <section
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
            data-testid="notes-list-section"
          >
            <div className="flex items-center gap-2">
              <StickyNote className="h-4 w-4 text-sky-700" />
              <h3 className="text-sm font-bold text-slate-950">
                Persönliche Notizen ({noteEntries.length}) · ملاحظاتي الشخصية
              </h3>
            </div>
            {noteEntries.length === 0 ? (
              <p className="text-xs text-slate-600 leading-relaxed">
                Öffne bei einem beliebigen Thema den Button „Notiz“, um eigene Beispiele, Merksätze oder Fragen dauerhaft zu speichern.
              </p>
            ) : (
              <div className="space-y-2.5">
                {noteEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-xl border border-slate-200 bg-sky-50/30 p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {entry.meta
                          ? `[${entry.meta.level}] ${entry.meta.titleDe}`
                          : entry.id}
                      </p>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {entry.meta && (
                          <button
                            type="button"
                            onClick={() =>
                              onJumpTo(entry.meta!.level, entry.meta!.category, entry.id)
                            }
                            className="text-xs font-semibold text-[#C81E1E] hover:underline"
                          >
                            Öffnen
                          </button>
                        )}
                        <button
                          type="button"
                          aria-label="Notiz löschen"
                          onClick={() => onSaveNote(entry.id, '')}
                          className="rounded p-1 text-slate-500 hover:text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                      {entry.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Weaknesses & Personal Recommendations */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-950">
                Schwächen, Fehler & empfohlene Wiederholungen
              </h3>
            </div>
            {analytics.recommendedRepetitions.length === 0 ? (
              <p className="text-xs text-slate-600 leading-relaxed">
                Noch keine Fehler gespeichert. Starte ein Quiz oder markiere schwierige Wörter zum Wiederholen — deine Schwachstellen erscheinen automatisch hier.
              </p>
            ) : (
              <div className="space-y-2.5">
                {analytics.recommendedRepetitions.map((rep) => (
                  <div
                    key={rep.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-0.5">
                      {showDe && (
                        <p dir="ltr" className="text-sm font-semibold text-slate-900 truncate">
                          {rep.labelDe} ({rep.level})
                        </p>
                      )}
                      {showAr && (
                        <p dir="rtl" lang="ar" className="text-xs text-slate-700">
                          {rep.labelAr} · {rep.reasonAr}
                        </p>
                      )}
                      {showDe && <p className="text-xs text-slate-500">{rep.reasonDe}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpTo(rep.level, rep.category)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-[#0B1426] whitespace-nowrap shrink-0"
                    >
                      <span>Üben</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-700" />
              <h3 className="text-sm font-bold text-slate-950">
                Persönliche Lernempfehlungen · توصيات التعلم الشخصية
              </h3>
            </div>
            <div className="space-y-2.5">
              {analytics.recommendations.map((rec, idx) => (
                <div
                  key={`rec-${idx}`}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2"
                >
                  {showDe && (
                    <p dir="ltr" lang="de" className="text-xs text-slate-800 leading-relaxed">
                      {rec.de}
                    </p>
                  )}
                  {showAr && (
                    <p dir="rtl" lang="ar" className="text-xs text-slate-700 leading-loose">
                      {rec.ar}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => onJumpTo(rec.level, rec.category)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C81E1E] hover:underline"
                  >
                    <span>Direkt öffnen ({rec.level})</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Quiz Results History */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-950">
            Letzte Quiz-Ergebnisse · سجل الاختبارات الأخيرة
          </h3>
          {progress.quizHistory.length === 0 ? (
            <p className="text-xs text-slate-600">
              Du hast noch kein Quiz abgeschlossen. Öffne „21. Übungen und Tests“, um deinen ersten Test zu starten.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {progress.quizHistory.slice(0, 8).map((item) => (
                <div
                  key={item.id}
                  className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <span className="font-medium text-slate-800">
                    Niveau {item.level} · Modus: {item.mode} ·{' '}
                    {new Date(item.timestamp).toLocaleDateString('de-DE')}
                  </span>
                  <span
                    className={`font-bold ${
                      item.percentage >= 70 ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {item.score}/{item.maxScore} ({item.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  /* -------------------- 30. KI-DEUTSCHASSISTENT A1–C2 (4 MODI · NUR NACH ANMELDUNG) -------------------- */
  if (!currentUser) {
    return (
      <section
        data-testid="lc-ai-tutor-login-gate"
        className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
      >
        <div className="bg-gradient-to-r from-[#0B1426] via-[#162647] to-[#1E335E] px-6 py-6 text-white">
          <div className="inline-flex items-center gap-2 rounded-lg bg-[#FBBF24]/15 px-3 py-1 text-xs font-bold text-[#FBBF24]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>30. GoGermany Lernassistent · Erst nach Anmeldung</span>
          </div>
          <h2 className="mt-3 font-display text-xl font-bold text-white">
            GoGermany Lernassistent
          </h2>
          <p className="mt-1 text-xs text-slate-200 max-w-2xl leading-relaxed">
            Der personalisierte GoGermany Lernassistent analysiert dein Sprachniveau, erklärt Grammatik auf Deutsch, Arabisch &amp; Darija, korrigiert deine Texte und erstellt passende Übungen. Aus Datenschutz- und Sicherheitsgründen ist der Lernassistent erst nach der Anmeldung zugänglich.
          </p>
          <p
            dir="rtl"
            lang="ar"
            className="mt-2 text-right text-xs text-[#FBBF24]/95 leading-relaxed"
          >
            مساعد GoGermany الذكي متاح فقط بعد تسجيل الدخول وموافقة الأستاذ خالد، ليرتبط بمستواك وتقدمك التعليمي بشكل آمن. جميع أقسام مركز تعلم الألمانية الأخرى (1–29) تبقى مفتوحة للجميع.
          </p>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
              <p className="text-xs font-bold text-[#162647]">
                Personalisiert auf dein Niveau (A1–C1)
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Antworten, Übungen, Prüfungssimulationen (telc, Goethe, ÖSD) und Lernpläne passen sich automatisch deinem Lernprofil an.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
              <p className="text-xs font-bold text-[#162647]">
                5 Sprachen &amp; Textkorrektur
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Deutsch, العربية, الدارجة المغربية (Darija), Français und English — inklusive Grammatikerklärungen &amp; Musterlösungen.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onOpenLogin && (
              <button
                type="button"
                data-testid="lc-ai-gate-login-btn"
                onClick={onOpenLogin}
                className="inline-flex items-center gap-2 rounded-xl bg-[#162647] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E335E]"
              >
                <LogIn className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                <span>Jetzt anmelden</span>
              </button>
            )}
            {onOpenRegister && (
              <button
                type="button"
                data-testid="lc-ai-gate-register-btn"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#162647] transition-colors hover:bg-slate-50"
              >
                <UserPlus className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                <span>Kostenlos registrieren</span>
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }

  const handleAsk = async () => {
    const clean = aiQuestion.trim();
    if (clean.length < 3) return;
    setAiLoading('ask');
    setAiError(null);
    try {
      const res = await requestLearningCenterAiAsk({ level, question: clean });
      setAiAskResult(res.answer);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'Der GoGermany Lernassistent ist momentan nicht erreichbar.'
      );
    } finally {
      setAiLoading(null);
    }
  };

  const handleExplain = async () => {
    const clean = aiTopic.trim();
    if (clean.length < 2) return;
    setAiLoading('explain');
    setAiError(null);
    try {
      const res = await requestLearningCenterAiExplain({ level, topic: clean });
      setAiExplanation(res.explanation);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'Der GoGermany Lernassistent ist momentan nicht erreichbar.'
      );
    } finally {
      setAiLoading(null);
    }
  };

  const handleCorrectText = async () => {
    const clean = aiCorrectionInput.trim();
    if (clean.length < 3) return;
    setAiLoading('correct');
    setAiError(null);
    try {
      const res = await requestLearningCenterAiCorrection({ level, text: clean });
      setAiCorrectionResult(res.correction);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'Textkorrektur ist momentan nicht erreichbar.'
      );
    } finally {
      setAiLoading(null);
    }
  };

  const handleGenerateExercises = async () => {
    const clean = aiTopic.trim();
    if (clean.length < 2) return;
    setAiLoading('exercises');
    setAiError(null);
    setAiAnswers({});
    try {
      const res = await requestLearningCenterAiExercises({ level, topic: clean, count: 4 });
      setAiExercises(res.exercises);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'Es konnten momentan keine KI-Übungen erstellt werden.'
      );
    } finally {
      setAiLoading(null);
    }
  };

  return (
    <div className="space-y-6" data-testid="learning-center-ai-tutor-view">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1426] text-[#FBBF24] shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-slate-950">
              30. GoGermany Lernassistent (DE · العربية الفصحى · الدارجة) · Niveau {level}
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Stelle jede Frage zu Grammatik, Wortschatz, Prüfungen, E-Mails oder Lernplänen, lasse deine deutschen Sätze und Texte korrigieren oder erstelle sofort neue Übungsaufgaben für A1–C2.
            </p>
          </div>
        </div>

        {/* 4 Mode Tabs */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 border-t border-slate-100 pt-3">
          {(
            [
              { id: 'ask', label: 'Frage stellen', icon: MessageCircleQuestion },
              { id: 'explain', label: 'Thema erklären', icon: BookOpen },
              { id: 'correct', label: 'Text korrigieren', icon: Edit3 },
              { id: 'exercises', label: 'Extra-Übungen', icon: Sparkles },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = aiTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`ai-tab-${tab.id}`}
                onClick={() => {
                  setAiTab(tab.id);
                  setAiError(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  active
                    ? 'border-[#0B1426] bg-[#0B1426] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${active ? 'text-[#FBBF24]' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: FRAGE STELLEN */}
        {aiTab === 'ask' && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_AI_QUESTIONS[level].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setAiQuestion(q)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-left text-xs font-medium text-slate-700 hover:border-[#0B1426]"
                >
                  {q}
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              value={aiQuestion}
              onChange={(e) => setAiQuestion(e.target.value)}
              placeholder="Stelle deine Frage auf Deutsch oder Arabisch (z. B. Wortbedeutung, Grammatik, Prüfungstipps, Lernplan)..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
            />
            <button
              type="button"
              disabled={aiLoading !== null || aiQuestion.trim().length < 3}
              onClick={handleAsk}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#A61717] disabled:opacity-45"
            >
              {aiLoading === 'ask' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <MessageCircleQuestion className="h-4 w-4" />
              )}
              <span>Antwort auf Deutsch, Hocharabisch & Darija erhalten</span>
            </button>
          </div>
        )}

        {/* TAB 2 & 4: THEMA ERKLÄREN / EXTRA-ÜBUNGEN */}
        {(aiTab === 'explain' || aiTab === 'exercises') && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_AI_TOPICS[level].map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setAiTopic(topic)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#0B1426]"
                >
                  {topic}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={aiTopic}
                onChange={(e) => setAiTopic(e.target.value)}
                placeholder="z. B. Dativ vs. Akkusativ, Konjunktiv II, Funktionsverbgefüge..."
                aria-label="Thema für den GoGermany Lernassistenten"
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
              />
              {aiTab === 'explain' ? (
                <button
                  type="button"
                  disabled={aiLoading !== null || aiTopic.trim().length < 2}
                  onClick={handleExplain}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#162647] disabled:opacity-45 whitespace-nowrap"
                >
                  {aiLoading === 'explain' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <BookOpen className="h-4 w-4 text-[#FBBF24]" />
                  )}
                  <span>Dreisprachig erklären</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={aiLoading !== null || aiTopic.trim().length < 2}
                  onClick={handleGenerateExercises}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E1E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#A61717] disabled:opacity-45 whitespace-nowrap"
                >
                  {aiLoading === 'exercises' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  <span>4 Extra-Übungen erstellen</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: SATZ & TEXT KORRIGIEREN */}
        {aiTab === 'correct' && (
          <div className="space-y-3">
            <label htmlFor="ai-correct-textarea" className="text-xs font-semibold text-slate-700 block">
              Füge deinen deutschen Satz, deine E-Mail oder deinen Prüfungsaufsatz ein (Zielniveau {level}):
            </label>
            <textarea
              id="ai-correct-textarea"
              rows={5}
              dir="ltr"
              lang="de"
              value={aiCorrectionInput}
              onChange={(e) => setAiCorrectionInput(e.target.value)}
              placeholder="Schreibe oder füge hier deinen deutschen Text ein..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
            />
            <button
              type="button"
              disabled={aiLoading !== null || aiCorrectionInput.trim().length < 3}
              onClick={handleCorrectText}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1426] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#162647] disabled:opacity-45"
            >
              {aiLoading === 'correct' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Edit3 className="h-4 w-4 text-[#FBBF24]" />
              )}
              <span>Text korrigieren & auf {level} verbessern</span>
            </button>
          </div>
        )}

        {aiError && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900">
            {aiError}
          </div>
        )}
      </section>

      {/* RESULT 1: ASK */}
      {aiTab === 'ask' && aiAskResult && (
        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="border-b border-slate-100 pb-3 space-y-1">
            <h3 dir="ltr" lang="de" className="text-lg font-bold text-slate-950">
              {aiAskResult.headlineDe}
            </h3>
            <p dir="rtl" lang="ar" className="text-base font-semibold text-[#0B1426]">
              {aiAskResult.headlineAr}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div dir="ltr" lang="de" className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-800 leading-relaxed whitespace-pre-line">
              {aiAskResult.answerDe}
            </div>
            <div dir="rtl" lang="ar" className="rounded-xl border border-slate-200 bg-amber-50/40 p-4 text-sm text-slate-800 leading-loose whitespace-pre-line">
              {aiAskResult.answerAr}
            </div>
          </div>
          {aiAskResult.answerDarija && (
            <div dir="rtl" lang="ar" className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-slate-900 leading-loose">
              <p className="text-xs font-bold text-amber-950 mb-1">بالدارجة المغربية:</p>
              {aiAskResult.answerDarija}
            </div>
          )}
          {aiAskResult.examples.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-slate-900">Beispiele · أمثلة</h4>
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                {aiAskResult.examples.map((ex, i) => (
                  <div key={i} className="p-3 flex items-center justify-between gap-2">
                    <div className="space-y-1 flex-1">
                      <p dir="ltr" lang="de" className="text-sm text-slate-900">{ex.de}</p>
                      <p dir="rtl" lang="ar" className="text-xs text-slate-700">{ex.ar}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakGermanText(ex.de)}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 shrink-0"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          {aiAskResult.studyTipDe && (
            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 text-xs space-y-1">
              <p className="font-bold text-sky-950">Lerntipp:</p>
              <p dir="ltr" lang="de" className="text-slate-800">{aiAskResult.studyTipDe}</p>
              <p dir="rtl" lang="ar" className="text-slate-700">{aiAskResult.studyTipAr}</p>
            </div>
          )}
        </article>
      )}

      {/* RESULT 2: EXPLAIN */}
      {aiTab === 'explain' && aiExplanation && (
        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="border-b border-slate-100 pb-3 space-y-1">
            <h3 dir="ltr" lang="de" className="text-lg font-bold text-slate-950">
              {aiExplanation.titleDe}
            </h3>
            <p dir="rtl" lang="ar" className="text-base font-semibold text-[#0B1426]">
              {aiExplanation.titleAr}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div dir="ltr" lang="de" className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-800 leading-relaxed">
              {aiExplanation.explanationDe}
            </div>
            <div dir="rtl" lang="ar" className="rounded-xl border border-slate-200 bg-amber-50/40 p-4 text-sm text-slate-800 leading-loose">
              {aiExplanation.explanationAr}
            </div>
          </div>

          {aiExplanation.explanationDarija && (
            <div dir="rtl" lang="ar" className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-slate-900 leading-loose">
              <p className="text-xs font-bold text-amber-950 mb-1">توضيح بالدارجة المغربية:</p>
              {aiExplanation.explanationDarija}
            </div>
          )}

          {aiExplanation.rules.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-slate-900">Kernregeln · القواعد الأساسية</h4>
              <div className="space-y-2">
                {aiExplanation.rules.map((r, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 p-3 space-y-1">
                    <p dir="ltr" lang="de" className="text-xs font-medium text-slate-900">
                      {i + 1}. {r.de}
                    </p>
                    <p dir="rtl" lang="ar" className="text-xs text-slate-700 leading-relaxed">
                      {r.ar}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {aiExplanation.examples.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-slate-900">Beispiele · أمثلة</h4>
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                {aiExplanation.examples.map((ex, i) => (
                  <div key={i} className="p-3 space-y-1">
                    <p dir="ltr" lang="de" className="text-sm text-slate-900">{ex.de}</p>
                    <p dir="rtl" lang="ar" className="text-sm text-slate-700">{ex.ar}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>
      )}

      {/* RESULT 3: CORRECTION */}
      {aiTab === 'correct' && aiCorrectionResult && (
        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div dir="ltr" lang="de" className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase text-emerald-900">Korrigierte Fassung</p>
              <p className="text-sm text-slate-950 whitespace-pre-line leading-relaxed">
                {aiCorrectionResult.correctedText}
              </p>
            </div>
            <div dir="ltr" lang="de" className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase text-sky-900">
                Stilistisch verbesserte Version ({level})
              </p>
              <p className="text-sm text-slate-950 whitespace-pre-line leading-relaxed">
                {aiCorrectionResult.improvedVersion}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
            <p dir="ltr" lang="de" className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-800">
              {aiCorrectionResult.summaryDe}
            </p>
            <p dir="rtl" lang="ar" className="rounded-xl border border-slate-200 bg-amber-50/40 p-3 text-slate-800 leading-loose">
              {aiCorrectionResult.summaryAr}
            </p>
          </div>

          {aiCorrectionResult.summaryDarija && (
            <p dir="rtl" lang="ar" className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-slate-900 leading-loose">
              <strong>بالدارجة:</strong> {aiCorrectionResult.summaryDarija}
            </p>
          )}

          {aiCorrectionResult.errors.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-slate-950">Erkannte Fehler im Detail</h4>
              <div className="space-y-2.5">
                {aiCorrectionResult.errors.map((err, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 p-3.5 text-xs space-y-1">
                    <p dir="ltr" lang="de" className="text-rose-700 line-through">✗ {err.wrong}</p>
                    <p dir="ltr" lang="de" className="font-bold text-emerald-800">✓ {err.correct}</p>
                    <p dir="ltr" lang="de" className="text-slate-700">{err.explanationDe}</p>
                    <p dir="rtl" lang="ar" className="text-slate-700">{err.explanationAr}</p>
                    {err.explanationDarija && (
                      <p dir="rtl" lang="ar" className="text-amber-900">
                        بالدارجة: {err.explanationDarija}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>
      )}

      {/* RESULT 4: EXERCISES */}
      {aiTab === 'exercises' && aiExercises.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-950">
            KI-Übungsaufgaben · تمارين إضافية تفاعلية
          </h3>
          {aiExercises.map((ex, idx) => {
            const picked = aiAnswers[ex.id];
            const isCorrect = picked === ex.correctAnswer;
            return (
              <div
                key={ex.id}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
              >
                <div className="space-y-1">
                  <p dir="ltr" lang="de" className="text-sm font-semibold text-slate-900">
                    {idx + 1}. {ex.promptDe}
                  </p>
                  <p dir="rtl" lang="ar" className="text-xs text-slate-700">
                    {ex.promptAr}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {ex.options.map((opt) => {
                    const isPicked = picked === opt;
                    const isRight = opt === ex.correctAnswer;
                    let cls = 'border-slate-200 bg-white text-slate-800 hover:border-[#0B1426]';
                    if (picked) {
                      if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                      else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        dir="ltr"
                        onClick={() => setAiAnswers((prev) => ({ ...prev, [ex.id]: opt }))}
                        className={`rounded-lg border px-3 py-2 text-left text-sm transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked && (
                  <div
                    className={`rounded-lg border p-3 text-xs space-y-1 ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                        : 'border-rose-200 bg-rose-50 text-rose-950'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold">
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-600" />
                      )}
                      <span>{isCorrect ? 'Richtig!' : `Lösung: ${ex.correctAnswer}`}</span>
                    </div>
                    <p dir="ltr" lang="de">{ex.explanationDe}</p>
                    <p dir="rtl" lang="ar">{ex.explanationAr}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
