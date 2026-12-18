export type OralExamLevel = 'B1' | 'B2';

export type OralExamPartId = 1 | 2 | 3;

export type OralExamRunMode = 'full' | 'single';

export interface OralExamPartMeta {
  level: OralExamLevel;
  part: OralExamPartId;
  titleDe: string;
  shortTitleDe: string;
  durationMinutes: number;
  maxPoints: number;
  examinerRoleDe: string;
  candidateTaskDe: string;
  titleAr: string;
}

export interface OralExamScenario {
  id: string;
  level: OralExamLevel;
  part: OralExamPartId;
  titleDe: string;
  subtitleDe: string;
  /** Official telc-style impulse statement, short Pro/Contra blurb, or situation */
  impulseTextDe: string;
  /** Optional Pro & Contra bullets for B2 Teil 2 Diskussion */
  proPointsDe?: string[];
  contraPointsDe?: string[];
  /** Guiding points / planning checklist (e.g. Wann? Wo? Wer macht was?) */
  guidingPointsDe: string[];
  /** Examiner opening line in formal Sie-Form */
  examinerOpeningDe: string;
  /** Internal directive for Gemini to stay strictly in official telc role */
  examinerDirectiveDe: string;
  /** Helpful Arabic orientation subtitle shown on setup card */
  hintAr: string;
}

export interface OralExamMessage {
  id: string;
  role: 'examiner' | 'candidate';
  part: OralExamPartId;
  text: string;
  createdAt: string;
  /** Whether the candidate spoke via Web Speech API or typed manually */
  inputSource?: 'voice' | 'text';
}

export interface OralExamCriterionScore {
  id:
    | 'ausdrucksfaehigkeit'
    | 'aufgabenbewaeltigung'
    | 'formaleRichtigkeit'
    | 'ausspracheFluessigkeit';
  labelDe: string;
  subtitleDe: string;
  score: number;
  maxScore: number;
  ratingLabel: 'A (Sehr gut)' | 'B (Gut)' | 'C (Ausreichend)' | 'D (Üben)';
  commentDe: string;
}

export interface OralExamCorrectionItem {
  original: string;
  improved: string;
  explanationDe: string;
}

export interface OralExamFluencyStats {
  candidateTurns: number;
  totalWords: number;
  avgWordsPerTurn: number;
  voiceTurns: number;
  connectorsUsed: string[];
  fluencyHintDe: string;
}

export interface OralExamEvaluation {
  level: OralExamLevel;
  mode: OralExamRunMode;
  partsCovered: OralExamPartId[];
  overallScore: number;
  maxScore: number;
  percentage: number;
  passedEstimate: boolean;
  cefrEstimate: string;
  criteria: OralExamCriterionScore[];
  corrections: OralExamCorrectionItem[];
  strengthsDe: string[];
  nextStepsDe: string[];
  summaryDe: string;
  summaryAr: string;
  fluencyStats: OralExamFluencyStats;
  evaluatedAt: string;
}

export interface OralExamQuotaStatus {
  userKey: string;
  dateKey: string;
  usedToday: number;
  maxPerDay: number;
  remainingToday: number;
  limitReached: boolean;
  limitMessageDe: string;
  limitMessageAr: string;
}

export interface OralExamTurnRequest {
  level: OralExamLevel;
  part: OralExamPartId;
  mode: OralExamRunMode;
  scenarioId: string;
  scenarioTitle: string;
  scenarioImpulse: string;
  examinerDirective: string;
  guidingPoints: string[];
  history: Array<{ role: 'examiner' | 'candidate'; text: string }>;
  candidateMessage: string;
  candidateTurnIndex: number;
  userKey?: string;
}

export interface OralExamTurnResponse {
  replyDe: string;
  readyForNextPart: boolean;
  examinerTipDe?: string;
  modelUsed?: string;
}

export interface OralExamEvaluateRequest {
  level: OralExamLevel;
  mode: OralExamRunMode;
  partsCovered: OralExamPartId[];
  scenarioSummaries: Array<{ part: OralExamPartId; title: string }>;
  transcript: Array<{ role: 'examiner' | 'candidate'; part: OralExamPartId; text: string }>;
  fluencyStats: OralExamFluencyStats;
  userKey?: string;
}
