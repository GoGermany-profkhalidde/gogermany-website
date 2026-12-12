import { B2_SCHREIBEN_TOPICS } from './b2SchreibenCatalog';
import { B2_TELC_SPEZIAL2_ALL_TOPICS } from './b2TelcSpezial2Data';
import {
  B2_TELC_SPEZIAL_LESEN1_SETS,
  B2_TELC_SPEZIAL_LESEN2_SETS,
  B2_TELC_SPEZIAL_LESEN3_SETS,
  B2_TELC_SPEZIAL_SB1_SETS,
  B2_TELC_SPEZIAL_SB2_SETS,
} from './b2TelcSpezialTeil1';
import { formatModelLetterFullText } from '../utils/b2SchreibenLogic';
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
import { TELC_A2_OFFICIAL_SETS } from './telcA2OfficialCatalog';
import type { TelcA2OfficialSet } from '../types/telcA2Official';
import { B1_TELC_SPEZIAL_SETS } from './b1TelcSpezialCatalog';
import { B1_LESEN_TEIL1_EXERCISES } from './b1LesenTeil1Catalog';
import { B1_LESEN_TEIL2_EXERCISES } from './b1LesenTeil2Catalog';
import { B1_LESEN_TEIL3_EXERCISES } from './b1LesenTeil3Catalog';
import { B1_SPRECHEN_TEIL2_TOPICS } from './b1SprechenTeil2Catalog';
import { B1_SPRECHEN_TEIL3_TASKS } from './b1SprechenTeil3Catalog';
import type { B1TelcSpezialSet } from '../types/b1TelcSpezial';
import type { B1LesenTeil1Exercise } from '../types/b1LesenTeil1';
import type { B1LesenTeil2Exercise } from '../types/b1LesenTeil2';
import type { B1LesenTeil3Exercise } from '../types/b1LesenTeil3';
import type { B1SprechenTeil2Topic } from '../types/b1SprechenTeil2';
import type { B1SprechenTeil3Task } from '../types/b1SprechenTeil3';
import {
  B1_SPRECHEN_TEIL2_INSTRUCTION_DE,
  getB1SprechenTeil2CategoryMeta,
} from '../utils/b1SprechenTeil2Logic';
import { getB1SprechenTeil3CategoryMeta } from '../utils/b1SprechenTeil3Logic';
import {
  B1_SPEZIAL_HEADING_KEYS,
  B1_SPEZIAL_WORDBANK_KEYS,
} from '../utils/b1TelcSpezialLogic';
import type {
  PrintableHoerenModule,
  PrintableKeyTextItem,
  PrintableLesenModule,
  PrintableMuendlichModule,
  PrintableSchreibenModule,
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

function adaptOfficialA2SetToPrintable(set: TelcA2OfficialSet): TelcPrintableExamSet {
  const hoeren1: PrintableHoerenModule = {
    kind: 'hoeren',
    moduleId: 'hoeren-1',
    partTitleDe: set.hoeren.teil1.titleDe,
    instructionDe: set.hoeren.teil1.instructionDe,
    maxPlays: 2,
    questions: set.hoeren.teil1.items.map((it) => ({
      number: it.number,
      prompt: `${it.noteHeader}: ${it.notePrefix} _______________ ${it.noteSuffix ?? ''}`.trim(),
      notePrefix: it.notePrefix,
      noteSuffix: it.noteSuffix,
      options: [],
      correctKey: it.displayAnswer,
      correctLabel: it.fieldLabel,
      evidenceQuote: it.evidenceQuote,
      explanationDe: it.explanationDe,
      explanationAr: it.explanationAr,
    })),
    transcriptBlocks: set.hoeren.teil1.items.map((it) => ({
      title: `Aufgabe ${it.number} · ${it.announcementTitle}`,
      lines: it.transcript,
    })),
  };

  const hoeren2: PrintableHoerenModule = {
    kind: 'hoeren',
    moduleId: 'hoeren-2',
    partTitleDe: set.hoeren.teil2.titleDe,
    instructionDe: set.hoeren.teil2.instructionDe,
    maxPlays: 1,
    questions: set.hoeren.teil2.items.map((it) => ({
      number: it.number,
      prompt: it.question,
      options: (['a', 'b', 'c'] as const).map((k) => ({ key: k, label: it.options[k] })),
      correctKey: it.correctKey,
      correctLabel: it.options[it.correctKey],
      evidenceQuote: it.evidenceQuote,
      explanationDe: it.explanationDe,
      explanationAr: it.explanationAr,
    })),
    transcriptBlocks: set.hoeren.teil2.items.map((it) => ({
      title: `Aufgabe ${it.number} · ${it.radioTitle}`,
      lines: it.transcript,
    })),
  };

  const hoeren3: PrintableHoerenModule = {
    kind: 'hoeren',
    moduleId: 'hoeren-3',
    partTitleDe: set.hoeren.teil3.titleDe,
    instructionDe: set.hoeren.teil3.instructionDe,
    maxPlays: 2,
    referenceList: set.hoeren.teil3.options.map((o) => ({ key: o.key, text: o.label })),
    questions: set.hoeren.teil3.items.map((it) => {
      const matched = set.hoeren.teil3.options.find((o) => o.key === it.correctKey);
      return {
        number: it.number,
        prompt: it.personOrTopic,
        options: set.hoeren.teil3.options.map((o) => ({ key: o.key, label: o.label })),
        correctKey: it.correctKey,
        correctLabel: matched?.label,
        evidenceQuote: it.evidenceQuote,
        explanationDe: it.explanationDe,
        explanationAr: it.explanationAr,
      };
    }),
    transcriptBlocks: [
      {
        title: `Alltagsgespräch · ${set.hoeren.teil3.conversationTitle}`,
        lines: set.hoeren.teil3.transcript,
      },
    ],
  };

  const lesen1: PrintableLesenModule = {
    kind: 'lesen',
    moduleId: 'lesen-1',
    partTitleDe: set.lesen.teil1.titleDe,
    instructionDe: set.lesen.teil1.instructionDe,
    questionLayout: 'mc-list',
    texts: [
      {
        label: set.lesen.teil1.directoryLocationTag,
        title: set.lesen.teil1.directoryTitle,
        paragraphs: set.lesen.teil1.floors.map(
          (f) => `${f.levelCode}: ${f.areas.join(' · ')}`
        ),
      },
    ],
    questions: set.lesen.teil1.items.map((it) => ({
      number: it.number,
      prompt: it.situation,
      options: (['a', 'b', 'c'] as const).map((k) => ({ key: k, label: it.options[k] })),
      correctKey: it.correctKey,
      correctLabel: it.options[it.correctKey],
      evidenceQuote: it.evidenceQuote,
      explanationDe: it.explanationDe,
      explanationAr: it.explanationAr,
    })),
  };

  const lesen2: PrintableLesenModule = {
    kind: 'lesen',
    moduleId: 'lesen-2',
    partTitleDe: set.lesen.teil2.titleDe,
    instructionDe: set.lesen.teil2.instructionDe,
    texts: [
      {
        label: set.lesen.teil2.sourceLabel,
        title: set.lesen.teil2.articleTitle,
        paragraphs: set.lesen.teil2.articleParagraphs,
      },
    ],
    questions: set.lesen.teil2.items.map((it) => ({
      number: it.number,
      prompt: it.statement,
      options: [
        { key: '+', label: 'richtig (+)' },
        { key: '–', label: 'falsch (–)' },
      ],
      correctKey: it.correctKey === 'richtig' ? '+' : '–',
      correctLabel: it.correctKey === 'richtig' ? 'richtig (+)' : 'falsch (–)',
      evidenceQuote: it.evidenceQuote,
      explanationDe: it.explanationDe,
      explanationAr: it.explanationAr,
    })),
  };

  const lesen3: PrintableLesenModule = {
    kind: 'lesen',
    moduleId: 'lesen-3',
    partTitleDe: set.lesen.teil3.titleDe,
    instructionDe: set.lesen.teil3.instructionDe,
    referenceList: set.lesen.teil3.ads.map((ad) => ({
      key: ad.key,
      title: ad.title,
      text: ad.meta ? `${ad.body} (${ad.meta})` : ad.body,
    })),
    texts: [],
    questions: set.lesen.teil3.items.map((it) => {
      const matched = set.lesen.teil3.ads.find((a) => a.key === it.correctKey);
      return {
        number: it.number,
        prompt: it.situation,
        options: [
          ...set.lesen.teil3.ads.map((a) => ({ key: a.key, label: a.title })),
          { key: 'x', label: 'Keine Anzeige passt (X)' },
        ],
        correctKey: it.correctKey,
        correctLabel:
          it.correctKey === 'x'
            ? 'Keine Anzeige passt (X)'
            : matched?.title ?? it.correctKey.toUpperCase(),
        evidenceQuote: it.evidenceQuote,
        explanationDe: it.explanationDe,
        explanationAr: it.explanationAr,
      };
    }),
  };

  const schreiben1: PrintableSchreibenModule = {
    kind: 'schreiben',
    moduleId: 'schreiben-1',
    partTitleDe: set.schreiben.teil1.titleDe,
    instructionDe: set.schreiben.teil1.instructionDe,
    situationDe: set.schreiben.teil1.situationText,
    formTitle: set.schreiben.teil1.formTitle,
    staticFields: set.schreiben.teil1.staticFields,
    questions: set.schreiben.teil1.gaps.map((g) => ({
      number: g.number,
      prompt: g.fieldLabel,
      options: [],
      correctKey: g.displayAnswer,
      evidenceQuote: g.evidenceQuote,
      explanationDe: g.explanationDe,
      explanationAr: g.explanationAr,
    })),
  };

  const schreiben2: PrintableSchreibenModule = {
    kind: 'schreiben',
    moduleId: 'schreiben-2',
    partTitleDe: set.schreiben.teil2.titleDe,
    instructionDe: set.schreiben.teil2.instructionDe,
    situationDe: `${set.schreiben.teil2.recipientLabel} · ${set.schreiben.teil2.situationDe}`,
    contentPoints: set.schreiben.teil2.contentPoints,
    redemittel: set.schreiben.teil2.redemittel,
    modelSolutionDe: set.schreiben.teil2.modelSolutionDe,
    modelSolutionAr: set.schreiben.teil2.modelSolutionAr,
  };

  const muendlich1: PrintableMuendlichModule = {
    kind: 'muendlich',
    moduleId: 'muendlich-1',
    partNumber: 1,
    partTitleDe: set.sprechen.teil1.titleDe,
    instructionDe: set.sprechen.teil1.instructionDe,
    topicTitleDe: 'Sich vorstellen + Buchstabieren & Zahlen',
    promptDe: `Stichwortkarten: ${set.sprechen.teil1.keywordCards.map((c) => c.keyword).join(' · ')}`,
    guidingQuestions: [
      ...set.sprechen.teil1.keywordCards.map((c) => `${c.keyword}: ${c.sampleQuestionDe}`),
      `Buchstabieren: ${set.sprechen.teil1.followUpSpelling.promptDe}`,
      `Zahlen/Telefonnummer: ${set.sprechen.teil1.followUpNumbers.promptDe}`,
    ],
    redemittel: set.sprechen.teil1.keywordCards.map((c) => ({
      de: `${c.keyword}: ${c.sampleAnswerDe}`,
      ar: c.keywordAr,
    })),
    modelApproachDe: `Musterantworten: ${set.sprechen.teil1.keywordCards
      .slice(0, 4)
      .map((c) => c.sampleAnswerDe)
      .join(' ')} Buchstabieren (${set.sprechen.teil1.followUpSpelling.exampleWord}): ${set.sprechen.teil1.followUpSpelling.sampleAnswerDe} Zahlen: ${set.sprechen.teil1.followUpNumbers.sampleAnswerDe}`,
  };

  const muendlich2: PrintableMuendlichModule = {
    kind: 'muendlich',
    moduleId: 'muendlich-2',
    partNumber: 2,
    partTitleDe: set.sprechen.teil2.titleDe,
    instructionDe: set.sprechen.teil2.instructionDe,
    topicTitleDe: `${set.sprechen.teil2.themeA.themeTitleDe} & ${set.sprechen.teil2.themeB.themeTitleDe}`,
    promptDe: 'Stellen Sie Ihrem Partner / Ihrer Partnerin Fragen zu den Wortkarten und antworten Sie in ganzen Sätzen.',
    guidingQuestions: [
      `${set.sprechen.teil2.themeA.themeTitleDe}: ${set.sprechen.teil2.themeA.cards.map((c) => c.word).join(' · ')}`,
      `${set.sprechen.teil2.themeB.themeTitleDe}: ${set.sprechen.teil2.themeB.cards.map((c) => c.word).join(' · ')}`,
    ],
    redemittel: [
      ...set.sprechen.teil2.themeA.cards.map((c) => ({
        de: `${c.word}: ${c.sampleQuestionDe} → ${c.sampleAnswerDe}`,
        ar: c.wordAr,
      })),
      ...set.sprechen.teil2.themeB.cards.map((c) => ({
        de: `${c.word}: ${c.sampleQuestionDe} → ${c.sampleAnswerDe}`,
        ar: c.wordAr,
      })),
    ],
    modelApproachDe: `Beide Themen (2×4 Wortkarten) abwechselnd mit W-Fragen und Ja/Nein-Fragen bearbeiten.`,
  };

  const muendlich3: PrintableMuendlichModule = {
    kind: 'muendlich',
    moduleId: 'muendlich-3',
    partNumber: 3,
    partTitleDe: set.sprechen.teil3.titleDe,
    instructionDe: set.sprechen.teil3.instructionDe,
    topicTitleDe: set.sprechen.teil3.taskTitleDe,
    articleParagraphs: [
      `${set.sprechen.teil3.calendarOwnerA}: ${set.sprechen.teil3.calendarA
        .map((s) => `${s.time} (${s.busy ? s.activity : 'FREI'})`)
        .join(' | ')}`,
      `${set.sprechen.teil3.calendarOwnerB}: ${set.sprechen.teil3.calendarB
        .map((s) => `${s.time} (${s.busy ? s.activity : 'FREI'})`)
        .join(' | ')}`,
    ],
    promptDe: set.sprechen.teil3.scenarioDe,
    guidingQuestions: [
      'Wann haben beide Teilnehmer gleichzeitig frei?',
      'Wo treffen Sie sich und wie fahren Sie dorthin?',
      'Wer übernimmt welche Aufgabe / was bringen Sie mit?',
    ],
    redemittel: set.sprechen.teil3.redemittel,
    sampleDialogue: set.sprechen.teil3.sampleDialogue,
    modelApproachDe: set.sprechen.teil3.sampleDialogue
      .map((d) => `${d.speaker}: „${d.text}“`)
      .join(' '),
  };

  const title = `⭐ telc Deutsch A2 (Start Deutsch 2) · ${set.titleDe}`;
  return {
    id: set.id,
    level: 'A2',
    sourceGroup: 'a2-official-start-deutsch-2',
    sourceLabelDe: '⭐ telc Deutsch A2 (Start Deutsch 2) · Offizielle Modellprüfungen',
    code: set.code,
    title,
    subtitleDe: `Komplett-Set (70 Min. schriftlich + 15 Min. mündlich · 60 Pkt.) · Hören 1–3, Lesen 1–3 (${set.wegweiserTheme}), Schreiben 1–2 & Mündlich 1–3`,
    searchText: buildSearchText([
      title,
      set.code,
      set.wegweiserTheme,
      set.themeDe,
      'Start Deutsch 2',
      'A2',
    ]),
    modules: {
      'hoeren-1': hoeren1,
      'hoeren-2': hoeren2,
      'hoeren-3': hoeren3,
      'lesen-1': lesen1,
      'lesen-2': lesen2,
      'lesen-3': lesen3,
      'schreiben-1': schreiben1,
      'schreiben-2': schreiben2,
      'muendlich-1': muendlich1,
      'muendlich-2': muendlich2,
      'muendlich-3': muendlich3,
    },
  };
}

function buildA2Sets(): TelcPrintableExamSet[] {
  const result: TelcPrintableExamSet[] = TELC_A2_OFFICIAL_SETS.map(
    adaptOfficialA2SetToPrintable
  );

  const count = Math.min(
    BASIC_LESEN_SETS.teil1.length,
    BASIC_LESEN_SETS.teil2.length,
    BASIC_LESEN_SETS.teil3.length,
    BASIC_SPRACHBAUSTEINE_SETS.teil1.length,
    BASIC_SPRACHBAUSTEINE_SETS.teil2.length,
    BASIC_SPRECHEN_SETS.length
  );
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

function adaptB1SpezialSetToPrintable(set: B1TelcSpezialSet): TelcPrintableExamSet {
  const lesen1Ref: PrintableKeyTextItem[] = B1_SPEZIAL_HEADING_KEYS.map((key) => ({
    key,
    text: set.lesen1.headings[key],
  }));

  const lesen1: PrintableLesenModule = {
    kind: 'lesen',
    moduleId: 'lesen-1',
    partTitleDe: 'Leseverstehen · Teil 1 (Globalverstehen · 5 Texte & 10 Überschriften)',
    instructionDe: set.lesen1.instructionDe,
    durationMinutes: 20,
    referenceList: lesen1Ref,
    texts: set.lesen1.texts.map((t) => ({
      label: `Text [${t.number}]`,
      paragraphs: t.paragraphs,
    })),
    questions: set.lesen1.texts.map((t) => ({
      number: t.number,
      targetLabel: `Text ${t.number}`,
      prompt: `Welche Überschrift (a–j) passt am besten zu Text ${t.number}?`,
      options: lesen1Ref.map((r) => ({ key: r.key, label: r.text })),
      correctKey: t.solution,
      correctLabel: set.lesen1.headings[t.solution],
      explanationDe: t.explanationDe,
      explanationAr: t.explanationAr,
    })),
  };

  const lesen2: PrintableLesenModule = {
    kind: 'lesen',
    moduleId: 'lesen-2',
    partTitleDe: 'Leseverstehen · Teil 2 (Detailverstehen · Aufgaben 6–10)',
    instructionDe: set.lesen2.instructionDe,
    durationMinutes: 25,
    texts: [
      {
        label: 'Zeitungsartikel',
        title: `${set.lesen2.articleTitle} — ${set.lesen2.articleSubtitle}`,
        paragraphs: set.lesen2.paragraphs.map((p, i) => `[${i + 1}] ${p}`),
      },
    ],
    questions: set.lesen2.questions.map((q) => ({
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
      explanationAr: q.explanationAr,
    })),
  };

  const lesen3: PrintableLesenModule = {
    kind: 'lesen',
    moduleId: 'lesen-3',
    partTitleDe: 'Leseverstehen · Teil 3 (Selektives Verstehen · Aufgaben 11–20)',
    instructionDe: set.lesen3.instructionDe,
    durationMinutes: 25,
    referenceList: set.lesen3.notices.map((n) => ({
      key: n.key,
      title: n.title,
      text: n.text,
    })),
    texts: [],
    questions: set.lesen3.situations.map((s) => {
      const matched = set.lesen3.notices.find((n) => n.key === s.solution);
      return {
        number: s.number,
        prompt: s.situation,
        options: [
          ...set.lesen3.notices.map((n) => ({ key: n.key, label: n.title })),
          { key: 'x', label: 'Keine passende Anzeige (X)' },
        ],
        correctKey: s.solution,
        correctLabel:
          s.solution === 'x'
            ? 'Keine passende Anzeige (X)'
            : matched?.title ?? s.solution.toUpperCase(),
        explanationDe: s.explanationDe,
        explanationAr: s.explanationAr,
      };
    }),
  };

  const sb1: PrintableSprachbausteineModule = {
    kind: 'sprachbausteine',
    moduleId: 'sprachbausteine-1',
    partTitleDe: 'Sprachbausteine · Teil 1 (Aufgaben 21–30 · Auswahl a–c)',
    instructionDe: set.sb1.instructionDe,
    textTitle: set.sb1.textTitle,
    paragraphs: set.sb1.paragraphs,
    questions: set.sb1.gaps.map((g) => ({
      number: g.number,
      prompt: `Lücke ${g.number}`,
      options: (['a', 'b', 'c'] as const).map((key) => ({
        key,
        label: g.options[key],
      })),
      correctKey: g.solution,
      correctLabel: g.options[g.solution],
      explanationDe: g.explanationDe,
      explanationAr: g.explanationAr,
    })),
  };

  const sb2: PrintableSprachbausteineModule = {
    kind: 'sprachbausteine',
    moduleId: 'sprachbausteine-2',
    partTitleDe: 'Sprachbausteine · Teil 2 (Aufgaben 31–40 · Wortkasten a–o)',
    instructionDe: set.sb2.instructionDe,
    textTitle: set.sb2.textTitle,
    paragraphs: set.sb2.paragraphs,
    wordBank: B1_SPEZIAL_WORDBANK_KEYS.map((key) => ({
      key,
      text: set.sb2.wordBank[key],
    })),
    questions: set.sb2.gaps.map((g) => ({
      number: g.number,
      prompt: `Lücke ${g.number}`,
      options: B1_SPEZIAL_WORDBANK_KEYS.map((key) => ({
        key,
        label: set.sb2.wordBank[key],
      })),
      correctKey: g.solution,
      correctLabel: set.sb2.wordBank[g.solution],
      explanationDe: g.explanationDe,
      explanationAr: g.explanationAr,
    })),
  };

  const tfOptions = [
    { key: '+', label: 'Richtig (+)' },
    { key: '-', label: 'Falsch (-)' },
  ];

  const hoeren1: PrintableHoerenModule = {
    kind: 'hoeren',
    moduleId: 'hoeren-1',
    partTitleDe: `Hören · Teil 1 (Globalverstehen · Aufgaben 41–45 · ${set.hoeren.teil1.topicDe})`,
    instructionDe: set.hoeren.teil1.instructionDe,
    maxPlays: 1,
    questions: set.hoeren.teil1.items.map((item) => ({
      number: item.number,
      prompt: item.statement,
      options: tfOptions,
      correctKey: item.solution === 'richtig' ? '+' : '-',
      correctLabel: item.solution === 'richtig' ? 'Richtig (+)' : 'Falsch (-)',
      explanationDe: item.explanationDe,
      explanationAr: item.explanationAr,
    })),
    transcriptBlocks: [
      {
        title: `Hören Teil 1 · ${set.hoeren.teil1.topicDe}`,
        lines: set.hoeren.teil1.transcript.map((t) => ({
          speaker: `(${t.number}) ${t.speaker}`,
          text: t.text,
        })),
      },
    ],
  };

  const hoeren2: PrintableHoerenModule = {
    kind: 'hoeren',
    moduleId: 'hoeren-2',
    partTitleDe: `Hören · Teil 2 (Radio-Interview · Aufgaben 46–55)`,
    instructionDe: set.hoeren.teil2.instructionDe,
    maxPlays: 2,
    questions: set.hoeren.teil2.items.map((item) => ({
      number: item.number,
      prompt: item.statement,
      options: tfOptions,
      correctKey: item.solution === 'richtig' ? '+' : '-',
      correctLabel: item.solution === 'richtig' ? 'Richtig (+)' : 'Falsch (-)',
      explanationDe: item.explanationDe,
      explanationAr: item.explanationAr,
    })),
    transcriptBlocks: [
      {
        title: set.hoeren.teil2.interviewTitleDe,
        lines: set.hoeren.teil2.transcript.map((t) => ({
          speaker: t.speaker,
          text: t.text,
        })),
      },
    ],
  };

  const hoeren3: PrintableHoerenModule = {
    kind: 'hoeren',
    moduleId: 'hoeren-3',
    partTitleDe: 'Hören · Teil 3 (Durchsagen & Nachrichten · Aufgaben 56–60)',
    instructionDe: set.hoeren.teil3.instructionDe,
    maxPlays: 2,
    questions: set.hoeren.teil3.items.map((item) => ({
      number: item.number,
      prompt: item.statement,
      options: tfOptions,
      correctKey: item.solution === 'richtig' ? '+' : '-',
      correctLabel: item.solution === 'richtig' ? 'Richtig (+)' : 'Falsch (-)',
      explanationDe: item.explanationDe,
      explanationAr: item.explanationAr,
    })),
    transcriptBlocks: [
      {
        title: 'Hören Teil 3 · Durchsagen & Anrufbeantworter',
        lines: set.hoeren.teil3.transcript.map((t) => ({
          speaker: `(${t.number}) ${t.contextDe}`,
          text: t.text,
        })),
      },
    ],
  };

  const schreiben2: PrintableSchreibenModule = {
    kind: 'schreiben',
    moduleId: 'schreiben-2',
    partTitleDe: `Schriftlicher Ausdruck (Brief / E-Mail · 30 Min. · 45 Punkte)`,
    instructionDe: set.schreiben.instructionDe,
    situationDe: set.schreiben.receivedMessageDe,
    formTitle: set.schreiben.promptTitleDe,
    contentPoints: set.schreiben.guidingPoints.map((p) => ({
      de: p.de,
      ar: p.ar,
    })),
    redemittel: set.schreiben.redemittel.map((r) => ({ de: r.de, ar: r.ar })),
    modelSolutionDe: set.schreiben.modelLetterDe,
    modelSolutionAr: set.schreiben.modelLetterAr,
  };

  const muendlich1: PrintableMuendlichModule = {
    kind: 'muendlich',
    moduleId: 'muendlich-1',
    partNumber: 1,
    partTitleDe: 'Mündliche Prüfung · Teil 1 (Kontaktaufnahme / Sich kennenlernen)',
    instructionDe: set.sprechen.teil1.taskDe,
    topicTitleDe: set.sprechen.teil1.titleDe,
    promptDe: set.sprechen.teil1.taskDe,
    guidingQuestions: set.sprechen.teil1.topics.map((t) => t.de),
    redemittel: set.sprechen.teil1.redemittel,
    sampleDialogue: set.sprechen.teil1.sampleDialogue,
    modelApproachDe: set.sprechen.teil1.sampleDialogue
      .map((d) => `${d.speaker}: „${d.text}“`)
      .join(' '),
  };

  const muendlich2: PrintableMuendlichModule = {
    kind: 'muendlich',
    moduleId: 'muendlich-2',
    partNumber: 2,
    partTitleDe: 'Mündliche Prüfung · Teil 2 (Über ein Thema sprechen)',
    instructionDe:
      'Lesen Sie die Aussage auf Ihrem Blatt, fassen Sie sie zusammen und tauschen Sie Ihre eigene Meinung und Erfahrung aus.',
    topicTitleDe: set.sprechen.teil2.topicDe,
    articleParagraphs: [
      `Blatt A (${set.sprechen.teil2.statementA.person}): „${set.sprechen.teil2.statementA.quote}“`,
      `Blatt B (${set.sprechen.teil2.statementB.person}): „${set.sprechen.teil2.statementB.quote}“`,
    ],
    promptDe: `Thema: ${set.sprechen.teil2.topicDe}`,
    guidingQuestions: set.sprechen.teil2.guidingQuestions,
    redemittel: set.sprechen.teil2.redemittel,
    sampleDialogue: set.sprechen.teil2.sampleDialogue,
    modelApproachDe: set.sprechen.teil2.sampleDialogue
      .map((d) => `${d.speaker}: „${d.text}“`)
      .join(' '),
  };

  const muendlich3: PrintableMuendlichModule = {
    kind: 'muendlich',
    moduleId: 'muendlich-3',
    partNumber: 3,
    partTitleDe: 'Mündliche Prüfung · Teil 3 (Gemeinsam etwas planen)',
    instructionDe: set.sprechen.teil3.scenarioDe,
    topicTitleDe: set.sprechen.teil3.titleDe,
    promptDe: set.sprechen.teil3.scenarioDe,
    guidingQuestions: set.sprechen.teil3.planningPoints.map((p) => p.de),
    redemittel: set.sprechen.teil3.redemittel,
    sampleDialogue: set.sprechen.teil3.sampleDialogue,
    modelApproachDe: set.sprechen.teil3.sampleDialogue
      .map((d) => `${d.speaker}: „${d.text}“`)
      .join(' '),
  };

  const title = `⭐ B1 telc Spezial · ${set.titleDe}`;
  return {
    id: `print-${set.id}`,
    level: 'B1',
    sourceGroup: 'b1-spezial',
    sourceLabelDe: '⭐ B1 telc Spezial (Teil 1–4)',
    code: set.code,
    title,
    subtitleDe: `Komplettset · Lesen 1–3, SB 1–2, Hören 1–3, Schreiben & Sprechen 1–3 · ${set.themeTag}`,
    searchText: buildSearchText([
      title,
      set.code,
      set.themeTag,
      set.lesen2.articleTitle,
      set.schreiben.promptTitleDe,
      'B1 telc Spezial',
    ]),
    modules: {
      'lesen-1': lesen1,
      'lesen-2': lesen2,
      'lesen-3': lesen3,
      'sprachbausteine-1': sb1,
      'sprachbausteine-2': sb2,
      'hoeren-1': hoeren1,
      'hoeren-2': hoeren2,
      'hoeren-3': hoeren3,
      'schreiben-2': schreiben2,
      'muendlich-1': muendlich1,
      'muendlich-2': muendlich2,
      'muendlich-3': muendlich3,
    },
  };
}

function adaptB1LesenTeil1ToPrintable(
  exercise: B1LesenTeil1Exercise
): TelcPrintableExamSet {
  const headingMap = new Map(exercise.headings.map((h) => [h.key, h.text]));

  const lesen1: PrintableLesenModule = {
    kind: 'lesen',
    moduleId: 'lesen-1',
    partTitleDe: `Leseverstehen · Teil 1 (Globalverstehen · ${exercise.title})`,
    instructionDe:
      'Lesen Sie die fünf Texte (Text 1–5) und die zehn Überschriften (A–J). Welche Überschrift passt zu welchem Text? Jede Überschrift darf nur einmal verwendet werden.',
    durationMinutes: exercise.recommendedMinutes,
    questionLayout: 'matching-strip',
    referenceList: exercise.headings.map((h) => ({
      key: h.key,
      text: h.text,
    })),
    texts: exercise.texts.map((t) => ({
      label: `Text ${t.number}`,
      paragraphs: [`[${t.number}] ${t.text}`],
    })),
    questions: exercise.texts.map((t) => ({
      number: t.number,
      prompt: `Text ${t.number}`,
      options: exercise.headings.map((h) => ({
        key: h.key,
        label: h.text,
      })),
      correctKey: t.solution,
      correctLabel: headingMap.get(t.solution) ?? t.solution,
      evidenceQuote: t.evidenceQuote,
      explanationDe: t.explanationDe,
      explanationAr: t.explanationAr,
    })),
  };

  const title = `📖 B1 Lesen Teil 1 · ${exercise.title}`;
  return {
    id: `print-${exercise.id}`,
    level: 'B1',
    sourceGroup: 'b1-lesen-teil-1',
    sourceLabelDe: '📖 B1 telc Spezial · Lesen Teil 1 (24 Übungen)',
    code: exercise.code,
    title,
    subtitleDe: `Lesen Teil 1 (5 Texte · 10 Überschriften A–J · inkl. Belegstellen & DE/AR-Begründung)`,
    searchText: buildSearchText([
      title,
      exercise.code,
      exercise.title,
      'B1 Lesen Teil 1',
      ...exercise.headings.map((h) => h.text),
    ]),
    modules: {
      'lesen-1': lesen1,
    },
  };
}

function adaptB1LesenTeil2ToPrintable(
  exercise: B1LesenTeil2Exercise
): TelcPrintableExamSet {
  const lesen2: PrintableLesenModule = {
    kind: 'lesen',
    moduleId: 'lesen-2',
    partTitleDe: `Leseverstehen · Teil 2 (Detailverstehen · ${exercise.title})`,
    instructionDe:
      'Lesen Sie den folgenden Text und lösen Sie die Aufgaben 6 bis 10. Entscheiden Sie, welche Lösung (A, B oder C) richtig ist.',
    durationMinutes: exercise.recommendedMinutes,
    questionLayout: 'mc-list',
    texts: [
      {
        label: 'Lesetext',
        title: exercise.articleSubtitle
          ? `${exercise.articleTitle} — ${exercise.articleSubtitle}`
          : exercise.articleTitle,
        paragraphs: exercise.paragraphs.map((p, idx) => `[${idx + 1}] ${p}`),
      },
    ],
    questions: exercise.questions.map((q) => ({
      number: q.number,
      prompt: q.prompt,
      options: (['A', 'B', 'C'] as const).map((key) => ({
        key,
        label: q.options[key],
      })),
      correctKey: q.solution,
      correctLabel: q.options[q.solution],
      evidenceQuote: q.evidenceQuote,
      explanationDe: q.explanationDe,
      explanationAr: q.explanationAr,
    })),
  };

  const title = `📰 B1 Lesen Teil 2 · ${exercise.title}: ${exercise.articleTitle}`;
  return {
    id: `print-${exercise.id}`,
    level: 'B1',
    sourceGroup: 'b1-lesen-teil-2',
    sourceLabelDe: '📰 B1 telc Spezial · Lesen Teil 2 (23 Übungen)',
    code: exercise.code,
    title,
    subtitleDe: `Lesen Teil 2 (Aufgaben 6–10 · A/B/C · inkl. Belegstellen & DE/AR-Begründung)`,
    searchText: buildSearchText([
      title,
      exercise.code,
      exercise.title,
      exercise.articleTitle,
      exercise.articleSubtitle,
      'B1 Lesen Teil 2',
    ]),
    modules: {
      'lesen-2': lesen2,
    },
  };
}

function adaptB1LesenTeil3ToPrintable(
  exercise: B1LesenTeil3Exercise
): TelcPrintableExamSet {
  const lesen3: PrintableLesenModule = {
    kind: 'lesen',
    moduleId: 'lesen-3',
    partTitleDe: `Leseverstehen · Teil 3 (Selektives Verstehen · ${exercise.title})`,
    instructionDe:
      'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (1–12). Welche Anzeige passt zu welcher Situation? Gibt es keine passende Anzeige, markieren Sie X.',
    durationMinutes: exercise.recommendedMinutes,
    questionLayout: 'matching-strip',
    referenceList: exercise.ads.map((ad) => ({
      key: ad.number,
      title: ad.title,
      text: ad.body,
    })),
    texts: [],
    questions: exercise.situations.map((s) => {
      const matched = exercise.ads.find((ad) => ad.number === s.solution);
      return {
        number: s.number,
        prompt: s.text,
        options: [
          ...exercise.ads.map((ad) => ({
            key: ad.number,
            label: `Anzeige ${ad.number}: ${ad.title}`,
          })),
          { key: 'X', label: 'Keine passende Anzeige (X)' },
        ],
        correctKey: s.solution,
        correctLabel:
          s.solution === 'X'
            ? 'Keine passende Anzeige (X)'
            : matched
              ? `Anzeige ${matched.number}: ${matched.title}`
              : `Anzeige ${s.solution}`,
        explanationDe: s.explanationDe,
        explanationAr: s.explanationAr,
      };
    }),
  };

  const title = `📋 B1 Lesen Teil 3 · ${exercise.title}: ${exercise.themeSummary}`;
  return {
    id: `print-${exercise.id}`,
    level: 'B1',
    sourceGroup: 'b1-lesen-teil-3',
    sourceLabelDe: '📋 B1 telc Spezial · Lesen Teil 3 (21 Übungen)',
    code: exercise.code,
    title,
    subtitleDe:
      'Lesen Teil 3 (12 Anzeigen · Aufgaben 11–20 · 1–12 / X · inkl. DE/AR-Begründung)',
    searchText: buildSearchText([
      title,
      exercise.code,
      exercise.title,
      exercise.shortName,
      exercise.themeSummary,
      'B1 Lesen Teil 3',
    ]),
    modules: {
      'lesen-3': lesen3,
    },
  };
}

function adaptB1SprechenTeil2ToPrintable(
  topic: B1SprechenTeil2Topic
): TelcPrintableExamSet {
  const catMeta = getB1SprechenTeil2CategoryMeta(topic.categoryId);
  const numPadded = String(topic.topicNumber).padStart(2, '0');

  const muendlich2: PrintableMuendlichModule = {
    kind: 'muendlich',
    moduleId: 'muendlich-2',
    partNumber: 2,
    partTitleDe: `Mündliche Prüfung · Teil 2 (Über ein Thema sprechen · ${numPadded} ${topic.title})`,
    instructionDe: B1_SPRECHEN_TEIL2_INSTRUCTION_DE,
    topicTitleDe: `${numPadded} · ${topic.title} (${catMeta.labelDe})`,
    articleParagraphs: [
      `Person A: „${topic.personA}“`,
      `Person B: „${topic.personB}“`,
    ],
    promptDe: B1_SPRECHEN_TEIL2_INSTRUCTION_DE,
    guidingQuestions: [
      'Berichten Sie Ihrem Partner / Ihrer Partnerin kurz über die Aussagen von Person A und Person B.',
      'Sagen Sie Ihre eigene Meinung zum Thema und begründen Sie diese mit persönlichen Erfahrungen.',
      'Stellen Sie Rückfragen an Ihren Partner / Ihre Partnerin und reagieren Sie auf seine / ihre Argumente.',
    ],
    proArguments: topic.proPersonA.map((item) => ({
      de: item.de,
      ar: item.ar,
    })),
    contraArguments: topic.contraPersonB.map((item) => ({
      de: item.de,
      ar: item.ar,
    })),
    solutionIdeas: topic.opinionSamples.map((item) => ({
      de: item.de,
      ar: item.ar,
    })),
    redemittel: topic.partnerQuestions.map((item) => ({
      de: item.tagDe ? `[${item.tagDe}] ${item.de}` : item.de,
      ar: item.ar,
    })),
    sampleDialogue: [
      {
        speaker: 'Teilnehmer/in A',
        text: topic.opinionSamples[0].de,
      },
      {
        speaker: 'Teilnehmer/in B',
        text: topic.partnerQuestions[0].de,
      },
      {
        speaker: 'Teilnehmer/in A',
        text: topic.opinionSamples[1].de,
      },
      {
        speaker: 'Teilnehmer/in B',
        text: topic.partnerQuestions[1].de,
      },
    ],
    modelApproachDe: `Muster-Redemittel & Eigene Meinung: ${topic.opinionSamples
      .map((s) => `„${s.de}“`)
      .join(' ')} | Partnerfragen & Reaktion: ${topic.partnerQuestions
      .map((q) => `„${q.de}“`)
      .join(' ')}`,
  };

  const title = `🗣️ B1 Sprechen Teil 2 · ${numPadded} ${topic.title}`;
  return {
    id: `print-${topic.id}`,
    level: 'B1',
    sourceGroup: 'b1-sprechen-teil-2',
    sourceLabelDe: '🗣️ B1 telc Spezial · Sprechen Teil 2 (62 Gesprächsthemen)',
    code: topic.code,
    title,
    subtitleDe: `${catMeta.labelDe} · Person A & B, 2×2-Kartenraster (DE/AR) & offizieller B1-Mündlich-Bewertungsbogen`,
    searchText: buildSearchText([
      title,
      topic.code,
      numPadded,
      topic.title,
      catMeta.labelDe,
      catMeta.labelAr,
      'B1 Sprechen Teil 2',
      'Mündlich',
    ]),
    modules: {
      'muendlich-2': muendlich2,
    },
  };
}

function adaptB1SprechenTeil3ToPrintable(
  task: B1SprechenTeil3Task
): TelcPrintableExamSet {
  const catMeta = getB1SprechenTeil3CategoryMeta(task.categoryId);
  const numPadded = String(task.taskNumber).padStart(2, '0');
  const trainingLabel = task.isTraining ? ' [Training]' : '';

  const muendlich3: PrintableMuendlichModule = {
    kind: 'muendlich',
    moduleId: 'muendlich-3',
    partNumber: 3,
    partTitleDe: `Mündliche Prüfung – Teil 3: Gemeinsam etwas planen (${task.code}${trainingLabel})`,
    instructionDe:
      'Aufgabenstellung: Planen Sie gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner das Vorhaben anhand aller Planungspunkte, tauschen Sie Vorschläge und Alternativen aus und einigen Sie sich zum Schluss.',
    topicTitleDe: `${numPadded} · ${task.title}${trainingLabel} (${catMeta.labelDe})`,
    articleParagraphs: [
      task.aufgabeDe,
      `Arabische Zusammenfassung (AR): ${task.summaryAr}`,
    ],
    promptDe: task.aufgabeDe,
    guidingQuestions: task.planungspunkte,
    redemittel: [
      ...task.vorschlaege.map((v) => ({ de: `💡 ${v.de}`, ar: v.ar })),
      ...task.zustimmen.map((z) => ({ de: `👍 ${z.de}`, ar: z.ar })),
    ],
    proArguments: task.vorschlaege.map((v) => ({ de: v.de, ar: v.ar })),
    contraArguments: task.widersprechen.map((w) => ({ de: w.de, ar: w.ar })),
    solutionIdeas: task.einigung.map((e) => ({ de: e.de, ar: e.ar })),
    sampleDialogue: [
      { speaker: 'Teilnehmer/in A', text: task.vorschlaege[0].de },
      { speaker: 'Teilnehmer/in B', text: task.zustimmen[0].de },
      { speaker: 'Teilnehmer/in A', text: task.widersprechen[0].de },
      { speaker: 'Teilnehmer/in B', text: task.einigung[0].de },
      { speaker: 'Teilnehmer/in A', text: task.einigung[1].de },
    ],
    modelApproachDe: `Vorschläge: ${task.vorschlaege
      .map((v) => `„${v.de}“`)
      .join(' ')} | Alternativen: ${task.widersprechen
      .map((w) => `„${w.de}“`)
      .join(' ')} | Einigung: ${task.einigung
      .map((e) => `„${e.de}“`)
      .join(' ')}`,
  };

  const title = `🤝 B1 Sprechen Teil 3 · ${numPadded} ${task.title}${trainingLabel}`;
  return {
    id: `print-${task.id}`,
    level: 'B1',
    sourceGroup: 'b1-sprechen-teil-3',
    sourceLabelDe: '🤝 B1 telc Spezial · Sprechen Teil 3 (55 Aufgaben)',
    code: task.code,
    title,
    subtitleDe: `${catMeta.labelDe} · Original-Aufgabe, Planungspunkte, 2×2-Planungshilfe (DE/AR) & offizieller B1-Mündlich-Bewertungsbogen`,
    searchText: buildSearchText([
      title,
      task.code,
      numPadded,
      task.title,
      catMeta.labelDe,
      catMeta.labelAr,
      task.isTraining ? 'Training Trainingsfassung' : '',
      'B1 Sprechen Teil 3',
      'Gemeinsam etwas planen',
      'Mündlich',
      ...task.planungspunkte,
    ]),
    modules: {
      'muendlich-3': muendlich3,
    },
  };
}

function buildB1Sets(): TelcPrintableExamSet[] {
  const result: TelcPrintableExamSet[] = [
    ...B1_TELC_SPEZIAL_SETS.map(adaptB1SpezialSetToPrintable),
    ...B1_LESEN_TEIL1_EXERCISES.map(adaptB1LesenTeil1ToPrintable),
    ...B1_LESEN_TEIL2_EXERCISES.map(adaptB1LesenTeil2ToPrintable),
    ...B1_LESEN_TEIL3_EXERCISES.map(adaptB1LesenTeil3ToPrintable),
    ...B1_SPRECHEN_TEIL2_TOPICS.map(adaptB1SprechenTeil2ToPrintable),
    ...B1_SPRECHEN_TEIL3_TASKS.map(adaptB1SprechenTeil3ToPrintable),
  ];

  const allL1 = [...MID_LESEN_SETS.teil1, ...MID_LESEN_EXTRA_SETS.teil1];
  const allL2 = [...MID_LESEN_SETS.teil2, ...MID_LESEN_EXTRA_SETS.teil2];
  const allL3 = [...MID_LESEN_SETS.teil3, ...MID_LESEN_EXTRA_SETS.teil3];
  const allSb1 = [...MID_SPRACHBAUSTEINE_SETS.teil1, ...MID_SPRACHBAUSTEINE_EXTRA_SETS.teil1];
  const allSb2 = [...MID_SPRACHBAUSTEINE_SETS.teil2, ...MID_SPRACHBAUSTEINE_EXTRA_SETS.teil2];

  const count = Math.min(allL1.length, allL2.length, allL3.length, allSb1.length, allSb2.length);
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

  // 3b. ✍️ Alle 63 B2 Schreiben-Themen (Schriftlicher Ausdruck · Beschwerdebriefe PDF 01–63)
  B2_SCHREIBEN_TOPICS.forEach((topic) => {
    const num = String(topic.topicNumber).padStart(2, '0');
    const title = `✍️ B2 Schreiben · Thema ${num}: ${topic.title}`;
    const fullSituation = [
      `${topic.offerTitle}`,
      ...topic.offerLinesDe,
      '',
      topic.situationPromptDe,
    ].join('\n');

    result.push({
      id: `b2-schreiben63-${topic.id}`,
      level: 'B2',
      sourceGroup: 'b2-schreiben-63',
      sourceLabelDe: '✍️ B2 Schreiben (63 Beschwerden)',
      code: `SCH-${num}`,
      title,
      subtitleDe: `Schriftlicher Ausdruck, Aufgabe B · ${topic.categoryTagDe} · 150–180 Wörter (PDF S. ${topic.pdfPage})`,
      searchText: buildSearchText([
        title,
        num,
        topic.code,
        topic.title,
        topic.offerTitle,
        topic.categoryTagDe,
        'B2 Schreiben Beschwerde',
      ]),
      modules: {
        'schreiben-2': {
          kind: 'schreiben',
          moduleId: 'schreiben-2',
          partTitleDe: `Schriftlicher Ausdruck, Aufgabe B · Thema ${num}: ${topic.title}`,
          instructionDe:
            'Lesen Sie das Angebot und die Situation aufmerksam. Schreiben Sie eine formelle Beschwerde (150–180 Wörter, ca. 30 Minuten) mit Betreff, Anrede, Einleitung, Hauptteil und Schlussformel.',
          wordTargetLabelDe: '150–180 Wörter · 30 Min.',
          formTitle: topic.offerTitle,
          situationDe: fullSituation,
          contentPoints: topic.guidePoints.map((gp) => ({
            de: `${gp.number}. ${gp.textDe}`,
            ar: `${gp.labelAr}: ${gp.textAr}`,
          })),
          redemittel: [
            ...topic.guidePoints.map((gp) => ({
              de: `Punkt ${gp.number} (Antwortidee): ${gp.sampleIdeaDe}`,
              ar: gp.labelAr,
            })),
            {
              de: `Satzbaustein: ${topic.satzbausteinDe}`,
              ar: `${topic.satzbausteinLabelAr} · ${topic.tippAr}`,
            },
          ],
          modelSolutionDe: formatModelLetterFullText(topic),
          modelSolutionAr: topic.situationAr,
        },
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
