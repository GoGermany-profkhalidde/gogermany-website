export type B2TelcSpezial2HoerenItemNumber = 41 | 42 | 43 | 44 | 45;

export interface B2TelcSpezial2HoerenMessage {
  /** Corresponds to statement 41..45 */
  number: B2TelcSpezial2HoerenItemNumber;
  /** Short radio bulletin heading (e.g. "Meldung 1") */
  label: string;
  /** Spoken German radio news text */
  text: string;
}

export interface B2TelcSpezial2HoerenItem {
  number: B2TelcSpezial2HoerenItemNumber;
  statement: string;
  /** true = Richtig (+), false = Falsch (-) */
  solution: boolean;
  /** Exact substring in the matching transcript message [41]..[45] */
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B2TelcSpezial2HoerenTopic {
  id: string;
  topicNumber: number; // 1..62
  code: string; // '01'..'62'
  /** Exact original title from the PDF table of contents without number */
  tocTitle: string;
  /** Exact original number + title (e.g. "01 Die Deutsche Lufthansa") */
  title: string;
  /** Helpful Arabic orientation subtitle */
  subtitleAr: string;
  part: 1;
  durationMinutes: number;
  maxPoints: number;
  /** Optional Original MP3 path (mapped for topics 01–29: /audio/01.mp3 .. /audio/29.mp3) */
  originalMp3Path?: string;
  audioTitle: string;
  transcriptMessages: B2TelcSpezial2HoerenMessage[];
  items: B2TelcSpezial2HoerenItem[];
}

export interface B2TelcSpezial2HoerenEvalItem {
  number: B2TelcSpezial2HoerenItemNumber;
  userAnswer: boolean | null;
  correctAnswer: boolean;
  isCorrect: boolean;
  pointsEarned: number;
  pointsMax: number;
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B2TelcSpezial2HoerenEvalResult {
  topicId: string;
  topicNumber: number;
  correctCount: number;
  totalCount: number;
  earnedPoints: number;
  maxPoints: number;
  percentage: number;
  passed: boolean;
  items: B2TelcSpezial2HoerenEvalItem[];
}

export interface B2TelcSpezial2HoerenProgressEntry {
  topicId: string;
  bestPercentage: number;
  earnedPoints: number;
  maxPoints: number;
  passed: boolean;
  completedAt: string;
}

export type B2TelcSpezial2HoerenProgressMap = Record<
  string,
  B2TelcSpezial2HoerenProgressEntry
>;
