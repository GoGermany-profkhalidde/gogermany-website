import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  MessageCircle,
  Pause,
  PenLine,
  Play,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { LOGO_SRC } from '../BrandLogo';
import { TELC_A2_OFFICIAL_SETS } from '../../data/telcA2OfficialCatalog';
import type {
  TelcA2OfficialAnswerState,
  TelcA2OfficialSectionId,
  TelcA2OfficialSet,
} from '../../types/telcA2Official';
import {
  canOpenTelcA2OfficialSet,
  createEmptyTelcA2AnswerState,
  pickRandomTelcA2OfficialSet,
  scoreTelcA2OfficialSet,
  stopGermanSpeech,
} from '../../utils/telcA2OfficialLogic';
import {
  canUseRandomSetButton,
  isIndexLockedByFlags,
} from '../../utils/freemiumAccessLogic';
import { TelcA2HoerenSection } from './TelcA2HoerenSection';
import { TelcA2LesenSection } from './TelcA2LesenSection';
import { TelcA2SchreibenSection } from './TelcA2SchreibenSection';
import { TelcA2SprechenSection } from './TelcA2SprechenSection';

export interface TelcA2OfficialWorkspaceProps {
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onRequestUnlock: (areaLabel?: string) => void;
  /** Optional initial set number to open immediately (e.g. for direct preview/testing) */
  initialOpenSetNumber?: number | null;
  onBackFromStandalone?: () => void;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(Math.max(0, seconds) / 60);
  const s = Math.max(0, seconds) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function TelcA2OfficialWorkspace({
  hasFullAccess,
  isAdmin = false,
  onRequestUnlock,
  initialOpenSetNumber = null,
  onBackFromStandalone,
}: TelcA2OfficialWorkspaceProps) {
  const [activeSet, setActiveSet] = useState<TelcA2OfficialSet | null>(() => {
    if (!initialOpenSetNumber) return null;
    const found = TELC_A2_OFFICIAL_SETS.find((s) => s.setNumber === initialOpenSetNumber);
    if (!found) return null;
    return canOpenTelcA2OfficialSet(found.setNumber, hasFullAccess, isAdmin) ? found : null;
  });

  const [activeSection, setActiveSection] = useState<TelcA2OfficialSectionId>('hoeren');
  const [answersBySet, setAnswersBySet] = useState<Record<string, TelcA2OfficialAnswerState>>({});
  const [checkedHoerenBySet, setCheckedHoerenBySet] = useState<Record<string, boolean>>({});
  const [checkedLesenBySet, setCheckedLesenBySet] = useState<Record<string, boolean>>({});
  const [checkedSchreibenT1BySet, setCheckedSchreibenT1BySet] = useState<Record<string, boolean>>({});

  // Optional 70-minute written exam countdown timer
  const [timerSeconds, setTimerSeconds] = useState(70 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    return () => {
      stopGermanSpeech();
    };
  }, [activeSet?.id, activeSection]);

  const openSet = (set: TelcA2OfficialSet, targetSection: TelcA2OfficialSectionId = 'hoeren') => {
    const locked =
      isIndexLockedByFlags('telc-a2', set.setNumber - 1, hasFullAccess, isAdmin) ||
      !canOpenTelcA2OfficialSet(set.setNumber, hasFullAccess, isAdmin);
    if (locked) {
      onRequestUnlock(`telc Deutsch A2 (Start Deutsch 2) · ${set.titleDe}`);
      return;
    }
    stopGermanSpeech();
    setActiveSet(set);
    setActiveSection(targetSection);
    setTimerSeconds(set.writtenMinutes * 60);
    setTimerRunning(false);
  };

  const handlePickRandomSet = () => {
    if (!canUseRandomSetButton(hasFullAccess, isAdmin)) {
      onRequestUnlock('telc Deutsch A2 · 🎲 Zufälliges Set (ab Set 02)');
      return;
    }
    const picked = pickRandomTelcA2OfficialSet(TELC_A2_OFFICIAL_SETS, activeSet?.id ?? null);
    if (picked) {
      openSet(picked, activeSet ? activeSection : 'hoeren');
    }
  };

  const currentAnswerState: TelcA2OfficialAnswerState = useMemo(() => {
    if (!activeSet) return createEmptyTelcA2AnswerState();
    return answersBySet[activeSet.id] ?? createEmptyTelcA2AnswerState();
  }, [activeSet, answersBySet]);

  const updateCurrentAnswers = (
    updater: (prev: TelcA2OfficialAnswerState) => TelcA2OfficialAnswerState
  ) => {
    if (!activeSet) return;
    setAnswersBySet((prev) => ({
      ...prev,
      [activeSet.id]: updater(prev[activeSet.id] ?? createEmptyTelcA2AnswerState()),
    }));
  };

  const scoreSummary = useMemo(() => {
    if (!activeSet) return null;
    return scoreTelcA2OfficialSet(activeSet, currentAnswerState);
  }, [activeSet, currentAnswerState]);

  /* ==========================================================================
   * VIEW 1: SET 01–05 OVERVIEW CARDS (embedded cleanly in telc Deutsch A2)
   * ======================================================================== */
  if (!activeSet) {
    return (
      <section
        data-testid="telc-a2-official-sets-section"
        className="rounded-2xl border-2 border-[#C81E1E]/25 bg-white p-5 sm:p-6 shadow-[0_6px_24px_rgba(15,27,51,0.06)] space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <img
              src={LOGO_SRC}
              alt="GoGermany – Deutsch lernen mit Prof. Khalid"
              data-testid="telc-a2-overview-top-logo"
              className="h-12 w-12 rounded-full object-cover ring-2 ring-[#b45309] shadow-xs shrink-0 mt-0.5"
            />
            <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-white">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Offizielle Modellprüfungen · Set 01 bis Set{' '}
                  {String(TELC_A2_OFFICIAL_SETS.length).padStart(2, '0')}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Set 01 gratis für Gäste · Set 02–
                  {String(TELC_A2_OFFICIAL_SETS.length).padStart(2, '0')} nach Freigabe
                </span>
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647]">
              telc Deutsch A2 (Start Deutsch 2) — {TELC_A2_OFFICIAL_SETS.length} komplette Modellprüfungen
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Exaktes offizielles Format: <strong>70 Min. schriftlich</strong> (20 Min. Hören + 50 Min. Lesen &amp; Schreiben) + <strong>15 Min. mündlich</strong> · <strong>60 Punkte</strong> (je 15 Pkt.) · mit de-DE-Audio, Belegstellen-Markierung &amp; Erklärungen auf Deutsch &amp; Arabisch.
            </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="telc-a2-official-random-btn"
            onClick={handlePickRandomSet}
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-4 py-3 text-left text-[#0B1426] shadow-xs transition-colors cursor-pointer self-start lg:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162647]"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-xs sm:text-sm font-black whitespace-nowrap">
                🎲 Zufälliges Set
              </span>
              <span className="text-[11px] font-bold text-[#0B1426]/80 whitespace-nowrap">
                Alle {TELC_A2_OFFICIAL_SETS.length} Modellprüfungen (Set 01–
                {String(TELC_A2_OFFICIAL_SETS.length).padStart(2, '0')}) ·{' '}
                <bdi dir="rtl">عشوائي</bdi>
              </span>
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {TELC_A2_OFFICIAL_SETS.map((set) => {
            const unlocked = canOpenTelcA2OfficialSet(set.setNumber, hasFullAccess, isAdmin);
            return (
              <div
                key={set.id}
                data-testid={`telc-a2-official-card-${set.setNumber}`}
                className={`relative overflow-hidden rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                  unlocked
                    ? 'border-slate-200 bg-white shadow-xs hover:border-[#C81E1E]/60 hover:shadow-md'
                    : 'border-slate-200 bg-slate-50/85 hover:border-amber-300'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 ${
                    set.isFreeForGuests
                      ? 'bg-emerald-600'
                      : unlocked
                        ? 'bg-[#162647]'
                        : 'bg-amber-400'
                  }`}
                />

                <div className="space-y-2.5 pt-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
                      Set {String(set.setNumber).padStart(2, '0')} · {set.wegweiserTheme}
                    </span>
                    {set.isFreeForGuests ? (
                      <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                        Gratis für Gäste
                      </span>
                    ) : !unlocked ? (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        <span>Vollzugang</span>
                      </span>
                    ) : (
                      <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                        Freigeschaltet
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#162647] leading-snug">
                      {set.titleDe}
                    </h3>
                    <p dir="rtl" className="text-xs font-semibold text-slate-500 mt-0.5">
                      {set.themeAr}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['Hören 15 Pkt.', 'Lesen 15 Pkt.', 'Schreiben 15 Pkt.', 'Sprechen 15 Pkt.'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 border border-slate-200/80 px-2 py-0.5 text-[10px] font-bold text-slate-700"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  data-testid={`telc-a2-official-open-btn-${set.setNumber}`}
                  onClick={() => openSet(set, 'hoeren')}
                  className={`w-full h-10 inline-flex items-center justify-center gap-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    unlocked
                      ? 'bg-[#162647] hover:bg-[#C81E1E] text-white'
                      : 'bg-white border border-amber-300 text-amber-900 hover:bg-amber-50'
                  }`}
                >
                  {unlocked ? (
                    <>
                      <span>Komplette Prüfung starten (60 Pkt.)</span>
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
      </section>
    );
  }

  /* ==========================================================================
   * VIEW 2: ACTIVE 4-PART INTERACTIVE EXAM RUNNER
   * ======================================================================== */
  const sectionTabs: Array<{
    id: TelcA2OfficialSectionId;
    label: string;
    points: string;
    Icon: typeof Headphones;
  }> = [
    {
      id: 'hoeren',
      label: '1. Hören',
      points: `${scoreSummary?.hoeren.earned ?? 0}/15`,
      Icon: Headphones,
    },
    {
      id: 'lesen',
      label: '2. Lesen',
      points: `${scoreSummary?.lesen.earned ?? 0}/15`,
      Icon: BookOpen,
    },
    {
      id: 'schreiben',
      label: '3. Schreiben',
      points: `${scoreSummary?.schreiben.earned ?? 0}/15`,
      Icon: PenLine,
    },
    {
      id: 'sprechen',
      label: '4. Sprechen',
      points: `${scoreSummary?.sprechen.earned ?? 0}/15`,
      Icon: MessageCircle,
    },
  ];

  return (
    <div className="space-y-5" data-testid="telc-a2-official-runner">
      {/* Top Runner Header + Set Switcher + 70-Min Timer + 60-Point Live Score */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <div className="bg-gradient-to-r from-[#0F1B33] via-[#162647] to-[#1D325C] px-5 py-4 text-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              data-testid="telc-a2-official-back-btn"
              onClick={() => {
                stopGermanSpeech();
                if (onBackFromStandalone) {
                  onBackFromStandalone();
                } else {
                  setActiveSet(null);
                }
              }}
              className="inline-flex h-9 w-fit items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 px-3 text-xs font-extrabold text-white cursor-pointer shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Übersicht</span>
            </button>
            <img
              src={LOGO_SRC}
              alt="GoGermany – Deutsch lernen mit Prof. Khalid"
              data-testid="telc-a2-runner-top-logo"
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[#FBBF24] shrink-0"
            />
            <div className="min-w-0">
              <div className="text-[11px] font-black uppercase tracking-wider text-[#FBBF24]">
                telc Deutsch A2 (Start Deutsch 2) · {activeSet.code}
              </div>
              <h1 className="text-base sm:text-lg font-extrabold leading-snug">
                {activeSet.titleDe}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* 70-Min Written Timer */}
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-mono font-bold tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{formatTimer(timerSeconds)}</span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                aria-label={timerRunning ? 'Timer pausieren' : '70-Minuten-Timer starten'}
                className="rounded-md bg-white/15 hover:bg-white/25 px-1.5 py-0.5 text-[10px] font-sans font-extrabold cursor-pointer"
              >
                {timerRunning ? (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Play className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Total 60-Point Live Score Badge */}
            {scoreSummary && (
              <div
                data-testid="telc-a2-total-score"
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold tabular-nums ${
                  scoreSummary.passed
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white/15 text-white border border-white/20'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {scoreSummary.totalPoints} / 60 Pkt. ({scoreSummary.percentage}%) ·{' '}
                  {scoreSummary.passed ? 'Bestanden' : 'Ab 36 Pkt.'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Quick Set Switcher Bar (Set 01–20 + Zufälliges Set) */}
        <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mr-1">
              Prüfungssatz ({TELC_A2_OFFICIAL_SETS.length}):
            </span>
            <button
              type="button"
              data-testid="telc-a2-official-runner-random-btn"
              onClick={handlePickRandomSet}
              className="inline-flex items-center gap-1 rounded-lg bg-[#FBBF24] hover:bg-amber-300 px-2.5 py-1 text-xs font-black text-[#0B1426] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="h-3 w-3" aria-hidden="true" />
              <span>🎲 Zufälliges Set</span>
            </button>
            {TELC_A2_OFFICIAL_SETS.map((set) => {
              const unlocked = canOpenTelcA2OfficialSet(set.setNumber, hasFullAccess, isAdmin);
              const isCurrent = set.id === activeSet.id;
              return (
                <button
                  key={set.id}
                  type="button"
                  onClick={() => openSet(set, activeSection)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                    isCurrent
                      ? 'bg-[#C81E1E] text-white'
                      : unlocked
                        ? 'bg-white border border-slate-200 text-slate-700 hover:border-[#162647]'
                        : 'bg-amber-50 border border-amber-200 text-amber-900 hover:bg-amber-100'
                  }`}
                >
                  {!unlocked && <Lock className="h-3 w-3" aria-hidden="true" />}
                  <span>
                    Set {String(set.setNumber).padStart(2, '0')} · {set.wegweiserTheme}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Official Exam Part Tabs */}
        <nav
          aria-label="telc Deutsch A2 Prüfungsteile"
          className="px-4 py-2.5 bg-white grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2"
        >
          {sectionTabs.map((tab) => {
            const Icon = tab.Icon;
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`telc-a2-section-tab-${tab.id}`}
                onClick={() => setActiveSection(tab.id)}
                className={`inline-flex h-10 items-center justify-between sm:justify-start gap-1.5 sm:gap-2 rounded-xl px-3 sm:px-4 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#162647] text-white shadow-xs'
                    : 'bg-slate-100 text-[#162647] hover:bg-slate-200'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${active ? 'text-[#FBBF24]' : 'text-[#C81E1E]'}`}
                    aria-hidden="true"
                  />
                  <span>{tab.label}</span>
                </span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] font-mono font-bold tabular-nums ${
                    active ? 'bg-white/15 text-white' : 'bg-white text-slate-600'
                  }`}
                >
                  {tab.points}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Active Section Content */}
      {activeSection === 'hoeren' && (
        <TelcA2HoerenSection
          hoeren={activeSet.hoeren}
          answersT1={currentAnswerState.hoerenT1}
          answersT2={currentAnswerState.hoerenT2}
          answersT3={currentAnswerState.hoerenT3}
          checked={Boolean(checkedHoerenBySet[activeSet.id])}
          onChangeT1={(num, val) =>
            updateCurrentAnswers((p) => ({ ...p, hoerenT1: { ...p.hoerenT1, [num]: val } }))
          }
          onChangeT2={(num, key) =>
            updateCurrentAnswers((p) => ({ ...p, hoerenT2: { ...p.hoerenT2, [num]: key } }))
          }
          onChangeT3={(num, key) =>
            updateCurrentAnswers((p) => ({ ...p, hoerenT3: { ...p.hoerenT3, [num]: key } }))
          }
          onCheck={() =>
            setCheckedHoerenBySet((prev) => ({ ...prev, [activeSet.id]: true }))
          }
          onReset={() => {
            setCheckedHoerenBySet((prev) => ({ ...prev, [activeSet.id]: false }));
            updateCurrentAnswers((p) => ({
              ...p,
              hoerenT1: {},
              hoerenT2: {},
              hoerenT3: {},
            }));
          }}
        />
      )}

      {activeSection === 'lesen' && (
        <TelcA2LesenSection
          lesen={activeSet.lesen}
          answersT1={currentAnswerState.lesenT1}
          answersT2={currentAnswerState.lesenT2}
          answersT3={currentAnswerState.lesenT3}
          checked={Boolean(checkedLesenBySet[activeSet.id])}
          onChangeT1={(num, key) =>
            updateCurrentAnswers((p) => ({ ...p, lesenT1: { ...p.lesenT1, [num]: key } }))
          }
          onChangeT2={(num, key) =>
            updateCurrentAnswers((p) => ({ ...p, lesenT2: { ...p.lesenT2, [num]: key } }))
          }
          onChangeT3={(num, key) =>
            updateCurrentAnswers((p) => ({ ...p, lesenT3: { ...p.lesenT3, [num]: key } }))
          }
          onCheck={() =>
            setCheckedLesenBySet((prev) => ({ ...prev, [activeSet.id]: true }))
          }
          onReset={() => {
            setCheckedLesenBySet((prev) => ({ ...prev, [activeSet.id]: false }));
            updateCurrentAnswers((p) => ({
              ...p,
              lesenT1: {},
              lesenT2: {},
              lesenT3: {},
            }));
          }}
        />
      )}

      {activeSection === 'schreiben' && (
        <TelcA2SchreibenSection
          schreiben={activeSet.schreiben}
          answersT1={currentAnswerState.schreibenT1}
          draftT2={currentAnswerState.schreibenT2Draft}
          checklistT2={currentAnswerState.schreibenT2Checklist}
          checkedT1={Boolean(checkedSchreibenT1BySet[activeSet.id])}
          onChangeT1={(num, val) =>
            updateCurrentAnswers((p) => ({
              ...p,
              schreibenT1: { ...p.schreibenT1, [num]: val },
            }))
          }
          onChangeDraftT2={(val) =>
            updateCurrentAnswers((p) => ({ ...p, schreibenT2Draft: val }))
          }
          onToggleChecklistT2={(idx) =>
            updateCurrentAnswers((p) => {
              const next: [boolean, boolean, boolean] = [...p.schreibenT2Checklist];
              next[idx] = !next[idx];
              return { ...p, schreibenT2Checklist: next };
            })
          }
          onCheckT1={() =>
            setCheckedSchreibenT1BySet((prev) => ({ ...prev, [activeSet.id]: true }))
          }
          onReset={() => {
            setCheckedSchreibenT1BySet((prev) => ({ ...prev, [activeSet.id]: false }));
            updateCurrentAnswers((p) => ({ ...p, schreibenT1: {} }));
          }}
        />
      )}

      {activeSection === 'sprechen' && (
        <TelcA2SprechenSection
          sprechen={activeSet.sprechen}
          selfScore={currentAnswerState.sprechenSelfScore}
          onChangeSelfScore={(score) =>
            updateCurrentAnswers((p) => ({ ...p, sprechenSelfScore: score }))
          }
        />
      )}
    </div>
  );
}
