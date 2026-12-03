import {
  Compass,
  ExternalLink,
  FileText,
  Globe2,
  MapPin,
  MessageCircle,
  Search,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  AUSBILDUNG_PROFESSIONS,
  BUNDESLAENDER_OPTIONS,
} from '../../data/ausbildungMarokkoData';
import type { CareerPresetId } from '../../types/careerStudio';
import {
  buildLivePortalLinks,
  buildWhatsAppShareUrl,
} from '../../utils/ausbildungMarokkoLogic';

interface LiveSearchPillarProps {
  onLaunchStudio: (params: {
    profession: string;
    employer?: string;
    presetId: CareerPresetId;
  }) => void;
}

export function LiveSearchPillar({ onLaunchStudio }: LiveSearchPillarProps) {
  const [selectedProfessionId, setSelectedProfessionId] = useState<string>(
    AUSBILDUNG_PROFESSIONS[0].id
  );
  const [customKeyword, setCustomKeyword] = useState<string>('');
  const [selectedBundesland, setSelectedBundesland] = useState<string>('Ganz Deutschland');

  const selectedProf = useMemo(
    () =>
      AUSBILDUNG_PROFESSIONS.find((p) => p.id === selectedProfessionId) ||
      AUSBILDUNG_PROFESSIONS[0],
    [selectedProfessionId]
  );

  const effectiveKeyword = customKeyword.trim() || selectedProf.searchKeyword;
  const effectiveLabel = customKeyword.trim() || selectedProf.titleDe;

  const portalLinks = useMemo(
    () => buildLivePortalLinks(effectiveKeyword, selectedBundesland),
    [effectiveKeyword, selectedBundesland]
  );

  const shareUrl = buildWhatsAppShareUrl({
    title: `Live-Ausbildungssuche: ${effectiveLabel} (${selectedBundesland})`,
    subtitle: 'Direkte 1-Klick-Links zur Bundesagentur für Arbeit, IHK, HWK, Make it in Germany & AZUBIYO',
  });

  return (
    <section
      aria-labelledby="pillar-b-heading"
      data-testid="pillar-live-search"
      className="space-y-5"
    >
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
              Säule B · Immer aktuell · 1-Klick-Deep-Links
            </p>
            <h2 id="pillar-b-heading" className="text-xl sm:text-2xl font-extrabold text-[#0F1B33]">
              Unversiegbarer Live-Such-Generator
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Wähle deinen Wunschberuf und dein Bundesland – öffne sofort tagesaktuelle Ausbildungsplätze auf den 5 wichtigsten offiziellen deutschen Portalen.
            </p>
            <p dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600 mt-1">
              اختر المهنة والولاية الألمانية لفتح نتائج البحث الحية والمحدثة يومياً في أكبر 5 بوابات ألمانية رسمية بنقرة واحدة.
            </p>
          </div>

          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] px-3.5 py-2 text-xs font-bold text-white transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Suche per WhatsApp teilen</span>
          </a>
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="space-y-1.5">
            <label
              htmlFor="live-profession-select"
              className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0F1B33]"
            >
              <Compass className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span>1. Ausbildungsberuf wählen</span>
            </label>
            <select
              id="live-profession-select"
              data-testid="live-profession-select"
              value={selectedProfessionId}
              onChange={(e) => {
                setSelectedProfessionId(e.target.value);
                setCustomKeyword('');
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-[#0F1B33] focus:border-[#0F1B33] focus:outline-none"
            >
              {AUSBILDUNG_PROFESSIONS.map((prof) => (
                <option key={prof.id} value={prof.id}>
                  {prof.titleDe}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="live-custom-keyword"
              className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0F1B33]"
            >
              <Search className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span>Oder eigener Beruf (optional)</span>
            </label>
            <input
              id="live-custom-keyword"
              type="text"
              value={customKeyword}
              onChange={(e) => setCustomKeyword(e.target.value)}
              placeholder="z. B. Fachinformatiker, Zahnmedizin..."
              data-testid="live-custom-keyword-input"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="live-bundesland-select"
              className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0F1B33]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span>2. Bundesland / Region</span>
            </label>
            <select
              id="live-bundesland-select"
              data-testid="live-bundesland-select"
              value={selectedBundesland}
              onChange={(e) => setSelectedBundesland(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-[#0F1B33] focus:border-[#0F1B33] focus:outline-none"
            >
              {BUNDESLAENDER_OPTIONS.map((bl) => (
                <option key={bl} value={bl}>
                  {bl}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Search Summary & Studio Shortcut */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#0F1B33] text-white px-4 py-3">
          <div className="text-xs sm:text-sm">
            <span className="text-slate-300">Aktive Live-Suche: </span>
            <strong className="text-[#FBBF24]">{effectiveKeyword}</strong>
            <span className="text-slate-300"> in </span>
            <strong className="text-white">{selectedBundesland}</strong>
          </div>
          <button
            type="button"
            onClick={() =>
              onLaunchStudio({
                profession: effectiveLabel,
                presetId: selectedProf.studioPresetId,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#FBBF24] hover:bg-amber-300 px-3 py-1.5 text-xs font-extrabold text-[#0F1B33] transition-colors cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Jetzt Anschreiben &amp; Lebenslauf erstellen</span>
          </button>
        </div>
      </div>

      {/* 5 Official Portal Deep-Link Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {portalLinks.map((portal) => (
          <a
            key={portal.id}
            href={portal.url}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`live-portal-link-${portal.id}`}
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#0F1B33] hover:shadow-md transition-all"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-extrabold text-[#0F1B33]">
                  <Globe2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  {portal.badgeDe}
                </span>
                <ExternalLink
                  className="h-4 w-4 text-slate-400 group-hover:text-[#C81E1E] transition-colors"
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-base sm:text-lg font-extrabold text-[#0F1B33] group-hover:text-[#C81E1E] transition-colors">
                {portal.name}
              </h3>

              <p className="text-xs text-slate-700 leading-relaxed">{portal.subtitleDe}</p>
              <p dir="rtl" lang="ar" className="text-xs text-slate-600 leading-relaxed">
                {portal.subtitleAr}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#0F1B33] group-hover:text-[#C81E1E]">
              <span>
                Live-Stellen für „{effectiveKeyword}“ öffnen
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
