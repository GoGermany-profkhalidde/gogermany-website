import type {
  TelcA2OfficialAnswerState,
  TelcA2OfficialScoreSummary,
  TelcA2OfficialSet,
} from '../types/telcA2Official';

export interface TextHighlightSegment {
  text: string;
  highlighted: boolean;
  questionNumbers: number[];
}

export function createEmptyTelcA2AnswerState(): TelcA2OfficialAnswerState {
  return {
    hoerenT1: {},
    hoerenT2: {},
    hoerenT3: {},
    lesenT1: {},
    lesenT2: {},
    lesenT3: {},
    schreibenT1: {},
    schreibenT2Draft: '',
    schreibenT2Checklist: [false, false, false],
    sprechenSelfScore: 0,
  };
}

/**
 * Access gating: Set 01 is free for guests; Set 02–20 require approved login or admin.
 */
export function canOpenTelcA2OfficialSet(
  setNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (isAdmin || hasFullAccess) return true;
  return setNumber === 1;
}

/**
 * Picks a random official telc Deutsch A2 set from the full collection (e.g. Set 01–20),
 * avoiding immediate repetition of the currently active set when possible.
 */
export function pickRandomTelcA2OfficialSet(
  sets: readonly TelcA2OfficialSet[],
  excludeId: string | null = null,
  rng: () => number = Math.random
): TelcA2OfficialSet | null {
  if (sets.length === 0) return null;
  const pool =
    excludeId && sets.length > 1 ? sets.filter((set) => set.id !== excludeId) : sets;
  const normalized = Math.max(0, Math.min(0.999999, rng()));
  const index = Math.floor(normalized * pool.length);
  return pool[index] ?? pool[0] ?? null;
}

/**
 * Normalizes German text answers (case, whitespace, euro symbols, trailing punctuation,
 * umlaut alternatives, and time/price separators) for fair A2 gap validation.
 */
export function normalizeGermanA2Input(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/€|eur|euro/g, '')
    .replace(/uhr/g, '')
    .replace(/\s+/g, ' ')
    .replace(/^[.,;:!?\-–]+|[.,;:!?\-–]+$/g, '')
    .replace(/\s*,\s*/g, ',')
    .trim();
}

export function isAcceptedA2GapAnswer(
  acceptedAnswers: readonly string[],
  userValue: string | undefined
): boolean {
  const norm = normalizeGermanA2Input(userValue ?? '');
  if (!norm) return false;
  return acceptedAnswers.some((candidate) => normalizeGermanA2Input(candidate) === norm);
}

export function countTelcA2Words(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter((token) => /[A-Za-zÄÖÜäöüß0-9]/.test(token)).length;
}

export function canPlayAudioTrack(playCount: number, maxPlays: number): boolean {
  return playCount < maxPlays;
}

export function evaluateTelcA2WritingPart2(
  draft: string,
  checklist: readonly [boolean, boolean, boolean],
  targetRange: readonly [number, number]
): {
  wordCount: number;
  inTargetRange: boolean;
  checkedPointsCount: number;
  estimatedPoints: number; // 0..10
  feedbackDe: string;
  feedbackAr: string;
} {
  const wordCount = countTelcA2Words(draft);
  const checkedPointsCount = checklist.filter(Boolean).length;
  const [minWords, maxWords] = targetRange;

  if (wordCount === 0) {
    return {
      wordCount: 0,
      inTargetRange: false,
      checkedPointsCount,
      estimatedPoints: 0,
      feedbackDe: `Schreiben Sie eine kurze Nachricht (ca. ${minWords}–${maxWords} Wörter) zu allen 3 Inhaltspunkten.`,
      feedbackAr: `اكتب رسالة قصيرة (حوالي ${minWords}–${maxWords} كلمة) تغطي النقاط الثلاث المطلوبة.`,
    };
  }

  const lower = draft.toLowerCase();
  const hasGreeting = /(hallo|liebe|lieber|sehr geehrte|guten tag|hi )/i.test(lower);
  const hasClosing = /(grüße|gruß|bis bald|viele grüße|herzliche grüße|freundlichen grüßen|dein|deine|danke)/i.test(lower);

  let points = 0;
  // Content points (up to 6 points: 2 per point checked or implied by length)
  const effectivePoints = Math.max(
    checkedPointsCount,
    wordCount >= minWords ? 2 : wordCount >= 18 ? 1 : 0
  );
  points += Math.min(6, effectivePoints * 2);

  // Communicative design (greeting + closing: up to 2 points)
  if (hasGreeting) points += 1;
  if (hasClosing) points += 1;

  // Target length appropriateness (up to 2 points)
  if (wordCount >= minWords) {
    points += 2;
  } else if (wordCount >= Math.round(minWords * 0.7)) {
    points += 1;
  }

  const clamped = Math.max(0, Math.min(10, points));
  const inTargetRange = wordCount >= minWords && wordCount <= maxWords + 20;

  return {
    wordCount,
    inTargetRange,
    checkedPointsCount,
    estimatedPoints: clamped,
    feedbackDe:
      wordCount >= minWords
        ? `Guter Umfang (${wordCount} Wörter, Ziel: ${minWords}–${maxWords}). Vergleichen Sie Ihren Text mit der Musterlösung auf Deutsch und Arabisch.`
        : `Aktuell ${wordCount} Wörter (Ziel: ca. ${minWords}–${maxWords} Wörter). Ergänzen Sie noch Sätze zu allen 3 Inhaltspunkten.`,
    feedbackAr:
      wordCount >= minWords
        ? `طول مناسب (${wordCount} كلمة، المطلوب ${minWords}–${maxWords}). قارن نصك بالحل النموذجي بالألمانية والعربية.`
        : `لديك حالياً ${wordCount} كلمة (المطلوب حوالي ${minWords}–${maxWords} كلمة). أضف جملاً تغطي النقاط الثلاث.`,
  };
}

export function determineTelcA2Grade(
  percentage: number,
  passed: boolean
): TelcA2OfficialScoreSummary['gradeDe'] {
  if (!passed) return 'Nicht bestanden';
  if (percentage >= 90) return 'Sehr gut';
  if (percentage >= 80) return 'Gut';
  if (percentage >= 70) return 'Befriedigend';
  return 'Ausreichend';
}

export function scoreTelcA2OfficialSet(
  exam: TelcA2OfficialSet,
  state: TelcA2OfficialAnswerState
): TelcA2OfficialScoreSummary {
  const h1 = exam.hoeren.teil1.items.filter((it) =>
    isAcceptedA2GapAnswer(it.acceptedAnswers, state.hoerenT1[it.number])
  ).length;
  const h2 = exam.hoeren.teil2.items.filter(
    (it) => state.hoerenT2[it.number] === it.correctKey
  ).length;
  const h3 = exam.hoeren.teil3.items.filter(
    (it) => state.hoerenT3[it.number] === it.correctKey
  ).length;
  const hoerenEarned = h1 + h2 + h3;

  const l1 = exam.lesen.teil1.items.filter(
    (it) => state.lesenT1[it.number] === it.correctKey
  ).length;
  const l2 = exam.lesen.teil2.items.filter(
    (it) => state.lesenT2[it.number] === it.correctKey
  ).length;
  const l3 = exam.lesen.teil3.items.filter(
    (it) => state.lesenT3[it.number] === it.correctKey
  ).length;
  const lesenEarned = l1 + l2 + l3;

  const s1 = exam.schreiben.teil1.gaps.filter((g) =>
    isAcceptedA2GapAnswer(g.acceptedAnswers, state.schreibenT1[g.number])
  ).length;
  const s2Eval = evaluateTelcA2WritingPart2(
    state.schreibenT2Draft,
    state.schreibenT2Checklist,
    exam.schreiben.teil2.targetWordRange
  );
  const schreibenEarned = s1 + s2Eval.estimatedPoints;

  const sprechenEarned = Math.max(0, Math.min(15, Math.round(state.sprechenSelfScore)));

  const totalPoints = hoerenEarned + lesenEarned + schreibenEarned + sprechenEarned;
  const percentage = Math.round((totalPoints / 60) * 100);
  const passed = totalPoints >= exam.passPoints;

  return {
    hoeren: { earned: hoerenEarned, max: 15, t1: h1, t2: h2, t3: h3 },
    lesen: { earned: lesenEarned, max: 15, t1: l1, t2: l2, t3: l3 },
    schreiben: { earned: schreibenEarned, max: 15, t1: s1, t2: s2Eval.estimatedPoints },
    sprechen: { earned: sprechenEarned, max: 15 },
    totalPoints,
    maxPoints: 60,
    percentage,
    passed,
    gradeDe: determineTelcA2Grade(percentage, passed),
  };
}

/**
 * Safely splits a paragraph into normal and highlighted evidence-quote segments
 * without using dangerouslySetInnerHTML.
 */
export function splitParagraphWithEvidenceHighlights(
  paragraph: string,
  quotes: ReadonlyArray<{ number: number; quote: string }>
): TextHighlightSegment[] {
  if (!paragraph || quotes.length === 0) {
    return [{ text: paragraph, highlighted: false, questionNumbers: [] }];
  }

  const lowerPara = paragraph.toLowerCase();
  const marks: Array<{ start: number; end: number; num: number }> = [];

  for (const q of quotes) {
    const clean = q.quote.trim();
    if (!clean) continue;
    const idx = lowerPara.indexOf(clean.toLowerCase());
    if (idx !== -1) {
      marks.push({ start: idx, end: idx + clean.length, num: q.number });
    }
  }

  if (marks.length === 0) {
    return [{ text: paragraph, highlighted: false, questionNumbers: [] }];
  }

  // Collect all unique boundary points
  const boundarySet = new Set<number>([0, paragraph.length]);
  for (const m of marks) {
    boundarySet.add(m.start);
    boundarySet.add(m.end);
  }
  const boundaries = Array.from(boundarySet).sort((a, b) => a - b);

  const segments: TextHighlightSegment[] = [];
  for (let i = 0; i < boundaries.length - 1; i++) {
    const start = boundaries[i];
    const end = boundaries[i + 1];
    if (end <= start) continue;
    const matchingNums = marks
      .filter((m) => m.start <= start && m.end >= end)
      .map((m) => m.num)
      .sort((a, b) => a - b);
    const uniqueNums = Array.from(new Set(matchingNums));
    segments.push({
      text: paragraph.slice(start, end),
      highlighted: uniqueNums.length > 0,
      questionNumbers: uniqueNums,
    });
  }

  return segments;
}

/**
 * Speaks a sequence of German transcript lines via the browser's native Web Speech API (de-DE).
 */
export function speakGermanLines(
  lines: ReadonlyArray<{ speaker: string; text: string }>,
  rate: 0.85 | 1.0,
  onProgress?: (lineIndex: number) => void,
  onDone?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onDone?.();
    return false;
  }

  window.speechSynthesis.cancel();
  if (lines.length === 0) {
    onDone?.();
    return true;
  }

  const voices = window.speechSynthesis.getVoices();
  const deVoice =
    voices.find((v) => v.lang.toLowerCase() === 'de-de') ??
    voices.find((v) => v.lang.toLowerCase().startsWith('de'));

  let idx = 0;
  const speakNext = () => {
    if (idx >= lines.length) {
      onProgress?.(-1);
      onDone?.();
      return;
    }
    onProgress?.(idx);
    const current = lines[idx];
    const spokenText = current.speaker ? `${current.text}` : current.text;
    const utter = new SpeechSynthesisUtterance(spokenText);
    utter.lang = 'de-DE';
    utter.rate = rate;
    if (deVoice) {
      utter.voice = deVoice;
    }
    utter.onend = () => {
      idx += 1;
      speakNext();
    };
    utter.onerror = () => {
      onProgress?.(-1);
      onDone?.();
    };
    window.speechSynthesis.speak(utter);
  };

  speakNext();
  return true;
}

export function stopGermanSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
