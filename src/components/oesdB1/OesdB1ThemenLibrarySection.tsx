import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock,
  Copy,
  Check,
  Headphones,
  ImageOff,
  Mic,
  PenLine,
  Printer,
  Sparkles,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { OESD_B1_MODULES } from '../../data/oesdB1ThemenCatalog';
import type {
  OesdB1CompletionMap,
  OesdB1CompletionRecord,
  OesdB1ModuleId,
  OesdB1PartFilter,
  OesdB1TopicCard,
} from '../../types/oesdB1Library';
import {
  assignUniqueExerciseImages,
  computeExerciseLibraryStats,
  extractUniqueTopics,
  getMissingDedicatedPhotoInventory,
  type ExerciseStatusFilter,
} from '../../utils/exerciseImageLogic';
import {
  filterOesdB1Cards,
  getOesdB1CatalogForModule,
  getOesdB1CompletionKey,
  getOesdB1ModuleCards,
  getOesdB1ModuleMeta,
  getOesdB1PartFilterCounts,
} from '../../utils/oesdB1LibraryLogic';
import { ExerciseFilterStatsBar } from '../shared/ExerciseFilterStatsBar';
import { ExercisePreviewImage } from '../shared/ExercisePreviewImage';
import { OesdB1WorksheetModal } from './OesdB1WorksheetModal';

const STORAGE_KEY = 'gg_oesd_b1_library_progress_v1';

interface OesdB1ThemenLibrarySectionProps {
  hasFullAccess: boolean;
  initialModule?: OesdB1ModuleId;
  onRequestUnlock?: (label: string) => void;
  isDozent?: boolean;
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
  isDozent = false,
}: OesdB1ThemenLibrarySectionProps) {
  const [activeModule, setActiveModule] = useState<OesdB1ModuleId>(initialModule);
  const [activePartFilter, setActivePartFilter] = useState<OesdB1PartFilter>('all');
  const [statusFilter, setStatusFilter] = useState<ExerciseStatusFilter>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [completionMap, setCompletionMap] = useState<OesdB1CompletionMap>(() =>
    readCompletionMap()
  );
  const [selectedCard, setSelectedCard] = useState<OesdB1TopicCard | null>(null);
  const [showMissingPhotoList, setShowMissingPhotoList] = useState(false);
  const [copiedInventory, setCopiedInventory] = useState(false);

  useEffect(() => {
    setActiveModule(initialModule);
  }, [initialModule]);

  const activeCatalog = useMemo(() => getOesdB1CatalogForModule(activeModule), [activeModule]);
  const partCounts = useMemo(() => getOesdB1PartFilterCounts(activeCatalog), [activeCatalog]);

  useEffect(() => {
    if (activePartFilter === 'teil5' && partCounts.teil5 === 0) {
      setActivePartFilter('all');
    }
    setSelectedTopic('all');
  }, [activeModule, partCounts.teil5, activePartFilter]);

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

  const activeModuleMeta = useMemo(() => getOesdB1ModuleMeta(activeModule), [activeModule]);

  const moduleCards = useMemo(
    () => getOesdB1ModuleCards(activeModule, hasFullAccess, completionMap, activeCatalog),
    [activeModule, hasFullAccess, completionMap, activeCatalog]
  );

  const topics = useMemo(
    () => extractUniqueTopics(moduleCards.map((c) => c.categoryDe)),
    [moduleCards]
  );

  const libraryStats = useMemo(
    () =>
      computeExerciseLibraryStats(
        'B1',
        moduleCards.map((c) => ({
          completed: Boolean(c.completion),
          percent: c.completion?.percent ?? null,
        }))
      ),
    [moduleCards]
  );

  const partTabs = useMemo(() => {
    const tabs: { id: string; label: string; count: number }[] = [
      { id: 'all', label: 'Alle', count: partCounts.all },
      { id: 'teil1', label: 'Teil 1', count: partCounts.teil1 },
      { id: 'teil2', label: 'Teil 2', count: partCounts.teil2 },
      { id: 'teil3', label: 'Teil 3', count: partCounts.teil3 },
      { id: 'teil4', label: 'Teil 4', count: partCounts.teil4 },
    ];
    if (partCounts.teil5 > 0) {
      tabs.push({ id: 'teil5', label: 'Teil 5', count: partCounts.teil5 });
    }
    return tabs;
  }, [partCounts]);

  const visibleCards = useMemo(
    () =>
      filterOesdB1Cards(
        moduleCards,
        activePartFilter,
        searchQuery,
        statusFilter,
        selectedTopic
      ),
    [moduleCards, activePartFilter, searchQuery, statusFilter, selectedTopic]
  );

  const uniqueImageMap = useMemo(
    () =>
      assignUniqueExerciseImages(
        visibleCards.map((card) => ({
          id: card.id,
          title: card.titleDe,
          topic: `${card.categoryDe} ${card.keywords.join(' ')}`,
          skill: card.module,
          explicitImage: card.image,
        }))
      ),
    [visibleCards]
  );

  const missingPhotoInventory = useMemo(
    () =>
      getMissingDedicatedPhotoInventory(
        visibleCards.map((card) => ({
          id: card.id,
          title: card.displayCode ? `${card.displayCode} ${card.titleDe}` : card.titleDe,
          topic: `${card.categoryDe} ${card.keywords.join(' ')}`,
          skill: card.module,
          explicitImage: card.image,
        }))
      ),
    [visibleCards]
  );

  const handleCopyMissingList = () => {
    const lines = [
      'id\ttitle\tmotifDe\tmotifEn',
      ...missingPhotoInventory.map(
        (item) => `${item.id}\t${item.titleDe}\t${item.recommendedMotifDe}\t${item.recommendedMotifEn}`
      ),
    ];
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(lines.join('\n')).then(() => {
        setCopiedInventory(true);
        window.setTimeout(() => setCopiedInventory(false), 2000);
      });
    }
  };

  const handleCardClick = (card: OesdB1TopicCard) => {
    setSelectedCard(card);
  };

  const partCountLabel = partCounts.teil5 > 0 ? '5 Teile' : '4 Teile';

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
              <span>
                Prüfungsnahe Trainings-Sets im Stil des ÖSD-Zertifikats B1 · {partCountLabel}
              </span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0F2B5B]">
              ÖSD B1 {activeModuleMeta.labelDe} — Trainings-Bibliothek ({partCounts.all} Übungen)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
              {activeModule === 'lesen' ? (
                <>
                  Alle <strong className="text-[#0F2B5B]">154 prüfungsnahen Trainings-Sets</strong>{' '}
                  in 5 Teilen (Teil 1 Blog/Alltagstexte · Teil 2 Presse/Berichte · Teil 3 Anzeigen ·
                  Teil 4 Meinungen · Teil 5 Regeln/Ordnungen/Infoblätter) im Stil des
                  ÖSD-Zertifikats B1 – sofort lokal spielbar mit{' '}
                  <strong className="text-[#0F2B5B]">Auswertung</strong> und{' '}
                  <strong className="text-[#0F2B5B]">Schwarz-Weiß-Lösungsblatt (PDF)</strong>.
                </>
              ) : activeModule === 'hoeren' ? (
                <>
                  Alle <strong className="text-[#0F2B5B]">155 prüfungsnahen Trainings-Sets</strong>{' '}
                  in 4 Teilen (Teil 1 Nachrichten/Durchsagen/Radio · Teil 2 Führungen/Infoabende ·
                  Teil 3 Alltagsgespräche · Teil 4 Diskussionen &amp; Meinungen) im Stil des
                  ÖSD-Zertifikats B1 – mit{' '}
                  <strong className="text-[#0F2B5B]">lokalem Audio-Player</strong>,{' '}
                  <strong className="text-[#0F2B5B]">aufklappbarem Transkript-Fallback</strong>,{' '}
                  <strong className="text-[#0F2B5B]">Sofort-Auswertung</strong> und{' '}
                  <strong className="text-[#0F2B5B]">Schwarz-Weiß-Lösungsblatt (PDF)</strong>.
                </>
              ) : (
                <>
                  Wähle eines der {partCounts.all} prüfungsnahen Trainings-Sets im Stil des
                  ÖSD-Zertifikats B1: Per Klick öffnet sich sofort eine interaktive Übung mit{' '}
                  <strong className="text-[#0F2B5B]">Auswertung</strong> und{' '}
                  <strong className="text-[#0F2B5B]">Schwarz-Weiß-Lösungsblatt (PDF)</strong>.
                </>
              )}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#0F2B5B]">
            <Printer className="h-4 w-4 text-[#9A6F00]" aria-hidden="true" />
            <span>
              {activeModule === 'hoeren'
                ? 'Audio + Transkript · Lokal & SW-Druck'
                : 'Trainings-Sets · Lokal & SW-Druck'}
            </span>
          </div>
        </div>

        {/* Strictly 4 ÖSD Module Tabs (Lesen 154, Hören 155, Schreiben/Sprechen 82) */}
        <div
          role="tablist"
          aria-label="ÖSD B1 Trainingsmodule"
          data-testid="oesd-b1-module-tabs"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
        >
          {OESD_B1_MODULES.map((mod) => {
            const isActive = activeModule === mod.id;
            const modTotal = getOesdB1CatalogForModule(mod.id).length;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`oesd-b1-module-tab-${mod.id}`}
                onClick={() => setActiveModule(mod.id)}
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
                  className={`hidden sm:inline text-[11px] font-extrabold uppercase tracking-wider shrink-0 tabular-nums ${
                    isActive ? 'text-white/90' : 'text-slate-500'
                  }`}
                >
                  {modTotal}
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

      {/* 4 KPI Cards + 5 Part Tabs + Status Filter + Themen Dropdown + Search */}
      <div className="p-5 sm:p-6 bg-[#F8FAFC]/70 space-y-5">
        <ExerciseFilterStatsBar
          stats={libraryStats}
          partTabs={partTabs}
          activePartId={activePartFilter}
          onChangePartId={(id) => setActivePartFilter(id as OesdB1PartFilter)}
          statusFilter={statusFilter}
          onChangeStatusFilter={setStatusFilter}
          topics={topics}
          selectedTopic={selectedTopic}
          onChangeTopic={setSelectedTopic}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          searchPlaceholder={
            activeModule === 'hoeren'
              ? 'Suche (z. B. 1.1, 2.14, Staatsoper, Radio)…'
              : 'Suche (z. B. 5.1, Bibliothek, Therme)…'
          }
          shownCount={visibleCards.length}
          testIdPrefix="oesd-b1"
        />

        {/* 4-Column Desktop Exercise Cards Grid (16:9 Unique Image + Title/Teil Badge + Full-width CTA) */}
        {visibleCards.length === 0 ? (
          <div
            data-testid="oesd-b1-empty-state"
            className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2"
          >
            <p className="font-display text-base font-extrabold text-[#0F2B5B]">
              Keine passenden Trainings-Sets gefunden
            </p>
            <p className="text-xs text-slate-600">
              Versuche ein anderes Stichwort oder setze Teil-, Themen- und Status-Filter zurück.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActivePartFilter('all');
                setStatusFilter('all');
                setSelectedTopic('all');
              }}
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#0F2B5B] text-white px-3.5 py-2 text-xs font-extrabold cursor-pointer hover:bg-[#163B77]"
            >
              Alle {partCounts.all} Übungen anzeigen
            </button>
          </div>
        ) : (
          <div
            data-testid="oesd-b1-cards-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {visibleCards.map((card) => {
              const isDone = Boolean(card.completion);
              const codePrefix = card.displayCode ? `${card.displayCode} ` : '';
              return (
                <article
                  key={`${card.module}-${card.id}`}
                  data-testid={
                    card.isFreeSample
                      ? `oesd-b1-free-card-${card.module}-${card.part}`
                      : `oesd-b1-card-${card.id}`
                  }
                  className={`group flex flex-col justify-between overflow-hidden rounded-2xl border bg-white shadow-[0_2px_10px_rgba(15,43,91,0.04)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(15,43,91,0.09)] ${
                    isDone
                      ? 'border-emerald-300'
                      : card.isFreeSample
                        ? 'border-emerald-200/90'
                        : 'border-slate-200/90 hover:border-[#0F2B5B]/45'
                  }`}
                >
                  {/* Top: 16:9 Unique Topic Preview Image (0 duplicates in active tab) */}
                  <ExercisePreviewImage
                    title={card.titleDe}
                    topic={`${card.categoryDe} ${card.keywords.join(' ')}`}
                    skill={card.module}
                    resolvedImage={uniqueImageMap[card.id]}
                    explicitImage={card.image}
                    accessBadge={card.isFreeSample ? 'free' : 'unlocked'}
                    accessLabelDe={card.isFreeSample ? 'Kostenlos' : 'Training'}
                    isCompleted={isDone}
                    completedPercent={card.completion?.percent ?? null}
                  />

                  {/* Middle + Bottom */}
                  <div className="flex flex-1 flex-col justify-between gap-3.5 p-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-[#0F2B5B] tabular-nums">
                          {card.partLabelDe}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 truncate">
                          {card.categoryDe}
                        </span>
                      </div>

                      <h4 className="font-display text-sm font-extrabold text-[#0F2B5B] leading-snug line-clamp-2 group-hover:text-[#163B77]">
                        {codePrefix}
                        {card.titleDe}
                      </h4>

                      <p
                        dir="rtl"
                        lang="ar"
                        className="text-[11.5px] font-semibold text-[#9A6F00] text-left leading-snug line-clamp-1"
                      >
                        {card.titleAr}
                      </p>
                    </div>

                    {/* Full-width action CTA */}
                    <button
                      type="button"
                      onClick={() => handleCardClick(card)}
                      className={`w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                        isDone
                          ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                          : 'bg-[#0F2B5B] hover:bg-[#163B77] text-white'
                      }`}
                    >
                      <span>{isDone ? 'Erneut üben' : 'Übung starten'}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Compact Collapsible Missing-Photo Inventory (id, title, motifDe, motifEn) */}
        {missingPhotoInventory.length > 0 && (
          <div
            data-testid="oesd-b1-missing-photo-box"
            className="rounded-xl border border-slate-200 bg-white overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
              <button
                type="button"
                data-testid="oesd-b1-missing-photo-toggle"
                aria-expanded={showMissingPhotoList}
                onClick={() => setShowMissingPhotoList((prev) => !prev)}
                className="inline-flex items-center gap-2 text-left text-xs font-extrabold text-[#0F2B5B] hover:text-[#163B77] cursor-pointer"
              >
                <ImageOff className="h-4 w-4 text-[#9A6F00] shrink-0" aria-hidden="true" />
                <span>
                  Bild-Fehlliste dieser Ansicht: {missingPhotoInventory.length} Übungen noch ohne
                  eigenes Foto (aktuell eindeutige 16:9-Themengrafik)
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-500 transition-transform ${
                    showMissingPhotoList ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {showMissingPhotoList && (
                <button
                  type="button"
                  data-testid="oesd-b1-copy-missing-photos-btn"
                  onClick={handleCopyMissingList}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-2.5 py-1.5 text-[11px] font-bold text-[#0F2B5B] cursor-pointer"
                >
                  {copiedInventory ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Kopiert</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Liste kopieren (TSV)</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {showMissingPhotoList && (
              <div
                data-testid="oesd-b1-missing-photo-table"
                className="border-t border-slate-200 max-h-80 overflow-auto"
              >
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 bg-[#F8FAFC] border-b border-slate-200 text-[#0F2B5B]">
                    <tr>
                      <th className="px-3 py-2 font-extrabold whitespace-nowrap">ID</th>
                      <th className="px-3 py-2 font-extrabold">Titel</th>
                      <th className="px-3 py-2 font-extrabold">Motiv (DE)</th>
                      <th className="px-3 py-2 font-extrabold">Motif (EN)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {missingPhotoInventory.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/70">
                        <td className="px-3 py-2 font-mono text-[11px] font-semibold text-slate-600 whitespace-nowrap">
                          {item.id}
                        </td>
                        <td className="px-3 py-2 font-bold text-[#0F2B5B]">{item.titleDe}</td>
                        <td className="px-3 py-2 text-slate-700">{item.recommendedMotifDe}</td>
                        <td className="px-3 py-2 text-slate-600">{item.recommendedMotifEn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Interactive + B/W Print-Friendly Worksheet Modal */}
      {selectedCard && (
        <OesdB1WorksheetModal
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
          onMarkCompleted={handleMarkCompleted}
          isDozent={isDozent}
        />
      )}
    </section>
  );
}
