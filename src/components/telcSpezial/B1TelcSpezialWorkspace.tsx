import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FileText,
  Headphones,
  Lock,
  MessageSquare,
  PenTool,
  Puzzle,
  Search,
  Shuffle,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  B1_LESEN_TEIL1_EXERCISES,
  B1_LESEN_TEIL1_TOTAL,
} from '../../data/b1LesenTeil1Catalog';
import {
  B1_LESEN_TEIL2_EXERCISES,
  B1_LESEN_TEIL2_TOTAL,
} from '../../data/b1LesenTeil2Catalog';
import {
  B1_LESEN_TEIL3_EXERCISES,
  B1_LESEN_TEIL3_TOTAL,
} from '../../data/b1LesenTeil3Catalog';
import {
  B1_TELC_SPEZIAL_SETS,
  B1_TELC_SPEZIAL_TARGET_TOTAL,
} from '../../data/b1TelcSpezialCatalog';
import type {
  B1LesenTeil1EvalResult,
  B1LesenTeil1Exercise,
  B1LesenTeil1ProgressMap,
} from '../../types/b1LesenTeil1';
import type {
  B1LesenTeil2EvalResult,
  B1LesenTeil2Exercise,
  B1LesenTeil2ProgressMap,
} from '../../types/b1LesenTeil2';
import type {
  B1LesenTeil3EvalResult,
  B1LesenTeil3Exercise,
  B1LesenTeil3ProgressMap,
} from '../../types/b1LesenTeil3';
import type {
  B1SpezialFullEval,
  B1SpezialProgressMap,
  B1SpezialTabId,
  B1TelcSpezialSet,
} from '../../types/b1TelcSpezial';
import {
  isB1LesenTeil1Unlocked,
  loadB1LesenTeil1Progress,
  pickRandomB1LesenTeil1,
  saveB1LesenTeil1Progress,
} from '../../utils/b1LesenTeil1Logic';
import {
  isB1LesenTeil2Unlocked,
  loadB1LesenTeil2Progress,
  pickRandomB1LesenTeil2,
  saveB1LesenTeil2Progress,
} from '../../utils/b1LesenTeil2Logic';
import {
  isB1LesenTeil3Unlocked,
  loadB1LesenTeil3Progress,
  pickRandomB1LesenTeil3,
  saveB1LesenTeil3Progress,
} from '../../utils/b1LesenTeil3Logic';
import {
  isB1TelcSpezialSetUnlocked,
  loadB1SpezialProgress,
  pickRandomB1TelcSpezialSet,
  saveB1SpezialProgress,
} from '../../utils/b1TelcSpezialLogic';
import { B1LesenTeil1Runner } from './B1LesenTeil1Runner';
import { B1LesenTeil2Runner } from './B1LesenTeil2Runner';
import { B1LesenTeil3Runner } from './B1LesenTeil3Runner';
import { B1TelcSpezialRunner } from './B1TelcSpezialRunner';

export interface B1TelcSpezialWorkspaceProps {
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBack: () => void;
  onRequestUnlock: (areaLabel: string) => void;
}

type B1WorkspaceSection =
  | 'komplettsets'
  | 'lesen-teil-1'
  | 'lesen-teil-2'
  | 'lesen-teil-3';

export function B1TelcSpezialWorkspace({
  hasFullAccess,
  isAdmin = false,
  onBack,
  onRequestUnlock,
}: B1TelcSpezialWorkspaceProps) {
  const [activeSection, setActiveSection] =
    useState<B1WorkspaceSection>('komplettsets');

  // Komplettsets (Set 01-05)
  const [activeSet, setActiveSet] = useState<B1TelcSpezialSet | null>(null);
  const [initialTab, setInitialTab] = useState<B1SpezialTabId>('lesen-1');
  const [lastRandomId, setLastRandomId] = useState<string | null>(null);
  const [progressMap, setProgressMap] = useState<B1SpezialProgressMap>(() =>
    loadB1SpezialProgress()
  );

  // Lesen Teil 1 (24 Übungen aus B1 lesen teil 1.pdf)
  const [activeLesen1Exercise, setActiveLesen1Exercise] =
    useState<B1LesenTeil1Exercise | null>(null);
  const [lastRandomLesen1Id, setLastRandomLesen1Id] = useState<string | null>(
    null
  );
  const [lesen1Search, setLesen1Search] = useState('');
  const [lesen1ProgressMap, setLesen1ProgressMap] =
    useState<B1LesenTeil1ProgressMap>(() => loadB1LesenTeil1Progress());

  // Lesen Teil 2 (23 Übungen aus B1 lesen teil 2.pdf)
  const [activeLesen2Exercise, setActiveLesen2Exercise] =
    useState<B1LesenTeil2Exercise | null>(null);
  const [lastRandomLesen2Id, setLastRandomLesen2Id] = useState<string | null>(
    null
  );
  const [lesen2Search, setLesen2Search] = useState('');
  const [lesen2ProgressMap, setLesen2ProgressMap] =
    useState<B1LesenTeil2ProgressMap>(() => loadB1LesenTeil2Progress());

  // Lesen Teil 3 (21 Übungen aus B1 lesen teil 3.pdf)
  const [activeLesen3Exercise, setActiveLesen3Exercise] =
    useState<B1LesenTeil3Exercise | null>(null);
  const [lastRandomLesen3Id, setLastRandomLesen3Id] = useState<string | null>(
    null
  );
  const [lesen3Search, setLesen3Search] = useState('');
  const [lesen3ProgressMap, setLesen3ProgressMap] =
    useState<B1LesenTeil3ProgressMap>(() => loadB1LesenTeil3Progress());

  const availableCount = B1_TELC_SPEZIAL_SETS.length;
  const remainingCount = Math.max(
    0,
    B1_TELC_SPEZIAL_TARGET_TOTAL - availableCount
  );

  const completedCount = useMemo(
    () => B1_TELC_SPEZIAL_SETS.filter((s) => progressMap[s.id]?.passed).length,
    [progressMap]
  );

  const completedLesen1Count = useMemo(
    () =>
      B1_LESEN_TEIL1_EXERCISES.filter((e) => lesen1ProgressMap[e.id]?.passed)
        .length,
    [lesen1ProgressMap]
  );

  const completedLesen2Count = useMemo(
    () =>
      B1_LESEN_TEIL2_EXERCISES.filter((e) => lesen2ProgressMap[e.id]?.passed)
        .length,
    [lesen2ProgressMap]
  );

  const completedLesen3Count = useMemo(
    () =>
      B1_LESEN_TEIL3_EXERCISES.filter((e) => lesen3ProgressMap[e.id]?.passed)
        .length,
    [lesen3ProgressMap]
  );

  const filteredLesen1Exercises = useMemo(() => {
    const q = lesen1Search.trim().toLowerCase();
    if (!q) return B1_LESEN_TEIL1_EXERCISES;
    return B1_LESEN_TEIL1_EXERCISES.filter((ex) => {
      const hay = [
        ex.code,
        ex.title,
        String(ex.exerciseNumber),
        ...ex.headings.map((h) => h.text),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [lesen1Search]);

  const filteredLesen2Exercises = useMemo(() => {
    const q = lesen2Search.trim().toLowerCase();
    if (!q) return B1_LESEN_TEIL2_EXERCISES;
    return B1_LESEN_TEIL2_EXERCISES.filter((ex) => {
      const hay = [
        ex.code,
        ex.title,
        ex.shortName,
        ex.articleTitle,
        ex.articleSubtitle ?? '',
        String(ex.exerciseNumber),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [lesen2Search]);

  const filteredLesen3Exercises = useMemo(() => {
    const q = lesen3Search.trim().toLowerCase();
    if (!q) return B1_LESEN_TEIL3_EXERCISES;
    return B1_LESEN_TEIL3_EXERCISES.filter((ex) => {
      const hay = [
        ex.code,
        ex.title,
        ex.shortName,
        ex.themeSummary,
        String(ex.exerciseNumber),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [lesen3Search]);

  const handleOpenSet = (
    setItem: B1TelcSpezialSet,
    startTab: B1SpezialTabId = 'lesen-1'
  ) => {
    const unlocked = isB1TelcSpezialSetUnlocked(
      setItem.setNumber,
      hasFullAccess,
      isAdmin
    );
    if (!unlocked) {
      onRequestUnlock(
        `⭐ B1 telc Spezial · ${setItem.titleDe} (Freigabe nach Bestätigung)`
      );
      return;
    }
    setActiveLesen1Exercise(null);
    setActiveLesen2Exercise(null);
    setActiveLesen3Exercise(null);
    setInitialTab(startTab);
    setActiveSet(setItem);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickRandomSet = () => {
    const picked = pickRandomB1TelcSpezialSet(
      B1_TELC_SPEZIAL_SETS,
      activeSet?.id ?? lastRandomId
    );
    if (!picked) return;
    setLastRandomId(picked.id);
    handleOpenSet(picked, 'lesen-1');
  };

  const handleEvaluated = (setId: string, result: B1SpezialFullEval) => {
    const next = saveB1SpezialProgress(setId, result);
    setProgressMap(next);
  };

  const handleOpenLesen1Exercise = (exercise: B1LesenTeil1Exercise) => {
    const unlocked = isB1LesenTeil1Unlocked(
      exercise.exerciseNumber,
      hasFullAccess,
      isAdmin
    );
    if (!unlocked) {
      onRequestUnlock(
        `⭐ B1 telc Spezial · Lesen Teil 1 · ${exercise.title} (Freigabe nach Bestätigung)`
      );
      return;
    }
    setActiveSet(null);
    setActiveLesen2Exercise(null);
    setActiveLesen3Exercise(null);
    setActiveLesen1Exercise(exercise);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickRandomLesen1 = () => {
    const picked = pickRandomB1LesenTeil1(
      B1_LESEN_TEIL1_EXERCISES,
      activeLesen1Exercise?.id ?? lastRandomLesen1Id
    );
    if (!picked) return;
    setLastRandomLesen1Id(picked.id);
    handleOpenLesen1Exercise(picked);
  };

  const handleLesen1Evaluated = (
    exerciseId: string,
    result: B1LesenTeil1EvalResult
  ) => {
    const next = saveB1LesenTeil1Progress(exerciseId, result);
    setLesen1ProgressMap(next);
  };

  const handleOpenLesen2Exercise = (exercise: B1LesenTeil2Exercise) => {
    const unlocked = isB1LesenTeil2Unlocked(
      exercise.exerciseNumber,
      hasFullAccess,
      isAdmin
    );
    if (!unlocked) {
      onRequestUnlock(
        `⭐ B1 telc Spezial · Lesen Teil 2 · ${exercise.title} (Freigabe nach Bestätigung)`
      );
      return;
    }
    setActiveSet(null);
    setActiveLesen1Exercise(null);
    setActiveLesen3Exercise(null);
    setActiveLesen2Exercise(exercise);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickRandomLesen2 = () => {
    const picked = pickRandomB1LesenTeil2(
      B1_LESEN_TEIL2_EXERCISES,
      activeLesen2Exercise?.id ?? lastRandomLesen2Id
    );
    if (!picked) return;
    setLastRandomLesen2Id(picked.id);
    handleOpenLesen2Exercise(picked);
  };

  const handleLesen2Evaluated = (
    exerciseId: string,
    result: B1LesenTeil2EvalResult
  ) => {
    const next = saveB1LesenTeil2Progress(exerciseId, result);
    setLesen2ProgressMap(next);
  };

  const handleOpenLesen3Exercise = (exercise: B1LesenTeil3Exercise) => {
    const unlocked = isB1LesenTeil3Unlocked(
      exercise.exerciseNumber,
      hasFullAccess,
      isAdmin
    );
    if (!unlocked) {
      onRequestUnlock(
        `⭐ B1 telc Spezial · Lesen Teil 3 · ${exercise.title} (Freigabe nach Bestätigung)`
      );
      return;
    }
    setActiveSet(null);
    setActiveLesen1Exercise(null);
    setActiveLesen2Exercise(null);
    setActiveLesen3Exercise(exercise);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickRandomLesen3 = () => {
    const picked = pickRandomB1LesenTeil3(
      B1_LESEN_TEIL3_EXERCISES,
      activeLesen3Exercise?.id ?? lastRandomLesen3Id
    );
    if (!picked) return;
    setLastRandomLesen3Id(picked.id);
    handleOpenLesen3Exercise(picked);
  };

  const handleLesen3Evaluated = (
    exerciseId: string,
    result: B1LesenTeil3EvalResult
  ) => {
    const next = saveB1LesenTeil3Progress(exerciseId, result);
    setLesen3ProgressMap(next);
  };

  if (activeLesen3Exercise) {
    return (
      <B1LesenTeil3Runner
        exercise={activeLesen3Exercise}
        hasFullAccess={hasFullAccess}
        isAdmin={isAdmin}
        onBack={() => {
          setActiveLesen3Exercise(null);
          setActiveSection('lesen-teil-3');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectExercise={handleOpenLesen3Exercise}
        onPickRandom={handlePickRandomLesen3}
        onEvaluated={(res) =>
          handleLesen3Evaluated(activeLesen3Exercise.id, res)
        }
      />
    );
  }

  if (activeLesen2Exercise) {
    return (
      <B1LesenTeil2Runner
        exercise={activeLesen2Exercise}
        hasFullAccess={hasFullAccess}
        isAdmin={isAdmin}
        onBack={() => {
          setActiveLesen2Exercise(null);
          setActiveSection('lesen-teil-2');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectExercise={handleOpenLesen2Exercise}
        onPickRandom={handlePickRandomLesen2}
        onEvaluated={(res) =>
          handleLesen2Evaluated(activeLesen2Exercise.id, res)
        }
      />
    );
  }

  if (activeLesen1Exercise) {
    return (
      <B1LesenTeil1Runner
        exercise={activeLesen1Exercise}
        hasFullAccess={hasFullAccess}
        isAdmin={isAdmin}
        onBack={() => {
          setActiveLesen1Exercise(null);
          setActiveSection('lesen-teil-1');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectExercise={handleOpenLesen1Exercise}
        onPickRandom={handlePickRandomLesen1}
        onEvaluated={(res) =>
          handleLesen1Evaluated(activeLesen1Exercise.id, res)
        }
      />
    );
  }

  if (activeSet) {
    return (
      <B1TelcSpezialRunner
        examSet={activeSet}
        initialTab={initialTab}
        hasFullAccess={hasFullAccess}
        isAdmin={isAdmin}
        onBack={() => {
          setActiveSet(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectSet={(targetSet) => handleOpenSet(targetSet, 'lesen-1')}
        onPickRandomSet={handlePickRandomSet}
        onEvaluated={(result) => handleEvaluated(activeSet.id, result)}
      />
    );
  }

  return (
    <section
      data-testid="b1-telc-spezial-workspace"
      className="mx-auto max-w-5xl space-y-6"
    >
      {/* DARK NAVY / GOLD BRAND HERO */}
      <header className="relative overflow-hidden rounded-2xl border-2 border-[#FBBF24]/80 bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#162647] p-5 sm:p-6 text-white shadow-[0_12px_32px_rgba(11,20,38,0.26)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-testid="b1-spezial-back-btn"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            <span>Zurück zur Prüfungsauswahl</span>
          </button>

          <div
            data-testid="b1-spezial-total-counter"
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold text-slate-300 tabular-nums"
          >
            <span className="text-white font-extrabold">
              {availableCount} von {B1_TELC_SPEZIAL_TARGET_TOTAL} Komplettsets aktiv (Set 01–
              {String(availableCount).padStart(2, '0')})
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span
              data-testid="b1-lesen1-total-counter"
              className="text-[#FBBF24] font-extrabold"
            >
              Lesen Teil 1: {B1_LESEN_TEIL1_TOTAL} Übungen ({completedLesen1Count}/
              {B1_LESEN_TEIL1_TOTAL})
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span
              data-testid="b1-lesen2-total-counter"
              className="text-emerald-300 font-extrabold"
            >
              Lesen Teil 2: {B1_LESEN_TEIL2_TOTAL} Übungen ({completedLesen2Count}/
              {B1_LESEN_TEIL2_TOTAL})
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span
              data-testid="b1-lesen3-total-counter"
              className="text-sky-300 font-extrabold"
            >
              Lesen Teil 3: {B1_LESEN_TEIL3_TOTAL} Übungen ({completedLesen3Count}/
              {B1_LESEN_TEIL3_TOTAL})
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
                B1 telc Spezial · Teil 1–4
              </h1>
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#FBBF24]/40 bg-[#FBBF24]/15 px-2.5 py-1 text-[11px] font-black text-[#FBBF24]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zertifikat Deutsch B1</span>
              </span>
            </div>
            <p
              dir="rtl"
              className="text-sm sm:text-base font-bold text-[#FDE68A] text-left"
            >
              تحضير خاص لامتحان telc B1 · الأجزاء 1–4 كاملة مع 24 تمريناً لقراءة الجزء الأول و23 تمريناً للجزء الثاني و21 تمريناً للجزء الثالث
            </p>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Offizielles telc-B1-Format im Split-Screen mit Absatznummern [1], [2], [3],
              Wort-Markieren, Timer, grüner Sofort-Auswertung mit Belegstellen,
              DE/AR-Erklärungen, deutschem Vorlese- &amp; Hörverstehen-Audio sowie{' '}
              <strong className="text-white">
                {B1_LESEN_TEIL1_TOTAL} Übungen für Lesen Teil 1
              </strong>
              ,{' '}
              <strong className="text-white">
                {B1_LESEN_TEIL2_TOTAL} Übungen für Lesen Teil 2
              </strong>{' '}
              und{' '}
              <strong className="text-white">
                {B1_LESEN_TEIL3_TOTAL} Übungen für Lesen Teil 3
              </strong>
              .
            </p>
          </div>

          <button
            type="button"
            data-testid="b1-spezial-random-set-btn"
            onClick={
              activeSection === 'lesen-teil-3'
                ? handlePickRandomLesen3
                : activeSection === 'lesen-teil-2'
                  ? handlePickRandomLesen2
                  : activeSection === 'lesen-teil-1'
                    ? handlePickRandomLesen1
                    : handlePickRandomSet
            }
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-4 py-3 text-left text-[#0B1426] shadow-sm transition-colors cursor-pointer self-start lg:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-xs sm:text-sm font-black whitespace-nowrap">
                🎲 Zufälliges Set
              </span>
              <span className="text-[11px] font-bold text-[#0B1426]/80 whitespace-nowrap">
                {activeSection === 'lesen-teil-3'
                  ? `Lesen T3 · 01–${B1_LESEN_TEIL3_TOTAL}`
                  : activeSection === 'lesen-teil-2'
                    ? `Lesen T2 · 01–${B1_LESEN_TEIL2_TOTAL}`
                    : activeSection === 'lesen-teil-1'
                      ? `Lesen T1 · 01–${B1_LESEN_TEIL1_TOTAL}`
                      : `Set 01–${String(availableCount).padStart(2, '0')}`}{' '}
                · <bdi dir="rtl">اختبار عشوائي</bdi>
              </span>
            </span>
          </button>
        </div>

        {/* WORKSPACE SECTION TABS: KOMPLETTSETS vs. LESEN T1 (24) vs. LESEN T2 (23) vs. LESEN T3 (21) */}
        <div
          role="tablist"
          aria-label="B1 telc Spezial Bereiche"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1"
        >
          <button
            type="button"
            role="tab"
            data-testid="b1-spezial-section-komplettsets"
            aria-selected={activeSection === 'komplettsets'}
            onClick={() => setActiveSection('komplettsets')}
            className={`rounded-xl border p-3 text-left transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
              activeSection === 'komplettsets'
                ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-white shadow-xs'
                : 'border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  activeSection === 'komplettsets'
                    ? 'bg-[#FBBF24] text-[#0B1426]'
                    : 'bg-white/10 text-[#FBBF24]'
                }`}
              >
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs sm:text-sm font-black text-white">
                    Komplettsets
                  </span>
                  <span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[10px] font-black text-[#FBBF24] tabular-nums">
                    {availableCount}/{B1_TELC_SPEZIAL_TARGET_TOTAL}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 truncate">
                  Teil 1–4 ({completedCount}/{availableCount})
                </p>
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            data-testid="b1-spezial-section-lesen-teil-1"
            aria-selected={activeSection === 'lesen-teil-1'}
            onClick={() => setActiveSection('lesen-teil-1')}
            className={`rounded-xl border p-3 text-left transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
              activeSection === 'lesen-teil-1'
                ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-white shadow-xs'
                : 'border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  activeSection === 'lesen-teil-1'
                    ? 'bg-[#FBBF24] text-[#0B1426]'
                    : 'bg-white/10 text-[#FBBF24]'
                }`}
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs sm:text-sm font-black text-white">
                    📖 Lesen T1
                  </span>
                  <span
                    data-testid="b1-lesen1-tab-badge"
                    className="rounded-md bg-[#FBBF24] px-1.5 py-0.5 text-[10px] font-black text-[#0B1426] tabular-nums"
                  >
                    {B1_LESEN_TEIL1_TOTAL} Übungen
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 truncate">
                  01 Eva – 24 Miroslav 2
                </p>
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            data-testid="b1-spezial-section-lesen-teil-2"
            aria-selected={activeSection === 'lesen-teil-2'}
            onClick={() => setActiveSection('lesen-teil-2')}
            className={`rounded-xl border p-3 text-left transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
              activeSection === 'lesen-teil-2'
                ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-white shadow-xs'
                : 'border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  activeSection === 'lesen-teil-2'
                    ? 'bg-[#FBBF24] text-[#0B1426]'
                    : 'bg-white/10 text-[#FBBF24]'
                }`}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs sm:text-sm font-black text-white">
                    📰 Lesen T2
                  </span>
                  <span
                    data-testid="b1-lesen2-tab-badge"
                    className="rounded-md bg-[#FBBF24] px-1.5 py-0.5 text-[10px] font-black text-[#0B1426] tabular-nums"
                  >
                    {B1_LESEN_TEIL2_TOTAL} Übungen
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 truncate">
                  01 Petra – 23 Sonnenhalde
                </p>
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            data-testid="b1-spezial-section-lesen-teil-3"
            aria-selected={activeSection === 'lesen-teil-3'}
            onClick={() => setActiveSection('lesen-teil-3')}
            className={`rounded-xl border p-3 text-left transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
              activeSection === 'lesen-teil-3'
                ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-white shadow-xs'
                : 'border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  activeSection === 'lesen-teil-3'
                    ? 'bg-[#FBBF24] text-[#0B1426]'
                    : 'bg-white/10 text-[#FBBF24]'
                }`}
              >
                <ClipboardList className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs sm:text-sm font-black text-white">
                    📋 Lesen T3
                  </span>
                  <span
                    data-testid="b1-lesen3-tab-badge"
                    className="rounded-md bg-[#FBBF24] px-1.5 py-0.5 text-[10px] font-black text-[#0B1426] tabular-nums"
                  >
                    {B1_LESEN_TEIL3_TOTAL} Übungen
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 truncate">
                  01 Petra – 21 Viktor · 1–12/X
                </p>
              </div>
            </div>
          </button>
        </div>

        {/* OFFICIAL STRUCTURE STRIP */}
        <div className="grid grid-cols-2 sm:grid-cols-7 gap-2 pt-1 text-[11px]">
          <button
            type="button"
            onClick={() => setActiveSection('lesen-teil-1')}
            className="rounded-xl border border-[#FBBF24]/35 bg-[#FBBF24]/10 hover:bg-[#FBBF24]/20 px-2.5 py-2 flex items-center gap-1.5 text-left transition-colors cursor-pointer"
          >
            <BookOpen
              className="h-3.5 w-3.5 text-[#FBBF24] shrink-0"
              aria-hidden="true"
            />
            <span>
              <strong className="text-white">Lesen T1</strong> · {B1_LESEN_TEIL1_TOTAL}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('lesen-teil-2')}
            className="rounded-xl border border-[#FBBF24]/35 bg-[#FBBF24]/10 hover:bg-[#FBBF24]/20 px-2.5 py-2 flex items-center gap-1.5 text-left transition-colors cursor-pointer"
          >
            <FileText
              className="h-3.5 w-3.5 text-[#FBBF24] shrink-0"
              aria-hidden="true"
            />
            <span>
              <strong className="text-white">Lesen T2</strong> · {B1_LESEN_TEIL2_TOTAL}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('lesen-teil-3')}
            className="rounded-xl border border-[#FBBF24]/35 bg-[#FBBF24]/10 hover:bg-[#FBBF24]/20 px-2.5 py-2 flex items-center gap-1.5 text-left transition-colors cursor-pointer"
          >
            <ClipboardList
              className="h-3.5 w-3.5 text-[#FBBF24] shrink-0"
              aria-hidden="true"
            />
            <span>
              <strong className="text-white">Lesen T3</strong> · {B1_LESEN_TEIL3_TOTAL}
            </span>
          </button>
          <div className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-2 flex items-center gap-1.5">
            <Puzzle
              className="h-3.5 w-3.5 text-[#FBBF24] shrink-0"
              aria-hidden="true"
            />
            <span>
              <strong className="text-white">SB T1–2</strong> · 21–40
            </span>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-2 flex items-center gap-1.5">
            <Headphones
              className="h-3.5 w-3.5 text-[#FBBF24] shrink-0"
              aria-hidden="true"
            />
            <span>
              <strong className="text-white">Hören</strong> · T1–3
            </span>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-2 flex items-center gap-1.5">
            <PenTool
              className="h-3.5 w-3.5 text-[#FBBF24] shrink-0"
              aria-hidden="true"
            />
            <span>
              <strong className="text-white">Schreiben</strong> · 4 Pkt.
            </span>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-2 flex items-center gap-1.5">
            <MessageSquare
              className="h-3.5 w-3.5 text-[#FBBF24] shrink-0"
              aria-hidden="true"
            />
            <span>
              <strong className="text-white">Sprechen</strong> · T1–3
            </span>
          </div>
        </div>

        {!hasFullAccess && !isAdmin && (
          <div
            data-testid="b1-spezial-guest-gate-notice"
            className="rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-4 py-3 text-xs sm:text-sm text-[#FEF3C7] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          >
            <span>
              {activeSection === 'lesen-teil-3' ? (
                <>
                  <strong>Übung 01 (Petra)</strong> ist komplett kostenlos für Gäste
                  testbar. <strong>Ab Übung 02 (Eva 1)</strong> greift die
                  Freischaltung nach Anmeldung &amp; Bestätigung durch Prof. Khalid.
                </>
              ) : activeSection === 'lesen-teil-2' ? (
                <>
                  <strong>Übung 01 (Petra)</strong> ist komplett kostenlos für Gäste
                  testbar. <strong>Ab Übung 02 (Alicia)</strong> greift die
                  Freischaltung nach Anmeldung &amp; Bestätigung durch Prof. Khalid.
                </>
              ) : activeSection === 'lesen-teil-1' ? (
                <>
                  <strong>Übung 01 (Eva)</strong> ist komplett kostenlos für Gäste
                  testbar. <strong>Ab Übung 02 (Nadja)</strong> greift die
                  Freischaltung nach Anmeldung &amp; Bestätigung durch Prof. Khalid.
                </>
              ) : (
                <>
                  <strong>Set 01</strong> ist komplett kostenlos für Gäste testbar.{' '}
                  <strong>Ab Set 02</strong> greift die Freischaltung nach Anmeldung
                  &amp; Bestätigung durch Prof. Khalid.
                </>
              )}
            </span>
            <button
              type="button"
              onClick={() =>
                onRequestUnlock(
                  activeSection === 'lesen-teil-3'
                    ? '⭐ B1 telc Spezial · Lesen Teil 3 (Übung 02–21)'
                    : activeSection === 'lesen-teil-2'
                      ? '⭐ B1 telc Spezial · Lesen Teil 2 (Übung 02–23)'
                      : activeSection === 'lesen-teil-1'
                        ? '⭐ B1 telc Spezial · Lesen Teil 1 (Übung 02–24)'
                        : '⭐ B1 telc Spezial · Vollzugang (Set 02–20)'
                )
              }
              className="shrink-0 rounded-lg bg-[#FBBF24] hover:bg-amber-300 px-3.5 py-1.5 text-xs font-black text-[#0B1426] transition-colors cursor-pointer"
            >
              Vollzugang freischalten
            </button>
          </div>
        )}
      </header>

      {/* SECTION 4: LESEN TEIL 3 — ALL 21 ORIGINAL EXERCISES */}
      {activeSection === 'lesen-teil-3' ? (
        <div data-testid="b1-lesen-teil3-section" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                B1 Lesen Teil 3 · Alle {B1_LESEN_TEIL3_TOTAL} Übungen (01 Petra – 21 Viktor)
              </h2>
              <p className="text-xs text-slate-600">
                Jede Übung enthält 12 Anzeigen (1–12) im Kartenraster mit Suche,
                Wort-Markieren &amp; Audio (de-DE) sowie 10 Situationen (Aufgaben
                11–20 · Auswahl 1–12 oder X) mit farbiger Markierung &amp;
                DE/AR-Begründung.
              </p>
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                data-testid="b1-lesen3-search-input"
                value={lesen3Search}
                onChange={(e) => setLesen3Search(e.target.value)}
                aria-label="B1 Lesen Teil 3 Übung suchen"
                placeholder="Übung suchen (z. B. Petra, Viktor, 14)..."
                className="w-full pl-8 pr-7 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F1B33]"
              />
              {lesen3Search && (
                <button
                  type="button"
                  onClick={() => setLesen3Search('')}
                  aria-label="Suchfeld leeren"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            data-testid="b1-lesen3-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
          >
            {filteredLesen3Exercises.map((ex) => {
              const unlocked = isB1LesenTeil3Unlocked(
                ex.exerciseNumber,
                hasFullAccess,
                isAdmin
              );
              const prog = lesen3ProgressMap[ex.id];

              return (
                <div
                  key={ex.id}
                  data-testid={`b1-lesen3-card-${ex.exerciseNumber}`}
                  className={`relative overflow-hidden rounded-2xl border p-4 flex flex-col justify-between gap-3.5 transition-all ${
                    unlocked
                      ? 'border-slate-200 bg-white shadow-xs hover:border-[#0F1B33]/50 hover:shadow-md'
                      : 'border-slate-200 bg-slate-50/90 hover:border-amber-300'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 ${
                      ex.isFreeForGuests
                        ? 'bg-emerald-600'
                        : unlocked
                          ? 'bg-[#0F1B33]'
                          : 'bg-amber-400'
                    }`}
                  />

                  <div className="space-y-2 pt-0.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[11px] font-black uppercase tracking-wide text-[#C81E1E]">
                        {ex.code}
                        {ex.isModifiedVersion ? ' · MOD' : ''}
                      </span>

                      <div className="flex items-center gap-1">
                        {prog && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                              prog.passed
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            <CheckCircle2
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                            <span>{prog.bestCorrect}/10</span>
                          </span>
                        )}

                        {ex.isFreeForGuests ? (
                          <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                            Gratis
                          </span>
                        ) : !unlocked ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-black text-amber-900">
                            <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>Freigabe</span>
                          </span>
                        ) : (
                          <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                            Aktiv
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <h3 className="font-display text-base font-extrabold text-[#162647] leading-snug">
                        {ex.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-700 line-clamp-2">
                        {ex.themeSummary}
                      </p>
                    </div>

                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      12 Anzeigen (1–12) · Aufgaben 11–20 (1–12 / X) · 🔊 Audio
                      (de-DE) &amp; DE/AR-Erklärungen
                    </p>
                  </div>

                  <button
                    type="button"
                    data-testid={`b1-lesen3-open-btn-${ex.exerciseNumber}`}
                    onClick={() => handleOpenLesen3Exercise(ex)}
                    className={`w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                      unlocked
                        ? 'bg-[#0F1B33] hover:bg-[#C81E1E] text-white'
                        : 'bg-white border border-amber-300 text-amber-900 hover:bg-amber-50'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <span>Übung starten</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        <span>Anmelden &amp; freischalten</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : activeSection === 'lesen-teil-2' ? (
        <div
          data-testid="b1-lesen-teil2-section"
          className="space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                B1 Lesen Teil 2 · Alle {B1_LESEN_TEIL2_TOTAL} Übungen (01 Petra – 23 Mara – Sonnenhalde)
              </h2>
              <p className="text-xs text-slate-600">
                Jede Übung enthält den vollständigen Lesetext mit Absatznummern [1], [2], [3]…,
                Vorlese-Audio (de-DE), Wort-Markieren, die 5 Aufgaben (6–10 · A, B, C) sowie
                grüne Belegstellen-Markierung &amp; DE/AR-Erklärungen.
              </p>
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                data-testid="b1-lesen2-search-input"
                value={lesen2Search}
                onChange={(e) => setLesen2Search(e.target.value)}
                aria-label="B1 Lesen Teil 2 Übung suchen"
                placeholder="Übung suchen (z. B. Petra, Sumatra, 15)..."
                className="w-full pl-8 pr-7 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F1B33]"
              />
              {lesen2Search && (
                <button
                  type="button"
                  onClick={() => setLesen2Search('')}
                  aria-label="Suchfeld leeren"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            data-testid="b1-lesen2-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
          >
            {filteredLesen2Exercises.map((ex) => {
              const unlocked = isB1LesenTeil2Unlocked(
                ex.exerciseNumber,
                hasFullAccess,
                isAdmin
              );
              const prog = lesen2ProgressMap[ex.id];

              return (
                <div
                  key={ex.id}
                  data-testid={`b1-lesen2-card-${ex.exerciseNumber}`}
                  className={`relative overflow-hidden rounded-2xl border p-4 flex flex-col justify-between gap-3.5 transition-all ${
                    unlocked
                      ? 'border-slate-200 bg-white shadow-xs hover:border-[#0F1B33]/50 hover:shadow-md'
                      : 'border-slate-200 bg-slate-50/90 hover:border-amber-300'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 ${
                      ex.isFreeForGuests
                        ? 'bg-emerald-600'
                        : unlocked
                          ? 'bg-[#0F1B33]'
                          : 'bg-amber-400'
                    }`}
                  />

                  <div className="space-y-2 pt-0.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[11px] font-black uppercase tracking-wide text-[#C81E1E]">
                        {ex.code}
                      </span>

                      <div className="flex items-center gap-1">
                        {prog && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                              prog.passed
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            <CheckCircle2
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                            <span>{prog.bestCorrect}/5</span>
                          </span>
                        )}

                        {ex.isFreeForGuests ? (
                          <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                            Gratis
                          </span>
                        ) : !unlocked ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-black text-amber-900">
                            <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>Freigabe</span>
                          </span>
                        ) : (
                          <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                            Aktiv
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <h3 className="font-display text-base font-extrabold text-[#162647] leading-snug">
                        {ex.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-700 line-clamp-2">
                        {ex.articleTitle}
                      </p>
                    </div>

                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {ex.paragraphs.length} Absätze · Aufgaben 6–10 (A–C) · 🔊 Audio
                      (de-DE) &amp; Belegstellen
                    </p>
                  </div>

                  <button
                    type="button"
                    data-testid={`b1-lesen2-open-btn-${ex.exerciseNumber}`}
                    onClick={() => handleOpenLesen2Exercise(ex)}
                    className={`w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                      unlocked
                        ? 'bg-[#0F1B33] hover:bg-[#C81E1E] text-white'
                        : 'bg-white border border-amber-300 text-amber-900 hover:bg-amber-50'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <span>Übung starten</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        <span>Anmelden &amp; freischalten</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : activeSection === 'lesen-teil-1' ? (
        <div
          data-testid="b1-lesen-teil1-section"
          className="space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                B1 Lesen Teil 1 · Alle {B1_LESEN_TEIL1_TOTAL} Übungen (01 Eva – 24 Miroslav 2)
              </h2>
              <p className="text-xs text-slate-600">
                Jede Übung enthält 5 Originaltexte mit Absatznummern [1]–[5],
                Vorlese-Audio (de-DE), Wort-Markieren, 10 Überschriften (A–J) sowie
                grüne Belegstellen-Markierung &amp; DE/AR-Erklärungen.
              </p>
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                data-testid="b1-lesen1-search-input"
                value={lesen1Search}
                onChange={(e) => setLesen1Search(e.target.value)}
                aria-label="B1 Lesen Teil 1 Übung suchen"
                placeholder="Übung suchen (z. B. Eva, Rita, 12)..."
                className="w-full pl-8 pr-7 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F1B33]"
              />
              {lesen1Search && (
                <button
                  type="button"
                  onClick={() => setLesen1Search('')}
                  aria-label="Suchfeld leeren"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            data-testid="b1-lesen1-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
          >
            {filteredLesen1Exercises.map((ex) => {
              const unlocked = isB1LesenTeil1Unlocked(
                ex.exerciseNumber,
                hasFullAccess,
                isAdmin
              );
              const prog = lesen1ProgressMap[ex.id];

              return (
                <div
                  key={ex.id}
                  data-testid={`b1-lesen1-card-${ex.exerciseNumber}`}
                  className={`relative overflow-hidden rounded-2xl border p-4 flex flex-col justify-between gap-3.5 transition-all ${
                    unlocked
                      ? 'border-slate-200 bg-white shadow-xs hover:border-[#0F1B33]/50 hover:shadow-md'
                      : 'border-slate-200 bg-slate-50/90 hover:border-amber-300'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 ${
                      ex.isFreeForGuests
                        ? 'bg-emerald-600'
                        : unlocked
                          ? 'bg-[#0F1B33]'
                          : 'bg-amber-400'
                    }`}
                  />

                  <div className="space-y-2 pt-0.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[11px] font-black uppercase tracking-wide text-[#C81E1E]">
                        {ex.code}
                        {ex.isModifiedVersion ? ' · MOD' : ''}
                      </span>

                      <div className="flex items-center gap-1">
                        {prog && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                              prog.passed
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            <CheckCircle2
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                            <span>{prog.bestCorrect}/5</span>
                          </span>
                        )}

                        {ex.isFreeForGuests ? (
                          <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                            Gratis
                          </span>
                        ) : !unlocked ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-black text-amber-900">
                            <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>Freigabe</span>
                          </span>
                        ) : (
                          <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                            Aktiv
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="font-display text-base font-extrabold text-[#162647] leading-snug">
                      {ex.title}
                    </h3>

                    <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-2">
                      5 Texte · 10 Überschriften (A–J) · 🔊 Audio (de-DE) ·
                      Belegstellen &amp; DE/AR-Erklärung
                    </p>
                  </div>

                  <button
                    type="button"
                    data-testid={`b1-lesen1-open-btn-${ex.exerciseNumber}`}
                    onClick={() => handleOpenLesen1Exercise(ex)}
                    className={`w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                      unlocked
                        ? 'bg-[#0F1B33] hover:bg-[#C81E1E] text-white'
                        : 'bg-white border border-amber-300 text-amber-900 hover:bg-amber-50'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <span>Übung starten</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        <span>Anmelden &amp; freischalten</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* SECTION 1: ACTIVE COMPLETE SETS GRID (SET 01-05) */
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                Vollständige B1-Prüfungssets (Set 01–
                {String(availableCount).padStart(2, '0')})
              </h2>
              <p className="text-xs text-slate-600">
                Jedes Set enthält alle 4 offiziellen Prüfungsteile: Lesen (1–3),
                Sprachbausteine (1–2), Hören (1–3 inkl. Audio &amp; Transkript),
                Schreiben &amp; Sprechen (1–3).
              </p>
            </div>
            {remainingCount > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-600">
                <Award
                  className="h-3.5 w-3.5 text-[#B45309]"
                  aria-hidden="true"
                />
                <span>
                  Ausbaustufe 1/4 · Set 06–{B1_TELC_SPEZIAL_TARGET_TOTAL} folgen
                  schrittweise
                </span>
              </span>
            )}
          </div>

          <div
            data-testid="b1-spezial-sets-grid"
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {B1_TELC_SPEZIAL_SETS.map((setItem) => {
              const unlocked = isB1TelcSpezialSetUnlocked(
                setItem.setNumber,
                hasFullAccess,
                isAdmin
              );
              const prog = progressMap[setItem.id];

              return (
                <div
                  key={setItem.id}
                  data-testid={`b1-spezial-card-${setItem.setNumber}`}
                  className={`relative overflow-hidden rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                    unlocked
                      ? 'border-slate-200 bg-white shadow-xs hover:border-[#0F1B33]/50 hover:shadow-md'
                      : 'border-slate-200 bg-slate-50/90 hover:border-amber-300'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 ${
                      setItem.isFreeForGuests
                        ? 'bg-emerald-600'
                        : unlocked
                          ? 'bg-[#0F1B33]'
                          : 'bg-amber-400'
                    }`}
                  />

                  <div className="space-y-2.5 pt-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
                        {setItem.code} · {setItem.themeTag}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {prog && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-black ${
                              prog.passed
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            <CheckCircle2
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                            <span>{prog.bestPercent}%</span>
                          </span>
                        )}

                        {setItem.isFreeForGuests ? (
                          <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                            Gratis für Gäste
                          </span>
                        ) : !unlocked ? (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            <span>Freigabe nach Bestätigung</span>
                          </span>
                        ) : (
                          <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                            Freigeschaltet
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-base sm:text-lg font-extrabold text-[#162647] leading-snug">
                        {setItem.titleDe}
                      </h3>
                      <p
                        dir="rtl"
                        className="text-xs font-semibold text-slate-500 mt-0.5"
                      >
                        {setItem.titleAr}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold text-slate-700">
                      <span className="rounded-md bg-slate-100 border border-slate-200/80 px-2 py-0.5">
                        Lesen 1–3 (75 Pkt.)
                      </span>
                      <span className="rounded-md bg-slate-100 border border-slate-200/80 px-2 py-0.5">
                        SB 1–2 (30 Pkt.)
                      </span>
                      <span className="rounded-md bg-slate-100 border border-slate-200/80 px-2 py-0.5">
                        Hören 1–3 (75 Pkt.)
                      </span>
                      <span className="rounded-md bg-slate-100 border border-slate-200/80 px-2 py-0.5">
                        Schreiben &amp; Sprechen
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    data-testid={`b1-spezial-open-btn-${setItem.setNumber}`}
                    onClick={() => handleOpenSet(setItem, 'lesen-1')}
                    className={`w-full h-10 inline-flex items-center justify-center gap-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                      unlocked
                        ? 'bg-[#0F1B33] hover:bg-[#C81E1E] text-white'
                        : 'bg-white border border-amber-300 text-amber-900 hover:bg-amber-50'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <span>Komplettes B1-Set starten</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Anmelden &amp; freischalten</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
