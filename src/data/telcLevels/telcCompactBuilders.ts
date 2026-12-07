import type {
  TelcA1OfficialExam,
  TelcA2AdKey,
  TelcA2MatchKey,
  TelcA2OfficialExam,
  TelcB1AdKey,
  TelcB1OfficialExam,
  TelcB1WordBankKey,
  TelcFormGap,
  TelcMcItem,
  TelcRfItem,
} from '../../types/telcLevels';

function autoAccepted(answer: string): string[] {
  const clean = answer.trim();
  const out = new Set<string>([clean, clean.toLowerCase()]);
  if (clean.includes(',')) {
    const [a, b] = clean.split(',').map((s) => s.trim());
    if (a && b) {
      out.add(`${b} ${a}`);
      out.add(`${a} ${b}`);
    }
  }
  if (clean.includes('€')) {
    out.add(clean.replace(/\s*€/g, '').trim());
    out.add(clean.replace(/€/g, 'Euro').trim());
  }
  if (clean.includes('-')) {
    out.add(clean.replace(/-/g, ' '));
    out.add(clean.replace(/-/g, ''));
  }
  return Array.from(out);
}

export function mkMc(
  number: number,
  prompt: string,
  a: string,
  b: string,
  c: string,
  correctKey: 'a' | 'b' | 'c',
  explanationDe?: string
): TelcMcItem {
  const opts = { a, b, c };
  return {
    number,
    prompt,
    options: opts,
    correctKey,
    explanationDe: explanationDe || `Richtig ist ${correctKey.toUpperCase()}: ${opts[correctKey]}`,
  };
}

export function mkRf(
  number: number,
  statement: string,
  isTrue: boolean,
  explanationDe: string,
  contextTitle?: string,
  contextText?: string
): TelcRfItem {
  return {
    number,
    statement,
    contextTitle,
    contextText,
    correctKey: isTrue ? 'richtig' : 'falsch',
    explanationDe,
  };
}

export function mkGap(number: number, label: string, displayAnswer: string, extraAccepted?: string[]): TelcFormGap {
  return {
    number,
    label,
    placeholder: label,
    acceptedAnswers: Array.from(new Set([...autoAccepted(displayAnswer), ...(extraAccepted ?? [])])),
    displayAnswer,
    explanationDe: `Korrekte Angabe aus dem Text: ${displayAnswer}`,
  };
}

/* ============================================================================
 * COMPACT BUILDER FOR TELC A1 (Start Deutsch 1 — 60 Punkte)
 * ========================================================================== */
export interface A1CompactSpec {
  examNumber: number;
  themeDe: string;
  themeAr: string;
  h1: [string, string, string, string, string, 'a' | 'b' | 'c'][]; // 6× [transcript, q, a, b, c, sol]
  h2: [string, string, boolean][]; // 4× [transcript, stmt, sol]
  h3: [string, string, string, string, string, 'a' | 'b' | 'c'][]; // 5× [transcript, q, a, b, c, sol]
  l1Texts: [[string, string], [string, string]]; // 2× [title, body]
  l1Items: [string, boolean, string][]; // 5× [stmt, sol, expl]
  l2: [string, [string, string, string], [string, string, string], 'a' | 'b'][]; // 5× [sit, [url,title,body], [url,title,body], sol]
  l3: [string, string, string, boolean][]; // 5× [ctxTitle, signText, stmt, sol]
  formTitle: string;
  formContext: string;
  formGaps: [string, string][]; // 5× [label, answer]
  mailSituation: string;
  mailPoints: [string, string, string];
  mailModel: string;
  spellWord: string;
  phoneNumber: string;
  sampleIntro: string;
  speakTheme: string;
  wordCards: [string, string, string][]; // 4× [word, q, a]
  picCards: [string, string, string, string][]; // 4× [label, icon, req, react]
}

export function buildTelcA1Exam(s: A1CompactSpec): TelcA1OfficialExam {
  return {
    id: `telc-a1-modell-${s.examNumber}`,
    level: 'A1',
    examNumber: s.examNumber,
    label: `telc Deutsch A1 · Modellprüfung ${s.examNumber}`,
    themeDe: s.themeDe,
    themeAr: s.themeAr,
    isFreeForGuests: s.examNumber === 1,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören sechs kurze Alltagsgespräche (1–6). Wählen Sie jeweils a, b oder c.',
        transcript: s.h1.map((x, i) => ({ speaker: `Gespräch ${i + 1}`, text: x[0] })),
        items: s.h1.map((x, i) => mkMc(i + 1, x[1], x[2], x[3], x[4], x[5])),
      },
      teil2: {
        instructionDe: 'Sie hören vier Durchsagen (7–10). Entscheiden Sie: Richtig oder Falsch?',
        transcript: s.h2.map((x, i) => ({ speaker: `Durchsage ${i + 7}`, text: x[0] })),
        items: s.h2.map((x, i) => mkRf(i + 7, x[1], x[2], x[0])),
      },
      teil3: {
        instructionDe: 'Sie hören fünf Nachrichten am Telefon (11–15). Wählen Sie a, b oder c.',
        transcript: s.h3.map((x, i) => ({ speaker: `Nachricht ${i + 11}`, text: x[0] })),
        items: s.h3.map((x, i) => mkMc(i + 11, x[1], x[2], x[3], x[4], x[5])),
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die zwei kurzen Texte und entscheiden Sie für 16–20: Richtig oder Falsch?',
        texts: [
          { id: 't1', title: s.l1Texts[0][0], body: s.l1Texts[0][1] },
          { id: 't2', title: s.l1Texts[1][0], body: s.l1Texts[1][1] },
        ],
        items: s.l1Items.map((x, i) => mkRf(16 + i, x[0], x[1], x[2])),
      },
      teil2: {
        instructionDe: 'Lesen Sie die fünf Situationen (21–25) und wählen Sie die passende Internetanzeige (a oder b).',
        items: s.l2.map((x, i) => ({
          number: 21 + i,
          situation: x[0],
          adA: { url: x[1][0], title: x[1][1], body: x[1][2] },
          adB: { url: x[2][0], title: x[2][1], body: x[2][2] },
          correctKey: x[3],
          explanationDe: `Anzeige ${x[3].toUpperCase()} erfüllt genau diese Anforderung.`,
        })),
      },
      teil3: {
        instructionDe: 'Lesen Sie die fünf Schilder (26–30) und entscheiden Sie: Richtig oder Falsch?',
        items: s.l3.map((x, i) => mkRf(26 + i, x[2], x[3], x[1], x[0], x[1])),
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Lesen Sie den kurzen Text und ergänzen Sie die 5 fehlenden Angaben im Formular.',
        formTitle: s.formTitle,
        contextText: s.formContext,
        gaps: s.formGaps.map((g, i) => mkGap(i + 1, g[0], g[1])),
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze E-Mail (ca. 30 Wörter) zu allen drei Punkten mit Anrede und Gruß.',
        situation: s.mailSituation,
        leitpunkte: s.mailPoints,
        minWords: 28,
        redemittel: [
          'Liebe/r ..., / Sehr geehrte Damen und Herren,',
          'ich schreibe Ihnen / dir, weil ...',
          'Ich möchte gern ... / Können Sie mir bitte ...?',
          'Viele Grüße / Mit freundlichen Grüßen',
        ],
        modelSolution: s.mailModel,
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Sich vorstellen, buchstabieren & Zahlen (~3 Min.)',
        instructionDe: 'Stellen Sie sich kurz vor, buchstabieren Sie das Wort und nennen Sie die Telefonnummer.',
        keywords: ['Name', 'Alter', 'Land', 'Wohnort', 'Sprachen', 'Beruf', 'Hobbys'],
        spellWord: s.spellWord,
        phoneNumber: s.phoneNumber,
        sampleIntro: s.sampleIntro,
      },
      teil2: {
        title: 'Teil 2: Wortkarten – Fragen stellen & antworten (~6 Min.)',
        instructionDe: 'Stellen Sie Ihrem Partner Fragen zu den Wortkarten und antworten Sie kurz.',
        themeLabel: s.speakTheme,
        wordCards: s.wordCards.map((w) => ({ word: w[0], sampleQuestion: w[1], sampleAnswer: w[2] })),
      },
      teil3: {
        title: 'Teil 3: Bildkarten – Bitten formulieren & reagieren (~6 Min.)',
        instructionDe: 'Formulieren Sie eine höfliche Bitte zu jeder Bildkarte und reagieren Sie passend.',
        pictureCards: s.picCards.map((p) => ({
          cardLabel: p[0],
          iconCue: p[1],
          sampleRequest: p[2],
          sampleReaction: p[3],
        })),
      },
    },
  };
}

/* ============================================================================
 * COMPACT BUILDER FOR TELC A2 (Start Deutsch 2 — 60 Punkte)
 * ========================================================================== */
const A2_MATCH_KEYS: TelcA2MatchKey[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
const A2_AD_KEYS: TelcA2AdKey[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export interface A2CompactSpec {
  examNumber: number;
  themeDe: string;
  themeAr: string;
  h1: [string, string, string, string, string, 'a' | 'b' | 'c'][]; // 5
  h2Title: string;
  h2Dialog: [string, string][];
  h2Options: string[]; // 7 (a..g)
  h2Items: [string, TelcA2MatchKey, string][]; // 5 (6..10)
  h3: [string, string, string, string, string, 'a' | 'b' | 'c'][]; // 5 (11..15)
  boardTitle: string;
  boardFloors: [string, string][];
  l1: [string, string, string, string, 'a' | 'b' | 'c'][]; // 5 (16..20)
  articleTitle: string;
  articleParagraphs: string[];
  l2: [string, boolean, string][]; // 5 (21..25)
  ads: [string, string][]; // 8 (a..h) [title, body]
  l3: [string, TelcA2AdKey, string][]; // 5 (26..30)
  formTitle: string;
  formContext: string;
  formGaps: [string, string][]; // 5
  mailSituation: string;
  mailPoints: [string, string, string];
  mailModel: string;
  s1Cards: [string, string, string][]; // 4
  s2Title: string;
  s2Points: [string, string, string, string];
  s2Monologue: string;
  s3Scenario: string;
  s3Hint: string;
  s3Dialog: [string, string][];
}

export function buildTelcA2Exam(s: A2CompactSpec): TelcA2OfficialExam {
  return {
    id: `telc-a2-modell-${s.examNumber}`,
    level: 'A2',
    examNumber: s.examNumber,
    label: `telc Deutsch A2 · Modellprüfung ${s.examNumber}`,
    themeDe: s.themeDe,
    themeAr: s.themeAr,
    isFreeForGuests: s.examNumber === 1,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören fünf Alltagsansagen (1–5). Wählen Sie jeweils a, b oder c.',
        transcript: s.h1.map((x, i) => ({ speaker: `Ansage ${i + 1}`, text: x[0] })),
        items: s.h1.map((x, i) => mkMc(i + 1, x[1], x[2], x[3], x[4], x[5])),
      },
      teil2: {
        instructionDe: 'Sie hören ein Alltagsgespräch. Ordnen Sie den Angaben (6–10) die richtige Option (a–g) zu.',
        conversationTitle: s.h2Title,
        transcript: s.h2Dialog.map((d) => ({ speaker: d[0], text: d[1] })),
        options: s.h2Options.map((label, i) => ({ key: A2_MATCH_KEYS[i], label })),
        items: s.h2Items.map((x, i) => ({
          number: 6 + i,
          prompt: x[0],
          correctKey: x[1],
          explanationDe: x[2],
        })),
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Alltagsgespräche (11–15). Wählen Sie jeweils a, b oder c.',
        transcript: s.h3.map((x, i) => ({ speaker: `Gespräch ${i + 11}`, text: x[0] })),
        items: s.h3.map((x, i) => mkMc(11 + i, x[1], x[2], x[3], x[4], x[5])),
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die Informationstafel und wählen Sie für 16–20 die passende Lösung (a, b oder c).',
        boardTitle: s.boardTitle,
        boardFloors: s.boardFloors.map((f) => ({ levelLabel: f[0], departments: f[1] })),
        items: s.l1.map((x, i) => mkMc(16 + i, x[0], x[1], x[2], x[3], x[4])),
      },
      teil2: {
        instructionDe: 'Lesen Sie den Zeitungsartikel und entscheiden Sie für 21–25: Richtig oder Falsch?',
        articleTitle: s.articleTitle,
        articleParagraphs: s.articleParagraphs,
        items: s.l2.map((x, i) => mkRf(21 + i, x[0], x[1], x[2])),
      },
      teil3: {
        instructionDe: 'Lesen Sie die fünf Situationen (26–30) und wählen Sie die passende Anzeige (a–h).',
        ads: s.ads.map((a, i) => ({ key: A2_AD_KEYS[i], title: a[0], body: a[1] })),
        situations: s.l3.map((x, i) => ({
          number: 26 + i,
          text: x[0],
          correctKey: x[1],
          explanationDe: x[2],
        })),
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Lesen Sie die Angaben und tragen Sie die 5 fehlenden Informationen korrekt ins Formular ein.',
        formTitle: s.formTitle,
        contextText: s.formContext,
        gaps: s.formGaps.map((g, i) => mkGap(i + 1, g[0], g[1])),
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine E-Mail (ca. 45–60 Wörter) zu allen drei Leitpunkten.',
        situation: s.mailSituation,
        leitpunkte: s.mailPoints,
        minWords: 45,
        redemittel: [
          'Hallo / Liebe/r ..., vielen Dank für deine Nachricht!',
          'Ich möchte gern ... / Leider kann ich nicht, weil ...',
          'Passt es dir am ... um ... Uhr?',
          'Bis bald und viele Grüße',
        ],
        modelSolution: s.mailModel,
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Sich kennenlernen (4 Stichwortkarten · ~3 Min.)',
        instructionDe: 'Stellen Sie Ihrem Partner Fragen zu den 4 Stichwortkarten und antworten Sie ausführlich.',
        keywordCards: s.s1Cards.map((c) => ({ keyword: c[0], sampleQuestion: c[1], sampleAnswer: c[2] })),
      },
      teil2: {
        title: 'Teil 2: Über ein Alltagsthema sprechen (~6 Min.)',
        instructionDe: 'Erzählen Sie Ihrem Partner zusammenhängend zu allen vier Stichpunkten.',
        topicCardTitle: s.s2Title,
        guidingPoints: s.s2Points,
        redemittel: [
          'Ich möchte heute über das Thema ... sprechen.',
          'Normalerweise mache ich das ..., weil ...',
          'Besonders wichtig finde ich ..., und wie ist das bei dir?',
        ],
        sampleMonologue: s.s2Monologue,
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: 'Finden Sie zusammen mit Ihrem Partner eine Lösung und vereinbaren Sie konkrete Details.',
        scenario: s.s3Scenario,
        scheduleHint: s.s3Hint,
        redemittel: [
          'Wollen wir am ... gemeinsam ...?',
          'Das ist eine gute Idee! Wer übernimmt ...?',
          'Super, dann treffen wir uns um ...!',
        ],
        sampleDialogue: s.s3Dialog.map((d) => ({ speaker: d[0], text: d[1] })),
      },
    },
  };
}

/* ============================================================================
 * COMPACT BUILDER FOR TELC B1 (Zertifikat Deutsch — 300 Punkte)
 * ========================================================================== */
const B1_HEAD_KEYS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'] as const;
const B1_AD_KEYS: TelcB1AdKey[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'];
const B1_WB_KEYS: TelcB1WordBankKey[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o'];

export interface B1CompactSpec {
  examNumber: number;
  themeDe: string;
  themeAr: string;
  lv1Headings: string[]; // 10 (a..j)
  lv1Texts: [string, typeof B1_HEAD_KEYS[number]][]; // 5
  lv2Title: string;
  lv2Subtitle: string;
  lv2Paragraphs: string[];
  lv2Questions: [string, string, string, string, 'a' | 'b' | 'c'][]; // 5 (6..10)
  lv3Ads: [string, string][]; // 12 (a..l)
  lv3Sits: [string, TelcB1AdKey | 'x'][]; // 10 (11..20)
  sb1Title: string;
  sb1Body: string; // [21]..[30]
  sb1Items: [string, string, string, 'a' | 'b' | 'c', string][]; // 10
  sb2Title: string;
  sb2Body: string; // [31]..[40]
  sb2Words: string[]; // 15 (a..o)
  sb2Keys: [TelcB1WordBankKey, string][]; // 10
  hv1Title: string;
  hv1: [string, string, boolean][]; // 5 (41..45) [transcript, stmt, sol]
  hv2Title: string;
  hv2Dialog: [string, string][];
  hv2Stmts: [string, boolean, string][]; // 10 (46..55)
  hv3Title: string;
  hv3: [string, string, boolean][]; // 5 (56..60)
  writeTitle: string;
  writeSender: string;
  writeIncoming: string;
  writePoints: [string, string, string, string];
  writeModel: string;
  s2Topic: string;
  s2Impulse: string;
  s2Sample: string;
  s3Scenario: string;
  s3Points: [string, string, string, string];
  s3Dialog: [string, string][];
}

export function buildTelcB1Exam(s: B1CompactSpec): TelcB1OfficialExam {
  return {
    id: `telc-b1-modell-${s.examNumber}`,
    level: 'B1',
    examNumber: s.examNumber,
    label: `telc Deutsch B1 · Modellprüfung ${s.examNumber}`,
    themeDe: s.themeDe,
    themeAr: s.themeAr,
    isFreeForGuests: s.examNumber === 1,
    leseverstehen: {
      teil1: {
        instructionDe:
          'Lesen Sie zuerst die fünf Texte (1–5) und danach die zehn Überschriften (a–j). Welche Überschrift passt zu welchem Text? Jede Überschrift darf nur einmal verwendet werden.',
        headings: s.lv1Headings.map((text, i) => ({ key: B1_HEAD_KEYS[i], text })),
        texts: s.lv1Texts.map((t, i) => ({
          number: i + 1,
          text: t[0],
          correctKey: t[1],
          explanationDe: `Überschrift ${t[1].toUpperCase()} gibt den zentralen Inhalt von Text ${i + 1} genau wieder.`,
        })),
      },
      teil2: {
        instructionDe: 'Lesen Sie den Zeitungsartikel und wählen Sie für die Aufgaben 6–10 jeweils die richtige Antwort (a, b oder c).',
        articleTitle: s.lv2Title,
        articleSubtitle: s.lv2Subtitle,
        articleParagraphs: s.lv2Paragraphs,
        questions: s.lv2Questions.map((q, i) => mkMc(6 + i, q[0], q[1], q[2], q[3], q[4])),
      },
      teil3: {
        instructionDe:
          'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (a–l). Welche Anzeige passt? Falls keine passt, wählen Sie „x“.',
        ads: s.lv3Ads.map((a, i) => ({ key: B1_AD_KEYS[i], title: a[0], body: a[1] })),
        situations: s.lv3Sits.map((sit, i) => ({
          number: 11 + i,
          text: sit[0],
          correctKey: sit[1],
          explanationDe:
            sit[1] === 'x'
              ? 'Unter den zwölf Anzeigen (a–l) findet sich kein passendes Angebot -> x.'
              : `Anzeige ${sit[1].toUpperCase()} deckt genau die Anforderungen dieser Situation ab.`,
        })),
      },
    },
    sprachbausteine: {
      teil1: {
        instructionDe: 'Lesen Sie den Text und wählen Sie für jede Lücke (21–30) das richtige Wort (a, b oder c).',
        title: s.sb1Title,
        bodyWithGaps: s.sb1Body,
        items: s.sb1Items.map((it, i) => ({
          number: 21 + i,
          options: { a: it[0], b: it[1], c: it[2] },
          correctKey: it[3],
          explanationDe: it[4],
        })),
      },
      teil2: {
        instructionDe: 'Lesen Sie den Brief und ergänzen Sie die Lücken (31–40) mit den Wörtern aus der Wortbox (a–o).',
        title: s.sb2Title,
        bodyWithGaps: s.sb2Body,
        wordBank: s.sb2Words.map((word, i) => ({ key: B1_WB_KEYS[i], word })),
        items: s.sb2Keys.map((k, i) => ({
          number: 31 + i,
          correctKey: k[0],
          explanationDe: k[1],
        })),
      },
    },
    hoerverstehen: {
      teil1: {
        instructionDe: 'Sie hören fünf Personen zu einem Alltagsthema (41–45). Entscheiden Sie: Richtig (+) oder Falsch (-)?',
        title: s.hv1Title,
        transcript: s.hv1.map((x, i) => ({ speaker: `Sprecher ${i + 1} (${41 + i})`, text: x[0] })),
        statements: s.hv1.map((x, i) => mkRf(41 + i, x[1], x[2], x[0])),
      },
      teil2: {
        instructionDe: 'Sie hören ein Radiointerview (46–55). Entscheiden Sie beim Hören: Richtig (+) oder Falsch (-)?',
        title: s.hv2Title,
        transcript: s.hv2Dialog.map((d) => ({ speaker: d[0], text: d[1] })),
        statements: s.hv2Stmts.map((x, i) => mkRf(46 + i, x[0], x[1], x[2])),
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Durchsagen oder Nachrichten (56–60). Entscheiden Sie: Richtig (+) oder Falsch (-)?',
        title: s.hv3Title,
        transcript: s.hv3.map((x, i) => ({ speaker: `Durchsage ${56 + i}`, text: x[0] })),
        statements: s.hv3.map((x, i) => mkRf(56 + i, x[1], x[2], x[0])),
      },
    },
    schreiben: {
      instructionDe: 'Lesen Sie die E-Mail und schreiben Sie eine vollständige Antwort (mind. 100 Wörter) zu allen vier Leitpunkten.',
      title: s.writeTitle,
      incomingSender: s.writeSender,
      incomingText: s.writeIncoming,
      leitpunkte: s.writePoints,
      minWords: 100,
      redemittel: [
        'Vielen Dank für deine liebe Nachricht! Ich habe mich sehr gefreut...',
        'Zu deiner ersten Frage möchte ich dir gern sagen, dass...',
        'Außerdem schlage ich vor, dass wir...',
        'Ich freue mich schon auf deine Antwort! Herzliche Grüße',
      ],
      modelSolution: s.writeModel,
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Kontaktaufnahme (~3 Min.)',
        instructionDe: 'Lernen Sie Ihren Gesprächspartner kennen und stellen Sie mindestens drei Rückfragen.',
        prompts: ['Name & Herkunft', 'Wohnort & Alltag', 'Beruf / Ausbildung / Studium', 'Deutschlernen & Ziele', 'Freizeit & Interessen'],
        redemittel: [
          'Hallo, ich heiße ... und lebe seit ... in Deutschland.',
          'Was machst du beruflich oder welche Ausbildung interessiert dich?',
          'Wie bereitest du dich auf die B1-Prüfung vor?',
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Hallo! Ich bin Yassine, komme aus Marokko und mache hier gerade eine Ausbildung. Und wie heißt du?' },
          { speaker: 'Teilnehmer B', text: 'Hallo Yassine, ich bin Miriam aus Tunesien. Ich arbeite in einer Praxis und möchte mit B1 bald die B2-Prüfung anschließen.' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über ein Thema sprechen (~6 Min.)',
        instructionDe: 'Berichten Sie über die Aussage, bringen Sie eigene Erfahrungen ein und diskutieren Sie mit Ihrem Partner.',
        topicTitle: s.s2Topic,
        impulseStatement: s.s2Impulse,
        partnerQuestions: [
          'Welche Erfahrungen haben Sie persönlich damit gemacht?',
          'Wie ist die Situation in Ihrem Heimatland?',
          'Welche Vor- und Nachteile sehen Sie?',
        ],
        redemittel: [
          'In meinem Beispiel geht es um das Thema ...',
          'Aus eigener Erfahrung kann ich bestätigen, dass ...',
          'Einerseits ..., andererseits muss man beachten, dass ...',
        ],
        sampleAnswer: s.s2Sample,
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: 'Organisieren Sie das Vorhaben Schritt für Schritt gemeinsam mit Ihrem Partner.',
        scenario: s.s3Scenario,
        planningPoints: [...s.s3Points],
        redemittel: [
          'Wollen wir zuerst überlegen, wann es am besten passt?',
          'Ich schlage vor, dass wir ... Was hältst du davon?',
          'Einverstanden! Dann übernehme ich ...',
        ],
        sampleDialogue: s.s3Dialog.map((d) => ({ speaker: d[0], text: d[1] })),
      },
    },
  };
}
