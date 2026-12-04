import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Film,
  Gamepad2,
  GraduationCap,
  Landmark,
  Play,
  Volume2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { UserProfile } from '../../types/account';
import type { DeutschlandSectionId } from '../../types/deutschlandCenter';
import type { ExamLevel, Exercise, ExerciseProgress, UiLanguage } from '../../types/exam';
import type { ExamCenterLevel, ExamCenterProvider } from '../../types/examCenter';
import type { GrammarVocabTabId } from '../../types/grammarWorksheets';
import type { LearningCenterLevel } from '../../types/learningCenter';
import type { TelcArchivePartId } from '../../types/telcArchive';
import type { TelcHubTab } from '../../types/telcSimulator';
import type { ExamCenterTabId } from '../examCenter/ExamCenterScreen';
import { canAccessLevel } from '../../utils/examLogic';
import { getEntryLevelTile, type EntryHubLevel } from '../../utils/levelHubCatalog';
import { LevelStudyPlanCard } from './LevelStudyPlanCard';
import { QuickStartTestView } from './QuickStartTestView';
import { StudyPlanHangmanModal } from './StudyPlanHangmanModal';
import type { StudyPlanDay } from '../../utils/studyPlanData';

interface LevelHubViewProps {
  level: EntryHubLevel;
  exercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  currentUser: UserProfile | null;
  lang: UiLanguage;
  onBackToLevels: () => void;
  onSwitchLevel: (level: EntryHubLevel) => void;
  onOpenExamCenter: (options: {
    level: ExamCenterLevel;
    provider?: ExamCenterProvider;
    tab?: ExamCenterTabId;
    telcHubTab?: TelcHubTab;
    telcArchivePart?: TelcArchivePartId;
  }) => void;
  onOpenLevelProviders: (level: ExamLevel) => void;
  onSelectExtraLevel: (level: ExamLevel) => void;
  onOpenLearningCenter: (level: LearningCenterLevel) => void;
  onOpenGrammarVocab: (tab?: GrammarVocabTabId) => void;
  onOpenVideoStudio?: () => void;
  onOpenDictationTrainer?: () => void;
  onOpenPronunciationTrainer?: () => void;
  onOpenAusbildungMarokko?: () => void;
  onOpenCareerStudio?: (tool?: 'home' | 'cv' | 'cover-letter') => void;
  onOpenDeutschlandCenter?: (section?: DeutschlandSectionId) => void;
  onOpenVipPortal?: () => void;
  onRequireLogin: (prompt?: string) => void;
  grammarVocabLocked?: boolean;
  careerStudioLocked?: boolean;
}

export function LevelHubView({
  level,
  currentUser,
  lang,
  onBackToLevels,
  onOpenExamCenter,
  onOpenLevelProviders,
  onOpenLearningCenter,
  onOpenGrammarVocab,
  onOpenVideoStudio,
  onOpenDictationTrainer,
  onOpenPronunciationTrainer,
  onRequireLogin,
}: LevelHubViewProps) {
  const isAr = lang === 'ar';
  const tile = getEntryLevelTile(level);
  const isB1OrB2 = level === 'B1' || level === 'B2';

  const [quickTestOpen, setQuickTestOpen] = useState(false);
  const [grammarChooserOpen, setGrammarChooserOpen] = useState(false);
  const [hangmanOpen, setHangmanOpen] = useState(false);
  const [moreExamsOpen, setMoreExamsOpen] = useState(false);
  const [studyPlanModalOpen, setStudyPlanModalOpen] = useState(false);

  const levelUnlocked = canAccessLevel(
    level,
    Boolean(currentUser),
    currentUser?.role,
    currentUser
      ? { status: currentUser.status, allowedLevels: currentUser.allowedLevels }
      : undefined
  );

  const handleOpenTelcTraining = () => {
    if (isB1OrB2) {
      onOpenExamCenter({
        level,
        provider: 'telc',
        tab: 'telc-sim',
        telcHubTab: 'exams',
      });
      return;
    }
    onOpenExamCenter({
      level,
      provider: 'telc',
      tab: 'catalog',
    });
  };

  const handleLaunchStudyPlanDay = (day: StudyPlanDay) => {
    setStudyPlanModalOpen(false);
    const target = day.target;
    switch (target.kind) {
      case 'exam-center':
        onOpenExamCenter({
          level: target.level,
          provider: target.provider,
          tab: target.tab,
          telcHubTab: target.telcHubTab,
          telcArchivePart: target.telcArchivePart,
        });
        break;
      case 'learning-center':
        onOpenLearningCenter(target.level);
        break;
      case 'grammar-vocab':
        onOpenGrammarVocab(target.tab);
        break;
      case 'video-studio':
        onOpenVideoStudio?.();
        break;
      case 'dictation':
        onOpenDictationTrainer?.();
        break;
      case 'pronunciation':
        onOpenPronunciationTrainer?.();
        break;
      case 'level-providers':
        onOpenLevelProviders(target.level);
        break;
      case 'hangman':
        setHangmanOpen(true);
        break;
    }
  };

  // Direct Step-by-Step Guided Quick Start Test 1 ("Frage 1 von 5")
  if (quickTestOpen) {
    return (
      <QuickStartTestView
        level={level}
        lang={lang}
        onBack={() => setQuickTestOpen(false)}
        onContinueToTelc={() => {
          setQuickTestOpen(false);
          handleOpenTelcTraining();
        }}
      />
    );
  }

  return (
    <div
      data-testid={`level-hub-view-${level}`}
      className="mx-auto max-w-[640px] space-y-6 pb-12 sm:pb-4"
    >
      {/* TOP BAR: ← Niveau wechseln */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          data-testid="level-hub-back-btn"
          onClick={onBackToLevels}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-4 py-2 text-sm font-extrabold text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
          <span>{isAr ? 'تغيير المستوى' : 'Niveau wechseln'}</span>
        </button>

        <span className="font-display text-sm sm:text-base font-extrabold text-[#FBBF24]">
          {isAr ? tile.titleAr : tile.titleDe}
        </span>
      </div>

      {/* CLEAR SHORT HEADING */}
      <div className="text-center space-y-1 pt-1">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          {tile.titleDe}
        </h1>
        <p dir="rtl" className="text-sm font-semibold text-amber-200/90">
          {tile.titleAr} · {tile.infoAr}
        </p>
      </div>

      {/* MAXIMAL 3 KLARE HAUPT-KARTEN */}
      <div data-testid="level-hub-three-paths" className="space-y-4">
        {/* 1. GROSSE START-KARTE (GoGermany-Akzentfarbe) */}
        <button
          type="button"
          data-testid={`level-path-start-${level}`}
          onClick={() => setQuickTestOpen(true)}
          className="group w-full text-left rounded-3xl border-2 border-[#FBBF24] bg-gradient-to-br from-[#C81E1E] via-[#A91818] to-[#7F1313] p-5 sm:p-7 shadow-lg transition-all duration-150 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4 min-w-0">
              <span className="inline-flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FBBF24] text-[#0B1426] shadow-sm">
                <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <div className="space-y-1.5 min-w-0">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-white leading-snug">
                  Sofort loslegen: Test 1 kostenlos starten
                </h2>
                <p className="text-xs sm:text-sm font-medium text-rose-100 leading-relaxed">
                  Kein Suchen – starte direkt mit der ersten Übung
                </p>
                <p dir="rtl" className="text-xs sm:text-sm font-semibold text-[#FDE68A]">
                  ابدأ مباشرة بأول تمرين (5 أسئلة مع التصحيح الفوري)
                </p>
              </div>
            </div>
            <ArrowRight
              className="h-6 w-6 shrink-0 text-[#FBBF24] mt-1 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </button>

        {/* 2. PRÜFUNGS-TRAINING */}
        <button
          type="button"
          data-testid={`level-path-telc-${level}`}
          onClick={handleOpenTelcTraining}
          className="group w-full text-left rounded-3xl border border-white/15 bg-[#152444] hover:border-[#FBBF24]/70 hover:bg-[#192B50] p-5 sm:p-6 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4 min-w-0">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FBBF24]/15 border border-[#FBBF24]/35 text-[#FBBF24]">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="space-y-1 min-w-0">
                <h2 className="font-display text-base sm:text-lg font-extrabold text-white leading-snug">
                  telc Prüfung üben (Lesen, Hören, Schreiben)
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Alle Prüfungsteile & Modelltests für dieses Niveau
                </p>
                <p dir="rtl" className="text-xs sm:text-sm text-amber-200/85">
                  جميع أجزاء الامتحان والنماذج التدريبية لمستوى {level}
                </p>
              </div>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-[#FBBF24] mt-1 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </button>

        {/* 3. GRAMMATIK & WORTSCHATZ */}
        <button
          type="button"
          data-testid={`level-path-grammar-${level}`}
          onClick={() => setGrammarChooserOpen(true)}
          className="group w-full text-left rounded-3xl border border-white/15 bg-[#132240] hover:border-[#FBBF24]/70 hover:bg-[#18294D] p-5 sm:p-6 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4 min-w-0">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
                <BookOpen className="h-6 w-6 text-[#FBBF24]" aria-hidden="true" />
              </span>
              <div className="space-y-1 min-w-0">
                <h2 className="font-display text-base sm:text-lg font-extrabold text-white leading-snug">
                  Grammatik & Hangman-Spiel
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Regeln einfach erklärt & spielerisch Wörter lernen
                </p>
                <p dir="rtl" className="text-xs sm:text-sm text-amber-200/85">
                  شرح القواعد ببساطة وتعلم الكلمات بلعبة Hangman
                </p>
              </div>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-[#FBBF24] mt-1 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </button>
      </div>

      {/* EIN SCHLICHTER LINK FÜR WEITERE PRÜFUNGEN (GOETHE & ÖSD) */}
      <div className="pt-2 text-center">
        <button
          type="button"
          data-testid={`level-more-exams-link-${level}`}
          onClick={() => setMoreExamsOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-300 hover:text-[#FBBF24] transition-colors cursor-pointer"
        >
          <span>Weitere Prüfungen (Goethe & ÖSD) für dieses Niveau anzeigen</span>
          {moreExamsOpen ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        {moreExamsOpen && (
          <div
            data-testid={`level-more-exams-panel-${level}`}
            className="mt-4 rounded-2xl border border-white/12 bg-[#132240] p-4 text-left space-y-2.5"
          >
            <button
              type="button"
              onClick={() =>
                onOpenExamCenter({ level, provider: 'goethe', tab: 'catalog' })
              }
              className="w-full min-h-[46px] flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0E1B33] hover:border-[#FBBF24]/60 px-4 py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                <span>Goethe-Zertifikat {level}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenExamCenter({ level, provider: 'oesd', tab: 'catalog' })
              }
              className="w-full min-h-[46px] flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0E1B33] hover:border-[#FBBF24]/60 px-4 py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <Landmark className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                <span>ÖSD Prüfung {level}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            </button>

            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-300">
              <button
                type="button"
                onClick={() => onOpenLearningCenter(level)}
                className="hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                Lernzentrum ({level})
              </button>
              <button
                type="button"
                onClick={() => setStudyPlanModalOpen(true)}
                className="inline-flex items-center gap-1 hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                <CalendarDays className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>{isB1OrB2 ? '15-Tage Lernplan' : '30-Tage Lernplan'}</span>
              </button>
              {onOpenVideoStudio && (
                <button
                  type="button"
                  onClick={onOpenVideoStudio}
                  className="inline-flex items-center gap-1 hover:text-[#FBBF24] transition-colors cursor-pointer"
                >
                  <Film className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>Videos</span>
                </button>
              )}
              {onOpenDictationTrainer && (
                <button
                  type="button"
                  onClick={onOpenDictationTrainer}
                  className="inline-flex items-center gap-1 hover:text-[#FBBF24] transition-colors cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>Diktat</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* SIMPLE 2-CHOICE MODAL FOR "GRAMMATIK & HANGMAN-SPIEL" */}
      {grammarChooserOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Grammatik & Hangman-Spiel"
          data-testid="grammar-hangman-chooser-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0E1B33] p-5 sm:p-6 text-white shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-extrabold text-white">
                  Grammatik & Hangman ({level})
                </h3>
                <p dir="rtl" className="text-xs text-amber-200/90">
                  اختر بين شرح القواعد أو لعبة الكلمات
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGrammarChooserOpen(false)}
                aria-label="Schließen"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                data-testid="chooser-open-hangman-btn"
                onClick={() => {
                  setGrammarChooserOpen(false);
                  setHangmanOpen(true);
                }}
                className="w-full min-h-[64px] flex items-center justify-between gap-3 rounded-2xl border border-[#FBBF24]/50 bg-[#152444] hover:border-[#FBBF24] p-4 text-left transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBBF24]/15 text-[#FBBF24]">
                    <Gamepad2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-sm font-extrabold text-white">
                      Hangman-Wortschatzspiel ({level})
                    </span>
                    <span className="block text-xs text-slate-300">
                      Sofort kostenlos spielen & Wörter merken
                    </span>
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 text-[#FBBF24] shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                data-testid="chooser-open-grammar-btn"
                onClick={() => {
                  setGrammarChooserOpen(false);
                  onOpenGrammarVocab(level);
                }}
                className="w-full min-h-[64px] flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#132240] hover:border-[#FBBF24]/60 p-4 text-left transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#FBBF24]">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-sm font-extrabold text-white">
                      Grammatik-Regeln & Übungen ({level})
                    </span>
                    <span className="block text-xs text-slate-300">
                      Einfach erklärt mit interaktiven Arbeitsblättern
                    </span>
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 text-[#FBBF24] shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HANGMAN GAME MODAL */}
      {hangmanOpen && (
        <StudyPlanHangmanModal
          level={level}
          planLang={isAr ? 'ar-darija' : 'de'}
          dayNumber={1}
          onClose={() => setHangmanOpen(false)}
          onCompleteDay={() => setHangmanOpen(false)}
          onOpenFullVocabHub={() => onOpenGrammarVocab('vocab')}
        />
      )}

      {/* OPTIONAL STUDY PLAN MODAL (ACCESSIBLE VIA "WEITERE PRÜFUNGEN") */}
      {studyPlanModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Lernplan ${level}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overflow-y-auto"
        >
          <div className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0E1B33] p-4 sm:p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-sm sm:text-base font-extrabold text-white">
                Lernplan · Niveau {level}
              </p>
              <button
                type="button"
                onClick={() => setStudyPlanModalOpen(false)}
                aria-label="Schließen"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <LevelStudyPlanCard
              level={level}
              userId={currentUser?.id ?? null}
              isAuthenticated={Boolean(currentUser)}
              levelUnlocked={levelUnlocked}
              uiLang={lang}
              onLaunchDayTarget={handleLaunchStudyPlanDay}
              onRequireLogin={(prompt) => {
                setStudyPlanModalOpen(false);
                onRequireLogin(prompt);
              }}
              onOpenFullVocabHub={() => {
                setStudyPlanModalOpen(false);
                onOpenGrammarVocab('vocab');
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
