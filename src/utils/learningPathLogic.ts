export type LearningPathStepNumber = 1 | 2 | 3 | 4;

export type GuidedPathPanelId =
  | 'themenbibliothek'
  | 'grammatik'
  | 'wortschatz'
  | 'verben'
  | 'video-studio'
  | 'dictation'
  | 'quiz';

export interface LearningPathSubPanel {
  id: GuidedPathPanelId;
  labelDe: string;
  labelAr: string;
}

export interface LearningPathStepDefinition {
  step: LearningPathStepNumber;
  emoji: string;
  labelAr: string;
  labelDe: string;
  hintDe: string;
  defaultPanel: GuidedPathPanelId;
  subPanels: LearningPathSubPanel[];
}

export const LEARNING_PATH_STEPS: readonly LearningPathStepDefinition[] = [
  {
    step: 1,
    emoji: '1️⃣',
    labelAr: 'المواضيع والقواعد',
    labelDe: 'Themen & Grammatik',
    hintDe: 'Lektion & Regeln',
    defaultPanel: 'themenbibliothek',
    subPanels: [
      { id: 'themenbibliothek', labelDe: 'Themen', labelAr: 'المواضيع' },
      { id: 'grammatik', labelDe: 'Grammatik', labelAr: 'القواعد' },
    ],
  },
  {
    step: 2,
    emoji: '2️⃣',
    labelAr: 'المفردات والأفعال',
    labelDe: 'Wortschatz & Verben',
    hintDe: 'Wörter & Verben',
    defaultPanel: 'wortschatz',
    subPanels: [
      { id: 'wortschatz', labelDe: 'Wortschatz', labelAr: 'المفردات' },
      { id: 'verben', labelDe: 'Verben', labelAr: 'الأفعال' },
    ],
  },
  {
    step: 3,
    emoji: '3️⃣',
    labelAr: 'الفيديو والإملاء',
    labelDe: 'Video & Diktat',
    hintDe: 'Hören & Schreiben',
    defaultPanel: 'video-studio',
    subPanels: [
      { id: 'video-studio', labelDe: 'Video-Lektionen', labelAr: 'دروس الفيديو' },
      { id: 'dictation', labelDe: 'Diktat-Training', labelAr: 'تدريب الإملاء' },
    ],
  },
  {
    step: 4,
    emoji: '4️⃣',
    labelAr: 'اختبار المستوى',
    labelDe: 'Niveau-Test',
    hintDe: 'Abschlusstest',
    defaultPanel: 'quiz',
    subPanels: [],
  },
] as const;

export function resolveActiveLearningStep(
  activePanel: string
): LearningPathStepNumber | null {
  switch (activePanel) {
    case 'themenbibliothek':
    case 'grammatik':
    case 'satzbau':
    case 'praepositionen':
      return 1;
    case 'wortschatz':
    case 'woerterbuch':
    case 'verben':
    case 'redewendungen':
    case 'redemittel':
      return 2;
    case 'video-studio':
    case 'dictation':
      return 3;
    case 'quiz':
      return 4;
    default:
      return null;
  }
}

export interface NextLessonInfo {
  currentIndex: number;
  total: number;
  nextId: string | null;
  prevId: string | null;
  isLast: boolean;
}

export function getNextLessonInfo(
  orderedIds: readonly string[],
  currentId: string | null
): NextLessonInfo {
  const total = orderedIds.length;
  if (total === 0 || !currentId) {
    return {
      currentIndex: -1,
      total,
      nextId: total > 0 ? orderedIds[0] : null,
      prevId: null,
      isLast: total <= 1,
    };
  }
  const currentIndex = orderedIds.indexOf(currentId);
  if (currentIndex === -1) {
    return {
      currentIndex: -1,
      total,
      nextId: orderedIds[0] ?? null,
      prevId: null,
      isLast: false,
    };
  }
  const hasNext = currentIndex + 1 < total;
  return {
    currentIndex,
    total,
    nextId: hasNext ? orderedIds[currentIndex + 1] : null,
    prevId: currentIndex > 0 ? orderedIds[currentIndex - 1] : null,
    isLast: !hasNext,
  };
}

export interface BidiTextSegment {
  text: string;
  dir: 'ltr' | 'rtl';
}

const HAS_ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
const HAS_LATIN_RE = /[A-Za-zÄÖÜäöüß]/;

/**
 * Matches either:
 * 1) A parenthesized Latin/German expression containing at least one Latin letter and NO Arabic letters,
 *    e.g. `(Dativ)`, `(Wechselpräpositionen)`, `(Reflexive Verben)`, `(Wo? / Wohin?)`, `(Akkusativ & Dativ)`.
 * 2) A bare Latin/German word or phrase containing at least one Latin letter, optionally joined by
 *    internal spaces/slashes/hyphens/ampersands/commas/digits, e.g. `Reflexive Verben`, `Dativ`, `A1–C2`.
 */
const LTR_TOKEN_IN_RTL_RE =
  /\([^()\u0600-\u06FF]*[A-Za-zÄÖÜäöüß][^()\u0600-\u06FF]*\)|[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9.,/+&–—\-?!:']*?(?:\s+[A-Za-zÄÖÜäöüß0-9.,/+&–—\-?!:']+)*(?=\s|$|[()«»"„“،؛:!?.])/g;

function trimTrailingNeutral(raw: string): { core: string; trailing: string } {
  // Keep closing parenthesis intact for parenthesized expressions like "(Dativ)"
  if (raw.startsWith('(') && raw.endsWith(')')) {
    return { core: raw, trailing: '' };
  }
  const match = raw.match(/^(.*?)([.,;:!?]+)$/);
  if (!match || !match[1]) {
    return { core: raw, trailing: '' };
  }
  return { core: match[1], trailing: match[2] };
}

/**
 * Splits Arabic text containing embedded German/Latin terms into isolated RTL and LTR segments
 * so parentheses and German phrases (e.g. "حالة الجر (Dativ) وحروف الجر المتغيرة (Wechselpräpositionen)"
 * or "Reflexive Verben (الأفعال الانعكاسية)") never mirror or scramble visually inside RTL containers.
 */
export function splitBidiMixedText(text: string): BidiTextSegment[] {
  if (!text) return [];

  const hasArabic = HAS_ARABIC_RE.test(text);
  const hasLatin = HAS_LATIN_RE.test(text);

  if (!hasArabic && hasLatin) {
    return [{ text, dir: 'ltr' }];
  }
  if (!hasLatin) {
    return [{ text, dir: 'rtl' }];
  }

  const segments: BidiTextSegment[] = [];
  let cursor = 0;
  LTR_TOKEN_IN_RTL_RE.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = LTR_TOKEN_IN_RTL_RE.exec(text)) !== null) {
    const start = match.index;
    const rawToken = match[0];
    if (start > cursor) {
      segments.push({ text: text.slice(cursor, start), dir: 'rtl' });
    }
    const { core, trailing } = trimTrailingNeutral(rawToken);
    if (core) {
      segments.push({ text: core, dir: 'ltr' });
    }
    if (trailing) {
      segments.push({ text: trailing, dir: 'rtl' });
    }
    cursor = start + rawToken.length;
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), dir: 'rtl' });
  }

  // Merge adjacent segments of identical direction
  const merged: BidiTextSegment[] = [];
  for (const seg of segments) {
    if (!seg.text) continue;
    const prev = merged[merged.length - 1];
    if (prev && prev.dir === seg.dir) {
      prev.text += seg.text;
    } else {
      merged.push({ ...seg });
    }
  }
  return merged;
}
