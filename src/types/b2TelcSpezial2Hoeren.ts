export type B2TelcSpezial2HoerenTeil1ItemNumber = 41 | 42 | 43 | 44 | 45;
export type B2TelcSpezial2HoerenTeil2ItemNumber =
  | 46
  | 47
  | 48
  | 49
  | 50
  | 51
  | 52
  | 53
  | 54
  | 55;
export type B2TelcSpezial2HoerenTeil3ItemNumber = 56 | 57 | 58 | 59 | 60;
export type B2TelcSpezial2HoerenItemNumber =
  | B2TelcSpezial2HoerenTeil1ItemNumber
  | B2TelcSpezial2HoerenTeil2ItemNumber
  | B2TelcSpezial2HoerenTeil3ItemNumber;

export type B2TelcSpezial2HoerenPart = 1 | 2 | 3;

export interface B2TelcSpezial2HoerenMessage {
  /** Corresponds to statement 41..45 (Teil 1), 46..55 (Teil 2), or 56..60 (Teil 3) */
  number: B2TelcSpezial2HoerenItemNumber;
  /** Short heading (e.g. "Meldung 1", "Interview-Abschnitt 1", or "Ansage 1") */
  label: string;
  /** Optional Moderator/in question for Teil 2 radio interviews */
  moderatorLabel?: string;
  moderatorQuestion?: string;
  /** Optional Guest speaker name for Teil 2 radio interviews */
  guestName?: string;
  /** Spoken German radio news text (Teil 1), guest interview reply (Teil 2), or everyday announcement (Teil 3) */
  text: string;
}

export interface B2TelcSpezial2HoerenItem {
  number: B2TelcSpezial2HoerenItemNumber;
  statement: string;
  /** true = Richtig (+), false = Falsch (-) */
  solution: boolean;
  /** Exact substring in the matching transcript message [41]..[45], [46]..[55], or [56]..[60] */
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B2TelcSpezial2HoerenTopic {
  id: string;
  topicNumber: number; // 1..62 (Teil 1), 1..73 (Teil 2), or 1..56 (Teil 3)
  code: string; // '01'..'62', '01'..'73', or '01'..'56'
  /** Exact original title from the PDF table of contents without number */
  tocTitle: string;
  /** Exact original number + title (e.g. "01 Die Deutsche Lufthansa", "01 Matthias", or "01 Telefon") */
  title: string;
  /** Helpful Arabic orientation subtitle */
  subtitleAr: string;
  part: B2TelcSpezial2HoerenPart;
  durationMinutes: number;
  maxPoints: number;
  /** Explicit Original MP3 path (Teil 1 topics 01–29: /audio/01.mp3 .. /audio/29.mp3) */
  originalMp3Path?: string;
  /** Optional silent MP3 probe path (Teil 2: /audio/teil2/01.mp3 .., Teil 3: /audio/teil3/01.mp3 ..) */
  optionalMp3ProbePath?: string;
  /** Optional guest speaker label for Teil 2 interviews */
  guestName?: string;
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
