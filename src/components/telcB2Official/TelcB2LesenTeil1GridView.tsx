import {
  ArrowLeft,
  BookOpen,
  Check,
  Lock,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  TelcB2LesenTeil1ProgressMap,
  TelcB2LesenTeil1Topic,
} from '../../types/telcB2LesenTeil1';
import {
  calculateTelcB2LesenTeil1Stats,
  filterTelcB2LesenTeil1Topics,
  isTelcB2LesenTeil1TopicUnlocked,
  TELC_B2_LESEN_TEIL1_META,
  TELC_B2_LESEN_TEIL1_TOPICS,
  type TelcB2LesenTeil1Filter,
} from '../../utils/telcB2LesenTeil1Logic';

export interface TelcB2LesenTeil1GridViewProps {
  progressMap: TelcB2LesenTeil1ProgressMap;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  embedded?: boolean;
  onBackToTelcB2: () => void;
  onSelectTopic: (topic: TelcB2LesenTeil1Topic) => void;
  onStartMixed: () => void;
  onRequestUnlock: (topic: TelcB2LesenTeil1Topic) => void;
  onOpenOfficialLesenParts?: () => void;
}

export function TelcB2LesenTeil1GridView({
  progressMap,
  hasFullAccess,
  isAdmin = false,
  embedded = false,
  onBackToTelcB2,
  onSelectTopic,
  onStartMixed,
  onRequestUnlock,
  onOpenOfficialLesenParts,
}: TelcB2LesenTeil1GridViewProps) {
  const [filter, setFilter] = useState<TelcB2LesenTeil1Filter>('all');
  const [query, setQuery] = useState<string>('');

  const stats = useMemo(
    () => calculateTelcB2LesenTeil1Stats(TELC_B2_LESEN_TEIL1_TOPICS, progressMap),
    [progressMap]
  );

  const visibleTopics = useMemo(
    () =>
      filterTelcB2LesenTeil1Topics(
        TELC_B2_LESEN_TEIL1_TOPICS,
        progressMap,
        filter,
        query
      ),
    [progressMap, filter, query]
  );

  const handleTileClick = (topic: TelcB2LesenTeil1Topic) => {
    if (isTelcB2LesenTeil1TopicUnlocked(topic, hasFullAccess, isAdmin)) {
      onSelectTopic(topic);
    } else {
      onRequestUnlock(topic);
    }
  };

  return (
    <section
      data-testid="telc-b2-lesen-t1-grid-view"
      className="space-y-5 pb-12"
    >
      {/* TOP STATUS & PROGRESS CARD */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-[0_3px_14px_rgba(15,27,51,0.04)] space-y-5">
        {/* Back link & Part Switcher (only shown when standalone) */}
        {!embedded && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              data-testid="lesen-t1-back-hub-btn"
              onClick={onBackToTelcB2}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-slate-500 hover:text-[#162647] transition-colors cursor-pointer self-start"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zurück zu TELC B2</span>
            </button>

            {onOpenOfficialLesenParts && (
              <div
                role="tablist"
                aria-label="Lesen Prüfungsteile"
                className="grid grid-cols-2 sm:inline-flex items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/70 w-full sm:w-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected="true"
                  className="h-8 px-2.5 sm:px-3 rounded-lg bg-[#162647] text-white text-xs font-extrabold shadow-xs whitespace-nowrap truncate"
                >
                  <span className="sm:hidden">Teil 1 (46 Themen)</span>
                  <span className="hidden sm:inline">Lesen — Teil 1 (46 Themen)</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected="false"
                  data-testid="lesen-t1-switch-official-btn"
                  onClick={onOpenOfficialLesenParts}
                  className="h-8 px-2.5 sm:px-3 rounded-lg text-xs font-extrabold text-[#162647] hover:bg-white transition-colors cursor-pointer whitespace-nowrap truncate"
                >
                  <span className="sm:hidden">Teil 2 &amp; 3</span>
                  <span className="hidden sm:inline">Teil 2 &amp; 3 · Modellprüfung</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Main Header + Mixed Task CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] border border-blue-200/80 text-[#162647]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  data-testid="telc-b2-lesen-t1-heading"
                  className="font-display text-xl sm:text-2xl font-extrabold text-[#162647] tracking-tight"
                >
                  Lesen — Teil 1
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-500 tabular-nums">
                  TELC B2 · Globalverstehen (5 Texte &amp; 10 Überschriften a–j) · Max.{' '}
                  {TELC_B2_LESEN_TEIL1_META.pointsPerExercise} Punkte pro Übung
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            data-testid="telc-b2-lesen-t1-mixed-btn"
            onClick={onStartMixed}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span aria-hidden="true">🎲</span>
            <span>Gemischte Aufgabe starten</span>
          </button>
        </div>

        {/* PROGRESS BAR: "0 / 46 · 0 %" */}
        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="font-bold text-slate-600">Dein Fortschritt in Lesen — Teil 1</span>
            <span
              data-testid="telc-b2-lesen-t1-progress-label"
              className="font-extrabold text-[#162647] tabular-nums"
            >
              {stats.passedCount} / {stats.totalCount} · {stats.percentComplete} %
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Fortschritt Lesen Teil 1"
            aria-valuenow={stats.passedCount}
            aria-valuemin={0}
            aria-valuemax={stats.totalCount}
            className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 border border-slate-200/70"
          >
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${Math.max(stats.percentComplete, stats.passedCount > 0 ? 3 : 0)}%` }}
            />
          </div>

          {!hasFullAccess && !isAdmin && (
            <p className="text-xs text-slate-500 pt-0.5">
              Die ersten beiden Themen (<strong>GESUNDHEIT</strong> und <strong>Umwelt</strong>)
              sind für Gäste frei testbar. Ab Thema 3 (<strong>Impfung</strong>) greift dein
              GoGermany-Konto.
            </p>
          )}
        </div>

        {/* FILTER BAR + COMPACT SEARCH */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div
            role="tablist"
            aria-label="Themen filtern"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/70 w-full sm:w-auto"
          >
            {(
              [
                { id: 'all', label: `Alle (${stats.totalCount})` },
                { id: 'free', label: 'Kostenlos (2)' },
                { id: 'open', label: `Offen (${stats.totalCount - stats.passedCount})` },
                { id: 'passed', label: `Bestanden (${stats.passedCount})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`lesen-t1-filter-${tab.id}`}
                  onClick={() => setFilter(tab.id)}
                  className={`h-8 px-2.5 sm:px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#162647] shadow-xs'
                      : 'text-slate-600 hover:text-[#162647]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-60">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              data-testid="lesen-t1-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Thema suchen..."
              aria-label="Thema suchen"
              className="h-9 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-8 pr-8 text-xs font-semibold text-[#162647] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#162647]/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Suche löschen"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 46-TOPIC TILE GRID: 5 COLUMNS DESKTOP / 2 COLUMNS SMARTPHONE */}
      {visibleTopics.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-8 text-center space-y-3">
          <p className="text-sm font-bold text-slate-600">
            Keine Themen für diesen Filter gefunden.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#162647] px-4 text-xs font-extrabold text-white cursor-pointer"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Alle 46 Themen anzeigen</span>
          </button>
        </div>
      ) : (
        <div
          data-testid="telc-b2-lesen-t1-grid"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
        >
          {visibleTopics.map((topic) => {
            const unlocked = isTelcB2LesenTeil1TopicUnlocked(
              topic,
              hasFullAccess,
              isAdmin
            );
            const entry = progressMap[topic.id];
            const isPassed = Boolean(entry?.passed);
            const isAttemptedNotPassed = Boolean(entry && !entry.passed);

            const statusLabel = isPassed
              ? `Bestanden: ${entry.bestScore} von 5 Punkten`
              : isAttemptedNotPassed
                ? `Bearbeitet: ${entry?.bestScore ?? 0} von 5 Punkten`
                : unlocked
                  ? 'Offen'
                  : 'Anmeldung erforderlich';

            return (
              <button
                key={topic.id}
                type="button"
                data-testid={`telc-b2-lesen-t1-tile-${topic.number}`}
                data-topic-unlocked={unlocked ? 'true' : 'false'}
                data-topic-passed={isPassed ? 'true' : 'false'}
                onClick={() => handleTileClick(topic)}
                aria-label={`Thema ${topic.number}: ${topic.topic}${
                  topic.badge === 'NEU' ? ' (NEU)' : ''
                } — ${statusLabel}`}
                className={`group flex items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-3.5 min-h-[78px] text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E] ${
                  isPassed
                    ? 'border-emerald-200 bg-white hover:border-emerald-400 hover:shadow-[0_6px_18px_rgba(5,150,105,0.10)]'
                    : unlocked
                      ? 'border-slate-200/90 bg-white hover:border-[#162647]/45 hover:shadow-[0_6px_18px_rgba(15,27,51,0.08)] hover:-translate-y-0.5'
                      : 'border-slate-200/75 bg-white/85 hover:border-amber-300 hover:bg-white hover:shadow-[0_6px_16px_rgba(15,27,51,0.06)]'
                }`}
              >
                {/* Left: Topic Number, optional NEU tag, Title */}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 tabular-nums">
                    <span>{String(topic.number).padStart(2, '0')}</span>
                    {topic.badge === 'NEU' && (
                      <span className="rounded bg-rose-50 px-1.5 py-0.2 text-[10px] font-black uppercase tracking-wide text-[#C81E1E]">
                        NEU
                      </span>
                    )}
                    {topic.freePreview && !hasFullAccess && !isAdmin && (
                      <span className="text-[10px] font-extrabold text-emerald-700">
                        · Frei
                      </span>
                    )}
                  </div>

                  <p className="text-[13px] sm:text-sm font-extrabold text-[#162647] leading-snug line-clamp-2 group-hover:text-[#C81E1E] transition-colors">
                    {topic.topic}
                  </p>
                </div>

                {/* Right: Status-Kreis (offen / bestanden / Punktzahl / gesperrt) */}
                <div className="shrink-0" title={statusLabel}>
                  {isPassed ? (
                    <span
                      data-testid={`telc-b2-lesen-t1-status-${topic.number}`}
                      className="inline-flex h-9 w-9 flex-col items-center justify-center rounded-full border-2 border-emerald-500 bg-emerald-50 text-emerald-700"
                    >
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      <span className="text-[9px] font-black leading-none tabular-nums">
                        {entry.bestScore}/5
                      </span>
                    </span>
                  ) : isAttemptedNotPassed ? (
                    <span
                      data-testid={`telc-b2-lesen-t1-status-${topic.number}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-[10px] font-black text-amber-800 tabular-nums"
                    >
                      {entry?.bestScore ?? 0}/5
                    </span>
                  ) : unlocked ? (
                    <span
                      data-testid={`telc-b2-lesen-t1-status-${topic.number}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-200 bg-white group-hover:border-[#C81E1E]/50 transition-colors"
                    />
                  ) : (
                    <span
                      data-testid={`telc-b2-lesen-t1-status-${topic.number}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F8FAFC] text-slate-400 group-hover:text-amber-600 group-hover:border-amber-300 transition-colors"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
