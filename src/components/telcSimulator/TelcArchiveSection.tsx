import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Layers,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { BUILT_IN_TELC_ARCHIVE_TOPICS } from '../../data/telcArchive';
import type {
  TelcArchiveLevel,
  TelcArchivePartId,
  TelcArchiveTopicCard,
} from '../../types/telcArchive';
import {
  filterArchiveTopics,
  getArchivePartMeta,
  mergeArchiveTopics,
  TELC_ARCHIVE_PARTS,
} from '../../utils/telcArchiveLogic';
import {
  deleteCustomArchiveTopic,
  fetchCustomArchiveTopics,
} from '../../utils/telcArchiveStorage';
import { TelcArchivePracticeView } from './TelcArchivePracticeView';

interface TelcArchiveSectionProps {
  initialLevel?: TelcArchiveLevel;
  initialPart?: TelcArchivePartId;
  isAdmin?: boolean;
}

export const TelcArchiveSection: React.FC<TelcArchiveSectionProps> = ({
  initialLevel = 'B2',
  initialPart = 'lesen-1',
  isAdmin = false,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<TelcArchiveLevel>(initialLevel);
  const [selectedPart, setSelectedPart] = useState<TelcArchivePartId>(initialPart);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [variantsOnly, setVariantsOnly] = useState<boolean>(false);

  useEffect(() => {
    setSelectedLevel(initialLevel);
  }, [initialLevel]);

  useEffect(() => {
    setSelectedPart(initialPart);
  }, [initialPart]);

  const [customTopics, setCustomTopics] = useState<TelcArchiveTopicCard[]>([]);
  const [activePractice, setActivePractice] = useState<{
    topic: TelcArchiveTopicCard;
    versionNumber: 1 | 2 | 3;
  } | null>(null);
  const [selectedCardVersions, setSelectedCardVersions] = useState<Record<string, 1 | 2 | 3>>({});

  useEffect(() => {
    let active = true;
    fetchCustomArchiveTopics().then((loaded) => {
      if (active) setCustomTopics(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  const allTopics = useMemo(
    () => mergeArchiveTopics(BUILT_IN_TELC_ARCHIVE_TOPICS, customTopics),
    [customTopics]
  );

  const filteredTopics = useMemo(
    () =>
      filterArchiveTopics(allTopics, {
        level: selectedLevel,
        part: selectedPart,
        query: searchQuery,
        variantsOnly,
      }),
    [allTopics, selectedLevel, selectedPart, searchQuery, variantsOnly]
  );

  // Also check cross-part matches when a search query is active so students find Arabic/German terms immediately
  const crossPartMatches = useMemo(() => {
    const q = searchQuery.trim();
    if (!q || filteredTopics.length > 0) return [];
    const results: TelcArchiveTopicCard[] = [];
    for (const partMeta of TELC_ARCHIVE_PARTS) {
      for (const lvl of ['B2', 'B1'] as const) {
        const matches = filterArchiveTopics(allTopics, {
          level: lvl,
          part: partMeta.id,
          query: q,
          variantsOnly,
        });
        results.push(...matches);
      }
    }
    return results;
  }, [allTopics, searchQuery, filteredTopics.length, variantsOnly]);

  const partCountsForLevel = useMemo(() => {
    const counts: Record<TelcArchivePartId, number> = {
      'lesen-1': 0,
      'lesen-2': 0,
      'lesen-3': 0,
      'sprachbausteine-1': 0,
      'sprachbausteine-2': 0,
      'hoeren-schreiben': 0,
    };
    for (const topic of allTopics) {
      if (topic.level !== selectedLevel) continue;
      if (variantsOnly && topic.versions.length < 2) continue;
      counts[topic.part] += 1;
    }
    return counts;
  }, [allTopics, selectedLevel, variantsOnly]);

  const levelCounts = useMemo(() => {
    return {
      B1: allTopics.filter((t) => t.level === 'B1').length,
      B2: allTopics.filter((t) => t.level === 'B2').length,
    };
  }, [allTopics]);

  const handleDeleteCustom = async (topicId: string) => {
    await deleteCustomArchiveTopic(topicId);
    setCustomTopics((prev) => prev.filter((t) => t.id !== topicId));
  };

  if (activePractice) {
    return (
      <TelcArchivePracticeView
        topic={activePractice.topic}
        initialVersionNumber={activePractice.versionNumber}
        onBack={() => setActivePractice(null)}
      />
    );
  }

  const activePartMeta = getArchivePartMeta(selectedPart);

  return (
    <div data-testid="telc-archive-section" className="space-y-5">
      {/* ARCHIVE FILTER HEADER */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        {/* TOP ROW: TITLE + LEVEL SWITCHER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0F1B33]">
                Prüfungsarchiv &amp; interaktives Training
              </h2>
              <span dir="rtl" className="text-sm sm:text-base font-bold text-[#C81E1E]">
                أرشيف امتحانات telc والتدريب التفاعلي
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Wähle Niveau und Prüfungsteil, übe direkt mit Originalformaten und erhalte sofortige
              deutsch-arabische Erklärungen.
            </p>
          </div>

          {/* LEVEL TABS: telc B1 | telc B2 */}
          <div
            role="tablist"
            aria-label="Prüfungsniveau wählen"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 self-start md:self-auto"
          >
            {(['B1', 'B2'] as const).map((lvl) => {
              const isSelected = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`archive-level-tab-${lvl}`}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#0F1B33] text-white shadow-xs'
                      : 'text-slate-700 hover:text-[#0F1B33]'
                  }`}
                >
                  <span>telc {lvl}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isSelected ? 'text-amber-300' : 'text-slate-500'
                    }`}
                  >
                    ({levelCounts[lvl]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* EXAM PART TABS */}
        <div
          role="tablist"
          aria-label="Prüfungsteil wählen"
          className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3.5"
        >
          {TELC_ARCHIVE_PARTS.map((part) => {
            const isActive = selectedPart === part.id;
            const count = partCountsForLevel[part.id];
            return (
              <button
                key={part.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`archive-part-tab-${part.id}`}
                onClick={() => setSelectedPart(part.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-extrabold transition cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                <span>{part.labelDe}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    isActive ? 'text-rose-100' : 'text-slate-500'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* SEARCH + VARIANTS FILTER BAR */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="archive-topic-search" className="sr-only">
              Thema auf Deutsch oder Arabisch suchen
            </label>
            <input
              id="archive-topic-search"
              data-testid="archive-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Thema suchen (Deutsch oder العربية – z. B. Sport, Impfung, التلقيح, الرياضة)…"
              className="w-full rounded-xl border border-slate-300 bg-slate-50/70 pl-9 pr-9 py-2 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C81E1E]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Suche leeren"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Varianten-Filter"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 self-start sm:self-auto"
          >
            <button
              type="button"
              data-testid="archive-filter-all"
              aria-pressed={!variantsOnly}
              onClick={() => setVariantsOnly(false)}
              className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer whitespace-nowrap ${
                !variantsOnly
                  ? 'bg-white text-[#0F1B33] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F1B33]'
              }`}
            >
              Alle Themen
            </button>
            <button
              type="button"
              data-testid="archive-filter-variants"
              aria-pressed={variantsOnly}
              onClick={() => setVariantsOnly(true)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer whitespace-nowrap ${
                variantsOnly
                  ? 'bg-white text-[#0F1B33] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F1B33]'
              }`}
            >
              <Layers className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span>Mit Varianten (Version 1–3)</span>
            </button>
          </div>
        </div>
      </section>

      {/* ACTIVE PART CONTEXT LINE */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-600">
        <div className="flex items-center gap-2 font-bold text-[#0F1B33]">
          <span>
            telc {selectedLevel} · {activePartMeta.labelDe}
          </span>
          <span aria-hidden="true">·</span>
          <span dir="rtl" className="text-slate-600">
            {activePartMeta.labelAr}
          </span>
        </div>
        <span className="tabular-nums font-semibold">
          {filteredTopics.length}{' '}
          {filteredTopics.length === 1 ? 'Thema gefunden' : 'Themen gefunden'}
        </span>
      </div>

      {/* TOPIC CARD GRID */}
      {filteredTopics.length > 0 ? (
        <div
          data-testid="telc-archive-card-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filteredTopics.map((topic) => {
            const pMeta = getArchivePartMeta(topic.part);
            const selectedVer =
              selectedCardVersions[topic.id] ?? topic.versions[0]?.versionNumber ?? 1;
            const versionCountLabel =
              topic.versions.length > 1
                ? `${topic.versions.length} Versionen`
                : 'Version 1';

            return (
              <article
                key={topic.id}
                data-testid={`archive-topic-card-${topic.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-sm"
              >
                <div className="space-y-3">
                  {/* COMPACT METADATA LINE (ZERO PILL SPAM) */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 font-extrabold text-[#C81E1E] flex-wrap">
                      <span>
                        {topic.level} · {pMeta.badgeLabel}
                      </span>
                      {topic.isCustom && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-900">
                          Dozenten-Studio
                        </span>
                      )}
                    </div>
                    <span className="font-bold text-slate-500 tabular-nums shrink-0">
                      {versionCountLabel}
                    </span>
                  </div>

                  {/* BILINGUAL TITLE */}
                  <div className="space-y-1">
                    <h3 className="text-lg font-extrabold tracking-tight text-[#0F1B33] leading-snug">
                      {topic.titleDe}
                    </h3>
                    <p
                      dir="rtl"
                      className="text-base font-bold text-slate-600 text-right leading-snug"
                    >
                      {topic.titleAr}
                    </p>
                  </div>

                  {topic.subtitleDe && (
                    <p className="text-xs leading-relaxed text-slate-600">
                      {topic.subtitleDe}
                    </p>
                  )}
                </div>

                {/* VERSION PICKER & CTA */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 space-y-2.5">
                  {topic.versions.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {topic.versions.map((ver) => {
                        const isPicked = selectedVer === ver.versionNumber;
                        return (
                          <button
                            key={ver.versionNumber}
                            type="button"
                            aria-pressed={isPicked}
                            onClick={() =>
                              setSelectedCardVersions((prev) => ({
                                ...prev,
                                [topic.id]: ver.versionNumber,
                              }))
                            }
                            className={`rounded-md px-2.5 py-1 text-[11px] font-extrabold transition cursor-pointer ${
                              isPicked
                                ? 'bg-[#0F1B33] text-white'
                                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {ver.versionLabel}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      data-testid={`archive-open-topic-${topic.id}`}
                      onClick={() =>
                        setActivePractice({
                          topic,
                          versionNumber: selectedVer,
                        })
                      }
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F1B33] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#192B4D] transition cursor-pointer"
                    >
                      <span>Jetzt üben</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {isAdmin && topic.isCustom && (
                      <button
                        type="button"
                        aria-label={`Eigenes Thema ${topic.titleDe} löschen`}
                        onClick={() => handleDeleteCustom(topic.id)}
                        className="inline-flex items-center justify-center rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-rose-700 hover:bg-rose-100 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-4">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#0F1B33]">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-[#0F1B33]">
              Keine passenden Themen in „telc {selectedLevel} · {activePartMeta.labelDe}“
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {variantsOnly
                ? 'In diesem Prüfungsteil gibt es aktuell keine Themen mit mehreren Varianten – schalte auf „Alle Themen“ um oder prüfe andere Treffer unten.'
                : 'Prüfe deinen Suchbegriff oder wechsle das Niveau / den Prüfungsteil.'}
            </p>
          </div>

          {crossPartMatches.length > 0 && (
            <div className="pt-2 space-y-2.5 max-w-2xl mx-auto">
              <div className="text-xs font-extrabold text-[#C81E1E]">
                Treffer für „{searchQuery}“ in anderen Teilen / Niveaus:
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {crossPartMatches.map((match) => {
                  const meta = getArchivePartMeta(match.part);
                  return (
                    <button
                      key={match.id}
                      type="button"
                      onClick={() => {
                        setSelectedLevel(match.level);
                        setSelectedPart(match.part);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-extrabold text-[#0F1B33] hover:bg-slate-100 cursor-pointer"
                    >
                      <span className="text-[#C81E1E]">
                        {match.level} · {meta.shortLabelDe}
                      </span>
                      <span>
                        {match.titleDe} / {match.titleAr}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {(searchQuery || variantsOnly) && (
            <div>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setVariantsOnly(false);
                }}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#0F1B33] hover:bg-slate-50 cursor-pointer"
              >
                Filter zurücksetzen
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
