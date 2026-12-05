export type TelcB2SubtestTabId =
  | 'leseverstehen'
  | 'sprachbausteine'
  | 'hoerverstehen'
  | 'schreiben'
  | 'sprechen'
  | 'ergebnis';

export interface TelcB2HeadingOption {
  key: 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 'j';
  text: string;
}

export interface TelcB2ReadingPart1Item {
  number: 1 | 2 | 3 | 4 | 5;
  text: string;
  correctKey: TelcB2HeadingOption['key'];
  explanationDe: string;
  explanationAr: string;
}

export interface TelcB2ReadingPart2Article {
  id: 'art1' | 'art2';
  label: string; // e.g. "Artikel 1"
  title: string;
  paragraphs: string[];
}

export interface TelcB2ReadingPart2Question {
  number: 6 | 7 | 8 | 9 | 10;
  articleId: 'art1' | 'art2';
  prompt: string;
  options: [
    { key: 'a'; label: string },
    { key: 'b'; label: string },
    { key: 'c'; label: string },
  ];
  correctKey: 'a' | 'b' | 'c';
  explanationDe: string;
  explanationAr: string;
}

export type TelcB2AdKey =
  | 'a'
  | 'b'
  | 'c'
  | 'd'
  | 'e'
  | 'f'
  | 'g'
  | 'h'
  | 'i'
  | 'j'
  | 'k'
  | 'l';

export interface TelcB2ReadingPart3Ad {
  key: TelcB2AdKey;
  title: string;
  body: string;
}

export interface TelcB2ReadingPart3Situation {
  number: 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;
  text: string;
  correctKey: TelcB2AdKey | 'x'; // 'x' = keine passende Anzeige (official telc B2 rule)
  explanationDe: string;
  explanationAr: string;
}

export interface TelcB2SprachbausteinePart1Item {
  number: 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30;
  options: [
    { key: 'a'; label: string },
    { key: 'b'; label: string },
    { key: 'c'; label: string },
  ];
  correctKey: 'a' | 'b' | 'c';
  explanationDe: string;
  explanationAr: string;
}

export type TelcB2WordBoxKey =
  | 'a'
  | 'b'
  | 'c'
  | 'd'
  | 'e'
  | 'f'
  | 'g'
  | 'h'
  | 'i'
  | 'j'
  | 'k'
  | 'l'
  | 'm'
  | 'n'
  | 'o';

export interface TelcB2WordBoxOption {
  key: TelcB2WordBoxKey;
  word: string;
}

export interface TelcB2SprachbausteinePart2Item {
  number: 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40;
  correctKey: TelcB2WordBoxKey;
  explanationDe: string;
  explanationAr: string;
}

export interface TelcB2ListeningTranscriptLine {
  speaker: string;
  text: string;
}

export interface TelcB2ListeningStatement {
  number: number; // 41..45 (Teil 1), 46..55 (Teil 2), 56..60 (Teil 3)
  statement: string;
  correctKey: '+' | '-'; // Richtig [+] / Falsch [-]
  explanationDe: string;
  explanationAr: string;
}

export interface TelcB2WritingOption {
  id: 'A' | 'B';
  kindLabel: 'Aufgabe A: Bitte um Informationen' | 'Aufgabe B: Beschwerde';
  adSource: string;
  adHeadline: string;
  adBody: string;
  adBullets: string[];
  instructionsDe: string;
  leitpunkte: [string, string, string, string];
  modelSolution: string; // >= 150 words
  modelNotesDe: string;
}

export interface TelcB2SpeakingExperienceTopic {
  index: number;
  title: string;
  guidingQuestions: string[];
  sampleAnswerDe: string;
}

export interface TelcB2OfficialExam {
  id: string;
  examNumber: number;
  label: string; // e.g. "B2 Prüfung 1"
  themeDe: string;
  themeAr: string;
  subtitleDe: string;
  isFreeForGuests: boolean;
  sourcePackage?: 'komplettpaket' | 'standard';
  authorLabel?: string;
  // SUBTEST 1: LESEVERSTEHEN (75 Pkt., zusammen mit Sprachbausteinen 90 Min.)
  leseverstehen: {
    teil1: {
      instructionsDe: string;
      headings: TelcB2HeadingOption[]; // 10 (a–j)
      items: TelcB2ReadingPart1Item[]; // 5 (Aufgaben 1–5), 5 Pkt. je Aufgabe = 25 Pkt.
    };
    teil2: {
      instructionsDe: string;
      articles: [TelcB2ReadingPart2Article, TelcB2ReadingPart2Article];
      questions: TelcB2ReadingPart2Question[]; // 5 (Aufgaben 6–10), 5 Pkt. je Aufgabe = 25 Pkt.
    };
    teil3: {
      instructionsDe: string;
      ads: TelcB2ReadingPart3Ad[]; // 12 (a–l)
      situations: TelcB2ReadingPart3Situation[]; // 10 (Aufgaben 11–20), 2,5 Pkt. je Aufgabe = 25 Pkt., inkl. 'x' bei 1-2 Aufgaben
    };
  };
  // SUBTEST 2: SPRACHBAUSTEINE (30 Pkt.)
  sprachbausteine: {
    teil1: {
      instructionsDe: string;
      title: string;
      salutation: string;
      bodyWithGaps: string; // contains [21] .. [30]
      closing: string;
      items: TelcB2SprachbausteinePart1Item[]; // 10 (21–30), 1,5 Pkt. je Aufgabe = 15 Pkt.
    };
    teil2: {
      instructionsDe: string;
      title: string;
      bodyWithGaps: string; // contains [31] .. [40]
      wordBox: TelcB2WordBoxOption[]; // 15 (a–o), 5 bleiben übrig
      items: TelcB2SprachbausteinePart2Item[]; // 10 (31–40), 1,5 Pkt. je Aufgabe = 15 Pkt.
    };
  };
  // SUBTEST 3: HÖRVERSTEHEN (75 Pkt., ca. 20 Min., Richtig [+] / Falsch [-])
  hoerverstehen: {
    teil1: {
      title: string;
      instructionsDe: string;
      transcript: TelcB2ListeningTranscriptLine[];
      statements: TelcB2ListeningStatement[]; // 41–45, 5 Pkt. je Aufgabe = 25 Pkt.
    };
    teil2: {
      title: string;
      instructionsDe: string;
      transcript: TelcB2ListeningTranscriptLine[];
      statements: TelcB2ListeningStatement[]; // 46–55, 2,5 Pkt. je Aufgabe = 25 Pkt.
    };
    teil3: {
      title: string;
      instructionsDe: string;
      transcript: TelcB2ListeningTranscriptLine[];
      statements: TelcB2ListeningStatement[]; // 56–60, 5 Pkt. je Aufgabe = 25 Pkt.
    };
  };
  // SUBTEST 4: SCHRIFTLICHER AUSDRUCK (45 Pkt., 30 Min., mind. 150 Wörter)
  schreiben: {
    instructionsDe: string;
    optionA: TelcB2WritingOption;
    optionB: TelcB2WritingOption;
  };
  // SUBTEST 5: MÜNDLICHER AUSDRUCK (75 Pkt., 20 Min. Vorbereitung, ca. 15 Min. Prüfung)
  sprechen: {
    warmup: {
      instructionsDe: string;
      questions: string[];
      sampleExchange: { speaker: string; text: string }[];
    };
    teil1: {
      instructionsDe: string;
      topics: TelcB2SpeakingExperienceTopic[]; // genau 7 Auswahlthemen
    };
    teil2: {
      instructionsDe: string;
      articleTitle: string;
      articleBody: string;
      proArguments: string[];
      contraArguments: string[];
      redemittel: { de: string; ar: string }[];
    };
    teil3: {
      instructionsDe: string;
      taskTitle: string;
      taskScenario: string;
      planningPoints: string[];
      sampleDialogue: { speaker: string; text: string }[];
    };
  };
}

export type TelcB2GradeLabel =
  | 'Sehr gut'
  | 'Gut'
  | 'Befriedigend'
  | 'Ausreichend'
  | 'Nicht bestanden';

export interface TelcB2WritingScoreBreakdown {
  wordCount: number;
  aufgabenbewaeltigung: number; // 0..15
  kommunikativeGestaltung: number; // 0..15
  formaleRichtigkeit: number; // 0..15
  totalPoints: number; // 0..45
  tipsDe: string[];
}

export interface TelcB2OralScoreBreakdown {
  teil1Points: number; // 0..25
  teil2Points: number; // 0..25
  teil3Points: number; // 0..25
  totalPoints: number; // 0..75
}

export interface TelcB2OfficialResultSummary {
  leseverstehen: {
    teil1: number; // /25
    teil2: number; // /25
    teil3: number; // /25
    total: number; // /75
  };
  sprachbausteine: {
    teil1: number; // /15
    teil2: number; // /15
    total: number; // /30
  };
  hoerverstehen: {
    teil1: number; // /25
    teil2: number; // /25
    teil3: number; // /25
    total: number; // /75
  };
  schreiben: {
    total: number; // /45
  };
  writtenTotal: number; // /225
  writtenPassed: boolean; // >= 135
  oralTotal: number; // /75
  oralPassed: boolean; // >= 45
  grandTotal: number; // /300
  overallPassed: boolean; // writtenPassed && oralPassed && grandTotal >= 180
  grade: TelcB2GradeLabel;
}
