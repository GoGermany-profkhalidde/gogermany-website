import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Lock,
  PenLine,
  Search,
  Shuffle,
} from 'lucide-react';
import {
  B2_SCHREIBEN_HAUPTTHEMEN_COUNT,
  B2_SCHREIBEN_TOPICS,
  B2_SCHREIBEN_TOTAL,
  B2_SCHREIBEN_ZUSATZTHEMEN_COUNT,
} from '../../data/b2SchreibenCatalog';
import type {
  B2SchreibenGroup,
  B2SchreibenProgressMap,
  B2SchreibenTopic,
} from '../../types/b2Schreiben';
import {
  B2_SCHREIBEN_SATZBAUSTEINE,
  B2_SCHREIBEN_TRANSFER_TIPP,
  filterB2SchreibenTopics,
  isB2SchreibenTopicUnlocked,
  pickRandomB2SchreibenTopic,
} from '../../utils/b2SchreibenLogic';
import { canUseRandomSetButton } from '../../utils/freemiumAccessLogic';

export interface B2SchreibenCatalogPanelProps {
  hasFullAccess: boolean;
  isAdmin?: boolean;
  progress: B2SchreibenProgressMap;
  onOpenTopic: (topic: B2SchreibenTopic) => void;
}

export function B2SchreibenCatalogPanel({
  hasFullAccess,
  isAdmin = false,
  progress,
  onOpenTopic,
}: B2SchreibenCatalogPanelProps) {
  const [groupFilter, setGroupFilter] = useState<'all' | B2SchreibenGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showWerkstatt, setShowWerkstatt] = useState(false);

  const filteredTopics = useMemo(
    () => filterB2SchreibenTopics(B2_SCHREIBEN_TOPICS, groupFilter, searchQuery),
    [groupFilter, searchQuery]
  );

  const handlePickRandom = () => {
    if (!canUseRandomSetButton(hasFullAccess, isAdmin)) {
      const lockedTarget = B2_SCHREIBEN_TOPICS[1] ?? B2_SCHREIBEN_TOPICS[0];
      if (lockedTarget) {
        onOpenTopic(lockedTarget);
      }
      return;
    }
    const pool = filteredTopics.length > 0 ? filteredTopics : B2_SCHREIBEN_TOPICS;
    const picked = pickRandomB2SchreibenTopic(pool, progress.lastTopicId ?? undefined);
    if (picked) {
      onOpenTopic(picked);
    }
  };

  return (
    <div data-testid="b2-schreiben-browser" className="space-y-4">
      {/* Header, Filters, Search & Random Picker */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
                Schreiben (Schriftlicher Ausdruck) · 63 Beschwerdebriefe
              </h2>
              <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full tabular-nums">
                {progress.completedIds.length} / {B2_SCHREIBEN_TOTAL} bearbeitet
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Thema 01 (Abenteuer „TIKKI TAKKA“) ist kostenlos für Gäste testbar. Ab Thema 02 greift
              die Vollzugangs-Freischaltung.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="b2-schreiben-werkstatt-btn"
              onClick={() => setShowWerkstatt((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
              <span>Schreibwerkstatt (14 Satzbausteine)</span>
              {showWerkstatt ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              data-testid="b2-schreiben-random-btn"
              onClick={handlePickRandom}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>🎲 Zufälliges Thema</span>
            </button>
          </div>
        </div>

        {/* Expandable Schreibwerkstatt (PDF Pages 4–6) */}
        {showWerkstatt && (
          <div
            data-testid="b2-schreiben-werkstatt-panel"
            className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-3"
          >
            <div>
              <h3 className="text-sm font-extrabold text-[#0B1426]">
                Schreibwerkstatt · Satzbausteine (PDF Seiten 4–6)
              </h3>
              <p className="text-xs text-slate-600">
                {B2_SCHREIBEN_TRANSFER_TIPP.titleDe} —{' '}
                <span className="italic">{B2_SCHREIBEN_TRANSFER_TIPP.exampleDe}</span>
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {B2_SCHREIBEN_SATZBAUSTEINE.map((sb) => (
                <div
                  key={sb.id}
                  className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-500">{sb.questionDe}</span>
                    <span dir="rtl" lang="ar" className="font-bold text-emerald-700 shrink-0">
                      {sb.labelAr}
                    </span>
                  </div>
                  <div className="font-extrabold text-[#0B1426]">{sb.templateDe}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filter Buttons + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Beschwerdethemen filtern"
            className="inline-flex flex-wrap items-center gap-1.5"
          >
            {(
              [
                { id: 'all', label: `Alle (${B2_SCHREIBEN_TOTAL})` },
                {
                  id: 'hauptthemen',
                  label: `Hauptthemen 01–32 (${B2_SCHREIBEN_HAUPTTHEMEN_COUNT})`,
                },
                {
                  id: 'zusatzthemen',
                  label: `Zusatzthemen 33–63 (${B2_SCHREIBEN_ZUSATZTHEMEN_COUNT})`,
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-testid={`b2-schreiben-filter-${opt.id}`}
                onClick={() => setGroupFilter(opt.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                  groupFilter === opt.id
                    ? 'bg-[#0B1426] text-[#FBBF24] border-[#0B1426]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              data-testid="b2-schreiben-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Thema suchen (z. B. Fotobuch, Hotel...)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* 63 Topics Card Grid */}
      <div
        data-testid="b2-schreiben-topics-grid"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {filteredTopics.map((topic) => {
          const unlocked = isB2SchreibenTopicUnlocked(topic.topicNumber, hasFullAccess, isAdmin);
          const isDone = progress.completedIds.includes(topic.id);
          const hasDraft = Boolean((progress.drafts[topic.id] ?? '').trim());

          return (
            <article
              key={topic.id}
              data-testid={`b2-schreiben-card-${topic.topicNumber}`}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition-all ${
                unlocked
                  ? 'border-slate-200/90 hover:border-emerald-400 hover:shadow-sm'
                  : 'border-amber-200/90 bg-slate-50/70'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-black text-[#0B1426] tabular-nums">
                    Thema {String(topic.topicNumber).padStart(2, '0')} · {topic.categoryTagDe}
                  </span>
                  {unlocked ? (
                    topic.topicNumber === 1 && !hasFullAccess && !isAdmin ? (
                      <span className="font-extrabold text-emerald-700">Gratis testen</span>
                    ) : isDone ? (
                      <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Korrigiert
                      </span>
                    ) : hasDraft ? (
                      <span className="font-bold text-blue-600">Entwurf</span>
                    ) : null
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-md border border-amber-300/80 bg-amber-50 px-2 py-0.5 text-[11px] font-extrabold text-amber-800">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      Vollzugang
                    </span>
                  )}
                </div>

                <h3 className="text-base font-extrabold text-[#0B1426] leading-snug">
                  {topic.title}
                </h3>

                <p
                  dir="rtl"
                  lang="ar"
                  className="text-xs font-medium text-slate-600 text-right leading-relaxed line-clamp-2"
                >
                  {topic.situationAr}
                </p>

                <div className="flex items-center gap-2.5 text-[11px] font-semibold text-slate-500 pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    30 Min.
                  </span>
                  <span>·</span>
                  <span>150–180 Wörter</span>
                  <span>·</span>
                  <span>{topic.guidePoints.length} Leitpunkte</span>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-100">
                <button
                  type="button"
                  data-testid={`b2-schreiben-open-${topic.topicNumber}`}
                  onClick={() => onOpenTopic(topic)}
                  className={`w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                    unlocked
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'border border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
                  }`}
                >
                  {unlocked ? (
                    <>
                      <PenLine className="h-4 w-4" aria-hidden="true" />
                      <span>Thema {String(topic.topicNumber).padStart(2, '0')} schreiben</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4 text-amber-700" aria-hidden="true" />
                      <span>Freigabe nach Bestätigung</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {filteredTopics.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
          <p className="text-sm font-bold text-[#0B1426]">
            Kein Beschwerdethema zu „{searchQuery}“ gefunden.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setGroupFilter('all');
            }}
            className="text-xs font-extrabold text-[#C81E1E] hover:underline cursor-pointer"
          >
            Filter zurücksetzen
          </button>
        </div>
      )}
    </div>
  );
}
