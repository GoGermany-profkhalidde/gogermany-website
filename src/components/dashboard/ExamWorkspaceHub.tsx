import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Headphones,
  Lock,
  MessageCircle,
  PenLine,
  Puzzle,
} from 'lucide-react';
import {
  GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS,
  GOGERMANY_TELC_B2_KOMPLETTPAKET_META,
  TELC_B2_OFFICIAL_EXAMS,
} from '../../data/telcB2OfficialCatalog';
import type { Exercise } from '../../types/exam';
import type { ExamCenterProvider } from '../../types/examCenter';
import type { TelcB2SubtestTabId } from '../../types/telcB2Official';
import type { UnifiedExamTabId } from '../../types/unifiedExamTraining';
import type { EntryHubLevel } from '../../utils/levelHubCatalog';
import {
  getProviderShortName,
  type SkillExerciseCard,
  type SkillSubpageId,
} from '../../utils/skillSubpageLogic';
import type {
  TelcB2LesenTeil1ProgressMap,
  TelcB2LesenTeil1Topic,
} from '../../types/telcB2LesenTeil1';
import {
  calculateTelcB2LesenTeil1Stats,
  pickMixedTelcB2LesenTeil1Topic,
  TELC_B2_LESEN_TEIL1_TOPICS,
} from '../../utils/telcB2LesenTeil1Logic';
import { getOfficialExamDurationMinutes } from '../../utils/unifiedExamTrainingLogic';
import { TelcB2LesenTeil1GridView } from '../telcB2Official/TelcB2LesenTeil1GridView';
import { SkillLibraryView } from './SkillLibraryView';

interface ExamWorkspaceHubProps {
  level: EntryHubLevel;
  provider: ExamCenterProvider;
  activeSkill: SkillSubpageId | null;
  exercises: Exercise[];
  hasFullAccess: boolean;
  isAdmin?: boolean;
  telcB2LesenT1Progress?: TelcB2LesenTeil1ProgressMap;
  onSelectSkill: (skill: SkillSubpageId | null) => void;
  onOpenUnifiedTrainer: (tab: UnifiedExamTabId) => void;
  onOpenTelcB2Official?: (
    examIdOrNumber: string | (1 | 2 | 3 | 4 | 5 | 6),
    initialTab?: TelcB2SubtestTabId
  ) => void;
  onOpenTelcB2LesenT1Topic?: (
    topic: TelcB2LesenTeil1Topic,
    isMixed?: boolean
  ) => void;
  onUnlockTelcB2LesenT1Topic?: (topic: TelcB2LesenTeil1Topic) => void;
  onChangeLevel: (level: EntryHubLevel) => void;
  onChangeProvider: (provider: ExamCenterProvider) => void;
  onBackToProviders: () => void;
  onBackHome: () => void;
  onStartCard: (card: SkillExerciseCard) => void;
  onUnlockRequest: (card: SkillExerciseCard) => void;
  onOpenFullExamCenter: () => void;
}

const LEVELS: EntryHubLevel[] = ['A1', 'A2', 'B1', 'B2'];
const PROVIDERS: { id: ExamCenterProvider; label: string }[] = [
  { id: 'telc', label: 'TELC' },
  { id: 'goethe', label: 'Goethe' },
  { id: 'oesd', label: 'ÖSD' },
];

const EXAM_SECTIONS: {
  id: SkillSubpageId;
  unifiedTab: UnifiedExamTabId;
  titleDe: string;
  subtitleDe: string;
  subtitleAr: string;
  accentTop: string;
  iconBox: string;
  Icon: typeof Headphones;
  telcOnly?: boolean;
}[] = [
  {
    id: 'lesen',
    unifiedTab: 'lesen',
    titleDe: 'Lesen',
    subtitleDe: 'Split-Screen Texte, Klick-Übersetzung, Merkliste & Timer',
    subtitleAr: 'فهم المقروء مع الترجمة الفورية وقائمة المفردات',
    accentTop: 'bg-[#162647]',
    iconBox: 'bg-[#EFF6FF] text-[#162647] border-blue-200/70',
    Icon: BookOpen,
  },
  {
    id: 'sprachbausteine',
    unifiedTab: 'sprachbausteine',
    titleDe: 'Sprachbausteine',
    subtitleDe: 'Grammatik- & Wortschatzlücken direkt im TELC-Split-Screen',
    subtitleAr: 'ملء الفراغات والقواعد في سياق امتحان TELC',
    accentTop: 'bg-[#4F46E5]',
    iconBox: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    Icon: Puzzle,
    telcOnly: true,
  },
  {
    id: 'hoeren',
    unifiedTab: 'hoeren',
    titleDe: 'Hören',
    subtitleDe: 'Audio-Player (0.8x / 1.0x), Zeitleiste & Transkript nach Auswertung',
    subtitleAr: 'فهم المسموع مع مشغل الصوت والنص بعد التصحيح',
    accentTop: 'bg-[#C81E1E]',
    iconBox: 'bg-[#FEF2F2] text-[#C81E1E] border-rose-200/80',
    Icon: Headphones,
  },
  {
    id: 'schreiben',
    unifiedTab: 'schreiben',
    titleDe: 'Schreiben',
    subtitleDe: 'Inhaltspunkte-Checkliste, Wortzähler, Redemittel & KI-Korrektur',
    subtitleAr: 'التعبير الكتابي مع عداد الكلمات والتصحيح الفوري والحل النموذجي',
    accentTop: 'bg-[#D97706]',
    iconBox: 'bg-[#FFFBEB] text-[#B45309] border-amber-200/80',
    Icon: PenLine,
  },
  {
    id: 'sprechen',
    unifiedTab: 'sprechen',
    titleDe: 'Sprechen',
    subtitleDe: 'Teil 1–3 Aufgabenblatt, Leitfragen, Redemittel & Musterdialoge',
    subtitleAr: 'الامتحان الشفوي بالأقسام الثلاثة وعبارات جاهزة وحوارات نموذجية',
    accentTop: 'bg-emerald-600',
    iconBox: 'bg-[#ECFDF5] text-emerald-700 border-emerald-200/80',
    Icon: MessageCircle,
  },
  {
    id: 'komplett',
    unifiedTab: 'lesen',
    titleDe: 'Komplette Prüfungssets (15 Themen)',
    subtitleDe: 'Alle Prüfungsteile vereint mit offiziellem Prüfungs-Timer',
    subtitleAr: '15 مجموعة امتحانات كاملة بجميع الأقسام والمؤقت الرسمي',
    accentTop: 'bg-gradient-to-r from-[#162647] via-[#C81E1E] to-[#D97706]',
    iconBox: 'bg-[#162647] text-[#FBBF24] border-[#162647]',
    Icon: FileCheck2,
  },
];

export function ExamWorkspaceHub({
  level,
  provider,
  activeSkill,
  exercises,
  hasFullAccess,
  isAdmin = false,
  telcB2LesenT1Progress = {},
  onSelectSkill,
  onOpenUnifiedTrainer,
  onOpenTelcB2Official,
  onOpenTelcB2LesenT1Topic,
  onUnlockTelcB2LesenT1Topic,
  onChangeLevel,
  onChangeProvider,
  onBackToProviders,
  onBackHome,
  onStartCard,
  onUnlockRequest,
  onOpenFullExamCenter,
}: ExamWorkspaceHubProps) {
  const providerLabel = getProviderShortName(provider);
  const officialMinutes = getOfficialExamDurationMinutes(provider, level);
  const isOfficialTelcB2 =
    provider === 'telc' && level === 'B2' && Boolean(onOpenTelcB2Official);
  const lesenT1Stats = calculateTelcB2LesenTeil1Stats(
    TELC_B2_LESEN_TEIL1_TOPICS,
    telcB2LesenT1Progress
  );
  const handleStartMixedLesenT1 = () => {
    if (!onOpenTelcB2LesenT1Topic) return;
    const picked = pickMixedTelcB2LesenTeil1Topic(
      TELC_B2_LESEN_TEIL1_TOPICS,
      telcB2LesenT1Progress,
      hasFullAccess,
      isAdmin
    );
    if (picked) {
      onOpenTelcB2LesenT1Topic(picked, true);
    }
  };
  const visibleSections = EXAM_SECTIONS.filter(
    (sec) => !sec.telcOnly || provider === 'telc'
  );

  const mapSectionToTelcB2Tab = (id: SkillSubpageId): TelcB2SubtestTabId => {
    if (id === 'lesen') return 'leseverstehen';
    if (id === 'sprachbausteine') return 'sprachbausteine';
    if (id === 'hoeren') return 'hoerverstehen';
    if (id === 'schreiben') return 'schreiben';
    if (id === 'sprechen') return 'sprechen';
    return 'leseverstehen';
  };

  return (
    <section
      data-testid={`exam-workspace-${provider}-${level}`}
      className="mx-auto max-w-5xl space-y-5"
    >
      {/* PERSISTENT COMPACT CONTEXT BAR: BREADCRUMB + LEVEL & PROVIDER SWITCHERS */}
      <div className="rounded-2xl border border-slate-200/90 bg-white px-4 py-4 sm:px-6 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-extrabold text-slate-500">
            <button
              type="button"
              data-testid="exam-back-providers-btn"
              onClick={onBackToProviders}
              className="inline-flex items-center gap-1.5 hover:text-[#162647] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Anbieter ändern</span>
            </button>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-[#162647] transition-colors cursor-pointer"
            >
              Startseite
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Level switcher */}
            <div
              role="tablist"
              aria-label="Niveau wechseln"
              className="inline-flex items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/70"
            >
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={level === lvl}
                  data-testid={`exam-switch-level-${lvl}`}
                  onClick={() => onChangeLevel(lvl)}
                  className={`h-8 min-w-[40px] px-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    level === lvl
                      ? 'bg-[#C81E1E] text-white shadow-xs'
                      : 'text-[#162647] hover:bg-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            {/* Provider switcher */}
            <div
              role="tablist"
              aria-label="Anbieter wechseln"
              className="inline-flex items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/70"
            >
              {PROVIDERS.map((prov) => (
                <button
                  key={prov.id}
                  type="button"
                  role="tab"
                  aria-selected={provider === prov.id}
                  data-testid={`exam-switch-provider-${prov.id}`}
                  onClick={() => onChangeProvider(prov.id)}
                  className={`h-8 px-2.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    provider === prov.id
                      ? 'bg-[#162647] text-white shadow-xs'
                      : 'text-[#162647] hover:bg-white'
                  }`}
                >
                  {prov.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {activeSkill === null && (
          <div className="flex flex-wrap items-end justify-between gap-3 pt-1">
            <div className="space-y-1">
              <h1
                data-testid="exam-workspace-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#162647]"
              >
                <span className={provider === 'telc' ? 'text-[#C81E1E] font-black' : ''}>
                  {providerLabel}
                </span>{' '}
                {level} – Prüfungstraining
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                {isOfficialTelcB2
                  ? 'Offizielles telc Deutsch B2 Prüfungsmodell (S10/S30) · 6 komplette Modellprüfungen (300 Pkt. · 60 %-Bestehensgrenze) · B2 Prüfung 1 kostenlos.'
                  : `15 realistische Prüfungsthemen im einheitlichen Split-Screen-Layout · Offizielle Prüfungszeit: ${officialMinutes}:00 Min. · Set 1 kostenlos testbar.`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="exam-start-unified-btn"
                onClick={() =>
                  isOfficialTelcB2 && onOpenTelcB2Official
                    ? onOpenTelcB2Official(
                        GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS[0]?.id ?? 1,
                        'leseverstehen'
                      )
                    : onOpenUnifiedTrainer('lesen')
                }
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isOfficialTelcB2
                    ? 'Komplettpaket · Prüfung 1 starten'
                    : 'Split-Screen Training starten'}
                </span>
              </button>

              <button
                type="button"
                data-testid="exam-open-full-simulator-btn"
                onClick={onOpenFullExamCenter}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 hover:bg-slate-100 px-4 text-xs font-extrabold text-[#162647] transition-colors cursor-pointer whitespace-nowrap"
              >
                <GraduationCap className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                <span>Klassisches {providerLabel} {level} Archiv</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* EITHER TELC B2 LESEN TEIL 1 (46 THEMEN), SELECTED SKILL LIBRARY, OR THE UNIFIED EXAM SECTION CARDS */}
      {activeSkill === 'lesen' &&
      isOfficialTelcB2 &&
      onOpenTelcB2LesenT1Topic &&
      onUnlockTelcB2LesenT1Topic ? (
        <TelcB2LesenTeil1GridView
          progressMap={telcB2LesenT1Progress}
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onBackToTelcB2={() => onSelectSkill(null)}
          onSelectTopic={(topic) => onOpenTelcB2LesenT1Topic(topic, false)}
          onStartMixed={handleStartMixedLesenT1}
          onRequestUnlock={onUnlockTelcB2LesenT1Topic}
          onOpenOfficialLesenParts={
            onOpenTelcB2Official
              ? () => onOpenTelcB2Official(1, 'leseverstehen')
              : undefined
          }
        />
      ) : activeSkill !== null ? (
        <SkillLibraryView
          level={level}
          provider={provider}
          skill={activeSkill}
          exercises={exercises}
          hasFullAccess={hasFullAccess}
          backLabelDe={`Zurück zu ${providerLabel} ${level}`}
          onBackToDashboard={() => onSelectSkill(null)}
          onStartCard={onStartCard}
          onUnlockRequest={onUnlockRequest}
          onOpenFullExamCenter={onOpenFullExamCenter}
        />
      ) : (
        <div className="space-y-6">
          {/* TELC B2 LESEN — TEIL 1 (46 THEMEN-RASTER) FEATURED ENTRY CARD */}
          {isOfficialTelcB2 && onOpenTelcB2LesenT1Topic && (
            <div
              data-testid="telc-b2-lesen-t1-hub-card"
              className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_3px_14px_rgba(15,27,51,0.04)] space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] border border-blue-200/80 text-[#162647]">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
                      <span className="text-[#C81E1E] font-extrabold">TELC B2</span>
                      <span aria-hidden="true">·</span>
                      <span>Max. 5 Punkte pro Übung</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-700 font-extrabold">
                        GESUNDHEIT &amp; Umwelt kostenlos
                      </span>
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                      Lesen — Teil 1 · Alle 46 Themen im Kachel-Raster
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Globalverstehen mit 5 Texten &amp; 10 Überschriften (a–j) im Split-Screen mit
                      Timer und sofortiger Auswertung.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    data-testid="telc-b2-open-lesen-t1-grid-btn"
                    onClick={() => onSelectSkill('lesen')}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#162647] hover:bg-[#1F3560] px-4 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Alle 46 Themen öffnen</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    data-testid="telc-b2-hub-mixed-lesen-t1-btn"
                    onClick={handleStartMixedLesenT1}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span aria-hidden="true">🎲</span>
                    <span>Gemischte Aufgabe</span>
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">Fortschritt Lesen — Teil 1</span>
                  <span className="text-[#162647] font-extrabold tabular-nums">
                    {lesenT1Stats.passedCount} / {lesenT1Stats.totalCount} ·{' '}
                    {lesenT1Stats.percentComplete} %
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 border border-slate-200/70">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                    style={{
                      width: `${Math.max(lesenT1Stats.percentComplete, lesenT1Stats.passedCount > 0 ? 3 : 0)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          )}
          {/* IMPORTED GOGERMANY TELC B2 KOMPLETTPAKET (PROF. KHALID · FIXED JSON DATA FILE) */}
          {isOfficialTelcB2 && onOpenTelcB2Official && (
            <div
              data-testid="telc-b2-komplettpaket-section"
              className="rounded-2xl border-2 border-[#162647]/15 bg-white p-5 sm:p-6 shadow-[0_4px_18px_rgba(15,27,51,0.06)] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#162647] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-[#FBBF24]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.brand} Komplettpaket ·{' '}
                      {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.author}
                    </span>
                  </span>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647] mt-1.5">
                    {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.format} – 4 Komplett-Prüfungen
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Schriftlich max. {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.scoring.writtenMax} Pkt. (mind.{' '}
                    {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.scoring.passWrittenMin}) · Mündlich max.{' '}
                    {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.scoring.oralMax} Pkt. (mind.{' '}
                    {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.scoring.passOralMin}) ={' '}
                    {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.scoring.totalMax} Punkte.
                  </p>
                </div>
                <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                  Prüfung 1 kostenlos · Direkt integriert
                </span>
              </div>

              <div
                data-testid="telc-b2-komplettpaket-grid"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                {GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS.map((ex) => {
                  const locked = !ex.isFreeForGuests && !hasFullAccess;
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      data-testid={`telc-b2-komplettpaket-card-${ex.examNumber}`}
                      onClick={() => onOpenTelcB2Official(ex.id, 'leseverstehen')}
                      className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] hover:bg-white p-4 sm:p-5 text-left hover:border-[#C81E1E]/60 hover:shadow-[0_8px_24px_rgba(15,27,51,0.08)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-1.5 ${
                          ex.isFreeForGuests
                            ? 'bg-emerald-600'
                            : 'bg-gradient-to-r from-[#162647] to-[#C81E1E]'
                        }`}
                      />
                      <div className="space-y-2 pt-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
                            telc Deutsch B2 – Prüfung {ex.examNumber}
                          </span>
                          {ex.isFreeForGuests ? (
                            <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                              Kostenlos
                            </span>
                          ) : locked ? (
                            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900">
                              <Lock className="h-3 w-3" aria-hidden="true" />
                              <span>Konto</span>
                            </span>
                          ) : (
                            <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                              Freigeschaltet
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647] leading-snug">
                          {ex.themeDe}
                        </h3>
                        <p dir="rtl" className="text-xs font-semibold text-slate-500">
                          {ex.themeAr}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
                        <span>Aufgaben 1–60 · Schreiben &amp; Sprechen</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* OFFICIAL TELC B2 (S10/S30) 6 COMPLETE MODEL EXAMS GRID */}
          {isOfficialTelcB2 && onOpenTelcB2Official && (
            <div
              data-testid="telc-b2-6-exams-section"
              className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_3px_14px_rgba(15,27,51,0.04)] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-white">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Offizielles telc Deutsch B2 Modell · S10/S30</span>
                  </span>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647] mt-1.5">
                    6 komplette telc B2 Modellprüfungen (Prüfung 1 – 6)
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Exakte Aufgabenstruktur (1–60) · Leseverstehen (75) · Sprachbausteine (30) ·
                    Hörverstehen (75) · Schreiben (45) · Sprechen (75) = 300 Punkte.
                  </p>
                </div>
                <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                  B2 Prüfung 1 kostenlos für Gäste
                </span>
              </div>

              <div
                data-testid="telc-b2-6-exams-grid"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
              >
                {TELC_B2_OFFICIAL_EXAMS.map((ex) => {
                  const locked = !ex.isFreeForGuests && !hasFullAccess;
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      data-testid={`telc-b2-exam-card-${ex.examNumber}`}
                      onClick={() => onOpenTelcB2Official(ex.id, 'leseverstehen')}
                      className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] hover:bg-white p-4 sm:p-5 text-left hover:border-[#C81E1E]/60 hover:shadow-[0_8px_24px_rgba(15,27,51,0.08)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-1 ${
                          ex.isFreeForGuests ? 'bg-emerald-600' : 'bg-[#162647]'
                        }`}
                      />
                      <div className="space-y-2 pt-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
                            {ex.label}
                          </span>
                          {ex.isFreeForGuests ? (
                            <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                              Kostenlos
                            </span>
                          ) : locked ? (
                            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900">
                              <Lock className="h-3 w-3" aria-hidden="true" />
                              <span>Konto</span>
                            </span>
                          ) : (
                            <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                              Freigeschaltet
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647] leading-snug">
                          {ex.themeDe}
                        </h3>
                        <p dir="rtl" className="text-xs font-semibold text-slate-500">
                          {ex.themeAr}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
                        <span>Alle 5 Subtests · 300 Pkt.</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* SINGLE-PART TRAINER TILES */}
          <div className="space-y-2.5">
            {isOfficialTelcB2 && (
              <h2 className="font-display text-base font-extrabold text-[#162647] px-1">
                Einzelteil-Trainer (direkt im offiziellen telc-B2-Format üben)
              </h2>
            )}
            <div
              data-testid="exam-6-tiles-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {visibleSections.map((sec) => {
                const Icon = sec.Icon;
                const telcB2Meta =
                  sec.id === 'lesen'
                    ? '46 Themen (T1) · T2–3'
                    : sec.id === 'sprachbausteine'
                      ? '30 Pkt. · Teil 1–2'
                      : sec.id === 'hoeren'
                        ? '75 Pkt. · Teil 1–3'
                        : sec.id === 'schreiben'
                          ? '45 Pkt. · Aufgabe A/B'
                          : sec.id === 'sprechen'
                            ? '75 Pkt. · Teil 1–3'
                            : '15 Extra-Sets';
                return (
                  <button
                    key={sec.id}
                    type="button"
                    data-testid={`exam-tile-${sec.id}`}
                    onClick={() => {
                      if (
                        isOfficialTelcB2 &&
                        sec.id === 'lesen' &&
                        onOpenTelcB2LesenT1Topic
                      ) {
                        onSelectSkill('lesen');
                      } else if (
                        isOfficialTelcB2 &&
                        onOpenTelcB2Official &&
                        sec.id !== 'komplett'
                      ) {
                        onOpenTelcB2Official(1, mapSectionToTelcB2Tab(sec.id));
                      } else {
                        onOpenUnifiedTrainer(sec.unifiedTab);
                      }
                    }}
                    className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-left shadow-[0_3px_14px_rgba(15,27,51,0.04)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:-translate-y-0.5 hover:border-[#162647]/40 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1.5 ${sec.accentTop}`}
                    />

                    <div className="space-y-4 pt-1">
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${sec.iconBox}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-extrabold text-slate-500 tabular-nums">
                          {isOfficialTelcB2 ? telcB2Meta : '15 Themen-Sets'}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] leading-snug">
                          {sec.titleDe}
                        </h2>
                        <p className="text-xs text-slate-600 leading-relaxed">{sec.subtitleDe}</p>
                        <p dir="rtl" className="text-xs font-semibold text-slate-500">
                          {sec.subtitleAr}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
                      <span>
                        {providerLabel} {level} öffnen
                      </span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

