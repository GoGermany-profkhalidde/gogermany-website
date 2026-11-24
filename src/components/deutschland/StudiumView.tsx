import {
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  GraduationCap,
  MapPin,
  Search,
} from 'lucide-react';
import { useState } from 'react';
import { GERMAN_BUNDESLAENDER } from '../../data/deutschland/ausbildungData';
import {
  OFFICIAL_STUDY_PORTALS,
  STUDIUM_GUIDES,
} from '../../data/deutschland/arbeitAndStudiumData';
import type {
  DeutschlandLang,
  StudyDegreeType,
  UniversityProgram,
} from '../../types/deutschlandCenter';
import { filterUniversities, sanitizeExternalUrl } from '../../utils/deutschlandEngine';

interface StudiumViewProps {
  lang: DeutschlandLang;
  programs: UniversityProgram[];
  savedStudyIds: string[];
  onToggleSaveStudy: (id: string) => void;
  onJumpToMotivation: (target: string) => void;
}

const DEGREES: ('Alle' | StudyDegreeType)[] = [
  'Alle',
  'Bachelor',
  'Master',
  'Duales Studium',
  'Promotion',
];

export function StudiumView({
  lang,
  programs,
  savedStudyIds,
  onToggleSaveStudy,
  onJumpToMotivation,
}: StudiumViewProps) {
  const [query, setQuery] = useState('');
  const [field, setField] = useState('Alle');
  const [bundesland, setBundesland] = useState('Alle');
  const [degree, setDegree] = useState<'Alle' | StudyDegreeType>('Alle');

  const uniqueFields = Array.from(new Set(programs.map((p) => p.field))).sort();
  const filtered = filterUniversities(programs, {
    query,
    field,
    bundesland,
    degree,
  });

  return (
    <section aria-labelledby="studium-heading" className="space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
          {lang === 'ar'
            ? 'الجامعات الألمانية · Studienkolleg · TestDaF/DSH · المنح الدراسية'
            : 'Universitäten · Fachhochschulen · Studienkolleg · TestDaF & DSH · Stipendien'}
        </p>
        <h2 id="studium-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
          {lang === 'ar' ? 'الدراسة في ألمانيا' : 'Studieren in Deutschland'}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
          {lang === 'ar'
            ? 'دليل شامل للدراسة الجامعية في ألمانيا: البكالوريوس والماستر والدكتوراه والدراسة المزدوجة مع شروط القبول والروابط الرسمية.'
            : 'Vergleiche staatliche Universitäten, Hochschulen für Angewandte Wissenschaften und duale Studiengänge – inklusive HZB, Studienkolleg, Feststellungsprüfung, Fristen und Finanzierung.'}
        </p>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <label htmlFor="study-search" className="sr-only">
            Hochschule oder Studiengang suchen
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="study-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Uni, Fach, Stadt (z. B. Informatik, TUM)..."
            className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="study-degree" className="sr-only">
            Abschlussart
          </label>
          <select
            id="study-degree"
            value={degree}
            onChange={(e) => setDegree(e.target.value as 'Alle' | StudyDegreeType)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            {DEGREES.map((d) => (
              <option key={d} value={d}>
                {d === 'Alle' ? 'Alle Abschlüsse (BA/MA/Dual/Dr.)' : d}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="study-field" className="sr-only">
            Studienfach
          </label>
          <select
            id="study-field"
            value={field}
            onChange={(e) => setField(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value="Alle">Alle Fachrichtungen</option>
            {uniqueFields.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="study-bl" className="sr-only">
            Bundesland
          </label>
          <select
            id="study-bl"
            value={bundesland}
            onChange={(e) => setBundesland(e.target.value)}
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
      </div>

      {/* University Program Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((prog) => {
          const isSaved = savedStudyIds.includes(prog.id);
          const uniUrl = sanitizeExternalUrl(prog.officialUrl);
          return (
            <article
              key={prog.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#B8860B]">
                      {prog.degree} · {prog.institutionType} · {prog.field}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#111E36]">{prog.programName}</h3>
                    <p className="text-sm font-semibold text-slate-700">{prog.university}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSaveStudy(prog.id)}
                    aria-label={isSaved ? `${prog.programName} entfernen` : `${prog.programName} merken`}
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
                    {prog.city}, {prog.bundesland}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    Sprache: {prog.language}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {lang === 'ar' ? prog.summaryAr : prog.summaryDe}
                </p>

                <dl className="mt-3 space-y-1.5 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                  <div>
                    <dt className="inline font-semibold">Sprachnachweis: </dt>
                    <dd className="inline">{prog.germanRequirement}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Kosten / Gebühren: </dt>
                    <dd className="inline">{prog.tuitionInfoDe}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Bewerbungsfristen: </dt>
                    <dd className="inline">{prog.applicationDeadlinesDe}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">HZB / Zulassung: </dt>
                    <dd className="inline">{prog.hzbNotesDe}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => onJumpToMotivation(`${prog.programName} an der ${prog.university}`)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#111E36] hover:bg-slate-50"
                >
                  Motivationsschreiben starten
                </button>
                {uniUrl && (
                  <a
                    href={uniUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#111E36] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1B2B4B]"
                  >
                    Hochschulseite
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Essential Study Guides: HZB, Studienkolleg, TestDaF/DSH, Deadlines, Financing */}
      <div className="grid gap-4 md:grid-cols-2">
        {STUDIUM_GUIDES.map((g) => (
          <div key={g.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-base font-bold text-[#111E36]">{g.titleDe}</h3>
            <p className="mt-0.5 text-xs text-slate-500" dir="rtl">
              {g.titleAr}
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-slate-700">
              {g.detailsDe.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
            <a
              href={g.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111E36] hover:underline"
            >
              {g.officialLabel}
              <ExternalLink className="h-3.5 w-3.5 text-[#B8860B]" aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>

      {/* Official Study Portals */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="text-base font-bold text-[#111E36]">
          Offizielle Studien- & Zulassungsportale (Hochschulkompass, DAAD, uni-assist, anabin)
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICIAL_STUDY_PORTALS.map((portal) => (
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
