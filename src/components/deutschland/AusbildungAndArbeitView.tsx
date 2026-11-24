import {
  Bookmark,
  BookmarkCheck,
  Briefcase,
  Building2,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
  Search,
} from 'lucide-react';
import { useState } from 'react';
import {
  AUSBILDUNG_BRANCHES,
  GERMAN_BUNDESLAENDER,
  OFFICIAL_AUSBILDUNG_PORTALS,
} from '../../data/deutschland/ausbildungData';
import {
  ARBEIT_GUIDES,
  OFFICIAL_JOB_PORTALS,
} from '../../data/deutschland/arbeitAndStudiumData';
import type {
  AusbildungBranch,
  AusbildungOccupation,
  DeutschlandLang,
  JobListing,
} from '../../types/deutschlandCenter';
import {
  filterAusbildung,
  filterJobs,
  sanitizeExternalUrl,
} from '../../utils/deutschlandEngine';

interface AusbildungAndArbeitViewProps {
  mode: 'ausbildung' | 'arbeit';
  lang: DeutschlandLang;
  occupations: AusbildungOccupation[];
  jobs: JobListing[];
  savedAusbildungIds: string[];
  savedJobIds: string[];
  onToggleSaveAusbildung: (id: string) => void;
  onToggleSaveJob: (id: string) => void;
  onJumpToBewerbung: (prefillTarget: string) => void;
}

export function AusbildungAndArbeitView({
  mode,
  lang,
  occupations,
  jobs,
  savedAusbildungIds,
  savedJobIds,
  onToggleSaveAusbildung,
  onToggleSaveJob,
  onJumpToBewerbung,
}: AusbildungAndArbeitViewProps) {
  // Ausbildung filters
  const [ausbQuery, setAusbQuery] = useState('');
  const [ausbBranch, setAusbBranch] = useState<AusbildungBranch | 'Alle'>('Alle');
  const [ausbBundesland, setAusbBundesland] = useState('Alle');
  const [ausbCity, setAusbCity] = useState('');
  const [ausbType, setAusbType] = useState<'Alle' | 'Dual' | 'Schulisch'>('Alle');
  const [ausbStartMonth, setAusbStartMonth] = useState('Alle');
  const [selectedOccupationId, setSelectedOccupationId] = useState<string | null>(
    occupations[0]?.id ?? null
  );

  // Arbeit filters
  const [jobQuery, setJobQuery] = useState('');
  const [jobCity, setJobCity] = useState('');
  const [jobBundesland, setJobBundesland] = useState('Alle');
  const [jobType, setJobType] = useState<'Alle' | 'Vollzeit' | 'Teilzeit'>('Alle');
  const [jobExp, setJobExp] = useState<'Alle' | JobListing['experienceLevel']>('Alle');
  const [jobQual, setJobQual] = useState<'Alle' | JobListing['qualification']>('Alle');
  const [jobMinSalary, setJobMinSalary] = useState(0);

  if (mode === 'ausbildung') {
    const filtered = filterAusbildung(occupations, {
      query: ausbQuery,
      branch: ausbBranch,
      bundesland: ausbBundesland,
      city: ausbCity,
      trainingType: ausbType,
      startMonth: ausbStartMonth,
    });

    const activeOcc =
      filtered.find((o) => o.id === selectedOccupationId) || filtered[0] || null;

    return (
      <section aria-labelledby="ausbildung-heading" className="space-y-6">
        <div className="border-b border-slate-200 pb-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
            {lang === 'ar'
              ? 'قاعدة بيانات التكوين المهني في ألمانيا (9 قطاعات)'
              : 'Umfangreiche Ausbildungsdatenbank · Alle 9 Branchen'}
          </p>
          <h2 id="ausbildung-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
            {lang === 'ar' ? 'التكوين المهني في ألمانيا (Ausbildung)' : 'Ausbildung in Deutschland'}
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
            {lang === 'ar'
              ? 'اكتشف أهم مهن التكوين المهني المزدوج والمدرسي مع المدة، الشروط، مستوى اللغة المطلوب، التعويض التقريبي والروابط الرسمية للبحث.'
              : 'Vergleiche gefragte duale und schulische Ausbildungsberufe mit Dauer, Voraussetzungen, Deutschkenntnissen, tarifabhängigen Vergütungsrichtwerten und offiziellen Ausbildungsportalen.'}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <label htmlFor="ausb-search" className="sr-only">
              Ausbildungsberuf suchen
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="ausb-search"
              type="search"
              value={ausbQuery}
              onChange={(e) => setAusbQuery(e.target.value)}
              placeholder="Beruf, z. B. Pflege, IT, Mechatronik..."
              className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm text-slate-900 focus:border-[#111E36] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ausb-branch" className="sr-only">
              Branche
            </label>
            <select
              id="ausb-branch"
              value={ausbBranch}
              onChange={(e) => setAusbBranch(e.target.value as AusbildungBranch | 'Alle')}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              <option value="Alle">Alle 9 Branchen</option>
              {AUSBILDUNG_BRANCHES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ausb-bundesland" className="sr-only">
              Bundesland
            </label>
            <select
              id="ausb-bundesland"
              value={ausbBundesland}
              onChange={(e) => setAusbBundesland(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              <option value="Alle">Alle Bundesländer</option>
              {GERMAN_BUNDESLAENDER.map((bl) => (
                <option key={bl} value={bl}>
                  {bl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ausb-type" className="sr-only">
              Ausbildungsart
            </label>
            <select
              id="ausb-type"
              value={ausbType}
              onChange={(e) => setAusbType(e.target.value as 'Alle' | 'Dual' | 'Schulisch')}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              <option value="Alle">Dual & Schulisch</option>
              <option value="Dual">Duale Ausbildung</option>
              <option value="Schulisch">Schulische Ausbildung</option>
            </select>
          </div>

          <div className="flex gap-2">
            <label htmlFor="ausb-start" className="sr-only">
              Startmonat
            </label>
            <select
              id="ausb-start"
              value={ausbStartMonth}
              onChange={(e) => setAusbStartMonth(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              <option value="Alle">Start: Alle</option>
              <option value="Februar">Februar / März</option>
              <option value="April">April</option>
              <option value="August">August</option>
              <option value="September">September</option>
              <option value="Oktober">Oktober</option>
            </select>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label htmlFor="ausb-city" className="sr-only">
              Stadt filtern
            </label>
            <input
              id="ausb-city"
              type="text"
              value={ausbCity}
              onChange={(e) => setAusbCity(e.target.value)}
              placeholder="Nach Stadt filtern (z. B. München, Berlin, Hamburg, Stuttgart...)"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-slate-600 sm:col-span-2 lg:col-span-3">
            <span>
              <strong>{filtered.length}</strong> von {occupations.length} Ausbildungsberufen angezeigt
            </span>
            <button
              type="button"
              onClick={() => {
                setAusbQuery('');
                setAusbBranch('Alle');
                setAusbBundesland('Alle');
                setAusbCity('');
                setAusbType('Alle');
                setAusbStartMonth('Alle');
              }}
              className="font-semibold text-[#111E36] underline-offset-2 hover:underline"
            >
              Filter zurücksetzen
            </button>
          </div>
        </div>

        {/* Master-Detail Occupation Explorer */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-5">
            {filtered.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
                Kein Beruf entspricht den gewählten Filtern.
              </div>
            ) : (
              filtered.map((occ) => {
                const isSelected = activeOcc?.id === occ.id;
                const isSaved = savedAusbildungIds.includes(occ.id);
                return (
                  <div
                    key={occ.id}
                    className={`rounded-xl border p-4 transition ${
                      isSelected
                        ? 'border-[#111E36] bg-[#111E36]/[0.03]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedOccupationId(occ.id)}
                        className="flex-1 text-left"
                      >
                        <p className="text-xs font-semibold text-[#B8860B]">
                          {occ.branch} · {occ.trainingType}
                        </p>
                        <h3 className="mt-0.5 text-base font-bold text-[#111E36]">
                          {occ.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500" dir="rtl">
                          {occ.titleAr}
                        </p>
                        <p className="mt-2 text-xs text-slate-600">
                          Dauer: {occ.duration} · Deutsch: {occ.germanLevel.split('(')[0].trim()}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSaveAusbildung(occ.id)}
                        aria-label={
                          isSaved
                            ? `${occ.title} aus Merkliste entfernen`
                            : `${occ.title} merken`
                        }
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#111E36]"
                      >
                        {isSaved ? (
                          <BookmarkCheck className="h-4 w-4 text-[#B8860B]" aria-hidden="true" />
                        ) : (
                          <Bookmark className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Selected Occupation Full 12-Field Detail */}
          <div className="lg:col-span-7">
            {activeOcc ? (
              <div className="sticky top-20 rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#B8860B]">
                      {activeOcc.branch} · {activeOcc.trainingType}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#111E36]">{activeOcc.title}</h3>
                    <p className="mt-0.5 text-sm text-slate-600" dir="rtl">
                      {activeOcc.titleAr}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToBewerbung(`Ausbildung als ${activeOcc.title}`)}
                    className="whitespace-nowrap rounded-lg bg-[#111E36] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1B2B4B]"
                  >
                    Bewerbung erstellen
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  {lang === 'ar' ? activeOcc.descriptionAr : activeOcc.descriptionDe}
                </p>

                <dl className="mt-5 grid gap-4 border-t border-slate-100 pt-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Ausbildungsdauer
                    </dt>
                    <dd className="mt-1 font-medium text-slate-900">{activeOcc.duration}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Ausbildungsart
                    </dt>
                    <dd className="mt-1 font-medium text-slate-900">{activeOcc.trainingType}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Schulabschluss
                    </dt>
                    <dd className="mt-1 text-slate-800">{activeOcc.schoolDegree}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Erforderliche Deutschkenntnisse
                    </dt>
                    <dd className="mt-1 font-medium text-[#111E36]">{activeOcc.germanLevel}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Voraussetzungen
                    </dt>
                    <dd className="mt-1 text-slate-800">{activeOcc.requirementsDe}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Ausbildungsvergütung (Richtwert, tarifabhängig)
                    </dt>
                    <dd className="mt-1 text-slate-800">{activeOcc.salaryInfoDe}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Typische Aufgaben
                    </dt>
                    <dd className="mt-1.5">
                      <ul className="list-disc space-y-1 pl-4 text-slate-800">
                        {activeOcc.tasksDe.map((task, i) => (
                          <li key={i}>{task}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Berufsperspektiven
                    </dt>
                    <dd className="mt-1 text-slate-800">{activeOcc.prospectsDe}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Bewerbungszeitraum & Startmonate
                    </dt>
                    <dd className="mt-1 text-slate-800">
                      {activeOcc.applicationPeriod} ({activeOcc.startMonths.join(', ')})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Starke Ausbildungsregionen
                    </dt>
                    <dd className="mt-1 text-slate-800">{activeOcc.topCities.join(', ')}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {activeOcc.officialSources.map((src) => {
                      const url = sanitizeExternalUrl(src.url);
                      if (!url) return null;
                      return (
                        <a
                          key={src.label}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#111E36] hover:bg-slate-50"
                        >
                          {src.label}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      );
                    })}
                  </div>
                  <span className="text-xs text-slate-500">
                    Geprüft: {activeOcc.lastVerified}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Official Free Ausbildung Portals */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-lg font-bold text-[#111E36]">
            Offizielle Ausbildungsplatzsuche in Deutschland
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Suche direkt nach tausenden freien Ausbildungsstellen über seriöse deutsche Institutionen:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {OFFICIAL_AUSBILDUNG_PORTALS.map((portal) => (
              <a
                key={portal.title}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-lg border border-slate-200 p-4 transition hover:border-[#111E36]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#111E36]">{portal.title}</span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {lang === 'ar' ? portal.descriptionAr : portal.descriptionDe}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ============================== ARBEITEN IN DEUTSCHLAND ============================== */
  const filteredJobs = filterJobs(jobs, {
    query: jobQuery,
    city: jobCity,
    bundesland: jobBundesland,
    employmentType: jobType,
    experienceLevel: jobExp,
    qualification: jobQual,
    minSalaryAnnualEur: jobMinSalary,
  });

  return (
    <section aria-labelledby="arbeit-heading" className="space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
          {lang === 'ar'
            ? 'العمل وهجرة الكفاءات والرواتب في ألمانيا'
            : 'Stellenangebote · Gehälter · Arbeitsrecht · Fachkräftemigration'}
        </p>
        <h2 id="arbeit-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
          {lang === 'ar' ? 'العمل في ألمانيا' : 'Arbeiten in Deutschland'}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
          {lang === 'ar'
            ? 'تصفح فرص العمل الموثوقة عبر البوابات الرسمية الألمانية مع إرشادات حول الرواتب وعقود العمل ومقابلات التوظيف.'
            : 'Seriöse Job-Kategorien mit direkter Verlinkung zur Bundesagentur für Arbeit und Make it in Germany – plus klare Leitfäden zu Gehalt, Arbeitsvertrag und Arbeitsrecht.'}
        </p>
      </div>

      {/* Job Filters */}
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <label htmlFor="job-search" className="sr-only">
            Beruf oder Branche suchen
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="job-search"
            type="search"
            value={jobQuery}
            onChange={(e) => setJobQuery(e.target.value)}
            placeholder="Beruf, z. B. Pflege, Software, Elektriker..."
            className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="job-bundesland" className="sr-only">
            Bundesland
          </label>
          <select
            id="job-bundesland"
            value={jobBundesland}
            onChange={(e) => setJobBundesland(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value="Alle">Alle Bundesländer</option>
            {GERMAN_BUNDESLAENDER.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="job-type" className="sr-only">
            Beschäftigungsart
          </label>
          <select
            id="job-type"
            value={jobType}
            onChange={(e) => setJobType(e.target.value as 'Alle' | 'Vollzeit' | 'Teilzeit')}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value="Alle">Vollzeit & Teilzeit</option>
            <option value="Vollzeit">Vollzeit</option>
            <option value="Teilzeit">Teilzeit</option>
          </select>
        </div>

        <div>
          <label htmlFor="job-qual" className="sr-only">
            Qualifikation
          </label>
          <select
            id="job-qual"
            value={jobQual}
            onChange={(e) => setJobQual(e.target.value as 'Alle' | JobListing['qualification'])}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value="Alle">Alle Qualifikationen</option>
            <option value="Ausbildung">Ausbildung</option>
            <option value="Studium">Studium</option>
            <option value="Fachkraft / Anerkennung">Fachkraft / Anerkennung</option>
            <option value="Quereinstieg möglich">Quereinstieg möglich</option>
          </select>
        </div>

        <div>
          <label htmlFor="job-salary" className="sr-only">
            Mindestgehalt
          </label>
          <select
            id="job-salary"
            value={jobMinSalary}
            onChange={(e) => setJobMinSalary(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value={0}>Gehalt: Alle</option>
            <option value={30000}>ab 30.000 €/Jahr</option>
            <option value={40000}>ab 40.000 €/Jahr</option>
            <option value={50000}>ab 50.000 €/Jahr</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="job-city" className="sr-only">
            Stadt
          </label>
          <input
            id="job-city"
            type="text"
            value={jobCity}
            onChange={(e) => setJobCity(e.target.value)}
            placeholder="Stadt (z. B. Berlin, München, Hamburg...)"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="job-exp" className="sr-only">
            Erfahrungsstufe
          </label>
          <select
            id="job-exp"
            value={jobExp}
            onChange={(e) => setJobExp(e.target.value as 'Alle' | JobListing['experienceLevel'])}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value="Alle">Alle Erfahrungsstufen</option>
            <option value="Berufseinstieg">Berufseinstieg</option>
            <option value="Mit Erfahrung">Mit Erfahrung</option>
            <option value="Fachkraft">Fachkraft</option>
            <option value="Führungskraft">Führungskraft</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-600 sm:col-span-2">
          <span>
            <strong>{filteredJobs.length}</strong> geprüfte Stellenkategorien
          </span>
          <button
            type="button"
            onClick={() => {
              setJobQuery('');
              setJobCity('');
              setJobBundesland('Alle');
              setJobType('Alle');
              setJobExp('Alle');
              setJobQual('Alle');
              setJobMinSalary(0);
            }}
            className="font-semibold text-[#111E36] hover:underline"
          >
            Zurücksetzen
          </button>
        </div>
      </div>

      {/* Job Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredJobs.map((job) => {
          const isSaved = savedJobIds.includes(job.id);
          const applyUrl = sanitizeExternalUrl(job.applyUrl);
          return (
            <article
              key={job.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#B8860B]">
                      {job.sector} · {job.employmentType}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#111E36]">{job.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSaveJob(job.id)}
                    aria-label={isSaved ? `${job.title} entfernen` : `${job.title} merken`}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                  >
                    {isSaved ? (
                      <BookmarkCheck className="h-4 w-4 text-[#B8860B]" aria-hidden="true" />
                    ) : (
                      <Bookmark className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {job.city} ({job.bundesland})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    {job.qualification}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Stand: {job.publishedDate}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {lang === 'ar' ? job.summaryAr : job.summaryDe}
                </p>

                <div className="mt-3 space-y-1 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                  <p>
                    <strong>Gehaltsrichtwert:</strong> {job.salaryBandDe}
                  </p>
                  <p>
                    <strong>Sprache:</strong> {job.germanLevel}
                  </p>
                  <p>
                    <strong>Quelle:</strong> {job.sourceName}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => onJumpToBewerbung(job.title)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#111E36] hover:bg-slate-50"
                >
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  Anschreiben erstellen
                </button>
                {applyUrl && (
                  <a
                    href={applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#111E36] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1B2B4B]"
                  >
                    Aktuelle Stellen & Bewerbung
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Guides: Salary, Contract, Interview, Labor Law */}
      <div className="grid gap-4 md:grid-cols-2">
        {ARBEIT_GUIDES.map((guide) => (
          <div key={guide.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-base font-bold text-[#111E36]">{guide.titleDe}</h3>
            <p className="mt-0.5 text-xs text-slate-500" dir="rtl">
              {guide.titleAr}
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-slate-700">
              {guide.pointsDe.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
            <a
              href={guide.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111E36] underline-offset-2 hover:underline"
            >
              <Building2 className="h-3.5 w-3.5 text-[#B8860B]" aria-hidden="true" />
              {guide.officialLabel}
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>

      {/* Official Job Portals */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="text-base font-bold text-[#111E36]">Offizielle Job- & Gehaltsportale</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICIAL_JOB_PORTALS.map((portal) => (
            <a
              key={portal.name}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-200 p-3.5 transition hover:border-[#111E36]"
            >
              <div className="flex items-center justify-between gap-2 text-sm font-bold text-[#111E36]">
                <span>{portal.name}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs text-slate-600">
                {lang === 'ar' ? portal.descriptionAr : portal.descriptionDe}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
