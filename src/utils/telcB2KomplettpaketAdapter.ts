import rawKomplettpaket from '../data/gogermany_telc_b2_komplettpaket.json';
import type {
  TelcB2AdKey,
  TelcB2HeadingOption,
  TelcB2ListeningTranscriptLine,
  TelcB2OfficialExam,
  TelcB2ReadingPart1Item,
  TelcB2ReadingPart2Question,
  TelcB2ReadingPart3Ad,
  TelcB2ReadingPart3Situation,
  TelcB2SpeakingExperienceTopic,
  TelcB2SprachbausteinePart1Item,
  TelcB2SprachbausteinePart2Item,
  TelcB2WordBoxKey,
  TelcB2WordBoxOption,
  TelcB2WritingOption,
} from '../types/telcB2Official';
import { countTelcWords } from './telcB2OfficialEngine';

export interface RawKomplettpaketMeta {
  brand: string;
  domain: string;
  author: string;
  provider: string;
  level: string;
  format: string;
  scoring: {
    writtenMax: number;
    oralMax: number;
    totalMax: number;
    passWrittenMin: number;
    passOralMin: number;
  };
}

export interface RawKomplettpaketExam {
  id: string;
  title: string;
  level: string;
  provider: string;
  freePreview: boolean;
  leseverstehen: {
    teil1: {
      instruction: string;
      headings: Record<string, string>;
      texts: { id: number; text: string; solution: string }[];
    };
    teil2: {
      instruction: string;
      articles: { title: string; content: string }[];
      questions: {
        id: number;
        question: string;
        options: { a: string; b: string; c: string };
        solution: string;
      }[];
    };
    teil3: {
      instruction: string;
      situations: { id: number; text: string; solution: string }[];
      infoTexts: Record<string, string>;
    };
  };
  sprachbausteine: {
    teil1: {
      instruction: string;
      text: string;
      items: Record<
        string,
        { options: { a: string; b: string; c: string }; solution: string }
      >;
    };
    teil2: {
      instruction: string;
      wordBank: Record<string, string>;
      text: string;
      solutions: Record<string, string>;
    };
  };
  hoerverstehen: {
    teil1: {
      instruction: string;
      transcript: string;
      items: { id: number; statement: string; solution: boolean }[];
    };
    teil2: {
      instruction: string;
      transcript: string;
      items: { id: number; statement: string; solution: boolean }[];
    };
    teil3: {
      instruction: string;
      transcript: string;
      items: { id: number; statement: string; solution: boolean }[];
    };
  };
  schriftlicherAusdruck: {
    minWords: number;
    timeMinutes: number;
    taskA: {
      type: string;
      adTitle: string;
      adText: string;
      prompt: string;
      sampleSolution: string;
    };
    taskB: {
      type: string;
      adTitle: string;
      adText: string;
      prompt: string;
      sampleSolution: string;
    };
  };
  muendlicherAusdruck: {
    teil1: { title: string; topics: string[] };
    teil2: { title: string; topic: string; summary: string };
    teil3: { title: string; task: string };
  };
}

export interface RawKomplettpaketFile {
  meta: RawKomplettpaketMeta;
  exams: RawKomplettpaketExam[];
}

const HEADING_KEYS: TelcB2HeadingOption['key'][] = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j',
];
const AD_KEYS: TelcB2AdKey[] = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l',
];
const WORDBOX_KEYS: TelcB2WordBoxKey[] = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o',
];

const THEME_AR_BY_ID: Record<string, string> = {
  'telc-b2-modelltest-1': 'العمل والصحة والحياة اليومية في ألمانيا',
  'telc-b2-modelltest-2': 'البيئة والسكن والرقمنة',
  'telc-b2-modelltest-3': 'التمريض والطب والدراسة في ألمانيا',
  'telc-b2-modelltest-4': 'الاقتصاد والسفر وحماية المستهلك',
};

function normalizeGapText(text: string): string {
  return text.replace(/\[(\d+)\]\s*_+/g, '[$1]');
}

export function parseNumberedTranscript(
  raw: string,
  defaultSpeaker: string
): TelcB2ListeningTranscriptLine[] {
  const numberedMatches = [...raw.matchAll(/(?:^|\s)(\d{2}):\s+/g)];
  if (numberedMatches.length > 0) {
    const lines: TelcB2ListeningTranscriptLine[] = [];
    for (let i = 0; i < numberedMatches.length; i++) {
      const m = numberedMatches[i];
      const num = m[1];
      const start = (m.index ?? 0) + m[0].length;
      const end =
        i + 1 < numberedMatches.length
          ? numberedMatches[i + 1].index ?? raw.length
          : raw.length;
      const segment = raw.slice(start, end).trim();
      if (segment) {
        lines.push({ speaker: `${defaultSpeaker} ${num}`, text: segment });
      }
    }
    if (lines.length > 0) return lines;
  }

  // Interview-style "Moderator: ... – Dr. Weber: ..."
  const dialogueSegments = raw
    .split(/\s*[–—]\s*(?=[A-ZÄÖÜ][^:]{1,28}:\s)/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (dialogueSegments.length > 1) {
    return dialogueSegments.map((seg) => {
      const colonIdx = seg.indexOf(':');
      if (colonIdx > 0 && colonIdx < 32) {
        return {
          speaker: seg.slice(0, colonIdx).trim(),
          text: seg.slice(colonIdx + 1).trim(),
        };
      }
      return { speaker: defaultSpeaker, text: seg };
    });
  }

  return [{ speaker: defaultSpeaker, text: raw.trim() }];
}

export function extractFourLeitpunkte(prompt: string): [string, string, string, string] {
  const matches = [...prompt.matchAll(/(\d)\)\s*([^]+?)(?=(?:,\s*\d\)|$))/g)];
  const extracted = matches.map((m) => m[2].replace(/[.,\s]+$/, '').trim());
  while (extracted.length < 4) {
    extracted.push(`Leitpunkt ${extracted.length + 1} gemäß Aufgabenstellung behandeln`);
  }
  return [extracted[0], extracted[1], extracted[2], extracted[3]];
}

function splitAdTitleAndBody(raw: string, fallbackKey: string): { title: string; body: string } {
  const idx = raw.indexOf(':');
  if (idx > 2 && idx < 60) {
    return {
      title: raw.slice(0, idx).trim(),
      body: raw.slice(idx + 1).trim(),
    };
  }
  return {
    title: `Info-Text ${fallbackKey.toUpperCase()}`,
    body: raw.trim(),
  };
}

function extractThemeFromTitle(title: string): string {
  const match = /\(([^)]+)\)\s*$/.exec(title);
  return match ? match[1].trim() : title;
}

function buildWritingOption(
  id: 'A' | 'B',
  rawTask: RawKomplettpaketExam['schriftlicherAusdruck']['taskA']
): TelcB2WritingOption {
  const kindLabel =
    id === 'A' ? 'Aufgabe A: Bitte um Informationen' : 'Aufgabe B: Beschwerde';
  const wc = countTelcWords(rawTask.sampleSolution);
  return {
    id,
    kindLabel,
    adSource: `GoGermany Komplettpaket · ${rawTask.type}`,
    adHeadline: rawTask.adTitle,
    adBody: rawTask.adText,
    adBullets: [
      'Mindestens 150 Wörter verfassen (Prüfungszeit: 30 Minuten)',
      'Mindestens 3 der 4 Leitpunkte (oder 2 + eigener Aspekt) abdecken',
      'Formelles B2-Register mit Betreff, Anrede und Grußformel',
    ],
    instructionsDe: rawTask.prompt,
    leitpunkte: extractFourLeitpunkte(rawTask.prompt),
    modelSolution: rawTask.sampleSolution,
    modelNotesDe: `${wc} Wörter · Offizielle B2-Musterlösung aus dem GoGermany Komplettpaket (Prof. Khalid).`,
  };
}

export function adaptKomplettpaketExam(
  raw: RawKomplettpaketExam,
  index: number,
  meta: RawKomplettpaketMeta
): TelcB2OfficialExam {
  const examNumber = index + 1;
  const themeDe = extractThemeFromTitle(raw.title);
  const themeAr = THEME_AR_BY_ID[raw.id] ?? 'امتحان telc B2 الرسمي الكامل';

  // LV Teil 1
  const lv1Headings: TelcB2HeadingOption[] = HEADING_KEYS.map((key) => ({
    key,
    text: raw.leseverstehen.teil1.headings[key] ?? '',
  }));
  const lv1Items: TelcB2ReadingPart1Item[] = raw.leseverstehen.teil1.texts.map((t) => {
    const solKey = t.solution as TelcB2HeadingOption['key'];
    const matchedTitle = raw.leseverstehen.teil1.headings[solKey] ?? solKey.toUpperCase();
    return {
      number: t.id as 1 | 2 | 3 | 4 | 5,
      text: t.text,
      correctKey: solKey,
      explanationDe: `Passende Überschrift ${solKey.toUpperCase()}: „${matchedTitle}“.`,
      explanationAr: `العنوان الصحيح هو (${solKey.toUpperCase()}) لأنه يلخص الفكرة الرئيسية للنص بدقة.`,
    };
  });

  // LV Teil 2
  const art1Raw = raw.leseverstehen.teil2.articles[0];
  const art2Raw = raw.leseverstehen.teil2.articles[1];
  const lv2Questions: TelcB2ReadingPart2Question[] = raw.leseverstehen.teil2.questions.map(
    (q) => {
      const sol = q.solution as 'a' | 'b' | 'c';
      return {
        number: q.id as 6 | 7 | 8 | 9 | 10,
        articleId: q.id <= 7 ? 'art1' : 'art2',
        prompt: q.question,
        options: [
          { key: 'a', label: q.options.a },
          { key: 'b', label: q.options.b },
          { key: 'c', label: q.options.c },
        ],
        correctKey: sol,
        explanationDe: `Korrekte Antwort ${sol.toUpperCase()}: „${q.options[sol]}“.`,
        explanationAr: `الإجابة الصحيحة هي (${sol.toUpperCase()}) وفقاً للتفاصيل الواردة في المقال.`,
      };
    }
  );

  // LV Teil 3
  const lv3Ads: TelcB2ReadingPart3Ad[] = AD_KEYS.map((key) => {
    const parsed = splitAdTitleAndBody(raw.leseverstehen.teil3.infoTexts[key] ?? '', key);
    return { key, title: parsed.title, body: parsed.body };
  });
  const lv3Situations: TelcB2ReadingPart3Situation[] = raw.leseverstehen.teil3.situations.map(
    (sit) => {
      const sol = sit.solution as TelcB2AdKey | 'x';
      const adTitle =
        sol === 'x'
          ? 'Keine passende Anzeige (x)'
          : splitAdTitleAndBody(raw.leseverstehen.teil3.infoTexts[sol] ?? '', sol).title;
      return {
        number: sit.id as 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20,
        text: sit.text,
        correctKey: sol,
        explanationDe:
          sol === 'x'
            ? 'Kein Info-Text erfüllt alle Bedingungen dieser Situation (z. B. Haustierverbot in Text j).'
            : `Info-Text ${sol.toUpperCase()} (${adTitle}) passt exakt zu dieser Situation.`,
        explanationAr:
          sol === 'x'
            ? 'لا يوجد نص إعلاني مناسب تماماً لهذه الحالة (الإجابة الصحيحة: x).'
            : `النص الإعلاني (${sol.toUpperCase()}) يطابق تماماً متطلبات هذه الحالة.`,
      };
    }
  );

  // SB Teil 1
  const sb1Numbers = [21, 22, 23, 24, 25, 26, 27, 28, 29, 30] as const;
  const sb1Items: TelcB2SprachbausteinePart1Item[] = sb1Numbers.map((n) => {
    const entry = raw.sprachbausteine.teil1.items[String(n)];
    const sol = entry.solution as 'a' | 'b' | 'c';
    return {
      number: n,
      options: [
        { key: 'a', label: entry.options.a },
        { key: 'b', label: entry.options.b },
        { key: 'c', label: entry.options.c },
      ],
      correctKey: sol,
      explanationDe: `Richtig ist ${sol.toUpperCase()} („${entry.options[sol]}“).`,
      explanationAr: `الاختيار الصحيح للفراغ [${n}] هو (${sol.toUpperCase()}): ${entry.options[sol]}.`,
    };
  });

  // SB Teil 2
  const sb2WordBox: TelcB2WordBoxOption[] = WORDBOX_KEYS.map((key) => ({
    key,
    word: raw.sprachbausteine.teil2.wordBank[key] ?? '',
  }));
  const sb2Numbers = [31, 32, 33, 34, 35, 36, 37, 38, 39, 40] as const;
  const sb2Items: TelcB2SprachbausteinePart2Item[] = sb2Numbers.map((n) => {
    const sol = raw.sprachbausteine.teil2.solutions[String(n)] as TelcB2WordBoxKey;
    const word = raw.sprachbausteine.teil2.wordBank[sol] ?? '';
    return {
      number: n,
      correctKey: sol,
      explanationDe: `Richtige Ergänzung: ${sol.toUpperCase()}) ${word}.`,
      explanationAr: `الكلمة الصحيحة للفراغ [${n}] هي (${sol.toUpperCase()}): ${word}.`,
    };
  });

  // HV Teil 1–3
  const hv1Statements = raw.hoerverstehen.teil1.items.map((it) => ({
    number: it.id,
    statement: it.statement,
    correctKey: (it.solution ? '+' : '-') as '+' | '-',
    explanationDe: it.solution
      ? 'Diese Aussage stimmt mit der Nachricht überein (Richtig [+]).'
      : 'Diese Aussage widerspricht der gehörten Nachricht (Falsch [-]).',
    explanationAr: it.solution
      ? 'العبارة صحيحة (+) ومطابقة لما ورد في النشرة الإخبارية.'
      : 'العبارة خاطئة (-) وتتناقض مع المعلومات المسموعة.',
  }));

  const hv2Statements = raw.hoerverstehen.teil2.items.map((it) => ({
    number: it.id,
    statement: it.statement,
    correctKey: (it.solution ? '+' : '-') as '+' | '-',
    explanationDe: it.solution
      ? 'Laut Interview mit Frau Dr. Weber trifft diese Aussage zu (Richtig [+]).'
      : 'Diese Aussage wird im Interview so nicht bestätigt bzw. widerlegt (Falsch [-]).',
    explanationAr: it.solution
      ? 'العبارة صحيحة (+) وفقاً للمقابلة الإذاعية.'
      : 'العبارة خاطئة (-) حسب المقابلة المسموعة.',
  }));

  const hv3Statements = raw.hoerverstehen.teil3.items.map((it) => ({
    number: it.id,
    statement: it.statement,
    correctKey: (it.solution ? '+' : '-') as '+' | '-',
    explanationDe: it.solution
      ? 'Die Durchsage bestätigt diese Aussage (Richtig [+]).'
      : 'Die Durchsage nennt andere Angaben (Falsch [-]).',
    explanationAr: it.solution
      ? 'العبارة صحيحة (+) وفقاً للإعلان الصوتي.'
      : 'العبارة خاطئة (-) وتختلف عن الإعلان الصوتي.',
  }));

  // Sprechen Teil 1–3
  const speakingTopics: TelcB2SpeakingExperienceTopic[] =
    raw.muendlicherAusdruck.teil1.topics.map((topicText, idx) => ({
      index: idx + 1,
      title: topicText,
      guidingQuestions: [
        'Wann und wo hat diese Erfahrung stattgefunden?',
        'Was war dabei besonders wichtig oder herausfordernd für Sie?',
        'Was haben Sie daraus für Ihre Zukunft gelernt?',
      ],
      sampleAnswerDe: `Ich möchte heute kurz über das Thema „${topicText}“ sprechen. Diese Erfahrung hat mich persönlich sehr geprägt, weil ich dadurch neue Perspektiven kennengelernt und viel Selbstvertrauen gewonnen habe. Besonders wichtig war für mich die gute Vorbereitung und der Austausch mit anderen Menschen. Abschließend kann ich sagen, dass mir diese Erfahrung auch heute noch in meinem Alltag und für meine Ziele in Deutschland sehr weiterhilft.`,
    }));

  const planningParenMatch = /\(([^)]+)\)/.exec(raw.muendlicherAusdruck.teil3.task);
  const planningPoints = planningParenMatch
    ? planningParenMatch[1]
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : ['Termin & Ort', 'Ablauf & Programm', 'Verpflegung & Budget', 'Aufgabenverteilung'];

  const EXAM_DYNAMIC_COPY: Record<
    string,
    {
      sb1Title: string;
      sb2Title: string;
      hv2Title: string;
      pro: string[];
      contra: string[];
      redemittel: { de: string; ar: string }[];
      teil3Title: string;
      teil3Dialogue: { speaker: string; text: string }[];
    }
  > = {
    'telc-b2-modelltest-1': {
      sb1Title: 'Bewerbungs- und Informationsanfrage (Lücken 21–30)',
      sb2Title: 'Nachhaltige Mobilität in deutschen Städten (Lücken 31–40)',
      hv2Title: 'Rundfunk-Interview: Ausbildungschancen in Deutschland (Aufgaben 46–55)',
      pro: [
        'Bessere Vereinbarkeit von Familie, Freizeit und Beruf durch flexible Zeiteinteilung.',
        'Weniger täglicher Pendelverkehr spart Zeit, Geld und schont das Klima.',
        'Ruhigeres, konzentriertes Arbeiten ohne Störungen im Großraumbüro.',
      ],
      contra: [
        'Gefahr sozialer Isolation und schwächerer Teamzusammenhalt ohne persönlichen Kontakt.',
        'Verschwimmende Grenzen zwischen Arbeitszeit und Privatleben.',
        'Nicht alle Berufe und Haushalte bieten geeignete technische und räumliche Bedingungen.',
      ],
      redemittel: [
        {
          de: 'Einerseits bietet das Homeoffice große Flexibilität, andererseits fehlt oft der direkte Austausch im Team.',
          ar: 'من ناحية يوفر العمل من المنزل مرونة كبيرة، ومن ناحية أخرى يغيب أحياناً التواصل المباشر مع الفريق.',
        },
        {
          de: 'Meiner Ansicht nach wäre ein hybrides Modell mit zwei bis drei Tagen Homeoffice der beste Kompromiss.',
          ar: 'في رأيي سيكون النموذج الهجين بيومين إلى ثلاثة أيام من المنزل أفضل حل وسط.',
        },
      ],
      teil3Title: 'Willkommenstag für neue Auszubildende organisieren',
      teil3Dialogue: [
        {
          speaker: 'Kandidat A',
          text: 'Ich schlage vor, wir starten den Willkommenstag am Samstag um 10 Uhr mit einer herzlichen Begrüßung und einem kleinen Frühstück im Ausbildungszentrum.',
        },
        {
          speaker: 'Kandidat B',
          text: 'Sehr gute Idee! Danach könnten wir eine anderthalbstündige Stadtführung organisieren und wichtige Orte wie Rathaus, Ausländerbehörde und Hauptbahnhof zeigen.',
        },
      ],
    },
    'telc-b2-modelltest-2': {
      sb1Title: 'Mitteilung an die Hausverwaltung (Lücken 21–30)',
      sb2Title: 'Digitalisierung & Datenschutz im Alltag (Lücken 31–40)',
      hv2Title: 'Rundfunk-Interview: Nachhaltiges Bauen mit Holz (Aufgaben 46–55)',
      pro: [
        'Deutlich weniger Lärm, bessere Luftqualität und mehr Sicherheit für Kinder und Radfahrende.',
        'Straßencafés, Grünflächen und Begegnungsräume beleben historische Innenstädte.',
        'Klimaschutzziele im Verkehr lassen sich schneller erreichen.',
      ],
      contra: [
        'Ältere Menschen, Lieferdienste und Handwerker brauchen weiterhin zuverlässige Zufahrten.',
        'Ohne dichteren ÖPNV drohen Umsatzeinbußen für kleine Geschäfte.',
        'Parkdruck kann sich in angrenzende Wohnviertel verlagern.',
      ],
      redemittel: [
        {
          de: 'Einerseits steigern autofreie Zonen die Lebensqualität enorm, andererseits braucht es Ausnahmen für Handwerker und Menschen mit Behinderung.',
          ar: 'من ناحية ترفع المناطق الخالية من السيارات جودة الحياة كثيراً، ومن ناحية أخرى نحتاج استثناءات للحرفيين وذوي الاحتياجات الخاصة.',
        },
        {
          de: 'Entscheidend ist aus meiner Sicht, dass Busse und Bahnen vorab deutlich ausgebaut werden.',
          ar: 'الأهم في نظري هو توسيع شبكة الحافلات والقطارات مسبقاً بشكل واضح.',
        },
      ],
      teil3Title: 'Nachhaltigen Nachbarschafts-Flohmarkt & Reparatur-Ecke planen',
      teil3Dialogue: [
        {
          speaker: 'Kandidat A',
          text: 'Wollen wir den Flohmarkt am Sonntag von 10 bis 16 Uhr im großen Innenhof anmelden und dafür drei Tische für die Reparatur-Ecke reservieren?',
        },
        {
          speaker: 'Kandidat B',
          text: 'Einverstanden! Ich kümmere mich um die Genehmigung und die Flyer im Viertel, während du Werkzeug und Kaffee organisierst.',
        },
      ],
    },
    'telc-b2-modelltest-3': {
      sb1Title: 'Rückmeldung nach Hospitation in der Klinik (Lücken 21–30)',
      sb2Title: 'Fachkräftegewinnung & Anerkennung in der Pflege (Lücken 31–40)',
      hv2Title: 'Rundfunk-Interview: Einarbeitung internationaler Pflegekräfte (Aufgaben 46–55)',
      pro: [
        'Zusätzliche Mittel könnten Tutorien, Labore und die Betreuung an Hochschulen verbessern.',
        'Gebühren könnten dazu beitragen, das Studium zielstrebiger abzuschließen.',
        'Einige Länder finanzieren damit gezielte Stipendienprogramme.',
      ],
      contra: [
        'Hohe Gebühren benachteiligen talentierte Bewerberinnen und Bewerber aus einkommensschwächeren Familien.',
        'Deutschland benötigt internationale Absolventen dringend gegen den Fachkräftemangel.',
        'Bildung sollte als öffentliches Gut für alle zugänglich bleiben.',
      ],
      redemittel: [
        {
          de: 'Meiner Überzeugung nach zahlt sich kostenfreie Bildung langfristig aus, weil viele internationale Absolventen anschließend in Deutschland arbeiten.',
          ar: 'وفق قناعتي فإن التعليم المجاني يعود بالفائدة على المدى الطويل لأن كثيراً من الخريجين يعملون لاحقاً في ألمانيا.',
        },
        {
          de: 'Statt allgemeiner Studiengebühren halte ich gezielte Beratungs- und Sprachangebote für deutlich sinnvoller.',
          ar: 'بدلاً من الرسوم الجامعية العامة أرى أن دعم الإرشاد واللغة أكثر جدوى بكثير.',
        },
      ],
      teil3Title: 'Info-Abend für internationale Studienanfänger & Pflege-Azubis',
      teil3Dialogue: [
        {
          speaker: 'Kandidat A',
          text: 'Lass uns den Info-Abend am Donnerstag um 18 Uhr in der Aula starten und drei Thementische zu Wohnung, Krankenkasse und Anerkennung einrichten.',
        },
        {
          speaker: 'Kandidat B',
          text: 'Super Idee! Ich lade zwei erfahrene Pflege-Azubis als Gäste ein und bringe eine digitale Checkliste zum Mitnehmen mit.',
        },
      ],
    },
    'telc-b2-modelltest-4': {
      sb1Title: 'Reklamation einer gebuchten Städtereise (Lücken 21–30)',
      sb2Title: 'Sicher einkaufen im Internet (Lücken 31–40)',
      hv2Title: 'Rundfunk-Interview: Verbraucherrechte beim Online-Reisebuchen (Aufgaben 46–55)',
      pro: [
        'Online-Shops bieten rund um die Uhr riesige Auswahl und direkte Preisvergleiche.',
        'Besonders in ländlichen Regionen spart die Lieferung nach Hause weite Anfahrten.',
        'Kundenbewertungen erleichtern den Vergleich von Produkten.',
      ],
      contra: [
        'Der lokale Einzelhandel stirbt aus und Innenstädte verlieren an Attraktivität.',
        'Persönliche Fachberatung und das sofortige Anprobieren fehlen im Netz.',
        'Hohe Retourenquoten und Verpackungsmüll belasten die Umwelt erheblich.',
      ],
      redemittel: [
        {
          de: 'Zwar ist das Online-Shopping äußerst bequem, dennoch möchte ich auf persönliche Beratung im Fachgeschäft nicht verzichten.',
          ar: 'صحيح أن التسوق عبر الإنترنت مريح جداً، لكنني لا أرغب في الاستغناء عن الاستشارة الشخصية في المتجر.',
        },
        {
          de: 'Eine faire Lösung wäre, lokale Läden stärker digital sichtbar zu machen, zum Beispiel über Abholservices.',
          ar: 'سيكون الحل العادل هو تعزيز حضور المتاجر المحلية رقمياً مثل خدمة الاستلام من المتجر.',
        },
      ],
      teil3Title: 'Gemeinsamen Wochenend-Tagesausflug mit dem Zug planen',
      teil3Dialogue: [
        {
          speaker: 'Kandidat A',
          text: 'Wie wäre es, wenn wir am Samstag um 8:30 Uhr mit dem Regionalexpress nach Heidelberg fahren und das Gruppenticket teilen?',
        },
        {
          speaker: 'Kandidat B',
          text: 'Das passt perfekt ins Budget! Vormittags besichtigen wir das Schloss und die Altstadt, und mittags reserviere ich einen Tisch für unsere Gruppe.',
        },
      ],
    },
  };
  const dynCopy = EXAM_DYNAMIC_COPY[raw.id] ?? EXAM_DYNAMIC_COPY['telc-b2-modelltest-1'];

  return {
    id: raw.id,
    examNumber,
    label: `Komplettpaket · Prüfung ${examNumber}`,
    themeDe,
    themeAr,
    subtitleDe: `${meta.format} · ${meta.author} (${meta.domain})`,
    isFreeForGuests: Boolean(raw.freePreview),
    sourcePackage: 'komplettpaket',
    authorLabel: meta.author,
    leseverstehen: {
      teil1: {
        instructionsDe: raw.leseverstehen.teil1.instruction,
        headings: lv1Headings,
        items: lv1Items,
      },
      teil2: {
        instructionsDe: raw.leseverstehen.teil2.instruction,
        articles: [
          {
            id: 'art1',
            label: 'Artikel 1',
            title: art1Raw.title,
            paragraphs: art1Raw.content
              .split(/\n+/)
              .map((p) => p.trim())
              .filter(Boolean),
          },
          {
            id: 'art2',
            label: 'Artikel 2',
            title: art2Raw.title,
            paragraphs: art2Raw.content
              .split(/\n+/)
              .map((p) => p.trim())
              .filter(Boolean),
          },
        ],
        questions: lv2Questions,
      },
      teil3: {
        instructionsDe: raw.leseverstehen.teil3.instruction,
        ads: lv3Ads,
        situations: lv3Situations,
      },
    },
    sprachbausteine: {
      teil1: {
        instructionsDe: raw.sprachbausteine.teil1.instruction,
        title: dynCopy.sb1Title,
        salutation: '',
        bodyWithGaps: normalizeGapText(raw.sprachbausteine.teil1.text),
        closing: '',
        items: sb1Items,
      },
      teil2: {
        instructionsDe: raw.sprachbausteine.teil2.instruction,
        title: dynCopy.sb2Title,
        bodyWithGaps: normalizeGapText(raw.sprachbausteine.teil2.text),
        wordBox: sb2WordBox,
        items: sb2Items,
      },
    },
    hoerverstehen: {
      teil1: {
        title: 'Nachrichtensendung (Aufgaben 41–45)',
        instructionsDe: raw.hoerverstehen.teil1.instruction,
        transcript: parseNumberedTranscript(
          raw.hoerverstehen.teil1.transcript,
          'Nachricht'
        ),
        statements: hv1Statements,
      },
      teil2: {
        title: dynCopy.hv2Title,
        instructionsDe: raw.hoerverstehen.teil2.instruction,
        transcript: parseNumberedTranscript(
          raw.hoerverstehen.teil2.transcript,
          'Interview'
        ),
        statements: hv2Statements,
      },
      teil3: {
        title: 'Fünf kurze Durchsagen & Ansagen (Aufgaben 56–60)',
        instructionsDe: raw.hoerverstehen.teil3.instruction,
        transcript: parseNumberedTranscript(
          raw.hoerverstehen.teil3.transcript,
          'Durchsage'
        ),
        statements: hv3Statements,
      },
    },
    schreiben: {
      instructionsDe: `Wählen Sie Aufgabe A (Bitte um Informationen) oder Aufgabe B (Beschwerde). Schreiben Sie mindestens ${raw.schriftlicherAusdruck.minWords} Wörter in ${raw.schriftlicherAusdruck.timeMinutes} Minuten.`,
      optionA: buildWritingOption('A', raw.schriftlicherAusdruck.taskA),
      optionB: buildWritingOption('B', raw.schriftlicherAusdruck.taskB),
    },
    sprechen: {
      warmup: {
        instructionsDe:
          'Kurzes Kennenlernen zu Beginn der mündlichen telc-B2-Prüfung (ca. 2 Minuten).',
        questions: [
          'Woher kommen Sie und seit wann lernen Sie Deutsch?',
          'Welche beruflichen oder akademischen Ziele verfolgen Sie in Deutschland?',
        ],
        sampleExchange: [
          {
            speaker: 'Kandidat A',
            text: 'Guten Tag! Ich lerne seit knapp anderthalb Jahren intensiv Deutsch und bereite mich aktuell auf die telc-B2-Prüfung vor, um bald eine Ausbildung in Deutschland zu beginnen.',
          },
          {
            speaker: 'Kandidat B',
            text: 'Das klingt sehr spannend! Ich möchte ebenfalls in Deutschland arbeiten und freue mich auf ein gutes Gespräch heute.',
          },
        ],
      },
      teil1: {
        instructionsDe: raw.muendlicherAusdruck.teil1.title,
        topics: speakingTopics,
      },
      teil2: {
        instructionsDe:
          'Diskussion (ca. 6 Min.): Fassen Sie das Thema kurz zusammen, nennen Sie Ihre eigene Meinung und gehen Sie auf die Argumente Ihres Gesprächspartners ein.',
        articleTitle: raw.muendlicherAusdruck.teil2.topic,
        articleBody: raw.muendlicherAusdruck.teil2.summary,
        proArguments: dynCopy.pro,
        contraArguments: dynCopy.contra,
        redemittel: dynCopy.redemittel,
      },
      teil3: {
        instructionsDe:
          'Gemeinsam etwas planen (ca. 5 Min.): Entwickeln Sie einen konkreten Plan und verteilen Sie alle Aufgaben verbindlich.',
        taskTitle: dynCopy.teil3Title,
        taskScenario: raw.muendlicherAusdruck.teil3.task,
        planningPoints,
        sampleDialogue: dynCopy.teil3Dialogue,
      },
    },
  };
}

const typedFile = rawKomplettpaket as RawKomplettpaketFile;

export const GOGERMANY_TELC_B2_KOMPLETTPAKET_META: RawKomplettpaketMeta = typedFile.meta;

export const GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS: TelcB2OfficialExam[] =
  typedFile.exams.map((raw, idx) => adaptKomplettpaketExam(raw, idx, typedFile.meta));
