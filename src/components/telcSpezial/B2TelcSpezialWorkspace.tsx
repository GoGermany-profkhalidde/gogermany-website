import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Headphones,
  Lock,
  PenLine,
  Puzzle,
  Search,
  Shuffle,
  Star,
} from 'lucide-react';
import {
  B2_SCHREIBEN_HAUPTTHEMEN_COUNT,
  B2_SCHREIBEN_TOPICS,
  B2_SCHREIBEN_TOTAL,
  B2_SCHREIBEN_ZUSATZTHEMEN_COUNT,
} from '../../data/b2SchreibenCatalog';
import {
  B2_TELC_SPEZIAL_ALL_SETS,
  getB2TelcSpezialSetsByPart,
} from '../../data/b2TelcSpezialTeil1';
import type {
  B2SchreibenGroup,
  B2SchreibenProgressMap,
  B2SchreibenTopic,
} from '../../types/b2Schreiben';
import type {
  B2TelcSpezialEvalResult,
  B2TelcSpezialHoerenSubpart,
  B2TelcSpezialPartId,
  B2TelcSpezialProgressMap,
  B2TelcSpezialSet,
} from '../../types/b2TelcSpezial';
import {
  B2_SCHREIBEN_SATZBAUSTEINE,
  B2_SCHREIBEN_TRANSFER_TIPP,
  filterB2SchreibenTopics,
  isB2SchreibenTopicUnlocked,
  loadB2SchreibenProgress,
  pickRandomB2SchreibenTopic,
  saveB2SchreibenProgress,
} from '../../utils/b2SchreibenLogic';
import {
  B2_TELC_SPEZIAL_PARTS,
  formatPointsGerman,
  getB2TelcSpezialCollectionSummary,
  getB2TelcSpezialCollectionTag,
  getB2TelcSpezialPartMeta,
  isB2TelcSpezialSetUnlocked,
  loadB2TelcSpezialProgress,
  pickRandomB2TelcSpezialSet,
  saveB2TelcSpezialProgress,
} from '../../utils/b2TelcSpezialLogic';
import {
  canUseRandomSetButton,
  isIndexLockedByFlags,
} from '../../utils/freemiumAccessLogic';
import { B2SchreibenWorkbench } from './B2SchreibenWorkbench';
import { B2TelcSpezialRunner } from './B2TelcSpezialRunner';

type B2SpezialWorkspaceTab = B2TelcSpezialPartId | 'schreiben';

export interface B2TelcSpezialWorkspaceProps {
  hasFullAccess: boolean;
  isAdmin?: boolean;
  initialPart?: B2SpezialWorkspaceTab;
  initialAutoOpenSchreiben?: boolean;
  onBack: () => void;
  onRequestUnlock: (areaLabel: string) => void;
}

const PART_ICONS: Record<B2TelcSpezialPartId, typeof BookOpen> = {
  'lesen-1': BookOpen,
  'lesen-2': BookOpen,
  'lesen-3': BookOpen,
  'sprachbausteine-1': Puzzle,
  'sprachbausteine-2': Puzzle,
  hoeren: Headphones,
};

export function B2TelcSpezialWorkspace({
  hasFullAccess,
  isAdmin = false,
  initialPart = 'lesen-1',
  initialAutoOpenSchreiben = false,
  onBack,
  onRequestUnlock,
}: B2TelcSpezialWorkspaceProps) {
  const [selectedPart, setSelectedPart] = useState<B2SpezialWorkspaceTab>(initialPart);
  const [hoerenSubpartFilter, setHoerenSubpartFilter] = useState<
    'all' | B2TelcSpezialHoerenSubpart
  >('all');
  const [activeSet, setActiveSet] = useState<B2TelcSpezialSet | null>(null);
  const [lastRandomSetId, setLastRandomSetId] = useState<string | null>(null);
  const [progressMap, setProgressMap] = useState<B2TelcSpezialProgressMap>(() =>
    loadB2TelcSpezialProgress()
  );

  // B2 Schreiben (63 Beschwerdethemen) state
  const [activeSchreibenTopic, setActiveSchreibenTopic] = useState<B2SchreibenTopic | null>(() =>
    initialPart === 'schreiben' && initialAutoOpenSchreiben
      ? (B2_SCHREIBEN_TOPICS[0] ?? null)
      : null
  );
  const [schreibenGroupFilter, setSchreibenGroupFilter] = useState<'all' | B2SchreibenGroup>('all');
  const [schreibenSearch, setSchreibenSearch] = useState('');
  const [showWerkstatt, setShowWerkstatt] = useState(false);
  const [schreibenProgress, setSchreibenProgress] = useState<B2SchreibenProgressMap>(() =>
    loadB2SchreibenProgress()
  );

  const isSchreibenTab = selectedPart === 'schreiben';
  const partMeta = getB2TelcSpezialPartMeta(isSchreibenTab ? 'lesen-1' : selectedPart);

  const collectionSummary = useMemo(
    () => getB2TelcSpezialCollectionSummary(B2_TELC_SPEZIAL_ALL_SETS),
    []
  );

  const visibleSets = useMemo(() => {
    if (isSchreibenTab) return [];
    const sets = getB2TelcSpezialSetsByPart(selectedPart);
    if (selectedPart === 'hoeren' && hoerenSubpartFilter !== 'all') {
      return sets.filter(
        (s) => s.part === 'hoeren' && s.subpart === hoerenSubpartFilter
      );
    }
    return sets;
  }, [selectedPart, isSchreibenTab, hoerenSubpartFilter]);

  const filteredSchreibenTopics = useMemo(
    () => filterB2SchreibenTopics(B2_SCHREIBEN_TOPICS, schreibenGroupFilter, schreibenSearch),
    [schreibenGroupFilter, schreibenSearch]
  );

  const completedCount = useMemo(
    () =>
      B2_TELC_SPEZIAL_ALL_SETS.filter((s) => progressMap[s.id]?.passed).length,
    [progressMap]
  );

  const handleOpenSet = (setItem: B2TelcSpezialSet) => {
    const targetPartMeta = getB2TelcSpezialPartMeta(setItem.part);
    const locked =
      isIndexLockedByFlags(
        'b2-spezial-training',
        setItem.setNumber - 1,
        hasFullAccess,
        isAdmin
      ) || !isB2TelcSpezialSetUnlocked(setItem.setNumber, hasFullAccess, isAdmin);
    if (locked) {
      onRequestUnlock(
        `⭐ B2 Spezial Training · ${targetPartMeta.labelDe} · Set ${setItem.setNumber}`
      );
      return;
    }
    setActiveSet(setItem);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSchreibenTopic = (topic: B2SchreibenTopic) => {
    const locked =
      isIndexLockedByFlags(
        'b2-masterclass-schreiben',
        topic.topicNumber - 1,
        hasFullAccess,
        isAdmin
      ) || !isB2SchreibenTopicUnlocked(topic.topicNumber, hasFullAccess, isAdmin);
    if (locked) {
      onRequestUnlock(
        `⭐ B2 Spezial Training · Schreiben · Thema ${String(topic.topicNumber).padStart(2, '0')} (${topic.title})`
      );
      return;
    }
    setActiveSchreibenTopic(topic);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeSchreibenDraft = (topicId: string, nextText: string) => {
    setSchreibenProgress((prev) => {
      const next: B2SchreibenProgressMap = {
        ...prev,
        drafts: { ...prev.drafts, [topicId]: nextText },
        lastTopicId: topicId,
      };
      saveB2SchreibenProgress(next);
      return next;
    });
  };

  const handleMarkSchreibenCompleted = (topicId: string) => {
    setSchreibenProgress((prev) => {
      if (prev.completedIds.includes(topicId)) return prev;
      const next: B2SchreibenProgressMap = {
        ...prev,
        completedIds: [...prev.completedIds, topicId],
        lastTopicId: topicId,
      };
      saveB2SchreibenProgress(next);
      return next;
    });
  };

  const handlePickRandomSchreiben = () => {
    if (!canUseRandomSetButton(hasFullAccess, isAdmin)) {
      onRequestUnlock('⭐ B2 Spezial Training · Schreiben · 🎲 Zufälliges Thema (ab Thema 02)');
      return;
    }
    const pool =
      filteredSchreibenTopics.length > 0
        ? filteredSchreibenTopics
        : B2_SCHREIBEN_TOPICS;
    const picked = pickRandomB2SchreibenTopic(pool, activeSchreibenTopic?.id);
    if (picked) {
      handleOpenSchreibenTopic(picked);
    }
  };

  const handlePickRandomSet = () => {
    if (!canUseRandomSetButton(hasFullAccess, isAdmin)) {
      onRequestUnlock('⭐ B2 Spezial Training · 🎲 Zufälliges Set (ab Set 02)');
      return;
    }
    const picked = pickRandomB2TelcSpezialSet(B2_TELC_SPEZIAL_ALL_SETS, {
      excludeId: lastRandomSetId,
      progressMap,
    });
    if (!picked) return;

    setLastRandomSetId(picked.id);
    setSelectedPart(picked.part);
    if (picked.part !== 'hoeren') {
      setHoerenSubpartFilter('all');
    }
    handleOpenSet(picked);
  };

  const handleEvaluated = (result: B2TelcSpezialEvalResult) => {
    const updated = saveB2TelcSpezialProgress(result);
    setProgressMap(updated);
  };

  if (activeSchreibenTopic) {
    const currentIdx = B2_SCHREIBEN_TOPICS.findIndex((t) => t.id === activeSchreibenTopic.id);
    return (
      <section className="mx-auto max-w-7xl">
        <B2SchreibenWorkbench
          topic={activeSchreibenTopic}
          totalTopics={B2_SCHREIBEN_TOTAL}
          draftText={schreibenProgress.drafts[activeSchreibenTopic.id] ?? ''}
          onChangeDraft={(nextText) =>
            handleChangeSchreibenDraft(activeSchreibenTopic.id, nextText)
          }
          onMarkCompleted={handleMarkSchreibenCompleted}
          onBack={() => {
            setActiveSchreibenTopic(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          hasPrev={currentIdx > 0}
          hasNext={currentIdx >= 0 && currentIdx + 1 < B2_SCHREIBEN_TOPICS.length}
          onNavigateTopic={(dir) => {
            const targetIdx = dir === 'prev' ? currentIdx - 1 : currentIdx + 1;
            const target = B2_SCHREIBEN_TOPICS[targetIdx];
            if (target) {
              handleOpenSchreibenTopic(target);
            }
          }}
        />
      </section>
    );
  }

  if (activeSet) {
    const samePartSets = getB2TelcSpezialSetsByPart(activeSet.part);
    const currentIdx = samePartSets.findIndex((s) => s.id === activeSet.id);
    const nextSet =
      currentIdx >= 0 && currentIdx + 1 < samePartSets.length
        ? samePartSets[currentIdx + 1]
        : null;

    return (
      <B2TelcSpezialRunner
        examSet={activeSet}
        hasFullAccess={hasFullAccess}
        isAdmin={isAdmin}
        nextSet={nextSet}
        onBack={() => {
          setActiveSet(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onBackToHome={onBack}
        onOpenNextSet={(target) => handleOpenSet(target)}
        onEvaluated={handleEvaluated}
      />
    );
  }

  return (
    <section
      data-testid="b2-telc-spezial-workspace"
      className="mx-auto max-w-5xl space-y-5"
    >
      {/* DARK GOGERMANY BRAND HEADER WITH GOLD BORDER */}
      <header className="relative overflow-hidden rounded-2xl border-2 border-[#FBBF24]/75 bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#162647] p-5 sm:p-6 text-white shadow-[0_12px_32px_rgba(11,20,38,0.24)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-testid="b2-spezial-back-btn"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            <span>Zurück zur Prüfungsauswahl</span>
          </button>

          <div
            data-testid="b2-spezial-total-counter"
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold text-slate-300 tabular-nums"
          >
            <span className="text-white font-extrabold">
              {collectionSummary.total} Sets · Teil 1–4 (Komplett)
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span>
              T1: {collectionSummary.teil1} · T2: {collectionSummary.teil2} · T3:{' '}
              {collectionSummary.teil3} · T4: {collectionSummary.teil4}
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-[#FBBF24]">
              {completedCount}/{collectionSummary.total} bestanden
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
                B2 Spezial Training – Teil 1–4
              </h1>
            </div>
            <p
              dir="rtl"
              className="text-sm sm:text-base font-bold text-[#FDE68A] text-left"
            >
              تحضير خاص لامتحان telc B2 · الأجزاء 1–4 كاملة ({collectionSummary.total} مجموعة) — قراءة، قواعد ومفردات، واستماع بالتنسيق الرسمي
            </p>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Trainiere alle offiziellen telc-B2-Prüfungsteile aus der kompletten 4-teiligen Sammlung
              im übersichtlichen Split-Screen mit nummerierten Absätzen [1], [2], [3], Wort-Markieren,
              Countdown-Timer, grüner Sofort-Auswertung und deutschem Hörverstehen-Audio.
            </p>
          </div>

          <button
            type="button"
            data-testid="b2-spezial-random-set-btn"
            onClick={handlePickRandomSet}
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-4 py-3 text-left text-[#0B1426] shadow-sm transition-colors cursor-pointer self-start lg:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-xs sm:text-sm font-black whitespace-nowrap">
                🎲 Zufälliges Set / Gemischte Aufgabe
              </span>
              <span className="text-[11px] font-bold text-[#0B1426]/80 whitespace-nowrap">
                Alle {collectionSummary.total} Sets (Teil 1–4) · تمرين عشوائي مختلط
              </span>
            </span>
          </button>
        </div>

        {!hasFullAccess && !isAdmin && (
          <div
            data-testid="b2-spezial-guest-gate-notice"
            className="rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-4 py-3 text-xs sm:text-sm text-[#FEF3C7] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          >
            <span>
              <strong>Set 1</strong> ist in jedem Prüfungsteil kostenlos für Gäste testbar.{' '}
              <strong>Ab Set 2</strong> wird der Vollzugang für alle {collectionSummary.total} Sets
              (Teil 1–4) nach Anmeldung &amp; Bestätigung durch Prof. Khalid freigeschaltet.
            </span>
            <button
              type="button"
              onClick={() => onRequestUnlock('B2 telc Spezial – Teil 1–4 (Vollzugang ab Set 2)')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#FBBF24] hover:bg-amber-300 px-3 py-1.5 text-xs font-black text-[#0B1426] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vollzugang anfragen</span>
            </button>
          </div>
        )}
      </header>

      {/* 6 OFFICIAL TELC B2 PART TABS + SCHREIBEN (63 BESCHWERDETHEMEN) */}
      <nav
        aria-label="B2 telc Spezial Prüfungsteile"
        className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-2xs space-y-2"
      >
        <div
          role="tablist"
          aria-label="Prüfungsteil auswählen"
          className="grid grid-cols-2 md:grid-cols-3 gap-2"
        >
          {B2_TELC_SPEZIAL_PARTS.map((part) => {
            const Icon = PART_ICONS[part.id];
            const active = selectedPart === part.id;
            const partCount = getB2TelcSpezialSetsByPart(part.id).length;
            return (
              <button
                key={part.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`b2-spezial-part-tab-${part.id}`}
                onClick={() => {
                  setSelectedPart(part.id);
                  if (part.id !== 'hoeren') setHoerenSubpartFilter('all');
                }}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                  active
                    ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-xs'
                    : 'border-slate-200 bg-[#F8FAFC] text-[#0B1426] hover:border-slate-300 hover:bg-slate-100/80'
                }`}
              >
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    active
                      ? 'bg-[#FBBF24] text-[#0B1426]'
                      : 'bg-white border border-slate-200 text-[#C81E1E]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs sm:text-sm font-extrabold truncate">
                      {part.labelDe}
                    </span>
                    <span
                      className={`text-[11px] font-black tabular-nums shrink-0 ${
                        active ? 'text-[#FBBF24]' : 'text-slate-500'
                      }`}
                    >
                      {partCount}
                    </span>
                  </div>
                  <p
                    className={`text-[11px] truncate ${
                      active ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {part.subtitleDe}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dedicated Prominent Tab: ✍️ Schreiben · Schriftlicher Ausdruck (63) */}
        <button
          type="button"
          role="tab"
          aria-selected={isSchreibenTab}
          data-testid="b2-spezial-part-tab-schreiben"
          onClick={() => {
            setSelectedPart('schreiben');
            if (B2_SCHREIBEN_TOPICS[0]) {
              setActiveSchreibenTopic(B2_SCHREIBEN_TOPICS[0]);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className={`w-full flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
            isSchreibenTab
              ? 'border-emerald-700 bg-emerald-700 text-white shadow-sm'
              : 'border-emerald-200 bg-emerald-50/70 text-[#0B1426] hover:border-emerald-400 hover:bg-emerald-50'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                isSchreibenTab
                  ? 'bg-white text-emerald-700'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              <PenLine className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-black">
                  ✍️ Schreiben · Schriftlicher Ausdruck ({B2_SCHREIBEN_TOTAL})
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                    isSchreibenTab
                      ? 'bg-white/20 text-white'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  Split-Screen · KI-Korrektur · PDF 01–63
                </span>
              </div>
              <p
                dir="rtl"
                lang="ar"
                className={`text-xs font-bold mt-0.5 text-left ${
                  isSchreibenTab ? 'text-emerald-100' : 'text-emerald-800'
                }`}
              >
                التعبير الكتابي telc B2 · جميع موضوعات الشكاوى الـ 63 مع شريط الحروف الألمانية، المؤقت، الترجمة العربية، التصحيح الفوري AI والحلول الجاهزة
              </p>
            </div>
          </div>

          <span
            className={`text-xs font-black tabular-nums px-3 py-1 rounded-lg ${
              isSchreibenTab
                ? 'bg-white text-emerald-800'
                : 'bg-white border border-emerald-200 text-emerald-800'
            }`}
          >
            {B2_SCHREIBEN_TOTAL} Themen
          </span>
        </button>
      </nav>

      {isSchreibenTab ? (
        <div data-testid="b2-schreiben-browser" className="space-y-4">
          {/* Header, Filters, Search & Random Picker */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4 shadow-2xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
                    Schreiben (Schriftlicher Ausdruck) · Beschwerdebriefe
                  </h2>
                  <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full tabular-nums">
                    {schreibenProgress.completedIds.length} / {B2_SCHREIBEN_TOTAL} bearbeitet
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Thema 01 (Abenteuer „TIKKI TAKKA“) ist kostenlos für Gäste testbar. Ab Thema 02
                  greift die Vollzugangs-Freischaltung.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="b2-schreiben-werkstatt-btn"
                  onClick={() => setShowWerkstatt((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                  <span>Schreibwerkstatt (14 Satzbausteine)</span>
                  {showWerkstatt ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  data-testid="b2-schreiben-random-btn"
                  onClick={handlePickRandomSchreiben}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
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
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#0B1426]">
                      Schreibwerkstatt · Satzbausteine (PDF Seiten 4–6)
                    </h3>
                    <p className="text-xs text-slate-600">
                      {B2_SCHREIBEN_TRANSFER_TIPP.titleDe} —{' '}
                      <span className="italic">{B2_SCHREIBEN_TRANSFER_TIPP.exampleDe}</span>
                    </p>
                  </div>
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
                    onClick={() => setSchreibenGroupFilter(opt.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                      schreibenGroupFilter === opt.id
                        ? 'bg-[#0B1426] text-[#FBBF24] border-[#0B1426]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  data-testid="b2-schreiben-search-input"
                  value={schreibenSearch}
                  onChange={(e) => setSchreibenSearch(e.target.value)}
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
            {filteredSchreibenTopics.map((topic) => {
              const unlocked = isB2SchreibenTopicUnlocked(
                topic.topicNumber,
                hasFullAccess,
                isAdmin
              );
              const isDone = schreibenProgress.completedIds.includes(topic.id);
              const hasDraft = Boolean((schreibenProgress.drafts[topic.id] ?? '').trim());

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
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Korrigiert
                          </span>
                        ) : hasDraft ? (
                          <span className="font-bold text-blue-600">Entwurf</span>
                        ) : null
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md border border-amber-300/80 bg-amber-50 px-2 py-0.5 text-[11px] font-extrabold text-amber-800">
                          <Lock className="h-3 w-3" />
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
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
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
                      onClick={() => handleOpenSchreibenTopic(topic)}
                      className={`w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                        unlocked
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'border border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
                      }`}
                    >
                      {unlocked ? (
                        <>
                          <PenLine className="h-4 w-4" />
                          <span>Thema {String(topic.topicNumber).padStart(2, '0')} schreiben</span>
                        </>
                      ) : (
                        <>
                          <Lock className="h-4 w-4 text-amber-700" />
                          <span>Freigabe nach Bestätigung</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          {/* ACTIVE PART CONTEXT & HÖREN SUBPART FILTER */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
                  {partMeta.labelDe} · {partMeta.subtitleDe}
                </h2>
                <span className="text-xs font-bold text-slate-500 tabular-nums">
                  ({visibleSets.length} Sets · max. {partMeta.maxPointsPerSet} Pkt.)
                </span>
              </div>
              <p dir="rtl" className="text-xs sm:text-sm font-bold text-[#B45309] text-left">
                {partMeta.labelAr}
              </p>
            </div>

            {selectedPart === 'hoeren' && (
              <div
                role="group"
                aria-label="Hören Teil filtern"
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 self-start sm:self-auto"
              >
                {(
                  [
                    { id: 'all', label: 'Alle (1–3)' },
                    { id: 1, label: 'Teil 1' },
                    { id: 2, label: 'Teil 2' },
                    { id: 3, label: 'Teil 3' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={String(opt.id)}
                    type="button"
                    data-testid={`b2-spezial-hoeren-filter-${opt.id}`}
                    aria-pressed={hoerenSubpartFilter === opt.id}
                    onClick={() => setHoerenSubpartFilter(opt.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                      hoerenSubpartFilter === opt.id
                        ? 'bg-[#0B1426] text-[#FBBF24]'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* SET CARDS GRID (SET 1 FREE, SET 2+ LOCKED FOR GUESTS) */}
          <div
            data-testid="b2-spezial-sets-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {visibleSets.map((setItem) => {
              const unlocked = isB2TelcSpezialSetUnlocked(
                setItem.setNumber,
                hasFullAccess,
                isAdmin
              );
              const progress = progressMap[setItem.id];

              return (
                <article
                  key={setItem.id}
                  data-testid={`b2-spezial-set-card-${setItem.part}-set-${setItem.setNumber}`}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition-all ${
                    unlocked
                      ? 'border-slate-200/90 hover:border-[#0B1426]/40 hover:shadow-sm'
                      : 'border-amber-200/90 bg-slate-50/70'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-black text-[#0B1426] tabular-nums truncate">
                        Set {setItem.setNumber} ·{' '}
                        {getB2TelcSpezialCollectionTag(setItem.collectionLabel)} ·{' '}
                        {setItem.themeTag}
                      </span>
                      {unlocked ? (
                        setItem.setNumber === 1 && !hasFullAccess && !isAdmin ? (
                          <span className="font-extrabold text-emerald-700">
                            Gratis testen
                          </span>
                        ) : progress?.passed ? (
                          <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700 tabular-nums">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {progress.bestPercentage} %
                          </span>
                        ) : null
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md border border-amber-300/80 bg-amber-50 px-2 py-0.5 text-[11px] font-extrabold text-amber-800">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          Vollzugang
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-extrabold text-[#0B1426] leading-snug">
                        {setItem.titleDe}
                      </h3>
                      <p
                        dir="rtl"
                        className="text-xs sm:text-sm font-semibold text-slate-600 text-right leading-snug"
                      >
                        {setItem.titleAr}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-semibold text-slate-500 tabular-nums pt-1">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {setItem.durationMinutes} Min.
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Max. {formatPointsGerman(setItem.maxPoints)} Pkt.</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100">
                    <button
                      type="button"
                      data-testid={`b2-spezial-open-${setItem.part}-set-${setItem.setNumber}`}
                      onClick={() => handleOpenSet(setItem)}
                      className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                        unlocked
                          ? 'bg-[#0B1426] text-white hover:bg-[#162647]'
                          : 'border border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
                      }`}
                    >
                      {unlocked ? (
                        <>
                          <span>Set {setItem.setNumber} starten</span>
                          <ArrowRight className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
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
        </>
      )}
    </section>
  );
}
