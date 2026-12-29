import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  Mic,
  PenLine,
  Printer,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { OESD_B1_MODULES } from '../../data/oesdB1ThemenCatalog';
import type {
  OesdB1CompletionMap,
  OesdB1CompletionRecord,
  OesdB1ModuleId,
  OesdB1PartFilter,
  OesdB1StatusFilter,
  OesdB1TopicCard,
} from '../../types/oesdB1Library';
import {
  filterOesdB1Cards,
  getOesdB1CompletionKey,
  getOesdB1FilterBarItems,
  getOesdB1ModuleCards,
  getOesdB1ModuleMeta,
  getOesdB1PartFilterCounts,
  OESD_B1_STATUS_FILTER_OPTIONS,
} from '../../utils/oesdB1LibraryLogic';
import { OesdB1WorksheetModal } from './OesdB1WorksheetModal';

const STORAGE_KEY = 'gg_oesd_b1_library_progress_v1';

interface OesdB1ThemenLibrarySectionProps {
  hasFullAccess: boolean;
  initialModule?: OesdB1ModuleId;
  onRequestUnlock?: (label: string) => void;
}

function readCompletionMap(): OesdB1CompletionMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as OesdB1CompletionMap) : {};
  } catch {
    return {};
  }
}

function renderModuleIcon(moduleId: OesdB1ModuleId) {
  switch (moduleId) {
    case 'lesen':
      return <BookOpen className="h-4 w-4" aria-hidden="true" />;
    case 'hoeren':
      return <Headphones className="h-4 w-4" aria-hidden="true" />;
    case 'schreiben':
      return <PenLine className="h-4 w-4" aria-hidden="true" />;
    case 'sprechen':
      return <Mic className="h-4 w-4" aria-hidden="true" />;
  }
}

export function OesdB1ThemenLibrarySection({
  hasFullAccess,
  initialModule = 'lesen',
  onRequestUnlock,
}: OesdB1ThemenLibrarySectionProps) {
  const [activeModule, setActiveModule] = useState<OesdB1ModuleId>(initialModule);
  const [activePartFilter, setActivePartFilter] = useState<OesdB1PartFilter>('all');
  const [statusFilter, setStatusFilter] = useState<OesdB1StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [completionMap, setCompletionMap] = useState<OesdB1CompletionMap>(() =>
    readCompletionMap()
  );
  const [selectedCard, setSelectedCard] = useState<OesdB1TopicCard | null>(null);
  const [lockedPromptCard, setLockedPromptCard] = useState<OesdB1TopicCard | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completionMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [completionMap]);

  const handleMarkCompleted = useCallback(
    (moduleId: OesdB1ModuleId, topicId: string, record: OesdB1CompletionRecord) => {
      const key = getOesdB1CompletionKey(moduleId, topicId);
      setCompletionMap((prev) => ({
        ...prev,
        [key]: record,
      }));
    },
    []
  );

  const partCounts = useMemo(() => getOesdB1PartFilterCounts(), []);
  const filterBarItems = useMemo(() => getOesdB1FilterBarItems(partCounts), [partCounts]);
  const activeModuleMeta = useMemo(() => getOesdB1ModuleMeta(activeModule), [activeModule]);

  const moduleCards = useMemo(
    () => getOesdB1ModuleCards(activeModule, hasFullAccess, completionMap),
    [activeModule, hasFullAccess, completionMap]
  );

  const completedInActiveModule = useMemo(
    () => moduleCards.filter((c) => Boolean(c.completion)).length,
    [moduleCards]
  );

  const visibleCards = useMemo(
    () => filterOesdB1Cards(moduleCards, activePartFilter, searchQuery, statusFilter),
    [moduleCards, activePartFilter, searchQuery, statusFilter]
  );

  const handleCardClick = (card: OesdB1TopicCard) => {
    if (card.isUnlocked) {
      setLockedPromptCard(null);
      setSelectedCard(card);
      return;
    }
    if (onRequestUnlock) {
      onRequestUnlock(`ÖSD ZB1 · ${activeModuleMeta.labelDe} · ${card.titleDe}`);
      return;
    }
    setLockedPromptCard(card);
  };

  return (
    <section
      data-testid="oesd-b1-themen-library"
      className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden"
    >
      {/* Library Header Strip */}
      <div className="border-b border-slate-200 bg-[#F8FAFC] px-5 sm:px-6 py-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#9A6F00]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ÖSD Modellprüfungen · B1 (ZB1) · 4 offizielle Teile</span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0F2B5B]">
              ÖSD Zertifikat B1 (ZB1) — Themen-Bibliothek (82 Übungen)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
              Wähle eine der 82 offiziellen B1-Übungen: Per Klick öffnet sich eine komplette,
              interaktive Übung im ÖSD-ZB1-Stil mit sofortiger{' '}
              <strong className="text-[#0F2B5B]">Auswertung</strong> und{' '}
              <strong className="text-[#0F2B5B]">Schwarz-Weiß-Lösungsblatt (PDF)</strong>. Das erste
              Set jedes Teils (Teil 1 bis Teil 4) ist{' '}
              <strong className="text-emerald-700">dauerhaft kostenlos testbar</strong>.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#0F2B5B]">
            <Printer className="h-4 w-4 text-[#9A6F00]" aria-hidden="true" />
            <span>Interaktiv + SW-Lösungsblatt</span>
          </div>
        </div>

        {/* Strictly 4 Official ÖSD Module Tabs (NO Sprachbausteine!) */}
        <div
          role="tablist"
          aria-label="Offizielle ÖSD B1 Prüfungsteile"
          data-testid="oesd-b1-module-tabs"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
        >
          {OESD_B1_MODULES.map((mod) => {
            const isActive = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`oesd-b1-module-tab-${mod.id}`}
                onClick={() => {
                  setActiveModule(mod.id);
                  setLockedPromptCard(null);
                }}
                className={`rounded-xl border px-2.5 sm:px-3.5 py-2.5 sm:py-3 text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  isActive
                    ? 'border-[#D4AF37] bg-[#0F2B5B] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-[#0F2B5B] hover:border-[#0F2B5B]/45 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      isActive ? 'bg-white/15 text-[#FDE68A]' : 'bg-[#EFF6FF] text-[#0F2B5B]'
                    }`}
                  >
                    {renderModuleIcon(mod.id)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-xs sm:text-sm font-extrabold leading-tight">
                      {mod.labelDe}
                    </p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className={`text-[11px] font-semibold text-left truncate ${
                        isActive ? 'text-[#FDE68A]' : 'text-[#9A6F00]'
                      }`}
                    >
                      {mod.labelAr}
                    </p>
                  </div>
                </div>
                <span
                  className={`hidden sm:inline text-[10px] font-extrabold uppercase tracking-wider shrink-0 ${
                    isActive ? 'text-white/80' : 'text-slate-400'
                  }`}
                >
                  82
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Module Summary Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-extrabold text-[#0F2B5B]">{activeModuleMeta.labelDe}:</span>
            <span>{activeModuleMeta.summaryDe}</span>
          </div>
          <span className="inline-flex items-center gap-1 font-bold text-slate-500 shrink-0">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {activeModuleMeta.officialDurationDe}
          </span>
        </div>
      </div>

      {/* Filter- & Suchleiste oben: Part Tabs (1 clean row) + Search Input + Status Filter */}
      <div className="border-b border-slate-200 bg-white px-5 sm:px-6 py-4 space-y-3">
        {/* Row 1: Exact Part Tabs on a single crisp horizontal line */}
        <div
          role="group"
          aria-label="Nach Prüfungsteil filtern"
          data-testid="oesd-b1-part-filter-bar"
          className="flex flex-wrap items-center gap-1.5 sm:gap-2"
        >
          {filterBarItems.map((item) => {
            const isSelected = activePartFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`oesd-b1-filter-${item.id}`}
                aria-pressed={isSelected}
                onClick={() => setActivePartFilter(item.id)}
                className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white shadow-2xs'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#0F2B5B]/45 hover:text-[#0F2B5B]'
                }`}
              >
                {item.labelDe}
              </button>
            );
          })}
        </div>

        {/* Row 2: Search Input ("Übungen suchen…") + Status Filter ("Alle", "Noch nicht begonnen", "Erledigt") */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              data-testid="oesd-b1-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Übungen suchen…"
              aria-label="Übungen in der ÖSD B1 Themen-Bibliothek suchen"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white pl-9 pr-9 py-2 text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-[#0F2B5B] focus:outline-none focus:ring-2 focus:ring-[#0F2B5B]/15 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Suche zurücksetzen"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Nach Bearbeitungsstatus filtern"
            data-testid="oesd-b1-status-filter-bar"
            className="inline-flex flex-wrap items-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-1 gap-1 self-start md:self-auto"
          >
            {OESD_B1_STATUS_FILTER_OPTIONS.map((opt) => {
              const isSelected = statusFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`oesd-b1-status-${opt.id}`}
                  aria-pressed={isSelected}
                  onClick={() => setStatusFilter(opt.id)}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#0F2B5B] shadow-2xs border border-slate-200'
                      : 'text-slate-600 hover:text-[#0F2B5B]'
                  }`}
                >
                  {opt.labelDe}
                  {opt.id === 'completed' && completedInActiveModule > 0
                    ? ` (${completedInActiveModule})`
                    : ''}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span data-testid="oesd-b1-results-count">
            Angezeigt:{' '}
            <strong className="text-[#0F2B5B]">
              {visibleCards.length} von {moduleCards.length} Übungen
            </strong>{' '}
            im Modul <strong className="text-[#0F2B5B]">{activeModuleMeta.labelDe}</strong>
          </span>
          <span className="text-[11px] font-semibold text-slate-500">
            {hasFullAccess
              ? `Alle 82 Übungen freigeschaltet · ${completedInActiveModule} erledigt`
              : `1. Set je Teil dauerhaft gratis (4 Starter-Sets) · ${completedInActiveModule} erledigt`}
          </span>
        </div>
      </div>

      {/* Inline Unlock Banner (only if no external unlock handler was passed) */}
      {lockedPromptCard && (
        <div className="mx-5 sm:mx-6 mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="space-y-0.5">
            <p className="font-extrabold text-[#0F2B5B]">
              „{lockedPromptCard.titleDe}“ gehört zum GoGermany-Vollzugang.
            </p>
            <p className="text-slate-700">
              Teste das kostenlose erste Set jedes Teils oder melde dich an, um alle 82 Übungen
              freizuschalten.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLockedPromptCard(null)}
            className="text-slate-500 hover:text-slate-800 font-bold cursor-pointer"
          >
            Schließen
          </button>
        </div>
      )}

      {/* Topic Cards Grid */}
      <div className="p-5 sm:p-6 bg-[#F8FAFC]/60">
        {visibleCards.length === 0 ? (
          <div
            data-testid="oesd-b1-empty-state"
            className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2"
          >
            <p className="font-display text-base font-extrabold text-[#0F2B5B]">
              Keine passenden Übungen gefunden
            </p>
            <p className="text-xs text-slate-600">
              {statusFilter === 'completed'
                ? 'Du hast in diesem Bereich noch keine Übung als erledigt markiert. Öffne eine Übung und klicke auf „Auswertung anzeigen“.'
                : 'Versuche ein anderes Stichwort oder setze Teil- und Status-Filter zurück.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActivePartFilter('all');
                setStatusFilter('all');
              }}
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#0F2B5B] text-white px-3.5 py-2 text-xs font-extrabold cursor-pointer hover:bg-[#163B77]"
            >
              Alle 82 Übungen anzeigen
            </button>
          </div>
        ) : (
          <div
            data-testid="oesd-b1-cards-grid"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5"
          >
            {visibleCards.map((card) => {
              const isDone = Boolean(card.completion);
              return (
                <button
                  key={`${card.module}-${card.id}`}
                  type="button"
                  data-testid={
                    card.isFreeSample
                      ? `oesd-b1-free-card-${card.module}-${card.part}`
                      : `oesd-b1-card-${card.id}`
                  }
                  onClick={() => handleCardClick(card)}
                  className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all cursor-pointer flex flex-col justify-between gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B] ${
                    isDone
                      ? 'border-emerald-300 bg-white shadow-xs hover:border-emerald-500 hover:shadow-md'
                      : card.isFreeSample
                        ? 'border-emerald-200 bg-white shadow-xs hover:border-emerald-500 hover:shadow-md'
                        : card.isUnlocked
                          ? 'border-slate-200 bg-white hover:border-[#0F2B5B]/55 hover:shadow-md'
                          : 'border-slate-200/90 bg-white hover:border-[#D4AF37] hover:shadow-sm'
                  }`}
                >
                  {/* Top subtle accent stripe */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${
                      isDone || card.isFreeSample ? 'bg-emerald-500' : 'bg-[#0F2B5B]/80'
                    }`}
                  />

                  <div className="space-y-2.5 pt-1">
                    {/* Top Meta Row: Part + Set Number + Free / GoGermany / Erledigt Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-500">
                        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[#0F2B5B]">
                          {card.partLabelDe} · #{String(card.partIndex).padStart(2, '0')}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {isDone && (
                          <span
                            data-testid="oesd-b1-done-badge"
                            className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800"
                          >
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            <span>
                              Erledigt
                              {card.completion ? ` · ${card.completion.percent}%` : ''}
                            </span>
                          </span>
                        )}

                        {card.isFreeSample ? (
                          <span
                            data-testid="oesd-b1-free-badge"
                            className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800"
                          >
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            <span>Gratis</span>
                          </span>
                        ) : (
                          <span
                            data-testid="oesd-b1-gogermany-badge"
                            className="inline-flex items-center gap-1 rounded-md border border-[#D4AF37]/60 bg-[#0F2B5B] px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-[#FDE68A]"
                          >
                            <Award className="h-3 w-3 text-[#D4AF37]" aria-hidden="true" />
                            <span>GoGermany</span>
                            {!card.isUnlocked && (
                              <Lock
                                className="h-2.5 w-2.5 text-white/80 ml-0.5"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Topic Title DE + AR */}
                    <div className="space-y-1">
                      <h4 className="font-display text-sm sm:text-[15px] font-extrabold text-[#0F2B5B] leading-snug group-hover:text-[#163B77]">
                        {card.titleDe}
                      </h4>
                      <p
                        dir="rtl"
                        lang="ar"
                        className="text-xs font-semibold text-[#9A6F00] text-left leading-snug"
                      >
                        {card.titleAr}
                      </p>
                    </div>

                    {/* Topic Focus */}
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {card.focusDe}
                    </p>
                  </div>

                  {/* Footer Strip */}
                  <div className="space-y-2 pt-2.5 border-t border-slate-100">
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px] font-semibold text-slate-500">
                      <span>{card.categoryDe}</span>
                      <span className="text-[#0F2B5B]/85 font-bold">
                        {card.taskFormatDe}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs font-extrabold">
                      {card.isUnlocked ? (
                        <>
                          <span
                            className={
                              card.isFreeSample
                                ? 'text-emerald-700 group-hover:text-emerald-800'
                                : 'text-[#0F2B5B] group-hover:text-[#9A6F00]'
                            }
                          >
                            {isDone
                              ? 'Übung erneut öffnen'
                              : card.isFreeSample
                                ? 'Kostenlos testen'
                                : 'Übung & Lösungsblatt öffnen'}
                          </span>
                          <ArrowRight
                            className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 ${
                              card.isFreeSample ? 'text-emerald-700' : 'text-[#0F2B5B]'
                            }`}
                            aria-hidden="true"
                          />
                        </>
                      ) : (
                        <>
                          <span className="text-slate-600 group-hover:text-[#0F2B5B]">
                            Mit GoGermany freischalten
                          </span>
                          <Lock className="h-3.5 w-3.5 text-[#9A6F00]" aria-hidden="true" />
                        </>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive + B/W Print-Friendly KI Worksheet Modal */}
      {selectedCard && (
        <OesdB1WorksheetModal
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
          onMarkCompleted={handleMarkCompleted}
        />
      )}
    </section>
  );
}
