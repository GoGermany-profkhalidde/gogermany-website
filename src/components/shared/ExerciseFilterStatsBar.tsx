import { Award, CheckCircle2, GraduationCap, Layers, Search, X } from 'lucide-react';
import type {
  ExerciseLibraryStats,
  ExerciseStatusFilter,
} from '../../utils/exerciseImageLogic';

export interface ExercisePartTabOption {
  id: string;
  label: string;
  count?: number;
}

export interface ExerciseFilterStatsBarProps {
  stats: ExerciseLibraryStats;
  partTabs?: readonly ExercisePartTabOption[];
  activePartId?: string;
  onChangePartId?: (id: string) => void;
  statusFilter: ExerciseStatusFilter;
  onChangeStatusFilter: (status: ExerciseStatusFilter) => void;
  topics?: readonly string[];
  selectedTopic?: string;
  onChangeTopic?: (topic: string) => void;
  searchQuery: string;
  onChangeSearchQuery: (query: string) => void;
  searchPlaceholder?: string;
  shownCount?: number;
  testIdPrefix?: string;
}

const STATUS_OPTIONS: ReadonlyArray<{ id: ExerciseStatusFilter; labelDe: string }> = [
  { id: 'all', labelDe: 'Alle' },
  { id: 'not-started', labelDe: 'Nicht begonnen' },
  { id: 'in-progress', labelDe: 'Weiter üben' },
  { id: 'mastered', labelDe: 'Gemeistert' },
];

export function ExerciseFilterStatsBar({
  stats,
  partTabs,
  activePartId,
  onChangePartId,
  statusFilter,
  onChangeStatusFilter,
  topics,
  selectedTopic = 'all',
  onChangeTopic,
  searchQuery,
  onChangeSearchQuery,
  searchPlaceholder = 'Übungen suchen…',
  shownCount,
  testIdPrefix = 'exercise-library',
}: ExerciseFilterStatsBarProps) {
  return (
    <div data-testid={`${testIdPrefix}-stats-filter-bar`} className="space-y-4">
      {/* Row 1: 4 crisp white KPI cards (Niveau, Anzahl Übungen, Abgeschlossen %, Ø Punktzahl) */}
      <div
        data-testid={`${testIdPrefix}-kpi-grid`}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        <div className="rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-[0_1px_4px_rgba(15,43,91,0.03)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Niveau
            </span>
            <GraduationCap className="h-4 w-4 text-[#0F2B5B]/75" aria-hidden="true" />
          </div>
          <p
            data-testid={`${testIdPrefix}-kpi-level`}
            className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F2B5B] tabular-nums"
          >
            {stats.levelLabel}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-[0_1px_4px_rgba(15,43,91,0.03)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Anzahl Übungen
            </span>
            <Layers className="h-4 w-4 text-[#0F2B5B]/75" aria-hidden="true" />
          </div>
          <p
            data-testid={`${testIdPrefix}-kpi-total`}
            className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F2B5B] tabular-nums"
          >
            {stats.totalCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-[0_1px_4px_rgba(15,43,91,0.03)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Abgeschlossen
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <p
              data-testid={`${testIdPrefix}-kpi-completed`}
              className="font-display text-xl sm:text-2xl font-extrabold text-[#0F2B5B] tabular-nums"
            >
              {stats.completedPercent}%
            </p>
            <span className="text-xs font-semibold text-slate-400 tabular-nums">
              ({stats.completedCount}/{stats.totalCount})
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${stats.completedPercent}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-[0_1px_4px_rgba(15,43,91,0.03)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Ø Punktzahl
            </span>
            <Award className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
          </div>
          <p
            data-testid={`${testIdPrefix}-kpi-average`}
            className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F2B5B] tabular-nums"
          >
            {stats.averageScorePercent !== null ? `${stats.averageScorePercent}%` : '—'}
          </p>
        </div>
      </div>

      {/* Row 2: Part Tabs + Status Filter + Themen Dropdown + Search */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_4px_rgba(15,43,91,0.03)] space-y-3">
        {/* Part Tabs */}
        {partTabs && partTabs.length > 0 && onChangePartId && (
          <div
            role="tablist"
            aria-label="Nach Prüfungsteil filtern"
            data-testid={`${testIdPrefix}-part-tabs`}
            className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-slate-100"
          >
            {partTabs.map((tab) => {
              const isSelected = activePartId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`${testIdPrefix}-part-tab-${tab.id}`}
                  onClick={() => onChangePartId(tab.id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer tabular-nums ${
                    isSelected
                      ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white shadow-2xs'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#0F2B5B]/45 hover:text-[#0F2B5B]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {typeof tab.count === 'number' && (
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-bold ${
                        isSelected ? 'bg-white/15 text-white' : 'bg-white text-slate-500'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Controls Row: Status Filter + Themen Dropdown + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Status Filter */}
          <div
            role="group"
            aria-label="Nach Status filtern"
            data-testid={`${testIdPrefix}-status-filter`}
            className="inline-flex flex-wrap items-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-1 gap-1 self-start"
          >
            {STATUS_OPTIONS.map((opt) => {
              const active = statusFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  data-testid={`${testIdPrefix}-status-${opt.id}`}
                  onClick={() => onChangeStatusFilter(opt.id)}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F2B5B] shadow-2xs border border-slate-200'
                      : 'text-slate-600 hover:text-[#0F2B5B]'
                  }`}
                >
                  {opt.labelDe}
                </button>
              );
            })}
          </div>

          {/* Right controls: Themen Dropdown + Search Input */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 lg:justify-end">
            {topics && topics.length > 0 && onChangeTopic && (
              <select
                aria-label="Nach Thema filtern"
                data-testid={`${testIdPrefix}-topic-select`}
                value={selectedTopic}
                onChange={(e) => onChangeTopic(e.target.value)}
                className="h-9 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs font-bold text-[#0F2B5B] focus:border-[#0F2B5B] focus:bg-white focus:outline-none cursor-pointer sm:max-w-[210px]"
              >
                <option value="all">Alle Themen ({topics.length})</option>
                {topics.map((topicName) => (
                  <option key={topicName} value={topicName}>
                    {topicName}
                  </option>
                ))}
              </select>
            )}

            <div className="relative w-full sm:w-64 lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onChangeSearchQuery(e.target.value)}
                data-testid={`${testIdPrefix}-search-input`}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="h-9 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-9 pr-8 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-[#0F2B5B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F2B5B]/10 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Suche zurücksetzen"
                  onClick={() => onChangeSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded-md text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {typeof shownCount === 'number' && (
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 pt-1">
            <span data-testid={`${testIdPrefix}-results-count`} className="tabular-nums">
              Angezeigt:{' '}
              <strong className="text-[#0F2B5B]">
                {shownCount} von {stats.totalCount} Übungen
              </strong>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
