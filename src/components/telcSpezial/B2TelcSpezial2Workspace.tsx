import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  Search,
  Shuffle,
  Star,
} from 'lucide-react';
import { B2_TELC_SPEZIAL2_ALL_TOPICS } from '../../data/b2TelcSpezial2Data';
import type {
  B2TelcSpezialEvalResult,
  B2TelcSpezialProgressMap,
} from '../../types/b2TelcSpezial';
import type { B2TelcSpezial2Topic } from '../../types/b2TelcSpezial2';
import {
  B2_TELC_SPEZIAL2_SUBPARTS,
  getB2TelcSpezial2SubPartSet,
  getB2TelcSpezial2Summary,
  getTopicPassedSubPartsCount,
  isB2TelcSpezial2TopicUnlocked,
  loadB2TelcSpezial2Progress,
  pickRandomB2TelcSpezial2Topic,
  saveB2TelcSpezial2Progress,
} from '../../utils/b2TelcSpezial2Logic';
import { B2TelcSpezial2TopicRunner } from './B2TelcSpezial2TopicRunner';

export interface B2TelcSpezial2WorkspaceProps {
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBack: () => void;
  onRequestUnlock: (areaLabel: string) => void;
}

export function B2TelcSpezial2Workspace({
  hasFullAccess,
  isAdmin = false,
  onBack,
  onRequestUnlock,
}: B2TelcSpezial2WorkspaceProps) {
  const [activeTopic, setActiveTopic] = useState<B2TelcSpezial2Topic | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lastRandomTopicId, setLastRandomTopicId] = useState<string | null>(null);
  const [progressMap, setProgressMap] = useState<B2TelcSpezialProgressMap>(() =>
    loadB2TelcSpezial2Progress()
  );

  const summary = useMemo(
    () => getB2TelcSpezial2Summary(B2_TELC_SPEZIAL2_ALL_TOPICS),
    []
  );
  const firstTopicTitle = B2_TELC_SPEZIAL2_ALL_TOPICS[0]?.title ?? '01 Batata';
  const lastTopicTitle =
    B2_TELC_SPEZIAL2_ALL_TOPICS[B2_TELC_SPEZIAL2_ALL_TOPICS.length - 1]?.title ??
    firstTopicTitle;
  const batchRange =
    summary.importedBatches.length <= 1
      ? `${summary.importedBatches[0] ?? 1}`
      : `${summary.importedBatches[0]}–${summary.importedBatches[summary.importedBatches.length - 1]}`;
  const isComplete = summary.importedBatches.length >= 6;

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return B2_TELC_SPEZIAL2_ALL_TOPICS;
    return B2_TELC_SPEZIAL2_ALL_TOPICS.filter((topic) => {
      if (topic.title.toLowerCase().includes(q)) return true;
      if (topic.subtitleAr.includes(q)) return true;
      return B2_TELC_SPEZIAL2_SUBPARTS.some((m) => {
        const sub = getB2TelcSpezial2SubPartSet(topic, m.key);
        return sub ? sub.themeTag.toLowerCase().includes(q) : false;
      });
    });
  }, [searchQuery]);

  const totalPassedSubParts = useMemo(
    () =>
      B2_TELC_SPEZIAL2_ALL_TOPICS.reduce(
        (sum, topic) =>
          sum + getTopicPassedSubPartsCount(topic, progressMap).passed,
        0
      ),
    [progressMap]
  );

  const handleOpenTopic = (topic: B2TelcSpezial2Topic) => {
    const unlocked = isB2TelcSpezial2TopicUnlocked(
      topic.topicNumber,
      hasFullAccess,
      isAdmin
    );
    if (!unlocked) {
      onRequestUnlock(`B2 telc Spezial 2 · ${topic.title}`);
      return;
    }
    setActiveTopic(topic);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickRandomTopic = () => {
    const picked = pickRandomB2TelcSpezial2Topic(B2_TELC_SPEZIAL2_ALL_TOPICS, {
      excludeId: lastRandomTopicId,
    });
    if (!picked) return;
    setLastRandomTopicId(picked.id);
    handleOpenTopic(picked);
  };

  const handleEvaluated = (result: B2TelcSpezialEvalResult) => {
    const updated = saveB2TelcSpezial2Progress(result);
    setProgressMap(updated);
  };

  if (activeTopic) {
    return (
      <B2TelcSpezial2TopicRunner
        topic={activeTopic}
        hasFullAccess={hasFullAccess}
        isAdmin={isAdmin}
        progressMap={progressMap}
        onBack={() => {
          setActiveTopic(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onBackToHome={onBack}
        onEvaluated={handleEvaluated}
      />
    );
  }

  return (
    <section
      data-testid="b2-telc-spezial2-workspace"
      className="mx-auto max-w-5xl space-y-5"
    >
      {/* DARK-BLUE & GOLD GOGERMANY BRAND HEADER (IDENTICAL TO B2 TELC SPEZIAL 1) */}
      <header className="relative overflow-hidden rounded-2xl border-2 border-[#FBBF24]/75 bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#162647] p-5 sm:p-6 text-white shadow-[0_12px_32px_rgba(11,20,38,0.24)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-testid="b2-spezial2-back-btn"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            <span>Zurück zur Prüfungsauswahl</span>
          </button>

          <div
            data-testid="b2-spezial2-total-counter"
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold text-slate-300 tabular-nums"
          >
            <span className="text-white font-extrabold">
              {summary.totalTopics} Themen-Sets{isComplete ? ' · Komplett' : ''}
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span>{summary.totalSubParts} Prüfungsteile</span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span>
              {isComplete ? `Teil ${batchRange} komplett` : `Teil ${batchRange} von 6 importiert`}
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-[#FBBF24]">
              {totalPassedSubParts}/{summary.totalSubParts} bestanden
            </span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FBBF24]/45 bg-[#FBBF24]/15 text-[#FBBF24]">
                <Star className="h-5 w-5 fill-[#FBBF24]" aria-hidden="true" />
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white">
                {isComplete
                  ? `B2 telc Spezial 2 · ${summary.totalTopics} Themen-Sets · Komplett`
                  : `B2 telc Spezial 2 – Teil ${batchRange}`}
              </h1>
            </div>
            <p
              dir="rtl"
              className="text-sm sm:text-base font-bold text-[#FDE68A] text-left"
            >
              تحضير خاص 2 لامتحان <bdi dir="ltr">telc B2</bdi> · المواضيع الأصلية (
              <bdi dir="ltr">
                {firstTopicTitle} – {lastTopicTitle}
              </bdi>
              ) مع تحديد الدليل في النص والشرح بالعربية والألمانية
            </p>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Jedes Thema enthält oben die direkten Untertabs für Lesen Teil 1, Lesen Teil 2, Lesen Teil 3,
              Sprachbausteine 1 und Sprachbausteine 2 im bewährten Split-Screen mit Absatznummern [1], [2], [3],
              automatischer Belegstellen-Markierung und zweisprachiger DE/AR-Begründung.
            </p>
          </div>

          <button
            type="button"
            data-testid="b2-spezial2-random-topic-btn"
            onClick={handlePickRandomTopic}
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-4 py-3 text-left text-[#0B1426] shadow-sm transition-colors cursor-pointer self-start lg:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-xs sm:text-sm font-black whitespace-nowrap">
                🎲 Zufälliges Thema
              </span>
              <span className="text-[11px] font-bold text-[#0B1426]/80 whitespace-nowrap">
                Aus allen {summary.totalTopics} Themen · موضوع عشوائي
              </span>
            </span>
          </button>
        </div>

        {!hasFullAccess && !isAdmin && (
          <div
            data-testid="b2-spezial2-guest-gate-notice"
            className="rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-4 py-3 text-xs sm:text-sm text-[#FEF3C7] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          >
            <span>
              <strong>01 Batata</strong> ist mit allen 5 Prüfungsteilen kostenlos für Gäste testbar.{' '}
              <strong>Ab 02 Benzin</strong> wird der Vollzugang nach Anmeldung &amp; Bestätigung durch Prof. Khalid freigeschaltet.
            </span>
            <button
              type="button"
              onClick={() =>
                onRequestUnlock('B2 telc Spezial 2 – Vollzugang ab 02 Benzin')
              }
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#FBBF24] hover:bg-amber-300 px-3 py-1.5 text-xs font-black text-[#0B1426] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vollzugang anfragen</span>
            </button>
          </div>
        )}
      </header>

      {/* SEARCH BAR FOR QUICK TOPIC LOOKUP */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
        <div className="space-y-0.5">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
            Themen-Ordner · {summary.totalTopics} Themen-Sets{isComplete ? ' · Komplett' : ` · Teil ${batchRange}`} ({firstTopicTitle} – {lastTopicTitle})
          </h2>
          <p dir="rtl" className="text-xs sm:text-sm font-bold text-[#B45309] text-left">
            اختر موضوعًا لفتح أقسام القراءة (1–3) والقواعد والمفردات (1–2)
          </p>
        </div>

        <label className="relative flex items-center w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Thema suchen (z. B. Batata, Alpen, Kaffee)…"
            aria-label="Thema in B2 telc Spezial 2 suchen"
            className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm font-medium text-[#0B1426] placeholder:text-slate-400 focus:border-[#0B1426] focus:outline-none"
          />
        </label>
      </div>

      {/* TOPICS GRID WITH EXACT ORIGINAL TITLES */}
      <div
        data-testid="b2-spezial2-topics-grid"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {filteredTopics.map((topic) => {
          const unlocked = isB2TelcSpezial2TopicUnlocked(
            topic.topicNumber,
            hasFullAccess,
            isAdmin
          );
          const stats = getTopicPassedSubPartsCount(topic, progressMap);

          return (
            <article
              key={topic.id}
              data-testid={`b2-spezial2-topic-card-${topic.code}`}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition-all ${
                unlocked
                  ? 'border-slate-200/90 hover:border-[#0B1426]/45 hover:shadow-sm'
                  : 'border-amber-200/90 bg-slate-50/75'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-black text-[#0B1426] tabular-nums">
                    Thema {topic.code} · Teil {topic.partBatch}
                  </span>

                  {unlocked ? (
                    topic.topicNumber === 1 && !hasFullAccess && !isAdmin ? (
                      <span className="font-extrabold text-emerald-700">
                        Gratis testen
                      </span>
                    ) : stats.passed > 0 ? (
                      <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700 tabular-nums">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {stats.passed}/{stats.total}
                      </span>
                    ) : null
                  ) : (
                    <span className="inline-flex items-center gap-1 font-extrabold text-amber-700">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      Gesperrt
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-lg font-black text-[#0B1426] leading-snug">
                    {topic.title}
                  </h3>
                  <p
                    dir="rtl"
                    className="text-xs font-semibold text-slate-600 text-right leading-snug"
                  >
                    {topic.subtitleAr}
                  </p>
                </div>

                {/* SUB-PART AVAILABILITY LIST */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {B2_TELC_SPEZIAL2_SUBPARTS.map((meta) => {
                    const sub = getB2TelcSpezial2SubPartSet(topic, meta.key);
                    const passed = Boolean(sub && progressMap[sub.id]?.passed);
                    if (!sub) return null;
                    return (
                      <span
                        key={meta.key}
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold ${
                          passed
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {passed && (
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{meta.shortLabelDe}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-100">
                <button
                  type="button"
                  data-testid={`b2-spezial2-open-topic-${topic.code}`}
                  onClick={() => handleOpenTopic(topic)}
                  className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                    unlocked
                      ? 'bg-[#0B1426] text-white hover:bg-[#162647]'
                      : 'border border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
                  }`}
                >
                  {unlocked ? (
                    <>
                      <span>{topic.title} öffnen</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#FBBF24]"
                        aria-hidden="true"
                      />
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
            Kein Thema zu „{searchQuery}“ gefunden.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-xs font-extrabold text-[#C81E1E] hover:underline cursor-pointer"
          >
            Filter zurücksetzen
          </button>
        </div>
      )}
    </section>
  );
}
