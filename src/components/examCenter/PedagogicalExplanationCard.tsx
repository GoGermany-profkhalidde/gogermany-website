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
  Clock,
  GitCompareArrows,
} from 'lucide-react';
import type { ExamCenterQuestion, FontSizeScale } from '../../types/examCenter';
import {
  resolveMultilingualTrapNote,
  resolveTenPointExplanation,
} from '../../utils/examCenterEngine';
import { getFontScaleClasses } from '../../utils/examCenterStorage';
import { BidiArabicText } from '../learningCenter/BidiArabicText';

interface PedagogicalExplanationCardProps {
  question: ExamCenterQuestion;
  studentAnswerKey?: string;
  fontSizeScale: FontSizeScale;
}

type SupportLang = 'both' | 'de' | 'ar' | 'fr' | 'darija';

export const PedagogicalExplanationCard: React.FC<PedagogicalExplanationCardProps> = ({
  question,
  studentAnswerKey,
  fontSizeScale,
}) => {
  // Default to bilingual Deutsch (LTR above) + Arabisch (RTL directly underneath)
  const [supportLang, setSupportLang] = useState<SupportLang>('both');
  const fontClasses = getFontScaleClasses(fontSizeScale);

  const isCorrect = Boolean(
    studentAnswerKey &&
      studentAnswerKey.trim().toLowerCase() === question.correctKey.trim().toLowerCase()
  );

  const studentOption = question.options.find(
    (o) => o.key.toLowerCase() === (studentAnswerKey || '').toLowerCase()
  );

  const ten = resolveTenPointExplanation(question);
  const multilingualTraps = resolveMultilingualTrapNote(question);

  const showGerman = supportLang === 'both' || supportLang === 'de' || supportLang === 'fr';
  const showArabic = supportLang === 'both' || supportLang === 'ar' || supportLang === 'darija';

  return (
    <div
      data-testid={`ten-point-explanation-${question.id}`}
      className={`mt-4 rounded-2xl border-2 overflow-hidden ${
        isCorrect ? 'border-emerald-300 bg-emerald-50/40' : 'border-rose-300 bg-rose-50/40'
      }`}
    >
      {/* Top Verdict Banner + Language Selector */}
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
          className="inline-flex flex-wrap items-center gap-1 bg-white/95 rounded-xl p-1 border border-slate-300"
          role="group"
          aria-label="Erklärungssprache wählen"
        >
          <Languages className="w-3.5 h-3.5 text-slate-600 ml-1.5 mr-0.5 shrink-0" />
          {(
            [
              { id: 'both', label: 'DE + العربية' },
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

      {/* Optional Français / Moroccan Darija Quick-Trap Banner */}
      {(supportLang === 'fr' || supportLang === 'darija') && (
        <div className="px-5 sm:px-6 py-4 bg-amber-50/90 border-b border-amber-200">
          {supportLang === 'fr' ? (
            <div dir="ltr" className="space-y-1">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                Explication rapide · Piège de grammaire / vocabulaire (Français)
              </p>
              <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                {multilingualTraps.fr}
              </p>
            </div>
          ) : (
            <div dir="rtl" lang="ar" className="space-y-1">
              <p className="text-xs font-extrabold text-amber-900">
                شرح مختصر بالدارجة المغربية · رد البال من فخ القواعد والمفردات
              </p>
              <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                <BidiArabicText text={multilingualTraps.darija} />
              </p>
            </div>
          )}
        </div>
      )}

      {/* Exact 10-Point Pedagogical Analysis (Deutsch LTR above, Arabisch RTL directly underneath) */}
      <div className={`p-5 sm:p-6 space-y-4 bg-white ${fontClasses.optionText}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
          <p dir="ltr" className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426]">
            10-Punkte-Prüfungsanalyse (Deutsch + Arabisch)
          </p>
          <p dir="rtl" lang="ar" className="text-xs font-bold text-slate-600">
            التحليل البيداغوجي الشامل من 10 نقاط (ألماني + عربي)
          </p>
        </div>

        {/* 1. Richtige Lösung / الإجابة الصحيحة + Studenten-Antwort */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p dir="ltr" className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                1. Richtige Lösung
              </p>
              {showArabic && (
                <p dir="rtl" lang="ar" className="text-xs font-bold text-emerald-900">
                  1. الإجابة الصحيحة
                </p>
              )}
            </div>
            <p dir="ltr" className="font-extrabold text-base text-emerald-950">
              {ten.correctAnswerLabel}
            </p>
          </div>

          <div
            className={`p-4 rounded-xl border space-y-1.5 ${
              isCorrect
                ? 'bg-slate-50 border-slate-200 text-slate-900'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p dir="ltr" className="text-xs font-extrabold uppercase tracking-wider opacity-80">
                Ihre gewählte Antwort
              </p>
              {showArabic && (
                <p dir="rtl" lang="ar" className="text-xs font-bold opacity-80">
                  إجابتك المختارة
                </p>
              )}
            </div>
            <p dir="ltr" className="font-semibold">
              {studentOption
                ? `${studentOption.key.toUpperCase()}) ${studentOption.label}`
                : 'Keine Antwort gewählt'}
            </p>
          </div>
        </div>

        {/* 2. Kernsatz aus dem Text / الجملة المفتاحية في النص */}
        {ten.evidenceQuote && (
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-300 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p
                dir="ltr"
                className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5"
              >
                <Quote className="w-4 h-4 shrink-0" />
                2. Kernsatz aus dem Text (grün markiert)
              </p>
              {showArabic && (
                <p dir="rtl" lang="ar" className="text-xs font-bold text-emerald-900">
                  2. الجملة المفتاحية في النص
                </p>
              )}
            </div>
            <blockquote dir="ltr" className="text-emerald-950 font-semibold italic leading-relaxed">
              „{ten.evidenceQuote}“
            </blockquote>
          </div>
        )}

        {/* 3. Warum diese Antwort stimmt / لماذا هذه الإجابة صحيحة */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p
              dir="ltr"
              className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              3. Warum diese Antwort stimmt
            </p>
            {showArabic && (
              <p dir="rtl" lang="ar" className="text-xs font-bold text-emerald-900">
                3. لماذا هذه الإجابة صحيحة
              </p>
            )}
          </div>
          {showGerman && (
            <p dir="ltr" className="text-slate-900 leading-relaxed">
              {ten.reasonCorrectDe}
            </p>
          )}
          {showArabic && (
            <p
              dir="rtl"
              lang="ar"
              className="text-slate-800 bg-emerald-50/70 p-3 rounded-lg border border-emerald-200 leading-relaxed"
            >
              <BidiArabicText text={ten.reasonCorrectAr} />
            </p>
          )}
        </div>

        {/* 4. Warum die anderen Optionen falsch sind (Fallen) / لماذا الخيارات الأخرى خاطئة (الفخاخ) */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p
              dir="ltr"
              className="text-xs font-extrabold uppercase tracking-wider text-rose-800 flex items-center gap-1.5"
            >
              <XCircle className="w-4 h-4 shrink-0" />
              4. Warum die anderen Optionen falsch sind (Fallen)
            </p>
            {showArabic && (
              <p dir="rtl" lang="ar" className="text-xs font-bold text-rose-900">
                4. لماذا الخيارات الأخرى خاطئة (الفخاخ)
              </p>
            )}
          </div>
          {showGerman && (
            <p dir="ltr" className="text-slate-900 leading-relaxed">
              {ten.whyOthersWrongDe}
            </p>
          )}
          {showArabic && (
            <p
              dir="rtl"
              lang="ar"
              className="text-slate-800 bg-rose-50/70 p-3 rounded-lg border border-rose-200 leading-relaxed"
            >
              <BidiArabicText text={ten.whyOthersWrongAr} />
            </p>
          )}
        </div>

        {/* 5. Wichtige Synonyme (Text ↔ Aufgabe) & 6. Grammatik-Struktur */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-violet-50/60 border border-violet-200 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <p
                dir="ltr"
                className="text-xs font-extrabold uppercase tracking-wider text-violet-900 flex items-center gap-1.5"
              >
                <GitCompareArrows className="w-4 h-4 shrink-0" />
                5. Wichtige Synonyme (Text ↔ Aufgabe)
              </p>
              {showArabic && (
                <p dir="rtl" lang="ar" className="text-xs font-bold text-violet-900">
                  5. المرادفات المهمة في الامتحان
                </p>
              )}
            </div>
            {showGerman && (
              <p dir="ltr" className="text-sm font-medium text-slate-900 leading-relaxed">
                {ten.synonymsDe}
              </p>
            )}
            {showArabic && (
              <p
                dir="rtl"
                lang="ar"
                className="text-sm text-violet-950 pt-2 border-t border-violet-200 leading-relaxed"
              >
                <BidiArabicText text={ten.synonymsAr} />
              </p>
            )}
          </div>

          <div className="p-4 rounded-xl bg-sky-50/60 border border-sky-200 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <p
                dir="ltr"
                className="text-xs font-extrabold uppercase tracking-wider text-sky-900 flex items-center gap-1.5"
              >
                <Scale className="w-4 h-4 shrink-0" />
                6. Grammatik-Struktur
              </p>
              {showArabic && (
                <p dir="rtl" lang="ar" className="text-xs font-bold text-sky-900">
                  6. القاعدة النحوية المرتبطة
                </p>
              )}
            </div>
            {showGerman && (
              <p dir="ltr" className="text-sm text-slate-900 leading-relaxed">
                {ten.grammarRuleDe}
              </p>
            )}
            {showArabic && (
              <p
                dir="rtl"
                lang="ar"
                className="text-sm text-sky-950 pt-2 border-t border-sky-200 leading-relaxed"
              >
                <BidiArabicText text={ten.grammarRuleAr} />
              </p>
            )}
          </div>
        </div>

        {/* 7. Wortschatz-Liste (DE + AR) / أهم المفردات */}
        {ten.difficultWords.length > 0 && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p
                dir="ltr"
                className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5"
              >
                <BookOpen className="w-4 h-4 text-sky-700 shrink-0" />
                7. Wortschatz-Liste (DE + AR)
              </p>
              {showArabic && (
                <p dir="rtl" lang="ar" className="text-xs font-bold text-slate-700">
                  7. أهم المفردات
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ten.difficultWords.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-white border border-slate-200 flex flex-col gap-1"
                >
                  <span dir="ltr" className="font-bold text-[#0B1426]">
                    {item.word}
                  </span>
                  {showGerman && (
                    <span dir="ltr" className="text-sm text-slate-700">
                      {item.de}
                    </span>
                  )}
                  {showArabic && (
                    <span dir="rtl" lang="ar" className="text-sm font-semibold text-sky-900">
                      <BidiArabicText text={item.ar} />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. Typischer Schülerfehler · 9. Zeitmanagement-Tipp · 10. Profi-Strategie von Prof. Khalid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
            <div className="space-y-0.5">
              <p
                dir="ltr"
                className="text-xs font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5"
              >
                <AlertTriangle className="w-4 h-4 shrink-0" />
                8. Typischer Schülerfehler
              </p>
              {showArabic && (
                <p dir="rtl" lang="ar" className="text-[11px] font-bold text-amber-900">
                  8. خطأ شائع يجب تجنبه
                </p>
              )}
            </div>
            {showGerman && (
              <p dir="ltr" className="text-sm text-slate-900 leading-relaxed">
                {ten.typicalMistakeDe}
              </p>
            )}
            {showArabic && (
              <p
                dir="rtl"
                lang="ar"
                className="text-sm text-amber-950 pt-2 border-t border-amber-200 leading-relaxed"
              >
                <BidiArabicText text={ten.typicalMistakeAr} />
              </p>
            )}
          </div>

          <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2">
            <div className="space-y-0.5">
              <p
                dir="ltr"
                className="text-xs font-extrabold uppercase tracking-wider text-teal-900 flex items-center gap-1.5"
              >
                <Clock className="w-4 h-4 shrink-0" />
                9. Zeitmanagement-Tipp
              </p>
              {showArabic && (
                <p dir="rtl" lang="ar" className="text-[11px] font-bold text-teal-900">
                  9. نصيحة لإدارة الوقت
                </p>
              )}
            </div>
            {showGerman && (
              <p dir="ltr" className="text-sm text-slate-900 leading-relaxed">
                {ten.timeTipDe}
              </p>
            )}
            {showArabic && (
              <p
                dir="rtl"
                lang="ar"
                className="text-sm text-teal-950 pt-2 border-t border-teal-200 leading-relaxed"
              >
                <BidiArabicText text={ten.timeTipAr} />
              </p>
            )}
          </div>

          <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2">
            <div className="space-y-0.5">
              <p
                dir="ltr"
                className="text-xs font-extrabold uppercase tracking-wider text-indigo-900 flex items-center gap-1.5"
              >
                <Lightbulb className="w-4 h-4 shrink-0" />
                10. Profi-Strategie (Prof. Khalid)
              </p>
              {showArabic && (
                <p dir="rtl" lang="ar" className="text-[11px] font-bold text-indigo-900">
                  10. استراتيجية الأستاذ خالد للنجاح
                </p>
              )}
            </div>
            {showGerman && (
              <p dir="ltr" className="text-sm text-slate-900 leading-relaxed">
                {ten.studyTipDe}
              </p>
            )}
            {showArabic && (
              <p
                dir="rtl"
                lang="ar"
                className="text-sm text-indigo-950 pt-2 border-t border-indigo-200 leading-relaxed"
              >
                <BidiArabicText text={ten.studyTipAr} />
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
