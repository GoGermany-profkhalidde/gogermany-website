import { ExternalLink } from 'lucide-react';
import type { NewsroomSourceBrand } from '../../types/newsroom';
import { getNewsroomSourceBrandMeta } from '../../utils/newsroomLogic';

interface NewsroomSourceBadgeProps {
  brand: NewsroomSourceBrand;
  sourceUrl: string;
  sourceName?: string;
  compact?: boolean;
  testId?: string;
}

const BRAND_STYLES: Record<
  NewsroomSourceBrand,
  {
    container: string;
    monogram: string;
    labelText: string;
    icon: string;
  }
> = {
  telc: {
    container:
      'border-[#EF4444]/75 bg-[#2A090D]/94 hover:bg-[#3F0D14] hover:border-[#F87171] text-white',
    monogram: 'bg-[#DC2626] text-white',
    labelText: 'text-red-50',
    icon: 'text-[#FCA5A5]',
  },
  'goethe-institut': {
    container:
      'border-[#34D399]/70 bg-[#05291E]/94 hover:bg-[#083D2C] hover:border-[#6EE7B7] text-white',
    monogram: 'bg-[#16A34A] text-white',
    labelText: 'text-emerald-50',
    icon: 'text-[#6EE7B7]',
  },
  oesd: {
    container:
      'border-[#60A5FA]/70 bg-[#0A1C3C]/94 hover:bg-[#112B59] hover:border-[#93C5FD] text-white',
    monogram: 'bg-gradient-to-r from-[#1D4ED8] via-[#1D4ED8] to-[#DC2626] text-white',
    labelText: 'text-blue-50',
    icon: 'text-[#93C5FD]',
  },
  dw: {
    container:
      'border-[#38BDF8]/60 bg-[#06244A]/92 hover:bg-[#093266] hover:border-[#7DD3FC] text-white',
    monogram: 'bg-[#0077E6] text-white',
    labelText: 'text-sky-50',
    icon: 'text-sky-300',
  },
  tagesschau: {
    container:
      'border-white/40 bg-[#0A1F47]/95 hover:bg-[#102E66] hover:border-white/75 text-white',
    monogram: 'bg-white text-[#0A1F47]',
    labelText: 'text-white',
    icon: 'text-slate-200',
  },
  zdfheute: {
    container:
      'border-[#FA7D19]/75 bg-[#1F1206]/92 hover:bg-[#2E1A08] hover:border-[#FB923C] text-white',
    monogram: 'bg-[#FA7D19] text-[#111827]',
    labelText: 'text-orange-50',
    icon: 'text-[#FDBA74]',
  },
  'make-it-in-germany': {
    container:
      'border-white/30 bg-[#0E1629]/94 hover:bg-[#17233D] hover:border-[#FBBF24]/70 text-white',
    monogram: 'bg-slate-900 text-white',
    labelText: 'text-slate-50',
    icon: 'text-[#FBBF24]',
  },
  gogermany: {
    container:
      'border-[#FBBF24]/75 bg-[#1A1405]/92 hover:bg-[#291F08] hover:border-[#FDE047] text-white',
    monogram: 'bg-[#FBBF24] text-[#0B1120]',
    labelText: 'text-amber-50',
    icon: 'text-[#FBBF24]',
  },
};

/**
 * Pure text/CSS broadcaster & official exam-provider badge (no copied external logo images).
 * Clickable link directly to the official source URL.
 */
export function NewsroomSourceBadge({
  brand,
  sourceUrl,
  sourceName,
  compact = false,
  testId,
}: NewsroomSourceBadgeProps) {
  const meta = getNewsroomSourceBrandMeta(brand);
  const style = BRAND_STYLES[brand];
  const displayLabel =
    brand === 'telc'
      ? 'telc · telc.net'
      : brand === 'goethe-institut'
        ? 'Goethe-Institut · goethe.de'
        : brand === 'oesd'
          ? 'ÖSD · osd.at'
          : brand === 'dw'
            ? 'DW · Deutsche Welle'
            : brand === 'gogermany' && sourceName && sourceName.toLowerCase() !== 'gogermany.club'
              ? `GoGermany · ${sourceName}`
              : meta.shortLabel;

  return (
    <a
      href={sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testId}
      data-source-brand={brand}
      aria-label={`Offizielle Quelle öffnen: ${meta.label}`}
      className={`group/badge inline-flex items-center gap-2 rounded-lg border backdrop-blur-md shadow-[0_6px_18px_rgba(2,6,23,0.45)] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
        compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
      } ${style.container}`}
    >
      {brand === 'make-it-in-germany' ? (
        <span
          aria-hidden="true"
          className="inline-flex h-4 w-5 flex-col overflow-hidden rounded-[3px] ring-1 ring-white/25 shrink-0"
        >
          <span className="flex-1 bg-[#111827]" />
          <span className="flex-1 bg-[#DC2626]" />
          <span className="flex-1 bg-[#FACC15]" />
        </span>
      ) : brand === 'oesd' ? (
        <span
          aria-hidden="true"
          className="inline-flex h-4 items-center overflow-hidden rounded-[4px] ring-1 ring-white/25 shrink-0"
        >
          <span className="inline-flex h-full items-center bg-[#1D4ED8] px-1 font-mono text-[9.5px] font-black text-white">
            ÖS
          </span>
          <span className="inline-flex h-full items-center bg-[#DC2626] px-1 font-mono text-[9.5px] font-black text-white">
            D
          </span>
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={`inline-flex h-4 min-w-[22px] items-center justify-center rounded-[4px] px-1 font-mono text-[10px] font-black tracking-tight shrink-0 ${style.monogram}`}
        >
          {meta.monogram}
        </span>
      )}

      <span className={`font-extrabold tracking-tight ${style.labelText}`}>
        {displayLabel}
      </span>

      <ExternalLink
        className={`h-3 w-3 shrink-0 transition-transform duration-150 group-hover/badge:translate-x-0.5 ${style.icon}`}
        aria-hidden="true"
      />
    </a>
  );
}
