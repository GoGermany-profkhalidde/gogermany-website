import type {
  ExamCenterAttemptRecord,
  ExamCenterModelExam,
  ExamCenterQuestion,
  ExamCenterSkill,
  ExamEvaluationVerdict,
  ExamFormatDefinition,
  ExamGradeLabelDe,
  HighlightColor,
  SectionResultSummary,
  StudentExamDashboardStats,
  TextHighlight,
} from '../types/examCenter';
import { filterSkillItemsForProvider } from './examProviderModuleRules';

export const SKILL_LABELS: Record<ExamCenterSkill, { de: string; ar: string }> = {
  lesen: { de: 'Lesen', ar: 'القراءة' },
  sprachbausteine: { de: 'Sprachbausteine', ar: 'تركيب اللغة' },
  hoeren: { de: 'Hören', ar: 'الاستماع' },
  schreiben: { de: 'Schreiben', ar: 'الكتابة' },
  sprechen: { de: 'Sprechen', ar: 'التحدث' },
};

/**
 * Computes the official telc/Goethe/ÖSD grade tier (Bestanden ab 60 %):
 * 90–100%: Sehr gut | 80–89%: Gut | 70–79%: Befriedigend | 60–69%: Ausreichend | <60% or failed rule: Nicht bestanden
 */
export function computeExamGrade(
  passed: boolean,
  overallPercentage: number
): { gradeLabelDe: ExamGradeLabelDe; gradeLabelAr: string } {
  if (!passed || overallPercentage < 60) {
    return { gradeLabelDe: 'Nicht bestanden', gradeLabelAr: 'غير ناجح (أقل من 60%)' };
  }
  if (overallPercentage >= 90) {
    return { gradeLabelDe: 'Sehr gut', gradeLabelAr: 'ممتاز' };
  }
  if (overallPercentage >= 80) {
    return { gradeLabelDe: 'Gut', gradeLabelAr: 'جيد جداً' };
  }
  if (overallPercentage >= 70) {
    return { gradeLabelDe: 'Befriedigend', gradeLabelAr: 'جيد' };
  }
  return { gradeLabelDe: 'Ausreichend', gradeLabelAr: 'مقبول (ناجح)' };
}

/**
 * Returns concise French & Moroccan Darija grammar/vocabulary trap notes for any exam question.
 * Uses bespoke notes when authored on the question, and falls back deterministically to structured
 * trap summaries derived from the question's grammar rule and difficult words.
 */
export function resolveMultilingualTrapNote(question: ExamCenterQuestion): {
  fr: string;
  darija: string;
} {
  const expl = question.explanation;
  const correctOpt = question.options.find(
    (o) => o.key.toLowerCase() === question.correctKey.toLowerCase()
  );
  const answerLabel = correctOpt
    ? `${correctOpt.key.toUpperCase()}) ${correctOpt.label}`
    : question.correctKey.toUpperCase();
  const keyWords = expl.difficultWords
    .slice(0, 2)
    .map((w) => `${w.word} (${w.ar})`)
    .join(' · ');

  const fr =
    expl.trapNoteFr?.trim() ||
    `Réponse exacte : ${answerLabel}. Point clé : ${expl.grammarRuleDe} Attention au piège : ${expl.typicalMistakeDe}`;

  const darija =
    expl.trapNoteDarija?.trim() ||
    `الجواب الصحيح هو ${answerLabel}. رد البال للفخ فهاد السؤال: ${expl.typicalMistakeAr}${keyWords ? ` — كلمات مفتاحية: ${keyWords}.` : ''}`;

  return { fr, darija };
}

export interface TenPointExplanationSummary {
  correctAnswerLabel: string;
  evidenceQuote: string;
  reasonCorrectDe: string;
  reasonCorrectAr: string;
  whyOthersWrongDe: string;
  whyOthersWrongAr: string;
  synonymsDe: string;
  synonymsAr: string;
  grammarRuleDe: string;
  grammarRuleAr: string;
  difficultWords: ExamCenterQuestion['explanation']['difficultWords'];
  typicalMistakeDe: string;
  typicalMistakeAr: string;
  timeTipDe: string;
  timeTipAr: string;
  studyTipDe: string;
  studyTipAr: string;
}

/**
 * Resolves all 10 pedagogical explanation points (DE + AR) for every exam question,
 * providing deterministic bilingual fallbacks for synonyms and time-management tips
 * when an exam item only specifies core explanation fields.
 */
export function resolveTenPointExplanation(
  question: ExamCenterQuestion
): TenPointExplanationSummary {
  const expl = question.explanation;
  const correctOpt = question.options.find(
    (o) => o.key.toLowerCase() === question.correctKey.toLowerCase()
  );
  const correctAnswerLabel = correctOpt
    ? `${correctOpt.key.toUpperCase()}) ${correctOpt.label}`
    : question.correctKey.toUpperCase();

  const fallbackSynonymsDe =
    expl.difficultWords.length > 0
      ? expl.difficultWords
          .slice(0, 2)
          .map((w) => `${w.word} ↔ ${w.de}`)
          .join(' · ')
      : `Achte auf Paraphrasen zur Kernstelle „${expl.evidenceQuote.slice(0, 60)}“ im Text.`;

  const fallbackSynonymsAr =
    expl.difficultWords.length > 0
      ? expl.difficultWords
          .slice(0, 2)
          .map((w) => `${w.word} = ${w.ar}`)
          .join(' · ')
      : 'انتبه لإعادة الصياغة والمرادفات بين نص الامتحان وصياغة السؤال.';

  const timeByType: Record<ExamCenterQuestion['type'], { de: string; ar: string }> = {
    'richtig-falsch': {
      de: 'Prüfe Richtig/Falsch-Aussagen gezielt auf Verneinungen (kein, nicht, kaum) und Zeitangaben (max. 90 Sek. pro Aussage).',
      ar: 'تحقق في أسئلة صح/خطأ من أدوات النفي والأرقام والمواعيد (90 ثانية كحد أقصى للعبارة).',
    },
    'multiple-choice': {
      de: 'Lies zuerst die Frage, streiche offensichtliche Distraktoren und bestätige deine Wahl an genau einer Textstelle (ca. 2 Min.).',
      ar: 'اقرأ السؤال أولاً ثم استبعد الخيارات الخاطئة وأكد إجابتك بجملة واحدة من النص (دقيقتان تقريباً).',
    },
    zuordnung: {
      de: 'Notiere Schlüsselwörter pro Person/Situation und streiche bereits zugeordnete Texte sofort durch.',
      ar: 'دوّن الكلمات المفتاحية لكل شخص واشطب النصوص التي تم ربطها فوراً لتوفير الوقت.',
    },
    lueckentext: {
      de: 'Prüfe bei Sprachbausteinen zuerst Präposition/Kasus und Verbstellung am Satzende – max. 45 Sekunden pro Lücke.',
      ar: 'في أسئلة الفراغات افحص أولاً حرف الجر والحالة الإعرابية وموقع الفعل (45 ثانية كحد أقصى لكل فراغ).',
    },
  };

  const fallbackTime = timeByType[question.type] || timeByType['multiple-choice'];

  return {
    correctAnswerLabel,
    evidenceQuote: expl.evidenceQuote,
    reasonCorrectDe: expl.reasonCorrectDe,
    reasonCorrectAr: expl.reasonCorrectAr,
    whyOthersWrongDe: expl.whyOthersWrongDe,
    whyOthersWrongAr: expl.whyOthersWrongAr,
    synonymsDe: expl.synonymsDe?.trim() || fallbackSynonymsDe,
    synonymsAr: expl.synonymsAr?.trim() || fallbackSynonymsAr,
    grammarRuleDe: expl.grammarRuleDe,
    grammarRuleAr: expl.grammarRuleAr,
    difficultWords: expl.difficultWords,
    typicalMistakeDe: expl.typicalMistakeDe,
    typicalMistakeAr: expl.typicalMistakeAr,
    timeTipDe: expl.timeTipDe?.trim() || fallbackTime.de,
    timeTipAr: expl.timeTipAr?.trim() || fallbackTime.ar,
    studyTipDe: expl.studyTipDe,
    studyTipAr: expl.studyTipAr,
  };
}

/**
 * Normalizes a text snippet for robust evidence matching inside reading/transcript passages.
 */
function normalizeForSearch(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

export interface TextSegment {
  text: string;
  start: number;
  end: number;
  highlightColor?: HighlightColor;
  highlightId?: string;
  evidenceQuestionNumbers: number[];
}

/**
 * Finds exact character ranges of an evidence quote inside a paragraph (case-insensitive fallback).
 */
export function findQuoteRangeInText(
  paragraph: string,
  quote: string
): { start: number; end: number } | null {
  const trimmed = quote.trim();
  if (!trimmed || trimmed.length < 4) return null;

  const directIdx = paragraph.indexOf(trimmed);
  if (directIdx !== -1) {
    return { start: directIdx, end: directIdx + trimmed.length };
  }

  const lowerPara = paragraph.toLowerCase();
  const lowerQuote = trimmed.toLowerCase();
  const ciIdx = lowerPara.indexOf(lowerQuote);
  if (ciIdx !== -1) {
    return { start: ciIdx, end: ciIdx + trimmed.length };
  }

  // Fallback: match the longest core clause (e.g. if quote contains ellipsis or slight punctuation diff)
  const cleanTokens = normalizeForSearch(trimmed)
    .split(/[^a-zäöüß0-9]+/i)
    .filter((w) => w.length >= 4);
  if (cleanTokens.length >= 2) {
    const first = lowerPara.indexOf(cleanTokens[0]);
    const last = lowerPara.indexOf(cleanTokens[cleanTokens.length - 1], Math.max(0, first));
    if (first !== -1 && last !== -1 && last - first <= 260) {
      return { start: first, end: last + cleanTokens[cleanTokens.length - 1].length };
    }
  }

  return null;
}

/**
 * Splits a single paragraph into non-overlapping styled segments combining student highlights
 * and post-grading evidence highlights for each question.
 */
export function buildAnnotatedTextSegments(
  paragraph: string,
  paragraphGlobalOffset: number,
  studentHighlights: TextHighlight[],
  evidenceAnnotations: { questionNumber: number; quote: string }[]
): TextSegment[] {
  const len = paragraph.length;
  if (len === 0) return [];

  const boundaries = new Set<number>([0, len]);

  const localHighlights = studentHighlights
    .map((h) => ({
      id: h.id,
      color: h.color,
      start: Math.max(0, h.start - paragraphGlobalOffset),
      end: Math.min(len, h.end - paragraphGlobalOffset),
    }))
    .filter((h) => h.end > h.start);

  for (const h of localHighlights) {
    boundaries.add(h.start);
    boundaries.add(h.end);
  }

  const localEvidence: { questionNumber: number; start: number; end: number }[] = [];
  for (const ev of evidenceAnnotations) {
    const range = findQuoteRangeInText(paragraph, ev.quote);
    if (range) {
      localEvidence.push({ questionNumber: ev.questionNumber, ...range });
      boundaries.add(range.start);
      boundaries.add(range.end);
    }
  }

  const sorted = Array.from(boundaries).sort((a, b) => a - b);
  const segments: TextSegment[] = [];

  for (let i = 0; i < sorted.length - 1; i++) {
    const start = sorted[i];
    const end = sorted[i + 1];
    if (end <= start) continue;

    // Latest student highlight wins if overlapping
    let activeHighlight: { id: string; color: HighlightColor } | undefined;
    for (const h of localHighlights) {
      if (h.start <= start && h.end >= end) {
        activeHighlight = { id: h.id, color: h.color };
      }
    }

    const qNums = Array.from(
      new Set(
        localEvidence
          .filter((ev) => ev.start <= start && ev.end >= end)
          .map((ev) => ev.questionNumber)
      )
    ).sort((a, b) => a - b);

    segments.push({
      text: paragraph.slice(start, end),
      start: paragraphGlobalOffset + start,
      end: paragraphGlobalOffset + end,
      highlightColor: activeHighlight?.color,
      highlightId: activeHighlight?.id,
      evidenceQuestionNumbers: qNums,
    });
  }

  return segments;
}

/**
 * Adds a highlight cleanly, trimming or deduplicating identical ranges.
 */
export function addTextHighlight(
  existing: TextHighlight[],
  candidate: Omit<TextHighlight, 'id'>
): TextHighlight[] {
  const start = Math.min(candidate.start, candidate.end);
  const end = Math.max(candidate.start, candidate.end);
  const trimmedText = candidate.text.trim();
  if (end <= start || trimmedText.length < 2) return existing;

  // Replace exact same span if re-colored
  const filtered = existing.filter(
    (h) => !(h.passageId === candidate.passageId && h.start === start && h.end === end)
  );

  const id = `hl_${candidate.passageId}_${start}_${end}_${Date.now().toString(36)}`;
  return [
    ...filtered.slice(-79), // keep bounded max 80 highlights per exam
    {
      id,
      passageId: candidate.passageId,
      start,
      end,
      text: trimmedText.slice(0, 400),
      color: candidate.color,
    },
  ];
}

export function removeTextHighlight(
  existing: TextHighlight[],
  highlightId: string
): TextHighlight[] {
  return existing.filter((h) => h.id !== highlightId);
}

/**
 * Evaluates all sections of an exam (auto-graded Lesen/Sprachbausteine/Hören + optional AI Writing/Speaking %)
 * strictly according to the official provider's scoring model (Goethe modular 60%, telc dual 60%, ÖSD 2/4-module 60%).
 */
export function evaluateExamSubmission(params: {
  exam: ExamCenterModelExam;
  format: ExamFormatDefinition;
  answers: Record<string, string>; // questionId -> selected option key
  writingScorePercent?: number | null; // 0-100 from AI evaluation
  speakingScorePercent?: number | null; // 0-100 from AI evaluation
}): ExamEvaluationVerdict {
  const { exam, format, answers, writingScorePercent, speakingScorePercent } = params;

  const sectionSummaries: SectionResultSummary[] = [];
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  const wrongQuestionIds: string[] = [];

  const activeExamSections = filterSkillItemsForProvider(exam.provider, exam.sections);

  for (const section of activeExamSections) {
    if (section.skill === 'schreiben') {
      const pct =
        typeof writingScorePercent === 'number' && Number.isFinite(writingScorePercent)
          ? Math.max(0, Math.min(100, Math.round(writingScorePercent)))
          : 0;
      const earned = Math.round((pct / 100) * section.maxPoints);
      sectionSummaries.push({
        skill: 'schreiben',
        earnedPoints: earned,
        maxPoints: section.maxPoints,
        percentage: pct,
        correctCount: pct >= 60 ? 1 : 0,
        totalAutoGraded: 0,
        passed: pct >= 60,
      });
      continue;
    }

    if (section.skill === 'sprechen') {
      const pct =
        typeof speakingScorePercent === 'number' && Number.isFinite(speakingScorePercent)
          ? Math.max(0, Math.min(100, Math.round(speakingScorePercent)))
          : 0;
      const earned = Math.round((pct / 100) * section.maxPoints);
      sectionSummaries.push({
        skill: 'sprechen',
        earnedPoints: earned,
        maxPoints: section.maxPoints,
        percentage: pct,
        correctCount: pct >= 60 ? 1 : 0,
        totalAutoGraded: 0,
        passed: pct >= 60,
      });
      continue;
    }

    const questions: ExamCenterQuestion[] = section.questions ?? [];
    let secEarnedRaw = 0;
    let secMaxRaw = 0;
    let secCorrect = 0;

    for (const q of questions) {
      secMaxRaw += q.points;
      const userAnswer = (answers[q.id] ?? '').trim().toLowerCase();
      const expected = q.correctKey.trim().toLowerCase();
      if (!userAnswer) {
        unansweredCount += 1;
        wrongQuestionIds.push(q.id);
      } else if (userAnswer === expected) {
        secEarnedRaw += q.points;
        secCorrect += 1;
        correctCount += 1;
      } else {
        wrongCount += 1;
        wrongQuestionIds.push(q.id);
      }
    }

    const pct = secMaxRaw > 0 ? Math.round((secEarnedRaw / secMaxRaw) * 100) : 0;
    const scaledEarned = Math.round((pct / 100) * section.maxPoints);
    sectionSummaries.push({
      skill: section.skill,
      earnedPoints: scaledEarned,
      maxPoints: section.maxPoints,
      percentage: pct,
      correctCount: secCorrect,
      totalAutoGraded: questions.length,
      passed: pct >= 60,
    });
  }

  // Evaluate only completed/present sections for auto-graded pass checks if writing/speaking wasn't submitted yet
  const evaluatedSections = sectionSummaries.filter((s) => {
    if (s.skill === 'schreiben') return typeof writingScorePercent === 'number';
    if (s.skill === 'sprechen') return typeof speakingScorePercent === 'number';
    return true;
  });

  const activeSections = evaluatedSections.length > 0 ? evaluatedSections : sectionSummaries;
  const totalEarned = activeSections.reduce((sum, s) => sum + s.earnedPoints, 0);
  const totalMax = activeSections.reduce((sum, s) => sum + s.maxPoints, 0);
  const overallPercentage = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;

  let passed = false;
  let ruleAppliedDe = format.passingSummaryDe;
  let ruleAppliedAr = format.passingSummaryAr;

  if (format.scoringModel === 'modular-4') {
    // Goethe B1–C2 & ÖSD B1/C2: every attempted module must reach >= 60% independently
    passed = activeSections.every((s) => s.percentage >= 60);
    ruleAppliedDe = `${format.shortName} (Modular): Jedes abgelegte Modul muss einzeln mind. 60 % erreichen.`;
    ruleAppliedAr = `${format.shortName} (نظام الوحدات): يجب تحقيق 60% على الأقل في كل وحدة على حدة.`;
  } else if (format.scoringModel === 'dual-schriftlich-muendlich' || format.scoringModel === 'scaled-dual') {
    // telc B1–C2 & ÖSD A1/A2/B2/C1: Written parts combined >= 60% AND Oral >= 60% (when oral attempted)
    const written = activeSections.filter((s) => s.skill !== 'sprechen');
    const oral = activeSections.find((s) => s.skill === 'sprechen');
    const writtenEarned = written.reduce((sum, s) => sum + s.earnedPoints, 0);
    const writtenMax = written.reduce((sum, s) => sum + s.maxPoints, 0);
    const writtenPct = writtenMax > 0 ? Math.round((writtenEarned / writtenMax) * 100) : 0;
    const writtenPassed = writtenMax === 0 || writtenPct >= 60;
    const oralPassed = !oral || oral.percentage >= 60;
    passed = writtenPassed && oralPassed;
    ruleAppliedDe = `${format.shortName}: Schriftlicher Teil (${writtenPct} %) und mündlicher Teil werden getrennt ab 60 % gewertet.`;
    ruleAppliedAr = `${format.shortName}: يُقيّم القسم الكتابي (${writtenPct}%) والقسم الشفوي بشكل منفصل ابتداءً من 60%.`;
  } else {
    // Goethe A1/A2, telc A1/A2: Compact total >= 60%
    passed = overallPercentage >= 60;
  }

  const { gradeLabelDe, gradeLabelAr } = computeExamGrade(passed, overallPercentage);

  const verdictLabelDe = passed
    ? gradeLabelDe === 'Ausreichend'
      ? 'Ausreichend (Bestanden)'
      : `${gradeLabelDe} bestanden`
    : 'Nicht bestanden (unter 60 %)';

  const verdictLabelAr = passed
    ? overallPercentage >= 90
      ? 'ناجح بتقدير ممتاز'
      : overallPercentage >= 80
        ? 'ناجح بتقدير جيد جداً'
        : overallPercentage >= 70
          ? 'ناجح بتقدير جيد'
          : 'ناجح بتقدير مقبول'
    : 'لم يجتز بعد (أقل من 60%)';

  return {
    totalEarned,
    totalMax,
    overallPercentage,
    passed,
    gradeLabelDe,
    gradeLabelAr,
    verdictLabelDe,
    verdictLabelAr,
    ruleAppliedDe,
    ruleAppliedAr,
    sectionSummaries,
    correctCount,
    wrongCount,
    unansweredCount,
    wrongQuestionIds,
  };
}

/**
 * Computes personal student dashboard statistics and generates an error-driven study plan.
 */
export function computeStudentExamDashboard(
  attempts: ExamCenterAttemptRecord[]
): StudentExamDashboardStats {
  const totalAttempts = attempts.length;
  const passedAttempts = attempts.filter((a) => a.passed).length;
  const passRatePercent =
    totalAttempts > 0 ? Math.round((passedAttempts / totalAttempts) * 100) : 0;

  const totalCorrectAnswers = attempts.reduce((sum, a) => sum + a.correctCount, 0);
  const totalWrongAnswers = attempts.reduce((sum, a) => sum + a.wrongCount, 0);
  const totalSeconds = attempts.reduce((sum, a) => sum + a.durationSeconds, 0);
  const averageDurationMinutes =
    totalAttempts > 0 ? Math.max(1, Math.round(totalSeconds / totalAttempts / 60)) : 0;

  const seenExamCounts = new Map<string, number>();
  for (const a of attempts) {
    seenExamCounts.set(a.examId, (seenExamCounts.get(a.examId) ?? 0) + 1);
  }
  const repeatedExamsCount = Array.from(seenExamCounts.values()).filter((c) => c > 1).length;

  const skills: ExamCenterSkill[] = [
    'lesen',
    'sprachbausteine',
    'hoeren',
    'schreiben',
    'sprechen',
  ];

  const skillAverages: Record<ExamCenterSkill, number | null> = {
    lesen: null,
    sprachbausteine: null,
    hoeren: null,
    schreiben: null,
    sprechen: null,
  };

  for (const sk of skills) {
    const vals = attempts
      .map((a) => a.sectionScores[sk])
      .filter((v): v is number => typeof v === 'number' && Number.isFinite(v));
    if (vals.length > 0) {
      skillAverages[sk] = Math.round(vals.reduce((s, n) => s + n, 0) / vals.length);
    }
  }

  const ranked = skills
    .filter((sk) => skillAverages[sk] !== null)
    .map((sk) => ({ skill: sk, average: skillAverages[sk] as number }))
    .sort((a, b) => a.average - b.average);

  const weakestSkills = ranked.filter((r) => r.average < 75).slice(0, 3);
  const strongestSkills = [...ranked].reverse().filter((r) => r.average >= 70).slice(0, 3);

  const studyPlanSteps: StudentExamDashboardStats['studyPlanSteps'] = [];

  for (const w of weakestSkills) {
    const label = SKILL_LABELS[w.skill];
    const priority = w.average < 60 ? 'Hoch' : 'Mittel';
    const adviceMap: Record<
      ExamCenterSkill,
      { actionDe: string; actionAr: string }
    > = {
      lesen: {
        actionDe: 'Markiere Schlüsselwörter und Signalwörter (jedoch, obwohl, keineswegs) direkt im Text und prüfe danach jede Textstelle.',
        actionAr: 'ظلّل الكلمات المفتاحية وروابط التضاد داخل النص ثم راجع موضع الإجابة بعد التصحيح.',
      },
      sprachbausteine: {
        actionDe: 'Wiederhole Konnektoren, Präpositionen mit Kasus sowie Verb-Nomen-Verbindungen im Trainingsmodus.',
        actionAr: 'راجع الروابط وحروف الجر مع الحالات الإعرابية في وضع التدريب الفوري.',
      },
      hoeren: {
        actionDe: 'Lies alle Aussagen vor dem Abspielen genau und arbeite danach mit dem freigeschalteten Hörtext-Transkript.',
        actionAr: 'اقرأ العبارات بدقة قبل تشغيل الصوت ثم راجع النص السمعي بعد التصحيح.',
      },
      schreiben: {
        actionDe: 'Schreibe gezielt zu allen Leitpunkten, nutze klare Absätze und prüfe deinen Text mit der KI-Korrektur.',
        actionAr: 'غطِّ جميع النقاط المطلوبة بفقرات واضحة واستفد من التصحيح بالذكاء الاصطناعي.',
      },
      sprechen: {
        actionDe: 'Nimm kurze Antworten per Mikrofon auf, höre dich selbst ab und trainiere Redemittel mit dem KI-Prüfer.',
        actionAr: 'سجّل إجاباتك بالميكروفون واستمع لتسجيلك وتدرّب على العبارات مع الممتحن الذكي.',
      },
    };
    studyPlanSteps.push({
      priority,
      skill: w.skill,
      titleDe: `${label.de} gezielt stärken (aktuell Ø ${w.average} %)`,
      titleAr: `تقوية مهارة ${label.ar} (المتوسط الحالي ${w.average}%)`,
      actionDe: adviceMap[w.skill].actionDe,
      actionAr: adviceMap[w.skill].actionAr,
    });
  }

  if (studyPlanSteps.length === 0) {
    studyPlanSteps.push({
      priority: 'Festigen',
      skill: 'lesen',
      titleDe: 'Erste vollständige Modellprüfung im Prüfungsmodus starten',
      titleAr: 'ابدأ أول امتحان نموذجي كامل في وضع المحاكاة الواقعية',
      actionDe: 'Wähle dein Zielniveau (A1–C2) und deinen Prüfungsanbieter (Goethe, telc oder ÖSD), um deinen persönlichen Lernplan auf Basis realer Ergebnisse zu erstellen.',
      actionAr: 'اختر مستواك المستهدف (A1–C2) والجهة (غوته أو telc أو ÖSD) لبناء خطة تعلم شخصية مبنية على نتائجك.',
    });
  }

  return {
    totalAttempts,
    passedAttempts,
    passRatePercent,
    totalCorrectAnswers,
    totalWrongAnswers,
    averageDurationMinutes,
    repeatedExamsCount,
    skillAverages,
    weakestSkills,
    strongestSkills,
    studyPlanSteps,
  };
}
