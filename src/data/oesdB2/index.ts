import type { OesdB2ModelTest, OesdB2TestId } from '../../types/oesdB2ModelTests';
import { OESD_B2_TEST_1 } from './oesdB2Test1Data';
import { OESD_B2_TEST_2 } from './oesdB2Test2Data';
import { OESD_B2_TEST_3 } from './oesdB2Test3Data';

/**
 * Offizielle ÖSD-B2-Modelltests (Tests 1–3).
 * Hinweis: Tests 4–6 der Buchvorlage gehören zum Goethe-Zertifikat B2
 * und werden hier bewusst NICHT aufgeführt.
 */
export const OESD_B2_MODEL_TESTS: readonly OesdB2ModelTest[] = [
  OESD_B2_TEST_1,
  OESD_B2_TEST_2,
  OESD_B2_TEST_3,
] as const;

export function getOesdB2ModelTestById(id: OesdB2TestId): OesdB2ModelTest {
  return OESD_B2_MODEL_TESTS.find((t) => t.id === id) ?? OESD_B2_TEST_1;
}

export { OESD_B2_TEST_1, OESD_B2_TEST_2, OESD_B2_TEST_3 };
