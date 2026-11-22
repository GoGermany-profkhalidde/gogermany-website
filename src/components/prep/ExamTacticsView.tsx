import React from 'react';
import { ArrowLeft, CheckCircle2, Clock, Compass } from 'lucide-react';
import { getExamProviderSpec, PROVIDER_LIST } from '../../data/examProviders';
import { pickText, t } from '../../utils/i18n';
import type { ExamProvider, PrepLevel, UiLanguage } from '../../types/exam';

interface ExamTacticsViewProps {
  level: PrepLevel;
  provider: ExamProvider;
  lang: UiLanguage;
  onChangeProvider: (provider: ExamProvider) => void;
  onStartSimulation: () => void;
  onBack: () => void;
}

export const ExamTacticsView: React.FC<ExamTacticsViewProps> = ({
  level,
  provider,
  lang,
  onChangeProvider,
  onStartSimulation,
  onBack,
}) => {
  const spec = getExamProviderSpec(provider, level);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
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
            {level} {t(lang, 'tactics')}
          </h1>
          <p className="text-sm text-slate-600 mt-1">{spec.officialName}</p>
        </div>

        <button
          type="button"
          onClick={onStartSimulation}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] transition whitespace-nowrap"
        >
          <Clock className="w-4 h-4" />
          {t(lang, 'simulations')}
        </button>
      </div>

      {/* Provider Switcher */}
      <div className="flex flex-wrap gap-2">
        {PROVIDER_LIST.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onChangeProvider(p.id)}
            className={`px-4 py-2 rounded-xl border text-sm font-semibold transition whitespace-nowrap ${
              provider === p.id
                ? 'bg-[#C81E1E] text-white border-[#C81E1E]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#162647]/35'
            }`}
          >
            {p.label} {level}
          </button>
        ))}
      </div>

      {/* Passing Rule */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <Compass className="w-5 h-5 text-[#C81E1E]" />
          <span>{lang === 'ar' ? 'قاعدة النجاح الرسمية' : 'Bestehensregelung'}</span>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          {pickText(lang, spec.passingRule)}
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-2.5 pe-4 text-start">{lang === 'ar' ? 'الوحدة' : 'Modul'}</th>
                <th className="py-2.5 pe-4 text-start">{lang === 'ar' ? 'المدة' : 'Dauer'}</th>
                <th className="py-2.5 pe-4 text-start">{lang === 'ar' ? 'الأجزاء' : 'Teile'}</th>
                <th className="py-2.5 text-start">{lang === 'ar' ? 'النقاط' : 'Punkte'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {spec.modules.map((m) => (
                <tr key={m.id}>
                  <td className="py-3 pe-4 font-semibold text-slate-900">
                    {pickText(lang, m.label)}
                  </td>
                  <td className="py-3 pe-4 text-slate-700">{m.durationMinutes} min</td>
                  <td className="py-3 pe-4 text-slate-700">{m.partsCount}</td>
                  <td className="py-3 text-slate-700">
                    {m.maxPoints} ({lang === 'ar' ? 'نجاح' : 'ab'} {m.passingPoints})
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Time Management & Tactics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#C81E1E]" />
            {lang === 'ar' ? 'خطة إدارة الوقت' : 'Zeitmanagement-Plan'}
          </h2>
          <ul className="space-y-3">
            {spec.timeManagementTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" />
                <span>{pickText(lang, tip)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#C81E1E]" />
            {lang === 'ar' ? 'تكتيك الامتحان العملي' : 'Prüfungstaktik'}
          </h2>
          <ul className="space-y-3">
            {spec.examTactics.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" />
                <span>{pickText(lang, tip)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
