import { B2_TELC_SPEZIAL2_ALL_TOPICS } from './b2TelcSpezial2Data';
import {
  B2_TELC_SPEZIAL_LESEN1_SETS,
  B2_TELC_SPEZIAL_LESEN2_SETS,
  B2_TELC_SPEZIAL_LESEN3_SETS,
  B2_TELC_SPEZIAL_SB1_SETS,
  B2_TELC_SPEZIAL_SB2_SETS,
} from './b2TelcSpezialTeil1';
import { TELC_B2_MUENDLICH_T23_ALL_TOPICS } from './telcB2MuendlichT23Data';
import {
  BASIC_LESEN_SETS,
  BASIC_SPRACHBAUSTEINE_SETS,
  BASIC_SPRECHEN_SETS,
  type TelcLesenSet,
  type TelcSprachbausteineSet,
  type TelcSprechenSet,
} from './telcModelBankBasic';
import {
  MID_LESEN_SETS,
  MID_SPRACHBAUSTEINE_SETS,
  MID_SPRECHEN_SETS,
} from './telcModelBankMid';
import {
  MID_LESEN_EXTRA_SETS,
  MID_SPRACHBAUSTEINE_EXTRA_SETS,
} from './telcModelBankMidExtra';
import type {
  B2TelcSpezialHeadingKey,
  B2TelcSpezialLesen1Set,
  B2TelcSpezialLesen2Set,
  B2TelcSpezialLesen3Set,
  B2TelcSpezialSb1Set,
  B2TelcSpezialSb2Set,
  B2TelcSpezialSb2WordKey,
} from '../types/b2TelcSpezial';
import type { TelcB2MuendlichT23Topic } from '../types/telcB2MuendlichT23';
import type {
  PrintableKeyTextItem,
  PrintableLesenModule,
  PrintableMuendlichModule,
  PrintableSprachbausteineModule,
  TelcPrintableExamSet,
  TelcPrintLevel,
} from '../types/telcExamPrintCenter';

const HEADING_KEYS: B2TelcSpezialHeadingKey[] = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j',
];

const SB2_WORD_KEYS: B2TelcSpezialSb2WordKey[] = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o',
];

function splitParagraphs(raw: string): string[] {
  return raw
    .split(/\n{2,}|\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function adaptModelLesen(
  set: TelcLesenSet,
  moduleId: 'lesen-1' | 'lesen-2' | 'lesen-3'
): PrintableLesenModule {
  return {
    kind: 'lesen',
    moduleId,
    partTitleDe: set.partTitleDe,
    instructionDe: set.instructionsDe,
    referenceList: set.referenceList?.map((r) => ({
      key: r.key,
      text: r.text,
    })),
    texts: set.texts.map((t) => ({
      label: t.label,
      title: t.title,
      paragraphs: splitParagraphs(t.body),
    })),
    questions: set.questions.map((q) => {
      const correctOpt = q.options.find((o) => o.key === q.correctKey);
      return {
        number: q.number,
        prompt: q.prompt,
        targetLabel: q.targetTextLabel,
        options: q.options.map((o) => ({ key: o.key, label: o.label })),
        correctKey: q.correctKey,
        correctLabel: correctOpt?.label,
        explanationDe: q.explanationDe,
      };
    }),
  };
}

function adaptModelSb(
  set: TelcSprachbausteineSet,
  moduleId: 'sprachbausteine-1' | 'sprachbausteine-2'
): PrintableSprachbausteineModule {
  const isSb1 = moduleId === 'sprachbausteine-1';
  return {
    kind: 'sprachbausteine',
    moduleId,
    partTitleDe: isSb1
      ? 'Sprachbausteine · Teil 1 (Lückentext mit Auswahl a–c)'
      : 'Sprachbausteine · Teil 2 (Lückentext mit Wortkasten)',
    instructionDe: isSb1
      ? 'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke passt.'
      : 'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (a–o) in die jeweilige Lücke passt. Jedes Wort darf nur einmal verwendet werden.',
    textTitle: set.textTitle,
    paragraphs: splitParagraphs(set.clozeText),
    wordBank: set.wordBank?.map((w) => ({ key: w.key, text: w.word })),
    questions: set.questions.map((q) => {
      const correctOpt = q.options.find((o) => o.key === q.correctKey);
      return {
        number: q.number,
        prompt: q.prompt,
        options: q.options.map((o) => ({ key: o.key, label: o.label })),
        correctKey: q.correctKey,
        correctLabel: correctOpt?.label,
        explanationDe: q.explanationDe,
      };
    }),
  };
}

function adaptModelSprechenPart(
  set: TelcSprechenSet,
  partNumber: 1 | 2 | 3
): PrintableMuendlichModule {
  const part = set.parts.find((p) => p.partNumber === partNumber) ?? set.parts[0];
  const moduleId = `muendlich-${partNumber}` as
    | 'muendlich-1'
    | 'muendlich-2'
    | 'muendlich-3';
  const defaultTitle =
    partNumber === 1
      ? 'Mündliche Prüfung · Teil 1 (Kontaktaufnahme / Sich vorstellen)'
      : partNumber === 2
        ? 'Mündliche Prüfung · Teil 2 (Diskussion / Gespräch über ein Thema)'
        : 'Mündliche Prüfung · Teil 3 (Problemlösung / Gemeinsam etwas planen)';

  return {
    kind: 'muendlich',
    moduleId,
    partNumber,
    partTitleDe: defaultTitle,
    instructionDe: part.taskDescriptionDe,
    topicTitleDe: part.title,
    promptDe: part.taskDescriptionDe,
    guidingQuestions: [...part.guidingQuestions],
    redemittel: part.redemittel.map((r) => ({ de: r.de, ar: r.ar })),
    sampleDialogue: part.sampleDialogue.map((d) => ({
      speaker: d.speaker,
      text: d.text,
    })),
    modelApproachDe:
      part.sampleDialogue.length > 0
        ? part.sampleDialogue.map((d) => `${d.speaker}: „${d.text}“`).join(' ')
        : part.redemittel.map((r) => r.de).join(' · '),
  };
}

function adaptSpezialLesen1(set: B2TelcSpezialLesen1Set): PrintableLesenModule {
  const referenceList: PrintableKeyTextItem[] = HEADING_KEYS.map((key) => ({
    key,
    text: set.headings[key],
  }));
  return {
    kind: 'lesen',
    moduleId: 'lesen-1',
    partTitleDe: 'Leseverstehen · Teil 1 (Globalverstehen · 5 Texte & 10 Überschriften)',
    instructionDe: set.instructionDe,
    durationMinutes: set.durationMinutes,
    referenceList,
    texts: set.texts.map((t) => ({
      label: `Text ${t.id}`,
      paragraphs: t.paragraphs,
    })),
    questions: set.texts.map((t) => ({
      number: t.id,
      targetLabel: `Text ${t.id}`,
      prompt: `Welche Überschrift (a–j) passt am besten zu Text ${t.id}?`,
      options: referenceList.map((r) => ({ key: r.key, label: r.text })),
      correctKey: t.solution,
      correctLabel: set.headings[t.solution],
      evidenceQuote: t.evidenceQuote,
      explanationDe: t.explanationDe,
    })),
  };
}

function adaptSpezialLesen2(set: B2TelcSpezialLesen2Set): PrintableLesenModule {
  return {
    kind: 'lesen',
    moduleId: 'lesen-2',
    partTitleDe: 'Leseverstehen · Teil 2 (Detailverstehen · Sachtext & Aufgaben 6–10)',
    instructionDe: set.instructionDe,
    durationMinutes: set.durationMinutes,
    texts: [
      {
        label: 'Sachtext',
        title: set.articleSubtitle
          ? `${set.articleTitle} — ${set.articleSubtitle}`
          : set.articleTitle,
        paragraphs: set.paragraphs,
      },
    ],
    questions: set.questions.map((q) => ({
      number: q.number,
      prompt: q.question,
      options: (['a', 'b', 'c'] as const).map((key) => ({
        key,
        label: q.options[key],
      })),
      correctKey: q.solution,
      correctLabel: q.options[q.solution],
      evidenceQuote: q.evidenceQuote,
      explanationDe: q.explanationDe,
    })),
  };
}

function adaptSpezialLesen3(set: B2TelcSpezialLesen3Set): PrintableLesenModule {
  return {
    kind: 'lesen',
    moduleId: 'lesen-3',
    partTitleDe: 'Leseverstehen · Teil 3 (Selektives Verstehen · Anzeigen a–l & Aufgaben 11–20)',
    instructionDe: set.instructionDe,
    durationMinutes: set.durationMinutes,
    referenceList: set.notices.map((n) => ({
      key: n.key,
      title: n.title,
      text: n.text,
    })),
    texts: [],
    questions: set.situations.map((s) => {
      const matchedNotice = set.notices.find((n) => n.key === s.solution);
      return {
        number: s.number,
        prompt: s.situation,
        options: [
          ...set.notices.map((n) => ({ key: n.key, label: n.title })),
          { key: 'x', label: 'Keine Anzeige passt (x)' },
        ],
        correctKey: s.solution,
        correctLabel:
          s.solution === 'x'
            ? 'Keine passende Anzeige (x)'
            : matchedNotice?.title ?? s.solution.toUpperCase(),
        evidenceQuote: s.evidenceQuote,
        explanationDe: s.explanationDe,
      };
    }),
  };
}

function adaptSpezialSb1(set: B2TelcSpezialSb1Set): PrintableSprachbausteineModule {
  return {
    kind: 'sprachbausteine',
    moduleId: 'sprachbausteine-1',
    partTitleDe: 'Sprachbausteine · Teil 1 (Aufgaben 21–30 · Auswahl a, b oder c)',
    instructionDe: set.instructionDe,
    textTitle: set.textTitle,
    paragraphs: set.paragraphs,
    questions: set.gaps.map((g) => ({
      number: g.gapNumber,
      prompt: `Lücke [${g.gapNumber}]`,
      options: (['a', 'b', 'c'] as const).map((key) => ({
        key,
        label: g.options[key],
      })),
      correctKey: g.solution,
      correctLabel: g.options[g.solution],
      evidenceQuote: g.evidenceQuote,
      explanationDe: g.explanationDe,
    })),
  };
}

function adaptSpezialSb2(set: B2TelcSpezialSb2Set): PrintableSprachbausteineModule {
  const wordBank: PrintableKeyTextItem[] = SB2_WORD_KEYS.filter(
    (k) => Boolean(set.wordBank[k])
  ).map((key) => ({
    key,
    text: set.wordBank[key],
  }));

  return {
    kind: 'sprachbausteine',
    moduleId: 'sprachbausteine-2',
    partTitleDe: 'Sprachbausteine · Teil 2 (Aufgaben 31–40 · Wortkasten a–o)',
    instructionDe: set.instructionDe,
    textTitle: set.textTitle,
    paragraphs: set.paragraphs,
    wordBank,
    questions: set.gaps.map((g) => ({
      number: g.gapNumber,
      prompt: `Lücke [${g.gapNumber}]`,
      options: wordBank.map((w) => ({ key: w.key, label: w.text })),
      correctKey: g.solution,
      correctLabel: set.wordBank[g.solution] ?? g.solution.toUpperCase(),
      evidenceQuote: g.evidenceQuote,
      explanationDe: g.explanationDe,
    })),
  };
}

const B2_TEIL1_PRESETS: ReadonlyArray<{
  topicTitle: string;
  promptDe: string;
  guidingQuestions: string[];
}> = [
  {
    topicTitle: 'Kontaktaufnahme & Kurzpräsentation: Ein Buch oder ein Film',
    promptDe:
      'Stellen Sie sich kurz vor (Kontaktaufnahme) und berichten Sie anschließend etwa 1,5 Minuten frei über ein Buch oder einen Film, das/der Sie besonders beeindruckt hat. Beantworten Sie danach Rückfragen Ihres Partners / Ihrer Partnerin.',
    guidingQuestions: [
      'Worum geht es in dem Buch bzw. Film (Handlung, Hauptfigur)?',
      'Warum hat Sie genau dieses Werk besonders beeindruckt?',
      'Wem würden Sie dieses Buch / diesen Film empfehlen?',
    ],
  },
  {
    topicTitle: 'Kontaktaufnahme & Kurzpräsentation: Eine besondere Reise oder Stadt',
    promptDe:
      'Stellen Sie sich kurz vor und halten Sie eine kleine Präsentation (ca. 1,5 Minuten) über eine Reise, einen Ausflug oder eine Stadt, die Ihnen in besonderer Erinnerung geblieben ist.',
    guidingQuestions: [
      'Wann und mit wem haben Sie diesen Ort besucht?',
      'Welche Eindrücke, Sehenswürdigkeiten oder Erlebnisse waren unvergesslich?',
      'Was hat diese Reise für Sie persönlich verändert?',
    ],
  },
  {
    topicTitle: 'Kontaktaufnahme & Kurzpräsentation: Ein wichtiges Ereignis oder ein Vorbild',
    promptDe:
      'Begrüßen Sie Ihre Gesprächspartnerin / Ihren Gesprächspartner und berichten Sie anschließend frei (ca. 1,5 Minuten) über ein wichtiges Ereignis oder eine Person, die Sie in Ihrem Leben geprägt hat.',
    guidingQuestions: [
      'Um welches Ereignis oder welche Person handelt es sich?',
      'Inwiefern hat Sie diese Erfahrung geprägt oder motiviert?',
      'Welche Bedeutung hat das für Ihre Zukunftspläne?',
    ],
  },
  {
    topicTitle: 'Kontaktaufnahme & Kurzpräsentation: Beruf, Studium oder Hobby',
    promptDe:
      'Beginnen Sie mit einer kurzen Kontaktaufnahme und stellen Sie anschließend ein Hobby, ein Projekt oder einen beruflichen Meilenstein vor, der Ihnen besonders wichtig ist.',
    guidingQuestions: [
      'Wie sind Sie zu diesem Hobby, Beruf oder Projekt gekommen?',
      'Was gefällt Ihnen daran am meisten und welche Herausforderungen gibt es?',
      'Wie lässt sich das gut in den Alltag integrieren?',
    ],
  },
];

function buildB2MuendlichPart1(seedIndex: number): PrintableMuendlichModule {
  const preset = B2_TEIL1_PRESETS[seedIndex % B2_TEIL1_PRESETS.length];
  return {
    kind: 'muendlich',
    moduleId: 'muendlich-1',
    partNumber: 1,
    partTitleDe: 'Mündliche Prüfung · Teil 1 (Kontaktaufnahme & Kurzpräsentation)',
    instructionDe:
      'Sprechen Sie zunächst kurz zur Kontaktaufnahme und präsentieren Sie anschließend Ihr Thema zusammenhängend (ca. 1,5–2 Min. pro Prüfling). Stellen Sie danach gegenseitig Rückfragen.',
    topicTitleDe: preset.topicTitle,
    promptDe: preset.promptDe,
    guidingQuestions: preset.guidingQuestions,
    redemittel: [
      {
        de: 'Ich möchte Ihnen heute kurz ein Thema vorstellen, das mir sehr am Herzen liegt, nämlich …',
        ar: 'أود اليوم أن أقدم لكم باختصار موضوعاً قريباً جداً من قلبي وهو ...',
      },
      {
        de: 'Besonders beeindruckend fand ich dabei, dass …',
        ar: 'ما وجدته مثيراً للإعجاب بشكل خاص هو أن ...',
      },
      {
        de: 'Zusammenfassend kann ich sagen, dass … Vielen Dank – haben Sie noch Fragen dazu?',
        ar: 'باختصار يمكنني القول إن ... شكراً لكم – هل لديكم أسئلة إضافية؟',
      },
    ],
    modelApproachDe:
      'Strukturierter Aufbau in 3 Schritten: (1) Kurze Begrüßung & Themeneinstieg, (2) 2–3 konkrete Details mit persönlicher Begründung (Nebensätze mit weil/obwohl/deshalb), (3) Fazit + aktive Überleitung zu Rückfragen des Partners.',
  };
}

function adaptB2MuendlichTopicParts(
  topic: TelcB2MuendlichT23Topic,
  seedIndex: number
): {
  'muendlich-1': PrintableMuendlichModule;
  'muendlich-2': PrintableMuendlichModule;
  'muendlich-3': PrintableMuendlichModule;
} {
  const m1 = buildB2MuendlichPart1(seedIndex);

  const m2: PrintableMuendlichModule = {
    kind: 'muendlich',
    moduleId: 'muendlich-2',
    partNumber: 2,
    partTitleDe: 'Mündliche Prüfung · Teil 2 (Diskussion über einen Zeitschriftentext)',
    instructionDe: topic.teil2.instructionDe,
    topicTitleDe: `${topic.numberLabel} · ${topic.title}`,
    articleParagraphs: topic.teil2.articleParagraphs,
    promptDe:
      'Fassen Sie den Inhalt des Zeitschriftentextes kurz in eigenen Worten zusammen, äußern Sie Ihre eigene Meinung, bringen Sie persönliche Erfahrungen ein und diskutieren Sie mit Ihrem Partner / Ihrer Partnerin.',
    guidingQuestions: [
      'Was ist die Kernaussage des Artikels?',
      'Welche Argumente sprechen dafür, welche dagegen?',
      'Welche Erfahrungen haben Sie persönlich oder in Ihrem Heimatland mit diesem Thema gemacht?',
    ],
    redemittel: topic.help.opinionPhrases.map((p) => ({ de: p.de, ar: p.ar })),
    proArguments: topic.help.proArguments.map((p) => ({ de: p.de, ar: p.ar })),
    contraArguments: topic.help.contraArguments.map((p) => ({ de: p.de, ar: p.ar })),
    modelApproachDe: [
      `Kernaussage zu „${topic.title}“ zusammenfassen.`,
      topic.help.proArguments[0] ? `Pro-Ansatz: ${topic.help.proArguments[0].de}` : '',
      topic.help.contraArguments[0] ? `Contra-Ansatz: ${topic.help.contraArguments[0].de}` : '',
    ]
      .filter(Boolean)
      .join(' '),
  };

  const m3: PrintableMuendlichModule = {
    kind: 'muendlich',
    moduleId: 'muendlich-3',
    partNumber: 3,
    partTitleDe: 'Mündliche Prüfung · Teil 3 (Problemlösung / Gemeinsam etwas planen)',
    instructionDe:
      'Lesen Sie die Aufgabenstellung und entwickeln Sie gemeinsam mit Ihrer Partnerin / Ihrem Partner eine realistische Lösung. Bringen Sie eigene Vorschläge ein, gehen Sie auf Vorschläge ein und einigen Sie sich auf einen konkreten Plan.',
    topicTitleDe: topic.teil3.titleDe,
    promptDe: topic.teil3.promptDe,
    guidingQuestions: [
      'Welche konkreten Vorschläge (Ort, Zeit, Ablauf, Kosten) bringen beide Partner ein?',
      'Wie wägen die Teilnehmenden Vor- und Nachteile gegeneinander ab?',
      'Kommt es am Ende zu einer klaren, verbindlichen Aufgabenverteilung?',
    ],
    redemittel: [
      {
        de: 'Wie wäre es, wenn wir zuerst überlegen, was am wichtigsten ist?',
        ar: 'ما رأيك لو نفكر أولاً فيما هو الأهم؟',
      },
      {
        de: 'Das ist ein guter Vorschlag, allerdings sollten wir auch bedenken, dass …',
        ar: 'هذا اقتراح جيد، ولكن يجب أن نأخذ بعين الاعتبار أيضاً أن ...',
      },
      {
        de: 'Einverstanden! Ich übernehme …, und du kümmerst dich um …',
        ar: 'موافق! أنا سأتولى ... وأنت تهتم بـ ...',
      },
    ],
    solutionIdeas: topic.help.solutionIdeas.map((s) => ({ de: s.de, ar: s.ar })),
    modelApproachDe:
      topic.help.solutionIdeas.length > 0
        ? `Muster-Lösungsideen: ${topic.help.solutionIdeas.map((s) => s.de).join(' ')}`
        : 'Gemeinsame Sammlung von Vorschlägen, Kompromissfindung zu Termin/Budget/Aufgaben und verbindliche Zusammenfassung am Ende.',
  };

  return {
    'muendlich-1': m1,
    'muendlich-2': m2,
    'muendlich-3': m3,
  };
}

function buildSearchText(parts: Array<string | undefined>): string {
  return parts.filter(Boolean).join(' ').toLowerCase();
}

function buildA1Sets(): TelcPrintableExamSet[] {
  const count = Math.min(
    BASIC_LESEN_SETS.teil1.length,
    BASIC_LESEN_SETS.teil2.length,
    BASIC_LESEN_SETS.teil3.length,
    BASIC_SPRECHEN_SETS.length
  );
  const result: TelcPrintableExamSet[] = [];
  for (let i = 0; i < count; i++) {
    const l1 = BASIC_LESEN_SETS.teil1[i];
    const l2 = BASIC_LESEN_SETS.teil2[i];
    const l3 = BASIC_LESEN_SETS.teil3[i];
    const sp = BASIC_SPRECHEN_SETS[i];
    const num = String(i + 1).padStart(2, '0');
    const title = `telc Start Deutsch 1 (A1) · Modelltest ${num}: ${l1.theme}`;
    result.push({
      id: `a1-model-${num}`,
      level: 'A1',
      sourceGroup: 'modellpruefung',
      sourceLabelDe: 'telc Start Deutsch 1 (A1)',
      code: `A1-${num}`,
      title,
      subtitleDe: `Lesen 1–3 & Mündlich 1–3 · Thema: ${l1.theme}`,
      searchText: buildSearchText([title, l1.theme, sp.title, 'A1', 'Start Deutsch 1']),
      modules: {
        'lesen-1': adaptModelLesen(l1, 'lesen-1'),
        'lesen-2': adaptModelLesen(l2, 'lesen-2'),
        'lesen-3': adaptModelLesen(l3, 'lesen-3'),
        'muendlich-1': adaptModelSprechenPart(sp, 1),
        'muendlich-2': adaptModelSprechenPart(sp, 2),
        'muendlich-3': adaptModelSprechenPart(sp, 3),
      },
    });
  }
  return result;
}

function buildA2Sets(): TelcPrintableExamSet[] {
  const count = Math.min(
    BASIC_LESEN_SETS.teil1.length,
    BASIC_LESEN_SETS.teil2.length,
    BASIC_LESEN_SETS.teil3.length,
    BASIC_SPRACHBAUSTEINE_SETS.teil1.length,
    BASIC_SPRACHBAUSTEINE_SETS.teil2.length,
    BASIC_SPRECHEN_SETS.length
  );
  const result: TelcPrintableExamSet[] = [];
  for (let i = 0; i < count; i++) {
    const l1 = BASIC_LESEN_SETS.teil1[i];
    const l2 = BASIC_LESEN_SETS.teil2[i];
    const l3 = BASIC_LESEN_SETS.teil3[i];
    const sb1 = BASIC_SPRACHBAUSTEINE_SETS.teil1[i];
    const sb2 = BASIC_SPRACHBAUSTEINE_SETS.teil2[i];
    const sp = BASIC_SPRECHEN_SETS[i];
    const num = String(i + 1).padStart(2, '0');
    const title = `telc Deutsch A2 · Modelltest ${num}: ${l1.theme}`;
    result.push({
      id: `a2-model-${num}`,
      level: 'A2',
      sourceGroup: 'modellpruefung',
      sourceLabelDe: 'telc Deutsch A2 · Modellprüfung',
      code: `A2-${num}`,
      title,
      subtitleDe: `Lesen 1–3, Sprachbausteine 1–2 & Mündlich 1–3 · ${l1.theme}`,
      searchText: buildSearchText([title, l1.theme, sb1.textTitle, sp.title, 'A2']),
      modules: {
        'lesen-1': adaptModelLesen(l1, 'lesen-1'),
        'lesen-2': adaptModelLesen(l2, 'lesen-2'),
        'lesen-3': adaptModelLesen(l3, 'lesen-3'),
        'sprachbausteine-1': adaptModelSb(sb1, 'sprachbausteine-1'),
        'sprachbausteine-2': adaptModelSb(sb2, 'sprachbausteine-2'),
        'muendlich-1': adaptModelSprechenPart(sp, 1),
        'muendlich-2': adaptModelSprechenPart(sp, 2),
        'muendlich-3': adaptModelSprechenPart(sp, 3),
      },
    });
  }
  return result;
}

function buildB1Sets(): TelcPrintableExamSet[] {
  const allL1 = [...MID_LESEN_SETS.teil1, ...MID_LESEN_EXTRA_SETS.teil1];
  const allL2 = [...MID_LESEN_SETS.teil2, ...MID_LESEN_EXTRA_SETS.teil2];
  const allL3 = [...MID_LESEN_SETS.teil3, ...MID_LESEN_EXTRA_SETS.teil3];
  const allSb1 = [...MID_SPRACHBAUSTEINE_SETS.teil1, ...MID_SPRACHBAUSTEINE_EXTRA_SETS.teil1];
  const allSb2 = [...MID_SPRACHBAUSTEINE_SETS.teil2, ...MID_SPRACHBAUSTEINE_EXTRA_SETS.teil2];

  const count = Math.min(allL1.length, allL2.length, allL3.length, allSb1.length, allSb2.length);
  const result: TelcPrintableExamSet[] = [];
  for (let i = 0; i < count; i++) {
    const l1 = allL1[i];
    const l2 = allL2[i];
    const l3 = allL3[i];
    const sb1 = allSb1[i];
    const sb2 = allSb2[i];
    const sp = MID_SPRECHEN_SETS[i % MID_SPRECHEN_SETS.length];
    const num = String(i + 1).padStart(2, '0');
    const title = `telc Deutsch B1 (ZD) · Modelltest ${num}: ${l1.theme}`;
    result.push({
      id: `b1-model-${num}`,
      level: 'B1',
      sourceGroup: 'modellpruefung',
      sourceLabelDe: 'telc Deutsch B1 · Zertifikat Deutsch',
      code: `B1-${num}`,
      title,
      subtitleDe: `Lesen 1–3, Sprachbausteine 1–2 & Mündlich 1–3 · ${l1.theme}`,
      searchText: buildSearchText([title, l1.theme, sb1.textTitle, sp.theme, 'B1']),
      modules: {
        'lesen-1': adaptModelLesen(l1, 'lesen-1'),
        'lesen-2': adaptModelLesen(l2, 'lesen-2'),
        'lesen-3': adaptModelLesen(l3, 'lesen-3'),
        'sprachbausteine-1': adaptModelSb(sb1, 'sprachbausteine-1'),
        'sprachbausteine-2': adaptModelSb(sb2, 'sprachbausteine-2'),
        'muendlich-1': adaptModelSprechenPart(sp, 1),
        'muendlich-2': adaptModelSprechenPart(sp, 2),
        'muendlich-3': adaptModelSprechenPart(sp, 3),
      },
    });
  }
  return result;
}

function buildB2Sets(): TelcPrintableExamSet[] {
  const result: TelcPrintableExamSet[] = [];

  // 1. ⭐ B2 telc Spezial 2 (all 71 original topics, paired with matching B2 Mündlich topics)
  B2_TELC_SPEZIAL2_ALL_TOPICS.forEach((topic, idx) => {
    const oralTopic =
      TELC_B2_MUENDLICH_T23_ALL_TOPICS[idx % TELC_B2_MUENDLICH_T23_ALL_TOPICS.length];
    const oralParts = adaptB2MuendlichTopicParts(oralTopic, idx);

    const modules: TelcPrintableExamSet['modules'] = {
      ...(topic.lesen1 ? { 'lesen-1': adaptSpezialLesen1(topic.lesen1) } : {}),
      ...(topic.lesen2 ? { 'lesen-2': adaptSpezialLesen2(topic.lesen2) } : {}),
      ...(topic.lesen3 ? { 'lesen-3': adaptSpezialLesen3(topic.lesen3) } : {}),
      ...(topic.sprachbausteine1
        ? { 'sprachbausteine-1': adaptSpezialSb1(topic.sprachbausteine1) }
        : {}),
      ...(topic.sprachbausteine2
        ? { 'sprachbausteine-2': adaptSpezialSb2(topic.sprachbausteine2) }
        : {}),
      ...oralParts,
    };

    const title = `⭐ B2 telc Spezial 2 · ${topic.title}`;
    result.push({
      id: `b2-spezial2-${topic.id}`,
      level: 'B2',
      sourceGroup: 'b2-spezial-2',
      sourceLabelDe: '⭐ B2 telc Spezial 2',
      code: `SP2-${topic.code}`,
      title,
      subtitleDe: `Original-Prüfungssatz ${topic.code}/71 · inkl. Mündlich-Kopplung (${oralTopic.numberLabel} ${oralTopic.title})`,
      searchText: buildSearchText([
        title,
        topic.code,
        topic.title,
        oralTopic.title,
        'B2 telc Spezial 2',
      ]),
      modules,
    });
  });

  // 2. ⭐ B2 telc Spezial 1 (21 compiled sets from Spezial 1 Lesen/SB banks + B2 Mündlich)
  const spez1Count = B2_TELC_SPEZIAL_LESEN1_SETS.length;
  for (let i = 0; i < spez1Count; i++) {
    const l1 = B2_TELC_SPEZIAL_LESEN1_SETS[i];
    const l2 = B2_TELC_SPEZIAL_LESEN2_SETS[i % B2_TELC_SPEZIAL_LESEN2_SETS.length];
    const l3 = B2_TELC_SPEZIAL_LESEN3_SETS[i % B2_TELC_SPEZIAL_LESEN3_SETS.length];
    const sb1 = B2_TELC_SPEZIAL_SB1_SETS[i % B2_TELC_SPEZIAL_SB1_SETS.length];
    const sb2 = B2_TELC_SPEZIAL_SB2_SETS[i % B2_TELC_SPEZIAL_SB2_SETS.length];
    const oralTopic =
      TELC_B2_MUENDLICH_T23_ALL_TOPICS[(i + 7) % TELC_B2_MUENDLICH_T23_ALL_TOPICS.length];
    const oralParts = adaptB2MuendlichTopicParts(oralTopic, i + 7);
    const num = String(i + 1).padStart(2, '0');
    const title = `⭐ B2 telc Spezial 1 · Set ${num}: ${l1.titleDe}`;

    result.push({
      id: `b2-spezial1-set-${num}`,
      level: 'B2',
      sourceGroup: 'b2-spezial-1',
      sourceLabelDe: '⭐ B2 telc Spezial 1',
      code: `SP1-${num}`,
      title,
      subtitleDe: `Lesen 1–3, Sprachbausteine 1–2 & Mündlich 1–3 · Thema: ${l1.themeTag}`,
      searchText: buildSearchText([
        title,
        l1.titleDe,
        l1.themeTag,
        l2.articleTitle,
        sb1.textTitle,
        'B2 telc Spezial 1',
      ]),
      modules: {
        'lesen-1': adaptSpezialLesen1(l1),
        'lesen-2': adaptSpezialLesen2(l2),
        'lesen-3': adaptSpezialLesen3(l3),
        'sprachbausteine-1': adaptSpezialSb1(sb1),
        'sprachbausteine-2': adaptSpezialSb2(sb2),
        ...oralParts,
      },
    });
  }

  // 3. 🗣️ Alle 54 B2 Mündlich-Themen (Teil 1 Kontaktaufnahme + Teil 2 Diskussion + Teil 3 Problemlösung)
  TELC_B2_MUENDLICH_T23_ALL_TOPICS.forEach((topic, idx) => {
    const oralParts = adaptB2MuendlichTopicParts(topic, idx);
    const title = `🗣️ B2 Mündlich · Thema ${topic.numberLabel}: ${topic.title}`;
    result.push({
      id: `b2-muendlich54-${topic.id}`,
      level: 'B2',
      sourceGroup: 'b2-muendlich-54',
      sourceLabelDe: '🗣️ B2 Mündlich (54 Themen)',
      code: `MÜ-${topic.numberLabel}`,
      title,
      subtitleDe: `Teil 1 (Vorstellung/Präsentation) · Teil 2 (Diskussion) · Teil 3 (${topic.teil3.titleDe})`,
      searchText: buildSearchText([
        title,
        topic.numberLabel,
        topic.title,
        topic.categoryDe,
        topic.teil3.titleDe,
        'B2 Mündlich',
      ]),
      modules: {
        ...oralParts,
      },
    });
  });

  // 4. Standard telc B2 Modellprüfungen (4 complete sets)
  const b2ModelCount = Math.min(
    MID_LESEN_SETS.teil1.length,
    MID_SPRACHBAUSTEINE_SETS.teil1.length,
    MID_SPRECHEN_SETS.length
  );
  for (let i = 0; i < b2ModelCount; i++) {
    const l1 = MID_LESEN_SETS.teil1[i];
    const l2 = MID_LESEN_SETS.teil2[i];
    const l3 = MID_LESEN_SETS.teil3[i];
    const sb1 = MID_SPRACHBAUSTEINE_SETS.teil1[i];
    const sb2 = MID_SPRACHBAUSTEINE_SETS.teil2[i];
    const sp = MID_SPRECHEN_SETS[i];
    const num = String(i + 1).padStart(2, '0');
    const title = `telc Deutsch B2 · Modellprüfung ${num}: ${l1.theme}`;

    result.push({
      id: `b2-model-${num}`,
      level: 'B2',
      sourceGroup: 'modellpruefung',
      sourceLabelDe: 'telc Deutsch B2 · Modellprüfung',
      code: `B2-${num}`,
      title,
      subtitleDe: `Komplette B2-Modellprüfung (Lesen 1–3, SB 1–2 & Mündlich 1–3)`,
      searchText: buildSearchText([title, l1.theme, sb1.textTitle, sp.title, 'B2 Modellprüfung']),
      modules: {
        'lesen-1': adaptModelLesen(l1, 'lesen-1'),
        'lesen-2': adaptModelLesen(l2, 'lesen-2'),
        'lesen-3': adaptModelLesen(l3, 'lesen-3'),
        'sprachbausteine-1': adaptModelSb(sb1, 'sprachbausteine-1'),
        'sprachbausteine-2': adaptModelSb(sb2, 'sprachbausteine-2'),
        'muendlich-1': adaptModelSprechenPart(sp, 1),
        'muendlich-2': adaptModelSprechenPart(sp, 2),
        'muendlich-3': adaptModelSprechenPart(sp, 3),
      },
    });
  }

  return result;
}

export const TELC_PRINT_EXAM_CATALOG: TelcPrintableExamSet[] = [
  ...buildA1Sets(),
  ...buildA2Sets(),
  ...buildB1Sets(),
  ...buildB2Sets(),
];

export function getTelcPrintSetsByLevel(level: TelcPrintLevel): TelcPrintableExamSet[] {
  return TELC_PRINT_EXAM_CATALOG.filter((set) => set.level === level);
}
