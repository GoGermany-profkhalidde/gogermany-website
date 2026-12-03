import {
  Building2,
  CheckCircle2,
  ExternalLink,
  FileText,
  MessageCircle,
  Search,
  Star,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  EMPLOYER_SECTOR_OPTIONS,
  TOP_EMPLOYERS_DIRECTORY,
} from '../../data/ausbildungMarokkoData';
import type {
  EmployerSectorFilter,
  SavedFavoriteItem,
} from '../../types/ausbildungMarokko';
import type { CareerPresetId } from '../../types/careerStudio';
import { buildWhatsAppShareUrl } from '../../utils/ausbildungMarokkoLogic';

interface TopEmployersPillarProps {
  favoriteKeys: Set<string>;
  onToggleFavorite: (item: Omit<SavedFavoriteItem, 'status' | 'savedAtIso'>) => void;
  onLaunchStudio: (params: {
    profession: string;
    employer?: string;
    presetId: CareerPresetId;
  }) => void;
}

export function TopEmployersPillar({
  favoriteKeys,
  onToggleFavorite,
  onLaunchStudio,
}: TopEmployersPillarProps) {
  const [selectedSector, setSelectedSector] = useState<EmployerSectorFilter>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployers = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return TOP_EMPLOYERS_DIRECTORY.filter((emp) => {
      if (selectedSector !== 'all' && emp.sector !== selectedSector) {
        return false;
      }
      if (!q) return true;
      return (
        emp.name.toLowerCase().includes(q) ||
        emp.sectorLabelDe.toLowerCase().includes(q) ||
        emp.highlightDe.toLowerCase().includes(q) ||
        emp.defaultProfession.toLowerCase().includes(q) ||
        emp.advantagesDe.some((adv) => adv.toLowerCase().includes(q))
      );
    });
  }, [selectedSector, searchTerm]);

  return (
    <section
      aria-labelledby="pillar-a-heading"
      data-testid="pillar-top-employers"
      className="space-y-5"
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
              Säule A · Direkt-Karriereportale
            </p>
            <h2 id="pillar-a-heading" className="text-xl sm:text-2xl font-extrabold text-[#0F1B33]">
              Top-Arbeitgeber &amp; Verbünde für Marokkaner
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              31 große deutsche Arbeitgeber &amp; Verbünde mit ganzjährigen Ausbildungsplätzen, Online-Bewerbung und Erfahrung mit internationalen Azubis.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Arbeitgeber oder Branche suchen..."
              data-testid="employers-search-input"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:outline-none focus:ring-2 focus:ring-[#0F1B33]/15"
            />
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap gap-2">
          {EMPLOYER_SECTOR_OPTIONS.map((opt) => {
            const active = selectedSector === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                data-testid={`employer-filter-${opt.id}`}
                onClick={() => setSelectedSector(opt.id)}
                className={`rounded-lg border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
                }`}
              >
                {opt.labelDe}
              </button>
            );
          })}
        </div>
      </div>

      {/* Employer Cards Grid */}
      {filteredEmployers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          Keine Arbeitgeber für „{searchTerm}“ gefunden. Bitte Filter zurücksetzen.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredEmployers.map((emp) => {
            const favKey = `emp:${emp.id}`;
            const isSaved = favoriteKeys.has(favKey);
            const shareUrl = buildWhatsAppShareUrl({
              title: `${emp.name} – Ausbildung 2026/2027`,
              subtitle: `${emp.sectorLabelDe} · Deutsch ab ${emp.minLevel} · Direktbewerbung`,
            });

            return (
              <article
                key={emp.id}
                data-testid={`employer-card-${emp.id}`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  {/* Live Status + Star */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                      {emp.liveStatusLabel}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        onToggleFavorite({
                          key: favKey,
                          kind: 'employer',
                          title: emp.name,
                          subtitle: `${emp.sectorLabelDe} · Deutsch ${emp.minLevel}`,
                          sectorLabel: emp.sectorLabelDe,
                          applyUrl: emp.careerUrl,
                          professionForStudio: emp.defaultProfession,
                          employerForStudio: emp.name,
                          studioPresetId: emp.studioPresetId,
                        })
                      }
                      aria-label={isSaved ? `${emp.name} aus Merkliste entfernen` : `${emp.name} merken`}
                      data-testid={`star-emp-${emp.id}`}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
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

                  {/* Name & Sector */}
                  <div>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-[#0F1B33] shrink-0" aria-hidden="true" />
                      <h3 className="text-base font-extrabold text-[#0F1B33] leading-snug">
                        {emp.name}
                      </h3>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-600">{emp.sectorLabelDe}</span>
                      <span className="text-slate-300">•</span>
                      <span className="font-extrabold text-[#C81E1E]">
                        Deutsch: {emp.minLevel}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed">{emp.highlightDe}</p>
                  <p dir="rtl" lang="ar" className="text-xs text-slate-600 leading-relaxed">
                    {emp.highlightAr}
                  </p>

                  {/* Advantages for Moroccans */}
                  <ul className="space-y-1 pt-1">
                    {emp.advantagesDe.map((adv) => (
                      <li
                        key={adv}
                        className="flex items-center gap-1.5 text-xs font-semibold text-slate-800"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-2">
                  <a
                    href={emp.careerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`employer-portal-link-${emp.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#C81E1E] hover:bg-[#A61717] px-3.5 py-2.5 text-xs font-bold text-white transition-colors"
                  >
                    <span>Direkt zum Karriereportal</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    data-testid={`studio-cta-emp-${emp.id}`}
                    onClick={() =>
                      onLaunchStudio({
                        profession: emp.defaultProfession,
                        employer: emp.name,
                        presetId: emp.studioPresetId,
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F1B33] hover:bg-[#192D54] px-3 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                    <span>Jetzt Anschreiben &amp; Lebenslauf erstellen</span>
                  </button>

                  <a
                    href={shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                    <span>Per WhatsApp teilen</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
