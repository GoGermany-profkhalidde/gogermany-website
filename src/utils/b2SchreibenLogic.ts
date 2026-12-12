import type {
  B2SchreibenCategoryId,
  B2SchreibenGroup,
  B2SchreibenProgressMap,
  B2SchreibenSatzbaustein,
  B2SchreibenTopic,
  B2SchreibenWordStatus,
} from '../types/b2Schreiben';

export const B2_SCHREIBEN_TARGET_MIN_WORDS = 150;
export const B2_SCHREIBEN_TARGET_MAX_WORDS = 180;
export const B2_SCHREIBEN_TIMER_SECONDS = 30 * 60;
export const B2_SCHREIBEN_STORAGE_KEY = 'gogermany_b2_schreiben_63_v1';

export const GERMAN_UMLAUT_KEYS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'] as const;

export const B2_SCHREIBEN_CATEGORY_LABELS: Record<
  B2SchreibenCategoryId,
  { labelDe: string; labelAr: string }
> = {
  'freizeit-events': { labelDe: 'Freizeit & Events', labelAr: 'الترفيه والفعاليات' },
  'technik-online': { labelDe: 'Technik & Online-Shop', labelAr: 'التقنية والتسوق الإلكتروني' },
  'reisen-hotel': { labelDe: 'Reisen & Hotel', labelAr: 'السفر والفنادق' },
  'wohnen-umzug': { labelDe: 'Wohnen & Umzug', labelAr: 'السكن والانتقال' },
  'kurse-bildung': { labelDe: 'Kurse & Bildung', labelAr: 'الدورات والتعليم' },
  'service-versicherung': { labelDe: 'Service & Versicherung', labelAr: 'الخدمات والتأمين' },
  'essen-gesundheit': { labelDe: 'Essen & Gesundheit', labelAr: 'الطعام والصحة' },
};

/**
 * Verbatim Schreibwerkstatt Satzbausteine from PDF pages 4–5 (14 core patterns).
 */
export const B2_SCHREIBEN_SATZBAUSTEINE: readonly B2SchreibenSatzbaustein[] = [
  {
    id: 'sb-01',
    questionDe: 'Warum haben Sie sich dafür entschieden?',
    labelAr: 'سبب الاختيار',
    templateDe: 'Ich habe mich für … entschieden, weil …',
  },
  {
    id: 'sb-02',
    questionDe: 'Was hat Sie besonders interessiert?',
    labelAr: 'ما الذي أثار اهتمامك',
    templateDe: 'Besonders interessant fand ich …, weil …',
  },
  {
    id: 'sb-03',
    questionDe: 'Was hatten Sie erwartet?',
    labelAr: 'التوقع قبل التجربة',
    templateDe: 'Nach dem Lesen Ihrer Anzeige hatte ich erwartet, dass …',
  },
  {
    id: 'sb-04',
    questionDe: 'Was haben Sie sich erhofft?',
    labelAr: 'الهدف الشخصي',
    templateDe: 'Ich hatte gehofft, dass ich danach … kann.',
  },
  {
    id: 'sb-05',
    questionDe: 'Welche Probleme gab es?',
    labelAr: 'المشكلة والتفاصيل',
    templateDe: 'Leider … Zum Beispiel … Deshalb konnte ich … nicht.',
  },
  {
    id: 'sb-06',
    questionDe: 'Welche Erfahrungen hatten Sie früher?',
    labelAr: 'المقارنة بتجربة سابقة',
    templateDe: 'Bei einem ähnlichen Angebot war das besser. Damals …',
  },
  {
    id: 'sb-07',
    questionDe: 'Wie hat der Mitarbeiter reagiert?',
    labelAr: 'رد فعل الموظف',
    templateDe: 'Als ich das Problem erklärte, sagte der Mitarbeiter, dass …',
  },
  {
    id: 'sb-08',
    questionDe: 'Wie reagierten die Gäste?',
    labelAr: 'رد فعل الضيوف',
    templateDe: 'Einige Gäste waren enttäuscht und fragten, ob …',
  },
  {
    id: 'sb-09',
    questionDe: 'Was hat Ihnen gefallen?',
    labelAr: 'نقطة إيجابية',
    templateDe: 'Gut gefallen hat mir …, weil …',
  },
  {
    id: 'sb-10',
    questionDe: 'Welche Folgen hatte das?',
    labelAr: 'النتيجة أو الضرر',
    templateDe: 'Dadurch wurde … beschädigt. / Nach der Anwendung hatte ich …',
  },
  {
    id: 'sb-11',
    questionDe: 'Was könnte man verbessern?',
    labelAr: 'اقتراح تحسين',
    templateDe: 'Ich schlage vor, dass Sie …',
  },
  {
    id: 'sb-12',
    questionDe: 'Was erwarten Sie jetzt?',
    labelAr: 'الحل المطلوب / التعويض',
    templateDe: 'Ich bitte Sie, mir … zu schicken / zu ersetzen / zu erstatten.',
  },
  {
    id: 'sb-13',
    questionDe: 'Was werden Sie tun, wenn sich nichts ändert?',
    labelAr: 'قرار مشروط',
    templateDe: 'Wenn sich nichts ändert, werde ich …',
  },
  {
    id: 'sb-14',
    questionDe: 'Bei welchen Gelegenheiten haben Sie es benutzt?',
    labelAr: 'مناسبة الاستعمال',
    templateDe: 'Ich habe … vor allem beim … benutzt.',
  },
];

export const B2_SCHREIBEN_TRANSFER_TIPP = {
  titleDe: 'Vom Punkt zum Absatz: Versprechen → Problem → Folge',
  titleAr: 'من النقطة إلى الفقرة: الوعد ← المشكلة ← النتيجة',
  exampleDe:
    'In Ihrer Anzeige stand, dass Ihr Service rund um die Uhr erreichbar ist. Leider hat bei meinen drei Anrufen niemand abgenommen. Deshalb konnte ich das Problem erst am nächsten Tag melden.',
  tipAr:
    'ضع خطًا تحت المطلوب الأساسي في كل نقطة. إذا كانت النقطة تحتوي على جزأين فأجب عنهما معًا، وأضف توقيتًا أو نتيجة واضحة لتقوية رسالتك.',
} as const;

export function countGermanWords(text: string): number {
  const normalized = text.trim();
  if (!normalized) return 0;
  return normalized.split(/\s+/).filter((token) => /[A-Za-zÄÖÜäöüß0-9]/.test(token)).length;
}

export function getWordCountStatus(wordCount: number): B2SchreibenWordStatus {
  if (wordCount <= 0) return 'empty';
  if (wordCount < B2_SCHREIBEN_TARGET_MIN_WORDS) return 'too-short';
  if (wordCount <= B2_SCHREIBEN_TARGET_MAX_WORDS) return 'optimal';
  return 'over-limit';
}

export function insertTextAtCursor(
  value: string,
  insertion: string,
  selectionStart: number,
  selectionEnd: number
): { nextValue: string; nextCaret: number } {
  const safeStart = Math.max(0, Math.min(selectionStart, value.length));
  const safeEnd = Math.max(safeStart, Math.min(selectionEnd, value.length));
  const nextValue = value.slice(0, safeStart) + insertion + value.slice(safeEnd);
  return {
    nextValue,
    nextCaret: safeStart + insertion.length,
  };
}

export function formatCountdownMmSs(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function isB2SchreibenTopicUnlocked(
  topicNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (topicNumber === 1) return true;
  return hasFullAccess || isAdmin;
}

export function filterB2SchreibenTopics(
  topics: readonly B2SchreibenTopic[],
  groupFilter: 'all' | B2SchreibenGroup,
  searchQuery: string
): B2SchreibenTopic[] {
  const q = searchQuery.trim().toLowerCase();
  return topics.filter((t) => {
    if (groupFilter !== 'all' && t.group !== groupFilter) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      String(t.topicNumber),
      String(t.topicNumber).padStart(2, '0'),
      t.code,
      t.title,
      t.offerTitle,
      t.categoryTagDe,
      t.categoryTagAr,
      t.situationPromptDe,
      t.situationAr,
      ...t.guidePoints.map((gp) => `${gp.textDe} ${gp.textAr}`),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function pickRandomB2SchreibenTopic(
  topics: readonly B2SchreibenTopic[],
  excludeId?: string,
  rng: () => number = Math.random
): B2SchreibenTopic | null {
  if (topics.length === 0) return null;
  if (topics.length === 1) return topics[0];
  const candidates = excludeId ? topics.filter((t) => t.id !== excludeId) : [...topics];
  const pool = candidates.length > 0 ? candidates : topics;
  const idx = Math.floor(Math.max(0, Math.min(0.999999, rng())) * pool.length);
  return pool[idx] ?? pool[0];
}

export function formatModelLetterBodyText(topic: B2SchreibenTopic): string {
  return topic.modelLetter.bodyParagraphs.join('\n\n');
}

export function formatModelLetterFullText(topic: B2SchreibenTopic): string {
  const { betreff, anrede, bodyParagraphs, grussformel, signature } = topic.modelLetter;
  return [
    `Betreff: ${betreff}`,
    '',
    anrede,
    '',
    ...bodyParagraphs.flatMap((p) => [p, '']),
    grussformel,
    signature,
  ].join('\n');
}

export function loadB2SchreibenProgress(): B2SchreibenProgressMap {
  try {
    const raw = localStorage.getItem(B2_SCHREIBEN_STORAGE_KEY);
    if (!raw) return { drafts: {}, completedIds: [] };
    const parsed = JSON.parse(raw) as Partial<B2SchreibenProgressMap>;
    return {
      drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      lastTopicId: typeof parsed.lastTopicId === 'string' ? parsed.lastTopicId : undefined,
    };
  } catch {
    return { drafts: {}, completedIds: [] };
  }
}

export function saveB2SchreibenProgress(progress: B2SchreibenProgressMap): void {
  try {
    localStorage.setItem(B2_SCHREIBEN_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
