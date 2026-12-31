import {
  ArrowRight,
  BookOpen,
  Clock,
  Headphones,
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
  type ExerciseStatusFilter,
} from '../../utils/exerciseImageLogic';
import {
  filterOesdB1Cards,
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

  useEffect(() => {
    setActiveModule(initialModule);
  }, [initialModule]);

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
  const activeModuleMeta = useMemo(() => getOesdB1ModuleMeta(activeModule), [activeModule]);

  const moduleCards = useMemo(
    () => getOesdB1ModuleCards(activeModule, hasFullAccess, completionMap),
    [activeModule, hasFullAccess, completionMap]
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

  const partTabs = useMemo(
    () => [
      { id: 'all', label: 'Alle', count: partCounts.all },
      { id: 'teil1', label: 'Teil 1', count: partCounts.teil1 },
      { id: 'teil2', label: 'Teil 2', count: partCounts.teil2 },
      { id: 'teil3', label: 'Teil 3', count: partCounts.teil3 },
      { id: 'teil4', label: 'Teil 4', count: partCounts.teil4 },
    ],
    [partCounts]
  );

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

  const handleCardClick = (card: OesdB1TopicCard) => {
    setSelectedCard(card);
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
              Wähle eine der 82 offiziellen B1-Übungen: Per Klick öffnet sich sofort eine komplette,
              interaktive Übung im ÖSD-ZB1-Stil mit direkter{' '}
              <strong className="text-[#0F2B5B]">Auswertung</strong> und{' '}
              <strong className="text-[#0F2B5B]">Schwarz-Weiß-Lösungsblatt (PDF)</strong>.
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
                  className={`hidden sm:inline text-[10px] font-extrabold uppercase tracking-wider shrink-0 tabular-nums ${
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

      {/* 4 KPI Cards + Part Tabs + Status Filter + Themen Dropdown + Search */}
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
          searchPlaceholder="Übungen suchen…"
          shownCount={visibleCards.length}
          testIdPrefix="oesd-b1"
        />

        {/* 4-Column Desktop Exercise Cards Grid (16:9 Image + Title/Teil Badge + Full-width CTA) */}
        {visibleCards.length === 0 ? (
          <div
            data-testid="oesd-b1-empty-state"
            className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2"
          >
            <p className="font-display text-base font-extrabold text-[#0F2B5B]">
              Keine passenden Übungen gefunden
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
              Alle 82 Übungen anzeigen
            </button>
          </div>
        ) : (
          <div
            data-testid="oesd-b1-cards-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {visibleCards.map((card) => {
              const isDone = Boolean(card.completion);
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
                  {/* Top: 16:9 Unique Topic Preview Image with subtle Kostenlos/Pro badge */}
                  <ExercisePreviewImage
                    title={card.titleDe}
                    topic={`${card.categoryDe} ${card.keywords.join(' ')}`}
                    skill={card.module}
                    resolvedImage={uniqueImageMap[card.id]}
                    explicitImage={card.image}
                    accessBadge={card.isFreeSample ? 'free' : 'unlocked'}
                    accessLabelDe={card.isFreeSample ? 'Kostenlos' : 'GoGermany'}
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
                        {card.titleDe} · {card.partLabelDe}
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
      </div>

      {/* Interactive + B/W Print-Friendly Worksheet Modal */}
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
