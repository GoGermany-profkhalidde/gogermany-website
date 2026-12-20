export type DailyVocabLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type DailyVocabTopicId =
  | 'zufaellig'
  | 'alltag-familie'
  | 'arbeit-ausbildung'
  | 'wohnen-stadt'
  | 'gesundheit'
  | 'reisen-verkehr'
  | 'einkaufen-geld'
  | 'umwelt-medien'
  | 'politik-gesellschaft'
  | 'a1-zufaellig'
  | 'a1-begruessung-vorstellung'
  | 'a1-familie-freunde'
  | 'a1-alltag-zuhause'
  | 'a1-essen-trinken'
  | 'a1-einkaufen-preise'
  | 'a1-uhrzeit-tage'
  | 'a1-unterwegs-orte'
  | 'eigenes-thema';

export type DailyVocabPartOfSpeech = 'Nomen' | 'Verb' | 'Adjektiv' | 'Ausdruck';

export type DailyVocabArticle = 'der' | 'die' | 'das' | null;

export type DailyVocabPrintMode =
  | 'study'
  | 'exercises'
  | 'solutions'
  | 'worksheet-with-solutions';

export interface DailyVocabItem {
  /** 1..15 */
  index: number;
  /**
   * Formatted German entry:
   * - A2–C2: Nomen (Artikel & Plural), Verb (Infinitiv – Präteritum – Perfekt), Adjektiv (mit Gegenteil)
   * - A1-Anfänger-Modus: Nomen (der/die/das + Plural), Verb (Infinitiv · ich ... / er ...), Adjektiv (mit leichtem Gegenteil)
   */
  word: string;
  /** Normalized base lemma used for cross-day deduplication */
  baseLemma: string;
  partOfSpeech: DailyVocabPartOfSpeech;
  /** Short, clear German explanation (2–4 very easy words in A1 beginner mode) */
  explanationDe: string;
  /** Everyday or exam-relevant German example sentence (5–8 words in Präsens for A1) */
  exampleDe: string;
  /** Clean Arabic translation (RTL) */
  arabic: string;
  /** Cloze sentence with `_____` gap for A2–C2 student worksheet */
  clozeSentence: string;
  /** Exact word/phrase that fills the gap in `clozeSentence` */
  clozeAnswer: string;
}

export type DailyVocabReviewStatus = 'draft' | 'approved';

export interface DailyVocabSet {
  id: string;
  dayNumber: number;
  dateIso: string;
  dateLabel: string;
  level: DailyVocabLevel;
  topicId: DailyVocabTopicId;
  topicLabel: string;
  seed: number;
  source: 'gemini' | 'starter' | 'offline' | 'manual';
  reviewStatus?: DailyVocabReviewStatus;
  createdAt: string;
  items: DailyVocabItem[];
}

export interface DailyVocabGenerateRequest {
  level: DailyVocabLevel;
  topicId: DailyVocabTopicId;
  topicLabel: string;
  customTopic?: string;
  excludeWords: string[];
  seed: number;
  dayNumber: number;
  dateLabel: string;
}

export interface A1ArticleExerciseItem {
  number: number;
  article: 'der' | 'die' | 'das';
  nounWithoutArticle: string;
  fullWord: string;
  arabic: string;
}

export interface A1MatchingRow {
  number: number;
  word: string;
  explanationDe: string;
  correctLetter: string;
  correctArabic: string;
}

export interface A1MatchingOption {
  letter: string;
  explanationDe: string;
  arabic: string;
}

export interface A1BeginnerWorksheetModel {
  articleItems: A1ArticleExerciseItem[];
  matchingRows: A1MatchingRow[];
  matchingOptions: A1MatchingOption[];
}
