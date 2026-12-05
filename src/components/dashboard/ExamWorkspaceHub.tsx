import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Headphones,
  MessageCircle,
  PenLine,
  Puzzle,
} from 'lucide-react';
import { useMemo } from 'react';
import type { Exercise } from '../../types/exam';
import type { ExamCenterProvider } from '../../types/examCenter';
import type { EntryHubLevel } from '../../utils/levelHubCatalog';
import {
  buildSkillExerciseCards,
  getProviderShortName,
  type SkillExerciseCard,
  type SkillSubpageId,
} from '../../utils/skillSubpageLogic';
import { SkillLibraryView } from './SkillLibraryView';

interface ExamWorkspaceHubProps {
  level: EntryHubLevel;
  provider: ExamCenterProvider;
  activeSkill: SkillSubpageId | null;
  exercises: Exercise[];
  hasFullAccess: boolean;
  onSelectSkill: (skill: SkillSubpageId | null) => void;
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
  titleDe: string;
  subtitleDe: string;
  subtitleAr: string;
  accentTop: string;
  iconBox: string;
  Icon: typeof Headphones;
}[] = [
  {
    id: 'hoeren',
    titleDe: 'Hören',
    subtitleDe: 'Audio-Player, Transkript & direkte Auswertung',
    subtitleAr: 'فهم المسموع مع الصوت والنص والتصحيح',
    accentTop: 'bg-[#C81E1E]',
    iconBox: 'bg-[#FEF2F2] text-[#C81E1E] border-rose-200/80',
    Icon: Headphones,
  },
  {
    id: 'lesen',
    titleDe: 'Lesen',
    subtitleDe: 'Texte, Markier-Stift, Bedeutungen & Timer',
    subtitleAr: 'فهم المقروء مع التظليل ومعاني الكلمات',
    accentTop: 'bg-[#162647]',
    iconBox: 'bg-[#EFF6FF] text-[#162647] border-blue-200/70',
    Icon: BookOpen,
  },
  {
    id: 'sprachbausteine',
    titleDe: 'Lückentexte / Sprachbausteine',
    subtitleDe: 'Grammatik- & Wortschatzlücken im Prüfungskontext',
    subtitleAr: 'ملء الفراغات والقواعد في سياق الامتحان',
    accentTop: 'bg-[#4F46E5]',
    iconBox: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    Icon: Puzzle,
  },
  {
    id: 'schreiben',
    titleDe: 'Schreiben',
    subtitleDe: 'Formulare, E-Mails, Briefe, Leitpunkte & Musterlösung',
    subtitleAr: 'التعبير الكتابي مع النقاط المطلوبة والحل النموذجي',
    accentTop: 'bg-[#D97706]',
    iconBox: 'bg-[#FFFBEB] text-[#B45309] border-amber-200/80',
    Icon: PenLine,
  },
  {
    id: 'sprechen',
    titleDe: 'Sprechen',
    subtitleDe: 'Themenkarten, Redemittel & Beispiel-Dialoge',
    subtitleAr: 'الامتحان الشفوي مع عبارات جاهزة وحوارات نموذجية',
    accentTop: 'bg-emerald-600',
    iconBox: 'bg-[#ECFDF5] text-emerald-700 border-emerald-200/80',
    Icon: MessageCircle,
  },
  {
    id: 'komplett',
    titleDe: 'Komplette Prüfungen (Modelltests)',
    subtitleDe: 'Originalnahe Modelltests mit allen Prüfungsteilen',
    subtitleAr: 'نماذج امتحانات كاملة بجميع الأقسام والتقييم',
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
  onSelectSkill,
  onChangeLevel,
  onChangeProvider,
  onBackToProviders,
  onBackHome,
  onStartCard,
  onUnlockRequest,
  onOpenFullExamCenter,
}: ExamWorkspaceHubProps) {
  const providerLabel = getProviderShortName(provider);

  const countsBySkill = useMemo(() => {
    const counts: Record<SkillSubpageId, number> = {
      hoeren: buildSkillExerciseCards(exercises, level, 'hoeren', 'all', provider).length,
      lesen: buildSkillExerciseCards(exercises, level, 'lesen', 'all', provider).length,
      sprachbausteine: buildSkillExerciseCards(exercises, level, 'sprachbausteine', 'all', provider)
        .length,
      schreiben: buildSkillExerciseCards(exercises, level, 'schreiben', 'all', provider).length,
      sprechen: buildSkillExerciseCards(exercises, level, 'sprechen', 'all', provider).length,
      komplett: buildSkillExerciseCards(exercises, level, 'komplett', 'all', provider).length,
    };
    return counts;
  }, [exercises, level, provider]);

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
                {level} – Prüfungsvorbereitung
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                Alle 6 Prüfungsteile für {providerLabel} {level} auf einen Blick — 1. Übung je Bereich frei testbar.
              </p>
            </div>

            <button
              type="button"
              data-testid="exam-open-full-simulator-btn"
              onClick={onOpenFullExamCenter}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 hover:bg-slate-100 px-4 text-xs font-extrabold text-[#162647] transition-colors cursor-pointer whitespace-nowrap"
            >
              <GraduationCap className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
              <span>Komplettes {providerLabel} {level} Prüfungszentrum</span>
            </button>
          </div>
        )}
      </div>

      {/* EITHER THE SELECTED SKILL LIBRARY OR THE 6 EXAM SECTION CARDS */}
      {activeSkill !== null ? (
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
        <div
          data-testid="exam-6-tiles-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {EXAM_SECTIONS.map((sec) => {
            const Icon = sec.Icon;
            const count = countsBySkill[sec.id];
            return (
              <button
                key={sec.id}
                type="button"
                data-testid={`exam-tile-${sec.id}`}
                onClick={() => onSelectSkill(sec.id)}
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
                    <span className="text-xs font-extrabold text-slate-400 tabular-nums">
                      {count} {sec.id === 'komplett' ? 'Modelltests' : 'Übungen'}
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
      )}
    </section>
  );
}
