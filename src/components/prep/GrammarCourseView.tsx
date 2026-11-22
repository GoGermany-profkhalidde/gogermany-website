import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  RotateCcw,
} from 'lucide-react';
import { getGrammarCourseByLevel } from '../../data/grammarCourseData';
import { t } from '../../utils/i18n';
import type { ExerciseProgress, PrepLevel, UiLanguage } from '../../types/exam';

interface GrammarCourseViewProps {
  level: PrepLevel;
  lang: UiLanguage;
  progressMap: Record<string, ExerciseProgress>;
  onSaveProgress: (lessonId: string, score: number, maxScore: number) => void;
  onOpenClassicGrammar: () => void;
  onBack: () => void;
}

export const GrammarCourseView: React.FC<GrammarCourseViewProps> = ({
  level,
  lang,
  progressMap,
  onSaveProgress,
  onOpenClassicGrammar,
  onBack,
}) => {
  const lessons = useMemo(() => getGrammarCourseByLevel(level), [level]);
  const [selectedId, setSelectedId] = useState<string>(lessons[0]?.id ?? '');
  const activeLesson = useMemo(
    () => lessons.find((l) => l.id === selectedId) ?? lessons[0],
    [lessons, selectedId]
  );

  const [practiceAns, setPracticeAns] = useState<Record<number, string>>({});
  const [practiceChecked, setPracticeChecked] = useState(false);

  const [examAns, setExamAns] = useState<Record<number, string>>({});
  const [examChecked, setExamChecked] = useState(false);

  const [testAns, setTestAns] = useState<Record<number, string>>({});
  const [testChecked, setTestChecked] = useState(false);

  const switchLesson = (id: string) => {
    setSelectedId(id);
    setPracticeAns({});
    setPracticeChecked(false);
    setExamAns({});
    setExamChecked(false);
    setTestAns({});
    setTestChecked(false);
  };

  if (!activeLesson) return null;

  const difficultyLabel = (d: string) => {
    if (d === 'grundlage') return lang === 'ar' ? 'أساسي' : 'Stufe 1 · Grundlage';
    if (d === 'mittel') return lang === 'ar' ? 'متوسط' : 'Stufe 2 · Aufbau';
    return lang === 'ar' ? 'متقدم' : 'Stufe 3 · Prüfungsniveau';
  };

  const finalScore = activeLesson.finalTest.reduce(
    (sum, q) => sum + (testAns[q.number] === q.correct ? 1 : 0),
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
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
            {level} {t(lang, 'grammar')} —{' '}
            {lang === 'ar'
              ? 'مسار القواعد المنهجي (10 خطوات)'
              : 'Systematischer 10-Schritte-Grammatikkurs'}
          </h1>
        </div>
        <button
          type="button"
          onClick={onOpenClassicGrammar}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
        >
          <FileText className="w-4 h-4" />
          {lang === 'ar' ? 'تمارين القواعد الإضافية' : 'Weitere Grammatik-Drills'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Lessons Ordered by Difficulty */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-2 pb-2">
            {lang === 'ar' ? 'الدروس حسب الصعوبة' : 'Lektionen nach Schwierigkeit'}
          </div>
          {lessons.map((lesson) => {
            const isActive = lesson.id === activeLesson.id;
            const prog = progressMap[lesson.id];
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => switchLesson(lesson.id)}
                className={`w-full text-start p-3.5 rounded-xl border transition ${
                  isActive
                    ? 'bg-[#162647]/5 border-[#162647] text-[#162647]'
                    : 'bg-white border-slate-200 hover:border-[#162647]/35 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-emerald-700">
                    {lesson.order}. {difficultyLabel(lesson.difficulty)}
                  </span>
                  {prog?.completed && (
                    <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0" />
                  )}
                </div>
                <div className="font-bold text-sm text-slate-900 mt-1">{lesson.topic}</div>
                <div dir="rtl" className="text-xs text-slate-500 mt-0.5">
                  {lesson.topicAr}
                </div>
              </button>
            );
          })}
        </aside>

        {/* Right Content: Systematic 10-Step Lesson */}
        <main className="lg:col-span-8 space-y-6">
          {/* Step 1, 2, 3: Thema + DE + AR/Darija Explanations */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                1. {lang === 'ar' ? 'الموضوع' : 'Thema'} · {difficultyLabel(activeLesson.difficulty)}
              </span>
              <h2 className="text-2xl font-bold text-slate-900 mt-1">{activeLesson.topic}</h2>
              <p dir="rtl" className="text-base font-semibold text-[#162647] mt-0.5">
                {activeLesson.topicAr}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                2. {lang === 'ar' ? 'الشرح بالألمانية' : 'Erklärung auf Deutsch'}
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {activeLesson.explanationDe}
              </p>
            </div>

            <div
              dir="rtl"
              className="p-4 rounded-xl bg-[#162647]/[0.04] border border-[#162647]/20"
            >
              <div className="text-xs font-bold text-[#162647] mb-1.5">
                3. الشرح المبسط بالعربية والدارجة المغربية
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {activeLesson.explanationArDarija}
              </p>
            </div>
          </section>

          {/* Step 4 & 5: Regeln & Beispiele */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#C81E1E]" />
                4. {lang === 'ar' ? 'القواعد الأساسية' : 'Klare Regeln'}
              </h3>
              <ul className="mt-3 space-y-2">
                {activeLesson.rules.map((rule, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-800"
                  >
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-[#162647] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-base font-bold text-slate-900 mb-3">
                5. {lang === 'ar' ? 'أمثلة عملية' : 'Beispiele'}
              </h3>
              <div className="space-y-2.5">
                {activeLesson.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <span className="text-sm font-semibold text-slate-900">{ex.de}</span>
                    <span dir="rtl" className="text-xs text-[#162647]">
                      {ex.ar}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Step 6: Typische Fehler */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              6. {lang === 'ar' ? 'الأخطاء الشائعة وتصحيحها' : 'Typische Fehler vermeiden'}
            </h3>
            <div className="space-y-3">
              {activeLesson.typicalMistakes.map((m, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5"
                >
                  <div className="text-sm text-rose-700 line-through">{m.wrong}</div>
                  <div className="text-sm font-bold text-emerald-700">{m.right}</div>
                  <div className="text-xs text-slate-600">{m.noteDe}</div>
                  <div dir="rtl" className="text-xs text-slate-600">
                    {m.noteAr}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Step 7 & 8: Übungen & Lösungen */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              7 & 8.{' '}
              {lang === 'ar'
                ? 'تمارين تطبيقية مع الحلول والشرح'
                : 'Übungen mit Lösungen & Erklärungen'}
            </h3>
            <div className="space-y-4">
              {activeLesson.practiceQuestions.map((q) => {
                const picked = practiceAns[q.number];
                return (
                  <div
                    key={q.number}
                    className="p-4 rounded-xl border border-slate-200 space-y-3"
                  >
                    <div className="text-sm font-semibold text-slate-900">
                      {q.number}. {q.prompt}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => {
                        const sel = picked === opt.key;
                        const right = practiceChecked && opt.key === q.correct;
                        const wrong = practiceChecked && sel && opt.key !== q.correct;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            disabled={practiceChecked}
                            onClick={() =>
                              setPracticeAns((p) => ({ ...p, [q.number]: opt.key }))
                            }
                            className={`px-3.5 py-2.5 rounded-lg border text-sm text-start transition ${
                              right
                                ? 'bg-emerald-50 border-emerald-500 text-[#162647] font-semibold'
                                : wrong
                                  ? 'bg-rose-50 border-rose-400 text-rose-900'
                                  : sel
                                    ? 'bg-[#162647]/5 border-[#162647] text-[#162647] font-medium'
                                    : 'bg-white border-slate-200 hover:border-[#162647]/35 text-slate-700'
                            }`}
                          >
                            <span className="font-bold uppercase me-2">{opt.key})</span>
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>
                    {practiceChecked && (
                      <div className="text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
                        <div className="text-slate-800">{q.explanationDe}</div>
                        <div dir="rtl" className="text-[#162647]">
                          {q.explanationAr}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-3">
              {!practiceChecked ? (
                <button
                  type="button"
                  onClick={() => setPracticeChecked(true)}
                  className="px-5 py-2.5 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] whitespace-nowrap"
                >
                  {lang === 'ar' ? 'إظهار الحلول والشرح' : 'Lösungen & Erklärungen prüfen'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setPracticeAns({});
                    setPracticeChecked(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t(lang, 'reset')}
                </button>
              )}
            </div>
          </section>

          {/* Step 9: Prüfungsnahe Aufgaben */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              9.{' '}
              {lang === 'ar'
                ? 'تمارين بصيغة الامتحان (Sprachbausteine / سياق حقيقي)'
                : 'Prüfungsnahe Aufgaben (Goethe / telc / ÖSD)'}
            </h3>
            <div className="space-y-4">
              {activeLesson.examTasks.map((task) => {
                const picked = examAns[task.number];
                return (
                  <div
                    key={task.number}
                    className="p-4 rounded-xl border border-slate-200 space-y-3"
                  >
                    <div className="text-xs font-bold uppercase text-emerald-700">
                      {task.contextLabel}
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {task.sentenceWithGap}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {task.options.map((opt) => {
                        const sel = picked === opt.key;
                        const right = examChecked && opt.key === task.correct;
                        const wrong = examChecked && sel && opt.key !== task.correct;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            disabled={examChecked}
                            onClick={() =>
                              setExamAns((p) => ({ ...p, [task.number]: opt.key }))
                            }
                            className={`px-3.5 py-2 rounded-lg border text-sm transition ${
                              right
                                ? 'bg-emerald-50 border-emerald-500 text-[#162647] font-semibold'
                                : wrong
                                  ? 'bg-rose-50 border-rose-400 text-rose-900'
                                  : sel
                                    ? 'bg-[#162647]/5 border-[#162647] text-[#162647] font-medium'
                                    : 'bg-white border-slate-200 hover:border-[#162647]/35 text-slate-700'
                            }`}
                          >
                            <span className="font-bold uppercase me-1.5">{opt.key})</span>
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>
                    {examChecked && (
                      <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg">
                        {task.explanationDe}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            {!examChecked ? (
              <button
                type="button"
                onClick={() => setExamChecked(true)}
                className="px-5 py-2.5 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] whitespace-nowrap"
              >
                {t(lang, 'checkAnswers')}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setExamAns({});
                  setExamChecked(false);
                }}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                {t(lang, 'reset')}
              </button>
            )}
          </section>

          {/* Step 10: Abschlusstest */}
          <section className="bg-white border-2 border-emerald-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#C81E1E]" />
              <h3 className="text-base font-bold text-slate-900">
                10.{' '}
                {lang === 'ar'
                  ? 'الاختبار الختامي للدرس (يحفظ في تقدمك)'
                  : 'Abschlusstest der Lektion (wird im Fortschritt gespeichert)'}
              </h3>
            </div>

            <div className="space-y-4">
              {activeLesson.finalTest.map((q) => {
                const picked = testAns[q.number];
                return (
                  <div
                    key={q.number}
                    className="p-4 rounded-xl border border-slate-200 space-y-3"
                  >
                    <div className="text-sm font-semibold text-slate-900">
                      {q.number}. {q.prompt}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => {
                        const sel = picked === opt.key;
                        const right = testChecked && opt.key === q.correct;
                        const wrong = testChecked && sel && opt.key !== q.correct;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            disabled={testChecked}
                            onClick={() =>
                              setTestAns((p) => ({ ...p, [q.number]: opt.key }))
                            }
                            className={`px-3.5 py-2.5 rounded-lg border text-sm text-start transition ${
                              right
                                ? 'bg-emerald-50 border-emerald-500 text-[#162647] font-semibold'
                                : wrong
                                  ? 'bg-rose-50 border-rose-400 text-rose-900'
                                  : sel
                                    ? 'bg-[#162647]/5 border-[#162647] text-[#162647] font-medium'
                                    : 'bg-white border-slate-200 hover:border-[#162647]/35 text-slate-700'
                            }`}
                          >
                            <span className="font-bold uppercase me-2">{opt.key})</span>
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>
                    {testChecked && (
                      <div className="text-xs bg-slate-50 p-3 rounded-lg space-y-1">
                        <div className="text-slate-800">{q.explanationDe}</div>
                        <div dir="rtl" className="text-[#162647]">
                          {q.explanationAr}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {!testChecked ? (
                <button
                  type="button"
                  onClick={() => {
                    setTestChecked(true);
                    onSaveProgress(activeLesson.id, finalScore, activeLesson.finalTest.length);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] whitespace-nowrap"
                >
                  {lang === 'ar' ? 'تصحيح وحفظ الاختبار الختامي' : 'Abschlusstest auswerten'}
                </button>
              ) : (
                <>
                  <div className="text-base font-bold text-emerald-700">
                    {finalScore} / {activeLesson.finalTest.length}{' '}
                    {lang === 'ar' ? 'نقاط — تم الحفظ في ملفك' : 'Punkte — im Lernstand gespeichert'}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setTestAns({});
                      setTestChecked(false);
                    }}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    {t(lang, 'reset')}
                  </button>
                </>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};
