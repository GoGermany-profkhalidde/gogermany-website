import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  BookOpen,
  Languages,
  Lightbulb,
  AlertTriangle,
  Scale,
  Quote,
} from 'lucide-react';
import type { ExamCenterQuestion, FontSizeScale } from '../../types/examCenter';
import { resolveMultilingualTrapNote } from '../../utils/examCenterEngine';
import { getFontScaleClasses } from '../../utils/examCenterStorage';

interface PedagogicalExplanationCardProps {
  question: ExamCenterQuestion;
  studentAnswerKey?: string;
  fontSizeScale: FontSizeScale;
}

type SupportLang = 'de' | 'ar' | 'fr' | 'darija';

export const PedagogicalExplanationCard: React.FC<PedagogicalExplanationCardProps> = ({
  question,
  studentAnswerKey,
  fontSizeScale,
}) => {
  const [supportLang, setSupportLang] = useState<SupportLang>('de');
  const fontClasses = getFontScaleClasses(fontSizeScale);

  const isCorrect = Boolean(
    studentAnswerKey &&
      studentAnswerKey.trim().toLowerCase() === question.correctKey.trim().toLowerCase()
  );

  const studentOption = question.options.find(
    (o) => o.key.toLowerCase() === (studentAnswerKey || '').toLowerCase()
  );
  const correctOption = question.options.find(
    (o) => o.key.toLowerCase() === question.correctKey.toLowerCase()
  );

  const expl = question.explanation;
  const multilingualTraps = resolveMultilingualTrapNote(question);
  const showArabic = supportLang === 'ar';

  return (
    <div
      className={`mt-4 rounded-2xl border-2 overflow-hidden ${
        isCorrect ? 'border-emerald-300 bg-emerald-50/40' : 'border-rose-300 bg-rose-50/40'
      }`}
    >
      {/* Top Verdict Banner + Multilingual Support Selector (DE | العربية | Français | الدارجة) */}
      <div
        className={`px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b ${
          isCorrect
            ? 'bg-emerald-100/70 border-emerald-200 text-emerald-950'
            : 'bg-rose-100/70 border-rose-200 text-rose-950'
        }`}
      >
        <div className="flex items-center gap-2.5 font-bold text-base">
          {isCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
          ) : (
            <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
          )}
          <span className="tabular-nums">
            Aufgabe {question.number}: {isCorrect ? 'Richtig gelöst' : 'Leider falsch'}{' '}
            ({isCorrect ? question.points : 0}/{question.points} Punkte)
          </span>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 bg-white/90 rounded-xl p-1 border border-slate-300"
          role="group"
          aria-label="Erklärungssprache wählen"
        >
          <Languages className="w-3.5 h-3.5 text-slate-600 ml-1.5 mr-0.5 shrink-0" />
          {(
            [
              { id: 'de', label: 'Deutsch' },
              { id: 'ar', label: 'العربية' },
              { id: 'fr', label: 'Français' },
              { id: 'darija', label: 'الدارجة' },
            ] as const
          ).map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => setSupportLang(lang.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                supportLang === lang.id
                  ? 'bg-[#0B1426] text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dedicated Multilingual Grammar/Vocab Trap Banner when Français or Darija is active */}
      {(supportLang === 'fr' || supportLang === 'darija') && (
        <div className="px-5 sm:px-6 py-4 bg-amber-50/90 border-b border-amber-200">
          {supportLang === 'fr' ? (
            <div className="space-y-1">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                Explication rapide · Piège de grammaire / vocabulaire (Français)
              </p>
              <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                {multilingualTraps.fr}
              </p>
            </div>
          ) : (
            <div dir="rtl" className="space-y-1">
              <p className="text-xs font-extrabold text-amber-900">
                شرح مختصر بالدارجة المغربية · رد البال من فخ القواعد والمفردات
              </p>
              <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                {multilingualTraps.darija}
              </p>
            </div>
          )}
        </div>
      )}

      {/* 10-Point Structured Pedagogical Breakdown */}
      <div className={`p-5 sm:p-6 space-y-4 bg-white ${fontClasses.optionText}`}>
        {/* Points 1, 2, 3: Original Question, Student Answer, Correct Answer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              1. Vollständige Frage
            </p>
            <p className="font-semibold text-slate-900">{question.prompt}</p>
          </div>
          <div
            className={`p-3.5 rounded-xl border ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-wider opacity-75 mb-1">
              2. Ihre Antwort
            </p>
            <p className="font-semibold">
              {studentOption
                ? `${studentOption.key.toUpperCase()}) ${studentOption.label}`
                : 'Keine Antwort gewählt'}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1">
              3. Richtige Lösung
            </p>
            <p className="font-bold">
              {correctOption
                ? `${correctOption.key.toUpperCase()}) ${correctOption.label}`
                : question.correctKey}
            </p>
          </div>
        </div>

        {/* Point 4: Reason Correct */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            4. Begründung der richtigen Lösung
          </p>
          <p className="text-slate-900">{expl.reasonCorrectDe}</p>
          {showArabic && (
            <p
              dir="rtl"
              className="text-slate-800 bg-emerald-50/70 p-3 rounded-lg border border-emerald-200 leading-relaxed"
            >
              {expl.reasonCorrectAr}
            </p>
          )}
        </div>

        {/* Point 5: Why Other Options Are Wrong */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
            <XCircle className="w-4 h-4" />
            5. Warum andere Antwortmöglichkeiten falsch sind
          </p>
          <p className="text-slate-900">{expl.whyOthersWrongDe}</p>
          {showArabic && (
            <p
              dir="rtl"
              className="text-slate-800 bg-rose-50/70 p-3 rounded-lg border border-rose-200 leading-relaxed"
            >
              {expl.whyOthersWrongAr}
            </p>
          )}
        </div>

        {/* Point 6: Highlighted Evidence Quote */}
        {expl.evidenceQuote && (
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-300 space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
              <Quote className="w-4 h-4" />
              6. Relevante Textstelle (im Text grün hervorgehoben)
            </p>
            <blockquote className="text-emerald-950 font-semibold italic">
              „{expl.evidenceQuote}“
            </blockquote>
          </div>
        )}

        {/* Point 7: Difficult Words */}
        {expl.difficultWords.length > 0 && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-sky-700" />
              7. Wichtige &amp; schwierige Wörter
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {expl.difficultWords.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-white border border-slate-200 flex flex-col gap-1"
                >
                  <span className="font-bold text-[#0B1426]">{item.word}</span>
                  <span className="text-sm text-slate-700">{item.de}</span>
                  {(showArabic || supportLang === 'darija') && (
                    <span dir="rtl" className="text-sm font-semibold text-sky-900">
                      {item.ar}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Points 8, 9, 10: Grammar Rule, Typical Mistake, Extra Study Tip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-sky-50/60 border border-sky-200 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
              <Scale className="w-4 h-4" />
              8. Grammatikregel
            </p>
            <p className="text-sm text-slate-900">{expl.grammarRuleDe}</p>
            {showArabic && (
              <p dir="rtl" className="text-sm text-sky-950 pt-2 border-t border-sky-200">
                {expl.grammarRuleAr}
              </p>
            )}
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              9. Typischer Fehler
            </p>
            <p className="text-sm text-slate-900">{expl.typicalMistakeDe}</p>
            {showArabic && (
              <p dir="rtl" className="text-sm text-amber-950 pt-2 border-t border-amber-200">
                {expl.typicalMistakeAr}
              </p>
            )}
          </div>

          <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4" />
              10. Lerntipp
            </p>
            <p className="text-sm text-slate-900">{expl.studyTipDe}</p>
            {showArabic && (
              <p dir="rtl" className="text-sm text-indigo-950 pt-2 border-t border-indigo-200">
                {expl.studyTipAr}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
