import type { B1SprechenTeil2Topic } from '../types/b1SprechenTeil2';
import type { B1SprechenTeil3Task } from '../types/b1SprechenTeil3';
import type {
  OralExamLevel,
  OralExamPartId,
  OralExamScenario,
} from '../types/oralExaminer';
import type { TelcB2MuendlichT23Topic } from '../types/telcB2MuendlichT23';
import { B1_SPRECHEN_TEIL2_CATEGORIES } from '../utils/b1SprechenTeil2Logic';
import { B1_SPRECHEN_TEIL3_CATEGORIES } from '../utils/b1SprechenTeil3Logic';
import { B1_SPRECHEN_TEIL2_TOPICS } from './b1SprechenTeil2Catalog';
import { B1_SPRECHEN_TEIL3_TASKS } from './b1SprechenTeil3Catalog';
import { getScenariosForLevelAndPart as getBaseScenariosForLevelAndPart } from './oralExaminerScenarios';
import { TELC_B2_MUENDLICH_T23_ALL_TOPICS } from './telcB2MuendlichT23Data';

const b1Teil2CategoryMap = new Map(
  B1_SPRECHEN_TEIL2_CATEGORIES.map((c) => [c.id, c])
);

const b1Teil3CategoryMap = new Map(
  B1_SPRECHEN_TEIL3_CATEGORIES.map((c) => [c.id, c])
);

function pad2(num: number): string {
  return String(num).padStart(2, '0');
}

function truncateExcerpt(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen).replace(/\s+\S*$/, '');
  return `${cut}…`;
}

/**
 * Adapts an existing B1 telc Spezial Teil 2 topic (62 Themen) into a live examiner scenario
 * with authentic Person A / Person B statements, examiner directive, Musterantwort & Redemittel DE/AR.
 */
export function adaptB1Teil2TopicToScenario(
  topic: B1SprechenTeil2Topic
): OralExamScenario {
  const cat = b1Teil2CategoryMap.get(topic.categoryId);
  const numLabel = pad2(topic.topicNumber);
  const personAExcerpt = truncateExcerpt(topic.personA, 170);
  const personBExcerpt = truncateExcerpt(topic.personB, 170);
  const firstQuestion =
    topic.partnerQuestions[0]?.de ||
    'Welche Erfahrungen haben Sie selbst mit diesem Thema gemacht?';

  const examinerCounterArgumentsDe = [
    ...topic.contraPersonB.map((item) => item.de),
    ...topic.proPersonA.slice(0, 1).map((item) => item.de),
  ];

  return {
    id: `catalog-b1-t2-${topic.id}`,
    level: 'B1',
    part: 2,
    code: topic.code,
    topicNumber: topic.topicNumber,
    catalogSourceLabel: `B1 telc Spezial · Teil 2 (${B1_SPRECHEN_TEIL2_TOPICS.length} Themen)`,
    categoryLabelDe: cat?.labelDe ?? 'B1 telc Spezial',
    titleDe: `${numLabel}. ${topic.title}`,
    titleAr: cat?.labelAr,
    subtitleDe: `${topic.code} · ${cat?.labelDe ?? 'B1 telc Spezial'} · Person A vs. Person B`,
    impulseTextDe: `Person A: „${topic.personA}“\n\nPerson B: „${topic.personB}“`,
    personAStatementDe: topic.personA,
    personBStatementDe: topic.personB,
    proPointsDe: topic.proPersonA.map((p) => p.de),
    contraPointsDe: topic.contraPersonB.map((p) => p.de),
    examinerCounterArgumentsDe,
    guidingPointsDe: [
      `Aussagen von Person A und Person B zum Thema „${topic.title}“ kurz vergleichen`,
      'Eigene Erfahrungen und persönliche Meinung klar begründen',
      'Auf Rückfragen und Gegenargumente des Prüfers reagieren',
      'Situation in Ihrem Heimatland mit Deutschland vergleichen',
    ],
    examinerOpeningDe: `Kommen wir zu Teil 2 (B1 telc Spezial · Thema ${numLabel}): „${topic.title}“. Person A meint: „${personAExcerpt}“ Person B sieht das anders: „${personBExcerpt}“ Welcher Aussage stimmen Sie eher zu, und wie sind Ihre eigenen Erfahrungen dazu?`,
    examinerDirectiveDe: [
      `Führe Teil 2 (telc B1) exakt zum Thema „${topic.title}“ (${topic.code}) in der höflichen Sie-Form.`,
      `Beziehe dich konkret auf die zwei Positionen: Person A („${personAExcerpt}“) und Person B („${personBExcerpt}“).`,
      `Nutze bei Bedarf diese Rückfrage als natürlichen Gesprächsimpuls: „${firstQuestion}“`,
      'Frage nach persönlichen Erfahrungen, einer begründeten Meinung und dem Vergleich mit dem Heimatland. Reagiere immer direkt auf die Antwort des Prüflings in 2–4 Sätzen.',
    ].join(' '),
    hintAr: `${cat?.labelAr ?? 'موضوع B1 telc'}: قارن بين رأي الشخص A والشخص B حول «${topic.title}» واذكر تجربتك ورأيك ومقارنة ببلدك.`,
    modelAnswers: topic.opinionSamples.map((item) => ({
      de: item.de,
      ar: item.ar,
    })),
    redemittelGroups: [
      {
        id: 'opinion-samples',
        titleDe: 'Musterantworten (Meinung & Erfahrung)',
        titleAr: 'إجابات نموذجية (الرأي والتجربة)',
        tone: 'solution',
        items: topic.opinionSamples.map((i) => ({ de: i.de, ar: i.ar })),
      },
      {
        id: 'partner-questions',
        titleDe: 'Redemittel: Nachfragen, Zustimmen & Widersprechen',
        titleAr: 'عبارات الحوار: السؤال، الموافقة والاختلاف',
        tone: 'neutral',
        items: topic.partnerQuestions.map((i) => ({
          de: i.de,
          ar: i.ar,
          tagDe: i.tagDe,
        })),
      },
      {
        id: 'pro-person-a',
        titleDe: 'Argumente für Person A',
        titleAr: 'حجج تدعم الشخص A',
        tone: 'pro',
        items: topic.proPersonA.map((i) => ({ de: i.de, ar: i.ar })),
      },
      {
        id: 'contra-person-b',
        titleDe: 'Argumente für Person B (Gegenposition)',
        titleAr: 'حجج تدعم الشخص B (الرأي المقابل)',
        tone: 'contra',
        items: topic.contraPersonB.map((i) => ({ de: i.de, ar: i.ar })),
      },
    ],
  };
}

/**
 * Adapts an existing B1 telc Spezial Teil 3 planning task (55 Themen) into a live examiner scenario
 * with authentic planning points, counter-objections, Musterantwort & Redemittel DE/AR.
 */
export function adaptB1Teil3TaskToScenario(
  task: B1SprechenTeil3Task
): OralExamScenario {
  const cat = b1Teil3CategoryMap.get(task.categoryId);
  const numLabel = pad2(task.taskNumber);
  const firstProposal =
    task.vorschlaege[0]?.de ||
    'Ich schlage vor, dass wir zuerst einen passenden Termin und Ort festlegen.';
  const planningList =
    task.planungspunkte.length > 0
      ? task.planungspunkte
      : ['Wann?', 'Wo?', 'Was brauchen wir?', 'Wer übernimmt welche Aufgabe?'];

  return {
    id: `catalog-b1-t3-${task.id}`,
    level: 'B1',
    part: 3,
    code: task.code,
    topicNumber: task.taskNumber,
    catalogSourceLabel: `B1 telc Spezial · Teil 3 (${B1_SPRECHEN_TEIL3_TASKS.length} Themen)`,
    categoryLabelDe: cat?.labelDe ?? 'B1 telc Spezial',
    titleDe: `${numLabel}. ${task.title}`,
    titleAr: task.summaryAr,
    subtitleDe: `${task.code} · ${cat?.labelDe ?? 'Gemeinsam etwas planen'}`,
    impulseTextDe: task.aufgabeDe,
    examinerCounterArgumentsDe: task.widersprechen.map((w) => w.de),
    guidingPointsDe: [
      ...planningList,
      'Konkrete Aufgabenverteilung & verbindliche Einigung am Schluss',
    ],
    examinerOpeningDe: `Kommen wir zu Teil 3 (B1 telc Spezial · Aufgabe ${numLabel}): „${task.title}“. ${firstProposal} Was meinen Sie dazu, und wie sollten wir die weiteren Punkte (${planningList.slice(0, 3).join(', ')}) planen?`,
    examinerDirectiveDe: [
      `Spiele in Teil 3 (telc B1) den aktiven Planungspartner in der höflichen Sie-Form genau für diese Aufgabe: „${task.title}“ (${task.code}).`,
      `Originale Aufgabenstellung: ${task.aufgabeDe}`,
      `Offizielle Planungspunkte, die ihr gemeinsam klären müsst: ${planningList.join(' · ')}.`,
      'Bringe 1–2 realistische, freundliche Einwände ein (nutze gern die hinterlegten Gegenargumente als Inspiration), reagiere auf alle Vorschläge des Prüflings und steuere auf eine klare Einigung (Wer macht was?) hin. Maximal 2–4 Sätze pro Runde.',
    ].join(' '),
    hintAr: task.summaryAr,
    modelAnswers: [
      ...task.vorschlaege.slice(0, 2),
      ...task.einigung.slice(0, 1),
    ].map((i) => ({ de: i.de, ar: i.ar })),
    redemittelGroups: [
      {
        id: 'vorschlaege',
        titleDe: 'Vorschläge machen (Musterantworten)',
        titleAr: 'تقديم الاقتراحات (جمل نموذجية)',
        tone: 'pro',
        items: task.vorschlaege.map((i) => ({ de: i.de, ar: i.ar })),
      },
      {
        id: 'zustimmen',
        titleDe: 'Zustimmen & Ergänzen',
        titleAr: 'الموافقة والإضافة',
        tone: 'solution',
        items: task.zustimmen.map((i) => ({ de: i.de, ar: i.ar })),
      },
      {
        id: 'widersprechen',
        titleDe: 'Höflich widersprechen & Alternativen nennen',
        titleAr: 'الاعتراض المهذب واقتراح بدائل',
        tone: 'contra',
        items: task.widersprechen.map((i) => ({ de: i.de, ar: i.ar })),
      },
      {
        id: 'einigung',
        titleDe: 'Aufgabenverteilung & Einigung',
        titleAr: 'توزيع المهام والاتفاق النهائي',
        tone: 'agreement',
        items: task.einigung.map((i) => ({ de: i.de, ar: i.ar })),
      },
    ],
  };
}

/**
 * Adapts an existing B2 telc MASTERCLASS Mündlich Teil 2 topic (01–54) into a live discussion scenario
 * with the full article impulse, Pro/Contra lists, examiner counter-arguments, and Musterlösung DE/AR.
 */
export function adaptB2Teil2TopicToScenario(
  topic: TelcB2MuendlichT23Topic
): OralExamScenario {
  const firstParagraph = truncateExcerpt(
    topic.teil2.articleParagraphs[0] ?? '',
    230
  );
  const fullArticleText = topic.teil2.articleParagraphs.join('\n\n');
  const openingCounter =
    topic.help.contraArguments[0]?.de ||
    'Ich sehe das Thema eher kritisch und frage mich, ob die Nachteile nicht überwiegen.';

  return {
    id: `catalog-b2-t2-${topic.id}`,
    level: 'B2',
    part: 2,
    code: `B2-${topic.numberLabel}`,
    topicNumber: topic.number,
    catalogSourceLabel: `B2 telc MASTERCLASS · Mündlich Teil 2 (01–${TELC_B2_MUENDLICH_T23_ALL_TOPICS.length})`,
    categoryLabelDe: topic.categoryDe,
    titleDe: `${topic.numberLabel}. ${topic.title}`,
    titleAr: topic.titleAr,
    subtitleDe: `Thema ${topic.numberLabel} · ${topic.categoryDe} · B2 telc MASTERCLASS`,
    impulseTextDe: fullArticleText,
    articleParagraphsDe: topic.teil2.articleParagraphs,
    proPointsDe: topic.help.proArguments.map((a) => a.de),
    contraPointsDe: topic.help.contraArguments.map((a) => a.de),
    examinerCounterArgumentsDe: [
      ...topic.help.contraArguments.map((a) => a.de),
      ...topic.help.proArguments.map((a) => a.de),
    ],
    guidingPointsDe: [
      'Kernaussagen des Artikels kurz in eigenen Worten zusammenfassen',
      'Eigene Position klar vertreten und mit konkreten Beispielen begründen',
      'Auf die Gegenargumente des Prüfers differenziert eingehen',
      'Vor- und Nachteile abwägen und ein kurzes Fazit ziehen',
    ],
    examinerOpeningDe: `Kommen wir zu Teil 2 der telc-B2-Prüfung (Thema ${topic.numberLabel}): „${topic.title}“. Sie haben den Artikel gelesen („${firstParagraph}“). Um unsere Diskussion direkt zu eröffnen, vertrete ich bewusst eine kritische Position: ${openingCounter} Wie fassen Sie den Text zusammen und wie stehen Sie persönlich zu diesem Thema?`,
    examinerDirectiveDe: [
      `Führe eine anspruchsvolle, authentische telc-B2-Teil-2-Diskussion in der Sie-Form zum offiziellen MASTERCLASS-Thema ${topic.numberLabel}: „${topic.title}“.`,
      'Fordere den Prüfling argumentativ heraus: Wenn er Pro argumentiert, nutze gezielt die hinterlegten Contra-Gegenargumente; wenn er Contra argumentiert, verteidige die Pro-Seite.',
      'Hake nach Begründungen, Beispielen und gesellschaftlichen Folgen nach. Bleibe höflich, präzise und maximal 3–4 Sätze lang.',
    ].join(' '),
    hintAr: `موضوع ${topic.numberLabel} (${topic.categoryAr}): ${topic.titleAr} — لخّص النص، دافع عن رأيك وردّ على الحجج المضادة للممتحن.`,
    modelAnswers: topic.help.opinionPhrases.map((item) => ({
      de: item.de,
      ar: item.ar,
    })),
    redemittelGroups: [
      {
        id: 'b2-model-opinions',
        titleDe: 'Musterlösung & Meinungs-Redemittel (B2)',
        titleAr: 'حلول نموذجية وعبارات إبداء الرأي (B2)',
        tone: 'solution',
        items: topic.help.opinionPhrases.map((i) => ({ de: i.de, ar: i.ar })),
      },
      {
        id: 'b2-contra-examiner',
        titleDe: 'Typische Gegenargumente des Prüfers (Contra)',
        titleAr: 'الحجج المضادة المحتملة من الممتحن',
        tone: 'contra',
        items: topic.help.contraArguments.map((i) => ({ de: i.de, ar: i.ar })),
      },
      {
        id: 'b2-pro-arguments',
        titleDe: 'Starke Pro-Argumente (B2)',
        titleAr: 'حجج مؤيدة قوية (B2)',
        tone: 'pro',
        items: topic.help.proArguments.map((i) => ({ de: i.de, ar: i.ar })),
      },
    ],
  };
}

/**
 * Adapts an existing B2 telc MASTERCLASS Mündlich Teil 3 problem-solving task (01–54)
 * into a live negotiation scenario with authentic prompt, counter-constraints & Musterlösung DE/AR.
 */
export function adaptB2Teil3TaskToScenario(
  topic: TelcB2MuendlichT23Topic
): OralExamScenario {
  const firstSolution =
    topic.help.solutionIdeas[0]?.de ||
    'Ich hätte einen ersten Vorschlag für die Organisation, möchte aber zuerst Ihre Einschätzung hören.';

  return {
    id: `catalog-b2-t3-${topic.id}`,
    level: 'B2',
    part: 3,
    code: `B2-${topic.numberLabel}`,
    topicNumber: topic.number,
    catalogSourceLabel: `B2 telc MASTERCLASS · Mündlich Teil 3 (01–${TELC_B2_MUENDLICH_T23_ALL_TOPICS.length})`,
    categoryLabelDe: topic.categoryDe,
    titleDe: `${topic.numberLabel}. ${topic.teil3.titleDe}`,
    titleAr: topic.teil3.titleAr,
    subtitleDe: `Aufgabe ${topic.numberLabel} · ${topic.categoryDe} · B2 telc MASTERCLASS`,
    impulseTextDe: topic.teil3.promptDe,
    examinerCounterArgumentsDe: [
      'Achten Sie darauf, dass Zeitplan und Budget realistisch bleiben – ein zu aufwendiger Plan lässt sich kurzfristig schwer umsetzen.',
      'Was machen wir, falls einige Beteiligte am vorgeschlagenen Termin verhindert sind oder das Wetter nicht mitspielt?',
      ...topic.help.solutionIdeas.slice(1).map((s) => `Alternative Idee zum Abwägen: ${s.de}`),
    ],
    guidingPointsDe: [
      'Ausgangssituation & Ziel kurz klären',
      'Konkrete Lösungsvorschläge und Alternativen einbringen',
      'Auf Einwände (Budget, Zeit, Organisation) flexibel reagieren',
      'Verbindliche Aufgabenverteilung & klares Endergebnis festhalten',
    ],
    examinerOpeningDe: `Kommen wir zu Teil 3 der telc-B2-Prüfung (Aufgabe ${topic.numberLabel}): „${topic.teil3.titleDe}“. Ausgangssituation: ${topic.teil3.promptDe} Ein erster Gedanke von mir: ${firstSolution} Wie beurteilen Sie diesen Ansatz, und welche konkreten Vorschläge haben Sie?`,
    examinerDirectiveDe: [
      `Spiele in Teil 3 (telc B2 Problemlösung) den gleichberechtigten Gesprächspartner in der höflichen Sie-Form für die MASTERCLASS-Aufgabe ${topic.numberLabel}: „${topic.teil3.titleDe}“.`,
      `Originale Aufgabenstellung: ${topic.teil3.promptDe}`,
      'Diskutiere aktiv mit, stelle realistische Rahmenbedingungen oder Einwände (Zeit, Budget, Machbarkeit, Plan B) in den Raum, greife Ideen des Prüflings konstruktiv auf und einige dich am Ende auf eine klare Aufgabenverteilung. Maximal 2–4 Sätze pro Runde.',
    ].join(' '),
    hintAr: `مهمة ${topic.numberLabel} (${topic.categoryAr}): ${topic.teil3.titleAr} — ناقش البدائل وتفق مع الممتحن على حل عملي وتوزيع للمهام.`,
    modelAnswers: topic.help.solutionIdeas.map((item) => ({
      de: item.de,
      ar: item.ar,
    })),
    redemittelGroups: [
      {
        id: 'b2-t3-solution-ideas',
        titleDe: 'Musterlösung & konkrete Vorschläge (B2 Teil 3)',
        titleAr: 'الحل النموذجي واقتراحات عملية (B2 الجزء 3)',
        tone: 'solution',
        items: topic.help.solutionIdeas.map((i) => ({ de: i.de, ar: i.ar })),
      },
      {
        id: 'b2-t3-negotiation-phrases',
        titleDe: 'Redemittel für Abwägen, Einwände & Einigung',
        titleAr: 'عبارات الموازنة والاعتراض والاتفاق النهائي',
        tone: 'agreement',
        items: [
          {
            de: 'Ihr Vorschlag hat durchaus Vorteile, allerdings sollten wir auch das Budget und den Zeitrahmen berücksichtigen.',
            ar: 'لاقتراحك مزايا واضحة، غير أنه ينبغي أن نراعي أيضاً الميزانية والإطار الزمني.',
          },
          {
            de: 'Als realistischen Kompromiss schlage ich vor, dass wir beide Ideen kombinieren und klar aufteilen.',
            ar: 'كحل وسط واقعي أقترح أن نجمع بين الفكرتين ونوزع المهام بوضوح.',
          },
          {
            de: 'Dann halten wir unsere Lösung fest: Ich übernehme den ersten Teil und Sie koordinieren die Details.',
            ar: 'إذن نثبّت الحل المتفق عليه: سأتولى أنا الجزء الأول وتنسّق أنت التفاصيل.',
          },
        ],
      },
    ],
  };
}

const B1_TEIL2_CATALOG_SCENARIOS: OralExamScenario[] =
  B1_SPRECHEN_TEIL2_TOPICS.map(adaptB1Teil2TopicToScenario);

const B1_TEIL3_CATALOG_SCENARIOS: OralExamScenario[] =
  B1_SPRECHEN_TEIL3_TASKS.map(adaptB1Teil3TaskToScenario);

const B2_TEIL2_CATALOG_SCENARIOS: OralExamScenario[] =
  TELC_B2_MUENDLICH_T23_ALL_TOPICS.map(adaptB2Teil2TopicToScenario);

const B2_TEIL3_CATALOG_SCENARIOS: OralExamScenario[] =
  TELC_B2_MUENDLICH_T23_ALL_TOPICS.map(adaptB2Teil3TaskToScenario);

export const ORAL_EXAMINER_CATALOG_COUNTS = {
  b1Teil2: B1_TEIL2_CATALOG_SCENARIOS.length, // 62
  b1Teil3: B1_TEIL3_CATALOG_SCENARIOS.length, // 55
  b2Teil2: B2_TEIL2_CATALOG_SCENARIOS.length, // 54
  b2Teil3: B2_TEIL3_CATALOG_SCENARIOS.length, // 54
} as const;

/**
 * Returns the full authentic scenario pool for any telc level & part:
 * - B1 Teil 1: official Kontaktaufnahme scenarios
 * - B1 Teil 2: all 62 B1 telc Spezial topics
 * - B1 Teil 3: all 55 B1 telc Spezial planning tasks
 * - B2 Teil 1: official Präsentation scenarios
 * - B2 Teil 2: all 54 B2 telc MASTERCLASS discussion topics (01–54)
 * - B2 Teil 3: all 54 B2 telc MASTERCLASS problem-solving tasks (01–54)
 */
export function getCatalogScenariosForLevelAndPart(
  level: OralExamLevel,
  part: OralExamPartId
): OralExamScenario[] {
  if (level === 'B1' && part === 2) return B1_TEIL2_CATALOG_SCENARIOS;
  if (level === 'B1' && part === 3) return B1_TEIL3_CATALOG_SCENARIOS;
  if (level === 'B2' && part === 2) return B2_TEIL2_CATALOG_SCENARIOS;
  if (level === 'B2' && part === 3) return B2_TEIL3_CATALOG_SCENARIOS;
  return getBaseScenariosForLevelAndPart(level, part);
}

export function getDefaultCatalogScenario(
  level: OralExamLevel,
  part: OralExamPartId
): OralExamScenario {
  const pool = getCatalogScenariosForLevelAndPart(level, part);
  return pool[0];
}

/**
 * Pure search filter across topic number (e.g. "01", "42"), catalog code ("B1-S2-05"),
 * German title, Arabic title/hint, category label, and prompt keywords.
 */
export function filterOralExamScenarios(
  scenarios: readonly OralExamScenario[],
  rawQuery: string
): OralExamScenario[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [...scenarios];

  const tokens = q.split(/\s+/).filter(Boolean);
  return scenarios.filter((item) => {
    const haystack = [
      item.titleDe,
      item.titleAr ?? '',
      item.code ?? '',
      item.topicNumber !== undefined ? String(item.topicNumber) : '',
      item.topicNumber !== undefined ? pad2(item.topicNumber) : '',
      item.categoryLabelDe ?? '',
      item.subtitleDe,
      item.hintAr,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((tok) => haystack.includes(tok));
  });
}

/**
 * Picks a random scenario from the provided pool (preferring a different item than currentId).
 */
export function pickRandomOralScenario(
  scenarios: readonly OralExamScenario[],
  currentId?: string,
  rng: () => number = Math.random
): OralExamScenario | null {
  if (scenarios.length === 0) return null;
  if (scenarios.length === 1) return scenarios[0];
  const alternatives = scenarios.filter((s) => s.id !== currentId);
  const pool = alternatives.length > 0 ? alternatives : scenarios;
  const idx = Math.min(pool.length - 1, Math.floor(rng() * pool.length));
  return pool[idx];
}

/**
 * Given a B2 MASTERCLASS Teil 2 scenario ID, finds the paired Teil 3 task with the same number (01–54).
 */
export function findPairedB2Teil3ScenarioId(
  b2Teil2ScenarioId: string
): string | null {
  const match = B2_TEIL2_CATALOG_SCENARIOS.find((s) => s.id === b2Teil2ScenarioId);
  if (!match || match.topicNumber === undefined) return null;
  const paired = B2_TEIL3_CATALOG_SCENARIOS.find(
    (s) => s.topicNumber === match.topicNumber
  );
  return paired?.id ?? null;
}
