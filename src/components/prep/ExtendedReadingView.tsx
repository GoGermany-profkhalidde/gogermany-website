import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  RotateCcw,
} from 'lucide-react';
import { EXTENDED_READING_LESSONS } from '../../data/prepModulesData';
import { t } from '../../utils/i18n';
import type {
  ExamProvider,
  ExerciseProgress,
  PrepLevel,
  UiLanguage,
} from '../../types/exam';

interface ExtendedReadingViewProps {
  level: PrepLevel;
  provider: ExamProvider;
  lang: UiLanguage;
  progressMap: Record<string, ExerciseProgress>;
  onSaveProgress: (lessonId: string, score: number, maxScore: number) => void;
  onOpenClassicReading: () => void;
  onBack: () => void;
}

export const ExtendedReadingView: React.FC<ExtendedReadingViewProps> = ({
  level,
  provider,
  lang,
  progressMap,
  onSaveProgress,
  onOpenClassicReading,
  onBack,
}) => {
  const lessons = useMemo(() => {
    const exact = EXTENDED_READING_LESSONS.filter(
      (l) => l.level === level && l.providers.includes(provider)
    );
    return exact.length > 0
      ? exact
      : EXTENDED_READING_LESSONS.filter((l) => l.level === level);
  }, [level, provider]);

  const [selectedId, setSelectedId] = useState(lessons[0]?.id ?? '');
  const activeLesson = useMemo(
    () => lessons.find((l) => l.id === selectedId) ?? lessons[0],
    [lessons, selectedId]
  );

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const selectLesson = (id: string) => {
    setSelectedId(id);
    setAnswers({});
    setChecked(false);
  };

  if (!activeLesson) return null;

  const score = activeLesson.questions.reduce(
    (s, q) => s + (answers[q.number] === q.correct ? 1 : 0),
    0
  );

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
            {level} {t(lang, 'reading')} ({provider.toUpperCase()})
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {t(lang, 'trainingMaterialNotice')}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenClassicReading}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
        >
          <FileText className="w-4 h-4" />
          {lang === 'ar'
            ? 'تمارين القراءة الكلاسيكية (تبديل متجدد)'
            : 'Alle Lesen 1–3 Übungen (dynamische Rotation)'}
        </button>
      </div>

      {/* Lesson Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {lessons.map((lesson) => {
          const isActive = lesson.id === activeLesson.id;
          const prog = progressMap[lesson.id];
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => selectLesson(lesson.id)}
              className={`text-start p-4 rounded-xl border transition ${
                isActive
                  ? 'bg-[#162647]/5 border-[#162647] text-[#162647]'
                  : 'bg-white border-slate-200 hover:border-[#162647]/35 text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#C81E1E]">
                <span className="uppercase">{lesson.genre}</span>
                {prog?.completed && <CheckCircle2 className="w-4 h-4 text-[#C81E1E]" />}
              </div>
              <div className="font-bold text-sm text-slate-900 mt-1">{lesson.title}</div>
              <div className="text-xs text-slate-500 mt-1">{lesson.subtitle}</div>
            </button>
          );
        })}
      </div>

      {/* Split Reading Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Reading Text */}
        <article className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <div className="text-xs font-semibold text-[#C81E1E]">
                {activeLesson.trainingBadge}
              </div>
              <h2 className="text-xl font-bold text-slate-900 mt-1">
                {activeLesson.passageTitle}
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Clock className="w-4 h-4 text-[#C81E1E]" />
              {activeLesson.durationMinutes} min
            </div>
          </div>

          <div className="space-y-4 text-[15px] leading-relaxed text-slate-800">
            {activeLesson.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {activeLesson.vocabularyHints && activeLesson.vocabularyHints.length > 0 && (
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#C81E1E]" />
                {lang === 'ar' ? 'مساعدة في المفردات' : 'Wortschatzhilfe zum Text'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeLesson.vocabularyHints.map((vh, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                  >
                    <div className="font-bold text-slate-900">{vh.term}</div>
                    <div className="text-slate-600 mt-0.5">{vh.de}</div>
                    <div dir="rtl" className="text-[#162647] font-semibold mt-0.5">
                      {vh.ar}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Questions Panel */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {lang === 'ar' ? 'أسئلة الفهم' : 'Aufgaben zum Text'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {activeLesson.focusSkills.join(' · ')}
            </p>
          </div>

          <div className="space-y-4">
            {activeLesson.questions.map((q) => {
              const picked = answers[q.number];
              return (
                <div
                  key={q.number}
                  className="p-4 rounded-xl border border-slate-200 space-y-3"
                >
                  <div className="text-sm font-semibold text-slate-900">
                    {q.number}. {q.prompt}
                  </div>
                  <div className="space-y-2">
                    {q.options.map((opt) => {
                      const sel = picked === opt.key;
                      const right = checked && opt.key === q.correct;
                      const wrong = checked && sel && opt.key !== q.correct;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={checked}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.number]: opt.key }))
                          }
                          className={`w-full text-start px-3.5 py-2.5 rounded-lg border text-sm transition ${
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

                  {checked && (
                    <div className="text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
                      <div className="text-slate-800">{q.explanationDe}</div>
                      {q.explanationAr && (
                        <div dir="rtl" className="text-[#162647]">
                          {q.explanationAr}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {!checked ? (
              <button
                type="button"
                onClick={() => {
                  setChecked(true);
                  onSaveProgress(activeLesson.id, score, activeLesson.questions.length);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] transition whitespace-nowrap"
              >
                {t(lang, 'checkAnswers')}
              </button>
            ) : (
              <>
                <div className="text-sm font-bold text-emerald-700">
                  {score} / {activeLesson.questions.length}{' '}
                  {lang === 'ar' ? 'صحيحة' : 'richtig'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setChecked(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t(lang, 'reset')}
                </button>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
