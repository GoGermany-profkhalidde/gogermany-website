import {
  Bell,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Lock,
  Radar,
  Share2,
} from 'lucide-react';
import { useState } from 'react';
import { copyDirectLinkToClipboard } from '../../utils/publicRouteLogic';
import {
  GOOGLE_ALERT_QUERIES,
  GOOGLE_ALERTS_SETUP_URL,
  GOOGLE_ALERTS_WORKFLOW_NOTE,
  TELC_OFFICIAL_RADAR_LINKS,
  TELC_SOCIAL_CHANNELS,
  TELC_SOCIAL_CHANNELS_NOTE,
} from '../../utils/telcSourceRadarData';

export function TelcSourceRadarBox() {
  const [expanded, setExpanded] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyQuery = async (id: string, query: string) => {
    const ok = await copyDirectLinkToClipboard(query);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    }
  };

  return (
    <section
      data-testid="dozent-telc-source-radar"
      aria-label="Quellen-Radar: telc-Meldungen und Google Alerts"
      className="rounded-2xl border border-amber-400/35 bg-[#0B1120] text-slate-100 shadow-lg overflow-hidden"
    >
      {/* Top Gold Accent Bar */}
      <div className="h-0.5 w-full bg-gradient-to-r from-amber-500/80 via-amber-300 to-amber-500/40" />

      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-white/10">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-400/10 text-amber-300">
            <Radar className="w-4.5 h-4.5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-300/90">
              <span className="inline-flex items-center gap-1">
                <Lock className="w-3 h-3" aria-hidden="true" />
                Nur für Prof. Khalid · Dozenten-Studio
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
              Quellen-Radar: telc-Meldungen &amp; Google Alerts
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls="telc-source-radar-body"
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-white/5 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-400/15 transition-colors cursor-pointer shrink-0"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              Einklappen
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              Aufklappen
            </>
          )}
        </button>
      </div>

      {/* Collapsible Content */}
      {expanded && (
        <div
          id="telc-source-radar-body"
          className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          {/* Left Column: Offizielle telc-Quellen */}
          <div className="rounded-xl border border-white/10 bg-slate-900/75 p-4 flex flex-col justify-between gap-3.5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  1. Offizielle telc-Quellen
                </h4>
                <span className="text-[11px] font-semibold text-slate-400">
                  Öffnen im neuen Tab
                </span>
              </div>

              <ul className="space-y-2">
                {TELC_OFFICIAL_RADAR_LINKS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0F172A] px-3 py-2.5 hover:border-amber-400/50 hover:bg-slate-800/80 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">
                          {item.description}
                        </p>
                      </div>
                      <ExternalLink
                        className="w-4 h-4 shrink-0 text-amber-300/80 group-hover:text-amber-200"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Media Hint */}
            <div className="rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-3 py-2.5 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-200">
                  <Share2 className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  Offizielle Social-Media-Kanäle von telc
                </span>
                <div className="flex items-center gap-1.5">
                  {TELC_SOCIAL_CHANNELS.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-amber-400/30 bg-[#0F172A] px-2 py-0.5 text-[11px] font-bold text-amber-200 hover:bg-amber-400/20 transition-colors"
                    >
                      {channel.label}
                      <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {TELC_SOCIAL_CHANNELS_NOTE}
              </p>
            </div>
          </div>

          {/* Right Column: Google Alerts Checkliste */}
          <div className="rounded-xl border border-white/10 bg-slate-900/75 p-4 flex flex-col justify-between gap-3.5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                  2. Google Alerts (kostenlos) – Schnell-Checkliste
                </h4>
                <a
                  href={GOOGLE_ALERTS_SETUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/45 bg-amber-400/15 px-2.5 py-1 text-[11px] font-extrabold text-amber-200 hover:bg-amber-400/25 transition-colors"
                >
                  Google Alerts öffnen
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>

              <div className="space-y-2">
                {GOOGLE_ALERT_QUERIES.map((preset) => {
                  const isCopied = copiedId === preset.id;
                  return (
                    <div
                      key={preset.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#0F172A] px-3 py-2.5"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-amber-400/15 border border-amber-400/35 text-[11px] font-extrabold text-amber-300">
                            {preset.index}
                          </span>
                          <code className="font-mono text-xs sm:text-[13px] font-bold text-white break-all">
                            {preset.query}
                          </code>
                        </div>
                        <p className="text-[11px] text-slate-400 pl-7">
                          {preset.purpose}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleCopyQuery(preset.id, preset.query)}
                        aria-label={`Suchauftrag ${preset.index} kopieren: ${preset.query}`}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                          isCopied
                            ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                            : 'border-amber-400/35 bg-amber-400/10 text-amber-200 hover:bg-amber-400/20'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            Kopiert
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            Kopieren
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Workflow Note */}
            <div className="rounded-lg border border-amber-400/25 bg-amber-400/[0.08] px-3.5 py-2.5">
              <p className="text-xs text-amber-100/95 leading-relaxed">
                <span className="font-extrabold text-amber-300">Workflow: </span>
                {GOOGLE_ALERTS_WORKFLOW_NOTE}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
