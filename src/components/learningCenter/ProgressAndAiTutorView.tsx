import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Loader2,
  Sparkles,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import type { ExamLevel } from '../../types/exam';
import type {
  AiTutorExplainResponse,
  AiTutorGeneratedExercise,
  BilingualDisplayMode,
  LearningCenterCategory,
  LearningCenterProgress,
} from '../../types/learningCenter';
import { computeLearningCenterAnalytics } from '../../utils/learningCenterQuiz';
import {
  requestLearningCenterAiExercises,
  requestLearningCenterAiExplain,
} from '../../utils/learningCenterStorage';

interface ProgressAndAiTutorViewProps {
  mode: 'progress' | 'ai-tutor';
  level: ExamLevel;
  displayMode: BilingualDisplayMode;
  progress: LearningCenterProgress;
  onJumpTo: (level: ExamLevel, category: LearningCenterCategory) => void;
}

const SUGGESTED_AI_TOPICS: Record<ExamLevel, string[]> = {
  A1: ['Artikel der, die, das', 'Nominativ und Akkusativ', 'Trennbare Verben'],
  A2: ['Perfekt mit haben und sein', 'Wechselpräpositionen', 'Nebensätze mit weil und dass'],
  B1: ['Relativsätze', 'Konjunktiv II', 'Passiv Präsens und Präteritum'],
  B2: ['Zweiteilige Konnektoren', 'Passiversatzformen', 'Genitivpräpositionen'],
  C1: ['Konjunktiv I indirekte Rede', 'Partizipialattribute', 'Nominalisierung'],
};

export function ProgressAndAiTutorView({
  mode,
  level,
  displayMode,
  progress,
  onJumpTo,
}: ProgressAndAiTutorViewProps) {
  const analytics = computeLearningCenterAnalytics(progress);
  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';

  // Gemini AI Tutor state (strictly inside Learning Center)
  const [aiTopic, setAiTopic] = useState(SUGGESTED_AI_TOPICS[level][0]);
  const [aiLoading, setAiLoading] = useState<'explain' | 'exercises' | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiExplanation, setAiExplanation] = useState<AiTutorExplainResponse | null>(null);
  const [aiExercises, setAiExercises] = useState<AiTutorGeneratedExercise[]>([]);
  const [aiAnswers, setAiAnswers] = useState<Record<string, string>>({});

  if (mode === 'progress') {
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
            <p className="text-xs font-medium text-slate-500">Zum Wiederholen</p>
            <p className="mt-1 text-2xl font-bold text-amber-700">
              {analytics.reviewWordsCount + analytics.topWeakTopics.length}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {analytics.reviewWordsCount} Wörter · {analytics.topWeakTopics.length} Themen
            </p>
          </div>
        </section>

        {/* Progress per Level (A1-C1) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#C81E1E]" />
              <h2 className="text-base font-bold text-slate-950">
                Fortschritt nach Sprachniveau (A1–C1)
              </h2>
            </div>
            {showAr && (
              <span dir="rtl" lang="ar" className="text-xs text-slate-600">
                التقدم حسب كل مستوى
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {analytics.levelSummaries.map((s) => (
              <div
                key={s.level}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5"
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
                    Quiz: {s.quizAttempts > 0 ? `${s.avgQuizScore}% (${s.quizAttempts})` : 'noch offen'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Weaknesses & Recommended Repetitions + Personal Recommendations */}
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
              Du hast noch kein Quiz abgeschlossen. Öffne „Quiz und Übungen“, um deinen ersten Test zu starten.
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

  /* -------------------- OPTIONAL AI LEARNING TUTOR (GEMINI) -------------------- */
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
          : 'Der KI-Lerntrainer ist momentan nicht erreichbar.'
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
            <h2 className="text-base font-bold text-slate-950">
              KI-Lerntrainer (Deutsch–Arabisch) · Niveau {level}
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Lass dir jedes deutsche Grammatik- oder Wortschatzthema zweisprachig (Deutsch + Hocharabisch) erklären oder zusätzliche interaktive Übungsaufgaben erstellen.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED_AI_TOPICS[level].map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setAiTopic(topic)}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#0B1426] hover:text-[#0B1426]"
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
            placeholder="z. B. Dativ vs. Akkusativ, Konjunktiv II, Wechselpräpositionen..."
            aria-label="Thema für den KI-Lerntrainer"
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
          />
          <button
            type="button"
            disabled={aiLoading !== null || aiTopic.trim().length < 2}
            onClick={handleExplain}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#162647] disabled:opacity-45 transition whitespace-nowrap"
          >
            {aiLoading === 'explain' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <BookOpen className="h-4 w-4 text-[#FBBF24]" />
            )}
            <span>Zweisprachig erklären</span>
          </button>
          <button
            type="button"
            disabled={aiLoading !== null || aiTopic.trim().length < 2}
            onClick={handleGenerateExercises}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E1E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#A61717] disabled:opacity-45 transition whitespace-nowrap"
          >
            {aiLoading === 'exercises' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            <span>Extra-Übungen erstellen</span>
          </button>
        </div>

        {aiError && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900">
            {aiError}
          </div>
        )}
      </section>

      {aiExplanation && (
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
                    <p dir="ltr" lang="de" className="text-sm text-slate-900">
                      {ex.de}
                    </p>
                    <p dir="rtl" lang="ar" className="text-sm text-slate-700">
                      {ex.ar}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>
      )}

      {aiExercises.length > 0 && (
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
