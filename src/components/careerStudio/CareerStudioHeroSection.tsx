import React from 'react';
import {
  ArrowRight,
  Check,
  FileCheck2,
  FileText,
  Printer,
  Sparkles,
} from 'lucide-react';

interface CareerStudioHeroSectionProps {
  onSelectCv: () => void;
  onSelectCoverLetter: () => void;
}

export const CareerStudioHeroSection: React.FC<CareerStudioHeroSectionProps> = ({
  onSelectCv,
  onSelectCoverLetter,
}) => {
  return (
    <section
      className="space-y-8"
      aria-labelledby="career-studio-hero-heading"
      data-testid="career-studio-hero"
    >
      {/* Main Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0B1426] text-white border border-slate-800 shadow-lg">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 88% 18%, #FBBF24 0%, transparent 42%), radial-gradient(circle at 12% 85%, #C81E1E 0%, transparent 45%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FBBF24]">
              Karriereunterstützung – Hilfe bei der Jobsuche
            </p>

            <h1
              id="career-studio-hero-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Wir unterstützen Sie bei der Bewerbung in Deutschland
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Erstellen Sie in wenigen Minuten einen professionellen deutschen Lebenslauf (CV) und
              ein überzeugendes Motivationsschreiben für Ausbildung, Studium oder Job.
            </p>

            {/* Two Prominent Primary Action Buttons */}
            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onSelectCv}
                data-testid="hero-cta-cv"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] text-[#0B1426] font-bold px-6 py-3.5 text-base shadow-sm transition-colors cursor-pointer"
              >
                <FileText className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Lebenslauf (CV) erstellen</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onSelectCoverLetter}
                data-testid="hero-cta-cover-letter"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white hover:bg-slate-100 text-[#0B1426] font-bold px-6 py-3.5 text-base shadow-sm transition-colors cursor-pointer"
              >
                <Sparkles className="w-5 h-5 shrink-0 text-[#C81E1E]" aria-hidden="true" />
                <span>Motivationsbrief schreiben</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <p
              className="pt-2 text-sm text-slate-400"
              dir="rtl"
              lang="ar"
            >
              دعم التقديم في ألمانيا: أنشئ سيرة ذاتية ألمانية احترافية (Lebenslauf) ورسالة تحفيز
              وفق معيار DIN 5008 للتكوين المهني أو الدراسة أو العمل، جاهزة للطباعة كملف PDF.
            </p>
          </div>
        </div>
      </div>

      {/* Two Clear Tool Cards Below Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tool 1 Overview */}
        <article className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:border-slate-300 transition-colors">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Werkzeug 1 · Tabellarischer CV
                </p>
                <h2
                  className="mt-1 text-xl font-bold text-slate-900"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Deutscher Lebenslauf-Generator
                </h2>
              </div>
              <div className="w-11 h-11 rounded-xl bg-[#0B1426] text-[#FBBF24] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Schritt-für-Schritt zum übersichtlichen tabellarischen Lebenslauf nach deutschem
              Standard – mit optionalem Bewerbungsfoto, Live-Vorschau, 5 modernen Design-Vorlagen
              und 1-Klick Berufs-Mustern.
            </p>

            <ul className="space-y-2 text-sm text-slate-700 pt-1">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Für Ausbildung, Studium, Arbeitsplatz &amp; Anerkennung</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  5 moderne Design-Vorlagen: Berlin, München, Frankfurt, Hamburg &amp; Kompakt
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Sauberer DIN-A4-PDF-Export ohne Website-Menüs</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={onSelectCv}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1426] hover:bg-slate-800 text-white font-semibold px-5 py-3 text-sm transition-colors cursor-pointer"
            >
              <span>Lebenslauf (CV) erstellen</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Tool 2 Overview */}
        <article className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:border-slate-300 transition-colors">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Werkzeug 2 · DIN-5008-Brief
                </p>
                <h2
                  className="mt-1 text-xl font-bold text-slate-900"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Motivationsbrief- &amp; Anschreiben-Generator
                </h2>
              </div>
              <div className="w-11 h-11 rounded-xl bg-[#0F766E] text-white flex items-center justify-center shrink-0">
                <FileCheck2 className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Formuliert ein individuelles, druckreifes Anschreiben oder Motivationsschreiben auf
              überzeugendem Geschäftsdeutsch – exakt im deutschen DIN-5008-Briefformat.
            </p>

            <ul className="space-y-2 text-sm text-slate-700 pt-1">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Vorlagen für Pflege, Hotel, Technik, IT, Studium &amp; Fachkräfte</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Absender, Empfänger, Datum, Betreff, Anrede &amp; Grußformel</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Direkt bearbeiten, kopieren oder als DIN-A4-PDF drucken</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={onSelectCoverLetter}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold px-5 py-3 text-sm transition-colors cursor-pointer"
            >
              <span>Motivationsbrief schreiben</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>

      {/* Compact Standards Strip */}
      <div className="rounded-xl bg-white border border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
        <div className="flex items-center gap-2 font-medium text-slate-800">
          <Printer className="w-4 h-4 text-[#0B1426] shrink-0" aria-hidden="true" />
          <span>100 % deutscher Bewerbungsstandard (Tabellarischer CV &amp; DIN 5008)</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-slate-500">
          <span>Entwürfe werden lokal im Browser gespeichert</span>
          <span>Direkter DIN-A4-PDF-Druck ohne Wasserzeichen</span>
        </div>
      </div>
    </section>
  );
};
