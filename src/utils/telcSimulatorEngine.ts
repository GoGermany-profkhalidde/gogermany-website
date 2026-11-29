import {
  TelcExamEvaluation,
  TelcItemReview,
  TelcListeningEvaluation,
  TelcListeningItemReview,
  TelcListeningTask,
  TelcObjectivePartId,
  TelcPartEvaluation,
  TelcScoringRules,
  TelcSimAnswers,
  TelcSimExamSet,
  TelcSimLevel,
  TelcSimMode,
} from '../types/telcSimulator';

const OBJECTIVE_PART_ORDER: TelcObjectivePartId[] = ['lv1', 'lv2', 'lv3', 'sb1', 'sb2'];

/**
 * Round to 1 decimal place cleanly to eliminate IEEE-754 floating-point drift
 * when summing 1.5 and 2.5 point values.
 */
export function roundPoints(value: number): number {
  return Math.round(value * 10) / 10;
}

/**
 * Official telc point breakdown for written objective sections (Leseverstehen + Sprachbausteine).
 * - B2: LV1 (5×5=25) + LV2 (5×5=25) + LV3 (10×2.5=25) + SB1 (10×1.5=15) + SB2 (10×1.5=15) = 105 pts (pass >= 60%, 63 pts)
 * - B1: LV1 (5×5=25) + LV2 (5×5=25) + LV3 (12×2.5=30) + SB1 (10×1.5=15) + SB2 (10×1.5=15) = 110 pts (pass >= 60%, 66 pts)
 */
export function getTelcScoringRules(level: TelcSimLevel): TelcScoringRules {
  const lv3Count = level === 'B1' ? 12 : 10;
  const lv3Max = roundPoints(lv3Count * 2.5);
  const totalMaxPoints = roundPoints(25 + 25 + lv3Max + 15 + 15);
  const passPercentage = 60;
  const passPoints = roundPoints((totalMaxPoints * passPercentage) / 100);

  return {
    level,
    parts: {
      lv1: {
        partId: 'lv1',
        label: 'Leseverstehen Teil 1 (Globalverstehen)',
        shortLabel: 'LV Teil 1',
        itemCount: 5,
        pointsPerItem: 5,
        maxPoints: 25,
      },
      lv2: {
        partId: 'lv2',
        label: 'Leseverstehen Teil 2 (Detailverstehen)',
        shortLabel: 'LV Teil 2',
        itemCount: 5,
        pointsPerItem: 5,
        maxPoints: 25,
      },
      lv3: {
        partId: 'lv3',
        label: 'Leseverstehen Teil 3 (Selektives Verstehen)',
        shortLabel: 'LV Teil 3',
        itemCount: lv3Count,
        pointsPerItem: 2.5,
        maxPoints: lv3Max,
      },
      sb1: {
        partId: 'sb1',
        label: 'Sprachbausteine Teil 1 (Grammatik)',
        shortLabel: 'SB Teil 1',
        itemCount: 10,
        pointsPerItem: 1.5,
        maxPoints: 15,
      },
      sb2: {
        partId: 'sb2',
        label: 'Sprachbausteine Teil 2 (Wortschatz)',
        shortLabel: 'SB Teil 2',
        itemCount: 10,
        pointsPerItem: 1.5,
        maxPoints: 15,
      },
    },
    totalMaxPoints,
    passPercentage,
    passPoints,
  };
}

export function createEmptyTelcAnswers(): TelcSimAnswers {
  return {
    lv1: {},
    lv2: {},
    lv3: {},
    sb1: {},
    sb2: {},
    sa: {
      selectedTopicId: 'A',
      text: '',
      checkedCriteria: {},
    },
  };
}

export function countGermanWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

export function insertTextAtCursor(
  currentText: string,
  selectionStart: number,
  selectionEnd: number,
  insertValue: string
): { nextText: string; nextCursor: number } {
  const safeStart = Math.max(0, Math.min(selectionStart, currentText.length));
  const safeEnd = Math.max(safeStart, Math.min(selectionEnd, currentText.length));
  const nextText = currentText.slice(0, safeStart) + insertValue + currentText.slice(safeEnd);
  return {
    nextText,
    nextCursor: safeStart + insertValue.length,
  };
}

export function formatCountdownMMSS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatPointsDE(value: number): string {
  const rounded = roundPoints(value);
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(1).replace('.', ',');
}

export function evaluateTelcPart(
  exam: TelcSimExamSet,
  partId: TelcObjectivePartId,
  answers: TelcSimAnswers
): TelcPartEvaluation {
  const rules = getTelcScoringRules(exam.level);
  const partRule = rules.parts[partId];
  const items: TelcItemReview[] = [];

  if (partId === 'lv1') {
    const headingMap = new Map(exam.lv1.headings.map((h) => [h.letter.toUpperCase(), h.text]));
    for (const item of exam.lv1.texts) {
      const chosenRaw = answers.lv1[item.id] ? answers.lv1[item.id].toUpperCase() : null;
      const correct = item.correctHeading.toUpperCase();
      const isCorrect = chosenRaw === correct;
      items.push({
        partId: 'lv1',
        itemId: item.id,
        numberLabel: `Text ${item.id}`,
        promptSummary: item.text.slice(0, 110) + (item.text.length > 110 ? ' …' : ''),
        chosenAnswer: chosenRaw,
        chosenDisplay: chosenRaw ? `${chosenRaw} – ${headingMap.get(chosenRaw) ?? ''}` : 'Nicht beantwortet',
        correctAnswer: correct,
        correctDisplay: `${correct} – ${headingMap.get(correct) ?? ''}`,
        isCorrect,
        earnedPoints: isCorrect ? partRule.pointsPerItem : 0,
        maxPoints: partRule.pointsPerItem,
        explanation: item.explanation,
      });
    }
  } else if (partId === 'lv2') {
    for (const q of exam.lv2.questions) {
      const chosenRaw = answers.lv2[q.id] ?? null;
      const correct = q.correctOption;
      const isCorrect = chosenRaw === correct;
      items.push({
        partId: 'lv2',
        itemId: q.id,
        numberLabel: `Aufgabe ${q.numberLabel}`,
        promptSummary: q.question,
        chosenAnswer: chosenRaw,
        chosenDisplay: chosenRaw ? `${chosenRaw}) ${q.options[chosenRaw]}` : 'Nicht beantwortet',
        correctAnswer: correct,
        correctDisplay: `${correct}) ${q.options[correct]}`,
        isCorrect,
        earnedPoints: isCorrect ? partRule.pointsPerItem : 0,
        maxPoints: partRule.pointsPerItem,
        explanation: q.explanation,
      });
    }
  } else if (partId === 'lv3') {
    const adMap = new Map(exam.lv3.ads.map((a) => [a.letter.toUpperCase(), a.title]));
    for (const sit of exam.lv3.situations) {
      const chosenRaw = answers.lv3[sit.id] ? answers.lv3[sit.id].toUpperCase() : null;
      const correct = sit.correctAd.toUpperCase();
      const isCorrect = chosenRaw === correct;
      const formatAd = (val: string | null) => {
        if (!val) return 'Nicht beantwortet';
        if (val === 'X') return 'X – Keine passende Anzeige';
        return `${val} – ${adMap.get(val) ?? ''}`;
      };
      items.push({
        partId: 'lv3',
        itemId: sit.id,
        numberLabel: `Situation ${sit.numberLabel}`,
        promptSummary: sit.situation,
        chosenAnswer: chosenRaw,
        chosenDisplay: formatAd(chosenRaw),
        correctAnswer: correct,
        correctDisplay: formatAd(correct),
        isCorrect,
        earnedPoints: isCorrect ? partRule.pointsPerItem : 0,
        maxPoints: partRule.pointsPerItem,
        explanation: sit.explanation,
      });
    }
  } else if (partId === 'sb1') {
    for (const gap of exam.sb1.gaps) {
      const chosenRaw = answers.sb1[gap.id] ?? null;
      const correct = gap.correctOption;
      const isCorrect = chosenRaw === correct;
      items.push({
        partId: 'sb1',
        itemId: gap.id,
        numberLabel: `Lücke ${gap.numberLabel}`,
        promptSummary: `Lücke ${gap.numberLabel} (${gap.options.a} / ${gap.options.b} / ${gap.options.c})`,
        chosenAnswer: chosenRaw,
        chosenDisplay: chosenRaw ? `${chosenRaw}) ${gap.options[chosenRaw]}` : 'Nicht beantwortet',
        correctAnswer: correct,
        correctDisplay: `${correct}) ${gap.options[correct]}`,
        isCorrect,
        earnedPoints: isCorrect ? partRule.pointsPerItem : 0,
        maxPoints: partRule.pointsPerItem,
        explanation: gap.explanation,
      });
    }
  } else if (partId === 'sb2') {
    const wordMap = new Map(exam.sb2.wordBank.map((w) => [w.letter.toUpperCase(), w.word]));
    for (const gap of exam.sb2.gaps) {
      const chosenRaw = answers.sb2[gap.id] ? answers.sb2[gap.id].toUpperCase() : null;
      const correct = gap.correctLetter.toUpperCase();
      const isCorrect = chosenRaw === correct;
      items.push({
        partId: 'sb2',
        itemId: gap.id,
        numberLabel: `Lücke ${gap.numberLabel}`,
        promptSummary: `Sprachbausteine Teil 2 – Lücke ${gap.numberLabel}`,
        chosenAnswer: chosenRaw,
        chosenDisplay: chosenRaw ? `${chosenRaw} – ${wordMap.get(chosenRaw) ?? ''}` : 'Nicht beantwortet',
        correctAnswer: correct,
        correctDisplay: `${correct} – ${wordMap.get(correct) ?? ''}`,
        isCorrect,
        earnedPoints: isCorrect ? partRule.pointsPerItem : 0,
        maxPoints: partRule.pointsPerItem,
        explanation: gap.explanation,
      });
    }
  }

  const correctCount = items.filter((i) => i.isCorrect).length;
  const earnedPoints = roundPoints(items.reduce((sum, i) => sum + i.earnedPoints, 0));
  const maxPoints = roundPoints(items.length * partRule.pointsPerItem);
  const percentage = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 1000) / 10 : 0;

  return {
    partId,
    label: partRule.label,
    shortLabel: partRule.shortLabel,
    correctCount,
    totalItems: items.length,
    earnedPoints,
    maxPoints,
    percentage,
    items,
  };
}

export function buildTelcRecommendation(
  level: TelcSimLevel,
  percentage: number,
  parts: TelcPartEvaluation[]
): string {
  const weakest = [...parts].sort((a, b) => a.percentage - b.percentage)[0];
  if (percentage >= 85) {
    return `Hervorragendes Ergebnis auf dem Niveau telc Deutsch ${level}! Ihr Leseverstehen und Ihre Sprachbausteine sind sicher prüfungsreif. Vertiefen Sie nun vor allem den Schriftlichen Ausdruck und die mündliche Prüfung.`;
  }
  if (percentage >= 60) {
    return `Herzlichen Glückwunsch – Sie haben den schriftlichen Teil (Leseverstehen & Sprachbausteine) von telc Deutsch ${level} bestanden. Für noch mehr Sicherheit am Prüfungstag empfiehlt sich gezieltes Training im Bereich „${weakest.shortLabel}“ (${weakest.percentage.toFixed(1).replace('.', ',')} %).`;
  }
  return `Die Bestehensgrenze von 60 % wurde in diesem Durchgang noch nicht erreicht. Analysieren Sie jede Lösungserklärung unten und trainieren Sie zunächst im Übungsmodus gezielt den Bereich „${weakest.shortLabel}“ (${weakest.percentage.toFixed(1).replace('.', ',')} %), bevor Sie eine neue 90-Minuten-Simulation starten.`;
}

export function evaluateTelcExam(
  exam: TelcSimExamSet,
  answers: TelcSimAnswers,
  mode: TelcSimMode
): TelcExamEvaluation {
  const rules = getTelcScoringRules(exam.level);
  const parts = OBJECTIVE_PART_ORDER.map((partId) => evaluateTelcPart(exam, partId, answers));
  const totalEarnedPoints = roundPoints(parts.reduce((sum, p) => sum + p.earnedPoints, 0));
  const totalMaxPoints = roundPoints(parts.reduce((sum, p) => sum + p.maxPoints, 0));
  const percentage =
    totalMaxPoints > 0 ? Math.round((totalEarnedPoints / totalMaxPoints) * 1000) / 10 : 0;
  const passed = totalEarnedPoints >= rules.passPoints;

  const selectedTopic =
    exam.sa.topics.find((t) => t.id === answers.sa.selectedTopicId) ?? exam.sa.topics[0];
  const writingWordCount = countGermanWords(answers.sa.text);
  const writingCriteriaTotal = exam.sa.criteriaChecklist.length;
  const writingCriteriaChecked = exam.sa.criteriaChecklist.filter(
    (c) => Boolean(answers.sa.checkedCriteria[c.id])
  ).length;

  return {
    examId: exam.id,
    examTitle: exam.title,
    level: exam.level,
    mode,
    parts,
    totalEarnedPoints,
    totalMaxPoints,
    percentage,
    passed,
    passThresholdPercentage: rules.passPercentage,
    recommendation: buildTelcRecommendation(exam.level, percentage, parts),
    writingWordCount,
    writingTopicTitle: `${selectedTopic.category}: ${selectedTopic.title}`,
    writingSampleSolution: selectedTopic.sampleSolution ?? '',
    writingCriteriaChecked,
    writingCriteriaTotal,
    completedAt: new Date().toISOString(),
  };
}

export function countAnsweredObjectiveItems(
  exam: TelcSimExamSet,
  answers: TelcSimAnswers
): { answered: number; total: number } {
  const lv1Answered = exam.lv1.texts.filter((t) => Boolean(answers.lv1[t.id])).length;
  const lv2Answered = exam.lv2.questions.filter((q) => Boolean(answers.lv2[q.id])).length;
  const lv3Answered = exam.lv3.situations.filter((s) => Boolean(answers.lv3[s.id])).length;
  const sb1Answered = exam.sb1.gaps.filter((g) => Boolean(answers.sb1[g.id])).length;
  const sb2Answered = exam.sb2.gaps.filter((g) => Boolean(answers.sb2[g.id])).length;

  const total =
    exam.lv1.texts.length +
    exam.lv2.questions.length +
    exam.lv3.situations.length +
    exam.sb1.gaps.length +
    exam.sb2.gaps.length;

  return {
    answered: lv1Answered + lv2Answered + lv3Answered + sb1Answered + sb2Answered,
    total,
  };
}

export interface TelcValidationResult {
  valid: boolean;
  errors: string[];
  exam?: TelcSimExamSet;
}

/**
 * Validates raw JSON or form-built telc exam sets before saving.
 * Enforces authentic telc item counts (LV1=5 texts/10 headings, LV2=5 questions,
 * LV3=10 ads + 12 situations for B1 / 10 situations for B2, SB1=10 gaps, SB2=10 gaps/15 words, SA=2 topics).
 */
export function validateTelcSimExamJson(raw: unknown): TelcValidationResult {
  const errors: string[] = [];
  if (!raw || typeof raw !== 'object') {
    return { valid: false, errors: ['Die Eingabe muss ein gültiges JSON-Objekt sein.'] };
  }

  const obj = raw as Record<string, unknown>;
  const title = typeof obj.title === 'string' ? obj.title.trim() : '';
  const level = obj.level === 'B1' || obj.level === 'B2' ? obj.level : null;

  if (title.length < 3) errors.push('Titel muss mindestens 3 Zeichen lang sein.');
  if (!level) errors.push('Niveau muss entweder "B1" oder "B2" sein.');

  const expectedLv3Count = level === 'B1' ? 12 : 10;

  // Validate LV1
  const lv1 = obj.lv1 as Record<string, unknown> | undefined;
  if (!lv1 || !Array.isArray(lv1.headings) || lv1.headings.length !== 10) {
    errors.push('Leseverstehen Teil 1 benötigt genau 10 Überschriften (A–J).');
  }
  if (!lv1 || !Array.isArray(lv1.texts) || lv1.texts.length !== 5) {
    errors.push('Leseverstehen Teil 1 benötigt genau 5 Kurztexte (1–5).');
  } else if (Array.isArray(lv1.headings)) {
    const validHeadingLetters = new Set(
      lv1.headings.map((h: Record<string, unknown>) => String(h.letter ?? '').toUpperCase())
    );
    lv1.texts.forEach((t: Record<string, unknown>, idx: number) => {
      const correct = String(t.correctHeading ?? '').toUpperCase();
      if (!validHeadingLetters.has(correct)) {
        errors.push(`LV Teil 1, Text ${idx + 1}: Lösung "${correct}" existiert nicht in den Überschriften A–J.`);
      }
      if (!String(t.text ?? '').trim()) {
        errors.push(`LV Teil 1, Text ${idx + 1}: Textinhalt darf nicht leer sein.`);
      }
    });
  }

  // Validate LV2
  const lv2 = obj.lv2 as Record<string, unknown> | undefined;
  if (!lv2 || !Array.isArray(lv2.paragraphs) || lv2.paragraphs.length < 1) {
    errors.push('Leseverstehen Teil 2 benötigt mindestens einen Textabsatz.');
  }
  if (!lv2 || !Array.isArray(lv2.questions) || lv2.questions.length !== 5) {
    errors.push('Leseverstehen Teil 2 benötigt genau 5 Multiple-Choice-Fragen (a, b, c).');
  } else {
    lv2.questions.forEach((q: Record<string, unknown>, idx: number) => {
      const c = String(q.correctOption ?? '');
      if (!['a', 'b', 'c'].includes(c)) {
        errors.push(`LV Teil 2, Frage ${idx + 1}: Lösung muss "a", "b" oder "c" sein.`);
      }
    });
  }

  // Validate LV3
  const lv3 = obj.lv3 as Record<string, unknown> | undefined;
  if (!lv3 || !Array.isArray(lv3.ads) || lv3.ads.length < 10 || lv3.ads.length > 12) {
    errors.push('Leseverstehen Teil 3 benötigt 10 bis 12 Anzeigen/Info-Texte (A–J oder A–L).');
  }
  if (!lv3 || !Array.isArray(lv3.situations) || lv3.situations.length !== expectedLv3Count) {
    errors.push(
      `Leseverstehen Teil 3 für ${level ?? 'B1/B2'} benötigt genau ${expectedLv3Count} Situationen.`
    );
  } else if (Array.isArray(lv3.ads)) {
    const validAds = new Set([
      ...lv3.ads.map((a: Record<string, unknown>) => String(a.letter ?? '').toUpperCase()),
      'X',
    ]);
    lv3.situations.forEach((s: Record<string, unknown>, idx: number) => {
      const correct = String(s.correctAd ?? '').toUpperCase();
      if (!validAds.has(correct)) {
        errors.push(`LV Teil 3, Situation ${idx + 1}: Lösung "${correct}" muss zu den Anzeigen oder X passen.`);
      }
    });
  }

  // Validate SB1
  const sb1 = obj.sb1 as Record<string, unknown> | undefined;
  if (!sb1 || typeof sb1.textTemplate !== 'string' || !sb1.textTemplate.trim()) {
    errors.push('Sprachbausteine Teil 1 benötigt einen Lückentext mit Platzhaltern {{1}} bis {{10}}.');
  }
  if (!sb1 || !Array.isArray(sb1.gaps) || sb1.gaps.length !== 10) {
    errors.push('Sprachbausteine Teil 1 benötigt genau 10 Lücken (1–10).');
  } else {
    sb1.gaps.forEach((g: Record<string, unknown>, idx: number) => {
      const c = String(g.correctOption ?? '');
      if (!['a', 'b', 'c'].includes(c)) {
        errors.push(`SB Teil 1, Lücke ${idx + 1}: Lösung muss "a", "b" oder "c" sein.`);
      }
    });
  }

  // Validate SB2
  const sb2 = obj.sb2 as Record<string, unknown> | undefined;
  if (!sb2 || !Array.isArray(sb2.wordBank) || sb2.wordBank.length !== 15) {
    errors.push('Sprachbausteine Teil 2 benötigt genau 15 Wörter im Wortkasten (A–O).');
  }
  if (!sb2 || !Array.isArray(sb2.gaps) || sb2.gaps.length !== 10) {
    errors.push('Sprachbausteine Teil 2 benötigt genau 10 Lücken (1–10).');
  } else if (Array.isArray(sb2.wordBank)) {
    const validLetters = new Set(
      sb2.wordBank.map((w: Record<string, unknown>) => String(w.letter ?? '').toUpperCase())
    );
    sb2.gaps.forEach((g: Record<string, unknown>, idx: number) => {
      const c = String(g.correctLetter ?? '').toUpperCase();
      if (!validLetters.has(c)) {
        errors.push(`SB Teil 2, Lücke ${idx + 1}: Lösung "${c}" ist nicht im Wortkasten A–O vorhanden.`);
      }
    });
  }

  // Validate SA
  const sa = obj.sa as Record<string, unknown> | undefined;
  if (!sa || !Array.isArray(sa.topics) || sa.topics.length !== 2) {
    errors.push('Schriftlicher Ausdruck benötigt genau 2 Wahlthemen (Thema A und Thema B).');
  }

  if (errors.length > 0 || !level) {
    return { valid: false, errors };
  }

  const sanitizedId =
    typeof obj.id === 'string' && obj.id.trim().length >= 3
      ? obj.id.trim()
      : `telc-custom-${level.toLowerCase()}-${Date.now()}`;

  const exam: TelcSimExamSet = {
    ...(obj as unknown as TelcSimExamSet),
    id: sanitizedId,
    title,
    level,
    durationMinutes:
      typeof obj.durationMinutes === 'number' && obj.durationMinutes > 0
        ? obj.durationMinutes
        : 90,
    isBuiltIn: false,
    createdAt: typeof obj.createdAt === 'string' ? obj.createdAt : new Date().toISOString(),
  };

  return { valid: true, errors: [], exam };
}

/**
 * Pure deterministic evaluator for telc Hörverstehen tasks (Teil 1, 2 & 3).
 * Pass threshold follows the official telc 60% rule.
 */
export function evaluateTelcListening(
  tasks: readonly TelcListeningTask[],
  answers: Record<string, string>
): TelcListeningEvaluation {
  const items: TelcListeningItemReview[] = tasks.map((task) => {
    const chosenKey = answers[task.id] ? answers[task.id].trim() : null;
    const isCorrect =
      chosenKey !== null && chosenKey.toLowerCase() === task.correctKey.trim().toLowerCase();
    const chosenOpt = task.options.find(
      (opt) => chosenKey !== null && opt.key.toLowerCase() === chosenKey.toLowerCase()
    );
    const correctOpt = task.options.find(
      (opt) => opt.key.toLowerCase() === task.correctKey.toLowerCase()
    );

    return {
      taskId: task.id,
      numberLabel: task.numberLabel,
      title: task.title,
      chosenKey,
      chosenLabel: chosenOpt ? `${chosenOpt.key}) ${chosenOpt.label}` : 'Nicht beantwortet',
      correctKey: task.correctKey,
      correctLabel: correctOpt ? `${correctOpt.key}) ${correctOpt.label}` : task.correctKey,
      isCorrect,
      earnedPoints: isCorrect ? task.points : 0,
      maxPoints: task.points,
      explanation: task.explanation,
    };
  });

  const correctCount = items.filter((item) => item.isCorrect).length;
  const totalCount = items.length;
  const earnedPoints = roundPoints(items.reduce((sum, item) => sum + item.earnedPoints, 0));
  const maxPoints = roundPoints(items.reduce((sum, item) => sum + item.maxPoints, 0));
  const percentage = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 1000) / 10 : 0;
  const passed = maxPoints > 0 && percentage >= 60;

  return {
    items,
    correctCount,
    totalCount,
    earnedPoints,
    maxPoints,
    percentage,
    passed,
  };
}

