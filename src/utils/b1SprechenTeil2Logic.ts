import type {
  B1SprechenTeil2CategoryId,
  B1SprechenTeil2CategoryMeta,
  B1SprechenTeil2ProgressMap,
  B1SprechenTeil2Topic,
} from '../types/b1SprechenTeil2';

export const B1_SPRECHEN_TEIL2_PROGRESS_KEY =
  'gogermany_b1_sprechen_teil2_62_v1';

export const B1_SPRECHEN_TEIL2_INSTRUCTION_DE =
  'Berichten Sie Ihrem Partner/Ihrer Partnerin über die beiden Meinungen, sagen Sie Ihre eigene Meinung und begründen Sie diese mit eigenen Erfahrungen.';

export const B1_SPRECHEN_TEIL2_INSTRUCTION_AR =
  'تحدّث مع شريكك عن الرأيين (الشخص A والشخص B)، ثم عبّر عن رأيك الشخصي وعلّله بتجاربك الخاصة.';

export const B1_SPRECHEN_TEIL2_CATEGORIES: readonly B1SprechenTeil2CategoryMeta[] =
  [
    {
      id: 'handy-internet-kommunikation',
      labelDe: 'Handy, Internet und Kommunikation',
      labelAr: 'الهاتف والإنترنت والتواصل',
      shortLabelDe: 'Handy & Internet',
    },
    {
      id: 'einkaufen-geld',
      labelDe: 'Einkaufen und Geld',
      labelAr: 'التسوق والمال',
      shortLabelDe: 'Einkaufen & Geld',
    },
    {
      id: 'essen-kochen',
      labelDe: 'Essen und Kochen',
      labelAr: 'الطعام والطبخ',
      shortLabelDe: 'Essen & Kochen',
    },
    {
      id: 'mobilitaet',
      labelDe: 'Mobilität',
      labelAr: 'التنقل والمواصلات',
      shortLabelDe: 'Mobilität',
    },
    {
      id: 'wohnen-nachbarschaft',
      labelDe: 'Wohnen und Nachbarschaft',
      labelAr: 'السكن والجيران',
      shortLabelDe: 'Wohnen & Nachbarn',
    },
    {
      id: 'urlaub-abenteuer',
      labelDe: 'Urlaub und Abenteuer',
      labelAr: 'العطلة والمغامرة',
      shortLabelDe: 'Urlaub & Abenteuer',
    },
    {
      id: 'sport-gesundheit',
      labelDe: 'Sport und Gesundheit',
      labelAr: 'الرياضة والصحة',
      shortLabelDe: 'Sport & Gesundheit',
    },
    {
      id: 'freizeit-arbeit-zeit',
      labelDe: 'Freizeit, Arbeit und Zeit',
      labelAr: 'وقت الفراغ والعمل والوقت',
      shortLabelDe: 'Freizeit & Arbeit',
    },
    {
      id: 'film-fernsehen-hobbys',
      labelDe: 'Film, Fernsehen und Hobbys',
      labelAr: 'الأفلام والتلفاز والهوايات',
      shortLabelDe: 'Film & Hobbys',
    },
    {
      id: 'familie-generationen',
      labelDe: 'Familie und Generationen',
      labelAr: 'العائلة والأجيال',
      shortLabelDe: 'Familie & Generationen',
    },
    {
      id: 'freundschaft-gaeste-feste',
      labelDe: 'Freundschaft, Gäste und Feste',
      labelAr: 'الصداقة والضيوف والاحتفالات',
      shortLabelDe: 'Freundschaft & Feste',
    },
    {
      id: 'lernen-zukunftsplaene',
      labelDe: 'Lernen und Zukunftspläne',
      labelAr: 'التعلم وخطط المستقبل',
      shortLabelDe: 'Lernen & Zukunft',
    },
  ] as const;

export function getB1SprechenTeil2CategoryMeta(
  categoryId: B1SprechenTeil2CategoryId
): B1SprechenTeil2CategoryMeta {
  return (
    B1_SPRECHEN_TEIL2_CATEGORIES.find((c) => c.id === categoryId) ??
    B1_SPRECHEN_TEIL2_CATEGORIES[0]
  );
}

/**
 * Topic 01 (Smartphone) is free for guests; Topics 02..62 require approval or admin access.
 */
export function isB1SprechenTeil2Unlocked(
  topicNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (topicNumber <= 1) return true;
  return Boolean(hasFullAccess || isAdmin);
}

export function filterB1SprechenTeil2Topics(
  topics: readonly B1SprechenTeil2Topic[],
  categoryFilter: 'ALL' | B1SprechenTeil2CategoryId,
  query: string
): B1SprechenTeil2Topic[] {
  const q = query.trim().toLowerCase();
  return topics.filter((topic) => {
    if (categoryFilter !== 'ALL' && topic.categoryId !== categoryFilter) {
      return false;
    }
    if (!q) return true;
    const catMeta = getB1SprechenTeil2CategoryMeta(topic.categoryId);
    const hay = [
      topic.code,
      String(topic.topicNumber),
      String(topic.topicNumber).padStart(2, '0'),
      topic.title,
      catMeta.labelDe,
      catMeta.labelAr,
      topic.personA,
      topic.personB,
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

export function getB1SprechenTeil2CategoryCounts(
  topics: readonly B1SprechenTeil2Topic[]
): Record<B1SprechenTeil2CategoryId, number> {
  const counts = {} as Record<B1SprechenTeil2CategoryId, number>;
  for (const cat of B1_SPRECHEN_TEIL2_CATEGORIES) {
    counts[cat.id] = 0;
  }
  for (const topic of topics) {
    counts[topic.categoryId] = (counts[topic.categoryId] ?? 0) + 1;
  }
  return counts;
}

export function pickRandomB1SprechenTeil2Topic(
  topics: readonly B1SprechenTeil2Topic[],
  excludeId?: string | null,
  rng: () => number = Math.random
): B1SprechenTeil2Topic | null {
  if (topics.length === 0) return null;
  if (topics.length === 1) return topics[0];
  const pool = excludeId ? topics.filter((t) => t.id !== excludeId) : topics;
  const activePool = pool.length > 0 ? pool : topics;
  const idx = Math.floor(rng() * activePool.length);
  return activePool[Math.min(Math.max(idx, 0), activePool.length - 1)];
}

export function loadB1SprechenTeil2Progress(): B1SprechenTeil2ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(B1_SPRECHEN_TEIL2_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as B1SprechenTeil2ProgressMap)
      : {};
  } catch {
    return {};
  }
}

export function toggleB1SprechenTeil2Practiced(
  topicId: string
): B1SprechenTeil2ProgressMap {
  const current = loadB1SprechenTeil2Progress();
  const prev = current[topicId];
  const next: B1SprechenTeil2ProgressMap = {
    ...current,
    [topicId]: {
      practiced: !prev?.practiced,
      practicedAt: new Date().toISOString(),
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        B1_SPRECHEN_TEIL2_PROGRESS_KEY,
        JSON.stringify(next)
      );
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}
