import {
  Building2,
  CheckSquare,
  ExternalLink,
  Globe2,
  Search,
} from 'lucide-react';
import { useState } from 'react';
import {
  FIRST_ARRIVAL_CHECKLIST,
  GERMAN_AUTHORITIES,
  LIVING_IN_GERMANY_TOPICS,
} from '../../data/deutschland/visumAndLifeData';
import type { DeutschlandLang } from '../../types/deutschlandCenter';
import { sanitizeExternalUrl } from '../../utils/deutschlandEngine';

interface LebenUndBehoerdenViewProps {
  mode: 'leben' | 'behoerden';
  lang: DeutschlandLang;
  checkedArrivalSteps: string[];
  onToggleArrivalStep: (id: string) => void;
}

export function LebenUndBehoerdenView({
  mode,
  lang,
  checkedArrivalSteps,
  onToggleArrivalStep,
}: LebenUndBehoerdenViewProps) {
  const [topicFilter, setTopicFilter] = useState<string>('Alle');
  const [authoritySearch, setAuthoritySearch] = useState('');

  if (mode === 'behoerden') {
    const q = authoritySearch.trim().toLowerCase();
    const list = GERMAN_AUTHORITIES.filter(
      (a) =>
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.nameAr.toLowerCase().includes(q) ||
        a.tasksDe.some((t) => t.toLowerCase().includes(q)) ||
        a.whenNeededDe.toLowerCase().includes(q)
    );

    return (
      <section aria-labelledby="behoerden-heading" className="space-y-6">
        <div className="border-b border-slate-200 pb-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
            Offizielle Stellen · Deutschland & Marokko (Botschaft Rabat)
          </p>
          <h2 id="behoerden-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
            {lang === 'ar'
              ? 'الإدارات والمؤسسات الألمانية الرسمية'
              : 'Deutsche Behörden und Institutionen'}
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
            Wofür ist welche Behörde zuständig, wann brauchst du sie und wo findest du das offizielle
            Portal? Alle Links führen direkt zu seriösen deutschen Institutionen.
          </p>
        </div>

        <div className="relative max-w-md">
          <label htmlFor="auth-search" className="sr-only">
            Behörde suchen
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="auth-search"
            type="search"
            value={authoritySearch}
            onChange={(e) => setAuthoritySearch(e.target.value)}
            placeholder="Behörde suchen (z. B. Botschaft, ZAB, BAMF, Bürgeramt)..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {list.map((authItem) => {
            const url = sanitizeExternalUrl(authItem.officialUrl);
            return (
              <article
                key={authItem.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#B8860B]">
                        {authItem.scope}
                        {authItem.moroccoRelevant ? ' · Relevant für Marokko' : ''}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-[#111E36]">{authItem.name}</h3>
                      <p className="text-xs text-slate-500" dir="rtl">
                        {authItem.nameAr}
                      </p>
                    </div>
                    {authItem.moroccoRelevant ? (
                      <Globe2 className="h-5 w-5 shrink-0 text-[#B8860B]" aria-hidden="true" />
                    ) : (
                      <Building2 className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                    )}
                  </div>

                  <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-slate-700">
                    {authItem.tasksDe.map((task, idx) => (
                      <li key={idx}>{task}</li>
                    ))}
                  </ul>

                  <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                    <strong>Wann zuständig:</strong> {authItem.whenNeededDe}
                  </p>
                </div>

                {url && (
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111E36] hover:underline"
                    >
                      Offizielle Website öffnen
                      <ExternalLink className="h-3.5 w-3.5 text-[#B8860B]" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  /* ============================== LEBEN IN DEUTSCHLAND ============================== */
  const categories = ['Alle', 'Ankunft', 'Wohnen & Finanzen', 'Gesundheit & Alltag', 'Familie & Rechte'];
  const visibleTopics =
    topicFilter === 'Alle'
      ? LIVING_IN_GERMANY_TOPICS
      : LIVING_IN_GERMANY_TOPICS.filter((t) => t.category === topicFilter);

  const completedArrival = FIRST_ARRIVAL_CHECKLIST.filter((i) =>
    checkedArrivalSteps.includes(i.id)
  ).length;
  const arrivalPercent = Math.round((completedArrival / FIRST_ARRIVAL_CHECKLIST.length) * 100);

  return (
    <section aria-labelledby="leben-heading" className="space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
          Anmeldung · Wohnung · Bank · Steuern · Krankenversicherung · Alltag & Kultur
        </p>
        <h2 id="leben-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
          {lang === 'ar' ? 'الحياة في ألمانيا والخطوات الأولى' : 'Leben in Deutschland'}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
          Praktischer Ratgeber für deinen erfolgreichen Start in Deutschland – von der Anmeldung beim
          Bürgeramt über Wohnung, Bankkonto und Krankenversicherung bis zu Kultur und Rechten.
        </p>
      </div>

      {/* First Steps Interactive Arrival Checklist */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="inline-flex items-center gap-2 text-base font-bold text-[#111E36]">
            <CheckSquare className="h-5 w-5 text-[#B8860B]" aria-hidden="true" />
            Erste-Schritte-Checkliste nach der Ankunft in Deutschland
          </h3>
          <span className="text-sm font-bold text-[#111E36]">
            {completedArrival}/{FIRST_ARRIVAL_CHECKLIST.length} ({arrivalPercent}%)
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full bg-[#111E36] transition-all" style={{ width: `${arrivalPercent}%` }} />
        </div>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {FIRST_ARRIVAL_CHECKLIST.map((step) => {
            const checked = checkedArrivalSteps.includes(step.id);
            return (
              <label
                key={step.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-sm ${
                  checked ? 'border-emerald-200 bg-emerald-50/60' : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleArrivalStep(step.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#111E36]"
                />
                <span>{lang === 'ar' ? step.labelAr : step.labelDe}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setTopicFilter(cat)}
            className={`rounded-lg border px-3.5 py-1.5 text-sm font-semibold ${
              topicFilter === cat
                ? 'border-[#111E36] bg-[#111E36] text-white'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Topics Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {visibleTopics.map((topic) => {
          const url = sanitizeExternalUrl(topic.officialUrl);
          return (
            <article key={topic.id} className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold text-[#B8860B]">{topic.category}</p>
              <h3 className="mt-1 text-lg font-bold text-[#111E36]">{topic.titleDe}</h3>
              <p className="mt-0.5 text-xs text-slate-500" dir="rtl">
                {topic.titleAr}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                {lang === 'ar' ? topic.summaryAr : topic.summaryDe}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-slate-700">
                {topic.keyPointsDe.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
              {url && topic.officialLabel && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111E36] hover:underline"
                >
                  {topic.officialLabel}
                  <ExternalLink className="h-3.5 w-3.5 text-[#B8860B]" aria-hidden="true" />
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
