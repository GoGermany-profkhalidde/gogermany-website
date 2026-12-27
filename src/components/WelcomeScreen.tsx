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
import type { EntryHubLevel } from '../utils/levelHubCatalog';
import { StudentDashboardShell } from './dashboard/StudentDashboardShell';
import type { ExamCenterTabId } from './examCenter/ExamCenterScreen';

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
  vocabMasteryCount?: number;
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
  onOpenLogin: (prompt?: string) => void;
  onOpenProfile: () => void;
  onOpenAdminFolder: () => void;
  onOpenDozentenStudio?: () => void;
  onOpenOralExaminer?: () => void;
  onOpenLeseprobe?: () => void;
  onOpenNewsroom?: () => void;
  onLogout: () => void;
  lockedLevelNotice?: string | null;
  onDismissLockedNotice?: () => void;
}

export function WelcomeScreen({
  exercises,
  progressMap,
  vocabMasteryCount = 0,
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
  onOpenOralExaminer,
  onOpenLeseprobe,
  onOpenNewsroom,
  onLogout,
  lockedLevelNotice,
  onDismissLockedNotice,
}: WelcomeScreenProps) {
  return (
    <StudentDashboardShell
      exercises={exercises}
      progressMap={progressMap}
      vocabMasteryCount={vocabMasteryCount}
      unreadNotifications={unreadNotifications}
      visitorSummary={visitorSummary}
      currentUser={currentUser}
      lang={lang}
      selectedHubLevel={selectedHubLevel}
      onSelectHubLevel={onSelectHubLevel}
      onChangeLang={onChangeLang}
      onToggleNotifications={onToggleNotifications}
      onOpenVisitorDetails={onOpenVisitorDetails}
      onOpenLevelProviders={onOpenLevelProviders}
      onOpenC2Level={onOpenC2Level}
      onSelectExtraLevel={onSelectExtraLevel}
      onOpenLearningCenter={onOpenLearningCenter}
      onOpenExamCenter={onOpenExamCenter}
      onOpenDeutschlandCenter={onOpenDeutschlandCenter}
      onOpenCareerStudio={onOpenCareerStudio}
      onOpenVideoStudio={onOpenVideoStudio}
      onOpenDictationTrainer={onOpenDictationTrainer}
      onOpenPronunciationTrainer={onOpenPronunciationTrainer}
      onOpenGrammarVocab={onOpenGrammarVocab}
      onOpenAusbildungMarokko={onOpenAusbildungMarokko}
      grammarVocabLocked={grammarVocabLocked}
      careerStudioLocked={careerStudioLocked}
      onOpenVipPortal={onOpenVipPortal}
      onOpenRegister={onOpenRegister}
      onOpenLogin={onOpenLogin}
      onOpenProfile={onOpenProfile}
      onOpenAdminFolder={onOpenAdminFolder}
      onOpenDozentenStudio={onOpenDozentenStudio}
      onOpenOralExaminer={onOpenOralExaminer}
      onOpenLeseprobe={onOpenLeseprobe}
      onOpenNewsroom={onOpenNewsroom}
      onLogout={onLogout}
      lockedLevelNotice={lockedLevelNotice}
      onDismissLockedNotice={onDismissLockedNotice}
    />
  );
}
