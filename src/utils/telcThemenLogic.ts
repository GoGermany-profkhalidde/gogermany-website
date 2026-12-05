import rawData from '../data/telcThemenKatalog.json';

export type TelcThemenLevelKey = 'B1' | 'B2' | 'C1_Hochschule';
export type TelcThemenSkill = 'sprechen' | 'schreiben';
export type TelcThemenCategoryKey =
  | 'b1_sprechen_teil_2'
  | 'b1_schreiben_email'
  | 'b2_sprechen_teil_1'
  | 'b2_sprechen_teil_2'
  | 'b2_schreiben'
  | 'c1_sprechen_teil_1'
  | 'c1_schreiben_eroerterung';

export interface RawTelcThemenStructuredItem {
  id: string;
  titel: string;
  leitfragen?: string[];
  aspekte?: string[];
  schwerpunkte?: string[];
}

export interface TelcThemenRawDataset {
  telc_themen: {
    B1: {
      sprechen_teil_2_diskussion: Array<{
        id: string;
        titel: string;
        leitfragen: string[];
      }>;
      schreiben_email_themen: string[];
    };
    B2: {
      sprechen_teil_1_praesentation: string[];
      sprechen_teil_2_diskussion: Array<{
        id: string;
        titel: string;
        aspekte: string[];
      }>;
      schreiben_b2: string[];
    };
    C1_Hochschule: {
      sprechen_teil_1_praesentation: Array<{
        id: string;
        titel: string;
        schwerpunkte: string[];
      }>;
      schreiben_eroerterung: string[];
    };
  };
}

export interface TelcThemenItem {
  id: string;
  level: TelcThemenLevelKey;
  skill: TelcThemenSkill;
  category: TelcThemenCategoryKey;
  partLabelDe: string;
  partLabelAr: string;
  pointsLabelDe: string;
  title: string;
  pointsHeadingDe: string;
  points: string[];
  redemittel: string[];
  suggestedSeconds: number;
  minWords?: number;
  sampleOpening?: string;
}

export interface TelcThemenWritingCriterion {
  id: string;
  labelDe: string;
  met: boolean;
  points: number;
  maxPoints: number;
  tipDe: string;
}

export interface TelcThemenWritingEvalResult {
  score: number;
  maxScore: number;
  wordCount: number;
  minWords: number;
  passed: boolean;
  criteria: TelcThemenWritingCriterion[];
}

export interface TelcThemenProgressEntry {
  completed: boolean;
  bestScore?: number;
  maxScore?: number;
  notes?: string;
  updatedAt: string;
}

export type TelcThemenProgressMap = Record<string, TelcThemenProgressEntry>;

export const TELC_THEMEN_LEVEL_META: Record<
  TelcThemenLevelKey,
  {
    id: TelcThemenLevelKey;
    labelDe: string;
    shortLabel: string;
    subtitleDe: string;
    subtitleAr: string;
  }
> = {
  B1: {
    id: 'B1',
    labelDe: 'telc Deutsch B1',
    shortLabel: 'B1',
    subtitleDe: 'Sprechen Teil 2 (Diskussion) & Schreiben (E-Mail)',
    subtitleAr: 'المحادثة الجزء الثاني (مناقشة) والكتابة (رسالة بريد إلكتروني)',
  },
  B2: {
    id: 'B2',
    labelDe: 'telc Deutsch B2',
    shortLabel: 'B2',
    subtitleDe: 'Sprechen Teil 1 (Präsentation), Teil 2 (Diskussion) & Schreiben B2',
    subtitleAr: 'المحادثة الجزء الأول والثاني (تقديم ومناقشة) والكتابة B2',
  },
  C1_Hochschule: {
    id: 'C1_Hochschule',
    labelDe: 'telc Deutsch C1 Hochschule',
    shortLabel: 'C1 Hochschule',
    subtitleDe: 'Sprechen Teil 1 (Präsentation) & Schreiben (Erörterung)',
    subtitleAr: 'تقديم أكاديمي للجامعة وكتابة مقال نقاشي C1 Hochschule',
  },
};

const B1_SPRECHEN_REDEMITTEL = [
  'Meiner Meinung nach ist dieses Thema im Alltag sehr wichtig, weil ...',
  'Ich persönlich achte darauf, dass ...',
  'Auf der einen Seite finde ich es gut, aber auf der anderen Seite ...',
  'Wie siehst du das? Welche Erfahrungen hast du damit gemacht?',
];

const B1_SCHREIBEN_REDEMITTEL = [
  'Sehr geehrte Damen und Herren, / Liebe(r) ...,',
  'ich schreibe Ihnen, weil ...',
  'Außerdem möchte ich noch erwähnen, dass ...',
  'Ich freue mich auf eine schnelle Antwort. Mit freundlichen Grüßen',
];

const B2_PRAESENTATION_POINTS = [
  'Thema klar vorstellen und begründen, warum es Sie beeindruckt hat',
  'Wichtige Details, Handlung oder Hintergründe strukturiert schildern',
  'Persönliche Bedeutung und bleibende Eindrücke erläutern',
  'Kurzes Fazit ziehen und Rückfragen des Partners einladen',
];

const B2_PRAESENTATION_REDEMITTEL = [
  'Heute möchte ich Ihnen kurz etwas über ... erzählen.',
  'Besonders beeindruckt hat mich dabei, dass ...',
  'Aus diesem Grund hat diese Erfahrung mich nachhaltig geprägt.',
  'Zusammenfassend lässt sich sagen, dass ... Haben Sie noch Fragen dazu?',
];

const B2_DISKUSSION_REDEMITTEL = [
  'Ein wesentlicher Vorteil besteht darin, dass ...',
  'Dem muss man jedoch entgegenhalten, dass ...',
  'Ich kann dein Argument zwar nachvollziehen, trotzdem halte ich ... für entscheidender.',
  'Könnten wir uns darauf einigen, dass ein ausgewogener Kompromiss sinnvoll ist?',
];

const B2_SCHREIBEN_REDEMITTEL = [
  'hiermit wende ich mich an Sie bezüglich ...',
  'Bedauerlicherweise musste ich feststellen, dass ... / Besonders interessiere ich mich für ...',
  'Daher bitte ich Sie um eine zeitnahe Rückmeldung sowie konkrete Lösungsvorschläge.',
  'Für Ihre Mühe bedanke ich mich im Voraus. Mit freundlichen Grüßen',
];

const C1_PRAESENTATION_REDEMITTEL = [
  'In meinem Kurzvortrag beleuchte ich das Spannungsfeld zwischen ...',
  'Zunächst gehe ich auf die zentralen Chancen ein, bevor ich potenzielle Risiken abwäge.',
  'Kritisch anzumerken ist hierbei insbesondere, dass ...',
  'Abschließend lässt sich festhalten, dass eine differenzierte Regulierung unerlässlich ist.',
];

const C1_EROERTERUNG_REDEMITTEL = [
  'In der aktuellen gesellschaftlichen Debatte wird kontrovers diskutiert, ob ...',
  'Befürworter argumentieren häufig damit, dass ...',
  'Demgegenüber wenden Kritiker ein, dass langfristige Folgewirkungen nicht zu unterschätzen seien.',
  'Wägt man beide Positionen sorgfältig gegeneinander ab, so überwiegen letztlich ...',
];

export const TELC_THEMEN_RAW = rawData as TelcThemenRawDataset;

function buildCatalog(): TelcThemenItem[] {
  const src = TELC_THEMEN_RAW.telc_themen;
  const items: TelcThemenItem[] = [];

  // B1 — Sprechen Teil 2: Diskussion
  src.B1.sprechen_teil_2_diskussion.forEach((entry) => {
    items.push({
      id: entry.id,
      level: 'B1',
      skill: 'sprechen',
      category: 'b1_sprechen_teil_2',
      partLabelDe: 'Sprechen · Teil 2 (Diskussion)',
      partLabelAr: 'المحادثة · الجزء 2 (مناقشة)',
      pointsLabelDe: '3 Leitfragen · ca. 3 Min.',
      title: entry.titel,
      pointsHeadingDe: 'Leitfragen für das Gespräch',
      points: entry.leitfragen,
      redemittel: B1_SPRECHEN_REDEMITTEL,
      suggestedSeconds: 180,
    });
  });

  // B1 — Schreiben: E-Mail-Themen
  src.B1.schreiben_email_themen.forEach((title, idx) => {
    items.push({
      id: `b1_schreiben_${String(idx + 1).padStart(2, '0')}`,
      level: 'B1',
      skill: 'schreiben',
      category: 'b1_schreiben_email',
      partLabelDe: 'Schreiben · E-Mail (B1)',
      partLabelAr: 'الكتابة · رسالة بريد إلكتروني',
      pointsLabelDe: 'Mind. 80 Wörter · 30 Min.',
      title,
      pointsHeadingDe: 'Wichtige Punkte für deine B1-E-Mail',
      points: [
        'Passende Anrede und klarer Grund für deine Nachricht',
        'Konkrete Beschreibung der Situation oder deiner Rückmeldung',
        'Frage, Vorschlag oder Bitte klar formulieren',
        'Höflicher Abschluss und Grußformel',
      ],
      redemittel: B1_SCHREIBEN_REDEMITTEL,
      suggestedSeconds: 1800,
      minWords: 80,
      sampleOpening: 'Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen wegen ',
    });
  });

  // B2 — Sprechen Teil 1: Präsentation
  src.B2.sprechen_teil_1_praesentation.forEach((title, idx) => {
    items.push({
      id: `b2_praes_${String(idx + 1).padStart(2, '0')}`,
      level: 'B2',
      skill: 'sprechen',
      category: 'b2_sprechen_teil_1',
      partLabelDe: 'Sprechen · Teil 1 (Präsentation)',
      partLabelAr: 'المحادثة · الجزء 1 (عرض شفوي)',
      pointsLabelDe: 'Freie Präsentation · ca. 1,5 Min.',
      title,
      pointsHeadingDe: 'Aufbau deiner B2-Präsentation',
      points: B2_PRAESENTATION_POINTS,
      redemittel: B2_PRAESENTATION_REDEMITTEL,
      suggestedSeconds: 90,
    });
  });

  // B2 — Sprechen Teil 2: Diskussion
  src.B2.sprechen_teil_2_diskussion.forEach((entry) => {
    items.push({
      id: entry.id,
      level: 'B2',
      skill: 'sprechen',
      category: 'b2_sprechen_teil_2',
      partLabelDe: 'Sprechen · Teil 2 (Diskussion)',
      partLabelAr: 'المحادثة · الجزء 2 (مناقشة)',
      pointsLabelDe: '3 Diskussionsaspekte · ca. 3 Min.',
      title: entry.titel,
      pointsHeadingDe: 'Zentrale Aspekte für die Diskussion',
      points: entry.aspekte,
      redemittel: B2_DISKUSSION_REDEMITTEL,
      suggestedSeconds: 180,
    });
  });

  // B2 — Schreiben B2
  src.B2.schreiben_b2.forEach((title, idx) => {
    const isBeschwerde = title.toLowerCase().includes('beschwerde');
    items.push({
      id: `b2_schreiben_${String(idx + 1).padStart(2, '0')}`,
      level: 'B2',
      skill: 'schreiben',
      category: 'b2_schreiben',
      partLabelDe: 'Schreiben · Formeller Brief (B2)',
      partLabelAr: 'الكتابة · رسالة رسمية B2',
      pointsLabelDe: 'Mind. 150 Wörter · 30 Min.',
      title,
      pointsHeadingDe: 'Leitpunkte für deinen B2-Brief',
      points: isBeschwerde
        ? [
            'Anlass der Beschwerde sachlich mit konkreten Angaben schildern',
            'Abweichungen zwischen Angebot und Realität klar benennen',
            'Konkrete Forderung oder Entschädigung mit Frist formulieren',
            'Höflichen, aber bestimmten formellen Ton beibehalten',
          ]
        : [
            'Interesse am Angebot, Kurs oder Hotel kurz und klar begründen',
            'Mindestens zwei konkrete Detailfragen (Termine, Kosten, Leistungen) stellen',
            'Eigene Vorkenntnisse oder Rahmenbedingungen erläutern',
            'Um schriftliche Unterlagen und zeitnahe Antwort bitten',
          ],
      redemittel: B2_SCHREIBEN_REDEMITTEL,
      suggestedSeconds: 1800,
      minWords: 150,
      sampleOpening: isBeschwerde
        ? 'Betreff: Beschwerde bezüglich meines Kaufs / Service\n\nSehr geehrte Damen und Herren,\n\nhiermit möchte ich mich über '
        : 'Betreff: Bitte um Informationen\n\nSehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihr Angebot gelesen. ',
    });
  });

  // C1 Hochschule — Sprechen Teil 1: Präsentation
  src.C1_Hochschule.sprechen_teil_1_praesentation.forEach((entry) => {
    items.push({
      id: entry.id,
      level: 'C1_Hochschule',
      skill: 'sprechen',
      category: 'c1_sprechen_teil_1',
      partLabelDe: 'Sprechen · Teil 1 (Präsentation C1)',
      partLabelAr: 'المحادثة · عرض أكاديمي C1 Hochschule',
      pointsLabelDe: '3 Schwerpunkte · ca. 3 Min.',
      title: entry.titel,
      pointsHeadingDe: 'Wissenschaftliche Schwerpunkte',
      points: entry.schwerpunkte,
      redemittel: C1_PRAESENTATION_REDEMITTEL,
      suggestedSeconds: 180,
    });
  });

  // C1 Hochschule — Schreiben: Erörterung
  src.C1_Hochschule.schreiben_eroerterung.forEach((title, idx) => {
    items.push({
      id: `c1_schreiben_${String(idx + 1).padStart(2, '0')}`,
      level: 'C1_Hochschule',
      skill: 'schreiben',
      category: 'c1_schreiben_eroerterung',
      partLabelDe: 'Schreiben · Erörterung (C1 Hochschule)',
      partLabelAr: 'الكتابة · مقال نقاشي أكاديمي C1',
      pointsLabelDe: 'Mind. 350 Wörter · 70 Min.',
      title,
      pointsHeadingDe: 'Struktur der C1-Hochschul-Erörterung',
      points: [
        'Einleitung: Aktuellen gesellschaftlichen Bezug und Leitfrage präzise vorstellen',
        'Pro-Argumente: Überzeugende Thesen mit akademischen Beispielen belegen',
        'Contra-Argumente: Gegenpositionen sachlich abwägen und differenzieren',
        'Fazit: Eigene begründete Stellungnahme und Ausblick formulieren',
      ],
      redemittel: C1_EROERTERUNG_REDEMITTEL,
      suggestedSeconds: 4200,
      minWords: 350,
      sampleOpening:
        'In der aktuellen bildungs- und gesellschaftspolitischen Debatte wird intensiv diskutiert, ',
    });
  });

  return items;
}

export const TELC_THEMEN_CATALOG: TelcThemenItem[] = buildCatalog();

export function getTelcThemenByLevel(
  level: TelcThemenLevelKey,
  skill: 'all' | TelcThemenSkill = 'all'
): TelcThemenItem[] {
  return TELC_THEMEN_CATALOG.filter(
    (item) => item.level === level && (skill === 'all' || item.skill === skill)
  );
}

export function countGermanWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function evaluateTelcThemenWritingDraft(
  item: TelcThemenItem,
  draft: string
): TelcThemenWritingEvalResult {
  const minWords = item.minWords ?? 150;
  const wordCount = countGermanWords(draft);
  const lower = draft.toLowerCase();
  const paragraphs = draft
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean).length;

  const isAcademicC1 = item.level === 'C1_Hochschule';

  // Criterion 1: Word length (15 pts)
  const lengthRatio = Math.min(1, wordCount / minWords);
  const lengthPts = Math.round(lengthRatio * 15);
  const lengthMet = wordCount >= minWords;

  // Criterion 2: Structure / Opening & Closing (10 pts)
  const hasOpening = isAcademicC1
    ? /(debatte|diskutiert|frage|einleitung|aktuell|gesellschaft|zunächst)/.test(lower)
    : /(sehr geehrte|liebe|hallo|guten tag|betreff)/.test(lower);
  const hasClosing = isAcademicC1
    ? /(fazit|zusammenfassend|abschließend|letztlich|schlussendlich|meiner ansicht|überwiegen)/.test(
        lower
      )
    : /(mit freundlichen grüßen|viele grüße|herzliche grüße|liebe grüße|hochachtungsvoll)/.test(
        lower
      );
  const hasParagraphs = paragraphs >= (isAcademicC1 ? 3 : 2);
  const structPts = (hasOpening ? 4 : 0) + (hasClosing ? 3 : 0) + (hasParagraphs ? 3 : 0);

  // Criterion 3: Connectors & Argumentation (10 pts)
  const connectorPatterns = isAcademicC1
    ? [
        'einerseits',
        'andererseits',
        'allerdings',
        'jedoch',
        'hingegen',
        'demgegenüber',
        'folglich',
        'obwohl',
        'dennoch',
        'zudem',
        'darüber hinaus',
        'insbesondere',
      ]
    : [
        'weil',
        'deshalb',
        'außerdem',
        'jedoch',
        'obwohl',
        'trotzdem',
        'daher',
        'zudem',
        'darüber hinaus',
        'einerseits',
        'andererseits',
      ];
  const connectorHits = connectorPatterns.filter((c) => lower.includes(c)).length;
  const connectorTarget = isAcademicC1 ? 4 : 2;
  const connectorPts = Math.min(10, Math.round((connectorHits / connectorTarget) * 10));

  // Criterion 4: Task engagement & sentence variety (10 pts)
  const sentences = draft
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12).length;
  const sentenceTarget = isAcademicC1 ? 12 : item.level === 'B2' ? 7 : 4;
  const varietyPts = Math.min(10, Math.round((sentences / sentenceTarget) * 10));

  const criteria: TelcThemenWritingCriterion[] = [
    {
      id: 'length',
      labelDe: `Textumfang (mind. ${minWords} Wörter)`,
      met: lengthMet,
      points: lengthPts,
      maxPoints: 15,
      tipDe: lengthMet
        ? `Sehr gut: ${wordCount} Wörter erfüllen die Vorgabe.`
        : `Aktuell ${wordCount} Wörter — schreibe noch mindestens ${minWords - wordCount} Wörter.`,
    },
    {
      id: 'structure',
      labelDe: isAcademicC1
        ? 'Akademischer Aufbau (Einleitung · Absätze · Fazit)'
        : 'Brief-/E-Mail-Struktur (Anrede · Absätze · Grußformel)',
      met: structPts >= 7,
      points: structPts,
      maxPoints: 10,
      tipDe:
        structPts >= 7
          ? 'Klar gegliederter Text mit passendem Einstieg und Abschluss.'
          : isAcademicC1
            ? 'Gliedere klar in Einleitung, Pro-/Contra-Absätze und ein begründetes Fazit.'
            : 'Nutze eine klare Anrede, Absätze und eine passende Grußformel am Ende.',
    },
    {
      id: 'connectors',
      labelDe: isAcademicC1
        ? 'C1-Konnektoren & Argumentationssprache'
        : 'Satzverbindungen & Ausdruck',
      met: connectorHits >= connectorTarget,
      points: connectorPts,
      maxPoints: 10,
      tipDe:
        connectorHits >= connectorTarget
          ? `${connectorHits} treffende Konnektoren erkannt.`
          : 'Baue gezielt Konnektoren wie „einerseits … andererseits“, „jedoch“, „darüber hinaus“ oder „folglich“ ein.',
    },
    {
      id: 'variety',
      labelDe: 'Inhaltliche Ausarbeitung & Satzvielfalt',
      met: sentences >= sentenceTarget,
      points: varietyPts,
      maxPoints: 10,
      tipDe:
        sentences >= sentenceTarget
          ? 'Gute inhaltliche Tiefe mit vollständigen Sätzen.'
          : 'Führe deine Argumente mit konkreten Beispielen weiter aus.',
    },
  ];

  const maxScore = 45;
  const score = Math.min(maxScore, lengthPts + structPts + connectorPts + varietyPts);
  const passed = score >= Math.round(maxScore * 0.6) && wordCount >= Math.round(minWords * 0.6);

  return {
    score,
    maxScore,
    wordCount,
    minWords,
    passed,
    criteria,
  };
}

export function pickRandomTelcThema(
  level: TelcThemenLevelKey,
  skill: 'all' | TelcThemenSkill = 'all',
  excludeId?: string
): TelcThemenItem | null {
  const pool = getTelcThemenByLevel(level, skill);
  if (pool.length === 0) return null;
  const candidates =
    excludeId && pool.length > 1 ? pool.filter((item) => item.id !== excludeId) : pool;
  return candidates[Math.floor(Math.random() * candidates.length)] ?? candidates[0];
}

const STORAGE_PREFIX = 'gogermany_telc_themen_progress_v1';

export function loadTelcThemenProgress(userId?: string | null): TelcThemenProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const key = `${STORAGE_PREFIX}_${userId || 'guest'}`;
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as TelcThemenProgressMap) : {};
  } catch {
    return {};
  }
}

export function saveTelcThemenProgress(
  userId: string | null | undefined,
  progress: TelcThemenProgressMap
): void {
  if (typeof window === 'undefined') return;
  try {
    const key = `${STORAGE_PREFIX}_${userId || 'guest'}`;
    window.localStorage.setItem(key, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function mergeTelcThemenProgress(
  prev: TelcThemenProgressMap,
  itemId: string,
  update: { completed: boolean; score?: number; maxScore?: number; notes?: string }
): TelcThemenProgressMap {
  const existing = prev[itemId];
  const bestScore =
    typeof update.score === 'number'
      ? Math.max(existing?.bestScore ?? 0, update.score)
      : existing?.bestScore;

  return {
    ...prev,
    [itemId]: {
      completed: Boolean(existing?.completed || update.completed),
      bestScore,
      maxScore: update.maxScore ?? existing?.maxScore,
      notes: update.notes !== undefined ? update.notes : existing?.notes,
      updatedAt: new Date().toISOString(),
    },
  };
}
