export type PictureSvgKey =
  | 'apfel'
  | 'haus'
  | 'zug'
  | 'buch'
  | 'uhr'
  | 'fahrrad'
  | 'schluessel'
  | 'koffer'
  | 'brief'
  | 'regenschirm'
  | 'tasse'
  | 'stethoskop';

export type GameCefrLevel = 'A1' | 'A2' | 'B1' | 'B2';

export type DeutschGameId =
  | 'wortschatz'
  | 'artikel'
  | 'verben-praepositionen'
  | 'synonyme'
  | 'antonyme'
  | 'satzbau'
  | 'paraphrase-memory'
  | 'hoerverstehen'
  | 'woerter-bilder'
  | 'redewendungen'
  | 'pflege-ausbildung';

export type DynamicGameMode =
  | 'quiz'
  | 'memory'
  | 'artikel'
  | 'satzbau'
  | 'hoerverstehen'
  | 'bilder';

export type GermanArticle = 'der' | 'die' | 'das';

export interface BaseGameEntry {
  id: string;
  level: GameCefrLevel;
  ar: string;
}

export interface WortschatzEntry extends BaseGameEntry {
  de: string;
  meaningDe: string;
  article?: GermanArticle;
  plural?: string;
  example?: string;
  topic?: string;
}

export interface ArtikelEntry extends BaseGameEntry {
  word: string;
  article: GermanArticle;
  plural?: string;
  tip?: string;
  example?: string;
}

export interface VerbPrepEntry extends BaseGameEntry {
  verb: string;
  prep: string;
  kas: 'Akk.' | 'Dat.';
  sentence: string;
  tip?: string;
}

export interface PairEntry extends BaseGameEntry {
  word: string;
  match: string;
  example?: string;
}

export interface SatzbauEntry extends BaseGameEntry {
  tokens: string[];
  solution: string;
  focus?: string;
}

export interface ParaphraseEntry extends BaseGameEntry {
  statement: string;
  paraphrase: string;
}

export interface HoerverstehenEntry extends BaseGameEntry {
  title: string;
  transcript: string;
  question: string;
  answer: string;
  distractors?: string[];
  explanation?: string;
}

export interface PictureWordEntry extends BaseGameEntry {
  svgKey?: PictureSvgKey;
  emoji?: string;
  de: string;
  article?: GermanArticle;
  example?: string;
}

export interface RedewendungEntry extends BaseGameEntry {
  idiom: string;
  meaning: string;
  example?: string;
}

export interface PflegeEntry extends BaseGameEntry {
  de: string;
  meaningDe: string;
  article?: GermanArticle;
  example?: string;
  area?: string;
}

export interface GameEntryTypeMap {
  wortschatz: WortschatzEntry;
  artikel: ArtikelEntry;
  'verben-praepositionen': VerbPrepEntry;
  synonyme: PairEntry;
  antonyme: PairEntry;
  satzbau: SatzbauEntry;
  'paraphrase-memory': ParaphraseEntry;
  hoerverstehen: HoerverstehenEntry;
  'woerter-bilder': PictureWordEntry;
  redewendungen: RedewendungEntry;
  'pflege-ausbildung': PflegeEntry;
}

export type AnyGameEntry = GameEntryTypeMap[DeutschGameId];

export interface GeneratedQuizQuestion {
  id: string;
  level: GameCefrLevel;
  promptDe: string;
  contextDe?: string;
  hintAr: string;
  options: string[];
  correctIndex: number;
  explanationDe: string;
  svgKey?: PictureSvgKey;
  emoji?: string;
  transcriptDe?: string;
  audioTitleDe?: string;
}

export interface GeneratedMemoryPair {
  id: string;
  level: GameCefrLevel;
  leftDe: string;
  rightDe: string;
  hintAr: string;
}

export interface GeneratedArtikelQuestion {
  id: string;
  level: GameCefrLevel;
  word: string;
  correctArticle: GermanArticle;
  plural?: string;
  ar: string;
  tipDe: string;
  exampleDe?: string;
}

export interface GeneratedSatzbauQuestion {
  id: string;
  level: GameCefrLevel;
  tokens: string[];
  scrambledTokens: string[];
  solution: string;
  ar: string;
  focusDe: string;
}
