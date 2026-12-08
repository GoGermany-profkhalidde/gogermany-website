export type TelcJuniorLevel = 'A1' | 'A2' | 'B1';

export type TelcLevelTabId =
  | 'komplett'
  | 'lesen'
  | 'sprachbausteine'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen';

export type TelcLevelSinglePartId =
  | 'full'
  | 'lesen-t1'
  | 'lesen-t2'
  | 'lesen-t3'
  | 'sb-t1'
  | 'sb-t2'
  | 'hoeren-t1'
  | 'hoeren-t2'
  | 'hoeren-t3'
  | 'schreiben'
  | 'sprechen';

export interface TelcTranscriptLine {
  speaker: string;
  text: string;
}

export interface TelcMcItem {
  number: number;
  prompt: string;
  context?: string;
  options: { a: string; b: string; c: string };
  correctKey: 'a' | 'b' | 'c';
  evidenceQuote?: string;
  explanationDe: string;
  explanationAr?: string;
}

export interface TelcRfItem {
  number: number;
  statement: string;
  contextTitle?: string;
  contextText?: string;
  correctKey: 'richtig' | 'falsch';
  evidenceQuote?: string;
  explanationDe: string;
  explanationAr?: string;
}

export interface TelcFormGap {
  number: number;
  label: string;
  placeholder?: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  explanationDe: string;
}

export interface TelcSpeakingDialogueLine {
  speaker: string;
  text: string;
}

/* ============================================================================
 * TELC B1 (Zertifikat Deutsch) — 300 Punkte (225 schriftlich + 75 mündlich)
 * ========================================================================== */

export interface TelcB1ReadingPart1 {
  instructionDe: string;
  headings: { key: 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 'j'; text: string }[];
  texts: {
    number: number; // 1..5
    text: string;
    correctKey: 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 'j';
    evidenceQuote?: string;
    explanationDe: string;
    explanationAr?: string;
  }[];
}

export interface TelcB1ReadingPart2 {
  instructionDe: string;
  articleTitle: string;
  articleSubtitle: string;
  articleParagraphs: string[];
  questions: TelcMcItem[]; // 6..10
}

export type TelcB1AdKey =
  | 'a' | 'b' | 'c' | 'd' | 'e' | 'f'
  | 'g' | 'h' | 'i' | 'j' | 'k' | 'l';

export interface TelcB1ReadingPart3 {
  instructionDe: string;
  ads: { key: TelcB1AdKey; title: string; body: string }[]; // 12 ads (a-l)
  situations: {
    number: number; // 11..20
    text: string;
    correctKey: TelcB1AdKey | 'x';
    evidenceQuote?: string;
    explanationDe: string;
    explanationAr?: string;
  }[];
}

export interface TelcB1SprachbausteinePart1 {
  instructionDe: string;
  title: string;
  bodyWithGaps: string; // [21]..[30]
  items: {
    number: number; // 21..30
    options: { a: string; b: string; c: string };
    correctKey: 'a' | 'b' | 'c';
    evidenceQuote?: string;
    explanationDe: string;
    explanationAr?: string;
  }[];
}

export type TelcB1WordBankKey =
  | 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h'
  | 'i' | 'j' | 'k' | 'l' | 'm' | 'n' | 'o';

export interface TelcB1SprachbausteinePart2 {
  instructionDe: string;
  title: string;
  bodyWithGaps: string; // [31]..[40]
  wordBank: { key: TelcB1WordBankKey; word: string }[]; // 15 words (a-o)
  items: {
    number: number; // 31..40
    correctKey: TelcB1WordBankKey;
    evidenceQuote?: string;
    explanationDe: string;
    explanationAr?: string;
  }[];
}

export interface TelcB1ListeningPart {
  instructionDe: string;
  title: string;
  transcript: TelcTranscriptLine[];
  statements: TelcRfItem[]; // Teil 1: 41..45, Teil 2: 46..55, Teil 3: 56..60
}

export interface TelcB1WritingTask {
  instructionDe: string;
  title: string;
  incomingSender: string;
  incomingText: string;
  leitpunkte: [string, string, string, string];
  minWords: number;
  redemittel: string[];
  modelSolution: string;
}

export interface TelcB1SpeakingTask {
  teil1: {
    title: string;
    instructionDe: string;
    prompts: string[];
    redemittel: string[];
    sampleDialogue: TelcSpeakingDialogueLine[];
  };
  teil2: {
    title: string;
    instructionDe: string;
    topicTitle: string;
    impulseStatement: string;
    partnerQuestions: string[];
    redemittel: string[];
    sampleAnswer: string;
  };
  teil3: {
    title: string;
    instructionDe: string;
    scenario: string;
    planningPoints: string[];
    redemittel: string[];
    sampleDialogue: TelcSpeakingDialogueLine[];
  };
}

export interface TelcB1OfficialExam {
  id: string;
  level: 'B1';
  examNumber: number;
  label: string;
  themeDe: string;
  themeAr: string;
  isFreeForGuests: boolean;
  sourceBadge?: string;
  leseverstehen: {
    teil1: TelcB1ReadingPart1;
    teil2: TelcB1ReadingPart2;
    teil3: TelcB1ReadingPart3;
  };
  sprachbausteine: {
    teil1: TelcB1SprachbausteinePart1;
    teil2: TelcB1SprachbausteinePart2;
  };
  hoerverstehen: {
    teil1: TelcB1ListeningPart;
    teil2: TelcB1ListeningPart;
    teil3: TelcB1ListeningPart;
  };
  schreiben: TelcB1WritingTask;
  sprechen: TelcB1SpeakingTask;
}

/* ============================================================================
 * TELC A2 (Start Deutsch 2) — 60 Punkte (je 15 Hören, Lesen, Schreiben, Sprechen)
 * ========================================================================== */

export type TelcA2MatchKey = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g';
export type TelcA2AdKey = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h';

export interface TelcA2OfficialExam {
  id: string;
  level: 'A2';
  examNumber: number;
  label: string;
  themeDe: string;
  themeAr: string;
  isFreeForGuests: boolean;
  sourceBadge?: string;
  hoeren: {
    teil1: {
      instructionDe: string;
      transcript: TelcTranscriptLine[];
      items: TelcMcItem[]; // 1..5
    };
    teil2: {
      instructionDe: string;
      conversationTitle: string;
      transcript: TelcTranscriptLine[];
      options: { key: TelcA2MatchKey; label: string }[]; // a..g (7 options)
      items: {
        number: number; // 6..10
        prompt: string;
        correctKey: TelcA2MatchKey;
        evidenceQuote?: string;
        explanationDe: string;
        explanationAr?: string;
      }[];
    };
    teil3: {
      instructionDe: string;
      transcript: TelcTranscriptLine[];
      items: TelcMcItem[]; // 11..15
    };
  };
  lesen: {
    teil1: {
      instructionDe: string;
      boardTitle: string;
      boardFloors: { levelLabel: string; departments: string }[];
      items: TelcMcItem[]; // 16..20
    };
    teil2: {
      instructionDe: string;
      articleTitle: string;
      articleParagraphs: string[];
      items: TelcRfItem[]; // 21..25
    };
    teil3: {
      instructionDe: string;
      ads: { key: TelcA2AdKey; title: string; body: string }[]; // a..h (8 ads)
      situations: {
        number: number; // 26..30
        text: string;
        correctKey: TelcA2AdKey;
        evidenceQuote?: string;
        explanationDe: string;
        explanationAr?: string;
      }[];
    };
  };
  schreiben: {
    teil1: {
      instructionDe: string;
      formTitle: string;
      contextText: string;
      gaps: TelcFormGap[]; // 5 gaps
    };
    teil2: {
      instructionDe: string;
      situation: string;
      leitpunkte: [string, string, string];
      minWords: number;
      redemittel: string[];
      modelSolution: string;
    };
  };
  sprechen: {
    teil1: {
      title: string;
      instructionDe: string;
      keywordCards: { keyword: string; sampleQuestion: string; sampleAnswer: string }[];
    };
    teil2: {
      title: string;
      instructionDe: string;
      topicCardTitle: string;
      guidingPoints: [string, string, string, string];
      redemittel: string[];
      sampleMonologue: string;
    };
    teil3: {
      title: string;
      instructionDe: string;
      scenario: string;
      scheduleHint: string;
      redemittel: string[];
      sampleDialogue: TelcSpeakingDialogueLine[];
    };
  };
}

/* ============================================================================
 * TELC A1 (Start Deutsch 1) — 60 Punkte (je 15 Hören, Lesen, Schreiben, Sprechen)
 * ========================================================================== */

export interface TelcA1OfficialExam {
  id: string;
  level: 'A1';
  examNumber: number;
  label: string;
  themeDe: string;
  themeAr: string;
  isFreeForGuests: boolean;
  sourceBadge?: string;
  hoeren: {
    teil1: {
      instructionDe: string;
      transcript: TelcTranscriptLine[];
      items: TelcMcItem[]; // 1..6 (6 items)
    };
    teil2: {
      instructionDe: string;
      transcript: TelcTranscriptLine[];
      items: TelcRfItem[]; // 7..10 (4 items)
    };
    teil3: {
      instructionDe: string;
      transcript: TelcTranscriptLine[];
      items: TelcMcItem[]; // 11..15 (5 items)
    };
  };
  lesen: {
    teil1: {
      instructionDe: string;
      texts: { id: string; title: string; body: string }[]; // 2 short emails/notes
      items: TelcRfItem[]; // 16..20 (5 items)
    };
    teil2: {
      instructionDe: string;
      items: {
        number: number; // 21..25 (5 situations, each with 2 internet ads a/b)
        situation: string;
        adA: { url: string; title: string; body: string };
        adB: { url: string; title: string; body: string };
        correctKey: 'a' | 'b';
        evidenceQuote?: string;
        explanationDe: string;
        explanationAr?: string;
      }[];
    };
    teil3: {
      instructionDe: string;
      items: TelcRfItem[]; // 26..30 (5 signs/notices with contextTitle + contextText)
    };
  };
  schreiben: {
    teil1: {
      instructionDe: string;
      formTitle: string;
      contextText: string;
      gaps: TelcFormGap[]; // 5 gaps
    };
    teil2: {
      instructionDe: string;
      situation: string;
      leitpunkte: [string, string, string];
      minWords: number; // ~30
      redemittel: string[];
      modelSolution: string;
    };
  };
  sprechen: {
    teil1: {
      title: string;
      instructionDe: string;
      keywords: string[];
      spellWord: string;
      phoneNumber: string;
      sampleIntro: string;
    };
    teil2: {
      title: string;
      instructionDe: string;
      themeLabel: string;
      wordCards: { word: string; sampleQuestion: string; sampleAnswer: string }[];
    };
    teil3: {
      title: string;
      instructionDe: string;
      pictureCards: {
        cardLabel: string;
        iconCue: string;
        sampleRequest: string;
        sampleReaction: string;
      }[];
    };
  };
}

export type TelcJuniorExam = TelcA1OfficialExam | TelcA2OfficialExam | TelcB1OfficialExam;

export interface TelcLevelProgressRecord {
  examId: string;
  level: TelcJuniorLevel;
  bestPercent: number;
  passed: boolean;
  completedParts: string[];
  updatedAt: string;
}

export type TelcLevelProgressMap = Record<string, TelcLevelProgressRecord>;

export interface TelcLevelScoreResult {
  level: TelcJuniorLevel;
  totalPoints: number;
  maxPoints: number;
  percentage: number;
  passed: boolean;
  gradeDe: 'Sehr gut' | 'Gut' | 'Befriedigend' | 'Ausreichend' | 'Nicht bestanden';
  writtenPoints?: number;
  writtenMax?: number;
  writtenPassed?: boolean;
  oralPoints?: number;
  oralMax?: number;
  oralPassed?: boolean;
  breakdown: {
    label: string;
    earned: number;
    max: number;
  }[];
}
