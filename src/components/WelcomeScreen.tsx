import {
  ArrowRight,
  Bell,
  Briefcase,
  Compass,
  Crown,
  FileText,
  Lock,
  Play,
  Settings2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { PublicVisitorSummary, UserProfile } from '../types/account';
import type { DeutschlandSectionId } from '../types/deutschlandCenter';
import type {
  ExamLevel,
  Exercise,
  ExerciseProgress,
  UiLanguage,
} from '../types/exam';
import type { ExamCenterLevel, ExamCenterProvider } from '../types/examCenter';
import type { GrammarVocabTabId } from '../types/grammarWorksheets';
import type { LearningCenterLevel } from '../types/learningCenter';
import type { TelcArchivePartId } from '../types/telcArchive';
import type { TelcHubTab } from '../types/telcSimulator';
import {
  ENTRY_LEVEL_TILES,
  type EntryHubLevel,
} from '../utils/levelHubCatalog';
import { BrandLogo } from './BrandLogo';
import type { ExamCenterTabId } from './examCenter/ExamCenterScreen';
import { FooterVisitorBar } from './FooterVisitorBar';
import { LevelHubView } from './levelHub/LevelHubView';
import { OnboardingVideoModal } from './OnboardingVideoModal';
import { UserProfileBar } from './UserProfileBar';

export interface ExamCenterLaunchOptions {
  level: ExamCenterLevel;
  provider?: ExamCenterProvider;
  tab?: ExamCenterTabId;
  telcHubTab?: TelcHubTab;
  telcArchivePart?: TelcArchivePartId;
}

interface WelcomeScreenProps {
  exercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  unreadNotifications: number;
  visitorSummary: PublicVisitorSummary;
  currentUser: UserProfile | null;
  lang: UiLanguage;
  selectedHubLevel: EntryHubLevel | null;
  onSelectHubLevel: (level: EntryHubLevel | null) => void;
  onChangeLang: (lang: UiLanguage) => void;
  onToggleNotifications: () => void;
  onOpenVisitorDetails: () => void;
  onOpenLevelProviders: (level: ExamLevel) => void;
  onOpenC2Level?: () => void;
  onSelectExtraLevel: (level: ExamLevel) => void;
  onOpenLearningCenter: (level?: LearningCenterLevel) => void;
  onOpenExamCenter: (options: ExamCenterLaunchOptions) => void;
  onOpenDeutschlandCenter?: (section?: DeutschlandSectionId) => void;
  onOpenCareerStudio?: (tool?: 'home' | 'cv' | 'cover-letter') => void;
  onOpenVideoStudio?: () => void;
  onOpenDictationTrainer?: () => void;
  onOpenPronunciationTrainer?: () => void;
  onOpenGrammarVocab: (tab?: GrammarVocabTabId) => void;
  onOpenAusbildungMarokko?: () => void;
  grammarVocabLocked?: boolean;
  careerStudioLocked?: boolean;
  onOpenVipPortal?: () => void;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onOpenProfile: () => void;
  onOpenAdminFolder: () => void;
  onOpenDozentenStudio?: () => void;
  onLogout: () => void;
  lockedLevelNotice?: string | null;
  onDismissLockedNotice?: () => void;
}

const TILE_VISUAL_STYLE: Record<
  EntryHubLevel,
  {
    surface: string;
    topBar: string;
    codeColor: string;
    ctaColor: string;
  }
> = {
  A1: {
    surface:
      'bg-[#132240] border-white/15 hover:border-[#FBBF24]/70 hover:bg-[#17294C]',
    topBar: 'bg-white/75',
    codeColor: 'text-white',
    ctaColor: 'text-[#FBBF24]',
  },
  A2: {
    surface:
      'bg-[#132240] border-[#FBBF24]/30 hover:border-[#FBBF24]/85 hover:bg-[#17294C]',
    topBar: 'bg-[#FBBF24]',
    codeColor: 'text-[#FBBF24]',
    ctaColor: 'text-[#FBBF24]',
  },
  B1: {
    surface:
      'bg-[#152444] border-[#C81E1E]/45 hover:border-[#C81E1E] hover:bg-[#1A2B50]',
    topBar: 'bg-[#C81E1E]',
    codeColor: 'text-white',
    ctaColor: 'text-[#FBBF24]',
  },
  B2: {
    surface:
      'bg-[#152444] border-[#FBBF24]/45 hover:border-[#FBBF24] hover:bg-[#1A2B50]',
    topBar: 'bg-gradient-to-r from-[#C81E1E] to-[#FBBF24]',
    codeColor: 'text-[#FBBF24]',
    ctaColor: 'text-[#FBBF24]',
  },
};

export function WelcomeScreen({
  exercises,
  progressMap,
  unreadNotifications,
  visitorSummary,
  currentUser,
  lang,
  selectedHubLevel,
  onSelectHubLevel,
  onChangeLang,
  onToggleNotifications,
  onOpenVisitorDetails,
  onOpenLevelProviders,
  onOpenC2Level,
  onSelectExtraLevel,
  onOpenLearningCenter,
  onOpenExamCenter,
  onOpenDeutschlandCenter,
  onOpenCareerStudio,
  onOpenVideoStudio,
  onOpenDictationTrainer,
  onOpenPronunciationTrainer,
  onOpenGrammarVocab,
  onOpenAusbildungMarokko,
  grammarVocabLocked = false,
  careerStudioLocked = false,
  onOpenVipPortal,
  onOpenRegister,
  onOpenLogin,
  onOpenProfile,
  onOpenAdminFolder,
  onOpenDozentenStudio,
  onLogout,
  lockedLevelNotice,
  onDismissLockedNotice,
}: WelcomeScreenProps) {
  const [onboardingOpen, setOnboardingOpen] = useState(false);

  const isAr = lang === 'ar';
  const isAdmin = Boolean(
    currentUser && (currentUser.role === 'admin' || currentUser.firebaseRole === 'dozent')
  );

  return (
    <div
      data-testid="welcome-screen"
      className="min-h-screen flex flex-col justify-between bg-gradient-to-b from-[#0E1B33] via-[#132240] to-[#0E1A30] text-white"
    >
      <div>
        {/* EXISTING COMPACT MIDNIGHT-NAVY HEADER BAR */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426]/95 backdrop-blur-md">
          <div className="h-[2px] w-full bg-gradient-to-r from-[#0B1426] via-[#C81E1E] to-[#FBBF24]" />
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:flex-nowrap sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
            <button
              type="button"
              onClick={() => onSelectHubLevel(null)}
              aria-label="GoGermany Startseite"
              className="flex items-center gap-3 min-w-0 shrink-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-lg"
            >
              <div className="sm:hidden">
                <BrandLogo variant="dark" size="sm" />
              </div>
              <div className="hidden sm:block">
                <BrandLogo variant="dark" showSubtitle size="md" />
              </div>
            </button>

            {/* Right Utility Controls: DE/AR, Bell, Admin/Dozent-Studio, Login / Konto */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div
                role="group"
                aria-label="Sprache wählen"
                className="inline-flex items-center rounded-lg border border-white/15 bg-white/[0.06] p-0.5 text-[11px] font-bold"
              >
                <button
                  type="button"
                  onClick={() => onChangeLang('de')}
                  className={`rounded-md px-2 py-1 transition cursor-pointer ${
                    lang === 'de'
                      ? 'bg-[#C81E1E] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  DE
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLang('ar')}
                  className={`rounded-md px-2 py-1 transition cursor-pointer ${
                    lang === 'ar'
                      ? 'bg-[#C81E1E] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  العربية
                </button>
              </div>

              <button
                type="button"
                onClick={onToggleNotifications}
                aria-label={isAr ? 'الإشعارات' : 'Benachrichtigungen'}
                className="relative inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-slate-200 hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                <Bell className="h-4 w-4" aria-hidden="true" />
                {unreadNotifications > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C81E1E] px-1 text-[10px] font-extrabold text-white">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {isAdmin && onOpenDozentenStudio && (
                <button
                  type="button"
                  data-testid="header-dozenten-studio-btn"
                  onClick={onOpenDozentenStudio}
                  className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg bg-[#FBBF24] px-2.5 text-xs font-extrabold text-[#0B1426] hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Dozent-Studio</span>
                </button>
              )}

              {!currentUser && (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg sm:rounded-xl border border-white/15 bg-white/[0.06] px-2.5 sm:px-3 text-xs font-bold text-white hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isAr ? 'دخول' : 'Login'}
                </button>
              )}

              <UserProfileBar
                currentUser={currentUser}
                lang={lang}
                onOpenRegister={onOpenRegister}
                onOpenProfile={onOpenProfile}
                onOpenAdminFolder={onOpenAdminFolder}
                onOpenDozentenStudio={onOpenDozentenStudio}
                onLogout={onLogout}
              />
            </div>
          </div>
        </header>

        {/* OPTIONAL LOCKED ACCESS NOTICE */}
        {lockedLevelNotice && (
          <div className="mx-auto max-w-3xl px-4 sm:px-6 pt-4">
            <div className="rounded-xl border border-[#FBBF24]/50 bg-[#FBBF24]/15 px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-amber-100">
              <span>{lockedLevelNotice}</span>
              {onDismissLockedNotice && (
                <button
                  type="button"
                  onClick={onDismissLockedNotice}
                  aria-label="Hinweis schließen"
                  className="rounded-lg p-1 text-amber-200 hover:bg-white/10 cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* MAIN AREA: EITHER THE 4 BIG LEVEL TILES OR THE SELECTED LEVEL THEMENWELT */}
        {selectedHubLevel === null ? (
          <main
            data-testid="entry-four-tiles-main"
            className="mx-auto max-w-[720px] px-4 sm:px-6 pt-7 sm:pt-12 pb-12 space-y-7 sm:space-y-8"
          >
            {/* Clean Concise Heading */}
            <div className="text-center space-y-2">
              <p className="text-xs font-bold text-[#FBBF24]">
                {isAr
                  ? 'GoGermany · مع الأستاذ خالد'
                  : 'GoGermany · Deutsch lernen mit Prof. Khalid'}
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                {isAr
                  ? 'اختر مستواك في اللغة الألمانية'
                  : 'Wähle dein Deutsch-Niveau'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                {isAr
                  ? 'امتحانات telc و Goethe و ÖSD، القواعد والمفردات مرتبة بوضوح حسب مستواك.'
                  : 'telc · Goethe · ÖSD, Grammatik & Wortschatz — klar sortiert nach deinem Niveau.'}
              </p>
            </div>

            {/* EXACTLY 4 LARGE 2x2 LEVEL TILES (A1 · A2 · B1 · B2) */}
            <section
              aria-label={isAr ? 'اختر المستوى A1–B2' : 'Sprachniveau wählen (A1–B2)'}
              data-testid="entry-level-grid"
              className="grid grid-cols-2 gap-3.5 sm:gap-5"
            >
              {ENTRY_LEVEL_TILES.map((tile) => {
                const style = TILE_VISUAL_STYLE[tile.level];
                return (
                  <button
                    key={tile.level}
                    type="button"
                    data-testid={`entry-tile-${tile.level}`}
                    onClick={() => onSelectHubLevel(tile.level)}
                    className={`group relative overflow-hidden flex flex-col justify-between text-left rounded-2xl sm:rounded-3xl border min-h-[212px] sm:min-h-[234px] p-4 sm:p-6 shadow-sm transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${style.surface}`}
                  >
                    {/* Crisp Top Brand Accent Line */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1 ${style.topBar}`}
                    />

                    <div className="space-y-2 sm:space-y-3 pt-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-none ${style.codeColor}`}
                        >
                          {tile.level}
                        </span>
                        <ArrowRight
                          className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 transition-transform duration-150 group-hover:translate-x-1 ${style.ctaColor}`}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="space-y-1">
                        <h2 className="font-display text-sm sm:text-lg font-extrabold text-white leading-snug">
                          {isAr ? tile.titleAr : tile.titleDe}
                        </h2>
                        <p className="text-[11px] sm:text-xs leading-relaxed text-slate-300">
                          {isAr ? tile.infoAr : tile.infoDe}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] sm:text-xs font-extrabold ${style.ctaColor}`}
                    >
                      <span>{isAr ? `دخول ${tile.level}` : `${tile.level} öffnen`}</span>
                      <span className="text-slate-400 font-semibold hidden sm:inline">
                        telc · Goethe · ÖSD
                      </span>
                    </div>
                  </button>
                );
              })}
            </section>

            {/* SUBTLE 1-CLICK LINKS BELOW THE 4 MAIN TILES */}
            <section
              aria-label={
                isAr
                  ? 'التكوين المهني وستوديو التقديم في ألمانيا'
                  : 'Ausbildung in Deutschland & Bewerbungs-Studio'
              }
              data-testid="entry-career-links"
              className="pt-5 border-t border-white/10 space-y-3"
            >
              <p className="text-center text-xs font-semibold text-slate-400">
                {isAr
                  ? 'التكوين المهني في ألمانيا وستوديو السيرة الذاتية'
                  : 'Ausbildung in Deutschland & Bewerbungs-Studio'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {onOpenAusbildungMarokko && (
                  <button
                    type="button"
                    data-testid="entry-link-ausbildung"
                    onClick={onOpenAusbildungMarokko}
                    className="flex min-h-[48px] items-center justify-between gap-2.5 rounded-xl border border-white/12 bg-white/[0.04] hover:border-[#FBBF24]/60 hover:bg-white/[0.08] px-3.5 py-2.5 text-left transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Briefcase className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                      <span className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                        {isAr ? 'مقاعد التكوين المهني للمغاربة' : 'Ausbildungsplätze für Marokkaner'}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                  </button>
                )}

                {onOpenCareerStudio && (
                  <button
                    type="button"
                    data-testid="entry-link-career-studio"
                    onClick={() => onOpenCareerStudio('home')}
                    className="flex min-h-[48px] items-center justify-between gap-2.5 rounded-xl border border-white/12 bg-white/[0.04] hover:border-[#FBBF24]/60 hover:bg-white/[0.08] px-3.5 py-2.5 text-left transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <FileText className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                      <span className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                        {isAr ? 'ستوديو التقديم (CV & رسالة التحفيز)' : 'Bewerbungs-Studio (CV & Anschreiben)'}
                      </span>
                      {careerStudioLocked && (
                        <Lock className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                      )}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Quiet Single-Line Links for Deutschland-Zentrum, VIP, C1/C2 & Erklärvideo */}
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-slate-300">
                {onOpenDeutschlandCenter && (
                  <button
                    type="button"
                    onClick={() => onOpenDeutschlandCenter('karriere-hub')}
                    className="inline-flex items-center gap-1.5 hover:text-[#FBBF24] transition-colors cursor-pointer"
                  >
                    <Compass className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>{isAr ? 'مركز ألمانيا' : 'Deutschland-Zentrum'}</span>
                  </button>
                )}
                {onOpenVipPortal && (
                  <button
                    type="button"
                    onClick={onOpenVipPortal}
                    className="inline-flex items-center gap-1.5 hover:text-[#FBBF24] transition-colors cursor-pointer"
                  >
                    <Crown className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    <span>{isAr ? 'بوابة VIP' : 'VIP-Beratung'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenExamCenter({ level: 'C1', tab: 'catalog' })}
                  className="hover:text-[#FBBF24] transition-colors cursor-pointer"
                >
                  {isAr ? 'المستوى C1' : 'C1 Prüfungen'}
                </button>
                {onOpenC2Level && (
                  <button
                    type="button"
                    onClick={onOpenC2Level}
                    className="hover:text-[#FBBF24] transition-colors cursor-pointer"
                  >
                    {isAr ? 'المستوى C2' : 'C2 Lernzentrum'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOnboardingOpen(true)}
                  className="inline-flex items-center gap-1 hover:text-[#FBBF24] transition-colors cursor-pointer"
                >
                  <Play className="h-3 w-3 text-[#FBBF24]" aria-hidden="true" />
                  <span>{isAr ? 'فيديو تعريفي' : 'Erklärvideo'}</span>
                </button>
              </div>
            </section>
          </main>
        ) : (
          <main className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-9">
            <LevelHubView
              level={selectedHubLevel}
              exercises={exercises}
              progressMap={progressMap}
              currentUser={currentUser}
              lang={lang}
              onBackToLevels={() => onSelectHubLevel(null)}
              onSwitchLevel={(nextLvl) => onSelectHubLevel(nextLvl)}
              onOpenExamCenter={onOpenExamCenter}
              onOpenLevelProviders={onOpenLevelProviders}
              onSelectExtraLevel={onSelectExtraLevel}
              onOpenLearningCenter={onOpenLearningCenter}
              onOpenGrammarVocab={onOpenGrammarVocab}
              onOpenVideoStudio={onOpenVideoStudio}
              onOpenDictationTrainer={onOpenDictationTrainer}
              onOpenPronunciationTrainer={onOpenPronunciationTrainer}
              onOpenAusbildungMarokko={onOpenAusbildungMarokko}
              onOpenCareerStudio={onOpenCareerStudio}
              onOpenDeutschlandCenter={onOpenDeutschlandCenter}
              onOpenVipPortal={onOpenVipPortal}
              grammarVocabLocked={grammarVocabLocked}
              careerStudioLocked={careerStudioLocked}
            />
          </main>
        )}
      </div>

      {/* EXISTING COMPACT DARK FOOTER */}
      <FooterVisitorBar
        variant="dark"
        visitorSummary={visitorSummary}
        isAdmin={isAdmin}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />

      <OnboardingVideoModal
        isOpen={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
      />
    </div>
  );
}
