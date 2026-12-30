import type {
  PlacementCefrLevel,
  PlacementPdfQuestion,
  PlacementSubBandId,
} from '../../types/placementPdf';
import { SCHNEIDER_PART1_QUESTIONS } from './schneiderPart1';
import { SCHNEIDER_PART2_QUESTIONS } from './schneiderPart2';
import { SICHER_75_QUESTIONS } from './sicherBank';

export const SCHNEIDER_150_QUESTIONS: readonly PlacementPdfQuestion[] = [
  ...SCHNEIDER_PART1_QUESTIONS,
  ...SCHNEIDER_PART2_QUESTIONS,
];

export { SICHER_75_QUESTIONS };

function pickFromBank(
  bank: readonly PlacementPdfQuestion[],
  sourceNumbers: readonly number[],
  overrideCefr: PlacementCefrLevel,
  overrideSubBand: PlacementSubBandId,
  idPrefix: string
): PlacementPdfQuestion[] {
  const byNumber = new Map<number, PlacementPdfQuestion>();
  for (const q of bank) {
    byNumber.set(q.sourceNumber, q);
  }
  return sourceNumbers.map((num, idx) => {
    const found = byNumber.get(num);
    if (!found) {
      throw new Error(
        `Fehlende Einstufungsfrage #${num} für ${idPrefix}`
      );
    }
    return {
      ...found,
      id: `${idPrefix}-${String(idx + 1).padStart(2, '0')}`,
      cefr: overrideCefr,
      subBand: overrideSubBand,
    };
  });
}

// Modus A: Kompakt A1–B2 (40 Fragen)
// 10 A1 + 10 A2 + 10 B1 aus Sprachschule Schneider (einst_d_v_d.pdf)
// 10 B2 (B1+ / B2.1 / B2.2) aus Hueber Sicher! (sih-einstufungstest.pdf)
const COMPACT_A1_NUMBERS = [1, 6, 11, 13, 16, 20, 21, 24, 26, 29] as const;
const COMPACT_A2_NUMBERS = [31, 36, 38, 43, 46, 48, 50, 52, 54, 59] as const;
const COMPACT_B1_NUMBERS = [62, 65, 69, 72, 75, 76, 77, 81, 84, 89] as const;
const COMPACT_B2_SICHER_NUMBERS = [12, 15, 18, 21, 26, 31, 34, 37, 44, 54] as const;

export const COMPACT_A1_B2_QUESTIONS: readonly PlacementPdfQuestion[] = [
  ...pickFromBank(SCHNEIDER_150_QUESTIONS, COMPACT_A1_NUMBERS, 'A1', 'A1', 'cmp-a1'),
  ...pickFromBank(SCHNEIDER_150_QUESTIONS, COMPACT_A2_NUMBERS, 'A2', 'A2', 'cmp-a2'),
  ...pickFromBank(SCHNEIDER_150_QUESTIONS, COMPACT_B1_NUMBERS, 'B1', 'B1', 'cmp-b1'),
  ...pickFromBank(SICHER_75_QUESTIONS, COMPACT_B2_SICHER_NUMBERS, 'B2', 'B2', 'cmp-b2'),
];

// Optionaler C1-Block (+10 Fragen) aus Sicher! B2.2/C1.1 & Schneider C1
const COMPACT_C1_SICHER_NUMBERS = [56, 58, 59, 72, 75] as const;
const COMPACT_C1_SCHNEIDER_NUMBERS = [113, 121, 122, 124, 127] as const;

export const COMPACT_OPTIONAL_C1_QUESTIONS: readonly PlacementPdfQuestion[] = [
  ...pickFromBank(SICHER_75_QUESTIONS, COMPACT_C1_SICHER_NUMBERS, 'C1', 'C1', 'cmp-c1-sih'),
  ...pickFromBank(
    SCHNEIDER_150_QUESTIONS,
    COMPACT_C1_SCHNEIDER_NUMBERS,
    'C1',
    'C1',
    'cmp-c1-sch'
  ),
];
