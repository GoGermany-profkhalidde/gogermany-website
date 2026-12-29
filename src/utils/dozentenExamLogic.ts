import type {
  DozentenExamPaper,
  ExamAnswerKeyEntry,
  ExamApiErrorCode,
  ExamGenerationChunkPart,
  ExamInstitute,
  ExamOfficialSpec,
  ExamPrintMode,
  ExamSpeechSegment,
} from '../types/dozentenExam';
import type { DozentenLevel } from '../types/dozentenStudio';
import { normalizeDozentenLevel } from './dozentenStudioLogic';

export const EXAM_INSTITUTES: ExamInstitute[] = [
  'telc Deutsch',
  'Goethe-Zertifikat',
  'ÖSD',
];

export const EXAM_RANDOM_TOPICS: string[] = [
  'Arbeit & Beruf',
  'Umwelt & Klima',
  'Gesundheit & Ernährung',
  'Digitalisierung & Medien',
  'Wohnen & Stadtleben',
  'Mobilität & Verkehr der Zukunft',
  'Bildung & Lebenslanges Lernen',
  'Freizeit, Sport & Vereine',
  'Konsum & Nachhaltigkeit',
  'Familie, Generationen & Alltag',
  'Reisen, Tourismus & Kultur',
  'Ehrenamt & Gesellschaft',
  'Pflege & Gesundheitsberufe',
  'Homeoffice & Neue Arbeitswelt',
  'Sprachen lernen & Interkulturalität',
];

export function normalizeExamInstitute(raw: unknown): ExamInstitute {
  const s = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (s.includes('goethe')) return 'Goethe-Zertifikat';
  if (s.includes('ösd') || s.includes('osd') || s.includes('oesd')) return 'ÖSD';
  return 'telc Deutsch';
}

export function pickRandomExamTopic(currentTopic?: string): string {
  const trimmed = (currentTopic || '').trim().toLowerCase();
  const pool = EXAM_RANDOM_TOPICS.filter((t) => t.toLowerCase() !== trimmed);
  const candidates = pool.length > 0 ? pool : EXAM_RANDOM_TOPICS;
  const idx = Math.floor(Math.random() * candidates.length);
  return candidates[idx] || EXAM_RANDOM_TOPICS[0];
}

/**
 * Official realistic exam structure, timing, point allocations, and word-count guidelines
 * calibrated per institute (telc Deutsch, Goethe-Zertifikat, ÖSD) and CEFR level (A1–C2).
 */
export function getOfficialExamSpec(
  institute: ExamInstitute,
  level: DozentenLevel
): ExamOfficialSpec {
  const sprachbausteineTitle =
    institute === 'telc Deutsch' ? 'Sprachbausteine' : 'Wortschatz & Strukturen';

  const wordRangeByLevel: Record<DozentenLevel, string> = {
    A1: '180–240 Wörter',
    A2: '240–320 Wörter',
    B1: '350–420 Wörter',
    B2: '420–500 Wörter',
    C1: '480–580 Wörter',
    C2: '520–650 Wörter',
  };

  const writingMinWordsByLevel: Record<DozentenLevel, number> = {
    A1: 45,
    A2: 75,
    B1: 120,
    B2: 180,
    C1: 250,
    C2: 320,
  };

  if (institute === 'telc Deutsch') {
    const map: Record<DozentenLevel, Omit<ExamOfficialSpec, 'institute' | 'level' | 'sprachbausteineTitle' | 'articleWordRange' | 'writingMinWords'>> = {
      A1: {
        examFullName: 'telc Deutsch A1 (Start Deutsch 1)',
        readingMinutes: 25,
        readingPoints: 45,
        sprachbausteineMinutes: 15,
        sprachbausteinePoints: 20,
        listeningMinutes: 20,
        listeningPoints: 45,
        writingMinutes: 20,
        writingPoints: 45,
        speakingMinutes: 15,
        speakingPoints: 45,
        totalMinutes: 95,
        totalPoints: 200,
        passingPoints: 120,
      },
      A2: {
        examFullName: 'telc Deutsch A2',
        readingMinutes: 30,
        readingPoints: 45,
        sprachbausteineMinutes: 15,
        sprachbausteinePoints: 20,
        listeningMinutes: 20,
        listeningPoints: 45,
        writingMinutes: 30,
        writingPoints: 45,
        speakingMinutes: 15,
        speakingPoints: 45,
        totalMinutes: 110,
        totalPoints: 200,
        passingPoints: 120,
      },
      B1: {
        examFullName: 'telc Deutsch B1 (Zertifikat Deutsch)',
        readingMinutes: 60,
        readingPoints: 75,
        sprachbausteineMinutes: 30,
        sprachbausteinePoints: 30,
        listeningMinutes: 30,
        listeningPoints: 75,
        writingMinutes: 30,
        writingPoints: 45,
        speakingMinutes: 15,
        speakingPoints: 75,
        totalMinutes: 165,
        totalPoints: 300,
        passingPoints: 180,
      },
      B2: {
        examFullName: 'telc Deutsch B2',
        readingMinutes: 65,
        readingPoints: 75,
        sprachbausteineMinutes: 25,
        sprachbausteinePoints: 30,
        listeningMinutes: 20,
        listeningPoints: 75,
        writingMinutes: 30,
        writingPoints: 45,
        speakingMinutes: 15,
        speakingPoints: 75,
        totalMinutes: 155,
        totalPoints: 300,
        passingPoints: 180,
      },
      C1: {
        examFullName: 'telc Deutsch C1 (Hochschule / Allgemein)',
        readingMinutes: 60,
        readingPoints: 48,
        sprachbausteineMinutes: 30,
        sprachbausteinePoints: 22,
        listeningMinutes: 40,
        listeningPoints: 48,
        writingMinutes: 70,
        writingPoints: 48,
        speakingMinutes: 16,
        speakingPoints: 48,
        totalMinutes: 216,
        totalPoints: 214,
        passingPoints: 128,
      },
      C2: {
        examFullName: 'telc Deutsch C2',
        readingMinutes: 65,
        readingPoints: 60,
        sprachbausteineMinutes: 25,
        sprachbausteinePoints: 30,
        listeningMinutes: 40,
        listeningPoints: 60,
        writingMinutes: 80,
        writingPoints: 60,
        speakingMinutes: 20,
        speakingPoints: 60,
        totalMinutes: 230,
        totalPoints: 270,
        passingPoints: 162,
      },
    };
    return {
      institute,
      level,
      sprachbausteineTitle,
      articleWordRange: wordRangeByLevel[level],
      writingMinWords: writingMinWordsByLevel[level],
      ...map[level],
    };
  }

  if (institute === 'Goethe-Zertifikat') {
    const readingMin = level === 'A1' ? 25 : level === 'A2' ? 30 : level === 'B1' || level === 'B2' ? 65 : 70;
    const sprachMin = level === 'A1' || level === 'A2' ? 15 : 20;
    const listeningMin = level === 'A1' ? 20 : level === 'A2' ? 30 : 40;
    const writingMin = level === 'A1' ? 20 : level === 'A2' ? 30 : level === 'B1' ? 60 : level === 'B2' ? 75 : 80;
    const speakingMin = level === 'A1' || level === 'A2' ? 15 : level === 'B1' || level === 'B2' ? 15 : 20;
    return {
      institute,
      level,
      examFullName: `Goethe-Zertifikat ${level}`,
      sprachbausteineTitle,
      readingMinutes: readingMin,
      readingPoints: 100,
      sprachbausteineMinutes: sprachMin,
      sprachbausteinePoints: 30,
      listeningMinutes: listeningMin,
      listeningPoints: 100,
      writingMinutes: writingMin,
      writingPoints: 100,
      speakingMinutes: speakingMin,
      speakingPoints: 100,
      totalMinutes: readingMin + sprachMin + listeningMin + writingMin + speakingMin,
      totalPoints: 430,
      passingPoints: 258,
      articleWordRange: wordRangeByLevel[level],
      writingMinWords: writingMinWordsByLevel[level],
    };
  }

  // ÖSD
  const osdReadMin = level === 'A1' ? 25 : level === 'A2' ? 30 : level === 'B1' ? 50 : 90;
  const osdSprachMin = 20;
  const osdListenMin = level === 'A1' ? 15 : level === 'A2' ? 20 : 30;
  const osdWriteMin = level === 'A1' ? 20 : level === 'A2' ? 30 : level === 'B1' ? 45 : 75;
  const osdSpeakMin = 15;
  return {
    institute,
    level,
    examFullName: `ÖSD Zertifikat ${level}`,
    sprachbausteineTitle,
    readingMinutes: osdReadMin,
    readingPoints: 60,
    sprachbausteineMinutes: osdSprachMin,
    sprachbausteinePoints: 30,
    listeningMinutes: osdListenMin,
    listeningPoints: 60,
    writingMinutes: osdWriteMin,
    writingPoints: 60,
    speakingMinutes: osdSpeakMin,
    speakingPoints: 60,
    totalMinutes: osdReadMin + osdSprachMin + osdListenMin + osdWriteMin + osdSpeakMin,
    totalPoints: 270,
    passingPoints: 162,
    articleWordRange: wordRangeByLevel[level],
    writingMinWords: writingMinWordsByLevel[level],
  };
}

function safeStr(val: unknown, fallback = ''): string {
  return typeof val === 'string' && val.trim() ? val.trim() : fallback;
}

function safeChoiceABC(val: unknown): 'a' | 'b' | 'c' {
  const s = typeof val === 'string' ? val.trim().toLowerCase() : '';
  if (s === 'b' || s === 'c') return s;
  return 'a';
}

function safeLetterInRange(val: unknown, allowed: string[], fallback: string): string {
  const s = typeof val === 'string' ? val.trim().toLowerCase() : '';
  return allowed.includes(s) ? s : fallback;
}

function safeBool(val: unknown, fallback = true): boolean {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'string') {
    const s = val.trim().toLowerCase();
    if (s === 'r' || s === 'richtig' || s === 'true' || s === 'ja') return true;
    if (s === 'f' || s === 'falsch' || s === 'false' || s === 'nein') return false;
  }
  return fallback;
}

export function sanitizeDozentenExamPaper(
  raw: Record<string, unknown>,
  meta: {
    id?: string;
    institute: ExamInstitute;
    level: DozentenLevel;
    topic: string;
    createdAt?: string;
    updatedAt?: string;
  }
): DozentenExamPaper {
  const institute = normalizeExamInstitute(raw.institute ?? meta.institute);
  const level = normalizeDozentenLevel(raw.level ?? meta.level);
  const topic = safeStr(raw.topic, meta.topic) || 'Alltag & Beruf';
  const spec = getOfficialExamSpec(institute, level);
  const nowIso = new Date().toISOString();

  const rawRead = (raw.leseverstehen && typeof raw.leseverstehen === 'object'
    ? raw.leseverstehen
    : {}) as Record<string, unknown>;
  const rawReadT1 = (rawRead.teil1 && typeof rawRead.teil1 === 'object'
    ? rawRead.teil1
    : {}) as Record<string, unknown>;
  const rawReadT2 = (rawRead.teil2 && typeof rawRead.teil2 === 'object'
    ? rawRead.teil2
    : {}) as Record<string, unknown>;
  const rawReadT3 = (rawRead.teil3 && typeof rawRead.teil3 === 'object'
    ? rawRead.teil3
    : {}) as Record<string, unknown>;

  const headlineLetters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
  const rawHeadlines = Array.isArray(rawReadT1.headlines) ? rawReadT1.headlines : [];
  const headlines = rawHeadlines
    .slice(0, 10)
    .map((entry, idx) => {
      const key =
        entry && typeof entry === 'object'
          ? safeLetterInRange(
              (entry as Record<string, unknown>).key,
              headlineLetters,
              headlineLetters[idx] ?? 'a'
            )
          : (headlineLetters[idx] ?? 'a');
      const text =
        typeof entry === 'string'
          ? entry.trim()
          : entry && typeof entry === 'object'
            ? safeStr((entry as Record<string, unknown>).text)
            : '';
      return { key, text };
    })
    .filter((h) => h.text.length > 0);

  const rawT1Texts = Array.isArray(rawReadT1.texts) ? rawReadT1.texts : [];
  const t1Texts = rawT1Texts
    .slice(0, 5)
    .map((rawEntry, idx) => {
      const entry = (rawEntry && typeof rawEntry === 'object'
        ? rawEntry
        : {}) as Record<string, unknown>;
      return {
        number: typeof entry.number === 'number' && entry.number >= 1 ? entry.number : idx + 1,
        text: safeStr(entry.text),
        correctHeadline: safeLetterInRange(
          entry.correctHeadline,
          headlineLetters,
          headlineLetters[idx] ?? 'a'
        ),
      };
    })
    .filter((t) => t.text.length > 0);

  const rawArticleParagraphs = Array.isArray(rawReadT2.articleParagraphs)
    ? rawReadT2.articleParagraphs
        .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
        .map((p) => p.trim())
    : typeof rawReadT2.articleText === 'string' && rawReadT2.articleText.trim()
      ? rawReadT2.articleText
          .split(/\n+/)
          .map((p) => p.trim())
          .filter(Boolean)
      : [];

  const rawT2Questions = Array.isArray(rawReadT2.questions) ? rawReadT2.questions : [];
  const t2Questions = rawT2Questions
    .slice(0, 5)
    .map((rawEntry, idx) => {
      const entry = (rawEntry && typeof rawEntry === 'object'
        ? rawEntry
        : {}) as Record<string, unknown>;
      const rawOpts = (entry.options && typeof entry.options === 'object'
        ? entry.options
        : {}) as Record<string, unknown>;
      return {
        number: typeof entry.number === 'number' && entry.number >= 6 ? entry.number : 6 + idx,
        question: safeStr(entry.question),
        options: {
          a: safeStr(rawOpts.a),
          b: safeStr(rawOpts.b),
          c: safeStr(rawOpts.c),
        },
        correctKey: safeChoiceABC(entry.correctKey),
      };
    })
    .filter((q) => q.question.length > 0 && q.options.a.length > 0);

  const adLetters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'];
  const adAllowedWithX = [...adLetters, 'x'];
  const rawAds = Array.isArray(rawReadT3.ads) ? rawReadT3.ads : [];
  const ads = rawAds
    .slice(0, 12)
    .map((rawEntry, idx) => {
      const entry = (rawEntry && typeof rawEntry === 'object'
        ? rawEntry
        : {}) as Record<string, unknown>;
      const key = safeLetterInRange(entry.key, adLetters, adLetters[idx] ?? 'a');
      return {
        key,
        title: safeStr(entry.title),
        text: safeStr(entry.text),
      };
    })
    .filter((a) => a.title.length > 0 && a.text.length > 0);

  const rawSituations = Array.isArray(rawReadT3.situations) ? rawReadT3.situations : [];
  const situations = rawSituations
    .slice(0, 10)
    .map((rawEntry, idx) => {
      const entry = (rawEntry && typeof rawEntry === 'object'
        ? rawEntry
        : {}) as Record<string, unknown>;
      return {
        number: typeof entry.number === 'number' && entry.number >= 11 ? entry.number : 11 + idx,
        text: safeStr(entry.text),
        correctAd: safeLetterInRange(
          entry.correctAd,
          adAllowedWithX,
          idx < 8 ? (adLetters[idx] ?? 'a') : 'x'
        ),
      };
    })
    .filter((s) => s.text.length > 0);

  // 2. Sprachbausteine / Wortschatz & Strukturen
  const rawSprach = (raw.sprachbausteine && typeof raw.sprachbausteine === 'object'
    ? raw.sprachbausteine
    : {}) as Record<string, unknown>;
  const rawSprachT1 = (rawSprach.teil1 && typeof rawSprach.teil1 === 'object'
    ? rawSprach.teil1
    : {}) as Record<string, unknown>;
  const rawSprachT2 = (rawSprach.teil2 && typeof rawSprach.teil2 === 'object'
    ? rawSprach.teil2
    : {}) as Record<string, unknown>;

  const rawS1Items = Array.isArray(rawSprachT1.items) ? rawSprachT1.items : [];
  const s1Items = rawS1Items
    .slice(0, 10)
    .map((rawEntry, idx) => {
      const entry = (rawEntry && typeof rawEntry === 'object'
        ? rawEntry
        : {}) as Record<string, unknown>;
      const rawOpts = (entry.options && typeof entry.options === 'object'
        ? entry.options
        : {}) as Record<string, unknown>;
      return {
        number: typeof entry.number === 'number' && entry.number >= 1 ? entry.number : 21 + idx,
        options: {
          a: safeStr(rawOpts.a),
          b: safeStr(rawOpts.b),
          c: safeStr(rawOpts.c),
        },
        correctKey: safeChoiceABC(entry.correctKey),
      };
    })
    .filter((item) => item.options.a.length > 0 && item.options.b.length > 0);

  const wordBankLetters = [
    'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o',
  ];
  const rawWordBank = Array.isArray(rawSprachT2.wordBank) ? rawSprachT2.wordBank : [];
  const wordBank = rawWordBank
    .slice(0, 15)
    .map((entry, idx) => {
      const key =
        entry && typeof entry === 'object'
          ? safeLetterInRange(
              (entry as Record<string, unknown>).key,
              wordBankLetters,
              wordBankLetters[idx] ?? 'a'
            )
          : (wordBankLetters[idx] ?? 'a');
      const word =
        typeof entry === 'string'
          ? entry.trim()
          : entry && typeof entry === 'object'
            ? safeStr((entry as Record<string, unknown>).word)
            : '';
      return { key, word };
    })
    .filter((w) => w.word.length > 0);

  const rawS2Items = Array.isArray(rawSprachT2.items) ? rawSprachT2.items : [];
  const s2Items = rawS2Items
    .slice(0, 10)
    .map((rawEntry, idx) => {
      const entry = (rawEntry && typeof rawEntry === 'object'
        ? rawEntry
        : {}) as Record<string, unknown>;
      return {
        number: typeof entry.number === 'number' && entry.number >= 1 ? entry.number : 31 + idx,
        correctKey: safeLetterInRange(
          entry.correctKey,
          wordBankLetters,
          wordBankLetters[idx] ?? 'a'
        ),
      };
    })
    .filter((item) => Boolean(item.correctKey));

  // 3. Hörverstehen
  const rawHoer = (raw.hoerverstehen && typeof raw.hoerverstehen === 'object'
    ? raw.hoerverstehen
    : {}) as Record<string, unknown>;
  const rawHoerT1 = (rawHoer.teil1 && typeof rawHoer.teil1 === 'object'
    ? rawHoer.teil1
    : {}) as Record<string, unknown>;
  const rawHoerT2 = (rawHoer.teil2 && typeof rawHoer.teil2 === 'object'
    ? rawHoer.teil2
    : {}) as Record<string, unknown>;
  const rawHoerT3 = (rawHoer.teil3 && typeof rawHoer.teil3 === 'object'
    ? rawHoer.teil3
    : {}) as Record<string, unknown>;

  const rawH1Items = Array.isArray(rawHoerT1.items) ? rawHoerT1.items : [];
  const h1Items = rawH1Items
    .slice(0, 5)
    .map((rawEntry, idx) => {
      const entry = (rawEntry && typeof rawEntry === 'object'
        ? rawEntry
        : {}) as Record<string, unknown>;
      return {
        number: typeof entry.number === 'number' && entry.number >= 1 ? entry.number : 41 + idx,
        label: safeStr(entry.label ?? entry.speakerLabel, `Hörtext ${idx + 1}`),
        transcript: safeStr(entry.transcript),
        statement: safeStr(entry.statement),
        isTrue: safeBool(entry.isTrue, idx % 2 === 0),
      };
    })
    .filter((item) => item.transcript.length > 0 && item.statement.length > 0);

  const rawH2Dialogue = Array.isArray(rawHoerT2.dialogue) ? rawHoerT2.dialogue : [];
  const h2Dialogue = rawH2Dialogue
    .filter((d): d is Record<string, unknown> => Boolean(d && typeof d === 'object'))
    .map((d, idx) => ({
      speaker: safeStr(d.speaker, idx % 2 === 0 ? 'Moderatorin' : 'Studiogast'),
      text: safeStr(d.text),
    }))
    .filter((d) => d.text.length > 1);

  const rawH2Statements = Array.isArray(rawHoerT2.statements) ? rawHoerT2.statements : [];
  const h2Statements = rawH2Statements
    .slice(0, 10)
    .map((rawEntry, idx) => {
      const entry = (rawEntry && typeof rawEntry === 'object'
        ? rawEntry
        : {}) as Record<string, unknown>;
      return {
        number: typeof entry.number === 'number' && entry.number >= 1 ? entry.number : 46 + idx,
        statement: safeStr(entry.statement),
        isTrue: safeBool(entry.isTrue, idx % 2 === 0),
      };
    })
    .filter((st) => st.statement.length > 0);

  const rawH3Items = Array.isArray(rawHoerT3.items) ? rawHoerT3.items : [];
  const h3Items = rawH3Items
    .slice(0, 5)
    .map((rawEntry, idx) => {
      const entry = (rawEntry && typeof rawEntry === 'object'
        ? rawEntry
        : {}) as Record<string, unknown>;
      return {
        number: typeof entry.number === 'number' && entry.number >= 1 ? entry.number : 56 + idx,
        label: safeStr(entry.label ?? entry.locationLabel, `Ansage ${idx + 1}`),
        transcript: safeStr(entry.transcript),
        statement: safeStr(entry.statement),
        isTrue: safeBool(entry.isTrue, idx % 2 === 1),
      };
    })
    .filter((item) => item.transcript.length > 0 && item.statement.length > 0);

  // 4. Schreiben
  const rawSchreiben = (raw.schreiben && typeof raw.schreiben === 'object'
    ? raw.schreiben
    : {}) as Record<string, unknown>;
  const rawModelAnswer = (rawSchreiben.modelAnswer && typeof rawSchreiben.modelAnswer === 'object'
    ? rawSchreiben.modelAnswer
    : {}) as Record<string, unknown>;
  const modelParagraphs = Array.isArray(rawModelAnswer.paragraphs)
    ? rawModelAnswer.paragraphs
        .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
        .map((p) => p.trim())
    : typeof rawModelAnswer.body === 'string' && rawModelAnswer.body.trim()
      ? rawModelAnswer.body
          .split(/\n+/)
          .map((p) => p.trim())
          .filter(Boolean)
      : [];

  const fullModelText = [
    safeStr(rawModelAnswer.salutation),
    ...modelParagraphs,
    safeStr(rawModelAnswer.closing),
  ]
    .filter(Boolean)
    .join(' ');
  const computedWords = fullModelText.split(/\s+/).filter(Boolean).length;

  const contentPoints = Array.isArray(rawSchreiben.contentPoints)
    ? rawSchreiben.contentPoints
        .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
        .map((p) => p.trim())
        .slice(0, 5)
    : [];

  const rawRubric = Array.isArray(rawSchreiben.gradingCriteria)
    ? rawSchreiben.gradingCriteria
        .filter((r): r is Record<string, unknown> => Boolean(r && typeof r === 'object'))
        .map((r) => ({
          criterion: safeStr(r.criterion),
          maxPoints: typeof r.maxPoints === 'number' && r.maxPoints > 0 ? r.maxPoints : 10,
          description: safeStr(r.description),
        }))
        .filter((r) => r.criterion.length > 0)
    : [];

  // 5. Sprechen
  const rawSprechen = (raw.sprechen && typeof raw.sprechen === 'object'
    ? raw.sprechen
    : {}) as Record<string, unknown>;
  const rawSp1 = (rawSprechen.teil1 && typeof rawSprechen.teil1 === 'object'
    ? rawSprechen.teil1
    : {}) as Record<string, unknown>;
  const rawSp2 = (rawSprechen.teil2 && typeof rawSprechen.teil2 === 'object'
    ? rawSprechen.teil2
    : {}) as Record<string, unknown>;
  const rawSp3 = (rawSprechen.teil3 && typeof rawSprechen.teil3 === 'object'
    ? rawSprechen.teil3
    : {}) as Record<string, unknown>;

  const sanitizeSpeakingDialogue = (
    input: unknown
  ): Array<{ speaker: 'Kandidat A' | 'Kandidat B'; text: string }> => {
    if (!Array.isArray(input)) return [];
    return input
      .filter((d): d is Record<string, unknown> => Boolean(d && typeof d === 'object'))
      .map((d, idx) => {
        const spRaw = safeStr(d.speaker, idx % 2 === 0 ? 'Kandidat A' : 'Kandidat B');
        const speaker: 'Kandidat A' | 'Kandidat B' = /b\b/i.test(spRaw)
          ? 'Kandidat B'
          : 'Kandidat A';
        return { speaker, text: safeStr(d.text) };
      })
      .filter((d) => d.text.length > 1);
  };

  const sanitizeStringList = (input: unknown): string[] => {
    if (!Array.isArray(input)) return [];
    return input
      .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
      .map((x) => x.trim());
  };

  const readingPartPoints = Math.round(spec.readingPoints / 3);
  const sprachPartPoints = Math.round(spec.sprachbausteinePoints / 2);
  const listenPart1Points = Math.round(spec.listeningPoints * 0.25);
  const listenPart2Points = Math.round(spec.listeningPoints * 0.5);
  const listenPart3Points = spec.listeningPoints - listenPart1Points - listenPart2Points;

  return {
    id:
      meta.id ||
      safeStr(raw.id) ||
      `exam-${institute.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${level.toLowerCase()}-${Date.now()}`,
    institute,
    level,
    topic,
    title: safeStr(raw.title, `${spec.examFullName} – Modelltest: ${topic}`),
    spec,
    leseverstehen: {
      timeMinutes: spec.readingMinutes,
      points: spec.readingPoints,
      teil1: {
        title: safeStr(rawReadT1.title, 'Leseverstehen Teil 1 – Globalverstehen'),
        instruction: safeStr(
          rawReadT1.instruction,
          'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt. Jede Überschrift darf nur einmal verwendet werden.'
        ),
        points: readingPartPoints,
        headlines,
        texts: t1Texts,
      },
      teil2: {
        title: safeStr(rawReadT2.title, 'Leseverstehen Teil 2 – Detailverstehen'),
        instruction: safeStr(
          rawReadT2.instruction,
          'Lesen Sie den folgenden Artikel und lösen Sie die Aufgaben 6 bis 10. Entscheiden Sie, welche Lösung (a, b oder c) richtig ist.'
        ),
        points: readingPartPoints,
        articleTitle: safeStr(rawReadT2.articleTitle),
        articleSubtitle: safeStr(rawReadT2.articleSubtitle) || undefined,
        articleSource: safeStr(rawReadT2.articleSource, 'GoGermany Prüfungs-Redaktion'),
        articleParagraphs: rawArticleParagraphs,
        questions: t2Questions,
      },
      teil3: {
        title: safeStr(rawReadT3.title, 'Leseverstehen Teil 3 – Selektives Verstehen'),
        instruction: safeStr(
          rawReadT3.instruction,
          'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Wenn keine Anzeige passt, markieren Sie „x“.'
        ),
        points: spec.readingPoints - readingPartPoints * 2,
        ads,
        situations,
      },
    },
    sprachbausteine: {
      sectionTitle: spec.sprachbausteineTitle,
      timeMinutes: spec.sprachbausteineMinutes,
      points: spec.sprachbausteinePoints,
      teil1: {
        title: safeStr(rawSprachT1.title, `${spec.sprachbausteineTitle} Teil 1 – Grammatik im Kontext`),
        instruction: safeStr(
          rawSprachT1.instruction,
          'Lesen Sie den folgenden Brief / die E-Mail und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.'
        ),
        points: sprachPartPoints,
        textTitle: safeStr(rawSprachT1.textTitle),
        textWithGaps: safeStr(rawSprachT1.textWithGaps),
        items: s1Items,
      },
      teil2: {
        title: safeStr(rawSprachT2.title, `${spec.sprachbausteineTitle} Teil 2 – Wortschatz im Kontext`),
        instruction: safeStr(
          rawSprachT2.instruction,
          'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (a–o) in die jeweilige Lücke (31–40) passt. Jedes Wort kann nur einmal verwendet werden. Fünf Wörter bleiben übrig.'
        ),
        points: spec.sprachbausteinePoints - sprachPartPoints,
        textTitle: safeStr(rawSprachT2.textTitle),
        textWithGaps: safeStr(rawSprachT2.textWithGaps),
        wordBank,
        items: s2Items,
      },
    },
    hoerverstehen: {
      timeMinutes: spec.listeningMinutes,
      points: spec.listeningPoints,
      teil1: {
        title: safeStr(rawHoerT1.title, 'Hörverstehen Teil 1 – Globalverstehen'),
        instruction: safeStr(
          rawHoerT1.instruction,
          'Sie hören fünf kurze Nachrichten oder Ansagen. Entscheiden Sie beim Hören, ob die Aussagen 41 bis 45 richtig (R) oder falsch (F) sind. Sie hören jeden Text einmal.'
        ),
        points: listenPart1Points,
        items: h1Items,
      },
      teil2: {
        title: safeStr(rawHoerT2.title, 'Hörverstehen Teil 2 – Detailverstehen'),
        instruction: safeStr(
          rawHoerT2.instruction,
          'Sie hören ein Radio-Interview zum Thema. Entscheiden Sie beim Hören, ob die Aussagen 46 bis 55 richtig (R) oder falsch (F) sind. Sie hören das Gespräch zweimal.'
        ),
        points: listenPart2Points,
        interviewTitle: safeStr(rawHoerT2.interviewTitle),
        contextNote: safeStr(rawHoerT2.contextNote),
        dialogue: h2Dialogue,
        statements: h2Statements,
      },
      teil3: {
        title: safeStr(rawHoerT3.title, 'Hörverstehen Teil 3 – Selektives Verstehen'),
        instruction: safeStr(
          rawHoerT3.instruction,
          'Sie hören fünf kurze Durchsagen (z. B. Bahnhof, Flughafen, Anrufbeantworter). Entscheiden Sie, ob die Aussagen 56 bis 60 richtig (R) oder falsch (F) sind.'
        ),
        points: listenPart3Points,
        items: h3Items,
      },
    },
    schreiben: {
      title: safeStr(rawSchreiben.title, `Schriftlicher Ausdruck (${spec.examFullName})`),
      timeMinutes: spec.writingMinutes,
      points: spec.writingPoints,
      minWords:
        typeof rawSchreiben.minWords === 'number' && rawSchreiben.minWords >= 30
          ? rawSchreiben.minWords
          : spec.writingMinWords,
      taskType: safeStr(rawSchreiben.taskType),
      situation: safeStr(rawSchreiben.situation),
      promptText: safeStr(rawSchreiben.promptText),
      contentPoints,
      writingInstruction: safeStr(
        rawSchreiben.writingInstruction,
        `Schreiben Sie mindestens ${spec.writingMinWords} Wörter. Vergessen Sie nicht eine passende Anrede, eine klare Gliederung und eine angemessene Schlussformel.`
      ),
      modelAnswer: {
        subject: safeStr(rawModelAnswer.subject),
        salutation: safeStr(rawModelAnswer.salutation),
        paragraphs: modelParagraphs,
        closing: safeStr(rawModelAnswer.closing),
        wordCount:
          typeof rawModelAnswer.wordCount === 'number' && rawModelAnswer.wordCount > 20
            ? rawModelAnswer.wordCount
            : computedWords,
      },
      gradingCriteria: rawRubric,
    },
    sprechen: {
      title: safeStr(rawSprechen.title, `Mündliche Prüfung (${spec.examFullName})`),
      timeMinutes: spec.speakingMinutes,
      points: spec.speakingPoints,
      formatNote: safeStr(
        rawSprechen.formatNote,
        'Paarprüfung (Kandidat A & Kandidat B) mit ca. 20 Minuten Vorbereitungszeit.'
      ),
      teil1: {
        title: safeStr(rawSp1.title, 'Teil 1: Präsentation / Kontaktaufnahme'),
        instruction: safeStr(
          rawSp1.instruction,
          'Stellen Sie Ihr Thema kurz vor (ca. 1,5–2 Minuten) und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners.'
        ),
        topicCardA: safeStr(rawSp1.topicCardA),
        topicCardB: safeStr(rawSp1.topicCardB),
        guidingQuestions: sanitizeStringList(rawSp1.guidingQuestions),
        samplePresentationA: safeStr(rawSp1.samplePresentationA),
        samplePresentationB: safeStr(rawSp1.samplePresentationB),
        redemittel: sanitizeStringList(rawSp1.redemittel),
      },
      teil2: {
        title: safeStr(rawSp2.title, 'Teil 2: Diskussion über ein kontroverses Thema'),
        instruction: safeStr(
          rawSp2.instruction,
          'Lesen Sie zuerst das kurze Zitat. Tauschen Sie anschließend Ihre Meinungen aus, begründen Sie Ihren Standpunkt und gehen Sie auf die Argumente Ihres Partners ein.'
        ),
        thesisTitle: safeStr(rawSp2.thesisTitle),
        impulseQuote: safeStr(rawSp2.impulseQuote),
        impulseSource: safeStr(rawSp2.impulseSource),
        guidingQuestions: sanitizeStringList(rawSp2.guidingQuestions),
        sampleDialogue: sanitizeSpeakingDialogue(rawSp2.sampleDialogue),
        redemittel: sanitizeStringList(rawSp2.redemittel),
      },
      teil3: {
        title: safeStr(rawSp3.title, 'Teil 3: Gemeinsam etwas planen'),
        instruction: safeStr(
          rawSp3.instruction,
          'Sie möchten gemeinsam ein Projekt oder eine Veranstaltung organisieren. Besprechen Sie alle Planungspunkte, machen Sie Vorschläge und einigen Sie sich auf einen konkreten Plan.'
        ),
        scenario: safeStr(rawSp3.scenario),
        planningPoints: sanitizeStringList(rawSp3.planningPoints),
        sampleDialogue: sanitizeSpeakingDialogue(rawSp3.sampleDialogue),
        redemittel: sanitizeStringList(rawSp3.redemittel),
      },
    },
    notice: safeStr(raw.notice) || undefined,
    createdAt: meta.createdAt || safeStr(raw.createdAt) || nowIso,
    updatedAt: meta.updatedAt || safeStr(raw.updatedAt) || nowIso,
  };
}

/**
 * Extracts all 60 objective exam answer keys (1–20 Lesen, 21–40 Sprachbausteine, 41–60 Hören).
 */
export function extractExamAnswerKey(exam: DozentenExamPaper): ExamAnswerKeyEntry[] {
  const keys: ExamAnswerKeyEntry[] = [];

  for (const t of exam.leseverstehen.teil1.texts) {
    keys.push({
      number: t.number,
      section: 'Leseverstehen',
      partLabel: 'Teil 1',
      answer: t.correctHeadline.toLowerCase(),
    });
  }
  for (const q of exam.leseverstehen.teil2.questions) {
    keys.push({
      number: q.number,
      section: 'Leseverstehen',
      partLabel: 'Teil 2',
      answer: q.correctKey.toLowerCase(),
    });
  }
  for (const s of exam.leseverstehen.teil3.situations) {
    keys.push({
      number: s.number,
      section: 'Leseverstehen',
      partLabel: 'Teil 3',
      answer: s.correctAd.toLowerCase(),
    });
  }
  for (const item of exam.sprachbausteine.teil1.items) {
    keys.push({
      number: item.number,
      section: 'Sprachbausteine',
      partLabel: 'Teil 1',
      answer: item.correctKey.toLowerCase(),
    });
  }
  for (const item of exam.sprachbausteine.teil2.items) {
    keys.push({
      number: item.number,
      section: 'Sprachbausteine',
      partLabel: 'Teil 2',
      answer: item.correctKey.toLowerCase(),
    });
  }
  for (const item of exam.hoerverstehen.teil1.items) {
    keys.push({
      number: item.number,
      section: 'Hörverstehen',
      partLabel: 'Teil 1',
      answer: item.isTrue ? 'R' : 'F',
    });
  }
  for (const st of exam.hoerverstehen.teil2.statements) {
    keys.push({
      number: st.number,
      section: 'Hörverstehen',
      partLabel: 'Teil 2',
      answer: st.isTrue ? 'R' : 'F',
    });
  }
  for (const item of exam.hoerverstehen.teil3.items) {
    keys.push({
      number: item.number,
      section: 'Hörverstehen',
      partLabel: 'Teil 3',
      answer: item.isTrue ? 'R' : 'F',
    });
  }

  return keys.sort((a, b) => a.number - b.number);
}

/**
 * Builds an ordered list of speech synthesis segments for the Hörverstehen audio player.
 * Distinguishes speaker voices subtly via pitch for natural classroom playback.
 */
export function buildListeningSpeechQueue(
  exam: DozentenExamPaper,
  scope: 'all' | 'teil1' | 'teil2' | 'teil3'
): ExamSpeechSegment[] {
  const queue: ExamSpeechSegment[] = [];

  if (scope === 'all' || scope === 'teil1') {
    queue.push({
      id: 'intro-t1',
      part: 'teil1',
      trackLabel: 'Hörverstehen Teil 1 – Einleitung',
      speakerLabel: 'Prüfungsansage',
      text: `Hörverstehen Teil 1. ${exam.hoerverstehen.teil1.instruction}`,
      pitch: 1.0,
      rateMultiplier: 0.96,
    });
    exam.hoerverstehen.teil1.items.forEach((item, idx) => {
      queue.push({
        id: `t1-${item.number}`,
        part: 'teil1',
        trackLabel: `Teil 1 · Nummer ${item.number} (${item.label})`,
        speakerLabel: item.label,
        text: `Nummer ${item.number}. ${item.transcript}`,
        pitch: idx % 2 === 0 ? 1.04 : 0.94,
        rateMultiplier: 0.98,
      });
    });
  }

  if (scope === 'all' || scope === 'teil2') {
    queue.push({
      id: 'intro-t2',
      part: 'teil2',
      trackLabel: 'Hörverstehen Teil 2 – Einleitung',
      speakerLabel: 'Prüfungsansage',
      text: `Hörverstehen Teil 2. ${exam.hoerverstehen.teil2.interviewTitle}. ${exam.hoerverstehen.teil2.instruction}`,
      pitch: 1.0,
      rateMultiplier: 0.96,
    });
    const speakersSeen: string[] = [];
    exam.hoerverstehen.teil2.dialogue.forEach((line, idx) => {
      let spIndex = speakersSeen.indexOf(line.speaker);
      if (spIndex === -1) {
        speakersSeen.push(line.speaker);
        spIndex = speakersSeen.length - 1;
      }
      queue.push({
        id: `t2-${idx}`,
        part: 'teil2',
        trackLabel: `Teil 2 · ${line.speaker}`,
        speakerLabel: line.speaker,
        text: line.text,
        pitch: spIndex % 2 === 0 ? 1.06 : 0.9,
        rateMultiplier: 1.0,
      });
    });
  }

  if (scope === 'all' || scope === 'teil3') {
    queue.push({
      id: 'intro-t3',
      part: 'teil3',
      trackLabel: 'Hörverstehen Teil 3 – Einleitung',
      speakerLabel: 'Prüfungsansage',
      text: `Hörverstehen Teil 3. ${exam.hoerverstehen.teil3.instruction}`,
      pitch: 1.0,
      rateMultiplier: 0.96,
    });
    exam.hoerverstehen.teil3.items.forEach((item, idx) => {
      queue.push({
        id: `t3-${item.number}`,
        part: 'teil3',
        trackLabel: `Teil 3 · Nummer ${item.number} (${item.label})`,
        speakerLabel: item.label,
        text: `Durchsage Nummer ${item.number}. ${item.transcript}`,
        pitch: idx % 2 === 0 ? 0.96 : 1.05,
        rateMultiplier: 0.96,
      });
    });
  }

  return queue;
}

export function serializeExamBackupJson(exams: DozentenExamPaper[]): string {
  return JSON.stringify(
    {
      format: 'gogermany-dozenten-exams-backup',
      version: 1,
      exportedAt: new Date().toISOString(),
      exams,
    },
    null,
    2
  );
}

export function parseExamBackupJson(rawText: string): DozentenExamPaper[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('Ungültige JSON-Datei. Bitte wähle ein gültiges GoGermany Prüfungs-Backup.');
  }

  const list = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === 'object' && Array.isArray((parsed as Record<string, unknown>).exams)
      ? ((parsed as Record<string, unknown>).exams as unknown[])
      : null;

  if (!list || list.length === 0) {
    throw new Error('Keine gespeicherten Prüfungen in dieser JSON-Datei gefunden.');
  }

  return list
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) =>
      sanitizeDozentenExamPaper(item, {
        id: typeof item.id === 'string' ? item.id : undefined,
        institute: normalizeExamInstitute(item.institute),
        level: normalizeDozentenLevel(item.level),
        topic: safeStr(item.topic, 'Prüfungsmodell'),
      })
    );
}

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatGapTextHtml(text: string): string {
  return escapeHtml(text).replace(
    /\[(\d{2})\]/g,
    '<span class="gap-box"><strong>$1</strong> ______________</span>'
  );
}

const GERMANY_FLAG_SVG = `<svg class="gg-flag" width="28" height="19" viewBox="0 0 28 19" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="28" height="6.34" y="0" fill="#111827"/><rect width="28" height="6.34" y="6.33" fill="#DC2626"/><rect width="28" height="6.34" y="12.66" fill="#FBBF24"/></svg>`;

function renderPageHeader(exam: DozentenExamPaper, sectionBadge: string, isTeacher: boolean): string {
  return `
    <div class="gg-header">
      <div class="gg-brand-wrap">
        ${GERMANY_FLAG_SVG}
        <div>
          <div class="gg-brand-title">GOGERMANY · ${escapeHtml(exam.spec.examFullName)}</div>
          <div class="gg-brand-sub">gogermany.club · Prof. Khalid · ${isTeacher ? 'DOZENTEN- &amp; PRÜFERHEFT (MIT LÖSUNGEN &amp; TRANSKRIPTEN)' : 'OFFIZIELLES PRÜFUNGSHEFT FÜR TEILNEHMENDE'}</div>
        </div>
      </div>
      <div class="gg-meta-right">
        <div><strong>${escapeHtml(sectionBadge)}</strong></div>
        <div>Niveau <strong>${escapeHtml(exam.level)}</strong> · Thema: ${escapeHtml(exam.topic)}</div>
      </div>
    </div>
  `;
}

function renderStudentMetaStrip(exam: DozentenExamPaper): string {
  return `
    <div class="gg-student-row">
      <div class="gg-student-field">Teilnehmer-Name:</div>
      <div class="gg-student-field">Kurs / Gruppe:</div>
      <div class="gg-student-field">Datum:</div>
    </div>
    <table class="gg-points-table">
      <thead>
        <tr>
          <th>Prüfungsteil</th>
          <th>Leseverstehen</th>
          <th>${escapeHtml(exam.sprachbausteine.sectionTitle)}</th>
          <th>Hörverstehen</th>
          <th>Schreiben</th>
          <th>Sprechen</th>
          <th>Gesamt</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Zeit / Max. Pkt.</strong></td>
          <td>${exam.leseverstehen.timeMinutes} Min. / ${exam.leseverstehen.points} Pkt.</td>
          <td>${exam.sprachbausteine.timeMinutes} Min. / ${exam.sprachbausteine.points} Pkt.</td>
          <td>${exam.hoerverstehen.timeMinutes} Min. / ${exam.hoerverstehen.points} Pkt.</td>
          <td>${exam.schreiben.timeMinutes} Min. / ${exam.schreiben.points} Pkt.</td>
          <td>${exam.sprechen.timeMinutes} Min. / ${exam.sprechen.points} Pkt.</td>
          <td><strong>${exam.spec.totalPoints} Pkt.</strong> (ab ${exam.spec.passingPoints})</td>
        </tr>
        <tr>
          <td><strong>Erreichte Punkte</strong></td>
          <td></td><td></td><td></td><td></td><td></td><td></td>
        </tr>
      </tbody>
    </table>
  `;
}

/**
 * Generates official GoGermany A4 Print HTML for either:
 * - 'student': Complete exam booklet (Lesen, Sprachbausteine, Hören questions ONLY, Schreiben task, Sprechen prompt sheet + official Antwortbogen 01–60). ZERO transcripts, ZERO solutions.
 * - 'teacher': Complete examiner & teacher booklet (Full Answer Key 01–60, Listening Transcripts Teil 1–3, Writing Model Answer + Rubric, Speaking Model Presentations, Dialogues & Redemittel).
 */
export function buildDozentenExamA4PrintHtml(
  exam: DozentenExamPaper,
  mode: ExamPrintMode
): string {
  const isTeacher = mode === 'teacher';
  const answerKeys = extractExamAnswerKey(exam);

  const css = `
    @page { size: A4 portrait; margin: 11mm 12mm 12mm 12mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    html, body {
      margin: 0; padding: 0; background: #fff; color: #0f172a;
      font-family: 'Plus Jakarta Sans', 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
      font-size: 9.4pt; line-height: 1.42;
    }
    .exam-page { page-break-after: always; break-after: page; }
    .exam-page.last-page { page-break-after: auto; break-after: auto; }
    .gg-header {
      display: flex; justify-content: space-between; align-items: flex-end; gap: 12px;
      border-bottom: 2px solid #0f1b33; padding-bottom: 6px; margin-bottom: 9px;
    }
    .gg-brand-wrap { display: flex; align-items: center; gap: 9px; }
    .gg-flag { display: block; border-radius: 2px; border: 0.5px solid #cbd5e1; flex-shrink: 0; }
    .gg-brand-title { font-size: 12.5pt; font-weight: 800; color: #0f1b33; line-height: 1.15; }
    .gg-brand-sub { font-size: 7.5pt; color: #475569; margin-top: 2px; font-weight: 600; }
    .gg-meta-right { text-align: right; font-size: 8.4pt; color: #1e293b; line-height: 1.35; }
    .gg-student-row {
      display: grid; grid-template-columns: 1.4fr 1fr 0.8fr; gap: 14px;
      margin: 6px 0 9px; font-size: 8.5pt; color: #334155;
    }
    .gg-student-field { border-bottom: 1px solid #475569; padding-bottom: 3px; font-weight: 700; }
    .gg-points-table {
      width: 100%; border-collapse: collapse; margin-bottom: 11px; font-size: 7.8pt;
      font-variant-numeric: tabular-nums;
    }
    .gg-points-table th, .gg-points-table td {
      border: 1px solid #94a3b8; padding: 4px 5px; text-align: center;
    }
    .gg-points-table th { background: #0f1b33; color: #ffffff; font-weight: 700; }
    .gg-points-table td:first-child { text-align: left; background: #f8fafc; }
    .part-banner {
      background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 4px;
      padding: 6px 10px; display: flex; justify-content: space-between; align-items: center;
      font-weight: 800; font-size: 10pt; color: #0f1b33; margin: 10px 0 6px;
    }
    .part-banner-meta { font-size: 8.3pt; color: #c81e1e; font-variant-numeric: tabular-nums; }
    .instruction { font-style: italic; color: #334155; font-size: 8.7pt; margin: 0 0 8px; }
    .box {
      border: 1px solid #cbd5e1; border-radius: 5px; padding: 8px 10px;
      background: #ffffff; margin-bottom: 8px; page-break-inside: avoid; break-inside: avoid;
    }
    .box-muted { background: #f8fafc; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .three-col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 7px; }
    .headline-row { display: flex; gap: 6px; font-size: 8.6pt; margin-bottom: 3px; }
    .key-badge {
      display: inline-block; min-width: 18px; font-weight: 800; color: #0f1b33;
      text-transform: lowercase; font-variant-numeric: tabular-nums;
    }
    .article-title { font-size: 11.5pt; font-weight: 800; color: #0f1b33; margin: 0 0 3px; }
    .article-sub { font-size: 8.6pt; color: #475569; margin: 0 0 8px; font-style: italic; }
    .article-p { margin: 0 0 6px; text-align: justify; }
    .mc-item { margin-bottom: 7px; page-break-inside: avoid; break-inside: avoid; }
    .mc-q { font-weight: 700; margin-bottom: 3px; }
    .mc-opt { margin-left: 14px; font-size: 8.8pt; }
    .gap-box {
      display: inline-block; padding: 0 3px; font-weight: 700; color: #0f1b33;
      white-space: nowrap;
    }
    .wordbank-grid {
      display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px;
      border: 1px solid #94a3b8; background: #f8fafc; padding: 7px 9px;
      border-radius: 4px; margin: 7px 0; font-size: 8.4pt;
    }
    .rf-table { width: 100%; border-collapse: collapse; font-size: 8.8pt; margin-top: 6px; }
    .rf-table th, .rf-table td { border: 1px solid #cbd5e1; padding: 4px 6px; }
    .rf-table th { background: #f1f5f9; font-weight: 800; text-align: left; }
    .rf-cell { text-align: center; width: 42px; font-weight: 700; }
    .writing-lines { margin-top: 10px; }
    .writing-line { height: 22px; border-bottom: 1px solid #94a3b8; }
    .answer-grid-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 8px; }
    .ab-table { width: 100%; border-collapse: collapse; font-size: 8pt; font-variant-numeric: tabular-nums; }
    .ab-table th, .ab-table td { border: 1px solid #64748b; padding: 3px 4px; text-align: center; }
    .ab-table th { background: #0f1b33; color: #fff; }
    .ab-bubble {
      display: inline-block; width: 14px; height: 14px; border: 1px solid #334155;
      border-radius: 2px; line-height: 12px; font-size: 7pt; margin: 0 1px;
    }
    .speaker-tag { font-weight: 800; color: #0f1b33; }
    .solution-pill {
      display: inline-block; font-weight: 800; color: #065f46; background: #ecfdf5;
      border: 1px solid #a7f3d0; padding: 1px 6px; border-radius: 3px;
    }
    .gg-footer {
      margin-top: 10px; padding-top: 5px; border-top: 1px solid #cbd5e1;
      display: flex; justify-content: space-between; font-size: 7.4pt; color: #64748b;
    }
  `;

  if (!isTeacher) {
    // ================= STUDENT EXAM BOOKLET (NO SOLUTIONS, NO TRANSCRIPTS) =================
    const page1Lesen1 = `
      <section class="exam-page">
        ${renderPageHeader(exam, `1. Leseverstehen (${exam.leseverstehen.timeMinutes} Min. · ${exam.leseverstehen.points} Pkt.)`, false)}
        ${renderStudentMetaStrip(exam)}
        <div class="part-banner">
          <span>${escapeHtml(exam.leseverstehen.teil1.title)}</span>
          <span class="part-banner-meta">${exam.leseverstehen.teil1.points} Punkte · Aufgaben 01–05</span>
        </div>
        <p class="instruction">${escapeHtml(exam.leseverstehen.teil1.instruction)}</p>
        <div class="box box-muted">
          <strong>Überschriften (a – j):</strong>
          <div class="two-col" style="margin-top:5px;">
            ${exam.leseverstehen.teil1.headlines
              .map(
                (h) =>
                  `<div class="headline-row"><span class="key-badge">${escapeHtml(h.key)})</span><span>${escapeHtml(h.text)}</span></div>`
              )
              .join('')}
          </div>
        </div>
        ${exam.leseverstehen.teil1.texts
          .map(
            (t) => `
          <div class="box">
            <div style="font-weight:800; color:#0f1b33; margin-bottom:3px;">Text ${String(t.number).padStart(2, '0')} <span style="float:right; font-weight:600; color:#475569;">Überschrift: [ &nbsp;&nbsp;&nbsp; ]</span></div>
            <div>${escapeHtml(t.text)}</div>
          </div>`
          )
          .join('')}
        <div class="gg-footer"><span>GoGermany Prüfungs-Generator (gogermany.club)</span><span>Leseverstehen Teil 1</span></div>
      </section>
    `;

    const page2Lesen2 = `
      <section class="exam-page">
        ${renderPageHeader(exam, '1. Leseverstehen – Teil 2', false)}
        <div class="part-banner">
          <span>${escapeHtml(exam.leseverstehen.teil2.title)}</span>
          <span class="part-banner-meta">${exam.leseverstehen.teil2.points} Punkte · Aufgaben 06–10</span>
        </div>
        <p class="instruction">${escapeHtml(exam.leseverstehen.teil2.instruction)}</p>
        <div class="box">
          <div class="article-title">${escapeHtml(exam.leseverstehen.teil2.articleTitle)}</div>
          ${exam.leseverstehen.teil2.articleSubtitle ? `<div class="article-sub">${escapeHtml(exam.leseverstehen.teil2.articleSubtitle)}</div>` : ''}
          ${exam.leseverstehen.teil2.articleParagraphs.map((p) => `<p class="article-p">${escapeHtml(p)}</p>`).join('')}
          ${exam.leseverstehen.teil2.articleSource ? `<div style="font-size:7.6pt; color:#64748b; text-align:right;">Quelle: ${escapeHtml(exam.leseverstehen.teil2.articleSource)}</div>` : ''}
        </div>
        ${exam.leseverstehen.teil2.questions
          .map(
            (q) => `
          <div class="mc-item">
            <div class="mc-q">${String(q.number).padStart(2, '0')}. ${escapeHtml(q.question)}</div>
            <div class="mc-opt">☐ a) ${escapeHtml(q.options.a)}</div>
            <div class="mc-opt">☐ b) ${escapeHtml(q.options.b)}</div>
            <div class="mc-opt">☐ c) ${escapeHtml(q.options.c)}</div>
          </div>`
          )
          .join('')}
        <div class="gg-footer"><span>GoGermany Prüfungs-Generator (gogermany.club)</span><span>Leseverstehen Teil 2</span></div>
      </section>
    `;

    const page3Lesen3 = `
      <section class="exam-page">
        ${renderPageHeader(exam, '1. Leseverstehen – Teil 3', false)}
        <div class="part-banner">
          <span>${escapeHtml(exam.leseverstehen.teil3.title)}</span>
          <span class="part-banner-meta">${exam.leseverstehen.teil3.points} Punkte · Aufgaben 11–20</span>
        </div>
        <p class="instruction">${escapeHtml(exam.leseverstehen.teil3.instruction)}</p>
        <div class="box box-muted">
          <strong>Situationen (11 – 20):</strong>
          <div style="margin-top:5px;">
            ${exam.leseverstehen.teil3.situations
              .map(
                (s) =>
                  `<div style="margin-bottom:3px; font-size:8.6pt;"><strong>${s.number}.</strong> ${escapeHtml(s.text)} <span style="float:right; color:#475569;">Anzeige: [ &nbsp;&nbsp; ]</span></div>`
              )
              .join('')}
          </div>
        </div>
        <div class="three-col">
          ${exam.leseverstehen.teil3.ads
            .map(
              (ad) => `
            <div class="box" style="margin-bottom:0; padding:6px 8px; font-size:8pt;">
              <div style="font-weight:800; color:#0f1b33; margin-bottom:2px;">${escapeHtml(ad.key.toUpperCase())}) ${escapeHtml(ad.title)}</div>
              <div>${escapeHtml(ad.text)}</div>
            </div>`
            )
            .join('')}
        </div>
        <div class="gg-footer"><span>GoGermany Prüfungs-Generator (gogermany.club)</span><span>Leseverstehen Teil 3</span></div>
      </section>
    `;

    const page4Sprachbausteine = `
      <section class="exam-page">
        ${renderPageHeader(exam, `2. ${exam.sprachbausteine.sectionTitle} (${exam.sprachbausteine.timeMinutes} Min. · ${exam.sprachbausteine.points} Pkt.)`, false)}
        <div class="part-banner">
          <span>${escapeHtml(exam.sprachbausteine.teil1.title)}</span>
          <span class="part-banner-meta">${exam.sprachbausteine.teil1.points} Punkte · Aufgaben 21–30</span>
        </div>
        <p class="instruction">${escapeHtml(exam.sprachbausteine.teil1.instruction)}</p>
        <div class="box">
          <div style="font-weight:800; margin-bottom:4px;">${escapeHtml(exam.sprachbausteine.teil1.textTitle)}</div>
          <div style="white-space:pre-line;">${formatGapTextHtml(exam.sprachbausteine.teil1.textWithGaps)}</div>
        </div>
        <div class="two-col">
          ${exam.sprachbausteine.teil1.items
            .map(
              (it) =>
                `<div style="font-size:8.5pt; border:1px solid #e2e8f0; padding:4px 7px; border-radius:4px;"><strong>${it.number}.</strong> &nbsp;a) ${escapeHtml(it.options.a)} &nbsp;·&nbsp; b) ${escapeHtml(it.options.b)} &nbsp;·&nbsp; c) ${escapeHtml(it.options.c)}</div>`
            )
            .join('')}
        </div>

        <div class="part-banner" style="margin-top:12px;">
          <span>${escapeHtml(exam.sprachbausteine.teil2.title)}</span>
          <span class="part-banner-meta">${exam.sprachbausteine.teil2.points} Punkte · Aufgaben 31–40</span>
        </div>
        <p class="instruction">${escapeHtml(exam.sprachbausteine.teil2.instruction)}</p>
        <div class="box">
          <div style="font-weight:800; margin-bottom:4px;">${escapeHtml(exam.sprachbausteine.teil2.textTitle)}</div>
          <div style="white-space:pre-line;">${formatGapTextHtml(exam.sprachbausteine.teil2.textWithGaps)}</div>
        </div>
        <div class="wordbank-grid">
          ${exam.sprachbausteine.teil2.wordBank
            .map((w) => `<div><strong>${escapeHtml(w.key)})</strong> ${escapeHtml(w.word)}</div>`)
            .join('')}
        </div>
        <div class="gg-footer"><span>GoGermany Prüfungs-Generator (gogermany.club)</span><span>${escapeHtml(exam.sprachbausteine.sectionTitle)}</span></div>
      </section>
    `;

    const page5Hoeren = `
      <section class="exam-page">
        ${renderPageHeader(exam, `3. Hörverstehen (${exam.hoerverstehen.timeMinutes} Min. · ${exam.hoerverstehen.points} Pkt.)`, false)}
        <div class="part-banner">
          <span>${escapeHtml(exam.hoerverstehen.teil1.title)}</span>
          <span class="part-banner-meta">${exam.hoerverstehen.teil1.points} Punkte · Aufgaben 41–45</span>
        </div>
        <p class="instruction">${escapeHtml(exam.hoerverstehen.teil1.instruction)}</p>
        <table class="rf-table">
          <thead><tr><th style="width:42px;">Nr.</th><th>Aussage</th><th class="rf-cell">R</th><th class="rf-cell">F</th></tr></thead>
          <tbody>
            ${exam.hoerverstehen.teil1.items
              .map(
                (it) =>
                  `<tr><td><strong>${it.number}</strong></td><td>${escapeHtml(it.statement)}</td><td class="rf-cell">☐</td><td class="rf-cell">☐</td></tr>`
              )
              .join('')}
          </tbody>
        </table>

        <div class="part-banner">
          <span>${escapeHtml(exam.hoerverstehen.teil2.title)}</span>
          <span class="part-banner-meta">${exam.hoerverstehen.teil2.points} Punkte · Aufgaben 46–55</span>
        </div>
        <p class="instruction">${escapeHtml(exam.hoerverstehen.teil2.instruction)}</p>
        <table class="rf-table">
          <thead><tr><th style="width:42px;">Nr.</th><th>Aussage (${escapeHtml(exam.hoerverstehen.teil2.interviewTitle)})</th><th class="rf-cell">R</th><th class="rf-cell">F</th></tr></thead>
          <tbody>
            ${exam.hoerverstehen.teil2.statements
              .map(
                (st) =>
                  `<tr><td><strong>${st.number}</strong></td><td>${escapeHtml(st.statement)}</td><td class="rf-cell">☐</td><td class="rf-cell">☐</td></tr>`
              )
              .join('')}
          </tbody>
        </table>

        <div class="part-banner">
          <span>${escapeHtml(exam.hoerverstehen.teil3.title)}</span>
          <span class="part-banner-meta">${exam.hoerverstehen.teil3.points} Punkte · Aufgaben 56–60</span>
        </div>
        <p class="instruction">${escapeHtml(exam.hoerverstehen.teil3.instruction)}</p>
        <table class="rf-table">
          <thead><tr><th style="width:42px;">Nr.</th><th>Aussage</th><th class="rf-cell">R</th><th class="rf-cell">F</th></tr></thead>
          <tbody>
            ${exam.hoerverstehen.teil3.items
              .map(
                (it) =>
                  `<tr><td><strong>${it.number}</strong></td><td>${escapeHtml(it.statement)}</td><td class="rf-cell">☐</td><td class="rf-cell">☐</td></tr>`
              )
              .join('')}
          </tbody>
        </table>
        <div class="gg-footer"><span>GoGermany Prüfungs-Generator (gogermany.club)</span><span>Hörverstehen (Teilnehmer-Aufgaben)</span></div>
      </section>
    `;

    const page6SchreibenSprechen = `
      <section class="exam-page">
        ${renderPageHeader(exam, `4. Schreiben & 5. Sprechen`, false)}
        <div class="part-banner">
          <span>${escapeHtml(exam.schreiben.title)} (${escapeHtml(exam.schreiben.taskType)})</span>
          <span class="part-banner-meta">${exam.schreiben.timeMinutes} Min. · ${exam.schreiben.points} Punkte · min. ${exam.schreiben.minWords} Wörter</span>
        </div>
        <div class="box">
          <div style="font-weight:700; margin-bottom:4px;">Situation:</div>
          <p style="margin:0 0 6px;">${escapeHtml(exam.schreiben.situation)}</p>
          <p style="margin:0 0 7px; font-style:italic; color:#334155;">${escapeHtml(exam.schreiben.promptText)}</p>
          <div style="font-weight:700; margin-bottom:3px;">Gehen Sie auf folgende Punkte ein:</div>
          <ul style="margin:0 0 6px; padding-left:18px;">
            ${exam.schreiben.contentPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
          </ul>
          <p class="instruction" style="margin-bottom:0;">${escapeHtml(exam.schreiben.writingInstruction)}</p>
        </div>
        <div class="writing-lines">
          ${Array.from({ length: 11 }, () => '<div class="writing-line"></div>').join('')}
        </div>

        <div class="part-banner" style="margin-top:14px;">
          <span>${escapeHtml(exam.sprechen.title)} – Kandidatenblatt</span>
          <span class="part-banner-meta">${exam.sprechen.timeMinutes} Min. · ${exam.sprechen.points} Punkte</span>
        </div>
        <div class="box box-muted" style="font-size:8.6pt;">
          <div><strong>${escapeHtml(exam.sprechen.teil1.title)}:</strong> ${escapeHtml(exam.sprechen.teil1.topicCardA)} / ${escapeHtml(exam.sprechen.teil1.topicCardB)}</div>
          <div style="margin-top:5px;"><strong>${escapeHtml(exam.sprechen.teil2.title)}:</strong> „${escapeHtml(exam.sprechen.teil2.impulseQuote)}“ (${escapeHtml(exam.sprechen.teil2.impulseSource)})</div>
          <div style="margin-top:5px;"><strong>${escapeHtml(exam.sprechen.teil3.title)}:</strong> ${escapeHtml(exam.sprechen.teil3.scenario)}</div>
          <div style="margin-top:3px;"><strong>Planungspunkte:</strong> ${exam.sprechen.teil3.planningPoints.map(escapeHtml).join(' · ')}</div>
        </div>
        <div class="gg-footer"><span>GoGermany Prüfungs-Generator (gogermany.club)</span><span>Schriftlicher Ausdruck &amp; Mündliche Prüfung</span></div>
      </section>
    `;

    const page7Antwortbogen = `
      <section class="exam-page last-page">
        ${renderPageHeader(exam, 'Offizieller Antwortbogen (S30 / Ankreuzbogen)', false)}
        ${renderStudentMetaStrip(exam)}
        <p class="instruction">Bitte übertragen Sie Ihre Lösungen deutlich mit dunklem Stift (✕) auf diesen Antwortbogen. Pro Aufgabe darf nur ein Kästchen markiert werden.</p>
        <div class="answer-grid-wrap">
          <div>
            <table class="ab-table">
              <thead><tr><th>Nr.</th><th>Teil</th><th>Antwort ankreuzen</th></tr></thead>
              <tbody>
                ${answerKeys
                  .slice(0, 30)
                  .map((k) => {
                    const choices =
                      k.number <= 5
                        ? ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j']
                        : k.number <= 10
                          ? ['a', 'b', 'c']
                          : k.number <= 20
                            ? ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'x']
                            : ['a', 'b', 'c'];
                    return `<tr><td><strong>${String(k.number).padStart(2, '0')}</strong></td><td>${escapeHtml(k.partLabel)}</td><td>${choices.map((c) => `<span class="ab-bubble">${c}</span>`).join('')}</td></tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
          <div>
            <table class="ab-table">
              <thead><tr><th>Nr.</th><th>Teil</th><th>Antwort ankreuzen</th></tr></thead>
              <tbody>
                ${answerKeys
                  .slice(30, 60)
                  .map((k) => {
                    const choices =
                      k.number <= 40
                        ? ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o']
                        : ['R', 'F'];
                    return `<tr><td><strong>${String(k.number).padStart(2, '0')}</strong></td><td>${escapeHtml(k.partLabel)}</td><td>${choices.map((c) => `<span class="ab-bubble">${c}</span>`).join('')}</td></tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="gg-student-row" style="margin-top:16px;">
          <div class="gg-student-field">Unterschrift Teilnehmer/in:</div>
          <div class="gg-student-field">Unterschrift Prüfer/in 1:</div>
          <div class="gg-student-field">Prädikat / Bestanden:</div>
        </div>
        <div class="gg-footer"><span>GoGermany Prüfungs-Generator (gogermany.club)</span><span>Offizieller Antwortbogen</span></div>
      </section>
    `;

    return `<!doctype html><html lang="de"><head><meta charset="utf-8"/><title>${escapeHtml(exam.title)} – Schülerheft</title><style>${css}</style></head><body>${page1Lesen1}${page2Lesen2}${page3Lesen3}${page4Sprachbausteine}${page5Hoeren}${page6SchreibenSprechen}${page7Antwortbogen}</body></html>`;
  }

  // ================= TEACHER / EXAMINER BOOKLET (SOLUTIONS + TRANSCRIPTS + MODEL ANSWERS) =================
  const teacherPage1Keys = `
    <section class="exam-page">
      ${renderPageHeader(exam, 'Lösungsschlüssel (Aufgaben 01–60)', true)}
      <div class="part-banner">
        <span>Kompletter Lösungsschlüssel · ${escapeHtml(exam.spec.examFullName)}</span>
        <span class="part-banner-meta">Gesamt: ${exam.spec.totalPoints} Pkt. · Bestanden ab ${exam.spec.passingPoints} Pkt.</span>
      </div>
      <div class="three-col">
        <div>
          <table class="ab-table">
            <thead><tr><th>Nr.</th><th>Leseverstehen</th><th>Lösung</th></tr></thead>
            <tbody>
              ${answerKeys
                .filter((k) => k.section === 'Leseverstehen')
                .map(
                  (k) =>
                    `<tr><td><strong>${String(k.number).padStart(2, '0')}</strong></td><td>${escapeHtml(k.partLabel)}</td><td><span class="solution-pill">${escapeHtml(k.answer)}</span></td></tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
        <div>
          <table class="ab-table">
            <thead><tr><th>Nr.</th><th>${escapeHtml(exam.sprachbausteine.sectionTitle)}</th><th>Lösung</th></tr></thead>
            <tbody>
              ${answerKeys
                .filter((k) => k.section === 'Sprachbausteine')
                .map(
                  (k) =>
                    `<tr><td><strong>${String(k.number).padStart(2, '0')}</strong></td><td>${escapeHtml(k.partLabel)}</td><td><span class="solution-pill">${escapeHtml(k.answer)}</span></td></tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
        <div>
          <table class="ab-table">
            <thead><tr><th>Nr.</th><th>Hörverstehen</th><th>Lösung</th></tr></thead>
            <tbody>
              ${answerKeys
                .filter((k) => k.section === 'Hörverstehen')
                .map(
                  (k) =>
                    `<tr><td><strong>${String(k.number).padStart(2, '0')}</strong></td><td>${escapeHtml(k.partLabel)}</td><td><span class="solution-pill">${escapeHtml(k.answer)}</span></td></tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
      <div class="gg-footer"><span>GoGermany Dozenten- &amp; Prüferheft (gogermany.club)</span><span>Lösungsschlüssel</span></div>
    </section>
  `;

  const teacherPage2Transcripts = `
    <section class="exam-page">
      ${renderPageHeader(exam, 'Prüfer-Hörtranskripte (Teil 1–3)', true)}
      <div class="part-banner">
        <span>Hörverstehen Teil 1 – Transkripte (Aufgaben 41–45)</span>
        <span class="part-banner-meta">R / F</span>
      </div>
      ${exam.hoerverstehen.teil1.items
        .map(
          (it) =>
            `<div class="box"><span class="speaker-tag">${it.number}. ${escapeHtml(it.label)} (${it.isTrue ? 'Richtig' : 'Falsch'}):</span> ${escapeHtml(it.transcript)}</div>`
        )
        .join('')}

      <div class="part-banner">
        <span>Hörverstehen Teil 2 – Radio-Interview Transkript (Aufgaben 46–55)</span>
        <span class="part-banner-meta">${escapeHtml(exam.hoerverstehen.teil2.interviewTitle)}</span>
      </div>
      <div class="box">
        ${exam.hoerverstehen.teil2.dialogue
          .map(
            (line) =>
              `<p style="margin:0 0 4px;"><span class="speaker-tag">${escapeHtml(line.speaker)}:</span> ${escapeHtml(line.text)}</p>`
          )
          .join('')}
      </div>

      <div class="part-banner">
        <span>Hörverstehen Teil 3 – Durchsagen Transkripte (Aufgaben 56–60)</span>
        <span class="part-banner-meta">R / F</span>
      </div>
      ${exam.hoerverstehen.teil3.items
        .map(
          (it) =>
            `<div class="box"><span class="speaker-tag">${it.number}. ${escapeHtml(it.label)} (${it.isTrue ? 'Richtig' : 'Falsch'}):</span> ${escapeHtml(it.transcript)}</div>`
        )
        .join('')}
      <div class="gg-footer"><span>GoGermany Dozenten- &amp; Prüferheft (gogermany.club)</span><span>Hör-Transkripte</span></div>
    </section>
  `;

  const teacherPage3WritingSpeaking = `
    <section class="exam-page last-page">
      ${renderPageHeader(exam, 'Musterlösungen: Schreiben & Sprechen', true)}
      <div class="part-banner">
        <span>Schriftlicher Ausdruck – Dozenten-Musterlösung</span>
        <span class="part-banner-meta">ca. ${exam.schreiben.modelAnswer.wordCount} Wörter · ${exam.schreiben.points} Pkt.</span>
      </div>
      <div class="box">
        ${exam.schreiben.modelAnswer.subject ? `<div style="font-weight:800; margin-bottom:4px;">${escapeHtml(exam.schreiben.modelAnswer.subject)}</div>` : ''}
        <p style="margin:0 0 5px;">${escapeHtml(exam.schreiben.modelAnswer.salutation)}</p>
        ${exam.schreiben.modelAnswer.paragraphs.map((p) => `<p style="margin:0 0 5px;">${escapeHtml(p)}</p>`).join('')}
        <p style="margin:6px 0 0; white-space:pre-line;">${escapeHtml(exam.schreiben.modelAnswer.closing)}</p>
      </div>
      <table class="rf-table" style="margin-bottom:10px;">
        <thead><tr><th>Bewertungskriterium</th><th style="width:72px;">Max. Pkt.</th><th>Erwartungshorizont</th></tr></thead>
        <tbody>
          ${exam.schreiben.gradingCriteria
            .map(
              (c) =>
                `<tr><td><strong>${escapeHtml(c.criterion)}</strong></td><td class="rf-cell">${c.maxPoints}</td><td>${escapeHtml(c.description)}</td></tr>`
            )
            .join('')}
        </tbody>
      </table>

      <div class="part-banner">
        <span>Mündliche Prüfung – Musterlösungen &amp; Redemittel (Kandidat A &amp; B)</span>
        <span class="part-banner-meta">${exam.sprechen.points} Punkte</span>
      </div>
      <div class="box">
        <div><strong>Teil 1 – Muster-Präsentation A:</strong> ${escapeHtml(exam.sprechen.teil1.samplePresentationA)}</div>
        <div style="margin-top:4px;"><strong>Teil 1 – Muster-Präsentation B:</strong> ${escapeHtml(exam.sprechen.teil1.samplePresentationB)}</div>
        <div style="margin-top:4px; font-size:8.4pt; color:#334155;"><strong>Redemittel:</strong> ${exam.sprechen.teil1.redemittel.map(escapeHtml).join(' · ')}</div>
      </div>
      <div class="box">
        <div style="font-weight:800; margin-bottom:4px;">Teil 2 – Muster-Diskussion (${escapeHtml(exam.sprechen.teil2.thesisTitle)}):</div>
        ${exam.sprechen.teil2.sampleDialogue
          .map(
            (d) =>
              `<p style="margin:0 0 3px;"><span class="speaker-tag">${escapeHtml(d.speaker)}:</span> ${escapeHtml(d.text)}</p>`
          )
          .join('')}
      </div>
      <div class="box">
        <div style="font-weight:800; margin-bottom:4px;">Teil 3 – Muster-Planungsdialog:</div>
        ${exam.sprechen.teil3.sampleDialogue
          .map(
            (d) =>
              `<p style="margin:0 0 3px;"><span class="speaker-tag">${escapeHtml(d.speaker)}:</span> ${escapeHtml(d.text)}</p>`
          )
          .join('')}
      </div>
      <div class="gg-footer"><span>GoGermany Dozenten- &amp; Prüferheft (gogermany.club)</span><span>Musterlösungen Schreiben &amp; Sprechen</span></div>
    </section>
  `;

  return `<!doctype html><html lang="de"><head><meta charset="utf-8"/><title>${escapeHtml(exam.title)} – Dozenten- &amp; Prüferheft</title><style>${css}</style></head><body>${teacherPage1Keys}${teacherPage2Transcripts}${teacherPage3WritingSpeaking}</body></html>`;
}

/**
 * Returns localized German progress labels for each of the 3 chunked generation steps.
 */
export function getExamStepDescriptor(
  step: ExamGenerationChunkPart,
  sprachbausteineTitle = 'Sprachbausteine'
): { label: string; sublabel: string; targetPercent: number } {
  if (step === 1) {
    return {
      label: 'Schritt 1/3: Teil 1 – Leseverstehen wird generiert...',
      sublabel: 'Globalverstehen, Zeitungsartikel & Anzeigen (ca. 5 Sek.)',
      targetPercent: 18,
    };
  }
  if (step === 2) {
    return {
      label: `Schritt 2/3: Teil 2 (${sprachbausteineTitle}) & Teil 3 (Hörverstehen + Transkript)...`,
      sublabel: 'Leseverstehen ist bereits sichtbar · Sprachbausteine & Audio-Texte laden nach (ca. 6 Sek.)',
      targetPercent: 56,
    };
  }
  return {
    label: 'Schritt 3/3: Teil 4 (Schreiben & Sprechen) & Lösungsschlüssel...',
    sublabel: 'Musterlösungen, Bewertungsbogen & Prüfungsheft werden abgeschlossen (ca. 5 Sek.)',
    targetPercent: 86,
  };
}

/**
 * Progressively merges a completed server chunk (Step 1, 2, or 3) into a sanitized DozentenExamPaper
 * while preserving the exam ID and previously loaded chunks.
 */
export function mergeExamChunkIntoPaper(
  existing: DozentenExamPaper | null,
  part: ExamGenerationChunkPart,
  chunkData: Record<string, unknown>,
  meta: {
    id?: string;
    institute: ExamInstitute;
    level: DozentenLevel;
    topic: string;
  }
): DozentenExamPaper {
  const nowIso = new Date().toISOString();
  const baseRaw: Record<string, unknown> = existing
    ? {
        id: existing.id,
        title: existing.title,
        institute: existing.institute,
        level: existing.level,
        topic: existing.topic,
        leseverstehen: existing.leseverstehen,
        sprachbausteine: existing.sprachbausteine,
        hoerverstehen: existing.hoerverstehen,
        schreiben: existing.schreiben,
        sprechen: existing.sprechen,
        createdAt: existing.createdAt,
        updatedAt: nowIso,
      }
    : {
        institute: meta.institute,
        level: meta.level,
        topic: meta.topic,
        createdAt: nowIso,
        updatedAt: nowIso,
      };

  if (part === 1) {
    if (typeof chunkData.title === 'string' && chunkData.title.trim()) {
      baseRaw.title = chunkData.title.trim();
    }
    if (chunkData.leseverstehen && typeof chunkData.leseverstehen === 'object') {
      baseRaw.leseverstehen = chunkData.leseverstehen;
    }
  } else if (part === 2) {
    if (chunkData.sprachbausteine && typeof chunkData.sprachbausteine === 'object') {
      baseRaw.sprachbausteine = chunkData.sprachbausteine;
    }
    if (chunkData.hoerverstehen && typeof chunkData.hoerverstehen === 'object') {
      baseRaw.hoerverstehen = chunkData.hoerverstehen;
    }
  } else if (part === 3) {
    if (chunkData.schreiben && typeof chunkData.schreiben === 'object') {
      baseRaw.schreiben = chunkData.schreiben;
    }
    if (chunkData.sprechen && typeof chunkData.sprechen === 'object') {
      baseRaw.sprechen = chunkData.sprechen;
    }
  }

  const sanitized = sanitizeDozentenExamPaper(baseRaw, {
    id: existing?.id || meta.id,
    institute: meta.institute,
    level: meta.level,
    topic: meta.topic,
    createdAt: existing?.createdAt || nowIso,
    updatedAt: nowIso,
  });

  const prevLoaded = existing?.loadedParts ?? {
    part1: false,
    part2: false,
    part3: false,
  };

  return {
    ...sanitized,
    loadedParts: {
      part1: prevLoaded.part1 || part === 1,
      part2: prevLoaded.part2 || part === 2,
      part3: prevLoaded.part3 || part === 3,
    },
  };
}

/**
 * Identifies transient network/fetch/gateway failures that should trigger automatic retry.
 */
export function isRetryableNetworkError(err: unknown, httpStatus?: number): boolean {
  if (typeof httpStatus === 'number') {
    return httpStatus === 408 || httpStatus === 429 || httpStatus === 502 || httpStatus === 503 || httpStatus === 504;
  }
  if (err instanceof Error && err.name === 'AbortError') {
    return true;
  }
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return /NetworkError|Failed to fetch|Load failed|fetch failed|network request failed|aborted|timeout|timed out|ECONNRESET|ERR_NETWORK|503|429|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand|overloaded/i.test(
    msg
  );
}

/**
 * Formats clear, actionable German diagnostics for the existing GoGermany Gemini API service
 * (using server-side process.env.GEMINI_API_KEY — never requesting VITE_GEMINI_API_KEY).
 */
export function formatExamDiagnosticError(info: {
  step?: ExamGenerationChunkPart;
  errorCode?: ExamApiErrorCode | string;
  serverMessage?: string;
  technicalError?: string;
  httpStatus?: number;
  offline?: boolean;
  healthReachable?: boolean;
  aiConfigured?: boolean;
  retriesAttempted?: number;
}): string {
  const stepPrefix = info.step ? `Schritt ${info.step}/3` : 'Prüfungs-Generator';
  const rawDetail = (info.technicalError || info.serverMessage || '').trim();
  const detailSuffix = rawDetail ? ` (${rawDetail})` : '';

  if (info.errorCode === 'MISSING_API_KEY' || info.aiConfigured === false) {
    return `${stepPrefix}: Kein Gemini-API-Schlüssel auf dem Server konfiguriert (GEMINI_API_KEY fehlt in den Server-Einstellungen).${rawDetail && !rawDetail.includes('GEMINI_API_KEY') ? ` Technisches Detail: ${rawDetail}` : ''}`;
  }
  if (info.errorCode === 'INVALID_API_KEY') {
    return `${stepPrefix}: Der auf dem Server hinterlegte Gemini-API-Schlüssel ist ungültig oder hat keine Berechtigung (401/403). Bitte prüfe GEMINI_API_KEY in den Server-Einstellungen.${rawDetail && !rawDetail.includes('GEMINI_API_KEY') ? ` Technisches Detail: ${rawDetail}` : ''}`;
  }
  if (info.errorCode === 'AUTH_REQUIRED' || info.httpStatus === 401 || info.httpStatus === 403) {
    return `${stepPrefix}: Admin-Sitzung abgelaufen oder nicht angemeldet. Bitte melde dich erneut als Prof. Khalid (Admin) an.${detailSuffix}`;
  }
  if (info.errorCode === 'RATE_LIMITED' || info.httpStatus === 429) {
    return `${stepPrefix}: Das Google-Gemini-API-Limit (429) wurde kurzzeitig erreicht. Bitte warte 10–15 Sekunden und versuche es erneut.${detailSuffix}`;
  }
  if (info.errorCode === 'UPSTREAM_OVERLOADED' || info.httpStatus === 503) {
    return `${stepPrefix}: Die Google-Gemini-API ist momentan stark ausgelastet (503). Bitte versuche es in wenigen Sekunden erneut.${detailSuffix}`;
  }
  if (info.offline) {
    return `${stepPrefix}: Keine Internetverbindung erkannt. Bitte prüfe deine Netzwerkverbindung und versuche es erneut.${detailSuffix}`;
  }
  if (info.errorCode === 'TIMEOUT' || info.httpStatus === 504) {
    return `${stepPrefix}: Zeitüberschreitung bei der KI-Antwort nach ${info.retriesAttempted ?? 2} automatischen Wiederholungen.${detailSuffix}`;
  }
  if (rawDetail) {
    return `${stepPrefix}: ${rawDetail}`;
  }
  return `${stepPrefix}: Verbindung zum GoGermany-KI-Dienst kurzzeitig unterbrochen (nach ${info.retriesAttempted ?? 2} automatischen Wiederholungen). Bitte versuche es in wenigen Sekunden erneut.`;
}

const PLACEHOLDER_EXAM_PATTERN =
  /^(?:Überschrift\s+[A-J]\b|Meldung\s+\d+\s+zum\s+Themenbereich|Kurzmeldung\s+\d+\s+zum\s+Thema|Durchsage\s+\d+\s+im\s+Alltag|Anzeige\s+[A-L]\b|Kurzinformation\s+zu\b|Situation\s+\d+\s+im\s+Themenfeld|Aussage\s+\d+\s+zu[rm]\b|Aussage\s+[a-c]$|Option\s+[a-c]$|Begriff\s+[A-O]$|Wort\s+[A-O]$|Text\s+0?\d+$|Absatz\s+\d+\.{0,3}$|Punkt\s+\d+$|Mustertext\s+zum\s+Thema|Fachartikel\s+zum\s+Thema|\.{3}$)/i;

/**
 * Detects generic placeholder stubs (e.g. "Überschrift A zum Thema...", "Meldung 1 zum Themenbereich...")
 * so they are strictly rejected and never rendered to teachers or students.
 */
export function isPlaceholderExamText(text: unknown): boolean {
  if (typeof text !== 'string') return true;
  const cleaned = text.trim();
  if (cleaned.length < 2) return true;
  if (PLACEHOLDER_EXAM_PATTERN.test(cleaned)) return true;
  if (/zum\s+Themenbereich\b/i.test(cleaned)) return true;
  if (/^Überschrift\s+[A-J]\s+zum\s+Thema\b/i.test(cleaned)) return true;
  if (/\[21\]\s*\.{3}\s*\[22\]|\[31\]\s*\.{3}\s*\[32\]/.test(cleaned)) return true;
  return false;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Strictly validates that a Gemini exam chunk contains genuine, fully written German exam content
 * and ZERO generic placeholders.
 */
export function validateExamChunkRealContent(
  part: ExamGenerationChunkPart,
  obj: Record<string, unknown>,
  level: DozentenLevel = 'B1',
  sourceText?: string
): { valid: boolean; reason?: string } {
  const isBeginner = level === 'A1' || level === 'A2';
  const cleanedSource = typeof sourceText === 'string' ? sourceText.trim() : '';
  const hasCustomSource = cleanedSource.length >= 20;
  const sourceWordCount = hasCustomSource ? countWords(cleanedSource) : 0;

  if (part === 1) {
    const lv = obj.leseverstehen as Record<string, unknown> | undefined;
    if (!lv || typeof lv !== 'object') {
      return { valid: false, reason: 'Leseverstehen fehlt in der KI-Antwort.' };
    }
    const t1 = lv.teil1 as Record<string, unknown> | undefined;
    const t2 = lv.teil2 as Record<string, unknown> | undefined;
    const t3 = lv.teil3 as Record<string, unknown> | undefined;
    const headlines = Array.isArray(t1?.headlines) ? t1.headlines : [];
    const texts = Array.isArray(t1?.texts) ? t1.texts : [];
    const paragraphs = Array.isArray(t2?.articleParagraphs) ? t2.articleParagraphs : [];
    const questions = Array.isArray(t2?.questions) ? t2.questions : [];
    const ads = Array.isArray(t3?.ads) ? t3.ads : [];
    const situations = Array.isArray(t3?.situations) ? t3.situations : [];

    const validHeadlines = headlines.filter((h) => {
      const txt =
        typeof h === 'string'
          ? h
          : h && typeof h === 'object'
            ? (h as Record<string, unknown>).text
            : '';
      return !isPlaceholderExamText(txt) && String(txt).trim().length >= 8;
    });
    if (validHeadlines.length < 8) {
      return { valid: false, reason: 'Leseverstehen Teil 1 enthält zu wenige echte Überschriften.' };
    }

    const validTexts = texts.filter((t) => {
      const txt =
        t && typeof t === 'object' ? String((t as Record<string, unknown>).text ?? '') : '';
      return !isPlaceholderExamText(txt) && countWords(txt) >= (isBeginner ? 20 : 30);
    });
    if (validTexts.length < 5) {
      return { valid: false, reason: 'Leseverstehen Teil 1 enthält unvollständige oder Platzhalter-Texte.' };
    }

    const articleText = paragraphs
      .filter((p): p is string => typeof p === 'string' && !isPlaceholderExamText(p))
      .join(' ');
    const minArticleWords = hasCustomSource
      ? Math.min(isBeginner ? 120 : 200, Math.max(20, Math.floor(sourceWordCount * 0.6)))
      : isBeginner
        ? 120
        : 200;
    if (countWords(articleText) < minArticleWords) {
      return { valid: false, reason: 'Leseverstehen Teil 2 Artikel ist zu kurz oder unvollständig.' };
    }

    const validQuestions = questions.filter((q) => {
      if (!q || typeof q !== 'object') return false;
      const rec = q as Record<string, unknown>;
      const opts = rec.options as Record<string, unknown> | undefined;
      return (
        !isPlaceholderExamText(rec.question) &&
        !isPlaceholderExamText(opts?.a) &&
        !isPlaceholderExamText(opts?.b) &&
        !isPlaceholderExamText(opts?.c)
      );
    });
    if (validQuestions.length < 5) {
      return { valid: false, reason: 'Leseverstehen Teil 2 Multiple-Choice-Fragen sind unvollständig.' };
    }

    const validAds = ads.filter((a) => {
      if (!a || typeof a !== 'object') return false;
      const rec = a as Record<string, unknown>;
      return (
        !isPlaceholderExamText(rec.title) &&
        !isPlaceholderExamText(rec.text) &&
        countWords(String(rec.text ?? '')) >= 8
      );
    });
    if (validAds.length < 10) {
      return { valid: false, reason: 'Leseverstehen Teil 3 Kleinanzeigen sind unvollständig.' };
    }

    const validSituations = situations.filter((s) => {
      if (!s || typeof s !== 'object') return false;
      const txt = String((s as Record<string, unknown>).text ?? '');
      return !isPlaceholderExamText(txt) && countWords(txt) >= 6;
    });
    if (validSituations.length < 8) {
      return { valid: false, reason: 'Leseverstehen Teil 3 Alltagssituationen sind unvollständig.' };
    }

    return { valid: true };
  }

  if (part === 2) {
    const sb = obj.sprachbausteine as Record<string, unknown> | undefined;
    const hv = obj.hoerverstehen as Record<string, unknown> | undefined;
    if (!sb || typeof sb !== 'object' || !hv || typeof hv !== 'object') {
      return { valid: false, reason: 'Sprachbausteine oder Hörverstehen fehlen in der KI-Antwort.' };
    }

    const sb1 = sb.teil1 as Record<string, unknown> | undefined;
    const sb2 = sb.teil2 as Record<string, unknown> | undefined;
    const sb1Text = String(sb1?.textWithGaps ?? '');
    const sb2Text = String(sb2?.textWithGaps ?? '');
    const sb1Items = Array.isArray(sb1?.items) ? sb1.items : [];
    const sb2Words = Array.isArray(sb2?.wordBank) ? sb2.wordBank : [];
    const sb2Items = Array.isArray(sb2?.items) ? sb2.items : [];

    const minSbWords = hasCustomSource
      ? Math.min(isBeginner ? 45 : 70, Math.max(25, Math.floor(sourceWordCount * 0.55)))
      : isBeginner
        ? 45
        : 70;

    if (
      isPlaceholderExamText(sb1Text) ||
      countWords(sb1Text) < minSbWords ||
      sb1Items.length < 8
    ) {
      return { valid: false, reason: 'Sprachbausteine Teil 1 Text oder Lückenoptionen sind unvollständig.' };
    }
    if (
      isPlaceholderExamText(sb2Text) ||
      countWords(sb2Text) < minSbWords ||
      sb2Words.length < 12 ||
      sb2Items.length < 8
    ) {
      return { valid: false, reason: 'Sprachbausteine Teil 2 Text oder Wortkasten ist unvollständig.' };
    }

    const hv1 = hv.teil1 as Record<string, unknown> | undefined;
    const hv2 = hv.teil2 as Record<string, unknown> | undefined;
    const hv3 = hv.teil3 as Record<string, unknown> | undefined;
    const hv1Items = Array.isArray(hv1?.items) ? hv1.items : [];
    const hv2Dialogue = Array.isArray(hv2?.dialogue) ? hv2.dialogue : [];
    const hv2Statements = Array.isArray(hv2?.statements) ? hv2.statements : [];
    const hv3Items = Array.isArray(hv3?.items) ? hv3.items : [];

    const validHv1 = hv1Items.filter((it) => {
      if (!it || typeof it !== 'object') return false;
      const rec = it as Record<string, unknown>;
      return (
        !isPlaceholderExamText(rec.transcript) &&
        !isPlaceholderExamText(rec.statement) &&
        countWords(String(rec.transcript ?? '')) >= 20
      );
    });
    if (validHv1.length < 5) {
      return { valid: false, reason: 'Hörverstehen Teil 1 Transkripte sind unvollständig.' };
    }

    const dialogueText = hv2Dialogue
      .filter((d): d is Record<string, unknown> => Boolean(d && typeof d === 'object'))
      .map((d) => String(d.text ?? ''))
      .filter((t) => !isPlaceholderExamText(t))
      .join(' ');
    if (hv2Dialogue.length < 6 || countWords(dialogueText) < (isBeginner ? 120 : 180)) {
      return { valid: false, reason: 'Hörverstehen Teil 2 Radio-Interview ist zu kurz oder unvollständig.' };
    }
    const validHv2Statements = hv2Statements.filter((s) => {
      if (!s || typeof s !== 'object') return false;
      return !isPlaceholderExamText((s as Record<string, unknown>).statement);
    });
    if (validHv2Statements.length < 8) {
      return { valid: false, reason: 'Hörverstehen Teil 2 Richtig/Falsch-Aussagen sind unvollständig.' };
    }

    const validHv3 = hv3Items.filter((it) => {
      if (!it || typeof it !== 'object') return false;
      const rec = it as Record<string, unknown>;
      return (
        !isPlaceholderExamText(rec.transcript) &&
        !isPlaceholderExamText(rec.statement) &&
        countWords(String(rec.transcript ?? '')) >= 20
      );
    });
    if (validHv3.length < 5) {
      return { valid: false, reason: 'Hörverstehen Teil 3 Durchsagen-Transkripte sind unvollständig.' };
    }

    return { valid: true };
  }

  // Part 3: Schreiben & Sprechen
  const sch = obj.schreiben as Record<string, unknown> | undefined;
  const spr = obj.sprechen as Record<string, unknown> | undefined;
  if (!sch || typeof sch !== 'object' || !spr || typeof spr !== 'object') {
    return { valid: false, reason: 'Schreiben oder Sprechen fehlen in der KI-Antwort.' };
  }

  const contentPoints = Array.isArray(sch.contentPoints)
    ? sch.contentPoints.filter((p) => typeof p === 'string' && !isPlaceholderExamText(p))
    : [];
  const modelAnswer = sch.modelAnswer as Record<string, unknown> | undefined;
  const modelParagraphs = Array.isArray(modelAnswer?.paragraphs)
    ? modelAnswer.paragraphs.filter((p): p is string => typeof p === 'string' && !isPlaceholderExamText(p))
    : [];
  const modelWords = countWords(modelParagraphs.join(' '));
  if (
    isPlaceholderExamText(sch.situation) ||
    contentPoints.length < 4 ||
    modelWords < (isBeginner ? 45 : 85)
  ) {
    return { valid: false, reason: 'Schriftlicher Ausdruck oder Musterlösung ist unvollständig.' };
  }

  const sp1 = spr.teil1 as Record<string, unknown> | undefined;
  const sp2 = spr.teil2 as Record<string, unknown> | undefined;
  const sp3 = spr.teil3 as Record<string, unknown> | undefined;
  const sp2Dialogue = Array.isArray(sp2?.sampleDialogue) ? sp2.sampleDialogue : [];
  const sp3Dialogue = Array.isArray(sp3?.sampleDialogue) ? sp3.sampleDialogue : [];

  if (
    isPlaceholderExamText(sp1?.topicCardA) ||
    isPlaceholderExamText(sp1?.samplePresentationA) ||
    isPlaceholderExamText(sp2?.impulseQuote) ||
    sp2Dialogue.length < 4 ||
    isPlaceholderExamText(sp3?.scenario) ||
    sp3Dialogue.length < 4
  ) {
    return { valid: false, reason: 'Mündliche Prüfung oder Musterdialoge sind unvollständig.' };
  }

  return { valid: true };
}

function sanitizeSourceTextForPrompt(sourceText?: string): string {
  if (typeof sourceText !== 'string') return '';
  return sourceText.trim().slice(0, 8000);
}

/**
 * SCHRITT 1/3 Prompt: Nur Teil 1 (Leseverstehen: Global, Detail, Selektiv) — strikt ohne Platzhalter
 */
export function buildExamStep1ReadingPrompt(
  institute: ExamInstitute,
  level: DozentenLevel,
  topic: string,
  spec: ExamOfficialSpec,
  sourceText?: string
): string {
  const minArticleWords = level === 'A1' || level === 'A2' ? '200–300' : '320–450';
  const customSource = sanitizeSourceTextForPrompt(sourceText);
  const customSourceDirective = customSource
    ? `
EIGENER AUSGANGSTEXT / VORLAGE DES DOZENTEN (UNBEDINGT VERWENDEN, NICHT VERFÄLSCHEN!):
"""
${customSource}
"""
VERBINDLICHE REGELN FÜR DIE EIGENE VORLAGE IN TEIL 1 (LESEVERSTEHEN):
- Übernimm diesen Ausgangstext direkt und inhaltlich unverfälscht als Hauptartikel in "teil2.articleParagraphs" (teile ihn lediglich sinnvoll in 2–4 lesbare Absätze auf, ohne Fakten, Namen, Zahlen oder Kernaussagen zu verändern!).
- Erstelle die 5 Detailverstehen-Multiple-Choice-Fragen (Aufgaben 6–10) in "teil2.questions" exakt auf Basis dieses vorgegebenen Ausgangstexts (auf Niveau ${level}).
- Erstelle in "teil1" (10 Überschriften + 5 kurze Sachtexte) und "teil3" (12 Kleinanzeigen + 10 Alltagssituationen) thematisch exakt passende, realistische Ergänzungstexte zum selben Themenfeld dieses Ausgangstexts auf Niveau ${level}.
`
    : '';

  return `Du bist ein erfahrener DaF-Prüfungsautor (${institute}) für das Dozent-Studio von GoGermany (gogermany.club).
Erstelle OHNE EINLEITUNG ausschließlich Teil 1 (LESEVERSTEHEN) eines prüfungsechten, vollständig ausformulierten Modelltests im Originalformat von ${spec.examFullName}.

PRÜFUNGSINSTITUT: ${institute}
NIVEAU: ${level} (${spec.examFullName})
THEMA / TITEL: ${topic}
${customSourceDirective}
ABSOLUTES PLATZHALTER-VERBOT:
- Verwende NIEMALS Platzhalter wie "Überschrift A", "Meldung 1", "Text 01", "Anzeige A", "Situation 11", "Absatz 1..." oder "...".
- Jede einzelne Überschrift, jeder Sachtext, jeder Absatz des Artikels, jede Anzeige und jede Alltagssituation muss vollständig, konkret und authentisch auf natürlichem Deutsch (GER-Niveau ${level}) ausformuliert sein.

STRENGE INHALTSANFORDERUNGEN:
1. Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown-Codeblöcke und ohne Einleitung.
2. teil1 (Globalverstehen, Aufgaben 01–05):
   - EXAKT 10 echte, griffige deutsche Zeitungs-/Magazin-Überschriften (keys "a" bis "j", z. B. „Neues Schwimmbad öffnet im Stadtzentrum“, „Sportverein sucht ehrenamtliche Trainer“ – 5 passen eindeutig zu den 5 Texten, 5 sind realistische Ablenker zum Thema „${topic}“).
   - EXAKT 5 vollständig ausformulierte kurze Zeitungs-/Infotexte (number 1 bis 5, JEWEILS 55–80 Wörter auf Niveau ${level}) mit eindeutigem "correctHeadline" ("a"–"j", jede gewählte Überschrift nur einmal).
3. teil2 (Detailverstehen, Aufgaben 06–10):
   - ${customSource ? 'Nutze den vorgegebenen Ausgangstext des Dozenten unverfälscht als Artikel in "articleParagraphs" (mit passendem Titel, Untertitel und Quelle).' : `Ein vollständiger, zusammenhängender Magazin-/Zeitungsartikel zum Thema „${topic}“ in 4 gehaltvollen Absätzen (INSGESAMT mindestens ${minArticleWords} Wörter, mit realem Titel, Untertitel und Quelle).`}
   - EXAKT 5 inhaltliche Multiple-Choice-Fragen (number 6 bis 10), die sich auf konkrete Details aus dem Artikel beziehen, mit drei ausformulierten Optionen a, b, c und eindeutigem "correctKey" ("a"|"b"|"c").
4. teil3 (Selektives Verstehen, Aufgaben 11–20):
   - EXAKT 12 echte deutsche Kleinanzeigen / Kursangebote / Hinweise (keys "a" bis "l") mit realistischem Titel und konkreten Angaben zu Ort/Stadtteil, Wochentagen/Uhrzeiten, Preisen (z. B. Euro-Betrag oder kostenlos) und Zielgruppe (jeweils 25–45 Wörter).
   - EXAKT 10 konkrete Alltagssituationen von Personen mit Vornamen (number 11 bis 20, z. B. „Sara möchte am Wochenende mit ihren Kindern kostenlos Sport treiben.“), davon passen 8 eindeutig zu je einer Anzeige ("a"–"l") und genau 2 Situationen haben "correctAd": "x" (keine passende Anzeige).

EXAKTES JSON-SCHEMA:
{
  "title": "${spec.examFullName} – Modelltest: ${topic}",
  "leseverstehen": {
    "teil1": {
      "title": "Leseverstehen Teil 1 – Globalverstehen",
      "instruction": "Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.",
      "headlines": [{"key": "a", "text": "<echte deutsche Überschrift>"}],
      "texts": [{"number": 1, "text": "<vollständiger deutscher Sachtext mit 55–80 Wörtern>", "correctHeadline": "c"}]
    },
    "teil2": {
      "title": "Leseverstehen Teil 2 – Detailverstehen",
      "instruction": "Lesen Sie den Artikel und lösen Sie die Aufgaben 6 bis 10 (a, b oder c).",
      "articleTitle": "<echter Artikeltitel>",
      "articleSubtitle": "<echter Untertitel>",
      "articleSource": "<realistische Zeitschrift / Zeitung>",
      "articleParagraphs": ["<vollständiger Absatz 1>", "<vollständiger Absatz 2>", "<vollständiger Absatz 3>", "<vollständiger Absatz 4>"],
      "questions": [
        {"number": 6, "question": "<konkrete Detailfrage zum Artikel>", "options": {"a": "<Option A>", "b": "<Option B>", "c": "<Option C>"}, "correctKey": "a"}
      ]
    },
    "teil3": {
      "title": "Leseverstehen Teil 3 – Selektives Verstehen",
      "instruction": "Lesen Sie die zehn Situationen (11–20) und die zwölf Anzeigen (a–l). Welche Anzeige passt? Falls keine passt, wählen Sie x.",
      "ads": [{"key": "a", "title": "<echter Anzeigentitel>", "text": "<echter Anzeigentext mit Ort, Uhrzeit und Preis>"}],
      "situations": [{"number": 11, "text": "<konkrete Person + Alltagssituation>", "correctAd": "a"}]
    }
  }
}`;
}

/**
 * SCHRITT 2/3 Prompt: Teil 2 (Sprachbausteine) + Teil 3 (Hörverstehen inkl. vollständiger Transkripte) — strikt ohne Platzhalter
 */
export function buildExamStep2SprachbausteineListeningPrompt(
  institute: ExamInstitute,
  level: DozentenLevel,
  topic: string,
  spec: ExamOfficialSpec,
  sourceText?: string
): string {
  const customSource = sanitizeSourceTextForPrompt(sourceText);
  const customSourceDirective = customSource
    ? `
EIGENER AUSGANGSTEXT / VORLAGE DES DOZENTEN (DIREKT ALS GRUNDLAGE NUTZEN, NICHT VERFÄLSCHEN!):
"""
${customSource}
"""
VERBINDLICHE REGELN FÜR DIE EIGENE VORLAGE IN TEIL 2 (SPRACHBAUSTEINE) & TEIL 3 (HÖRVERSTEHEN):
- Nutze den vorgegebenen Ausgangstext direkt als Grundlage für "sprachbausteine.teil2.textWithGaps" (setze 10 sinnvolle Wortschatz-/Struktur-Lücken [31] bis [40] direkt in diesen unverfälschten Text ein, ohne Fakten oder Inhalt zu verändern!) und gestalte "sprachbausteine.teil1.textWithGaps" (E-Mail mit [21]–[30]) als passende Reaktion/Rückfrage direkt zu diesem Ausgangstext auf Niveau ${level}.
- Wenn der Ausgangstext ein Dialog oder Hörtext ist, übernimm ihn inhaltstreu als Grundlage für das Radio-Interview in "hoerverstehen.teil2" und erstelle die 10 Richtig/Falsch-Aussagen direkt dazu; andernfalls erstelle alle Hörverstehen-Transkripte und Richtig/Falsch-Aussagen thematisch passend zum Ausgangstext auf Niveau ${level}.
`
    : '';

  return `Du bist ein erfahrener DaF-Prüfungsautor (${institute}) für das Dozent-Studio von GoGermany (gogermany.club).
Erstelle OHNE EINLEITUNG Teil 2 (${spec.sprachbausteineTitle.toUpperCase()}) und Teil 3 (HÖRVERSTEHEN mit vollständigen, natürlich gesprochenen deutschen Transkripten) für ${spec.examFullName}.

PRÜFUNGSINSTITUT: ${institute}
NIVEAU: ${level}
THEMA: ${topic}
${customSourceDirective}
ABSOLUTES PLATZHALTER-VERBOT:
- Verwende NIEMALS Platzhalter wie "Meldung 1", "Kurzmeldung 1", "Durchsage 1", "Begriff A", "Option a" oder "...".
- Schreibe alle Lückentexte, alle 5 Alltagsansagen, das gesamte Radio-Interview und alle 5 Durchsagen vollständig und authentisch auf Deutsch aus!

STRENGE INHALTSANFORDERUNGEN:
1. Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown-Codeblöcke.
2. ${spec.sprachbausteineTitle.toUpperCase()} (20 echte Lücken insgesamt):
   - teil1 (Grammatik im Kontext, Aufgaben 21–30): Eine vollständige, zusammenhängende deutsche E-Mail / ein Brief (ca. 160–220 Wörter) zum Thema „${topic}“ mit EXAKT 10 nummerierten Lücken [21] bis [30] in "textWithGaps" + EXAKT 10 Einträge (number 21–30) mit realistischen Grammatik-Optionen a, b, c (z. B. Präpositionen, Konjunktionen, Verbformen, Kasus) und eindeutigem "correctKey".
   - teil2 (Wortschatz im Kontext, Aufgaben 31–40): ${customSource ? 'Der vorgegebene Ausgangstext des Dozenten (unverfälscht) mit EXAKT 10 nummerierten Lücken [31] bis [40] in "textWithGaps"' : `Ein vollständiger, zusammenhängender deutscher Zeitungsbericht / Sachtext (ca. 160–220 Wörter) zum Thema „${topic}“ mit EXAKT 10 nummerierten Lücken [31] bis [40] in "textWithGaps"`} + Wortkasten ("wordBank") mit EXAKT 15 alphabetisch sortierten echten deutschen Wörtern (keys "a" bis "o", 10 passen + 5 Ablenker) + EXAKT 10 Lösungen (number 31–40, "correctKey" "a"–"o", eindeutig).
3. HÖRVERSTEHEN (20 Richtig/Falsch-Aussagen insgesamt, natürlich gesprochenes Deutsch auf Niveau ${level}):
   - teil1 (Globalverstehen, Aufgaben 41–45): EXAKT 5 vollständig ausformulierte Alltagsansagen / kurze Radiomeldungen (JEWEILS 50–70 Wörter in "transcript") mit konkretem "label" (z. B. „Lokalnachrichten“, „Verkehrsfunk“) + je eine präzise inhaltliche Richtig/Falsch-Aussage ("statement") und "isTrue" (Mischung true/false).
   - teil2 (Detailverstehen, Aufgaben 46–55): Ein vollständiges, lebendiges Radio-Interview zwischen zwei konkreten Sprechern (z. B. "Moderatorin Lena Krüger" und "Dr. Thomas Weber") mit 10–14 natürlichen Gesprächsbeiträgen in "dialogue" (INSGESAMT mindestens 260–380 Wörter!) + EXAKT 10 chronologische inhaltliche Richtig/Falsch-Aussagen (number 46–55) mit "isTrue".
   - teil3 (Selektives Verstehen, Aufgaben 56–60): EXAKT 5 vollständig ausformulierte Alltags-Durchsagen (Bahnhof, Flughafen, Anrufbeantworter, Kaufhaus, Veranstaltung – JEWEILS 45–65 Wörter in "transcript") mit konkretem "label", "statement" und "isTrue".

EXAKTES JSON-SCHEMA:
{
  "sprachbausteine": {
    "teil1": {
      "title": "${spec.sprachbausteineTitle} Teil 1 – Grammatik im Kontext",
      "instruction": "Lesen Sie die folgende E-Mail und wählen Sie für jede Lücke (21–30) das richtige Wort (a, b oder c).",
      "textTitle": "<realistischer Betreff / Titel>",
      "textWithGaps": "<vollständige deutsche E-Mail mit [21] bis [30]>",
      "items": [{"number": 21, "options": {"a": "<Wort A>", "b": "<Wort B>", "c": "<Wort C>"}, "correctKey": "b"}]
    },
    "teil2": {
      "title": "${spec.sprachbausteineTitle} Teil 2 – Wortschatz im Kontext",
      "instruction": "Lesen Sie den Bericht und setzen Sie die passenden Wörter aus dem Wortkasten (a–o) in die Lücken (31–40) ein.",
      "textTitle": "<realistischer Artikeltitel>",
      "textWithGaps": "<vollständiger deutscher Zeitungsbericht mit [31] bis [40]>",
      "wordBank": [{"key": "a", "word": "<echtes deutsches Wort>"}],
      "items": [{"number": 31, "correctKey": "d"}]
    }
  },
  "hoerverstehen": {
    "teil1": {
      "title": "Hörverstehen Teil 1 – Globalverstehen",
      "instruction": "Sie hören fünf kurze Nachrichten. Entscheiden Sie, ob die Aussagen 41 bis 45 richtig (R) oder falsch (F) sind.",
      "items": [
        {"number": 41, "label": "<konkreter Sender / Kontext>", "transcript": "<vollständige deutsche Ansage, 50–70 Wörter>", "statement": "<inhaltliche Aussage>", "isTrue": true}
      ]
    },
    "teil2": {
      "title": "Hörverstehen Teil 2 – Detailverstehen",
      "instruction": "Sie hören ein Radio-Interview. Entscheiden Sie beim Hören, ob die Aussagen 46 bis 55 richtig (R) oder falsch (F) sind.",
      "interviewTitle": "<echter Sendungstitel>",
      "contextNote": "<konkrete Beschreibung der beiden Gesprächspartner>",
      "dialogue": [
        {"speaker": "Moderatorin", "text": "<natürlicher deutscher Gesprächsbeitrag>"},
        {"speaker": "Studiogast", "text": "<ausführliche deutsche Antwort>"}
      ],
      "statements": [
        {"number": 46, "statement": "<konkrete inhaltliche Aussage zum Interview>", "isTrue": false}
      ]
    },
    "teil3": {
      "title": "Hörverstehen Teil 3 – Selektives Verstehen",
      "instruction": "Sie hören fünf kurze Durchsagen (Bahnhof, Flughafen, Anrufbeantworter). Entscheiden Sie, ob die Aussagen 56 bis 60 richtig (R) oder falsch (F) sind.",
      "items": [
        {"number": 56, "label": "<konkreter Ort, z. B. Bahnhof München>", "transcript": "<vollständige deutsche Durchsage, 45–65 Wörter>", "statement": "<inhaltliche Aussage>", "isTrue": true}
      ]
    }
  }
}`;
}

/**
 * SCHRITT 3/3 Prompt: Teil 4 (Schreiben & Sprechen) + Musterlösungen & Musterdialoge — strikt ohne Platzhalter
 */
export function buildExamStep3WritingSpeakingPrompt(
  institute: ExamInstitute,
  level: DozentenLevel,
  topic: string,
  spec: ExamOfficialSpec,
  sourceText?: string
): string {
  const targetModelWords = Math.max(120, spec.writingMinWords + 25);
  const customSource = sanitizeSourceTextForPrompt(sourceText);
  const customSourceDirective = customSource
    ? `
EIGENER AUSGANGSTEXT / VORLAGE DES DOZENTEN (ALS INHALTLICHE GRUNDLAGE VERWENDEN, NICHT VERFÄLSCHEN!):
"""
${customSource}
"""
VERBINDLICHE REGELN FÜR DIE EIGENE VORLAGE IN SCHREIBEN & SPRECHEN:
- Beziehe die Schreibaufgabe ("schreiben.situation", die 4 Leitpunkte und die Musterlösung) sowie die Diskussions- und Planungsaufgaben im Sprechen direkt auf die Fakten, Fragestellungen und Kernaussagen dieses Ausgangstexts (auf Niveau ${level}), ohne den Inhalt zu verfälschen.
`
    : '';

  return `Du bist ein erfahrener DaF-Prüfungsautor (${institute}) für das Dozent-Studio von GoGermany (gogermany.club).
Erstelle OHNE EINLEITUNG Teil 4 (SCHRIFTLICHER AUSDRUCK mit vollständiger Musterlösung & Bewertungskriterien) und Teil 5 (MÜNDLICHE PRÜFUNG – Kandidat A & B mit Diskussions-Zeitungsartikel, Planungsauftrag und vollständig ausformulierten Musterdialogen) für ${spec.examFullName}.

PRÜFUNGSINSTITUT: ${institute}
NIVEAU: ${level}
THEMA: ${topic}
MINDESTWORTZAHL SCHREIBEN: ${spec.writingMinWords} Wörter (Musterlösung ca. ${targetModelWords} Wörter)
${customSourceDirective}
ABSOLUTES PLATZHALTER-VERBOT:
- Verwende NIEMALS Platzhalter wie "Punkt 1", "Absatz 1...", "Mustertext zum Thema..." oder "...".
- Alle Aufgaben, Briefe, Zeitungs-Impulstexte, Präsentationen und Dialoge müssen vollständig auf natürlichem Deutsch (GER-Niveau ${level}) ausformuliert sein.

STRENGE INHALTSANFORDERUNGEN:
1. Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown-Codeblöcke.
2. SCHREIBEN:
   - Konkrete, realistische Prüfungs-E-Mail / Aufgabe zum Thema „${topic}“ (mit konkretem Empfänger, Anlass und Situation) + EXAKT 4 konkrete inhaltliche Leitpunkte ("contentPoints").
   - Komplett ausformulierte Musterlösung auf Niveau ${level} ("modelAnswer": konkreter Betreff, passende Anrede, 3–4 vollständige Absätze mit insgesamt ca. ${targetModelWords} Wörtern, realistische Grußformel mit Namen) + 4 präzise Bewertungskriterien ("gradingCriteria", Summe der maxPoints = ${spec.writingPoints}).
3. SPRECHEN (Kandidat A & B):
   - teil1 (Präsentation / Kontaktaufnahme): Konkrete Themenkarte A, konkrete Themenkarte B, 3–4 Leitfragen, zwei vollständig ausformulierte Muster-Präsentationen (jeweils ca. 95–135 Wörter) + 5 passende Redemittel.
   - teil2 (Diskussion): Ein kurzer, realistischer Diskussions-Zeitungsartikel / kontroverser Impulstext ("impulseQuote", 65–100 Wörter, ohne doppelte Anführungszeichen im Inneren), konkrete Zeitungsquelle, These, 3 Leitfragen, vollständig ausformulierter Muster-Dialog zwischen "Kandidat A" und "Kandidat B" (mindestens 6 gehaltvolle Gesprächszüge) + 5 Redemittel.
   - teil3 (Gemeinsam etwas planen): Konkreter Planungsauftrag mit realistischem Szenario + 5 konkrete Planungspunkte + vollständig ausformulierter Muster-Planungsdialog zwischen "Kandidat A" und "Kandidat B" (mindestens 6 gehaltvolle Gesprächszüge) + 5 Redemittel.

EXAKTES JSON-SCHEMA:
{
  "schreiben": {
    "title": "Schriftlicher Ausdruck (${spec.examFullName})",
    "minWords": ${spec.writingMinWords},
    "taskType": "<z. B. Formelle Beschwerde-E-Mail / Informationsanfrage / Leserbrief>",
    "situation": "<konkrete Ausgangssituation mit Details>",
    "promptText": "<konkreter Arbeitsauftrag>",
    "contentPoints": ["<konkreter Leitpunkt 1>", "<konkreter Leitpunkt 2>", "<konkreter Leitpunkt 3>", "<konkreter Leitpunkt 4>"],
    "writingInstruction": "Schreiben Sie mindestens ${spec.writingMinWords} Wörter und beachten Sie Anrede, Gliederung und Schlussformel.",
    "modelAnswer": {
      "subject": "Betreff: <konkreter Betreff>",
      "salutation": "<passende Anrede>",
      "paragraphs": ["<ausformulierter Absatz 1>", "<ausformulierter Absatz 2>", "<ausformulierter Absatz 3>"],
      "closing": "Mit freundlichen Grüßen\\nKarim Benali",
      "wordCount": ${targetModelWords}
    },
    "gradingCriteria": [
      {"criterion": "Aufgabenbewältigung & Inhaltspunkte", "maxPoints": ${Math.round(spec.writingPoints * 0.35)}, "description": "<konkrete Beschreibung>"},
      {"criterion": "Kommunikative Gestaltung & Textaufbau", "maxPoints": ${Math.round(spec.writingPoints * 0.25)}, "description": "<konkrete Beschreibung>"},
      {"criterion": "Formale Richtigkeit (Grammatik & Orthografie)", "maxPoints": ${Math.round(spec.writingPoints * 0.25)}, "description": "<konkrete Beschreibung>"},
      {"criterion": "Wortschatz & Ausdruck", "maxPoints": ${Math.max(5, spec.writingPoints - Math.round(spec.writingPoints * 0.85))}, "description": "<konkrete Beschreibung>"}
    ]
  },
  "sprechen": {
    "title": "Mündliche Prüfung (${spec.examFullName})",
    "formatNote": "Paarprüfung (Kandidat A & Kandidat B), Vorbereitungszeit ca. 20 Minuten.",
    "teil1": {
      "title": "Teil 1: Präsentation / Kontaktaufnahme",
      "instruction": "<konkrete Prüfungsanweisung>",
      "topicCardA": "<konkrete Themenkarte A>",
      "topicCardB": "<konkrete Themenkarte B>",
      "guidingQuestions": ["<Leitfrage 1>", "<Leitfrage 2>", "<Leitfrage 3>"],
      "samplePresentationA": "<ausformulierte Präsentation A, 95–135 Wörter>",
      "samplePresentationB": "<ausformulierte Präsentation B, 95–135 Wörter>",
      "redemittel": ["<Redemittel 1>", "<Redemittel 2>", "<Redemittel 3>", "<Redemittel 4>", "<Redemittel 5>"]
    },
    "teil2": {
      "title": "Teil 2: Diskussion über ein kontroverses Thema",
      "instruction": "<konkrete Prüfungsanweisung>",
      "thesisTitle": "<prägnante Diskussionsüberschrift>",
      "impulseQuote": "<kurzer realistischer Diskussions-Zeitungsartikel, 65–100 Wörter>",
      "impulseSource": "<realistische Zeitungsquelle>",
      "guidingQuestions": ["<Leitfrage 1>", "<Leitfrage 2>", "<Leitfrage 3>"],
      "sampleDialogue": [
        {"speaker": "Kandidat A", "text": "<realistischer Gesprächsbeitrag>"},
        {"speaker": "Kandidat B", "text": "<realistische Entgegnung>"}
      ],
      "redemittel": ["<Redemittel 1>", "<Redemittel 2>", "<Redemittel 3>", "<Redemittel 4>", "<Redemittel 5>"]
    },
    "teil3": {
      "title": "Teil 3: Gemeinsam etwas planen",
      "instruction": "<konkrete Prüfungsanweisung>",
      "scenario": "<konkreter Planungsauftrag>",
      "planningPoints": ["<Planungspunkt 1>", "<Planungspunkt 2>", "<Planungspunkt 3>", "<Planungspunkt 4>", "<Planungspunkt 5>"],
      "sampleDialogue": [
        {"speaker": "Kandidat A", "text": "<realistischer Planungsvorschlag>"},
        {"speaker": "Kandidat B", "text": "<realistische Reaktion und Gegenvorschlag>"}
      ],
      "redemittel": ["<Redemittel 1>", "<Redemittel 2>", "<Redemittel 3>", "<Redemittel 4>", "<Redemittel 5>"]
    }
  }
}`;
}


