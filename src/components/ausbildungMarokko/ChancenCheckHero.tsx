import {
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  GraduationCap,
  Info,
  MessageCircle,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import {
  BILINGUAL_GLOSSARY,
  GERMAN_LEVEL_OPTIONS,
  SCHOOL_DEGREE_OPTIONS,
  SECTOR_OPTIONS,
} from '../../data/ausbildungMarokkoData';
import type {
  AusbildungProfession,
  AusbildungSector,
  ChancenCheckEvaluation,
  GermanLevelOption,
  SavedFavoriteItem,
  SchoolDegreeOption,
} from '../../types/ausbildungMarokko';
import type { CareerPresetId } from '../../types/careerStudio';
import {
  buildWhatsAppShareUrl,
  formatTodayGermanDate,
} from '../../utils/ausbildungMarokkoLogic';

interface ChancenCheckHeroProps {
  germanLevel: GermanLevelOption;
  schoolDegree: SchoolDegreeOption;
  sector: AusbildungSector;
  evaluation: ChancenCheckEvaluation;
  favoriteKeys: Set<string>;
  onChangeGermanLevel: (val: GermanLevelOption) => void;
  onChangeSchoolDegree: (val: SchoolDegreeOption) => void;
  onChangeSector: (val: AusbildungSector) => void;
  onToggleFavorite: (item: Omit<SavedFavoriteItem, 'status' | 'savedAtIso'>) => void;
  onLaunchStudio: (params: {
    profession: string;
    employer?: string;
    presetId: CareerPresetId;
  }) => void;
}

export function ChancenCheckHero({
  germanLevel,
  schoolDegree,
  sector,
  evaluation,
  favoriteKeys,
  onChangeGermanLevel,
  onChangeSchoolDegree,
  onChangeSector,
  onToggleFavorite,
  onLaunchStudio,
}: ChancenCheckHeroProps) {
  const [showGlossary, setShowGlossary] = useState(false);
  const [showAllMatches, setShowAllMatches] = useState(false);

  const todayLabel = formatTodayGermanDate();
  const visibleProfessions: AusbildungProfession[] = showAllMatches
    ? evaluation.matchingProfessions
    : evaluation.matchingProfessions.slice(0, 6);

  const heroWhatsAppUrl = buildWhatsAppShareUrl({
    title: 'Ausbildungsplätze für Marokkaner in Deutschland (Direkt & Aktuell)',
    subtitle: `${evaluation.badgeDe} · ${evaluation.matchingProfessions.length} passende Berufe`,
    salaryHint: `Ø ${evaluation.avgSalaryYear1.toLocaleString('de-DE')} € – ${evaluation.avgSalaryYear3.toLocaleString('de-DE')} € brutto/Monat`,
  });

  const ampelStyles =
    evaluation.trafficLight === 'green'
      ? {
          wrap: 'border-emerald-300 bg-emerald-50/90 text-emerald-950',
          dot: 'bg-emerald-500',
          badge: 'bg-emerald-700 text-white',
          iconColor: 'text-emerald-700',
        }
      : {
          wrap: 'border-amber-300 bg-amber-50/90 text-amber-950',
          dot: 'bg-amber-500',
          badge: 'bg-amber-600 text-white',
          iconColor: 'text-amber-700',
        };

  return (
    <section
      aria-labelledby="ausbildung-marokko-hero-title"
      data-testid="chancen-check-hero"
      className="space-y-6"
    >
      {/* Hero Banner Header with Dynamic Freshness Date & WhatsApp Share */}
      <div className="rounded-2xl bg-[#0F1B33] text-white border border-white/10 shadow-xl overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#0F1B33] via-[#C81E1E] to-[#FBBF24]" />
        <div className="p-5 sm:p-7 lg:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200">
              <CalendarDays className="h-3.5 w-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
              <span data-testid="dynamic-freshness-date">{todayLabel}</span>
            </div>

            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-whatsapp-share-btn"
              className="inline-flex items-center gap-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] px-3.5 py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Per WhatsApp teilen</span>
            </a>
          </div>

          <div className="space-y-2.5 max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
              GoGermany · Prof. Khalid · Zentrale Ausbildungs-Plattform für Marokko
            </p>
            <h1
              id="ausbildung-marokko-hero-title"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight"
            >
              Ausbildungsplätze für Marokkaner{' '}
              <span className="text-[#FBBF24]">(Direkt &amp; Aktuell)</span>
            </h1>
            <p
              dir="rtl"
              lang="ar"
              className="text-sm sm:text-base font-semibold text-slate-200 leading-relaxed"
            >
              أفضل مقاعد التكوين المهني في ألمانيا للمغاربة (مباشرة ومحدّثة يومياً) – احسب حظوظك في 3 ثوانٍ، احفظ الشركات المناسبة، وأنشئ ملف التقديم فوراً.
            </p>
          </div>

          {/* 3-Sekunden-Chancen-Check Selector Panel */}
          <div className="rounded-xl bg-white text-slate-900 p-4 sm:p-6 shadow-lg border border-slate-200 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-[#0F1B33]">
                  Interaktiver 3-Sekunden-Chancen-Check
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Wähle Niveau, Abschluss &amp; Bereich – sieh sofort deine Visum-Ampel &amp; Gehälter.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGlossary((prev) => !prev)}
                data-testid="toggle-bilingual-glossary-btn"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 text-xs font-bold text-[#0F1B33] transition-colors cursor-pointer"
              >
                <Info className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                <span>Begriffe DE / AR erklärt</span>
                {showGlossary ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Bilingual Compact Glossary Helper */}
            {showGlossary && (
              <div
                data-testid="bilingual-glossary-panel"
                className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5"
              >
                {BILINGUAL_GLOSSARY.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-lg bg-white border border-slate-200 p-3 space-y-1.5"
                  >
                    <p className="text-xs font-extrabold text-[#0F1B33]">{entry.termDe}</p>
                    <p dir="rtl" lang="ar" className="text-xs font-bold text-[#C81E1E]">
                      {entry.termAr}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">{entry.explanationDe}</p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-[11px] text-slate-600 leading-relaxed border-t border-slate-100 pt-1.5"
                    >
                      {entry.explanationAr}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* 3 Quick Selectors */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* a) Deutsch-Niveau */}
              <div className="space-y-2">
                <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0F1B33]">
                  <BookOpen className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span>1. Deutsch-Niveau</span>
                </label>
                <div className="grid grid-cols-1 gap-2" role="radiogroup" aria-label="Deutsch-Niveau">
                  {GERMAN_LEVEL_OPTIONS.map((opt) => {
                    const active = germanLevel === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        data-testid={`chancen-level-${opt.id}`}
                        onClick={() => onChangeGermanLevel(opt.id)}
                        className={`w-full rounded-lg border px-3 py-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#0F1B33] bg-[#0F1B33] text-white shadow-sm'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-bold">{opt.labelDe}</span>
                          <span
                            dir="rtl"
                            lang="ar"
                            className={`text-[11px] font-semibold ${
                              active ? 'text-[#FBBF24]' : 'text-slate-500'
                            }`}
                          >
                            {opt.labelAr}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* b) Schulabschluss */}
              <div className="space-y-2">
                <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0F1B33]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span>2. Schulabschluss</span>
                </label>
                <div className="grid grid-cols-1 gap-2" role="radiogroup" aria-label="Schulabschluss">
                  {SCHOOL_DEGREE_OPTIONS.map((opt) => {
                    const active = schoolDegree === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        data-testid={`chancen-degree-${opt.id}`}
                        onClick={() => onChangeSchoolDegree(opt.id)}
                        className={`w-full rounded-lg border px-3 py-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#0F1B33] bg-[#0F1B33] text-white shadow-sm'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-bold">{opt.labelDe}</span>
                          <span
                            dir="rtl"
                            lang="ar"
                            className={`text-[11px] font-semibold ${
                              active ? 'text-[#FBBF24]' : 'text-slate-500'
                            }`}
                          >
                            {opt.labelAr}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* c) Wunschbereich */}
              <div className="space-y-2">
                <label
                  htmlFor="chancen-sector-select"
                  className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0F1B33]"
                >
                  <Award className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span>3. Wunschbereich</span>
                </label>
                <select
                  id="chancen-sector-select"
                  data-testid="chancen-sector-select"
                  value={sector}
                  onChange={(e) => onChangeSector(e.target.value as AusbildungSector)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-[#0F1B33] focus:border-[#0F1B33] focus:outline-none focus:ring-2 focus:ring-[#0F1B33]/20"
                >
                  {SECTOR_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.labelDe} — {opt.labelAr}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  {SECTOR_OPTIONS.map((opt) => {
                    const active = sector === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangeSector(opt.id)}
                        className={`rounded-md border px-2 py-1.5 text-[11px] font-bold text-left truncate transition-colors cursor-pointer ${
                          active
                            ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {opt.labelDe}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Instant Visum- & Erfolgs-Ampel Result Box */}
            <div
              data-testid="chancen-result-box"
              className={`rounded-xl border p-4 sm:p-5 space-y-3 ${ampelStyles.wrap}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <span className={`h-3 w-3 rounded-full ${ampelStyles.dot}`} aria-hidden="true" />
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-extrabold ${ampelStyles.badge}`}
                  >
                    {evaluation.badgeDe}
                  </span>
                </div>
                <span className="text-xs font-extrabold text-[#0F1B33] tabular-nums">
                  {evaluation.matchingProfessions.length} passende Ausbildungsberufe · Ø{' '}
                  {evaluation.avgSalaryYear1.toLocaleString('de-DE')} € –{' '}
                  {evaluation.avgSalaryYear3.toLocaleString('de-DE')} € / Monat
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
                  <ShieldCheck className={`h-5 w-5 shrink-0 ${ampelStyles.iconColor}`} aria-hidden="true" />
                  <span>{evaluation.headlineDe}</span>
                </h3>
                <p dir="rtl" lang="ar" className="text-sm font-bold opacity-90">
                  {evaluation.headlineAr}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm leading-relaxed">
                <p>{evaluation.summaryDe}</p>
                <p dir="rtl" lang="ar" className="font-medium">
                  {evaluation.summaryAr}
                </p>
              </div>

              <div className="rounded-lg bg-white/80 border border-current/15 px-3.5 py-2.5 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <span className="font-bold text-[#0F1B33]">{evaluation.nextStepDe}</span>
                <span dir="rtl" lang="ar" className="font-semibold text-slate-700">
                  {evaluation.nextStepAr}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Matching Professions Grid */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F1B33]">
              Passende Ausbildungsberufe für dein Profil ({evaluation.matchingProfessions.length})
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Konkrete monatliche Ausbildungsvergütung (1., 2. &amp; 3. Lehrjahr brutto in Euro) &amp; Visum-Einschätzung für Marokkaner
            </p>
          </div>
          {evaluation.matchingProfessions.length > 6 && (
            <button
              type="button"
              onClick={() => setShowAllMatches((prev) => !prev)}
              className="rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0F1B33] cursor-pointer"
            >
              {showAllMatches
                ? 'Weniger anzeigen'
                : `Alle ${evaluation.matchingProfessions.length} Berufe anzeigen`}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visibleProfessions.map((prof) => {
            const favKey = `prof:${prof.id}`;
            const isSaved = favoriteKeys.has(favKey);
            const shareUrl = buildWhatsAppShareUrl({
              title: `${prof.titleDe} (${prof.titleAr})`,
              subtitle: prof.visaBadgeDe,
              salaryHint: `1. LJ: ${prof.salaryYear1} € · 2. LJ: ${prof.salaryYear2} € · 3. LJ: ${prof.salaryYear3} € brutto`,
            });

            return (
              <article
                key={prof.id}
                data-testid={`profession-card-${prof.id}`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  {/* Top row: Sector + Star */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-[#C81E1E]">
                        {prof.sectorLabelDe} · {prof.durationYears} Jahre
                      </span>
                      <h3 className="text-base font-extrabold text-[#0F1B33] leading-snug">
                        {prof.titleDe}
                      </h3>
                      <p dir="rtl" lang="ar" className="text-xs font-bold text-slate-600">
                        {prof.titleAr}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onToggleFavorite({
                          key: favKey,
                          kind: 'profession',
                          title: prof.titleDe,
                          subtitle: `${prof.salaryYear1} € – ${prof.salaryYear3} € brutto · ${prof.recommendedLevelLabel}`,
                          sectorLabel: prof.sectorLabelDe,
                          professionForStudio: prof.titleDe,
                          studioPresetId: prof.studioPresetId,
                        })
                      }
                      aria-label={isSaved ? `${prof.titleDe} aus Merkliste entfernen` : `${prof.titleDe} merken`}
                      data-testid={`star-prof-${prof.id}`}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                        isSaved
                          ? 'border-[#FBBF24] bg-amber-50 text-amber-900'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-400'
                      }`}
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${
                          isSaved ? 'fill-[#FBBF24] text-[#D97706]' : 'text-slate-500'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{isSaved ? 'Gemerkt' : 'Merken'}</span>
                    </button>
                  </div>

                  {/* Visa Ampel */}
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs">
                    <p className="font-bold text-emerald-900 flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span>{prof.visaBadgeDe}</span>
                    </p>
                    <p dir="rtl" lang="ar" className="text-[11px] font-semibold text-emerald-800 mt-0.5">
                      {prof.visaBadgeAr}
                    </p>
                  </div>

                  {/* 1., 2., 3. Lehrjahr Ausbildungsvergütung */}
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500 mb-2">
                      Ausbildungsvergütung (brutto / Monat)
                    </p>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-md bg-white border border-slate-200 py-1.5 px-1">
                        <p className="text-[10px] font-semibold text-slate-500">1. Lehrjahr</p>
                        <p className="text-sm font-extrabold text-[#0F1B33] tabular-nums">
                          {prof.salaryYear1.toLocaleString('de-DE')} €
                        </p>
                      </div>
                      <div className="rounded-md bg-white border border-slate-200 py-1.5 px-1">
                        <p className="text-[10px] font-semibold text-slate-500">2. Lehrjahr</p>
                        <p className="text-sm font-extrabold text-[#0F1B33] tabular-nums">
                          {prof.salaryYear2.toLocaleString('de-DE')} €
                        </p>
                      </div>
                      <div className="rounded-md bg-white border border-slate-200 py-1.5 px-1">
                        <p className="text-[10px] font-semibold text-slate-500">3. Lehrjahr</p>
                        <p className="text-sm font-extrabold text-emerald-700 tabular-nums">
                          {prof.salaryYear3.toLocaleString('de-DE')} €
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed">{prof.shortSummaryDe}</p>
                  <p dir="rtl" lang="ar" className="text-xs text-slate-600 leading-relaxed">
                    {prof.moroccoTipAr}
                  </p>
                </div>

                {/* Actions */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-col gap-2">
                  <button
                    type="button"
                    data-testid={`studio-cta-prof-${prof.id}`}
                    onClick={() =>
                      onLaunchStudio({
                        profession: prof.titleDe,
                        presetId: prof.studioPresetId,
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F1B33] hover:bg-[#192D54] px-3.5 py-2.5 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                    <span>Jetzt Anschreiben &amp; Lebenslauf erstellen</span>
                  </button>
                  <a
                    href={shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 hover:bg-emerald-100 px-3 py-2 text-xs font-bold text-emerald-800 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                    <span>Per WhatsApp teilen</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
