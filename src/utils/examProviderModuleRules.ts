import type { ExamCenterProvider, ExamCenterSkill } from '../types/examCenter';

export const OESD_OFFICIAL_FOUR_SKILLS: readonly ExamCenterSkill[] = [
  'lesen',
  'hoeren',
  'schreiben',
  'sprechen',
] as const;

export const OESD_B2_LESEN_NOTE_DE =
  'Enthält im offiziellen ÖSD-Format auch eine kontextbezogene Lückentext-Aufgabe – aber keinen getrennten Block Sprachbausteine wie bei telc.';

export const OESD_B2_LESEN_NOTE_AR =
  'يتضمن قسم القراءة في صيغة ÖSD B2 الرسمية أيضاً مهمة نص بفراغات مرتبط بالسياق – ولكن دون قسم مستقل باسم Sprachbausteine كما في telc.';

/**
 * Only telc has a standalone "Sprachbausteine" exam module.
 * Both ÖSD (ZB1, ZB2, ZB2/PMB, etc.) and Goethe-Zertifikat consist strictly of
 * the 4 official parts: Lesen, Hören, Schreiben, Sprechen.
 */
export function providerHasSprachbausteineModule(
  provider: ExamCenterProvider | string
): boolean {
  return provider === 'telc';
}

/**
 * Filters any list of skill descriptors (sections, tabs, cards, chips) so that
 * standalone "Sprachbausteine" items are hidden for ÖSD and Goethe, while all
 * telc modules remain completely unchanged.
 */
export function filterSkillItemsForProvider<
  T extends { skill?: string; id?: string; telcOnly?: boolean },
>(provider: ExamCenterProvider, items: readonly T[]): T[] {
  if (providerHasSprachbausteineModule(provider)) {
    return [...items];
  }
  return items.filter(
    (item) =>
      !item.telcOnly &&
      item.skill !== 'sprachbausteine' &&
      item.id !== 'sprachbausteine'
  );
}

/**
 * Resolves a safe active/initial skill for a provider, preventing ÖSD or Goethe
 * from landing on a hidden "sprachbausteine" tab.
 */
export function resolveInitialExamSkillForProvider(
  provider: ExamCenterProvider,
  requestedSkill: ExamCenterSkill | undefined,
  availableSkills: readonly ExamCenterSkill[]
): ExamCenterSkill {
  const allowedSkills = providerHasSprachbausteineModule(provider)
    ? availableSkills
    : availableSkills.filter((skill) => skill !== 'sprachbausteine');

  if (
    requestedSkill &&
    (providerHasSprachbausteineModule(provider) ||
      requestedSkill !== 'sprachbausteine') &&
    allowedSkills.includes(requestedSkill)
  ) {
    return requestedSkill;
  }

  if (allowedSkills.includes('lesen')) {
    return 'lesen';
  }
  return allowedSkills[0] ?? 'lesen';
}

/**
 * Returns the official ÖSD B2 (ZB2) Lesen context note explaining that the ÖSD
 * Lesen module includes a contextual gap-fill task without a separate telc-style
 * Sprachbausteine block.
 */
export function getOesdB2LesenHint(
  provider: ExamCenterProvider | string,
  level: string,
  skill?: string
): string | null {
  const normalizedLevel = level.trim().toUpperCase();
  const isLesen = !skill || skill === 'lesen';
  if (provider === 'oesd' && normalizedLevel === 'B2' && isLesen) {
    return OESD_B2_LESEN_NOTE_DE;
  }
  return null;
}

/**
 * Returns the official ordered German exam part names for display.
 */
export function getOfficialSkillLabelsDe(
  provider: ExamCenterProvider
): readonly string[] {
  if (providerHasSprachbausteineModule(provider)) {
    return ['Lesen', 'Sprachbausteine', 'Hören', 'Schreiben', 'Sprechen'];
  }
  return ['Lesen', 'Hören', 'Schreiben', 'Sprechen'];
}

/**
 * Cleans legacy simulation subtitles that mentioned "Sprachbausteine" for non-telc exams
 * without altering telc subtitles.
 */
export function formatExamSubtitleForProvider(
  provider: ExamCenterProvider,
  subtitle: string
): string {
  if (providerHasSprachbausteineModule(provider)) {
    return subtitle;
  }
  return subtitle
    .replace(/\s*·\s*Sprachbausteine(?:-Training)?/gi, '')
    .replace(/,\s*Sprachbausteine(?:-Training)?/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}
