export type TelcA2OfficialSectionId = 'hoeren' | 'lesen' | 'schreiben' | 'sprechen';

export type TelcA2OfficialMcKey = 'a' | 'b' | 'c';
export type TelcA2OfficialMatchKey = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i';
export type TelcA2OfficialAdKey = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h';
export type TelcA2OfficialAdAnswerKey = TelcA2OfficialAdKey | 'x';
export type TelcA2OfficialRfKey = 'richtig' | 'falsch';

export interface TelcA2BilingualNote {
  de: string;
  ar: string;
}

export interface TelcA2TranscriptLine {
  speaker: string;
  text: string;
}

/* ----------------------------------------------------------------------------
 * 1. HÖREN (ca. 20 Min. · 15 Punkte)
 * -------------------------------------------------------------------------- */

export interface TelcA2HoerenTeil1Item {
  number: 1 | 2 | 3 | 4 | 5;
  announcementTitle: string;
  noteHeader: string;
  notePrefix: string;
  fieldLabel: string;
  noteSuffix?: string;
  placeholder: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  transcript: TelcA2TranscriptLine[];
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface TelcA2HoerenTeil2Item {
  number: 6 | 7 | 8 | 9 | 10;
  radioTitle: string;
  question: string;
  options: Record<TelcA2OfficialMcKey, string>;
  correctKey: TelcA2OfficialMcKey;
  transcript: TelcA2TranscriptLine[];
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface TelcA2HoerenTeil3Item {
  number: 11 | 12 | 13 | 14 | 15;
  personOrTopic: string;
  correctKey: TelcA2OfficialMatchKey;
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface TelcA2OfficialHoeren {
  durationMinutes: 20;
  maxPoints: 15;
  teil1: {
    titleDe: string;
    instructionDe: string;
    instructionAr: string;
    maxPlays: 2;
    items: [
      TelcA2HoerenTeil1Item,
      TelcA2HoerenTeil1Item,
      TelcA2HoerenTeil1Item,
      TelcA2HoerenTeil1Item,
      TelcA2HoerenTeil1Item,
    ];
  };
  teil2: {
    titleDe: string;
    instructionDe: string;
    instructionAr: string;
    maxPlays: 1;
    items: [
      TelcA2HoerenTeil2Item,
      TelcA2HoerenTeil2Item,
      TelcA2HoerenTeil2Item,
      TelcA2HoerenTeil2Item,
      TelcA2HoerenTeil2Item,
    ];
  };
  teil3: {
    titleDe: string;
    instructionDe: string;
    instructionAr: string;
    conversationTitle: string;
    maxPlays: 2;
    transcript: TelcA2TranscriptLine[];
    options: Array<{ key: TelcA2OfficialMatchKey; label: string }>; // 9 options a–i
    items: [
      TelcA2HoerenTeil3Item,
      TelcA2HoerenTeil3Item,
      TelcA2HoerenTeil3Item,
      TelcA2HoerenTeil3Item,
      TelcA2HoerenTeil3Item,
    ];
  };
}

/* ----------------------------------------------------------------------------
 * 2. LESEN (Teil der 50 Min. Lesen & Schreiben · 15 Punkte)
 * -------------------------------------------------------------------------- */

export interface TelcA2WegweiserFloor {
  levelCode: string;
  areas: string[];
}

export interface TelcA2LesenTeil1Item {
  number: 1 | 2 | 3 | 4 | 5;
  situation: string;
  options: {
    a: string;
    b: string;
    c: string; // e.g. "anderes Stockwerk / anderer Ort"
  };
  correctKey: TelcA2OfficialMcKey;
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface TelcA2LesenTeil2Item {
  number: 6 | 7 | 8 | 9 | 10;
  statement: string;
  correctKey: TelcA2OfficialRfKey;
  /** Exact verbatim substring inside articleParagraphs for automatic highlighting */
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface TelcA2LesenTeil3Ad {
  key: TelcA2OfficialAdKey;
  title: string;
  body: string;
  meta?: string;
}

export interface TelcA2LesenTeil3Item {
  number: 11 | 12 | 13 | 14 | 15;
  situation: string;
  correctKey: TelcA2OfficialAdAnswerKey; // a–h or 'x' (exactly 1 'x' per set)
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface TelcA2OfficialLesen {
  maxPoints: 15;
  teil1: {
    titleDe: string;
    instructionDe: string;
    instructionAr: string;
    directoryTitle: string;
    directoryLocationTag: string;
    floors: TelcA2WegweiserFloor[];
    items: [
      TelcA2LesenTeil1Item,
      TelcA2LesenTeil1Item,
      TelcA2LesenTeil1Item,
      TelcA2LesenTeil1Item,
      TelcA2LesenTeil1Item,
    ];
  };
  teil2: {
    titleDe: string;
    instructionDe: string;
    instructionAr: string;
    sourceLabel: string;
    articleTitle: string;
    articleParagraphs: string[];
    items: [
      TelcA2LesenTeil2Item,
      TelcA2LesenTeil2Item,
      TelcA2LesenTeil2Item,
      TelcA2LesenTeil2Item,
      TelcA2LesenTeil2Item,
    ];
  };
  teil3: {
    titleDe: string;
    instructionDe: string;
    instructionAr: string;
    ads: [
      TelcA2LesenTeil3Ad,
      TelcA2LesenTeil3Ad,
      TelcA2LesenTeil3Ad,
      TelcA2LesenTeil3Ad,
      TelcA2LesenTeil3Ad,
      TelcA2LesenTeil3Ad,
      TelcA2LesenTeil3Ad,
      TelcA2LesenTeil3Ad,
    ];
    items: [
      TelcA2LesenTeil3Item,
      TelcA2LesenTeil3Item,
      TelcA2LesenTeil3Item,
      TelcA2LesenTeil3Item,
      TelcA2LesenTeil3Item,
    ];
  };
}

/* ----------------------------------------------------------------------------
 * 3. SCHREIBEN (Teil der 50 Min. Lesen & Schreiben · 15 Punkte)
 * -------------------------------------------------------------------------- */

export interface TelcA2FormStaticField {
  label: string;
  value: string;
}

export interface TelcA2FormFillGap {
  number: 16 | 17 | 18 | 19 | 20;
  fieldLabel: string;
  placeholder: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface TelcA2OfficialSchreiben {
  maxPoints: 15;
  teil1: {
    titleDe: string;
    instructionDe: string;
    instructionAr: string;
    situationText: string;
    formTitle: string;
    staticFields: TelcA2FormStaticField[];
    gaps: [
      TelcA2FormFillGap,
      TelcA2FormFillGap,
      TelcA2FormFillGap,
      TelcA2FormFillGap,
      TelcA2FormFillGap,
    ];
  };
  teil2: {
    titleDe: string;
    instructionDe: string;
    instructionAr: string;
    recipientLabel: string;
    situationDe: string;
    situationAr: string;
    targetWordRange: [number, number]; // e.g. [30, 40]
    contentPoints: [TelcA2BilingualNote, TelcA2BilingualNote, TelcA2BilingualNote];
    redemittel: TelcA2BilingualNote[];
    modelSolutionDe: string;
    modelSolutionAr: string;
  };
}

/* ----------------------------------------------------------------------------
 * 4. SPRECHEN (ca. 15 Min. · 15 Punkte)
 * -------------------------------------------------------------------------- */

export interface TelcA2SpeakingKeywordCard {
  keyword: string;
  keywordAr: string;
  sampleQuestionDe: string;
  sampleAnswerDe: string;
}

export interface TelcA2SpeakingWordCard {
  word: string;
  wordAr: string;
  sampleQuestionDe: string;
  sampleAnswerDe: string;
}

export interface TelcA2ScheduleSlot {
  day: string;
  time: string;
  activity: string;
  busy: boolean;
}

export interface TelcA2OfficialSprechen {
  durationMinutes: 15;
  maxPoints: 15;
  teil1: {
    titleDe: string;
    instructionDe: string;
    instructionAr: string;
    keywordCards: [
      TelcA2SpeakingKeywordCard,
      TelcA2SpeakingKeywordCard,
      TelcA2SpeakingKeywordCard,
      TelcA2SpeakingKeywordCard,
      TelcA2SpeakingKeywordCard,
      TelcA2SpeakingKeywordCard,
      TelcA2SpeakingKeywordCard,
    ]; // Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby
    followUpSpelling: {
      promptDe: string;
      promptAr: string;
      exampleWord: string;
      sampleAnswerDe: string;
    };
    followUpNumbers: {
      promptDe: string;
      promptAr: string;
      exampleValue: string;
      sampleAnswerDe: string;
    };
  };
  teil2: {
    titleDe: string;
    instructionDe: string;
    instructionAr: string;
    themeA: {
      themeTitleDe: string;
      themeTitleAr: string;
      cards: [
        TelcA2SpeakingWordCard,
        TelcA2SpeakingWordCard,
        TelcA2SpeakingWordCard,
        TelcA2SpeakingWordCard,
      ];
    };
    themeB: {
      themeTitleDe: string;
      themeTitleAr: string;
      cards: [
        TelcA2SpeakingWordCard,
        TelcA2SpeakingWordCard,
        TelcA2SpeakingWordCard,
        TelcA2SpeakingWordCard,
      ];
    };
  };
  teil3: {
    titleDe: string;
    instructionDe: string;
    instructionAr: string;
    taskTitleDe: string;
    scenarioDe: string;
    scenarioAr: string;
    calendarOwnerA: string;
    calendarA: TelcA2ScheduleSlot[];
    calendarOwnerB: string;
    calendarB: TelcA2ScheduleSlot[];
    redemittel: TelcA2BilingualNote[];
    sampleDialogue: TelcA2TranscriptLine[];
  };
}

/* ----------------------------------------------------------------------------
 * COMPLETE OFFICIAL TELC DEUTSCH A2 (START DEUTSCH 2) MODEL EXAM SET
 * -------------------------------------------------------------------------- */

export interface TelcA2OfficialSet {
  id: string;
  setNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;
  code: string; // e.g. 'A2-SET-01'
  titleDe: string;
  subtitleDe: string;
  themeDe: string;
  themeAr: string;
  wegweiserTheme: string;
  writtenMinutes: 70; // 20 Min. Hören + 50 Min. Lesen & Schreiben
  oralMinutes: 15;
  maxPoints: 60;
  passPoints: 36;
  isFreeForGuests: boolean;
  hoeren: TelcA2OfficialHoeren;
  lesen: TelcA2OfficialLesen;
  schreiben: TelcA2OfficialSchreiben;
  sprechen: TelcA2OfficialSprechen;
}

export interface TelcA2OfficialAnswerState {
  hoerenT1: Record<number, string>;
  hoerenT2: Record<number, TelcA2OfficialMcKey>;
  hoerenT3: Record<number, TelcA2OfficialMatchKey>;
  lesenT1: Record<number, TelcA2OfficialMcKey>;
  lesenT2: Record<number, TelcA2OfficialRfKey>;
  lesenT3: Record<number, TelcA2OfficialAdAnswerKey>;
  schreibenT1: Record<number, string>;
  schreibenT2Draft: string;
  schreibenT2Checklist: [boolean, boolean, boolean];
  sprechenSelfScore: number; // 0..15
}

export interface TelcA2OfficialScoreSummary {
  hoeren: { earned: number; max: 15; t1: number; t2: number; t3: number };
  lesen: { earned: number; max: 15; t1: number; t2: number; t3: number };
  schreiben: { earned: number; max: 15; t1: number; t2: number };
  sprechen: { earned: number; max: 15 };
  totalPoints: number;
  maxPoints: 60;
  percentage: number;
  passed: boolean;
  gradeDe: 'Sehr gut' | 'Gut' | 'Befriedigend' | 'Ausreichend' | 'Nicht bestanden';
}
