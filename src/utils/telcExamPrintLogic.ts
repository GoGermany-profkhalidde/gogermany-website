import type {
  PrintableExamModule,
  TelcExamPrintDocumentModel,
  TelcOralRubricModel,
  TelcPrintableExamSet,
  TelcPrintLevel,
  TelcPrintMode,
  TelcPrintModuleId,
  TelcPrintModuleMeta,
  TelcPrintSourceGroup,
  TelcQuickPreset,
} from '../types/telcExamPrintCenter';

export const TELC_PRINT_LEVELS: readonly TelcPrintLevel[] = ['A1', 'A2', 'B1', 'B2'];

export const TELC_PRINT_MODULES_META: readonly TelcPrintModuleMeta[] = [
  {
    id: 'hoeren-1',
    labelDe: 'Hören – Teil 1 (Ansagen / Globalverstehen)',
    shortLabelDe: 'Hören T1',
    group: 'hoeren',
    allowedLevels: ['A2', 'B1'],
    noteDe: 'A2 & B1 Spezial',
  },
  {
    id: 'hoeren-2',
    labelDe: 'Hören – Teil 2 (Radio / Interview)',
    shortLabelDe: 'Hören T2',
    group: 'hoeren',
    allowedLevels: ['A2', 'B1'],
    noteDe: 'A2 & B1 Spezial',
  },
  {
    id: 'hoeren-3',
    labelDe: 'Hören – Teil 3 (Alltagsgespräch / Durchsagen)',
    shortLabelDe: 'Hören T3',
    group: 'hoeren',
    allowedLevels: ['A2', 'B1'],
    noteDe: 'A2 & B1 Spezial',
  },
  {
    id: 'lesen-1',
    labelDe: 'Leseverstehen – Teil 1',
    shortLabelDe: 'Lesen T1',
    group: 'lesen',
    allowedLevels: ['A1', 'A2', 'B1', 'B2'],
  },
  {
    id: 'lesen-2',
    labelDe: 'Leseverstehen – Teil 2',
    shortLabelDe: 'Lesen T2',
    group: 'lesen',
    allowedLevels: ['A1', 'A2', 'B1', 'B2'],
  },
  {
    id: 'lesen-3',
    labelDe: 'Leseverstehen – Teil 3',
    shortLabelDe: 'Lesen T3',
    group: 'lesen',
    allowedLevels: ['A1', 'A2', 'B1', 'B2'],
  },
  {
    id: 'sprachbausteine-1',
    labelDe: 'Sprachbausteine – Teil 1',
    shortLabelDe: 'SB T1',
    group: 'sprachbausteine',
    allowedLevels: ['A2', 'B1', 'B2'],
    noteDe: 'bei A2–B2',
  },
  {
    id: 'sprachbausteine-2',
    labelDe: 'Sprachbausteine – Teil 2',
    shortLabelDe: 'SB T2',
    group: 'sprachbausteine',
    allowedLevels: ['A2', 'B1', 'B2'],
    noteDe: 'bei A2–B2',
  },
  {
    id: 'schreiben-1',
    labelDe: 'Schreiben – Teil 1 (Formular · Aufgaben 16–20)',
    shortLabelDe: 'Schreiben T1',
    group: 'schreiben',
    allowedLevels: ['A2'],
    noteDe: 'Start Deutsch 2',
  },
  {
    id: 'schreiben-2',
    labelDe: 'Schreiben – Brief / E-Mail / Beschwerde',
    shortLabelDe: 'Schreiben',
    group: 'schreiben',
    allowedLevels: ['A2', 'B1', 'B2'],
    noteDe: 'A2, B1 & B2 Spezial',
  },
  {
    id: 'muendlich-1',
    labelDe: 'Mündliche Prüfung – Teil 1 (Kontaktaufnahme / Sich vorstellen)',
    shortLabelDe: 'Mündlich T1',
    group: 'muendlich',
    allowedLevels: ['A1', 'A2', 'B1', 'B2'],
  },
  {
    id: 'muendlich-2',
    labelDe: 'Mündliche Prüfung – Teil 2 (Diskussion / Aufgabenkarte)',
    shortLabelDe: 'Mündlich T2',
    group: 'muendlich',
    allowedLevels: ['A1', 'A2', 'B1', 'B2'],
  },
  {
    id: 'muendlich-3',
    labelDe: 'Mündliche Prüfung – Teil 3 (Problemlösung / Gemeinsam etwas planen)',
    shortLabelDe: 'Mündlich T3',
    group: 'muendlich',
    allowedLevels: ['A1', 'A2', 'B1', 'B2'],
  },
];

export const ORAL_MODULE_IDS: readonly TelcPrintModuleId[] = [
  'muendlich-1',
  'muendlich-2',
  'muendlich-3',
];

export const WRITTEN_MODULE_IDS: readonly TelcPrintModuleId[] = [
  'hoeren-1',
  'hoeren-2',
  'hoeren-3',
  'lesen-1',
  'lesen-2',
  'lesen-3',
  'sprachbausteine-1',
  'sprachbausteine-2',
  'schreiben-1',
  'schreiben-2',
];

export function isModuleAllowedForLevel(
  moduleId: TelcPrintModuleId,
  level: TelcPrintLevel
): boolean {
  const meta = TELC_PRINT_MODULES_META.find((m) => m.id === moduleId);
  return Boolean(meta && meta.allowedLevels.includes(level));
}

export function getAvailableModulesForSet(
  examSet: TelcPrintableExamSet
): TelcPrintModuleId[] {
  return TELC_PRINT_MODULES_META.filter(
    (m) => m.allowedLevels.includes(examSet.level) && Boolean(examSet.modules[m.id])
  ).map((m) => m.id);
}

export function sanitizeModuleSelection(
  selected: readonly TelcPrintModuleId[],
  examSet: TelcPrintableExamSet
): TelcPrintModuleId[] {
  const availableSet = new Set(getAvailableModulesForSet(examSet));
  return TELC_PRINT_MODULES_META.map((m) => m.id).filter(
    (id) => availableSet.has(id) && selected.includes(id)
  );
}

export function applyQuickSelectionPreset(
  preset: TelcQuickPreset,
  examSet: TelcPrintableExamSet
): TelcPrintModuleId[] {
  const available = getAvailableModulesForSet(examSet);
  switch (preset) {
    case 'all':
      return available;
    case 'written':
      return available.filter((id) => WRITTEN_MODULE_IDS.includes(id));
    case 'oral':
      return available.filter((id) => ORAL_MODULE_IDS.includes(id));
    case 'clear':
      return [];
  }
}

export function filterTelcPrintExamSets(
  sets: readonly TelcPrintableExamSet[],
  level: TelcPrintLevel,
  sourceFilter: 'ALL' | TelcPrintSourceGroup,
  searchQuery: string
): TelcPrintableExamSet[] {
  const q = searchQuery.trim().toLowerCase();
  return sets.filter((set) => {
    if (set.level !== level) return false;
    if (sourceFilter !== 'ALL' && set.sourceGroup !== sourceFilter) return false;
    if (!q) return true;
    return set.searchText.includes(q);
  });
}

export function pickRandomTelcExamSet(
  sets: readonly TelcPrintableExamSet[],
  currentId: string | null,
  rng: () => number = Math.random
): TelcPrintableExamSet | null {
  if (sets.length === 0) return null;
  if (sets.length === 1) return sets[0];
  const candidates = sets.filter((s) => s.id !== currentId);
  const pool = candidates.length > 0 ? candidates : sets;
  const idx = Math.floor(rng() * pool.length) % pool.length;
  return pool[idx];
}

export function hasAnyOralModuleSelected(
  selectedModuleIds: readonly TelcPrintModuleId[]
): boolean {
  return selectedModuleIds.some((id) => ORAL_MODULE_IDS.includes(id));
}

export function getOfficialTelcOralScoreConfig(level: TelcPrintLevel): {
  maxTotalPoints: number;
  passThresholdPoints: number;
  partWeights: [string, string, string];
  languageWeights: [string, string, string, string];
} {
  switch (level) {
    case 'A1':
      return {
        maxTotalPoints: 15,
        passThresholdPoints: 9,
        partWeights: ['3 Pkt.', '6 Pkt.', '6 Pkt.'],
        languageWeights: ['A–D', 'A–D', 'A–D', 'A–D'],
      };
    case 'A2':
      return {
        maxTotalPoints: 15,
        passThresholdPoints: 9,
        partWeights: ['3 Pkt.', '6 Pkt.', '6 Pkt.'],
        languageWeights: ['A–D', 'A–D', 'A–D', 'A–D'],
      };
    case 'B1':
      return {
        maxTotalPoints: 75,
        passThresholdPoints: 45,
        partWeights: ['15 Pkt.', '30 Pkt.', '30 Pkt.'],
        languageWeights: ['In T1–T3', 'In T1–T3', 'In T1–T3', 'In T1–T3'],
      };
    case 'B2':
      return {
        maxTotalPoints: 75,
        passThresholdPoints: 45,
        partWeights: ['15 Pkt.', '30 Pkt.', '30 Pkt.'],
        languageWeights: ['In T1–T3', 'In T1–T3', 'In T1–T3', 'In T1–T3'],
      };
  }
}

export function buildTelcOralRubricModel(
  level: TelcPrintLevel,
  examTitleDe: string,
  selectedModuleIds: readonly TelcPrintModuleId[]
): TelcOralRubricModel {
  const cfg = getOfficialTelcOralScoreConfig(level);
  return {
    level,
    examTitleDe,
    examinerName: 'Prof. Khalid',
    maxTotalPoints: cfg.maxTotalPoints,
    passThresholdPoints: cfg.passThresholdPoints,
    gradeLegend: [
      { code: 'A', labelDe: 'voll erfüllt' },
      { code: 'B', labelDe: 'weitgehend erfüllt' },
      { code: 'C', labelDe: 'teilweise erfüllt' },
      { code: 'D', labelDe: 'nicht erfüllt' },
    ],
    taskRows: [
      {
        id: 'inhalt-t1',
        category: 'inhalt',
        titleDe: 'Teil 1: Kontaktaufnahme / Sich vorstellen',
        subtitleDe: 'Inhaltliche Angemessenheit & Aufgabenbewältigung',
        maxPointsPerCriterion: cfg.partWeights[0],
        selectedForExam: selectedModuleIds.includes('muendlich-1'),
      },
      {
        id: 'inhalt-t2',
        category: 'inhalt',
        titleDe: 'Teil 2: Diskussion / Gespräch über ein Thema',
        subtitleDe: 'Meinung äußern, Argumente begründen, auf Partner eingehen',
        maxPointsPerCriterion: cfg.partWeights[1],
        selectedForExam: selectedModuleIds.includes('muendlich-2'),
      },
      {
        id: 'inhalt-t3',
        category: 'inhalt',
        titleDe: 'Teil 3: Problemlösung / Gemeinsam etwas planen',
        subtitleDe: 'Vorschläge einbringen, abwägen, Einigung erzielen',
        maxPointsPerCriterion: cfg.partWeights[2],
        selectedForExam: selectedModuleIds.includes('muendlich-3'),
      },
    ],
    languageRows: [
      {
        id: 'sprache-ausdruck',
        category: 'sprache',
        titleDe: '1. Ausdrucksfähigkeit',
        subtitleDe: `Wortschatz & Redemittel auf Niveau ${level}`,
        maxPointsPerCriterion: cfg.languageWeights[0],
        selectedForExam: true,
      },
      {
        id: 'sprache-korrektheit',
        category: 'sprache',
        titleDe: '2. Korrektheit',
        subtitleDe: 'Grammatik, Morphologie & Satzbau',
        maxPointsPerCriterion: cfg.languageWeights[1],
        selectedForExam: true,
      },
      {
        id: 'sprache-fluessigkeit',
        category: 'sprache',
        titleDe: '3. Flüssigkeit & Interaktion',
        subtitleDe: 'Reaktionsfähigkeit, Gesprächsfluss & Partnerbezug',
        maxPointsPerCriterion: cfg.languageWeights[2],
        selectedForExam: true,
      },
      {
        id: 'sprache-aussprache',
        category: 'sprache',
        titleDe: '4. Aussprache & Intonation',
        subtitleDe: 'Verständlichkeit, Wortakzent & Satzmelodie',
        maxPointsPerCriterion: cfg.languageWeights[3],
        selectedForExam: true,
      },
    ],
  };
}

export function estimateTelcPrintPages(
  examSet: TelcPrintableExamSet,
  selectedModuleIds: readonly TelcPrintModuleId[],
  includeSpeakingHelp: boolean,
  mode: TelcPrintMode
): number {
  const validIds = sanitizeModuleSelection(selectedModuleIds, examSet);
  if (validIds.length === 0) return 0;

  if (mode === 'teacher') {
    let units = 0;
    for (const id of validIds) {
      const mod = examSet.modules[id];
      if (!mod) continue;
      if (mod.kind === 'hoeren') {
        units += 0.8;
      } else if (mod.kind === 'lesen') {
        units += Math.max(0.45, mod.questions.length * 0.08);
      } else if (mod.kind === 'sprachbausteine') {
        units += 0.55;
      } else if (mod.kind === 'schreiben') {
        units += 0.5;
      } else {
        units += 0.35;
      }
    }
    const oralRubricExtraPage = hasAnyOralModuleSelected(validIds) ? 1 : 0;
    return Math.max(1, Math.ceil(units) + oralRubricExtraPage);
  }

  let units = 0;
  for (const id of validIds) {
    const mod = examSet.modules[id];
    if (!mod) continue;
    if (mod.kind === 'hoeren') {
      units += 0.85;
    } else if (mod.kind === 'lesen') {
      if (id === 'lesen-1') units += 1.3;
      else if (id === 'lesen-2') units += 1.25;
      else units += 1.45;
    } else if (mod.kind === 'sprachbausteine') {
      units += 0.95;
    } else if (mod.kind === 'schreiben') {
      units += 0.85;
    } else {
      units += includeSpeakingHelp ? 0.9 : 0.55;
    }
  }
  return Math.max(1, Math.ceil(units));
}

export function buildTelcExamPrintDocument(
  examSet: TelcPrintableExamSet,
  selectedModuleIds: readonly TelcPrintModuleId[],
  mode: TelcPrintMode,
  includeSpeakingHelpOnStudentSheet: boolean
): TelcExamPrintDocumentModel {
  const validIds = sanitizeModuleSelection(selectedModuleIds, examSet);
  const modules: PrintableExamModule[] = validIds
    .map((id) => examSet.modules[id])
    .filter((m): m is PrintableExamModule => Boolean(m));

  const isTeacherSheet = mode === 'teacher';
  const includeOralRubric = isTeacherSheet && hasAnyOralModuleSelected(validIds);
  const oralRubric = includeOralRubric
    ? buildTelcOralRubricModel(examSet.level, examSet.title, validIds)
    : null;

  const estimatedPages = estimateTelcPrintPages(
    examSet,
    validIds,
    includeSpeakingHelpOnStudentSheet,
    mode
  );

  return {
    mode,
    isTeacherSheet,
    level: examSet.level,
    examId: examSet.id,
    examTitle: examSet.title,
    examSubtitle: examSet.subtitleDe,
    sourceLabelDe: examSet.sourceLabelDe,
    headerLeftRed: 'GOGERMANY · DOZENT-STUDIO (PROF. KHALID)',
    headerRightNavy: isTeacherSheet
      ? `TELC DEUTSCH ${examSet.level} · LÖSUNGSBLATT (DOZENTEN-VERSION)`
      : `TELC DEUTSCH ${examSet.level} · MODELLPRÜFUNG`,
    watermarkLine1: 'GOGERMANY',
    watermarkLine2: 'Deutsch lernen mit Prof. Khalid',
    watermarkDomain: 'gogermany.club',
    includeSpeakingHelpOnStudentSheet: isTeacherSheet
      ? false
      : includeSpeakingHelpOnStudentSheet,
    selectedModuleIds: validIds,
    modules,
    oralRubric,
    estimatedPages,
    footerLeft: `GoGermany · Dozent-Studio (Prof. Khalid) · telc Deutsch ${examSet.level}`,
    footerRight: isTeacherSheet
      ? 'Lösungsblatt (Dozenten-Version) · gogermany.club'
      : 'Prüfungsbogen (Schüler-Version) · gogermany.club',
  };
}
