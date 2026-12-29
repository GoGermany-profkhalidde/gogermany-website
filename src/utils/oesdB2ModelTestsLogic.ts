import type {
  OesdB2ListeningGradeResult,
  OesdB2ListeningTableAnswer,
  OesdB2ListeningTableCellSpec,
  OesdB2ModelTest,
  OesdB2ReadingGradeResult,
  OesdB2SubtaskGrade,
  OesdB2TestId,
  OesdB2TestUserAnswers,
} from '../types/oesdB2ModelTests';

export const OESD_B2_STORAGE_KEY = 'gogermany_oesd_b2_modeltests_v1';

export function createEmptyTestAnswers(test: OesdB2ModelTest): OesdB2TestUserAnswers {
  return {
    readingTask1: {},
    readingTask2: {},
    readingTask3: {},
    readingTask4: {},
    listeningTask1: {},
    listeningTask2: {},
    writingTask1Draft: '',
    writingTask2Variant: 'A',
    writingTask2Draft: '',
    speakingSelectedImageId: test.speaking.task2.images[0].id,
    speakingNotes: '',
  };
}

export function normalizeGermanTextAnswer(raw: string | undefined): string {
  if (!raw) return '';
  return raw
    .trim()
    .toLowerCase()
    .replace(/[„“”"‚‘’']/g, '')
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/\s*-\s*/g, '-')
    .replace(/\.$/, '')
    .trim();
}

export function normalizeTimeOrDateToken(raw: string | undefined): string {
  if (!raw) return '';
  return raw
    .trim()
    .toLowerCase()
    .replace(/\buhr\b/g, '')
    .replace(/\s+/g, ' ')
    .replace(/^0(?=\d[:.])/, '')
    .replace(/:/g, '.')
    .replace(/\.$/, '')
    .trim();
}

export function countGermanWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

export function makeListeningCellKey(rowId: string, colIndex: number): string {
  return `${rowId}::${colIndex}`;
}

export function isReadingTask3GapCorrect(
  userInput: string | undefined,
  acceptedAnswers: string[] | undefined
): boolean {
  if (!acceptedAnswers || acceptedAnswers.length === 0) return false;
  const normalizedUser = normalizeGermanTextAnswer(userInput).replace(/-+$/g, '');
  if (!normalizedUser) return false;
  return acceptedAnswers.some(
    (acc) => normalizeGermanTextAnswer(acc).replace(/-+$/g, '') === normalizedUser
  );
}

export function isReadingTask4GapCorrect(
  userInput: string | undefined,
  acceptedAnswers: string[]
): boolean {
  const normalizedUser = normalizeGermanTextAnswer(userInput);
  if (!normalizedUser) return false;
  return acceptedAnswers.some((acc) => normalizeGermanTextAnswer(acc) === normalizedUser);
}

export function isListeningTableCellCorrect(
  cell: OesdB2ListeningTableCellSpec,
  answer: OesdB2ListeningTableAnswer | undefined
): boolean {
  if (!answer) return false;

  if (cell.kind === 'text') {
    const userNorm = normalizeGermanTextAnswer(answer.text);
    if (!userNorm) return false;
    const accepted = cell.acceptedTextAnswers ?? [];
    if (accepted.some((a) => normalizeGermanTextAnswer(a) === userNorm)) {
      return true;
    }
    const strippedEuro = userNorm.replace(/\s*(euro|eur|€|jahre|jahr|min\.?|minuten|stunden|std\.?)$/i, '').trim();
    return accepted.some(
      (a) =>
        normalizeGermanTextAnswer(a).replace(
          /\s*(euro|eur|€|jahre|jahr|min\.?|minuten|stunden|std\.?)$/i,
          ''
        ).trim() === strippedEuro
    );
  }

  if (cell.kind === 'range') {
    const startNorm = normalizeTimeOrDateToken(answer.rangeStart);
    const endNorm = normalizeTimeOrDateToken(answer.rangeEnd);
    if (!startNorm || !endNorm) return false;
    const pairs = cell.acceptedRangePairs ?? [];
    return pairs.some(
      ([expectedStart, expectedEnd]) =>
        normalizeTimeOrDateToken(expectedStart) === startNorm &&
        normalizeTimeOrDateToken(expectedEnd) === endNorm
    );
  }

  if (cell.kind === 'radio') {
    if (!answer.radio || !cell.correctRadio) return false;
    return (
      normalizeGermanTextAnswer(answer.radio) === normalizeGermanTextAnswer(cell.correctRadio)
    );
  }

  if (cell.kind === 'checkboxes') {
    const expected = [...(cell.correctCheckboxes ?? [])].sort();
    const chosen = [...new Set(answer.checkboxes ?? [])].sort();
    if (expected.length !== chosen.length) return false;
    return expected.every((val, idx) => val === chosen[idx]);
  }

  return false;
}

function roundHalfPoint(value: number): number {
  return Math.round(value * 2) / 2;
}

export function gradeOesdB2Reading(
  test: OesdB2ModelTest,
  answers: OesdB2TestUserAnswers
): OesdB2ReadingGradeResult {
  // Aufgabe 1: 5 MC items -> 5 Punkte (1 Pkt. pro Aufgabe)
  const t1Results: Record<string, boolean> = {};
  let t1Correct = 0;
  for (const q of test.reading.task1.questions) {
    const ok = answers.readingTask1[q.number] === q.correctOption;
    t1Results[String(q.number)] = ok;
    if (ok) t1Correct += 1;
  }
  const task1: OesdB2SubtaskGrade = {
    correctItems: t1Correct,
    totalItems: test.reading.task1.questions.length,
    pointsEarned: t1Correct,
    maxPoints: test.reading.task1.points,
    itemResults: t1Results,
  };

  // Aufgabe 2: 5 Texts -> 5 Punkte (1 Pkt. pro Zuordnung)
  const t2Results: Record<string, boolean> = {};
  let t2Correct = 0;
  for (const item of test.reading.task2.texts) {
    const chosen = (answers.readingTask2[item.number] ?? '').trim().toUpperCase();
    const ok = chosen === item.correctHeading.toUpperCase();
    t2Results[String(item.number)] = ok;
    if (ok) t2Correct += 1;
  }
  const task2: OesdB2SubtaskGrade = {
    correctItems: t2Correct,
    totalItems: test.reading.task2.texts.length,
    pointsEarned: t2Correct,
    maxPoints: test.reading.task2.points,
    itemResults: t2Results,
  };

  // Aufgabe 3: 20 Gaps -> 5 Punkte (0,25 Pkt. pro Lücke, auf halbe Punkte gerundet)
  const t3Results: Record<string, boolean> = {};
  let t3Correct = 0;
  const gapLines = test.reading.task3.lines.filter((line) => line.gapNumber !== null);
  for (const line of gapLines) {
    const num = line.gapNumber as number;
    const ok = isReadingTask3GapCorrect(answers.readingTask3[num], line.acceptedAnswers);
    t3Results[String(num)] = ok;
    if (ok) t3Correct += 1;
  }
  const task3: OesdB2SubtaskGrade = {
    correctItems: t3Correct,
    totalItems: gapLines.length,
    pointsEarned:
      gapLines.length > 0
        ? roundHalfPoint((t3Correct / gapLines.length) * test.reading.task3.points)
        : 0,
    maxPoints: test.reading.task3.points,
    itemResults: t3Results,
  };

  // Aufgabe 4: 10 Gaps -> 5 Punkte (0,5 Pkt. pro Lücke)
  const t4Results: Record<string, boolean> = {};
  let t4Correct = 0;
  for (const gap of test.reading.task4.gaps) {
    const ok = isReadingTask4GapCorrect(answers.readingTask4[gap.number], gap.acceptedAnswers);
    t4Results[String(gap.number)] = ok;
    if (ok) t4Correct += 1;
  }
  const task4: OesdB2SubtaskGrade = {
    correctItems: t4Correct,
    totalItems: test.reading.task4.gaps.length,
    pointsEarned:
      test.reading.task4.gaps.length > 0
        ? roundHalfPoint(
            (t4Correct / test.reading.task4.gaps.length) * test.reading.task4.points
          )
        : 0,
    maxPoints: test.reading.task4.points,
    itemResults: t4Results,
  };

  const totalPointsEarned = roundHalfPoint(
    task1.pointsEarned + task2.pointsEarned + task3.pointsEarned + task4.pointsEarned
  );
  const totalMaxPoints = test.reading.totalPoints;
  const percent =
    totalMaxPoints > 0 ? Math.round((totalPointsEarned / totalMaxPoints) * 100) : 0;

  return {
    task1,
    task2,
    task3,
    task4,
    totalPointsEarned,
    totalMaxPoints,
    percent,
  };
}

export function gradeOesdB2Listening(
  test: OesdB2ModelTest,
  answers: OesdB2TestUserAnswers
): OesdB2ListeningGradeResult {
  // Aufgabe 1: 10 R/F Aussagen -> 10 Punkte (1 Pkt. pro Aussage)
  const t1Results: Record<string, boolean> = {};
  let t1Correct = 0;
  for (const st of test.listening.task1.statements) {
    const ok = answers.listeningTask1[st.number] === st.correctAnswer;
    t1Results[String(st.number)] = ok;
    if (ok) t1Correct += 1;
  }
  const task1: OesdB2SubtaskGrade = {
    correctItems: t1Correct,
    totalItems: test.listening.task1.statements.length,
    pointsEarned: t1Correct,
    maxPoints: test.listening.task1.points,
    itemResults: t1Results,
  };

  // Aufgabe 2: 3-Spalten-Tabelle -> 10 Punkte anteilig an allen Zellen
  const t2Results: Record<string, boolean> = {};
  let t2Correct = 0;
  let t2Total = 0;
  for (const row of test.listening.task2.rows) {
    row.cells.forEach((cell, colIndex) => {
      const key = makeListeningCellKey(row.id, colIndex);
      t2Total += 1;
      const ok = isListeningTableCellCorrect(cell, answers.listeningTask2[key]);
      t2Results[key] = ok;
      if (ok) t2Correct += 1;
    });
  }
  const task2: OesdB2SubtaskGrade = {
    correctItems: t2Correct,
    totalItems: t2Total,
    pointsEarned:
      t2Total > 0 ? roundHalfPoint((t2Correct / t2Total) * test.listening.task2.points) : 0,
    maxPoints: test.listening.task2.points,
    itemResults: t2Results,
  };

  const totalPointsEarned = roundHalfPoint(task1.pointsEarned + task2.pointsEarned);
  const totalMaxPoints = test.listening.totalPoints;
  const percent =
    totalMaxPoints > 0 ? Math.round((totalPointsEarned / totalMaxPoints) * 100) : 0;

  return {
    task1,
    task2,
    totalPointsEarned,
    totalMaxPoints,
    percent,
  };
}

export function loadStoredOesdB2Answers(
  test: OesdB2ModelTest
): OesdB2TestUserAnswers {
  const empty = createEmptyTestAnswers(test);
  if (typeof window === 'undefined' || !window.localStorage) {
    return empty;
  }
  try {
    const raw = window.localStorage.getItem(OESD_B2_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<Record<OesdB2TestId, Partial<OesdB2TestUserAnswers>>>;
    const saved = parsed?.[test.id];
    if (!saved) return empty;
    return {
      ...empty,
      ...saved,
      readingTask1: { ...empty.readingTask1, ...(saved.readingTask1 ?? {}) },
      readingTask2: { ...empty.readingTask2, ...(saved.readingTask2 ?? {}) },
      readingTask3: { ...empty.readingTask3, ...(saved.readingTask3 ?? {}) },
      readingTask4: { ...empty.readingTask4, ...(saved.readingTask4 ?? {}) },
      listeningTask1: { ...empty.listeningTask1, ...(saved.listeningTask1 ?? {}) },
      listeningTask2: { ...empty.listeningTask2, ...(saved.listeningTask2 ?? {}) },
    };
  } catch {
    return empty;
  }
}

export function saveStoredOesdB2Answers(
  testId: OesdB2TestId,
  answers: OesdB2TestUserAnswers
): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const raw = window.localStorage.getItem(OESD_B2_STORAGE_KEY);
    const parsed = raw
      ? (JSON.parse(raw) as Record<string, OesdB2TestUserAnswers>)
      : {};
    parsed[testId] = answers;
    window.localStorage.setItem(OESD_B2_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}
