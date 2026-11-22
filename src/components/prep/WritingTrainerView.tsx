import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  PenTool,
  Sparkles,
} from 'lucide-react';
import { WRITING_TASKS } from '../../data/prepModulesData';
import { requestWritingAiEvaluation } from '../../utils/apiClient';
import { t } from '../../utils/i18n';
import type {
  ExamProvider,
  PrepLevel,
  UiLanguage,
  WritingAiEvaluation,
} from '../../types/exam';

interface WritingTrainerViewProps {
  level: PrepLevel;
  provider: ExamProvider;
  lang: UiLanguage;
  authToken?: string | null;
  savedDrafts: Record<string, { text: string }>;
  pastEvaluations: WritingAiEvaluation[];
  onSaveDraft: (taskId: string, text: string) => void;
  onEvaluationComplete: (evaluation: WritingAiEvaluation) => void;
  onOpenClassicWriting: () => void;
  onBack: () => void;
}

export const WritingTrainerView: React.FC<WritingTrainerViewProps> = ({
  level,
  provider,
  lang,
  authToken,
  savedDrafts,
  pastEvaluations,
  onSaveDraft,
  onEvaluationComplete,
  onOpenClassicWriting,
  onBack,
}) => {
  const tasks = useMemo(() => {
    const exact = WRITING_TASKS.filter(
      (w) => w.level === level && w.providers.includes(provider)
    );
    return exact.length > 0 ? exact : WRITING_TASKS.filter((w) => w.level === level);
  }, [level, provider]);

  const [selectedId, setSelectedId] = useState(tasks[0]?.id ?? '');
  const activeTask = useMemo(
    () => tasks.find((w) => w.id === selectedId) ?? tasks[0],
    [tasks, selectedId]
  );

  const [text, setText] = useState(() => savedDrafts[activeTask?.id ?? '']?.text ?? '');
  const [showRedemittel, setShowRedemittel] = useState(true);
  const [showSample, setShowSample] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState((activeTask?.durationMinutes ?? 30) * 60);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<WritingAiEvaluation | null>(null);

  useEffect(() => {
    if (!activeTask) return;
    setText(savedDrafts[activeTask.id]?.text ?? '');
    setSecondsLeft(activeTask.durationMinutes * 60);
    setTimerRunning(false);
    setShowSample(false);
    setErrorMsg(null);
    const previous = pastEvaluations.find((e) => e.taskId === activeTask.id) ?? null;
    setEvaluation(previous);
  }, [activeTask?.id]);

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  if (!activeTask) return null;

  const wordCount = text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  const handleEvaluate = async () => {
    setErrorMsg(null);
    if (text.trim().length < 20) {
      setErrorMsg(
        lang === 'ar'
          ? 'يرجى كتابة نص لا يقل عن جملتين قبل طلب التصحيح الذكي.'
          : 'Bitte schreiben Sie mindestens einige Sätze, bevor Sie die KI-Korrektur starten.'
      );
      return;
    }

    onSaveDraft(activeTask.id, text);
    setIsEvaluating(true);
    try {
      const { evaluation: result } = await requestWritingAiEvaluation(
        {
          taskId: activeTask.id,
          level,
          provider,
          taskTitle: activeTask.title,
          situation: activeTask.situation,
          topic: activeTask.topic,
          instructions: activeTask.instructions,
          contentPoints: activeTask.contentPoints,
          register: activeTask.register,
          minWords: activeTask.minWords,
          studentText: text,
        },
        authToken
      );
      setEvaluation(result);
      onEvaluationComplete(result);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'KI-Korrektur fehlgeschlagen. Bitte versuchen Sie es erneut.'
      );
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162647] hover:text-[#C81E1E] mb-2 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            {t(lang, 'backToDashboard')}
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {level} {t(lang, 'writing')} —{' '}
            {lang === 'ar'
              ? 'مدرب الكتابة مع التصحيح الذكي (8 معايير)'
              : 'Schreibtrainer mit 8-Kriterien-KI-Korrektur'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {provider.toUpperCase()} {level} · {t(lang, 'trainingMaterialNotice')}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenClassicWriting}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
        >
          <FileText className="w-4 h-4" />
          {lang === 'ar' ? 'مهام الكتابة الإضافية' : 'Weitere telc-Schreibaufgaben'}
        </button>
      </div>

      {/* Task Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {tasks.map((task) => {
          const isActive = task.id === activeTask.id;
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => setSelectedId(task.id)}
              className={`text-start p-4 rounded-xl border transition ${
                isActive
                  ? 'bg-[#162647]/5 border-[#162647] text-[#162647]'
                  : 'bg-white border-slate-200 hover:border-[#162647]/35 text-slate-700'
              }`}
            >
              <div className="text-xs font-semibold text-[#C81E1E] uppercase">
                {task.taskCategory} · {task.register}
              </div>
              <div className="font-bold text-sm text-slate-900 mt-1">{task.title}</div>
              <div className="text-xs text-slate-500 mt-1">
                {task.recommendedWords} · {task.durationMinutes} min
              </div>
            </button>
          );
        })}
      </div>

      {/* Split Workspace: Prompt vs Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Official-style Prompt */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
              {activeTask.taskCategory} · {activeTask.register}
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-1">{activeTask.title}</h2>
            <p className="text-xs text-slate-500 mt-1">
              {lang === 'ar' ? 'الموضوع:' : 'Thema:'} {activeTask.topic}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 leading-relaxed space-y-2">
            <div className="font-bold text-slate-900">
              {lang === 'ar' ? 'الموقف الامتحاني:' : 'Prüfungssituation:'}
            </div>
            <p>{activeTask.situation}</p>
            <p className="text-slate-700 pt-1">{activeTask.instructions}</p>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              {lang === 'ar' ? 'النقاط المطلوبة (جميعها إلزامية):' : 'Erforderliche Inhaltspunkte:'}
            </div>
            <ul className="space-y-2">
              {activeTask.contentPoints.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-800"
                >
                  <span className="w-5 h-5 rounded-full bg-[#162647]/10 text-[#162647] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-xs text-slate-600 flex items-center justify-between pt-3 border-t border-slate-100">
            <span>
              {lang === 'ar' ? 'الطول الموصى به:' : 'Empfohlene Länge:'}{' '}
              <strong>{activeTask.recommendedWords}</strong>
            </span>
            <span>{activeTask.durationMinutes} min</span>
          </div>

          {/* Redemittel */}
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowRedemittel((v) => !v)}
              className="text-xs font-bold text-[#C81E1E] hover:underline flex items-center gap-1"
            >
              {showRedemittel ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {lang === 'ar' ? 'عبارات مساعدة (Redemittel)' : 'Redemittel ein-/ausblenden'}
            </button>
            {showRedemittel && (
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                {activeTask.redemittel.map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Sample Solution Toggle */}
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowSample((v) => !v)}
              className="text-xs font-bold text-slate-700 hover:text-[#C81E1E] flex items-center gap-1"
            >
              {showSample ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {lang === 'ar' ? 'عرض النموذج المثالي' : 'Musterlösung anzeigen'}
            </button>
            {showSample && (
              <pre className="mt-2.5 whitespace-pre-wrap font-sans text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-4 leading-relaxed">
                {activeTask.sampleSolution}
              </pre>
            )}
          </div>
        </aside>

        {/* Right: Writing Editor & AI Evaluation */}
        <section className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <PenTool className="w-4 h-4 text-[#C81E1E]" />
                {lang === 'ar' ? 'اكتب نصك هنا' : 'Dein Prüfungstext'}
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span
                  className={`font-semibold ${
                    wordCount >= activeTask.minWords ? 'text-emerald-700' : 'text-slate-600'
                  }`}
                >
                  {wordCount} / {activeTask.minWords}+{' '}
                  {lang === 'ar' ? 'كلمة' : 'Wörter'}
                </span>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
                >
                  <Clock className="w-3.5 h-3.5 text-[#C81E1E]" />
                  {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
                </button>
              </div>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onBlur={() => onSaveDraft(activeTask.id, text)}
              rows={13}
              placeholder={
                lang === 'ar'
                  ? 'ابدأ بكتابة نصك بالألمانية مع مراعاة جميع النقاط المطلوبة...'
                  : 'Schreibe deinen Text auf Deutsch. Achte auf Anrede, Absätze, alle Inhaltspunkte und passenden Schluss...'
              }
              className="w-full rounded-xl border border-slate-200 p-4 text-[15px] leading-relaxed text-slate-900 focus:outline-none focus:border-[#162647] resize-y"
            />

            {errorMsg && (
              <div className="flex items-start gap-2 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onSaveDraft(activeTask.id, text)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                {lang === 'ar' ? 'حفظ المسودة' : 'Entwurf speichern'}
              </button>

              <button
                type="button"
                disabled={isEvaluating}
                onClick={handleEvaluate}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] transition shadow-sm disabled:opacity-60 whitespace-nowrap"
              >
                {isEvaluating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                {isEvaluating
                  ? lang === 'ar'
                    ? 'جاري تحليل النص وفق 8 معايير...'
                    : 'KI analysiert deinen Text (8 Kriterien)...'
                  : lang === 'ar'
                    ? 'تصحيح ذكي وفق 8 معايير'
                    : 'KI-Korrektur starten (8 Kriterien)'}
              </button>
            </div>
          </div>

          {/* 8-Criteria AI Evaluation Report */}
          {evaluation && (
            <div className="bg-white border-2 border-[#162647]/20 rounded-2xl p-6 space-y-6">
              {/* Disclaimer & Overall Score */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="text-xs font-semibold text-[#C81E1E]">
                    {evaluation.formatBandLabel}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mt-1">
                    {lang === 'ar'
                      ? 'نتيجة التصحيح الذكي (8 معايير)'
                      : 'KI-Korrekturbericht (8 Kriterien)'}
                  </h3>
                </div>
                <div className="text-start sm:text-end">
                  <div className="text-3xl font-bold text-[#162647]">
                    {evaluation.estimatedPercentage}%
                  </div>
                  <div className="text-xs font-semibold text-slate-600">
                    {evaluation.estimatedPassed
                      ? lang === 'ar'
                        ? 'تقدير: ضمن مستوى النجاح'
                        : 'Übungseinschätzung: Bestanden-Bereich'
                      : lang === 'ar'
                        ? 'تقدير: يحتاج مزيداً من التدريب'
                        : 'Übungseinschätzung: Weiter trainieren'}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 space-y-1">
                <div>{evaluation.disclaimerDe}</div>
                <div dir="rtl">{evaluation.disclaimerAr}</div>
              </div>

              {/* Summary */}
              <div className="space-y-1.5 text-sm">
                <p className="text-slate-800 leading-relaxed">{evaluation.summaryDe}</p>
                <p dir="rtl" className="text-[#162647] leading-relaxed">
                  {evaluation.summaryAr}
                </p>
              </div>

              {/* 8 Criteria Breakdown */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900">
                  {lang === 'ar' ? 'تقييم المعايير الثمانية' : 'Bewertung der 8 Kriterien'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {evaluation.criteria.map((c) => (
                    <div
                      key={c.id}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900">
                          {lang === 'ar' ? c.labelAr : c.labelDe}
                        </span>
                        <span className="text-xs font-bold text-[#162647]">
                          {c.score} / {c.maxScore}
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#C81E1E] rounded-full"
                          style={{ width: `${(c.score / c.maxScore) * 100}%` }}
                        />
                      </div>
                      <p className="text-xs text-slate-600">
                        {lang === 'ar' ? c.commentAr : c.commentDe}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Marked Errors */}
              {evaluation.errors.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900">
                    {lang === 'ar'
                      ? 'الأخطاء المحددة والشرح'
                      : 'Markierte Fehler & Erklärungen'}
                  </h4>
                  <div className="space-y-2.5">
                    {evaluation.errors.map((err, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1"
                      >
                        <div className="text-xs font-bold uppercase text-slate-500">
                          {err.category}
                        </div>
                        <div className="text-sm">
                          <span className="text-rose-700 line-through me-2">{err.original}</span>
                          <span className="font-bold text-emerald-700">{err.correction}</span>
                        </div>
                        <div className="text-xs text-slate-700">{err.explanationDe}</div>
                        <div dir="rtl" className="text-xs text-[#162647]">
                          {err.explanationAr}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Improvement Tips */}
              {(evaluation.improvementTipsDe.length > 0 ||
                evaluation.improvementTipsAr.length > 0) && (
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-slate-900">
                    {lang === 'ar' ? 'نصائح عملية للتحسين' : 'Konkrete Verbesserungsvorschläge'}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {(lang === 'ar'
                      ? evaluation.improvementTipsAr
                      : evaluation.improvementTipsDe
                    ).map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Corrected Version & Better Model Solution */}
              <div className="grid grid-cols-1 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">
                    {lang === 'ar' ? 'النسخة المصححة من نصك' : 'Korrigierte Version deines Textes'}
                  </h4>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 bg-[#162647]/[0.04] border border-[#162647]/20 rounded-xl p-4 leading-relaxed">
                    {evaluation.correctedVersion}
                  </pre>
                </div>

                {evaluation.betterModelSolution && (
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-2">
                      {lang === 'ar'
                        ? `نموذج محسن بمستوى ${level}`
                        : `Bessere Musterlösung (${level}-Niveau)`}
                    </h4>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-4 leading-relaxed">
                      {evaluation.betterModelSolution}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
