import {
  CheckCircle2,
  ExternalLink,
  FileText,
  MessageCircle,
  Star,
  Trash2,
} from 'lucide-react';
import {
  TRACKER_STATUS_META,
  TRACKER_STATUS_ORDER,
} from '../../data/ausbildungMarokkoData';
import type {
  SavedFavoriteItem,
  TrackerStatus,
} from '../../types/ausbildungMarokko';
import type { CareerPresetId } from '../../types/careerStudio';
import {
  buildWhatsAppShareUrl,
  computeTrackerCounts,
} from '../../utils/ausbildungMarokkoLogic';

interface MerklistePanelProps {
  favorites: SavedFavoriteItem[];
  onUpdateStatus: (key: string, status: TrackerStatus) => void;
  onRemoveFavorite: (key: string) => void;
  onLaunchStudio: (params: {
    profession: string;
    employer?: string;
    presetId: CareerPresetId;
  }) => void;
  onJumpToEmployers: () => void;
}

export function MerklistePanel({
  favorites,
  onUpdateStatus,
  onRemoveFavorite,
  onLaunchStudio,
  onJumpToEmployers,
}: MerklistePanelProps) {
  const counts = computeTrackerCounts(favorites);

  return (
    <section
      aria-labelledby="merkliste-heading"
      data-testid="merkliste-panel"
      className="space-y-5"
    >
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
            Persönlicher Bewerbungs-Tracker (dauerhaft im Browser gespeichert)
          </p>
          <h2 id="merkliste-heading" className="text-xl sm:text-2xl font-extrabold text-[#0F1B33]">
            Meine Merkliste &amp; Bewerbungs-Fortschritt ({favorites.length})
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Verfolge jede Bewerbung Schritt für Schritt – von „Gemerkt“ über „Unterlagen erstellt“ und „Beworben“ bis zum „Vorstellungsgespräch“.
          </p>
          <p dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600 mt-1">
            تتبّع جميع طلبات التكوين المهني الخاصة بك خطوة بخطوة – تُحفظ قائمتك تلقائياً في متصفحك.
          </p>
        </div>

        {/* 4-Stage Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TRACKER_STATUS_ORDER.map((st) => {
            const meta = TRACKER_STATUS_META[st];
            return (
              <div
                key={st}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center"
              >
                <p className="text-xl sm:text-2xl font-extrabold text-[#0F1B33] tabular-nums">
                  {counts[st]}
                </p>
                <p className="text-xs font-bold text-slate-800">{meta.labelDe}</p>
                <p dir="rtl" lang="ar" className="text-[11px] font-semibold text-slate-500">
                  {meta.labelAr}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 sm:p-10 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-[#D97706]">
            <Star className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#0F1B33]">
            Deine Merkliste ist noch leer
          </h3>
          <p className="mx-auto max-w-md text-xs sm:text-sm text-slate-600">
            Klicke bei einem Ausbildungsberuf, einem Top-Arbeitgeber oder einem Exklusiv-Angebot auf „Merken ⭐“, um deinen persönlichen Bewerbungs-Tracker zu starten.
          </p>
          <button
            type="button"
            onClick={onJumpToEmployers}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F1B33] hover:bg-[#192D54] px-4 py-2.5 text-xs font-bold text-white cursor-pointer"
          >
            <span>Top-Arbeitgeber entdecken</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {favorites.map((item) => {
            const shareUrl = buildWhatsAppShareUrl({
              title: item.title,
              subtitle: item.subtitle,
            });
            const activeMeta = TRACKER_STATUS_META[item.status];

            return (
              <article
                key={item.key}
                data-testid={`favorite-item-${item.key}`}
                className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#C81E1E]">
                        {item.sectorLabel}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${activeMeta.badgeClass}`}
                      >
                        Schritt {activeMeta.step}/4: {activeMeta.labelDe}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0F1B33]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600">{item.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveFavorite(item.key)}
                    aria-label={`${item.title} entfernen`}
                    data-testid={`remove-favorite-${item.key}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 px-2.5 py-1.5 text-xs font-bold text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Entfernen</span>
                  </button>
                </div>

                {/* 4-Stage Interactive Status Switcher */}
                <div className="space-y-1.5">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                    Bewerbungs-Status aktualisieren:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {TRACKER_STATUS_ORDER.map((statusOption) => {
                      const meta = TRACKER_STATUS_META[statusOption];
                      const isCurrent = item.status === statusOption;
                      return (
                        <button
                          key={statusOption}
                          type="button"
                          data-testid={`tracker-status-${item.key}-${statusOption}`}
                          onClick={() => onUpdateStatus(item.key, statusOption)}
                          className={`rounded-lg border px-2.5 py-2 text-left transition-all cursor-pointer ${
                            isCurrent
                              ? 'border-[#0F1B33] bg-[#0F1B33] text-white shadow-sm'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          <div className="flex items-center gap-1.5">
                            <CheckCircle2
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isCurrent ? 'text-[#FBBF24]' : 'text-slate-400'
                              }`}
                              aria-hidden="true"
                            />
                            <span className="text-xs font-bold truncate">{meta.labelDe}</span>
                          </div>
                          <p
                            dir="rtl"
                            lang="ar"
                            className={`text-[10px] mt-0.5 ${
                              isCurrent ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {meta.labelAr}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onLaunchStudio({
                        profession: item.professionForStudio,
                        employer: item.employerForStudio,
                        presetId: item.studioPresetId,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] hover:bg-[#192D54] px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    <span>Jetzt Anschreiben &amp; Lebenslauf erstellen</span>
                  </button>

                  {item.applyUrl && (
                    <a
                      href={item.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] hover:bg-[#A61717] px-3.5 py-2 text-xs font-bold text-white"
                    >
                      <span>Zum Karriereportal</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 hover:bg-emerald-100 px-3 py-2 text-xs font-bold text-emerald-800"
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
