import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ExternalLink,
  FileClock,
  Info,
  Link2,
  MapPin,
  MessageCircle,
  Send,
  Share2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  TelcBulletin,
  TelcBulletinCategoryFilter,
  TelcBulletinStatus,
} from '../../types/telcBulletins';
import {
  buildTelcBulletinShareLinks,
  filterPublicTelcBulletins,
  getLatestTelcStandLabel,
  getTelcBulletinCategoryLabel,
  isTelcBulletinPubliclyVisible,
  TELC_BULLETIN_CATEGORIES,
  TELC_BULLETIN_STATUS_META,
} from '../../utils/telcBulletinLogic';
import { copyDirectLinkToClipboard } from '../../utils/publicRouteLogic';

interface TelcBulletinsSectionProps {
  bulletins: TelcBulletin[];
  newsroomDirectUrl: string;
}

const STATUS_BADGE_STYLES: Record<
  TelcBulletinStatus,
  {
    wrapper: string;
    iconColor: string;
  }
> = {
  bestaetigt: {
    wrapper: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
    iconColor: 'text-emerald-400',
  },
  hinweis: {
    wrapper: 'border-[#FBBF24]/40 bg-[#FBBF24]/15 text-amber-100',
    iconColor: 'text-[#FBBF24]',
  },
  entwurf: {
    wrapper: 'border-slate-400/35 bg-slate-500/20 text-slate-200',
    iconColor: 'text-slate-300',
  },
};

export function TelcStatusBadge({ status }: { status: TelcBulletinStatus }) {
  const meta = TELC_BULLETIN_STATUS_META[status];
  const style = STATUS_BADGE_STYLES[status];
  return (
    <span
      data-telc-status={status}
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-extrabold tracking-tight whitespace-nowrap ${style.wrapper}`}
    >
      {status === 'bestaetigt' ? (
        <CheckCircle2 className={`h-3 w-3 shrink-0 ${style.iconColor}`} aria-hidden="true" />
      ) : status === 'hinweis' ? (
        <Info className={`h-3 w-3 shrink-0 ${style.iconColor}`} aria-hidden="true" />
      ) : (
        <FileClock className={`h-3 w-3 shrink-0 ${style.iconColor}`} aria-hidden="true" />
      )}
      <span>{meta.labelDe}</span>
    </span>
  );
}

/**
 * „telc-Meldungen (Nichts verpassen)“ — anchored exclusively at the top of /newsroom.
 * Shows the highlighted „Wichtig zuerst“ bar, 5 filter chips, and bilingual (DE + AR/Darija)
 * cards with status badge, level tag, optional Marokko-Check hint, source link, and Copy/Share actions.
 */
export function TelcBulletinsSection({
  bulletins,
  newsroomDirectUrl,
}: TelcBulletinsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<TelcBulletinCategoryFilter>('alle');
  const [copiedCardId, setCopiedCardId] = useState<string | null>(null);
  const [openShareCardId, setOpenShareCardId] = useState<string | null>(null);
  const sharePopoverContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openShareCardId) return;
    const handleOutside = (ev: MouseEvent) => {
      if (
        sharePopoverContainerRef.current &&
        !sharePopoverContainerRef.current.contains(ev.target as Node)
      ) {
        setOpenShareCardId(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [openShareCardId]);

  const releasedBulletins = useMemo(
    () => bulletins.filter((item) => isTelcBulletinPubliclyVisible(item)),
    [bulletins]
  );

  const visibleBulletins = useMemo(
    () => filterPublicTelcBulletins(releasedBulletins, activeFilter),
    [releasedBulletins, activeFilter]
  );

  const latestStand = useMemo(
    () => getLatestTelcStandLabel(releasedBulletins, '12/2026'),
    [releasedBulletins]
  );

  const filterCounts = useMemo(() => {
    return {
      alle: releasedBulletins.length,
      'termine-fristen': releasedBulletins.filter((b) => b.category === 'termine-fristen').length,
      'digital-aussenstellen': releasedBulletins.filter(
        (b) => b.category === 'digital-aussenstellen'
      ).length,
      'b1-b2-pflege': releasedBulletins.filter((b) => b.category === 'b1-b2-pflege').length,
      'marokko-check': releasedBulletins.filter((b) => b.category === 'marokko-check').length,
    };
  }, [releasedBulletins]);

  const handleCopyCardLink = async (bulletin: TelcBulletin) => {
    const share = buildTelcBulletinShareLinks(bulletin, newsroomDirectUrl);
    const ok = await copyDirectLinkToClipboard(share.directUrl);
    if (ok) {
      setCopiedCardId(bulletin.id);
      window.setTimeout(() => {
        setCopiedCardId((prev) => (prev === bulletin.id ? null : prev));
      }, 2200);
    }
  };

  return (
    <section
      id="telc-meldungen"
      aria-labelledby="telc-meldungen-heading"
      data-testid="telc-bulletins-section"
      className="rounded-2xl border border-[#EF4444]/30 bg-gradient-to-b from-[#171B2E] via-[#11192D] to-[#0E1629] p-5 sm:p-6 lg:p-7 space-y-5 shadow-[0_14px_38px_rgba(2,6,23,0.45)]"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex h-5 items-center rounded bg-[#DC2626] px-2 font-mono text-[10.5px] font-black tracking-tight text-white">
              telc
            </span>
            <span className="font-bold text-[#FCA5A5]">
              Prüfungs-Radar · Stand {latestStand}
            </span>
          </div>
          <h2
            id="telc-meldungen-heading"
            className="font-display text-2xl sm:text-[28px] font-black tracking-tight text-white leading-tight text-balance"
          >
            telc-Meldungen (Nichts verpassen)
          </h2>
          <p
            dir="rtl"
            lang="ar"
            className="text-sm font-medium text-[#FBBF24]/95 text-right sm:text-left"
          >
            مستجدات امتحانات telc – المواعيد، الامتحانات الرقمية، B1 / B2 / التمريض وتحديثات المغرب
          </p>
        </div>

        <a
          href="https://www.telc.net/"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="telc-wichtig-official-link"
          className="inline-flex min-h-[40px] items-center justify-center gap-2 self-start sm:self-auto rounded-xl border border-[#EF4444]/55 bg-[#DC2626]/20 hover:bg-[#DC2626]/35 px-4 py-2 text-xs font-extrabold text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
        >
          <span>Offizielle Seite: telc.net</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#FCA5A5]" aria-hidden="true" />
        </a>
      </div>

      {/* Highlighted „Wichtig zuerst“-Leiste */}
      <div
        data-testid="telc-wichtig-zuerst-bar"
        className="rounded-xl border border-[#FBBF24]/40 bg-[#1B170A]/85 px-4 py-3.5 sm:px-5 sm:py-4 space-y-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="inline-flex items-center gap-2 font-extrabold text-[#FBBF24]">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Wichtig zuerst</span>
            <span aria-hidden="true" className="text-amber-300/45">
              ·
            </span>
            <span className="font-mono font-bold tabular-nums text-amber-100">
              Stand {latestStand}
            </span>
          </div>
          <a
            href="https://www.telc.net/pruefungsteilnehmende/pruefungszentrum-finden/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FBBF24] hover:text-amber-200 underline decoration-[#FBBF24]/45 underline-offset-4 whitespace-nowrap"
          >
            <span>Prüfungszentren auf telc.net prüfen</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <p className="text-xs sm:text-[13.5px] leading-relaxed text-amber-50/95">
          Sonderlisten (z. B. für digitale Prüfungen oder genehmigte Außenstellenprüfungen) decken{' '}
          <strong className="font-bold text-white">
            nicht automatisch alle Länder oder Städte
          </strong>{' '}
          ab. Prüfe vor jeder Buchung immer dein konkretes Prüfungszentrum direkt auf{' '}
          <a
            href="https://www.telc.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#FBBF24] underline decoration-[#FBBF24]/50 underline-offset-2 hover:text-amber-200"
          >
            telc.net
          </a>
          .
        </p>

        <p
          dir="rtl"
          lang="ar"
          className="text-xs sm:text-[13px] leading-relaxed text-amber-200/90 text-right border-t border-amber-300/15 pt-2"
        >
          تنبيه مهم: اللوائح الخاصة (مثل الامتحانات الرقمية أو المراكز الخارجية) لا تشمل جميع الدول
          أو المدن تلقائياً — تأكد دائماً من مركزك المعتمد مباشرة على telc.net قبل الأداء.
        </p>
      </div>

      {/* Filter Chips */}
      <div
        role="group"
        aria-label="telc-Meldungen filtern"
        data-testid="telc-bulletin-filters"
        className="flex flex-wrap items-center gap-2"
      >
        {TELC_BULLETIN_CATEGORIES.map((chip) => {
          const active = activeFilter === chip.id;
          const count = filterCounts[chip.id];
          return (
            <button
              key={chip.id}
              type="button"
              data-testid={`telc-filter-${chip.id}`}
              aria-pressed={active}
              onClick={() => setActiveFilter(chip.id)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                active
                  ? 'border-[#EF4444] bg-[#DC2626] text-white shadow-[0_6px_16px_rgba(220,38,38,0.28)]'
                  : 'border-white/12 bg-slate-900/80 text-slate-200 hover:border-[#EF4444]/55 hover:text-white'
              }`}
            >
              <span>{chip.labelDe}</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  active ? 'text-red-100' : 'text-slate-400'
                }`}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Bulletin Cards Grid */}
      {visibleBulletins.length === 0 ? (
        <div
          data-testid="telc-bulletins-empty"
          className="rounded-xl border border-white/10 bg-slate-900/65 px-5 py-8 text-center space-y-1.5"
        >
          <p className="text-sm font-bold text-white">
            Aktuell keine freigegebenen telc-Meldungen in diesem Filter.
          </p>
          <p className="text-xs text-slate-400">
            Wähle „Alle“, um alle bestätigten telc-Hinweise anzuzeigen.
          </p>
        </div>
      ) : (
        <div
          data-testid="telc-bulletins-grid"
          className="grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          {visibleBulletins.map((bulletin) => {
            const cat = getTelcBulletinCategoryLabel(bulletin.category);
            const shareLinks = buildTelcBulletinShareLinks(bulletin, newsroomDirectUrl);
            const isCopied = copiedCardId === bulletin.id;
            const isShareOpen = openShareCardId === bulletin.id;

            return (
              <article
                key={bulletin.id}
                id={`telc-${bulletin.id}`}
                data-testid={`telc-bulletin-card-${bulletin.id}`}
                className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#0B1222]/90 p-4 sm:p-5 hover:border-[#EF4444]/45 transition-colors"
              >
                <div className="space-y-3">
                  {/* Top Metadata Row: Status badge + Level Tag + Stand + Category */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <TelcStatusBadge status={bulletin.status} />
                      <span className="font-mono text-xs font-bold text-[#F87171]">
                        Niveau {bulletin.levelTag}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <span className="font-semibold text-slate-300">{cat.de}</span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-slate-300">
                        Stand {bulletin.standLabel}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-base sm:text-[17px] font-extrabold text-white leading-snug text-balance">
                    {bulletin.titleDe}
                  </h3>

                  {/* German Summary */}
                  <p className="text-xs sm:text-[13.5px] leading-relaxed text-slate-200">
                    {bulletin.summaryDe}
                  </p>

                  {/* Arabic / Darija Summary */}
                  <p
                    dir="rtl"
                    lang="ar"
                    className="border-t border-white/[0.08] pt-2.5 text-xs sm:text-[13.5px] leading-relaxed font-medium text-[#FBBF24]/95 text-right"
                  >
                    {bulletin.summaryAr}
                  </p>

                  {/* Optional Marokko-Hinweis */}
                  {bulletin.marokkoNote && (
                    <div className="rounded-lg border border-emerald-400/25 bg-emerald-950/35 px-3 py-2.5 text-xs leading-relaxed text-emerald-100/95 flex items-start gap-2">
                      <MapPin
                        className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{bulletin.marokkoNote}</span>
                    </div>
                  )}
                </div>

                {/* Footer Actions: Source Link + Link kopieren + Teilen */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 pt-3">
                  <a
                    href={bulletin.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`telc-source-link-${bulletin.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FCA5A5] hover:text-white underline decoration-[#EF4444]/50 underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    <span>{bulletin.sourceLabel || 'telc.net'}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      data-testid={`telc-copy-link-${bulletin.id}`}
                      onClick={() => void handleCopyCardLink(bulletin)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/14 bg-white/[0.05] hover:bg-white/12 hover:border-[#FBBF24]/55 px-2.5 py-1.5 text-[11.5px] font-bold text-slate-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-300">Kopiert</span>
                        </>
                      ) : (
                        <>
                          <Link2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                          <span>Link kopieren</span>
                        </>
                      )}
                    </button>

                    <div
                      ref={isShareOpen ? sharePopoverContainerRef : undefined}
                      className="relative"
                    >
                      <button
                        type="button"
                        data-testid={`telc-share-btn-${bulletin.id}`}
                        aria-expanded={isShareOpen}
                        aria-label={`telc-Meldung teilen: ${bulletin.titleDe}`}
                        onClick={() =>
                          setOpenShareCardId((prev) =>
                            prev === bulletin.id ? null : bulletin.id
                          )
                        }
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/14 bg-white/[0.05] hover:bg-white/12 hover:border-[#FBBF24]/55 px-2.5 py-1.5 text-[11.5px] font-bold text-slate-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                      >
                        <Share2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                        <span>Teilen</span>
                      </button>

                      {isShareOpen && (
                        <div
                          data-testid={`telc-share-popover-${bulletin.id}`}
                          className="absolute right-0 bottom-full mb-2 w-56 rounded-xl border border-white/15 bg-[#0B1426] p-2 shadow-2xl z-30"
                        >
                          <a
                            href={shareLinks.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-100 hover:bg-white/10 transition-colors"
                          >
                            <MessageCircle
                              className="h-4 w-4 text-emerald-400 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Über WhatsApp teilen</span>
                          </a>
                          <a
                            href={shareLinks.telegram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-100 hover:bg-white/10 transition-colors"
                          >
                            <Send className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                            <span>Über Telegram teilen</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              void handleCopyCardLink(bulletin);
                              setOpenShareCardId(null);
                            }}
                            className="mt-0.5 flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold text-slate-100 hover:bg-white/10 transition-colors cursor-pointer"
                          >
                            <Link2
                              className="h-4 w-4 text-[#FBBF24] shrink-0"
                              aria-hidden="true"
                            />
                            <span>Direktlink kopieren</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
