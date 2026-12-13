import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Headphones,
  Lock,
  Megaphone,
  Mic,
  PenLine,
  Search,
  Shuffle,
  Star,
  Volume2,
} from 'lucide-react';
import {
  B2_SCHREIBEN_TOPICS,
  B2_SCHREIBEN_TOTAL,
} from '../../data/b2SchreibenCatalog';
import { B2_TELC_SPEZIAL2_ALL_TOPICS } from '../../data/b2TelcSpezial2Data';
import {
  B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS,
  B2_TELC_SPEZIAL2_HOEREN_COMPLETE_ALL_TOPICS,
  B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS,
  B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS,
} from '../../data/b2TelcSpezial2HoerenData';
import { TELC_B2_MUENDLICH_T23_ALL_TOPICS } from '../../data/telcB2MuendlichT23Data';
import type {
  B2SchreibenProgressMap,
  B2SchreibenTopic,
} from '../../types/b2Schreiben';
import type {
  B2TelcSpezialEvalResult,
  B2TelcSpezialProgressMap,
} from '../../types/b2TelcSpezial';
import type { B2TelcSpezial2Topic } from '../../types/b2TelcSpezial2';
import type {
  B2TelcSpezial2HoerenEvalResult,
  B2TelcSpezial2HoerenProgressMap,
  B2TelcSpezial2HoerenTopic,
} from '../../types/b2TelcSpezial2Hoeren';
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
import {
  getB2TelcSpezial2HoerenPassedCount,
  isB2TelcSpezial2HoerenUnlocked,
  loadB2TelcSpezial2HoerenProgress,
  pickRandomB2TelcSpezial2HoerenTopic,
  saveB2TelcSpezial2HoerenProgress,
  SPEZIAL2_HOEREN_ORIGINAL_MP3_LIMIT,
} from '../../utils/b2TelcSpezial2HoerenLogic';
import {
  isB2SchreibenTopicUnlocked,
  loadB2SchreibenProgress,
  pickRandomB2SchreibenTopic,
  saveB2SchreibenProgress,
} from '../../utils/b2SchreibenLogic';
import {
  pickRandomSpezial2MasterCategory,
  pickRandomTelcB2MuendlichT23Topic,
} from '../../utils/telcB2MuendlichT23Logic';
import {
  canUseRandomSetButton,
  isIndexLockedByFlags,
} from '../../utils/freemiumAccessLogic';
import { TelcB2MuendlichT23Section } from '../telcB2Official/TelcB2MuendlichT23Section';
import { B2SchreibenCatalogPanel } from './B2SchreibenCatalogPanel';
import { B2SchreibenWorkbench } from './B2SchreibenWorkbench';
import { B2TelcSpezial2HoerenRunner } from './B2TelcSpezial2HoerenRunner';
import { B2TelcSpezial2TopicRunner } from './B2TelcSpezial2TopicRunner';

export interface B2TelcSpezial2WorkspaceProps {
  hasFullAccess: boolean;
  isAdmin?: boolean;
  initialSection?: 'lesen-sb' | 'hoeren' | 'hoeren2' | 'hoeren3' | 'muendlich' | 'schreiben';
  onBack: () => void;
  onRequestUnlock: (areaLabel: string) => void;
}

type Spezial2Section =
  | 'lesen-sb'
  | 'hoeren'
  | 'hoeren2'
  | 'hoeren3'
  | 'muendlich'
  | 'schreiben';
type HoerenAudioFilter = 'all' | 'mp3' | 'tts';

export function B2TelcSpezial2Workspace({
  hasFullAccess,
  isAdmin = false,
  initialSection = 'lesen-sb',
  onBack,
  onRequestUnlock,
}: B2TelcSpezial2WorkspaceProps) {
  const [activeSection, setActiveSection] =
    useState<Spezial2Section>(initialSection);

  // Lesen & Sprachbausteine (71 Themen-Sets · unverändert)
  const [activeTopic, setActiveTopic] = useState<B2TelcSpezial2Topic | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lastRandomTopicId, setLastRandomTopicId] = useState<string | null>(null);
  const [progressMap, setProgressMap] = useState<B2TelcSpezialProgressMap>(() =>
    loadB2TelcSpezial2Progress()
  );

  // Hören Teil 1 (62 Themen), Teil 2 (73 Interviews) & Teil 3 (56 Durchsagen) = 191 Hör-Übungen
  const [activeHoerenTopic, setActiveHoerenTopic] =
    useState<B2TelcSpezial2HoerenTopic | null>(null);
  const [hoerenSearchQuery, setHoerenSearchQuery] = useState<string>('');
  const [hoerenAudioFilter, setHoerenAudioFilter] =
    useState<HoerenAudioFilter>('all');
  const [hoeren2SearchQuery, setHoeren2SearchQuery] = useState<string>('');
  const [hoeren3SearchQuery, setHoeren3SearchQuery] = useState<string>('');
  const [lastRandomHoerenId, setLastRandomHoerenId] = useState<string | null>(null);
  const [hoerenProgressMap, setHoerenProgressMap] =
    useState<B2TelcSpezial2HoerenProgressMap>(() =>
      loadB2TelcSpezial2HoerenProgress()
    );

  // Mündlich Teil 2 & Teil 3 (54 Themen · Diskussion & Problemlösung)
  const [muendlichExternalSelection, setMuendlichExternalSelection] = useState<{
    id: string;
    nonce: number;
  } | null>(null);
  const [lastRandomMuendlichId, setLastRandomMuendlichId] = useState<string | null>(
    null
  );

  // Schreiben · Schriftlicher Ausdruck (63 Beschwerdethemen im Split-Screen)
  const [activeSchreibenTopic, setActiveSchreibenTopic] =
    useState<B2SchreibenTopic | null>(() =>
      initialSection === 'schreiben' ? (B2_SCHREIBEN_TOPICS[0] ?? null) : null
    );
  const [schreibenProgress, setSchreibenProgress] =
    useState<B2SchreibenProgressMap>(() => loadB2SchreibenProgress());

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

  const totalHoerenTopics = B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS.length;
  const firstHoerenTitle =
    B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS[0]?.title ?? '01 Die Deutsche Lufthansa';
  const lastHoerenTitle =
    B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS[totalHoerenTopics - 1]?.title ??
    '62 Belegschaftsengpass';
  const hoerenMp3Count = useMemo(
    () =>
      B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS.filter((t) => Boolean(t.originalMp3Path))
        .length,
    []
  );
  const hoerenTtsCount = totalHoerenTopics - hoerenMp3Count;
  const hoerenPassedCount = useMemo(
    () =>
      getB2TelcSpezial2HoerenPassedCount(
        B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS,
        hoerenProgressMap
      ),
    [hoerenProgressMap]
  );

  const totalHoeren2Topics = B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS.length;
  const firstHoeren2Title =
    B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS[0]?.title ?? '01 Matthias';
  const lastHoeren2Title =
    B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS[totalHoeren2Topics - 1]?.title ??
    '73 Tarek';
  const hoeren2PassedCount = useMemo(
    () =>
      getB2TelcSpezial2HoerenPassedCount(
        B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS,
        hoerenProgressMap
      ),
    [hoerenProgressMap]
  );

  const totalHoeren3Topics = B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS.length;
  const firstHoeren3Title =
    B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS[0]?.title ?? '01 Telefon';
  const lastHoeren3Title =
    B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS[totalHoeren3Topics - 1]?.title ??
    '56 In Raum C23';
  const hoeren3PassedCount = useMemo(
    () =>
      getB2TelcSpezial2HoerenPassedCount(
        B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS,
        hoerenProgressMap
      ),
    [hoerenProgressMap]
  );

  const totalAllHoerenTopics = B2_TELC_SPEZIAL2_HOEREN_COMPLETE_ALL_TOPICS.length;
  const totalMuendlichTopics = TELC_B2_MUENDLICH_T23_ALL_TOPICS.length;
  const totalSchreibenTopics = B2_SCHREIBEN_TOTAL;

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

  const filteredHoerenTopics = useMemo(() => {
    const q = hoerenSearchQuery.trim().toLowerCase();
    return B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS.filter((topic) => {
      if (hoerenAudioFilter === 'mp3' && !topic.originalMp3Path) return false;
      if (hoerenAudioFilter === 'tts' && topic.originalMp3Path) return false;
      if (!q) return true;
      if (topic.title.toLowerCase().includes(q)) return true;
      if (topic.subtitleAr.includes(q)) return true;
      return topic.items.some((item) =>
        item.statement.toLowerCase().includes(q)
      );
    });
  }, [hoerenAudioFilter, hoerenSearchQuery]);

  const filteredHoeren2Topics = useMemo(() => {
    const q = hoeren2SearchQuery.trim().toLowerCase();
    if (!q) return B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS;
    return B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS.filter((topic) => {
      if (topic.title.toLowerCase().includes(q)) return true;
      if (topic.subtitleAr.includes(q)) return true;
      if (topic.guestName?.toLowerCase().includes(q)) return true;
      return topic.items.some((item) =>
        item.statement.toLowerCase().includes(q)
      );
    });
  }, [hoeren2SearchQuery]);

  const filteredHoeren3Topics = useMemo(() => {
    const q = hoeren3SearchQuery.trim().toLowerCase();
    if (!q) return B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS;
    return B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS.filter((topic) => {
      if (topic.title.toLowerCase().includes(q)) return true;
      if (topic.subtitleAr.includes(q)) return true;
      return topic.items.some((item) =>
        item.statement.toLowerCase().includes(q)
      );
    });
  }, [hoeren3SearchQuery]);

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
    const locked =
      isIndexLockedByFlags(
        'b2-masterclass-lesen-sb',
        topic.topicNumber - 1,
        hasFullAccess,
        isAdmin
      ) || !isB2TelcSpezial2TopicUnlocked(topic.topicNumber, hasFullAccess, isAdmin);
    if (locked) {
      onRequestUnlock(`⭐ B2 telc MASTERCLASS · ${topic.title}`);
      return;
    }
    setActiveTopic(topic);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickRandomTopic = () => {
    if (!canUseRandomSetButton(hasFullAccess, isAdmin)) {
      onRequestUnlock('⭐ B2 telc MASTERCLASS · 🎲 Zufälliges Set (ab Thema 02)');
      return;
    }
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

  const handleOpenHoerenTopic = (topic: B2TelcSpezial2HoerenTopic) => {
    const locked =
      isIndexLockedByFlags(
        'b2-masterclass-hoeren',
        topic.topicNumber - 1,
        hasFullAccess,
        isAdmin
      ) || !isB2TelcSpezial2HoerenUnlocked(topic.topicNumber, hasFullAccess, isAdmin);
    if (locked) {
      onRequestUnlock(
        `⭐ B2 telc MASTERCLASS · Hören Teil ${topic.part} · ${topic.title}`
      );
      return;
    }
    setActiveHoerenTopic(topic);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickRandomAllHoerenTopic = () => {
    if (!canUseRandomSetButton(hasFullAccess, isAdmin)) {
      onRequestUnlock('⭐ B2 telc MASTERCLASS · Hören · 🎲 Zufälliges Set (ab Thema 02)');
      return;
    }
    const picked = pickRandomB2TelcSpezial2HoerenTopic(
      B2_TELC_SPEZIAL2_HOEREN_COMPLETE_ALL_TOPICS,
      { excludeId: lastRandomHoerenId }
    );
    if (!picked) return;
    setLastRandomHoerenId(picked.id);
    setActiveSection(
      picked.part === 2 ? 'hoeren2' : picked.part === 3 ? 'hoeren3' : 'hoeren'
    );
    handleOpenHoerenTopic(picked);
  };

  const handlePickRandomMuendlichTopic = () => {
    if (!canUseRandomSetButton(hasFullAccess, isAdmin)) {
      onRequestUnlock('⭐ B2 telc MASTERCLASS · Mündlich · 🎲 Zufälliges Thema (ab Thema 02)');
      return;
    }
    const picked = pickRandomTelcB2MuendlichT23Topic(
      TELC_B2_MUENDLICH_T23_ALL_TOPICS,
      hasFullAccess,
      isAdmin,
      lastRandomMuendlichId
    );
    if (!picked) return;
    setLastRandomMuendlichId(picked.id);
    setActiveSection('muendlich');
    setMuendlichExternalSelection({ id: picked.id, nonce: Date.now() });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickRandomCompleteSet = () => {
    if (!canUseRandomSetButton(hasFullAccess, isAdmin)) {
      onRequestUnlock('⭐ B2 telc MASTERCLASS · 🎲 Zufälliges Set (ab Thema 02)');
      return;
    }
    const category = pickRandomSpezial2MasterCategory(
      B2_TELC_SPEZIAL2_ALL_TOPICS.length,
      B2_TELC_SPEZIAL2_HOEREN_COMPLETE_ALL_TOPICS.length,
      TELC_B2_MUENDLICH_T23_ALL_TOPICS.length
    );
    if (category === 'lesen-sb') {
      handlePickRandomTopic();
    } else if (category === 'hoeren') {
      handlePickRandomAllHoerenTopic();
    } else if (category === 'muendlich') {
      handlePickRandomMuendlichTopic();
    }
  };

  const handleHoerenEvaluated = (result: B2TelcSpezial2HoerenEvalResult) => {
    const updated = saveB2TelcSpezial2HoerenProgress(result);
    setHoerenProgressMap(updated);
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
        `⭐ B2 telc MASTERCLASS · Schreiben · Thema ${String(topic.topicNumber).padStart(2, '0')} (${topic.title})`
      );
      return;
    }
    setActiveSection('schreiben');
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

  const handlePickRandomSchreibenTopic = () => {
    if (!canUseRandomSetButton(hasFullAccess, isAdmin)) {
      onRequestUnlock('⭐ B2 telc MASTERCLASS · Schreiben · 🎲 Zufälliges Thema (ab Thema 02)');
      return;
    }
    const picked = pickRandomB2SchreibenTopic(
      B2_SCHREIBEN_TOPICS,
      activeSchreibenTopic?.id ?? schreibenProgress.lastTopicId ?? undefined
    );
    if (picked) {
      handleOpenSchreibenTopic(picked);
    }
  };

  if (activeSchreibenTopic) {
    const currentIdx = B2_SCHREIBEN_TOPICS.findIndex(
      (t) => t.id === activeSchreibenTopic.id
    );
    return (
      <section className="mx-auto max-w-7xl">
        <B2SchreibenWorkbench
          topic={activeSchreibenTopic}
          totalTopics={totalSchreibenTopics}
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

  if (activeHoerenTopic) {
    const partList =
      activeHoerenTopic.part === 2
        ? B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS
        : activeHoerenTopic.part === 3
          ? B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS
          : B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS;
    const currentIdx = partList.findIndex((t) => t.id === activeHoerenTopic.id);
    const nextHoeren =
      currentIdx >= 0 && currentIdx + 1 < partList.length
        ? partList[currentIdx + 1]
        : null;

    return (
      <B2TelcSpezial2HoerenRunner
        topic={activeHoerenTopic}
        totalTopicsInPart={partList.length}
        hasFullAccess={hasFullAccess}
        isAdmin={isAdmin}
        nextTopic={nextHoeren}
        onBack={() => {
          setActiveHoerenTopic(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onBackToHome={onBack}
        onOpenNextTopic={(target) => handleOpenHoerenTopic(target)}
        onEvaluated={handleHoerenEvaluated}
      />
    );
  }

  return (
    <section
      data-testid="b2-telc-spezial2-workspace"
      className="mx-auto max-w-6xl space-y-5"
    >
      {/* DARK-BLUE & GOLD GOGERMANY BRAND HEADER */}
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
              {summary.totalTopics} Lese-/SB + {totalAllHoerenTopics} Hören + {totalMuendlichTopics} Mündlich + {totalSchreibenTopics} Schreiben
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span>
              Hören: T1 ({totalHoerenTopics}) · T2 ({totalHoeren2Topics}) · T3 ({totalHoeren3Topics}) · Mündlich ({totalMuendlichTopics}) · Schreiben ({totalSchreibenTopics})
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-[#FBBF24]">
              {activeSection === 'lesen-sb'
                ? `${totalPassedSubParts}/${summary.totalSubParts} Lese-/SB-Teile bestanden`
                : activeSection === 'hoeren'
                  ? `${hoerenPassedCount}/${totalHoerenTopics} Teil 1 bestanden`
                  : activeSection === 'hoeren2'
                    ? `${hoeren2PassedCount}/${totalHoeren2Topics} Teil 2 bestanden`
                    : activeSection === 'hoeren3'
                      ? `${hoeren3PassedCount}/${totalHoeren3Topics} Teil 3 bestanden`
                      : activeSection === 'schreiben'
                        ? `${schreibenProgress.completedIds.length}/${totalSchreibenTopics} Schreiben bearbeitet`
                        : `${totalMuendlichTopics} Themen-Sets · Thema 01 kostenlos`}
            </span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/45 bg-[#FBBF24]/15 text-[#FBBF24]">
                {activeSection === 'hoeren' ? (
                  <Headphones className="h-5 w-5" aria-hidden="true" />
                ) : activeSection === 'hoeren2' ? (
                  <Mic className="h-5 w-5" aria-hidden="true" />
                ) : activeSection === 'hoeren3' ? (
                  <Megaphone className="h-5 w-5" aria-hidden="true" />
                ) : activeSection === 'muendlich' ? (
                  <span className="text-lg leading-none" aria-hidden="true">
                    🗣️
                  </span>
                ) : activeSection === 'schreiben' ? (
                  <PenLine className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Star className="h-5 w-5 fill-[#FBBF24]" aria-hidden="true" />
                )}
              </span>
              <h1 className="font-display text-xl sm:text-2xl lg:text-[26px] font-black tracking-tight text-white leading-tight">
                {activeSection === 'hoeren'
                  ? `B2 telc MASTERCLASS · Hören Teil 1 (${totalHoerenTopics} Themen)`
                  : activeSection === 'hoeren2'
                    ? `B2 telc MASTERCLASS · Hören Teil 2 (${totalHoeren2Topics} Interviews)`
                    : activeSection === 'hoeren3'
                      ? `B2 telc MASTERCLASS · Hören Teil 3 (${totalHoeren3Topics} Durchsagen)`
                      : activeSection === 'muendlich'
                        ? `B2 telc MASTERCLASS · Mündlich T2 & T3 (${totalMuendlichTopics} Themen)`
                        : activeSection === 'schreiben'
                          ? `B2 telc MASTERCLASS · Schreiben (${totalSchreibenTopics} Beschwerdethemen)`
                          : isComplete
                            ? `⭐ B2 telc MASTERCLASS · Lesen/SB (${summary.totalTopics}) · Hören (${totalAllHoerenTopics}) · Mündlich (${totalMuendlichTopics}) · Schreiben (${totalSchreibenTopics})`
                            : `B2 telc MASTERCLASS – Teil ${batchRange}`}
              </h1>
            </div>
            {activeSection === 'hoeren' ? (
              <>
                <p
                  dir="rtl"
                  className="text-sm sm:text-base font-bold text-[#FDE68A] text-left"
                >
                  قسم الاستماع (الجزء الأول) لامتحان <bdi dir="ltr">telc B2</bdi> · جميع المواضيع الأصلية (
                  <bdi dir="ltr">
                    {firstHoerenTitle} – {lastHoerenTitle}
                  </bdi>
                  ) مع الصوت الأصلي والنطق الألماني والشرح المزدوج
                </p>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                  Alle 62 Original-Hörthemen (Aussagen 41–45): Themen 01–{SPEZIAL2_HOEREN_ORIGINAL_MP3_LIMIT} mit
                  verknüpftem Original-MP3-Audio (01.mp3–29.mp3), Themen 30–62 mit deutscher Sprachausgabe (de-DE, 0.85x/1.0x).
                  Das markierte Hörtext-Transkript [41]–[45] sowie DE/AR-Begründungen erscheinen nach „Abschicken“.
                </p>
              </>
            ) : activeSection === 'hoeren2' ? (
              <>
                <p
                  dir="rtl"
                  className="text-sm sm:text-base font-bold text-[#FDE68A] text-left"
                >
                  قسم الاستماع (الجزء الثاني · المقابلات الإذاعية) لامتحان <bdi dir="ltr">telc B2</bdi> · جميع المواضيع الأصلية (
                  <bdi dir="ltr">
                    {firstHoeren2Title} – {lastHoeren2Title}
                  </bdi>
                  ) مع النطق الألماني والشرح بالعربية والألمانية
                </p>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                  Alle {totalHoeren2Topics} Original-Rundfunk-Interviews (Aussagen 46–55 · je 2,5 Punkte): deutsches Radio-Interview zwischen
                  Moderator/in und Gast über die Sprachausgabe (de-DE, 0.85x/1.0x) bzw. Original-MP3. Das markierte
                  Interview-Transkript [46]–[55] sowie DE/AR-Begründungen erscheinen erst nach „Abschicken“.
                </p>
              </>
            ) : activeSection === 'hoeren3' ? (
              <>
                <p
                  dir="rtl"
                  className="text-sm sm:text-base font-bold text-[#FDE68A] text-left"
                >
                  قسم الاستماع (الجزء الثالث · 5 إعلانات ورسائل قصيرة) لامتحان <bdi dir="ltr">telc B2</bdi> · جميع المواضيع الأصلية (
                  <bdi dir="ltr">
                    {firstHoeren3Title} – {lastHoeren3Title}
                  </bdi>
                  ) مع النطق الألماني والشرح بالعربية والألمانية
                </p>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                  Alle {totalHoeren3Topics} Original-Sets mit 5 kurzen Alltagsdurchsagen und Anrufbeantworter-Ansagen (Aussagen 56–60 · je 5 Punkte)
                  über deutsche Sprachausgabe (de-DE, 0.85x/1.0x). Das markierte Durchsagen-Transkript [56]–[60] sowie DE/AR-Begründungen erscheinen erst nach „Abschicken“.
                </p>
              </>
            ) : activeSection === 'muendlich' ? (
              <>
                <p
                  dir="rtl"
                  className="text-sm sm:text-base font-bold text-[#FDE68A] text-left"
                >
                  قسم المحادثة (الجزء الثاني والثالث · المناقشة وحل المشكلات) لامتحان <bdi dir="ltr">telc B2</bdi> · جميع المواضيع الـ{' '}
                  <bdi dir="ltr">{totalMuendlichTopics}</bdi> مع النطق الألماني والحجج والعبارات المساعدة بالعربية والألمانية
                </p>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                  Alle {totalMuendlichTopics} Original-Themen (01–{totalMuendlichTopics}) für Teil 2 (Diskussion mit Zeitschriftentext &amp; Vorlesefunktion de-DE)
                  und Teil 3 (Problemlösung) inkl. klappbarer Pro-/Contra-Argumente, Redemittel &amp; Lösungsvorschläge auf Deutsch und Arabisch.
                </p>
              </>
            ) : activeSection === 'schreiben' ? (
              <>
                <p
                  dir="rtl"
                  className="text-sm sm:text-base font-bold text-[#FDE68A] text-left"
                >
                  قسم التعبير الكتابي (<bdi dir="ltr">Schriftlicher Ausdruck</bdi>) لامتحان <bdi dir="ltr">telc B2</bdi> · جميع مواضيع الشكوى الـ{' '}
                  <bdi dir="ltr">{totalSchreibenTopics}</bdi> مع ورشة الجمل الجاهزة والتصحيح الفوري AI والحل النموذجي
                </p>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                  Alle {totalSchreibenTopics} offiziellen B2-Beschwerdebriefe (01 Abenteuer „TIKKI TAKKA“ bis 63) im Split-Screen
                  mit SITUATION &amp; AUFGABE, Übersetzung, Schreibwerkstatt-Satzbausteinen, Umlaut-Leiste, 30-Min.-Timer,
                  Wortzähler (150–180 Wörter), KI-Korrektur &amp; Musterlösung.
                </p>
              </>
            ) : (
              <>
                <p
                  dir="rtl"
                  className="text-sm sm:text-base font-bold text-[#FDE68A] text-left"
                >
                  ماستركلاس <bdi dir="ltr">B2 telc</bdi> · التحضير الشامل (الكل في واحد) —{' '}
                  <bdi dir="ltr">{summary.totalTopics}</bdi> قراءة وقواعد +{' '}
                  <bdi dir="ltr">{totalAllHoerenTopics}</bdi> استماع +{' '}
                  <bdi dir="ltr">{totalMuendlichTopics}</bdi> محادثة +{' '}
                  <bdi dir="ltr">{totalSchreibenTopics}</bdi> كتابة شكوى
                </p>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                  Lesen Teil 1–3 &amp; Sprachbausteine 1–2 ({summary.totalTopics} Themen) im bewährten Split-Screen, die komplette
                  Hörverstehen-Sammlung (Teil 1–3 · {totalAllHoerenTopics} Übungen), alle {totalMuendlichTopics} Mündlich-Themen
                  sowie {totalSchreibenTopics} B2-Schreiben-Beschwerden mit KI-Korrektur &amp; Musterlösung.
                </p>
              </>
            )}
          </div>

          <button
            type="button"
            data-testid={
              activeSection === 'hoeren'
                ? 'b2-spezial2-hoeren-random-btn'
                : activeSection === 'hoeren2'
                  ? 'b2-spezial2-hoeren2-random-btn'
                  : activeSection === 'hoeren3'
                    ? 'b2-spezial2-hoeren3-random-btn'
                    : activeSection === 'muendlich'
                      ? 'b2-spezial2-muendlich-random-btn'
                      : activeSection === 'schreiben'
                        ? 'b2-spezial2-schreiben-random-btn'
                        : 'b2-spezial2-random-topic-btn'
            }
            onClick={
              activeSection === 'lesen-sb'
                ? handlePickRandomCompleteSet
                : activeSection === 'muendlich'
                  ? handlePickRandomMuendlichTopic
                  : activeSection === 'schreiben'
                    ? handlePickRandomSchreibenTopic
                    : handlePickRandomAllHoerenTopic
            }
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-4 py-3 text-left text-[#0B1426] shadow-sm transition-colors cursor-pointer self-start lg:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-xs sm:text-sm font-black whitespace-nowrap">
                🎲 Zufälliges Set
              </span>
              <span className="text-[11px] font-bold text-[#0B1426]/80 whitespace-nowrap">
                {activeSection === 'lesen-sb' ? (
                  <>
                    {summary.totalTopics} Lesen/SB + {totalAllHoerenTopics} Hören + {totalMuendlichTopics} Mündlich ·{' '}
                    <bdi dir="rtl">عشوائي</bdi>
                  </>
                ) : activeSection === 'muendlich' ? (
                  <>
                    Alle {totalMuendlichTopics} Mündlich-Themen (T2 &amp; T3) ·{' '}
                    <bdi dir="rtl">عشوائي</bdi>
                  </>
                ) : activeSection === 'schreiben' ? (
                  <>
                    Alle {totalSchreibenTopics} Schreiben-Themen ·{' '}
                    <bdi dir="rtl">عشوائي</bdi>
                  </>
                ) : (
                  <>
                    Alle {totalAllHoerenTopics} Hör-Übungen (Teil 1–3) ·{' '}
                    <bdi dir="rtl">عشوائي</bdi>
                  </>
                )}
              </span>
            </span>
          </button>
        </div>

        {/* FOLDER SECTION SWITCHER: LESEN & SB (71) · HÖREN T1 (62) · T2 (73) · T3 (56) · MÜNDLICH T2 & T3 (54) · SCHREIBEN (63) */}
        <nav
          aria-label="Bereiche in B2 telc Spezial 2"
          role="tablist"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2 pt-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'lesen-sb'}
            data-testid="b2-spezial2-tab-lesen-sb"
            onClick={() => setActiveSection('lesen-sb')}
            className={`flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2.5 text-left transition-all cursor-pointer ${
              activeSection === 'lesen-sb'
                ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426] shadow-sm'
                : 'border-white/15 bg-white/[0.07] text-white hover:border-[#FBBF24]/60 hover:bg-white/[0.13]'
            }`}
          >
            <span className="flex items-center gap-1.5 min-w-0">
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="flex flex-col min-w-0">
                <span className="text-xs font-black leading-tight">
                  Lesen &amp; SB
                </span>
                <span
                  className={`text-[10.5px] font-bold leading-snug ${
                    activeSection === 'lesen-sb'
                      ? 'text-[#0B1426]/80'
                      : 'text-slate-300'
                  }`}
                >
                  {summary.totalTopics} Themen · {summary.totalSubParts} Teile
                </span>
              </span>
            </span>
            <span
              className={`rounded-lg px-1.5 py-0.5 text-xs font-black tabular-nums shrink-0 ${
                activeSection === 'lesen-sb'
                  ? 'bg-[#0B1426] text-[#FBBF24]'
                  : 'bg-white/10 text-[#FBBF24]'
              }`}
            >
              {summary.totalTopics}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'hoeren'}
            data-testid="b2-spezial2-tab-hoeren"
            onClick={() => setActiveSection('hoeren')}
            className={`flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2.5 text-left transition-all cursor-pointer ${
              activeSection === 'hoeren'
                ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426] shadow-sm'
                : 'border-white/15 bg-white/[0.07] text-white hover:border-[#FBBF24]/60 hover:bg-white/[0.13]'
            }`}
          >
            <span className="flex items-center gap-1.5 min-w-0">
              <Headphones className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="flex flex-col min-w-0">
                <span className="text-xs font-black leading-tight">
                  Hören · Teil 1
                </span>
                <span
                  className={`text-[10.5px] font-bold leading-snug ${
                    activeSection === 'hoeren'
                      ? 'text-[#0B1426]/80'
                      : 'text-slate-300'
                  }`}
                >
                  {hoerenMp3Count} MP3s + {hoerenTtsCount} de-DE
                </span>
              </span>
            </span>
            <span
              className={`rounded-lg px-1.5 py-0.5 text-xs font-black tabular-nums shrink-0 ${
                activeSection === 'hoeren'
                  ? 'bg-[#0B1426] text-[#FBBF24]'
                  : 'bg-white/10 text-[#FBBF24]'
              }`}
            >
              {totalHoerenTopics}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'hoeren2'}
            data-testid="b2-spezial2-tab-hoeren2"
            onClick={() => setActiveSection('hoeren2')}
            className={`flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2.5 text-left transition-all cursor-pointer ${
              activeSection === 'hoeren2'
                ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426] shadow-sm'
                : 'border-white/15 bg-white/[0.07] text-white hover:border-[#FBBF24]/60 hover:bg-white/[0.13]'
            }`}
          >
            <span className="flex items-center gap-1.5 min-w-0">
              <Mic className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="flex flex-col min-w-0">
                <span className="text-xs font-black leading-tight">
                  Hören · Teil 2
                </span>
                <span
                  className={`text-[10.5px] font-bold leading-snug ${
                    activeSection === 'hoeren2'
                      ? 'text-[#0B1426]/80'
                      : 'text-slate-300'
                  }`}
                >
                  Interviews · 46–55
                </span>
              </span>
            </span>
            <span
              className={`rounded-lg px-1.5 py-0.5 text-xs font-black tabular-nums shrink-0 ${
                activeSection === 'hoeren2'
                  ? 'bg-[#0B1426] text-[#FBBF24]'
                  : 'bg-white/10 text-[#FBBF24]'
              }`}
            >
              {totalHoeren2Topics}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'hoeren3'}
            data-testid="b2-spezial2-tab-hoeren3"
            onClick={() => setActiveSection('hoeren3')}
            className={`flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2.5 text-left transition-all cursor-pointer ${
              activeSection === 'hoeren3'
                ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426] shadow-sm'
                : 'border-white/15 bg-white/[0.07] text-white hover:border-[#FBBF24]/60 hover:bg-white/[0.13]'
            }`}
          >
            <span className="flex items-center gap-1.5 min-w-0">
              <Megaphone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="flex flex-col min-w-0">
                <span className="text-xs font-black leading-tight">
                  Hören · Teil 3
                </span>
                <span
                  className={`text-[10.5px] font-bold leading-snug ${
                    activeSection === 'hoeren3'
                      ? 'text-[#0B1426]/80'
                      : 'text-slate-300'
                  }`}
                >
                  Durchsagen · 56–60
                </span>
              </span>
            </span>
            <span
              className={`rounded-lg px-1.5 py-0.5 text-xs font-black tabular-nums shrink-0 ${
                activeSection === 'hoeren3'
                  ? 'bg-[#0B1426] text-[#FBBF24]'
                  : 'bg-white/10 text-[#FBBF24]'
              }`}
            >
              {totalHoeren3Topics}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'muendlich'}
            data-testid="b2-spezial2-tab-muendlich"
            onClick={() => setActiveSection('muendlich')}
            className={`flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2.5 text-left transition-all cursor-pointer ${
              activeSection === 'muendlich'
                ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426] shadow-sm'
                : 'border-white/15 bg-white/[0.07] text-white hover:border-[#FBBF24]/60 hover:bg-white/[0.13]'
            }`}
          >
            <span className="flex items-center gap-1.5 min-w-0">
              <span className="text-sm leading-none shrink-0" aria-hidden="true">
                🗣️
              </span>
              <span className="flex flex-col min-w-0">
                <span className="text-xs font-black leading-tight">
                  Mündlich · T2 &amp; T3
                </span>
                <span
                  className={`text-[10.5px] font-bold leading-snug ${
                    activeSection === 'muendlich'
                      ? 'text-[#0B1426]/80'
                      : 'text-slate-300'
                  }`}
                >
                  Diskussion &amp; Problemlösung
                </span>
              </span>
            </span>
            <span
              className={`rounded-lg px-1.5 py-0.5 text-xs font-black tabular-nums shrink-0 ${
                activeSection === 'muendlich'
                  ? 'bg-[#0B1426] text-[#FBBF24]'
                  : 'bg-white/10 text-[#FBBF24]'
              }`}
            >
              {totalMuendlichTopics}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'schreiben'}
            data-testid="b2-spezial2-tab-schreiben"
            onClick={() => {
              setActiveSection('schreiben');
              const firstTopic = B2_SCHREIBEN_TOPICS[0];
              if (firstTopic) {
                setActiveSchreibenTopic(firstTopic);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className={`flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2.5 text-left transition-all cursor-pointer ${
              activeSection === 'schreiben'
                ? 'border-emerald-400 bg-emerald-500 text-white shadow-sm'
                : 'border-emerald-400/45 bg-emerald-500/15 text-white hover:border-emerald-400 hover:bg-emerald-500/25'
            }`}
          >
            <span className="flex items-center gap-1.5 min-w-0">
              <span className="text-sm leading-none shrink-0" aria-hidden="true">
                ✍️
              </span>
              <span className="flex flex-col min-w-0">
                <span className="text-xs font-black leading-tight">
                  Schreiben ({totalSchreibenTopics})
                </span>
                <span
                  className={`text-[10.5px] font-bold leading-snug ${
                    activeSection === 'schreiben'
                      ? 'text-emerald-50'
                      : 'text-emerald-200'
                  }`}
                >
                  Beschwerden · Split-Screen
                </span>
              </span>
            </span>
            <span
              className={`rounded-lg px-1.5 py-0.5 text-xs font-black tabular-nums shrink-0 ${
                activeSection === 'schreiben'
                  ? 'bg-emerald-950 text-emerald-200'
                  : 'bg-emerald-950/60 text-emerald-300'
              }`}
            >
              {totalSchreibenTopics}
            </span>
          </button>
        </nav>

        {!hasFullAccess && !isAdmin && (
          <div
            data-testid="b2-spezial2-guest-gate-notice"
            className="rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-4 py-3 text-xs sm:text-sm text-[#FEF3C7] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          >
            <span>
              {activeSection === 'hoeren' ? (
                <>
                  <strong>01 Die Deutsche Lufthansa</strong> ist für Gäste frei testbar.{' '}
                  <strong>Ab Thema 02</strong> greift die Freischaltung nach Anmeldung &amp; Bestätigung durch Prof. Khalid.
                </>
              ) : activeSection === 'hoeren2' ? (
                <>
                  <strong>01 Matthias</strong> ist für Gäste frei testbar.{' '}
                  <strong>Ab Thema 02</strong> greift die Freischaltung nach Anmeldung &amp; Bestätigung durch Prof. Khalid.
                </>
              ) : activeSection === 'hoeren3' ? (
                <>
                  <strong>01 Telefon</strong> ist für Gäste frei testbar.{' '}
                  <strong>Ab Thema 02</strong> greift die Freischaltung nach Anmeldung &amp; Bestätigung durch Prof. Khalid.
                </>
              ) : activeSection === 'muendlich' ? (
                <>
                  <strong>01 Wie entwickelt sich das Rauchen in Deutschland?</strong> ist für Gäste frei testbar.{' '}
                  <strong>Ab Thema 02</strong> greift die Freischaltung nach Anmeldung &amp; Bestätigung durch Prof. Khalid.
                </>
              ) : activeSection === 'schreiben' ? (
                <>
                  <strong>01 Abenteuer „TIKKI TAKKA“</strong> ist für Gäste frei testbar.{' '}
                  <strong>Ab Thema 02</strong> greift die Freischaltung nach Anmeldung &amp; Bestätigung durch Prof. Khalid.
                </>
              ) : (
                <>
                  <strong>01 Batata</strong> ist mit allen 5 Prüfungsteilen kostenlos für Gäste testbar.{' '}
                  <strong>Ab 02 Benzin</strong> wird der Vollzugang nach Anmeldung &amp; Bestätigung durch Prof. Khalid freigeschaltet.
                </>
              )}
            </span>
            <button
              type="button"
              onClick={() =>
                onRequestUnlock(
                  activeSection === 'hoeren'
                    ? 'B2 telc Spezial 2 · Hören Teil 1 – Vollzugang ab Thema 02'
                    : activeSection === 'hoeren2'
                      ? 'B2 telc Spezial 2 · Hören Teil 2 – Vollzugang ab Thema 02'
                      : activeSection === 'hoeren3'
                        ? 'B2 telc Spezial 2 · Hören Teil 3 – Vollzugang ab Thema 02'
                        : activeSection === 'muendlich'
                          ? 'B2 telc Spezial 2 · Mündlich T2 & T3 – Vollzugang ab Thema 02'
                          : activeSection === 'schreiben'
                            ? 'B2 telc Spezial 2 · Schreiben – Vollzugang ab Thema 02'
                            : 'B2 telc Spezial 2 – Vollzugang ab 02 Benzin'
                )
              }
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#FBBF24] hover:bg-amber-300 px-3 py-1.5 text-xs font-black text-[#0B1426] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vollzugang anfragen</span>
            </button>
          </div>
        )}
      </header>

      {/* ==================================================================== */}
      {/* TAB A: LESEN & SPRACHBAUSTEINE (ALL 71 EXISTING TOPICS UNCHANGED)     */}
      {/* ==================================================================== */}
      {activeSection === 'lesen-sb' && (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
            <div className="space-y-0.5">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
                Themen-Ordner · {summary.totalTopics} Themen-Sets
                {isComplete ? ' · Komplett' : ` · Teil ${batchRange}`} (
                {firstTopicTitle} – {lastTopicTitle})
              </h2>
              <p
                dir="rtl"
                className="text-xs sm:text-sm font-bold text-[#B45309] text-left"
              >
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
                        <span className="inline-flex items-center gap-1 rounded-md border border-amber-300/80 bg-amber-50 px-2 py-0.5 text-[11px] font-extrabold text-amber-800">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          Vollzugang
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
        </>
      )}

      {/* ==================================================================== */}
      {/* TAB B: HÖREN TEIL 1 (ALL 62 TOPICS · 01–29 ORIGINAL MP3 + 30–62 TTS) */}
      {/* ==================================================================== */}
      {activeSection === 'hoeren' && (
        <>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-1">
            <div className="space-y-0.5 min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
                Hören Teil 1 · {totalHoerenTopics} Themen (01–62)
              </h2>
              <p
                dir="rtl"
                className="text-xs sm:text-sm font-bold text-[#B45309] text-left"
              >
                اختر موضوعًا من 01 إلى 62 للاستماع والإجابة على العبارات 41–45 (صحيح / خطأ)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
                role="group"
                aria-label="Audio-Quelle filtern"
              >
                {(
                  [
                    { id: 'all', label: `Alle (${totalHoerenTopics})` },
                    { id: 'mp3', label: `🎧 MP3 (${hoerenMp3Count})` },
                    { id: 'tts', label: `🔊 de-DE (${hoerenTtsCount})` },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`b2-spezial2-hoeren-filter-${opt.id}`}
                    aria-pressed={hoerenAudioFilter === opt.id}
                    onClick={() => setHoerenAudioFilter(opt.id)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                      hoerenAudioFilter === opt.id
                        ? 'bg-[#0B1426] text-[#FBBF24]'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <label className="relative flex items-center w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  data-testid="b2-spezial2-hoeren-search"
                  value={hoerenSearchQuery}
                  onChange={(e) => setHoerenSearchQuery(e.target.value)}
                  placeholder="Hörthema suchen (z. B. Lufthansa, Erdbeben)…"
                  aria-label="Hörthema in B2 telc Spezial 2 suchen"
                  className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm font-medium text-[#0B1426] placeholder:text-slate-400 focus:border-[#0B1426] focus:outline-none"
                />
              </label>
            </div>
          </div>

          <div
            data-testid="b2-spezial2-hoeren-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredHoerenTopics.map((topic) => {
              const unlocked = isB2TelcSpezial2HoerenUnlocked(
                topic.topicNumber,
                hasFullAccess,
                isAdmin
              );
              const progress = hoerenProgressMap[topic.id];
              const isMp3 = Boolean(topic.originalMp3Path);

              return (
                <article
                  key={topic.id}
                  data-testid={`b2-spezial2-hoeren-card-${topic.code}`}
                  className={`flex flex-col justify-between rounded-2xl border border-l-4 bg-white p-5 shadow-2xs transition-all ${
                    unlocked
                      ? isMp3
                        ? 'border-slate-200/90 border-l-[#FBBF24] hover:border-[#0B1426]/45 hover:shadow-sm'
                        : 'border-slate-200/90 border-l-[#1E3A6D] hover:border-[#0B1426]/45 hover:shadow-sm'
                      : 'border-amber-200/90 border-l-amber-400 bg-slate-50/75'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-black text-[#0B1426] tabular-nums">
                        Thema {topic.code} · Aussagen 41–45
                      </span>

                      {unlocked ? (
                        topic.topicNumber === 1 && !hasFullAccess && !isAdmin ? (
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

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {isMp3 ? (
                        <span className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-extrabold text-amber-900">
                          <span>🎧 Original-Audio ({topic.code}.mp3)</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-[#162647]">
                          <Volume2 className="h-3 w-3" aria-hidden="true" />
                          <span>Sprachausgabe (de-DE)</span>
                        </span>
                      )}
                      <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                        Richtig / Falsch
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100">
                    <button
                      type="button"
                      data-testid={`b2-spezial2-hoeren-open-${topic.code}`}
                      onClick={() => handleOpenHoerenTopic(topic)}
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

          {filteredHoerenTopics.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
              <p className="text-sm font-bold text-[#0B1426]">
                Kein Hörthema zu „{hoerenSearchQuery}“ gefunden.
              </p>
              <button
                type="button"
                onClick={() => {
                  setHoerenSearchQuery('');
                  setHoerenAudioFilter('all');
                }}
                className="text-xs font-extrabold text-[#C81E1E] hover:underline cursor-pointer"
              >
                Filter zurücksetzen
              </button>
            </div>
          )}
        </>
      )}

      {/* ==================================================================== */}
      {/* TAB C: HÖREN TEIL 2 (ALL 73 RUNDFUNK-INTERVIEWS · AUSSAGEN 46–55)   */}
      {/* ==================================================================== */}
      {activeSection === 'hoeren2' && (
        <>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-1">
            <div className="space-y-0.5 min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
                Hören Teil 2 · {totalHoeren2Topics} Rundfunk-Interviews (01–{totalHoeren2Topics} · Komplett)
              </h2>
              <p
                dir="rtl"
                className="text-xs sm:text-sm font-bold text-[#B45309] text-left"
              >
                اختر مقابلة إذاعية من 01 إلى {totalHoeren2Topics} للاستماع والإجابة على العبارات 46–55 (صحيح / خطأ)
              </p>
            </div>

            <label className="relative flex items-center w-full sm:w-72 shrink-0">
              <Search
                className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                data-testid="b2-spezial2-hoeren2-search"
                value={hoeren2SearchQuery}
                onChange={(e) => setHoeren2SearchQuery(e.target.value)}
                placeholder="Interview suchen (z. B. Matthias, Mallorca, Malta)…"
                aria-label="Hören Teil 2 Thema suchen"
                className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm font-medium text-[#0B1426] placeholder:text-slate-400 focus:border-[#0B1426] focus:outline-none"
              />
            </label>
          </div>

          <div
            data-testid="b2-spezial2-hoeren2-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredHoeren2Topics.map((topic) => {
              const unlocked = isB2TelcSpezial2HoerenUnlocked(
                topic.topicNumber,
                hasFullAccess,
                isAdmin
              );
              const progress = hoerenProgressMap[topic.id];

              return (
                <article
                  key={topic.id}
                  data-testid={`b2-spezial2-hoeren2-card-${topic.code}`}
                  className={`flex flex-col justify-between rounded-2xl border border-l-4 bg-white p-5 shadow-2xs transition-all ${
                    unlocked
                      ? 'border-slate-200/90 border-l-[#1E3A6D] hover:border-[#0B1426]/45 hover:shadow-sm'
                      : 'border-amber-200/90 border-l-amber-400 bg-slate-50/75'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-black text-[#0B1426] tabular-nums">
                        Thema {topic.code} · Aussagen 46–55
                      </span>

                      {unlocked ? (
                        topic.topicNumber === 1 && !hasFullAccess && !isAdmin ? (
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

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-[#162647]">
                        <Mic className="h-3 w-3" aria-hidden="true" />
                        <span>Radio-Interview (de-DE)</span>
                      </span>
                      <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                        Richtig / Falsch
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100">
                    <button
                      type="button"
                      data-testid={`b2-spezial2-hoeren2-open-${topic.code}`}
                      onClick={() => handleOpenHoerenTopic(topic)}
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

          {filteredHoeren2Topics.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
              <p className="text-sm font-bold text-[#0B1426]">
                Kein Interview zu „{hoeren2SearchQuery}“ gefunden.
              </p>
              <button
                type="button"
                onClick={() => setHoeren2SearchQuery('')}
                className="text-xs font-extrabold text-[#C81E1E] hover:underline cursor-pointer"
              >
                Filter zurücksetzen
              </button>
            </div>
          )}
        </>
      )}

      {/* ==================================================================== */}
      {/* TAB D: HÖREN TEIL 3 (ALL 56 DURCHSAGEN/ANSAGEN · AUSSAGEN 56–60)     */}
      {/* ==================================================================== */}
      {activeSection === 'hoeren3' && (
        <>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-1">
            <div className="space-y-0.5 min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
                Hören Teil 3 · {totalHoeren3Topics} Durchsagen &amp; Ansagen (01–{totalHoeren3Topics} · Komplett)
              </h2>
              <p
                dir="rtl"
                className="text-xs sm:text-sm font-bold text-[#B45309] text-left"
              >
                اختر مجموعة من 01 إلى {totalHoeren3Topics} للاستماع إلى 5 إعلانات قصيرة والإجابة على العبارات 56–60 (صحيح / خطأ)
              </p>
            </div>

            <label className="relative flex items-center w-full sm:w-72 shrink-0">
              <Search
                className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                data-testid="b2-spezial2-hoeren3-search"
                value={hoeren3SearchQuery}
                onChange={(e) => setHoeren3SearchQuery(e.target.value)}
                placeholder="Thema suchen (z. B. Telefon, Fahrschule, Zoo)…"
                aria-label="Hören Teil 3 Thema suchen"
                className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm font-medium text-[#0B1426] placeholder:text-slate-400 focus:border-[#0B1426] focus:outline-none"
              />
            </label>
          </div>

          <div
            data-testid="b2-spezial2-hoeren3-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredHoeren3Topics.map((topic) => {
              const unlocked = isB2TelcSpezial2HoerenUnlocked(
                topic.topicNumber,
                hasFullAccess,
                isAdmin
              );
              const progress = hoerenProgressMap[topic.id];

              return (
                <article
                  key={topic.id}
                  data-testid={`b2-spezial2-hoeren3-card-${topic.code}`}
                  className={`flex flex-col justify-between rounded-2xl border border-l-4 bg-white p-5 shadow-2xs transition-all ${
                    unlocked
                      ? 'border-slate-200/90 border-l-[#1E3A6D] hover:border-[#0B1426]/45 hover:shadow-sm'
                      : 'border-amber-200/90 border-l-amber-400 bg-slate-50/75'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-black text-[#0B1426] tabular-nums">
                        Thema {topic.code} · Aussagen 56–60
                      </span>

                      {unlocked ? (
                        topic.topicNumber === 1 && !hasFullAccess && !isAdmin ? (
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

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-[#162647]">
                        <Megaphone className="h-3 w-3" aria-hidden="true" />
                        <span>5 Durchsagen (de-DE)</span>
                      </span>
                      <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                        Richtig / Falsch
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100">
                    <button
                      type="button"
                      data-testid={`b2-spezial2-hoeren3-open-${topic.code}`}
                      onClick={() => handleOpenHoerenTopic(topic)}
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

          {filteredHoeren3Topics.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
              <p className="text-sm font-bold text-[#0B1426]">
                Kein Durchsagen-Set zu „{hoeren3SearchQuery}“ gefunden.
              </p>
              <button
                type="button"
                onClick={() => setHoeren3SearchQuery('')}
                className="text-xs font-extrabold text-[#C81E1E] hover:underline cursor-pointer"
              >
                Filter zurücksetzen
              </button>
            </div>
          )}
        </>
      )}

      {/* ==================================================================== */}
      {/* TAB E: MÜNDLICH TEIL 2 & TEIL 3 (ALL 54 TOPICS · DISKUSSION & T3)    */}
      {/* ==================================================================== */}
      {activeSection === 'muendlich' && (
        <TelcB2MuendlichT23Section
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onRequestUnlock={onRequestUnlock}
          externalTopicSelection={muendlichExternalSelection}
        />
      )}

      {/* ==================================================================== */}
      {/* TAB F: SCHREIBEN · SCHRIFTLICHER AUSDRUCK (ALL 63 BESCHWERDEN)       */}
      {/* ==================================================================== */}
      {activeSection === 'schreiben' && (
        <B2SchreibenCatalogPanel
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          progress={schreibenProgress}
          onOpenTopic={handleOpenSchreibenTopic}
        />
      )}
    </section>
  );
}

