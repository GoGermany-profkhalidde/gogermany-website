export type ExamCenterProvider = 'goethe' | 'telc' | 'oesd';
export type ExamCenterLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type ExamCenterMode = 'exam' | 'training';
export type ExamCenterSkill =
  | 'lesen'
  | 'sprachbausteine'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen';

export type ExamCenterQuestionType =
  | 'multiple-choice'
  | 'richtig-falsch'
  | 'zuordnung'
  | 'lueckentext';

export type FontSizeScale = 'normal' | 'large' | 'xlarge' | 'xxlarge';

export type HighlightColor = 'yellow' | 'green' | 'blue' | 'pink';

export interface TextHighlight {
  id: string;
  passageId: string;
  start: number;
  end: number;
  text: string;
  color: HighlightColor;
}

export interface DifficultWordNote {
  word: string;
  de: string;
  ar: string;
}

export interface PedagogicalExplanation {
  /** 4. Begründung der richtigen Lösung */
  reasonCorrectDe: string;
  reasonCorrectAr: string;
  /** 5. Erklärung, warum andere Antwortmöglichkeiten falsch sind */
  whyOthersWrongDe: string;
  whyOthersWrongAr: string;
  /** 6. Exakte relevante Textstelle im Lese- oder Hörtext für farbliche Markierung */
  evidenceQuote: string;
  /** 7. Erklärung schwieriger Wörter */
  difficultWords: DifficultWordNote[];
  /** 8. Wichtige Grammatikregel */
  grammarRuleDe: string;
  grammarRuleAr: string;
  /** 9. Typische Fehler */
  typicalMistakeDe: string;
  typicalMistakeAr: string;
  /** 10. Zusätzlicher Lerntipp */
  studyTipDe: string;
  studyTipAr: string;
  /** 5. Wichtige Synonyme (Text ↔ Aufgabe) */
  synonymsDe?: string;
  synonymsAr?: string;
  /** 9. Zeitmanagement-Tipp für diesen Prüfungsteil */
  timeTipDe?: string;
  timeTipAr?: string;
  /** Optionale Kurzerklärung zu Grammatik-/Wortschatzfallen auf Französisch & Darija */
  trapNoteFr?: string;
  trapNoteDarija?: string;
}

export interface ExamCenterOption {
  key: string; // 'a', 'b', 'c', 'd', 'richtig', 'falsch', 'A', 'B', ...
  label: string;
}

export interface ExamCenterQuestion {
  id: string;
  number: number;
  type: ExamCenterQuestionType;
  prompt: string;
  passageId: string;
  options: ExamCenterOption[];
  correctKey: string;
  points: number;
  explanation: PedagogicalExplanation;
}

export interface ExamCenterPassage {
  id: string;
  label: string; // e.g., "Teil 1 · Blogbeitrag" or "Hörtext 1 · Alltagsgespräch"
  genre: string; // e.g., "Zeitungsartikel", "E-Mail", "Anzeigen", "Radiointerview"
  title: string;
  instructions: string;
  /** Reading paragraphs (or transcript lines for Hören) */
  paragraphs: string[];
  /** Optional image URL for visual prompts/ads */
  imageUrl?: string;
  /** For Hören passages */
  transcript?: { speaker: string; line: string }[];
  audioUrl?: string;
  maxReplaysInExam?: number; // e.g., 1 or 2 according to provider rules
}

export interface ExamCenterWritingTask {
  id: string;
  partLabel: string;
  title: string;
  situation: string;
  instructions: string;
  contentPoints: string[];
  register: 'informell' | 'halbformell' | 'formell' | 'akademisch' | 'fachsprachlich';
  minWords: number;
  recommendedMinutes: number;
  maxPoints: number;
  criteriaNotesDe: string[];
  criteriaNotesAr: string[];
  /** Optionale Redemittel-Hilfe für den Schreibteil */
  redemittel?: string[];
  /** Optionale interaktive Bewertungs-Checkliste */
  checklistItems?: string[];
  modelSolution: string;
  imageUrl?: string;
}

export interface ExamCenterSpeakingDialogueTurn {
  speaker: string;
  text: string;
}

export interface ExamCenterSpeakingPhase {
  phaseNumber: number;
  title: string;
  durationMinutes: number;
  description: string;
  prompts: string[];
  examinerOpening: string;
  sampleAnswer: string;
  /** Optionaler ausformulierter Beispieldialog (Prüfer / Partner A & B) */
  sampleDialogue?: ExamCenterSpeakingDialogueTurn[];
  redemittel: string[];
}

export interface ExamCenterSpeakingTask {
  id: string;
  title: string;
  topic: string;
  prepMinutes: number;
  totalMinutes: number;
  maxPoints: number;
  formatStyle: 'Einzelprüfung' | 'Paarprüfung' | 'Gruppenprüfung';
  criteriaNotesDe: string[];
  criteriaNotesAr: string[];
  phases: ExamCenterSpeakingPhase[];
}

export interface ExamCenterSection {
  id: string;
  skill: ExamCenterSkill;
  title: string;
  subtitle: string;
  durationMinutes: number;
  maxPoints: number;
  passingPoints: number;
  passages?: ExamCenterPassage[];
  questions?: ExamCenterQuestion[];
  writingTasks?: ExamCenterWritingTask[];
  speakingTask?: ExamCenterSpeakingTask;
}

export interface ExamFormatSectionRule {
  skill: ExamCenterSkill;
  labelDe: string;
  labelAr: string;
  partsDescriptionDe: string;
  partsDescriptionAr: string;
  durationMinutes: number;
  maxPoints: number;
  passingPoints: number;
  replayRuleDe?: string;
}

export interface ExamFormatDefinition {
  id: string; // e.g., 'goethe-b2', 'telc-c1-hochschule', 'oesd-b1-zdoe'
  provider: ExamCenterProvider;
  levels: ExamCenterLevel[]; // Usually 1 level, or 2 for scaled formats like B1-B2 / B2-C1
  primaryLevel: ExamCenterLevel;
  officialName: string;
  shortName: string;
  categoryTag:
    | 'Allgemein'
    | 'Hochschule'
    | 'Beruf'
    | 'Pflege'
    | 'Integration'
    | 'Medizin'
    | 'Jugendliche'
    | 'Österreich';
  scoringModel: 'modular-4' | 'dual-schriftlich-muendlich' | 'compact-total' | 'scaled-dual';
  includesSprachbausteine: boolean;
  totalDurationMinutes: number;
  totalMaxPoints: number;
  passingSummaryDe: string;
  passingSummaryAr: string;
  officialNoteDe: string;
  officialNoteAr: string;
  sections: ExamFormatSectionRule[];
}

export interface ExamCenterModelExam {
  id: string;
  formatId: string;
  provider: ExamCenterProvider;
  level: ExamCenterLevel;
  title: string;
  subtitle: string;
  theme: string;
  difficulty: 'Standard' | 'Anspruchsvoll' | 'Einstieg';
  category: string;
  estimatedMinutes: number;
  published: boolean;
  /** Markiert vollständige 5-teilige Original-Simulationen (Lesen T1-3, Sprachbausteine, Hören T1-3, Schreiben, Sprechen T1-3) */
  isFullSimulation?: boolean;
  isCustomAdminExam?: boolean;
  createdBy?: string;
  updatedAt?: string;
  sections: ExamCenterSection[];
}

export interface SectionResultSummary {
  skill: ExamCenterSkill;
  earnedPoints: number;
  maxPoints: number;
  percentage: number;
  correctCount: number;
  totalAutoGraded: number;
  passed: boolean;
}

export type ExamGradeLabelDe =
  | 'Sehr gut'
  | 'Gut'
  | 'Befriedigend'
  | 'Ausreichend'
  | 'Nicht bestanden';

export interface ExamEvaluationVerdict {
  totalEarned: number;
  totalMax: number;
  overallPercentage: number;
  passed: boolean;
  gradeLabelDe: ExamGradeLabelDe;
  gradeLabelAr: string;
  verdictLabelDe: string;
  verdictLabelAr: string;
  ruleAppliedDe: string;
  ruleAppliedAr: string;
  sectionSummaries: SectionResultSummary[];
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  wrongQuestionIds: string[];
}

export interface ExamCenterAttemptRecord {
  id: string;
  uid?: string;
  studentName?: string;
  examId: string;
  examTitle: string;
  formatId: string;
  provider: ExamCenterProvider;
  level: ExamCenterLevel;
  mode: ExamCenterMode;
  completedAt: string;
  durationSeconds: number;
  totalEarned: number;
  totalMax: number;
  overallPercentage: number;
  passed: boolean;
  correctCount: number;
  wrongCount: number;
  sectionScores: Record<ExamCenterSkill, number | null>;
  weakSkills: ExamCenterSkill[];
  wrongQuestionIds: string[];
  savedHighlights?: TextHighlight[];
}

export interface SavedExamQuestionBookmark {
  id: string;
  examId: string;
  examTitle: string;
  provider: ExamCenterProvider;
  level: ExamCenterLevel;
  questionId: string;
  prompt: string;
  correctAnswerLabel: string;
  savedAt: string;
}

export interface StudentExamDashboardStats {
  totalAttempts: number;
  passedAttempts: number;
  passRatePercent: number;
  totalCorrectAnswers: number;
  totalWrongAnswers: number;
  averageDurationMinutes: number;
  repeatedExamsCount: number;
  skillAverages: Record<ExamCenterSkill, number | null>;
  weakestSkills: { skill: ExamCenterSkill; average: number }[];
  strongestSkills: { skill: ExamCenterSkill; average: number }[];
  studyPlanSteps: {
    priority: 'Hoch' | 'Mittel' | 'Festigen';
    skill: ExamCenterSkill;
    titleDe: string;
    titleAr: string;
    actionDe: string;
    actionAr: string;
  }[];
}
