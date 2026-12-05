import rawAlleTeileJson from '../data/gogermany_telc_b2_alle_teile_komplett.json';
import rawHoerverstehenJson from '../data/gogermany_telc_b2_hoerverstehen_paket.json';
import type {
  TelcB2AlleTeileDataset,
  TelcB2AlleTeileEvalItem,
  TelcB2AlleTeileEvalResult,
  TelcB2AlleTeileProgressMap,
  TelcB2GridSectionKey,
  TelcB2GridTopicSummary,
  TelcB2HoerenSectionKey,
  TelcB2HoerenTopic,
  TelcB2HoerverstehenDataset,
  TelcB2LesenTeil2Topic,
  TelcB2LesenTeil3InfoKey,
  TelcB2LesenTeil3Key,
  TelcB2LesenTeil3Topic,
  TelcB2McOptionKey,
  TelcB2Sb1Topic,
  TelcB2Sb2Topic,
  TelcB2Sb2WordKey,
  TelcB2SchreibenCategory,
  TelcB2SchreibenCriterion,
  TelcB2SchreibenTask,
  TelcB2SectionProgressStats,
} from '../types/telcB2AlleTeile';

const dataset = rawAlleTeileJson as unknown as TelcB2AlleTeileDataset;
const hoerenDataset = rawHoerverstehenJson as unknown as TelcB2HoerverstehenDataset;

export const TELC_B2_ALLE_TEILE_META = dataset.meta;
export const TELC_B2_HOERVERSTEHEN_META = hoerenDataset.meta;
export const TELC_B2_LESEN_TEIL2_TOPICS: TelcB2LesenTeil2Topic[] = dataset.lesenTeil2;
export const TELC_B2_LESEN_TEIL3_TOPICS: TelcB2LesenTeil3Topic[] = dataset.lesenTeil3;
export const TELC_B2_SB_TEIL1_TOPICS: TelcB2Sb1Topic[] = dataset.sprachbausteineTeil1;
export const TELC_B2_SB_TEIL2_TOPICS: TelcB2Sb2Topic[] = dataset.sprachbausteineTeil2;
export const TELC_B2_HV_TEIL1_TOPICS: TelcB2HoerenTopic[] = hoerenDataset.hoerverstehenTeil1;
export const TELC_B2_HV_TEIL2_TOPICS: TelcB2HoerenTopic[] = hoerenDataset.hoerverstehenTeil2;
export const TELC_B2_HV_TEIL3_TOPICS: TelcB2HoerenTopic[] = hoerenDataset.hoerverstehenTeil3;
export const TELC_B2_SCHREIBEN_TASKS: TelcB2SchreibenTask[] = dataset.schreiben;

export const TELC_B2_MC_KEYS: TelcB2McOptionKey[] = ['a', 'b', 'c'];
export const TELC_B2_LV3_INFO_KEYS: TelcB2LesenTeil3InfoKey[] = ['a', 'b', 'c', 'd', 'e', 'f'];
export const TELC_B2_LV3_ANSWER_KEYS: TelcB2LesenTeil3Key[] = ['a', 'b', 'c', 'd', 'e', 'f', 'x'];
export const TELC_B2_SB2_WORD_KEYS: TelcB2Sb2WordKey[] = [
  'a',
  'b',
  'c',
  'd',
  'e',
  'f',
  'g',
  'h',
  'i',
  'j',
  'k',
  'l',
];

export interface TelcB2SectionConfig {
  key: TelcB2GridSectionKey;
  titleDe: string;
  shortTitleDe: string;
  subtitleDe: string;
  pointsBadgeDe: string;
  instructionDe: string;
  pointsPerExercise: number;
  timerSeconds: number;
  freePreviewSummaryDe: string;
}

export const TELC_B2_GRID_SECTION_CONFIG: Record<TelcB2GridSectionKey, TelcB2SectionConfig> = {
  lesenTeil2: {
    key: 'lesenTeil2',
    titleDe: 'Lesen — Teil 2',
    shortTitleDe: 'Lesen Teil 2',
    subtitleDe: 'Detailverstehen · 2 Sachtexte & 5 Multiple-Choice-Aufgaben (6–10)',
    pointsBadgeDe: 'Max. 5 Punkte pro Übung',
    instructionDe:
      'Lesen Sie zuerst die beiden Artikel und lösen Sie danach die 5 Aufgaben (6–10), indem Sie jeweils die richtige Antwort (a, b oder c) auswählen.',
    pointsPerExercise: 5,
    timerSeconds: 20 * 60,
    freePreviewSummaryDe: 'Puppenmacher und Österreich',
  },
  lesenTeil3: {
    key: 'lesenTeil3',
    titleDe: 'Lesen — Teil 3',
    shortTitleDe: 'Lesen Teil 3',
    subtitleDe: 'Selektives Verstehen · 5 Situationen (11–15) & 6 Anzeigen (a–f) oder x',
    pointsBadgeDe: 'Max. 5 Punkte pro Übung',
    instructionDe:
      'Lesen Sie die 5 Situationen (11–15) und die 6 Anzeigen (a–f). Ordnen Sie jeder Situation die passende Anzeige zu. Passt keine Anzeige, wählen Sie X.',
    pointsPerExercise: 5,
    timerSeconds: 15 * 60,
    freePreviewSummaryDe: 'Fernsehprogramm und Reisen und Urlaub',
  },
  sprachbausteineTeil1: {
    key: 'sprachbausteineTeil1',
    titleDe: 'Sprachbausteine — Teil 1',
    shortTitleDe: 'Sprachbausteine Teil 1',
    subtitleDe: 'Grammatik im Brief-/E-Mail-Kontext · Lücken (a, b oder c) auswählen',
    pointsBadgeDe: 'Max. 10 Punkte pro Übung',
    instructionDe:
      'Lesen Sie den folgenden Brief bzw. die E-Mail und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke passt.',
    pointsPerExercise: 10,
    timerSeconds: 12 * 60,
    freePreviewSummaryDe: 'Herr Martini und Liebe Sabine',
  },
  sprachbausteineTeil2: {
    key: 'sprachbausteineTeil2',
    titleDe: 'Sprachbausteine — Teil 2',
    shortTitleDe: 'Sprachbausteine Teil 2',
    subtitleDe: 'Wortschatz-Lückentext · 12 Wörter aus der Wortliste (a–l) zuordnen',
    pointsBadgeDe: 'Max. 10 Punkte pro Übung',
    instructionDe:
      'Lesen Sie den Sachtext und wählen Sie aus der Wortliste (a–l) das jeweils passende Wort für jede Lücke. Jedes Wort darf nur einmal verwendet werden.',
    pointsPerExercise: 10,
    timerSeconds: 12 * 60,
    freePreviewSummaryDe: 'Theater für Kinder und Der moderne Schlaf',
  },
  hoerverstehenTeil1: {
    key: 'hoerverstehenTeil1',
    titleDe: 'Hören — Teil 1',
    shortTitleDe: 'Hören Teil 1',
    subtitleDe: 'Globalverstehen · Nachrichtensendung (Aussagen 41–45)',
    pointsBadgeDe: 'Max. 25 Punkte · Richtig [+] / Falsch [-]',
    instructionDe:
      'Sie hören eine Nachrichtensendung. Entscheiden Sie beim Hören, ob die Aussagen 41–45 richtig (+) oder falsch (-) sind.',
    pointsPerExercise: 25,
    timerSeconds: 8 * 60,
    freePreviewSummaryDe: 'Bahn & Nachtzüge und Verkehr & Ferienbeginn',
  },
  hoerverstehenTeil2: {
    key: 'hoerverstehenTeil2',
    titleDe: 'Hören — Teil 2',
    shortTitleDe: 'Hören Teil 2',
    subtitleDe: 'Detailverstehen · Rundfunk-Interview (Aussagen 46–55)',
    pointsBadgeDe: 'Max. 25 Punkte · Richtig [+] / Falsch [-]',
    instructionDe:
      'Sie hören ein Rundfunk-Interview. Entscheiden Sie beim Hören, ob die Aussagen 46–55 richtig (+) oder falsch (-) sind.',
    pointsPerExercise: 25,
    timerSeconds: 10 * 60,
    freePreviewSummaryDe: 'Ausbildung in Deutschland und Homeoffice & Arbeitswelt',
  },
  hoerverstehenTeil3: {
    key: 'hoerverstehenTeil3',
    titleDe: 'Hören — Teil 3',
    shortTitleDe: 'Hören Teil 3',
    subtitleDe: 'Selektives Verstehen · Durchsagen & Ansagen (Aussagen 56–60)',
    pointsBadgeDe: 'Max. 25 Punkte · Richtig [+] / Falsch [-]',
    instructionDe:
      'Sie hören fünf kurze Texte (Durchsagen/Ansagen). Entscheiden Sie, ob die Aussagen 56–60 richtig (+) oder falsch (-) sind.',
    pointsPerExercise: 25,
    timerSeconds: 8 * 60,
    freePreviewSummaryDe: 'Kundenservice & Hotlines und Bahnhofsdurchsagen & Verspätungen',
  },
};

export function isHoerenSection(
  section: string
): section is TelcB2HoerenSectionKey {
  return (
    section === 'hoerverstehenTeil1' ||
    section === 'hoerverstehenTeil2' ||
    section === 'hoerverstehenTeil3'
  );
}

export function getHoerenTopicsBySection(
  section: TelcB2HoerenSectionKey
): TelcB2HoerenTopic[] {
  if (section === 'hoerverstehenTeil1') return TELC_B2_HV_TEIL1_TOPICS;
  if (section === 'hoerverstehenTeil2') return TELC_B2_HV_TEIL2_TOPICS;
  return TELC_B2_HV_TEIL3_TOPICS;
}

export const TELC_B2_SCHREIBEN_TIMER_SECONDS = 30 * 60;
export const TELC_B2_SCHREIBEN_MAX_POINTS = 10;

const STORAGE_PREFIX = 'gogermany_telc_b2_alle_teile_progress_v1';

export type TelcB2TopicFilter = 'all' | 'free' | 'open' | 'passed';

// First task of Beschwerde and first task of Informationsanfrage = 2 free Schreiben tasks for guests
export const FREE_SCHREIBEN_TASK_IDS = new Set<string>([
  'schreiben-beschwerde-01',
  'schreiben-info-01',
]);

export function getGridTopicsBySection(
  section: TelcB2GridSectionKey
): TelcB2GridTopicSummary[] {
  if (section === 'lesenTeil2') return TELC_B2_LESEN_TEIL2_TOPICS;
  if (section === 'lesenTeil3') return TELC_B2_LESEN_TEIL3_TOPICS;
  if (section === 'sprachbausteineTeil1') return TELC_B2_SB_TEIL1_TOPICS;
  if (section === 'sprachbausteineTeil2') return TELC_B2_SB_TEIL2_TOPICS;
  if (section === 'hoerverstehenTeil1') return TELC_B2_HV_TEIL1_TOPICS;
  if (section === 'hoerverstehenTeil2') return TELC_B2_HV_TEIL2_TOPICS;
  return TELC_B2_HV_TEIL3_TOPICS;
}

export function isTelcB2GridTopicUnlocked(
  topic: Pick<TelcB2GridTopicSummary, 'number' | 'freePreview'>,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (hasFullAccess || isAdmin) return true;
  return Boolean(topic.freePreview) || topic.number <= 2;
}

export function isTelcB2SchreibenTaskUnlocked(
  task: TelcB2SchreibenTask,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (hasFullAccess || isAdmin) return true;
  return FREE_SCHREIBEN_TASK_IDS.has(task.id);
}

export function getSchreibenTasksByCategory(
  category: TelcB2SchreibenCategory
): TelcB2SchreibenTask[] {
  return TELC_B2_SCHREIBEN_TASKS.filter((t) => t.category === category);
}

export function evaluateTelcB2LesenTeil2Submission(
  topic: TelcB2LesenTeil2Topic,
  answers: Record<number, TelcB2McOptionKey | undefined>
): TelcB2AlleTeileEvalResult {
  const items: TelcB2AlleTeileEvalItem[] = topic.questions.map((q) => {
    const chosen = answers[q.id];
    return {
      itemKey: String(q.id),
      chosen,
      expected: q.solution,
      isCorrect: chosen === q.solution,
    };
  });
  const totalItems = items.length;
  const correctCount = items.filter((i) => i.isCorrect).length;
  const maxScore = TELC_B2_GRID_SECTION_CONFIG.lesenTeil2.pointsPerExercise;
  const score = totalItems > 0 ? Math.round((correctCount / totalItems) * maxScore) : 0;
  const officialPoints =
    totalItems > 0 ? Math.round((correctCount / totalItems) * topic.maxPoints) : 0;
  const percent = totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;

  return {
    section: 'lesenTeil2',
    score,
    maxScore,
    correctCount,
    totalItems,
    officialPoints,
    officialMaxPoints: topic.maxPoints,
    percent,
    passed: percent >= 60,
    items,
  };
}

export function evaluateTelcB2LesenTeil3Submission(
  topic: TelcB2LesenTeil3Topic,
  answers: Record<number, TelcB2LesenTeil3Key | undefined>
): TelcB2AlleTeileEvalResult {
  const items: TelcB2AlleTeileEvalItem[] = topic.situations.map((s) => {
    const chosen = answers[s.id];
    return {
      itemKey: String(s.id),
      chosen,
      expected: s.solution,
      isCorrect: chosen === s.solution,
    };
  });
  const totalItems = items.length;
  const correctCount = items.filter((i) => i.isCorrect).length;
  const maxScore = TELC_B2_GRID_SECTION_CONFIG.lesenTeil3.pointsPerExercise;
  const score = totalItems > 0 ? Math.round((correctCount / totalItems) * maxScore) : 0;
  const officialPoints =
    totalItems > 0 ? Math.round((correctCount / totalItems) * topic.maxPoints) : 0;
  const percent = totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;

  return {
    section: 'lesenTeil3',
    score,
    maxScore,
    correctCount,
    totalItems,
    officialPoints,
    officialMaxPoints: topic.maxPoints,
    percent,
    passed: percent >= 60,
    items,
  };
}

export function getSortedSb1Keys(topic: TelcB2Sb1Topic): string[] {
  return Object.keys(topic.items).sort((a, b) => Number(a) - Number(b));
}

export function evaluateTelcB2Sb1Submission(
  topic: TelcB2Sb1Topic,
  answers: Record<string, TelcB2McOptionKey | undefined>
): TelcB2AlleTeileEvalResult {
  const keys = getSortedSb1Keys(topic);
  const items: TelcB2AlleTeileEvalItem[] = keys.map((k) => {
    const chosen = answers[k];
    const expected = topic.items[k].solution;
    return {
      itemKey: k,
      chosen,
      expected,
      isCorrect: chosen === expected,
    };
  });
  const totalItems = items.length;
  const correctCount = items.filter((i) => i.isCorrect).length;
  const maxScore = TELC_B2_GRID_SECTION_CONFIG.sprachbausteineTeil1.pointsPerExercise;
  const score = totalItems > 0 ? Math.round((correctCount / totalItems) * maxScore) : 0;
  const officialPoints =
    totalItems > 0 ? Math.round((correctCount / totalItems) * topic.maxPoints) : 0;
  const percent = totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;

  return {
    section: 'sprachbausteineTeil1',
    score,
    maxScore,
    correctCount,
    totalItems,
    officialPoints,
    officialMaxPoints: topic.maxPoints,
    percent,
    passed: percent >= 60,
    items,
  };
}

export function getSortedSb2Keys(topic: TelcB2Sb2Topic): string[] {
  return Object.keys(topic.solutions).sort((a, b) => Number(a) - Number(b));
}

export function evaluateTelcB2Sb2Submission(
  topic: TelcB2Sb2Topic,
  answers: Record<string, TelcB2Sb2WordKey | undefined>
): TelcB2AlleTeileEvalResult {
  const keys = getSortedSb2Keys(topic);
  const items: TelcB2AlleTeileEvalItem[] = keys.map((k) => {
    const chosen = answers[k];
    const expected = topic.solutions[k];
    return {
      itemKey: k,
      chosen,
      expected,
      isCorrect: chosen === expected,
    };
  });
  const totalItems = items.length;
  const correctCount = items.filter((i) => i.isCorrect).length;
  const maxScore = TELC_B2_GRID_SECTION_CONFIG.sprachbausteineTeil2.pointsPerExercise;
  const score = totalItems > 0 ? Math.round((correctCount / totalItems) * maxScore) : 0;
  const officialPoints =
    totalItems > 0 ? Math.round((correctCount / totalItems) * topic.maxPoints) : 0;
  const percent = totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;

  return {
    section: 'sprachbausteineTeil2',
    score,
    maxScore,
    correctCount,
    totalItems,
    officialPoints,
    officialMaxPoints: topic.maxPoints,
    percent,
    passed: percent >= 60,
    items,
  };
}

export function evaluateTelcB2HoerenSubmission(
  section: TelcB2HoerenSectionKey,
  topic: TelcB2HoerenTopic,
  answers: Record<number, boolean | undefined>
): TelcB2AlleTeileEvalResult {
  const items: TelcB2AlleTeileEvalItem[] = topic.items.map((item) => {
    const chosenBool = answers[item.id];
    return {
      itemKey: String(item.id),
      chosen: chosenBool === undefined ? undefined : chosenBool ? '+' : '-',
      expected: item.solution ? '+' : '-',
      isCorrect: chosenBool === item.solution,
    };
  });

  const totalItems = items.length;
  const correctCount = items.filter((i) => i.isCorrect).length;
  const maxScore = topic.maxPoints || 25;
  const score = totalItems > 0 ? Math.round((correctCount / totalItems) * maxScore) : 0;
  const percent = totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;

  return {
    section,
    score,
    maxScore,
    correctCount,
    totalItems,
    officialPoints: score,
    officialMaxPoints: maxScore,
    percent,
    passed: percent >= 60,
    items,
  };
}

export interface TelcB2SchreibenBriefing {
  situationDe: string;
  situationAr: string;
  leitpunkte: string[];
  redemittel: string[];
  sampleOpening: string;
}

export function getTelcB2SchreibenBriefing(
  task: TelcB2SchreibenTask
): TelcB2SchreibenBriefing {
  if (task.category === 'Beschwerde') {
    return {
      situationDe: `Sie haben ein Angebot gebucht („${task.title}“), waren jedoch mit mehreren versprochenen Leistungen sehr unzufrieden. Schreiben Sie eine formelle Beschwerde (mind. ${task.minWords} Wörter).`,
      situationAr:
        'تكتب رسالة شكوى رسمية باللغة الألمانية (150 كلمة على الأقل) توضح فيها سبب الشكوى، المشاكل المحددة، وتطالب بحل أو تعويض مناسب.',
      leitpunkte: [
        'Nennen Sie klar den Anlass Ihres Schreibens und worüber Sie sich beschweren.',
        'Beschreiben Sie mindestens zwei konkrete Mängel im Vergleich zur Anzeige oder Vereinbarung.',
        'Schildern Sie, welche Auswirkungen die Probleme für Sie hatten.',
        'Formulieren Sie eine konkrete Forderung (z. B. Teilrückerstattung oder Nachbesserung) mit Frist.',
      ],
      redemittel: [
        'Sehr geehrte Damen und Herren, hiermit möchte ich mich ausdrücklich über ... beschweren.',
        'In Ihrer Anzeige wurde versprochen, dass ..., jedoch entsprach die Realität nicht diesen Angaben.',
        'Besonders enttäuschend war für mich, dass ... Darüber hinaus ...',
        'Aus diesem Grund erwarte ich eine angemessene Rückerstattung bis zum ...',
        'Sollte ich bis dahin keine Rückmeldung erhalten, behalte ich mir weitere Schritte vor.',
      ],
      sampleOpening: `Betreff: Beschwerde – ${task.title}\n\nSehr geehrte Damen und Herren,\n\nhiermit möchte ich mich über die oben genannte Leistung beschweren, da meine Erwartungen leider in mehreren Punkten nicht erfüllt wurden.\n`,
    };
  }

  return {
    situationDe: `Sie interessieren sich für das Thema „${task.title}“ und benötigen vor einer Anmeldung oder Buchung genauere Auskünfte. Schreiben Sie eine höfliche, formelle Informationsanfrage (mind. ${task.minWords} Wörter).`,
    situationAr:
      'تكتب رسالة رسمية لطلب معلومات (150 كلمة على الأقل) تعرّف فيها بنفسك وباهتمامك وتطرح أسئلة واضحة حول المواعيد، التكاليف، الشروط أو السكن.',
    leitpunkte: [
      'Stellen Sie sich kurz vor und nennen Sie den Grund Ihres Interesses.',
      'Stellen Sie mindestens drei konkrete Fragen (z. B. Termine, Kosten, Unterkunft, Voraussetzungen).',
      'Erklären Sie Ihre persönliche Situation oder Ihren Zeitplan.',
      'Bitten Sie höflich um eine baldige schriftliche Antwort oder Informationsmaterial.',
    ],
    redemittel: [
      'Sehr geehrte Damen und Herren, mit großem Interesse habe ich Ihr Angebot zu ... gelesen.',
      'Bevor ich mich verbindlich anmelde, hätte ich noch einige wichtige Fragen.',
      'Könnten Sie mir bitte mitteilen, welche Kosten genau anfallen und welche Leistungen enthalten sind?',
      'Außerdem würde ich gerne wissen, welche Voraussetzungen bzw. Nachweise erforderlich sind.',
      'Für eine schnelle Rückmeldung sowie weiteres Informationsmaterial wäre ich Ihnen sehr dankbar.',
    ],
    sampleOpening: `Betreff: Anfrage – ${task.title}\n\nSehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich mich über Ihr Angebot informiert und möchte gerne einige genauere Auskünfte einholen.\n`,
  };
}

export function countGermanWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function evaluateTelcB2SchreibenSubmission(
  task: TelcB2SchreibenTask,
  draftText: string
): TelcB2AlleTeileEvalResult {
  const wordCount = countGermanWords(draftText);
  const lower = draftText.toLowerCase();

  // 1. Word count (0-3 points)
  const wordPoints =
    wordCount >= task.minWords ? 3 : wordCount >= 110 ? 2 : wordCount >= 70 ? 1 : 0;

  // 2. Formal greeting & closing (0-2 points)
  const hasGreeting =
    /sehr geehrte|guten tag|liebe[rs]?\s|hallo\s/i.test(draftText);
  const hasClosing =
    /mit freundlichen grüßen|freundliche grüße|hochachtungsvoll|viele grüße/i.test(
      draftText
    );
  const structurePoints = (hasGreeting ? 1 : 0) + (hasClosing ? 1 : 0);

  // 3. Category-specific B2 content signals (0-3 points)
  const complaintPatterns = [
    /beschwer|enttäuscht|unzufrieden|mangel|mängel|problem|leider|defekt|funktioniert nicht/i,
    /anzeige|versprochen|vereinbart|erwartet|realität|stattdessen|obwohl|jedoch/i,
    /erstattung|rückerstattung|geld zurück|entschädigung|forderung|erwarte|frist|reparatur|lösung/i,
  ];
  const inquiryPatterns = [
    /interesse|interessier|anfrage|informier|angebot|ausbildung|kurs|reise/i,
    /kosten|preis|termin|datum|dauer|unterkunft|voraussetzung|unterlagen|anerkennung|programm|\?/i,
    /rückmeldung|antwort|informationen|informationsmaterial|dankbar|freue mich|mitteilen/i,
  ];
  const patterns =
    task.category === 'Beschwerde' ? complaintPatterns : inquiryPatterns;
  const contentPoints = patterns.reduce((acc, rx) => acc + (rx.test(lower) ? 1 : 0), 0);

  // 4. B2 connectors & polite/formal register (0-2 points)
  const b2Connectors = [
    'deshalb',
    'jedoch',
    'außerdem',
    'obwohl',
    'darüber hinaus',
    'daher',
    'trotzdem',
    'falls',
    'damit',
    'deswegen',
    'könnten',
    'würde',
    'möchte',
    'hätte',
    'wäre',
    'bitte',
  ];
  const connectorHits = b2Connectors.filter((w) => lower.includes(w)).length;
  const languagePoints = connectorHits >= 4 ? 2 : connectorHits >= 2 ? 1 : 0;

  const criteria: TelcB2SchreibenCriterion[] = [
    {
      id: 'word-count',
      labelDe: `Textlänge (mind. ${task.minWords} Wörter)`,
      points: wordPoints,
      maxPoints: 3,
      met: wordCount >= task.minWords,
      tipDe:
        wordCount >= task.minWords
          ? `Stark! Du hast ${wordCount} Wörter geschrieben.`
          : `Aktuell ${wordCount} Wörter — schreibe mindestens ${task.minWords} Wörter für volle Punkte.`,
    },
    {
      id: 'structure',
      labelDe: 'Formelle Anrede & Grußformel',
      points: structurePoints,
      maxPoints: 2,
      met: structurePoints === 2,
      tipDe:
        structurePoints === 2
          ? 'Formelle Anrede und passender Abschluss sind vorhanden.'
          : 'Nutze „Sehr geehrte Damen und Herren,“ am Anfang und „Mit freundlichen Grüßen“ am Ende.',
    },
    {
      id: 'content',
      labelDe:
        task.category === 'Beschwerde'
          ? 'Inhalt: Anlass, konkrete Mängel & klare Forderung'
          : 'Inhalt: Anlass, konkrete Fragen & Bitte um Rückmeldung',
      points: contentPoints,
      maxPoints: 3,
      met: contentPoints >= 2,
      tipDe:
        contentPoints === 3
          ? 'Alle wichtigen Inhaltspunkte deiner Textsorte sind abgedeckt.'
          : task.category === 'Beschwerde'
            ? 'Nenne den Beschwerdegrund, vergleiche mit der Anzeige und fordere eine konkrete Lösung/Erstattung.'
            : 'Nenne dein Interesse, stelle konkrete Fragen (z. B. Kosten, Termine) und bitte um baldige Antwort.',
    },
    {
      id: 'language',
      labelDe: 'B2-Verknüpfungen & höflicher Stil',
      points: languagePoints,
      maxPoints: 2,
      met: languagePoints === 2,
      tipDe:
        languagePoints === 2
          ? 'Gute B2-Konnektoren und angemessener formeller Stil.'
          : 'Verwende mehr B2-Verknüpfungen wie „jedoch“, „außerdem“, „deshalb“, „darüber hinaus“ oder Konjunktiv II („könnten“, „würde“).',
    },
  ];

  const score = wordPoints + structurePoints + contentPoints + languagePoints;
  const maxScore = TELC_B2_SCHREIBEN_MAX_POINTS;
  const officialMaxPoints = 45;
  const officialPoints = Math.round((score / maxScore) * officialMaxPoints);
  const percent = Math.round((score / maxScore) * 100);
  const passed = score >= 6 && wordCount >= 100;

  return {
    section: 'schreiben',
    score,
    maxScore,
    correctCount: criteria.filter((c) => c.met).length,
    totalItems: criteria.length,
    officialPoints,
    officialMaxPoints,
    percent,
    passed,
    wordCount,
    criteria,
  };
}

export function calculateTelcB2SectionStats(
  itemIds: string[],
  progressMap: TelcB2AlleTeileProgressMap
): TelcB2SectionProgressStats {
  const totalCount = itemIds.length;
  let passedCount = 0;
  let attemptedCount = 0;

  for (const id of itemIds) {
    const entry = progressMap[id];
    if (entry && entry.attempts > 0) {
      attemptedCount += 1;
      if (entry.passed) passedCount += 1;
    }
  }

  const percentComplete =
    totalCount > 0 ? Math.round((passedCount / totalCount) * 100) : 0;

  return {
    totalCount,
    passedCount,
    attemptedCount,
    percentComplete,
  };
}

export function filterTelcB2GridTopics<T extends TelcB2GridTopicSummary>(
  topics: T[],
  progressMap: TelcB2AlleTeileProgressMap,
  filter: TelcB2TopicFilter,
  searchQuery: string
): T[] {
  const q = searchQuery.trim().toLowerCase();
  return topics.filter((topic) => {
    const entry = progressMap[topic.id];
    const isPassed = Boolean(entry?.passed);

    if (filter === 'free' && !(topic.freePreview || topic.number <= 2)) return false;
    if (filter === 'passed' && !isPassed) return false;
    if (filter === 'open' && isPassed) return false;

    if (q) {
      const hay = `${topic.number} ${topic.topic} ${topic.badge ?? ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function pickMixedItem<T extends { id: string }>(
  items: T[],
  isUnlocked: (item: T) => boolean,
  progressMap: TelcB2AlleTeileProgressMap,
  excludeId?: string,
  rng: () => number = Math.random
): T | null {
  const unlocked = items.filter(isUnlocked);
  if (unlocked.length === 0) return null;

  const withoutExcluded =
    excludeId && unlocked.length > 1
      ? unlocked.filter((t) => t.id !== excludeId)
      : unlocked;

  const unpassed = withoutExcluded.filter((t) => !progressMap[t.id]?.passed);
  const pool = unpassed.length > 0 ? unpassed : withoutExcluded;
  const idx = Math.floor(rng() * pool.length) % pool.length;
  return pool[idx] ?? pool[0] ?? null;
}

export function mergeTelcB2AlleTeileProgress(
  current: TelcB2AlleTeileProgressMap,
  itemId: string,
  result: TelcB2AlleTeileEvalResult,
  nowIso: string = new Date().toISOString()
): TelcB2AlleTeileProgressMap {
  const prev = current[itemId];
  const bestScore = prev ? Math.max(prev.bestScore, result.score) : result.score;
  const passed = Boolean(prev?.passed) || result.passed;

  return {
    ...current,
    [itemId]: {
      bestScore,
      maxScore: result.maxScore,
      lastScore: result.score,
      passed,
      attempts: (prev?.attempts ?? 0) + 1,
      updatedAt: nowIso,
    },
  };
}

function getStorageKey(userId: string | null): string {
  return `${STORAGE_PREFIX}:${userId ?? 'guest'}`;
}

export function loadTelcB2AlleTeileProgress(
  userId: string | null
): TelcB2AlleTeileProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as TelcB2AlleTeileProgressMap;
  } catch {
    return {};
  }
}

export function saveTelcB2AlleTeileProgress(
  userId: string | null,
  progress: TelcB2AlleTeileProgressMap
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getStorageKey(userId), JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}
