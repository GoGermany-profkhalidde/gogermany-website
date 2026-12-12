import type {
  B1SprechenTeil3CategoryId,
  B1SprechenTeil3CategoryMeta,
  B1SprechenTeil3ProgressMap,
  B1SprechenTeil3Task,
} from '../types/b1SprechenTeil3';

export const B1_SPRECHEN_TEIL3_STORAGE_KEY =
  'gogermany_b1_sprechen_teil3_55_v1';

export const B1_SPRECHEN_TEIL3_CATEGORIES: readonly B1SprechenTeil3CategoryMeta[] =
  [
    {
      id: 'feste-treffen',
      labelDe: 'Feste und Treffen vorbereiten',
      labelAr: 'تحضير الحفلات واللقاءات',
    },
    {
      id: 'veranstaltungen-firma',
      labelDe: 'Veranstaltungen in der Firma',
      labelAr: 'فعاليات في الشركة',
    },
    {
      id: 'gemeinsame-abende',
      labelDe: 'Gemeinsame Abende gestalten',
      labelAr: 'تنظيم أمسيات مشتركة',
    },
    {
      id: 'tagesausflug-planen',
      labelDe: 'Einen Tagesausflug planen',
      labelAr: 'التخطيط لرحلة يومية',
    },
    {
      id: 'reisen-uebernachtungen',
      labelDe: 'Reisen und Übernachtungen planen',
      labelAr: 'التخطيط للسفر والمبيت',
    },
    {
      id: 'schiffsreise',
      labelDe: 'Mit dem Schiff reisen',
      labelAr: 'السفر بالباخرة',
    },
    {
      id: 'kurs-auswaehlen',
      labelDe: 'Einen Kurs auswählen',
      labelAr: 'اختيار دورة تدريبية',
    },
    {
      id: 'kochen-essen',
      labelDe: 'Kochen lernen und gemeinsam essen',
      labelAr: 'تعلم الطبخ والأكل المشترك',
    },
    {
      id: 'deutsch-lernen',
      labelDe: 'Deutsch lernen und üben',
      labelAr: 'تعلم وممارسة الألمانية',
    },
    {
      id: 'kinder-betreuen',
      labelDe: 'Kinder betreuen',
      labelAr: 'رعاية الأطفال',
    },
    {
      id: 'im-alltag-helfen',
      labelDe: 'Im Alltag helfen',
      labelAr: 'المساعدة في الحياة اليومية',
    },
    {
      id: 'bauen-renovieren',
      labelDe: 'Gemeinsam bauen und renovieren',
      labelAr: 'البناء والتجديد المشترك',
    },
    {
      id: 'hilfsaktion-planen',
      labelDe: 'Eine Hilfsaktion planen',
      labelAr: 'تنظيم حملة مساعدة وتبرعات',
    },
    {
      id: 'einzelthemen',
      labelDe: 'Einzelthemen',
      labelAr: 'مواضيع منفردة',
    },
  ] as const;

export function getB1SprechenTeil3CategoryMeta(
  categoryId: B1SprechenTeil3CategoryId
): B1SprechenTeil3CategoryMeta {
  return (
    B1_SPRECHEN_TEIL3_CATEGORIES.find((c) => c.id === categoryId) ??
    B1_SPRECHEN_TEIL3_CATEGORIES[0]
  );
}

/**
 * Aufgabe 01 (Nachbarin bei großem Familientreffen helfen) is free for guests;
 * Aufgaben 02–55 require full access or admin approval.
 */
export function isB1SprechenTeil3Unlocked(
  taskNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (taskNumber === 1) return true;
  return Boolean(hasFullAccess || isAdmin);
}

export function getB1SprechenTeil3CategoryCounts(
  tasks: readonly B1SprechenTeil3Task[]
): Record<B1SprechenTeil3CategoryId, number> {
  const counts = {} as Record<B1SprechenTeil3CategoryId, number>;
  for (const cat of B1_SPRECHEN_TEIL3_CATEGORIES) {
    counts[cat.id] = 0;
  }
  for (const task of tasks) {
    counts[task.categoryId] = (counts[task.categoryId] ?? 0) + 1;
  }
  return counts;
}

export function filterB1SprechenTeil3Tasks(
  tasks: readonly B1SprechenTeil3Task[],
  categoryId: 'ALL' | B1SprechenTeil3CategoryId,
  searchQuery: string
): B1SprechenTeil3Task[] {
  const q = searchQuery.trim().toLowerCase();
  return tasks.filter((task) => {
    if (categoryId !== 'ALL' && task.categoryId !== categoryId) {
      return false;
    }
    if (!q) return true;
    const cat = getB1SprechenTeil3CategoryMeta(task.categoryId);
    const hay = [
      String(task.taskNumber),
      String(task.taskNumber).padStart(2, '0'),
      task.code,
      task.title,
      task.aufgabeDe,
      task.summaryAr,
      task.isTraining ? 'training trainingsfassung' : '',
      cat.labelDe,
      cat.labelAr,
      ...task.planungspunkte,
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

export function pickRandomB1SprechenTeil3Task(
  tasks: readonly B1SprechenTeil3Task[],
  excludeId?: string | null,
  rng: () => number = Math.random
): B1SprechenTeil3Task | null {
  if (tasks.length === 0) return null;
  const pool =
    tasks.length > 1 && excludeId
      ? tasks.filter((t) => t.id !== excludeId)
      : tasks;
  const index = Math.floor(rng() * pool.length);
  return pool[Math.max(0, Math.min(pool.length - 1, index))] ?? tasks[0];
}

export function loadB1SprechenTeil3Progress(): B1SprechenTeil3ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(B1_SPRECHEN_TEIL3_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function toggleB1SprechenTeil3Practiced(
  taskId: string
): B1SprechenTeil3ProgressMap {
  const current = loadB1SprechenTeil3Progress();
  const nextPracticed = !current[taskId]?.practiced;
  const next: B1SprechenTeil3ProgressMap = {
    ...current,
    [taskId]: {
      practiced: nextPracticed,
      updatedAt: new Date().toISOString(),
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        B1_SPRECHEN_TEIL3_STORAGE_KEY,
        JSON.stringify(next)
      );
    } catch {
      // ignore quota errors
    }
  }
  return next;
}
