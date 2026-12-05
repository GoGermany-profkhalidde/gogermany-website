import type {
  TelcB2GradeLabel,
  TelcB2OfficialExam,
  TelcB2OfficialResultSummary,
  TelcB2OralScoreBreakdown,
  TelcB2WritingOption,
  TelcB2WritingScoreBreakdown,
} from '../types/telcB2Official';

export const TELC_B2_OFFICIAL_MAX = {
  LESEN_TEIL_1: 25, // 5 x 5
  LESEN_TEIL_2: 25, // 5 x 5
  LESEN_TEIL_3: 25, // 10 x 2.5
  LESEN_TOTAL: 75,
  SPRACHBAUSTEINE_TEIL_1: 15, // 10 x 1.5
  SPRACHBAUSTEINE_TEIL_2: 15, // 10 x 1.5
  SPRACHBAUSTEINE_TOTAL: 30,
  HOEREN_TEIL_1: 25, // 5 x 5
  HOEREN_TEIL_2: 25, // 10 x 2.5
  HOEREN_TEIL_3: 25, // 5 x 5
  HOEREN_TOTAL: 75,
  SCHREIBEN_TOTAL: 45, // 3 x 15
  WRITTEN_TOTAL: 225,
  WRITTEN_PASS_MIN: 135, // 60% of 225
  ORAL_TOTAL: 75, // 3 x 25
  ORAL_PASS_MIN: 45, // 60% of 75
  GRAND_TOTAL: 300,
  GRAND_PASS_MIN: 180, // 60% of 300
} as const;

export const TELC_B2_TIMERS_SECONDS = {
  LESEN_UND_SPRACHBAUSTEINE: 90 * 60, // 90:00
  HOERVERSTEHEN: 20 * 60, // 20:00
  SCHREIBEN: 30 * 60, // 30:00
  SPRECHEN_PREP: 20 * 60, // 20:00 Vorbereitungszeit
} as const;

export function roundTelcHalfPoint(val: number): number {
  return Math.round(val * 2) / 2;
}

export function formatTelcPointsDe(val: number): string {
  const rounded = roundTelcHalfPoint(val);
  return Number.isInteger(rounded)
    ? String(rounded)
    : rounded.toFixed(1).replace('.', ',');
}

export function countTelcWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

const B2_CONNECTORS = [
  'weil',
  'da',
  'obwohl',
  'deshalb',
  'daher',
  'außerdem',
  'darüber hinaus',
  'jedoch',
  'allerdings',
  'einerseits',
  'andererseits',
  'trotzdem',
  'damit',
  'sofern',
  'infolgedessen',
  'zudem',
  'während',
  'weshalb',
  'zusammenfassend',
];

export function evaluateTelcB2WritingDraft(
  option: TelcB2WritingOption,
  draftText: string
): TelcB2WritingScoreBreakdown {
  const wordCount = countTelcWords(draftText);
  const lower = draftText.toLowerCase();

  if (wordCount === 0) {
    return {
      wordCount: 0,
      aufgabenbewaeltigung: 0,
      kommunikativeGestaltung: 0,
      formaleRichtigkeit: 0,
      totalPoints: 0,
      tipsDe: [
        'Verfasse mindestens 150 Wörter und bearbeite mindestens 3 der 4 Leitpunkte.',
      ],
    };
  }

  // 1. Aufgabenbewältigung (0–15 Pkt.)
  const lengthFactor = Math.min(1, wordCount / 150);
  const paragraphs = draftText
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const aufgabenbewaeltigung = roundTelcHalfPoint(
    Math.min(15, lengthFactor * 11 + Math.min(4, paragraphs.length * 1.2))
  );

  // 2. Kommunikative Gestaltung (0–15 Pkt.)
  const hasSalutation =
    /(sehr geehrte|guten tag|liebe[rs]?|hallo)/i.test(draftText);
  const hasClosing =
    /(mit freundlichen grüßen|freundliche grüße|hochachtungsvoll|viele grüße)/i.test(
      draftText
    );
  const hasFormalAddress = /\b(sie|ihnen|ihr|ihre|ihren|ihrem|ihres)\b/i.test(
    draftText
  );
  const connectorHits = B2_CONNECTORS.filter((c) => lower.includes(c)).length;
  const kommunikativeGestaltung = roundTelcHalfPoint(
    Math.min(
      15,
      (hasSalutation ? 4 : 1) +
        (hasClosing ? 4 : 1) +
        (hasFormalAddress ? 3 : 1) +
        Math.min(4, connectorHits * 1.5)
    )
  );

  // 3. Formale Richtigkeit (0–15 Pkt.)
  const sentences = draftText
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 3);
  const avgSentenceLen = sentences.length > 0 ? wordCount / sentences.length : 0;
  const goodSentenceLen = avgSentenceLen >= 8 && avgSentenceLen <= 26;
  const uniqueContentWords = new Set(
    lower
      .replace(/[^a-zäöüß\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4)
  ).size;
  const formaleRichtigkeit = roundTelcHalfPoint(
    Math.min(
      15,
      (wordCount >= 120 ? 5 : Math.round(lengthFactor * 4)) +
        (goodSentenceLen ? 4 : 2) +
        Math.min(6, uniqueContentWords * 0.14)
    )
  );

  const totalPoints =
    wordCount < 25
      ? roundTelcHalfPoint(Math.min(10, (wordCount / 25) * 9))
      : roundTelcHalfPoint(
          Math.min(
            45,
            aufgabenbewaeltigung + kommunikativeGestaltung + formaleRichtigkeit
          )
        );

  const tipsDe: string[] = [];
  if (wordCount < 150) {
    tipsDe.push(
      `Zielwortzahl im telc B2 Schriftlichen Ausdruck sind mindestens 150 Wörter (aktuell ${wordCount} Wörter).`
    );
  }
  if (!hasSalutation) {
    tipsDe.push(
      'Ergänze eine formelle Anrede (z. B. „Sehr geehrte Damen und Herren,“).'
    );
  }
  if (!hasClosing) {
    tipsDe.push(
      'Beende den Brief mit einer passenden Grußformel („Mit freundlichen Grüßen“) und deinem Namen.'
    );
  }
  if (!hasFormalAddress) {
    tipsDe.push(
      `Achte bei „${option.kindLabel}“ auf das konsequente formelle Siezen („Sie / Ihnen / Ihr“).`
    );
  }
  if (connectorHits < 2) {
    tipsDe.push(
      'Nutze B2-Konnektoren (z. B. „darüber hinaus“, „obwohl“, „deshalb“, „allerdings“), um die kommunikative Gestaltung zu stärken.'
    );
  }
  if (tipsDe.length === 0) {
    tipsDe.push(
      'Sehr gute B2-Struktur, passendes Register und überzeugende Länge! Vergleiche deinen Brief jetzt mit der offiziellen B2-Musterlösung.'
    );
  }

  return {
    wordCount,
    aufgabenbewaeltigung,
    kommunikativeGestaltung,
    formaleRichtigkeit,
    totalPoints,
    tipsDe,
  };
}

export function determineTelcB2Grade(
  writtenTotal: number,
  oralTotal: number
): {
  writtenPassed: boolean;
  oralPassed: boolean;
  grandTotal: number;
  overallPassed: boolean;
  grade: TelcB2GradeLabel;
} {
  const safeWritten = roundTelcHalfPoint(
    Math.max(0, Math.min(TELC_B2_OFFICIAL_MAX.WRITTEN_TOTAL, writtenTotal))
  );
  const safeOral = roundTelcHalfPoint(
    Math.max(0, Math.min(TELC_B2_OFFICIAL_MAX.ORAL_TOTAL, oralTotal))
  );
  const grandTotal = roundTelcHalfPoint(safeWritten + safeOral);

  const writtenPassed = safeWritten >= TELC_B2_OFFICIAL_MAX.WRITTEN_PASS_MIN;
  const oralPassed = safeOral >= TELC_B2_OFFICIAL_MAX.ORAL_PASS_MIN;
  const overallPassed =
    writtenPassed &&
    oralPassed &&
    grandTotal >= TELC_B2_OFFICIAL_MAX.GRAND_PASS_MIN;

  let grade: TelcB2GradeLabel = 'Nicht bestanden';
  if (overallPassed) {
    if (grandTotal >= 270) {
      grade = 'Sehr gut';
    } else if (grandTotal >= 240) {
      grade = 'Gut';
    } else if (grandTotal >= 210) {
      grade = 'Befriedigend';
    } else {
      grade = 'Ausreichend';
    }
  }

  return {
    writtenPassed,
    oralPassed,
    grandTotal,
    overallPassed,
    grade,
  };
}

export function calculateTelcB2OfficialResult(
  exam: TelcB2OfficialExam,
  answers: Record<number, string>,
  writingPoints: number,
  oralBreakdown: TelcB2OralScoreBreakdown
): TelcB2OfficialResultSummary {
  // SUBTEST 1: LESEVERSTEHEN (25 + 25 + 25 = 75)
  const lv1 = exam.leseverstehen.teil1.items.reduce(
    (sum, item) => sum + (answers[item.number] === item.correctKey ? 5 : 0),
    0
  );
  const lv2 = exam.leseverstehen.teil2.questions.reduce(
    (sum, q) => sum + (answers[q.number] === q.correctKey ? 5 : 0),
    0
  );
  const lv3 = exam.leseverstehen.teil3.situations.reduce(
    (sum, sit) => sum + (answers[sit.number] === sit.correctKey ? 2.5 : 0),
    0
  );
  const lvTotal = roundTelcHalfPoint(lv1 + lv2 + lv3);

  // SUBTEST 2: SPRACHBAUSTEINE (15 + 15 = 30)
  const sb1 = exam.sprachbausteine.teil1.items.reduce(
    (sum, item) => sum + (answers[item.number] === item.correctKey ? 1.5 : 0),
    0
  );
  const sb2 = exam.sprachbausteine.teil2.items.reduce(
    (sum, item) => sum + (answers[item.number] === item.correctKey ? 1.5 : 0),
    0
  );
  const sbTotal = roundTelcHalfPoint(sb1 + sb2);

  // SUBTEST 3: HÖRVERSTEHEN (25 + 25 + 25 = 75)
  const hv1 = exam.hoerverstehen.teil1.statements.reduce(
    (sum, st) => sum + (answers[st.number] === st.correctKey ? 5 : 0),
    0
  );
  const hv2 = exam.hoerverstehen.teil2.statements.reduce(
    (sum, st) => sum + (answers[st.number] === st.correctKey ? 2.5 : 0),
    0
  );
  const hv3 = exam.hoerverstehen.teil3.statements.reduce(
    (sum, st) => sum + (answers[st.number] === st.correctKey ? 5 : 0),
    0
  );
  const hvTotal = roundTelcHalfPoint(hv1 + hv2 + hv3);

  // SUBTEST 4: SCHRIFTLICHER AUSDRUCK (max. 45)
  const safeWriting = roundTelcHalfPoint(
    Math.max(0, Math.min(TELC_B2_OFFICIAL_MAX.SCHREIBEN_TOTAL, writingPoints))
  );

  const writtenTotal = roundTelcHalfPoint(
    lvTotal + sbTotal + hvTotal + safeWriting
  );

  // SUBTEST 5: MÜNDLICHER AUSDRUCK (max. 75)
  const oralTotal = roundTelcHalfPoint(
    Math.max(
      0,
      Math.min(
        TELC_B2_OFFICIAL_MAX.ORAL_TOTAL,
        oralBreakdown.teil1Points +
          oralBreakdown.teil2Points +
          oralBreakdown.teil3Points
      )
    )
  );

  const gradeCalc = determineTelcB2Grade(writtenTotal, oralTotal);

  return {
    leseverstehen: {
      teil1: roundTelcHalfPoint(lv1),
      teil2: roundTelcHalfPoint(lv2),
      teil3: roundTelcHalfPoint(lv3),
      total: lvTotal,
    },
    sprachbausteine: {
      teil1: roundTelcHalfPoint(sb1),
      teil2: roundTelcHalfPoint(sb2),
      total: sbTotal,
    },
    hoerverstehen: {
      teil1: roundTelcHalfPoint(hv1),
      teil2: roundTelcHalfPoint(hv2),
      teil3: roundTelcHalfPoint(hv3),
      total: hvTotal,
    },
    schreiben: {
      total: safeWriting,
    },
    writtenTotal,
    writtenPassed: gradeCalc.writtenPassed,
    oralTotal,
    oralPassed: gradeCalc.oralPassed,
    grandTotal: gradeCalc.grandTotal,
    overallPassed: gradeCalc.overallPassed,
    grade: gradeCalc.grade,
  };
}
