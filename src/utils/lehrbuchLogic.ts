import { LEHRBUCH_BAND_1_A1 } from '../data/lehrbuchA1';
import { LEHRBUCH_BAND_2_A2 } from '../data/lehrbuchA2';
import { LEHRBUCH_B1_VOLUME } from '../data/lehrbuchB1';
import { LEHRBUCH_B2_VOLUME } from '../data/lehrbuchB2';
import { LEHRBUCH_C1_VOLUME } from '../data/lehrbuchC1';
import { LEHRBUCH_C2_VOLUME } from '../data/lehrbuchC2';
import type {
  LehrbuchChapter,
  LehrbuchLevel,
  LehrbuchPrintMode,
  LehrbuchVocabItem,
  LehrbuchVolume,
} from '../types/lehrbuch';

export const DEFAULT_GOGERMANY_LOGO_SRC =
  '/assets/aistudio/2711b6f6-e712-439b-8330-bbcafaf174ae_722c2b93.jpg';

export const LEHRBUCH_LEVELS: readonly LehrbuchLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const LEHRBUCH_VOLUMES: readonly LehrbuchVolume[] = [
  LEHRBUCH_BAND_1_A1,
  LEHRBUCH_BAND_2_A2,
  LEHRBUCH_B1_VOLUME,
  LEHRBUCH_B2_VOLUME,
  LEHRBUCH_C1_VOLUME,
  LEHRBUCH_C2_VOLUME,
];

export interface LehrbuchGlossaryEntry extends LehrbuchVocabItem {
  chapterNumber: number;
  chapterTitle: string;
}

export interface LehrbuchValidationResult {
  ok: boolean;
  totalTasks: number;
  issues: string[];
}

export function getLehrbuchVolume(level: LehrbuchLevel): LehrbuchVolume {
  const found = LEHRBUCH_VOLUMES.find((vol) => vol.level === level);
  return found ?? LEHRBUCH_BAND_1_A1;
}

export function getAllDefaultLehrbuchChapters(): LehrbuchChapter[] {
  return LEHRBUCH_VOLUMES.flatMap((vol) => vol.chapters);
}

export function applyLehrbuchOverrides(
  volumes: readonly LehrbuchVolume[],
  overrides: Readonly<Record<string, LehrbuchChapter>>
): LehrbuchVolume[] {
  return volumes.map((vol) => {
    const defaultIds = new Set(vol.chapters.map((ch) => ch.id));
    const mergedDefaults = vol.chapters.map((chapter) => overrides[chapter.id] ?? chapter);
    const appendedImported = Object.values(overrides)
      .filter((ch) => ch.level === vol.level && !defaultIds.has(ch.id))
      .sort((a, b) => a.chapterNumber - b.chapterNumber || a.id.localeCompare(b.id));
    return {
      ...vol,
      chapters: [...mergedDefaults, ...appendedImported],
    };
  });
}

export function getBandVocabGlossary(volume: LehrbuchVolume): LehrbuchGlossaryEntry[] {
  const seen = new Set<string>();
  const entries: LehrbuchGlossaryEntry[] = [];
  for (const chapter of volume.chapters) {
    for (const item of chapter.vocabulary) {
      const key = item.term.trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      entries.push({
        ...item,
        chapterNumber: chapter.chapterNumber,
        chapterTitle: chapter.title,
      });
    }
  }
  return entries.sort((a, b) => a.term.localeCompare(b.term, 'de', { sensitivity: 'base' }));
}

export function countChapterTasks(chapter: LehrbuchChapter): number {
  return chapter.exerciseBlocks.reduce((sum, block) => sum + block.items.length, 0);
}

export function validateLehrbuchChapter(chapter: LehrbuchChapter): LehrbuchValidationResult {
  const issues: string[] = [];
  const seenPrompts = new Set<string>();
  let totalTasks = 0;
  const isImported = Boolean(chapter.importedSource);

  if (!chapter.title.trim()) issues.push('Kapiteltitel fehlt.');
  if (chapter.dialogue.length < 2) issues.push('Dialog benötigt mindestens 2 Beiträge.');
  const minVocab = isImported ? 1 : 4;
  if (chapter.vocabulary.length < minVocab) {
    issues.push(`Wortschatz benötigt mindestens ${minVocab} Einträge.`);
  }
  if (!chapter.grammarTitle.trim() || !chapter.grammarExplanationDe.trim()) {
    issues.push('Grammatik-Erklärung fehlt.');
  }

  for (const block of chapter.exerciseBlocks) {
    if (!block.instruction.trim()) {
      issues.push(`Block „${block.title}“ hat keine Arbeitsanweisung.`);
    }
    for (const item of block.items) {
      totalTasks += 1;
      const normPrompt = item.prompt.trim().toLowerCase();
      if (!normPrompt) {
        issues.push(`Aufgabe ${item.num}: leerer Aufgabentext.`);
      } else if (seenPrompts.has(normPrompt)) {
        issues.push(`Aufgabe ${item.num}: doppelter Satz innerhalb des Kapitels.`);
      } else {
        seenPrompts.add(normPrompt);
      }

      if (!item.answer.trim()) {
        issues.push(`Aufgabe ${item.num}: Lösung fehlt.`);
      }
      if (item.explanation.trim().length < 15) {
        issues.push(`Aufgabe ${item.num}: Begründung zu kurz oder unvollständig.`);
      }
      if (/\bmorgen\b.+\bbald\b|\bbald\b.+\bmorgen\b/i.test(item.prompt)) {
        issues.push(`Aufgabe ${item.num}: doppelte Zeitangabe (morgen/bald).`);
      }
      if (item.options && item.options.length > 0) {
        const matches = item.options.some(
          (opt) => opt.trim().toLowerCase() === item.answer.trim().toLowerCase()
        );
        if (!matches) {
          issues.push(`Aufgabe ${item.num}: Lösung stimmt mit keiner Auswahloption überein.`);
        }
      }
    }
  }

  const minTasks = isImported ? 1 : 20;
  if (totalTasks < minTasks) {
    issues.push(`Kapitel hat nur ${totalTasks} Aufgaben (mindestens ${minTasks} erforderlich).`);
  }

  return {
    ok: issues.length === 0,
    totalTasks,
    issues,
  };
}

interface CompactLehrbuchDialogueLine {
  speaker?: string;
  text?: string;
  de?: string;
  ar?: string;
}

interface CompactLehrbuchVocabItem {
  de?: string;
  term?: string;
  meta?: string;
  forms?: string;
  ar?: string;
  example?: string;
  exampleDe?: string;
}

interface CompactLehrbuchExerciseItem {
  id?: number | string;
  type?: string;
  prompt?: string;
  options?: string[];
  answer?: string;
  explanation?: string;
}

interface CompactLehrbuchChapterRaw {
  id?: string;
  number?: number;
  title?: string;
  subtitle?: string;
  cefr?: string;
  a_dialog?: {
    bridge_de_ar_darija?: string;
    title?: string;
    lines?: CompactLehrbuchDialogueLine[];
  };
  b_vocabulary?: CompactLehrbuchVocabItem[];
  c_grammar?: string[];
  d_exercises?: CompactLehrbuchExerciseItem[];
  e_speaking?: string;
  e_writing?: string;
}

interface CompactLehrbuchBundleRaw {
  brand?: string;
  domain?: string;
  band?: number;
  level?: string;
  title?: string;
  chapters?: unknown[];
}

function normalizeLehrbuchLevel(raw: unknown): LehrbuchLevel {
  const upper = String(raw ?? '').trim().toUpperCase();
  if (
    upper === 'A1' ||
    upper === 'A2' ||
    upper === 'B1' ||
    upper === 'B2' ||
    upper === 'C1' ||
    upper === 'C2'
  ) {
    return upper;
  }
  return 'A1';
}

function levelToBandNumber(level: LehrbuchLevel): number {
  const idx = LEHRBUCH_LEVELS.indexOf(level);
  return idx >= 0 ? idx + 1 : 1;
}

function mapCompactExerciseType(rawType?: string): {
  kind: 'lueckentext' | 'auswahl' | 'satzbau' | 'fehlerkorrektur' | 'umformung';
  blockTitle: string;
  instruction: string;
} {
  const t = String(rawType ?? 'gap').trim().toLowerCase();
  if (t === 'choice' || t === 'mc' || t === 'auswahl') {
    return {
      kind: 'auswahl',
      blockTitle: 'Übung · Auswahlaufgaben',
      instruction: 'Wählen Sie die grammatikalisch passende Lösung.',
    };
  }
  if (t === 'convert' || t === 'transform' || t === 'umformung') {
    return {
      kind: 'umformung',
      blockTitle: 'Übung · Umformung & Zeitangaben',
      instruction: 'Formen Sie jeden Ausdruck in die geforderte Form um.',
    };
  }
  if (t === 'error' || t === 'correction' || t === 'fehlerkorrektur') {
    return {
      kind: 'fehlerkorrektur',
      blockTitle: 'Übung · Fehlerkorrektur',
      instruction: 'Korrigieren Sie den Fehler im Satz und notieren Sie die richtige Fassung.',
    };
  }
  if (
    t === 'sentence' ||
    t === 'question' ||
    t === 'satzbau' ||
    t === 'writing' ||
    t === 'schreiben'
  ) {
    return {
      kind: 'satzbau',
      blockTitle: 'Übung · Sätze, Fragen & Schreiben',
      instruction: 'Formulieren Sie zu jeder Aufgabe einen korrekten deutschen Satz bzw. eine passende Antwort.',
    };
  }
  return {
    kind: 'lueckentext',
    blockTitle: 'Übung · Lückentext & Ergänzungen',
    instruction: 'Ergänzen Sie die passenden Wörter bzw. Formen in den Lücken.',
  };
}

function buildCompactExerciseExplanation(
  item: CompactLehrbuchExerciseItem,
  grammarRules: string[],
  chapterTitle: string
): string {
  if (typeof item.explanation === 'string' && item.explanation.trim().length >= 15) {
    return item.explanation.trim();
  }
  const ans = String(item.answer ?? '').trim();
  const prompt = String(item.prompt ?? '').trim();
  const ruleRef =
    grammarRules.length > 0 ? grammarRules.join(' · ') : `Kapitelregel zu „${chapterTitle}“`;
  return `Korrekte Lösung für „${prompt.slice(0, 65)}“ ist „${ans}“ (Regelbezug: ${ruleRef}).`;
}

function isCompactLehrbuchChapter(item: unknown): item is CompactLehrbuchChapterRaw {
  if (!item || typeof item !== 'object') return false;
  const obj = item as CompactLehrbuchChapterRaw;
  return (
    typeof obj.id === 'string' &&
    typeof obj.title === 'string' &&
    (Boolean(obj.a_dialog) || Array.isArray(obj.d_exercises) || Array.isArray(obj.b_vocabulary))
  );
}

const DEFAULT_LEHRBUCH_CHAPTER_IDS: ReadonlySet<string> = new Set(
  LEHRBUCH_VOLUMES.flatMap((vol) => vol.chapters.map((ch) => ch.id))
);

function convertCompactChapterToLehrbuch(
  raw: CompactLehrbuchChapterRaw,
  bundle: CompactLehrbuchBundleRaw,
  sourceLabel: string,
  idPrefix?: string
): LehrbuchChapter {
  const level = normalizeLehrbuchLevel(raw.cefr ?? bundle.level);
  const bandNumber =
    typeof bundle.band === 'number' && bundle.band >= 1 && bundle.band <= 6
      ? bundle.band
      : levelToBandNumber(level);
  const chapterNumber =
    typeof raw.number === 'number' && raw.number > 0 ? raw.number : 1;
  const rawId = String(raw.id ?? `${level.toLowerCase()}-imp-${chapterNumber}`).trim();
  const id = idPrefix
    ? `${idPrefix}${rawId}`
    : DEFAULT_LEHRBUCH_CHAPTER_IDS.has(rawId)
      ? `imp-${rawId}`
      : rawId;
  const title = String(raw.title ?? `Kapitel ${chapterNumber}`).trim();
  const bundleTitle = String(bundle.title ?? `Band ${bandNumber} (${level})`).trim();
  const bridge = String(raw.a_dialog?.bridge_de_ar_darija ?? '').trim();

  const dialogue = (raw.a_dialog?.lines ?? [])
    .map((line) => ({
      speaker: String(line.speaker ?? 'Sprecher').trim() || 'Sprecher',
      de: String(line.text ?? line.de ?? '').trim(),
      ar: String(line.ar ?? '').trim(),
    }))
    .filter((line) => line.de.length > 0);

  const vocabulary = (raw.b_vocabulary ?? [])
    .map((v) => ({
      term: String(v.de ?? v.term ?? '').trim(),
      forms: String(v.meta ?? v.forms ?? '').trim() || undefined,
      exampleDe: String(v.example ?? v.exampleDe ?? '').trim() || `Beispiel mit ${v.de ?? v.term ?? ''}`,
      ar: String(v.ar ?? '—').trim(),
    }))
    .filter((v) => v.term.length > 0);

  const grammarRules = (raw.c_grammar ?? [])
    .map((r) => String(r ?? '').trim())
    .filter((r) => r.length > 0);

  const grammarTableRows =
    grammarRules.length > 0
      ? grammarRules.map((rule, idx) => [`Regel ${idx + 1}`, rule])
      : [['Kernregel', `Wichtige Strukturen aus „${title}“`]];

  // Group compact exercises cleanly by mapped kind while preserving continuous numbering
  const grouped = new Map<
    string,
    {
      kind: 'lueckentext' | 'auswahl' | 'satzbau' | 'fehlerkorrektur' | 'umformung';
      title: string;
      instruction: string;
      rawItems: CompactLehrbuchExerciseItem[];
    }
  >();

  for (const ex of raw.d_exercises ?? []) {
    if (!ex || typeof ex.prompt !== 'string' || !ex.prompt.trim()) continue;
    const mapped = mapCompactExerciseType(ex.type);
    const key = mapped.kind;
    if (!grouped.has(key)) {
      grouped.set(key, {
        kind: mapped.kind,
        title: mapped.blockTitle,
        instruction: mapped.instruction,
        rawItems: [],
      });
    }
    grouped.get(key)!.rawItems.push(ex);
  }

  let runningNum = 1;
  const exerciseBlocks = Array.from(grouped.values()).map((group, idx) => ({
    id: `${id}-imp-b${idx + 1}`,
    title: `Übung ${idx + 1} · ${group.title.replace(/^Übung · /, '')}`,
    kind: group.kind,
    instruction: group.instruction,
    items: group.rawItems.map((ex) => ({
      num: String(runningNum++).padStart(2, '0'),
      prompt: String(ex.prompt ?? '').trim(),
      ...(Array.isArray(ex.options) && ex.options.length > 0 ? { options: ex.options } : {}),
      answer: String(ex.answer ?? '').trim(),
      explanation: buildCompactExerciseExplanation(ex, grammarRules, title),
    })),
  }));

  const speakingTaskDe =
    String(raw.e_speaking ?? '').trim() ||
    `Sprechen Sie im Partnerdialog über das Thema „${title}“.`;

  return {
    id,
    level,
    bandNumber,
    chapterNumber,
    title,
    subtitle:
      String(raw.subtitle ?? '').trim() ||
      `Importiertes Kapitel · ${bundleTitle} (${level})`,
    introDe: bridge || `Kompakt-Kapitel zu „${title}“ aus ${bundleTitle}.`,
    introAr: `جسر DE / AR / Darija: ${bridge || title}`,
    learningGoals: [
      `Dialog und Redemittel zum Thema „${title}“ sicher anwenden`,
      ...grammarRules.slice(0, 2),
    ],
    dialogueTitle: String(raw.a_dialog?.title ?? `Mini-Dialog · ${title}`).trim(),
    dialogue:
      dialogue.length >= 2
        ? dialogue
        : [
            { speaker: 'A', de: `Guten Tag! Sprechen wir heute über ${title}.`, ar: '' },
            { speaker: 'B', de: 'Sehr gern, ich bin bereit!', ar: '' },
          ],
    vocabulary,
    collocations: vocabulary.slice(0, 5).map((v) => v.exampleDe),
    phrases: vocabulary.slice(0, 4).map((v) => ({
      de: v.exampleDe,
      ar: v.ar,
      context: v.forms || 'Beispielsatz',
    })),
    grammarTitle: `Grammatik im Kontext · ${title}`,
    grammarExplanationDe:
      grammarRules.join(' ') || `Zentrale Grammatikregeln zu „${title}“ auf Niveau ${level}.`,
    grammarExplanationAr: `ملخص القواعد الأساسية لفصل «${title}» (${level}): ${bridge || grammarRules[0] || ''}`,
    grammarFormula: grammarRules[0] || `${title} (${level})`,
    grammarTable: {
      title: `Kernregeln · ${title}`,
      headers: ['Punkt', 'Grammatik-Regel'],
      rows: grammarTableRows,
    },
    stolperfallen: [
      {
        wrong: 'Wortstellung oder Artikel ungenau anwenden',
        correct: grammarRules[0] || vocabulary[0]?.exampleDe || title,
        tipDe: bridge || `Achten Sie auf die Kernregel in „${title}“.`,
      },
    ],
    exerciseBlocks,
    examBridge: {
      examName: `GoGermany ${level} · Sprechen & Anwendung`,
      speakingTaskDe,
      speakingTaskAr: `تدريب التحدث (${level}): ${speakingTaskDe}`,
      speakingChecklist: [
        'Wortschatz und Beispielsätze aus Abschnitt B aktiv nutzen',
        ...grammarRules.slice(0, 2),
      ],
      writingTaskDe:
        String(raw.e_writing ?? '').trim() ||
        `Schreiben Sie 4–5 eigene Sätze zum Thema „${title}“ und nutzen Sie mindestens drei Wörter aus der Wortschatz-Tabelle.`,
      writingTaskAr: `اكتب 4 إلى 5 جمل حول موضوع «${title}» مع توظيف مفردات الفصل.`,
      writingChecklist: [
        'Vollständige Sätze mit korrekter Verbposition',
        'Groß- und Kleinschreibung sowie Satzzeichen prüfen',
      ],
      examTips: [
        bridge || `Üben Sie den Dialog aus „${title}“ laut mit einer Lernpartnerin oder einem Lernpartner.`,
      ],
    },
    importedSource: sourceLabel,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Parses BOTH full GoGermany Lehrbuch backup JSON (`exerciseBlocks[]`)
 * AND compact GoGermany Band JSON (`brand`, `band`, `level`, `chapters[]` with `a_dialog`, `b_vocabulary`, `c_grammar`, `d_exercises`, `e_speaking`).
 */
export function parseLehrbuchImportJson(
  rawText: string,
  sourceLabel: string = 'JSON-Import',
  options?: { idPrefix?: string }
): LehrbuchChapter[] {
  const parsed: unknown = JSON.parse(rawText);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Ungültige Lehrbuch-JSON-Datei.');
  }
  const bundle = parsed as CompactLehrbuchBundleRaw;
  const list = Array.isArray(bundle.chapters)
    ? bundle.chapters
    : Array.isArray(parsed)
      ? parsed
      : [parsed];

  const chapters: LehrbuchChapter[] = [];
  for (const item of list) {
    if (
      item &&
      typeof item === 'object' &&
      typeof (item as LehrbuchChapter).id === 'string' &&
      typeof (item as LehrbuchChapter).title === 'string' &&
      Array.isArray((item as LehrbuchChapter).exerciseBlocks)
    ) {
      chapters.push(item as LehrbuchChapter);
    } else if (isCompactLehrbuchChapter(item)) {
      chapters.push(
        convertCompactChapterToLehrbuch(item, bundle, sourceLabel, options?.idPrefix)
      );
    }
  }

  if (chapters.length === 0) {
    throw new Error('Keine gültigen Lehrbuch-Kapitel in der Datei gefunden.');
  }
  return chapters;
}

export function escapeHtml(raw: string): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatBlankLineForPrint(prompt: string): string {
  return escapeHtml(prompt).replace(/_{3,}/g, '<span class="blank-line"></span>');
}

function buildPrintStyles(): string {
  return `
    @page { size: A4; margin: 14mm 15mm 16mm 15mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
      color: #0f172a;
      font-size: 10.5pt;
      line-height: 1.48;
      background: #ffffff;
      position: relative;
    }
    .gg-watermark {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-32deg);
      font-size: 40pt;
      font-weight: 900;
      letter-spacing: 0.08em;
      color: rgba(15, 30, 61, 0.055);
      pointer-events: none;
      user-select: none;
      white-space: nowrap;
      z-index: 0;
    }
    .gg-page-content {
      position: relative;
      z-index: 1;
    }
    .gg-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 10px 14px;
      background: #0f1e3d;
      color: #ffffff;
      border-radius: 8px;
      border-bottom: 4px solid #eab308;
      margin-bottom: 14px;
    }
    .gg-brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .gg-logo {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid #eab308;
      flex-shrink: 0;
    }
    .gg-brand-title {
      font-weight: 800;
      font-size: 13pt;
      letter-spacing: 0.02em;
    }
    .gg-brand-go { color: #f87171; }
    .gg-brand-sub {
      font-size: 8.5pt;
      color: #fde68a;
      margin-top: 2px;
    }
    .gg-doc-meta {
      text-align: right;
      font-size: 8.5pt;
      color: #e2e8f0;
    }
    .gg-badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 8.5pt;
      margin-bottom: 4px;
    }
    .gg-badge-student { background: #eab308; color: #0f172a; }
    .gg-badge-solution { background: #dc2626; color: #ffffff; }
    .tricolor-bar {
      height: 4px;
      display: flex;
      margin: -10px 0 14px 0;
      border-radius: 2px;
      overflow: hidden;
    }
    .tricolor-bar span:nth-child(1) { flex: 1; background: #111827; }
    .tricolor-bar span:nth-child(2) { flex: 1; background: #dc2626; }
    .tricolor-bar span:nth-child(3) { flex: 1; background: #eab308; }
    h1 {
      margin: 0 0 4px 0;
      font-size: 15.5pt;
      color: #0f1e3d;
    }
    .subtitle {
      color: #475569;
      font-size: 9.8pt;
      margin: 0 0 12px 0;
    }
    .module-box {
      border: 1px solid #cbd5e1;
      border-radius: 7px;
      padding: 11px 13px;
      margin-bottom: 12px;
      page-break-inside: avoid;
    }
    .module-title {
      margin: 0 0 8px 0;
      font-size: 11.5pt;
      font-weight: 800;
      color: #0f1e3d;
      border-bottom: 1.5px solid #e2e8f0;
      padding-bottom: 4px;
    }
    .ar {
      direction: rtl;
      text-align: right;
      color: #334155;
      font-size: 9.8pt;
      background: #f8fafc;
      padding: 5px 8px;
      border-right: 3px solid #eab308;
      border-radius: 3px;
      margin-top: 4px;
    }
    .dialogue-row {
      margin-bottom: 6px;
      padding-bottom: 5px;
      border-bottom: 1px dashed #e2e8f0;
    }
    .dialogue-row:last-child { border-bottom: none; margin-bottom: 0; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0;
      font-size: 9.3pt;
    }
    th {
      background: #0f1e3d;
      color: #ffffff;
      text-align: left;
      padding: 6px 8px;
      font-weight: 700;
    }
    td {
      border: 1px solid #cbd5e1;
      padding: 5px 8px;
      vertical-align: top;
    }
    tr:nth-child(even) td { background: #f8fafc; }
    .formula {
      background: #fef9c3;
      border: 1px solid #eab308;
      border-radius: 5px;
      padding: 6px 10px;
      font-weight: 700;
      font-size: 9.8pt;
      margin: 6px 0;
      color: #0f1e3d;
    }
    .stolper {
      background: #fef2f2;
      border-left: 3px solid #dc2626;
      padding: 6px 9px;
      margin: 5px 0;
      font-size: 9.3pt;
    }
    .exercise-block {
      margin-bottom: 14px;
    }
    .exercise-head {
      background: #f1f5f9;
      border-left: 4px solid #0f1e3d;
      padding: 6px 10px;
      margin-bottom: 8px;
      page-break-after: avoid;
    }
    .exercise-head strong {
      display: block;
      color: #0f1e3d;
      font-size: 10.6pt;
    }
    .exercise-head span {
      font-size: 9.4pt;
      color: #334155;
    }
    .task-item {
      margin: 6px 0;
      padding: 3px 0;
      page-break-inside: avoid;
    }
    .task-num {
      display: inline-block;
      min-width: 24px;
      font-weight: 800;
      color: #0f1e3d;
    }
    .blank-line {
      display: inline-block;
      min-width: 115px;
      border-bottom: 1px solid #334155;
      margin: 0 3px;
      vertical-align: baseline;
    }
    .write-line {
      display: block;
      height: 20px;
      border-bottom: 1px dotted #64748b;
      margin: 4px 0 4px 26px;
    }
    .options-row {
      margin: 3px 0 2px 26px;
      font-size: 9.5pt;
      color: #1e293b;
    }
    .opt-box {
      display: inline-block;
      margin-right: 14px;
    }
    .solution-row {
      border-bottom: 1px solid #e2e8f0;
      padding: 6px 0;
      page-break-inside: avoid;
    }
    .solution-ans {
      font-weight: 700;
      color: #065f46;
    }
    .solution-exp {
      color: #334155;
      font-size: 9.2pt;
      margin-top: 2px;
    }
    .qa-badge {
      display: inline-block;
      background: #ecfdf5;
      color: #065f46;
      border: 1px solid #10b981;
      border-radius: 4px;
      padding: 3px 9px;
      font-size: 8.8pt;
      font-weight: 700;
      margin-bottom: 10px;
    }
    .page-break { page-break-before: always; }
    .footer {
      margin-top: 16px;
      padding-top: 8px;
      border-top: 1px solid #cbd5e1;
      display: flex;
      justify-content: space-between;
      font-size: 8.3pt;
      color: #64748b;
    }
    ul { margin: 4px 0 4px 18px; padding: 0; }
    li { margin-bottom: 2px; }
  `;
}

function buildBrandHeaderHtml(
  docTypeLabel: string,
  badgeClass: 'gg-badge-student' | 'gg-badge-solution',
  rightMeta: string,
  logoSrc: string
): string {
  return `
    <div class="gg-header">
      <div class="gg-brand">
        <img class="gg-logo" src="${escapeHtml(logoSrc)}" alt="GoGermany Logo" />
        <div>
          <div class="gg-brand-title"><span class="gg-brand-go">GO</span>GERMANY · Lehrbuch A1–C2</div>
          <div class="gg-brand-sub">Deutsch lernen mit Prof. Khalid · www.gogermany.club</div>
        </div>
      </div>
      <div class="gg-doc-meta">
        <div class="gg-badge ${badgeClass}">${escapeHtml(docTypeLabel)}</div>
        <div>${escapeHtml(rightMeta)}</div>
      </div>
    </div>
    <div class="tricolor-bar"><span></span><span></span><span></span></div>
  `;
}

/**
 * Builds the Student A4 Print HTML for a chapter (Modules A–E).
 * STRICT RULE: NEVER includes answers or explanations anywhere in the HTML!
 */
export function buildLehrbuchStudentPrintHtml(
  chapter: LehrbuchChapter,
  logoSrc: string = DEFAULT_GOGERMANY_LOGO_SRC
): string {
  const totalTasks = countChapterTasks(chapter);

  const dialogueHtml = chapter.dialogue
    .map(
      (line) => `
      <div class="dialogue-row">
        <div><strong>${escapeHtml(line.speaker)}:</strong> ${escapeHtml(line.de)}</div>
        <div class="ar">${escapeHtml(line.ar)}</div>
      </div>`
    )
    .join('');

  const vocabRowsHtml = chapter.vocabulary
    .map(
      (v) => `
      <tr>
        <td><strong>${escapeHtml(v.term)}</strong>${v.forms ? `<br/><small>${escapeHtml(v.forms)}</small>` : ''}</td>
        <td>${escapeHtml(v.exampleDe)}</td>
        <td style="direction:rtl;text-align:right;">${escapeHtml(v.ar)}</td>
      </tr>`
    )
    .join('');

  const phrasesHtml = chapter.phrases
    .map(
      (p) => `
      <tr>
        <td>${escapeHtml(p.context || 'Redemittel')}</td>
        <td>${escapeHtml(p.de)}</td>
        <td style="direction:rtl;text-align:right;">${escapeHtml(p.ar)}</td>
      </tr>`
    )
    .join('');

  const grammarTableHtml = `
    <table>
      <thead><tr>${chapter.grammarTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
      <tbody>
        ${chapter.grammarTable.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
          .join('')}
      </tbody>
    </table>
  `;

  const stolperHtml = chapter.stolperfallen
    .map(
      (s) => `
      <div class="stolper">
        <div><strong>Falsch:</strong> ${escapeHtml(s.wrong)} &nbsp;|&nbsp; <strong>Richtig:</strong> ${escapeHtml(s.correct)}</div>
        <div>${escapeHtml(s.tipDe)}</div>
      </div>`
    )
    .join('');

  const exercisesHtml = chapter.exerciseBlocks
    .map((block) => {
      const itemsHtml = block.items
        .map((item) => {
          const letters = ['A', 'B', 'C', 'D'];
          const optionsMarkup =
            item.options && item.options.length > 0
              ? `<div class="options-row">${item.options
                  .map(
                    (opt, idx) =>
                      `<span class="opt-box">&#9744; <strong>${letters[idx] || idx + 1})</strong> ${escapeHtml(opt)}</span>`
                  )
                  .join('')}</div>`
              : block.kind !== 'lueckentext'
                ? '<span class="write-line"></span>'
                : '';

          return `
            <div class="task-item">
              <span class="task-num">${escapeHtml(item.num)}.</span>
              <span>${formatBlankLineForPrint(item.prompt)}</span>
              ${optionsMarkup}
            </div>`;
        })
        .join('');

      return `
        <div class="exercise-block">
          <div class="exercise-head">
            <strong>${escapeHtml(block.title)}</strong>
            <span>${escapeHtml(block.instruction)}</span>
          </div>
          ${itemsHtml}
        </div>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>GoGermany Lehrbuch ${escapeHtml(chapter.level)} – Kapitel ${chapter.chapterNumber} (Schülerausgabe)</title>
  <style>${buildPrintStyles()}</style>
</head>
<body>
  <div class="gg-watermark" aria-hidden="true">GOGERMANY · www.gogermany.club</div>
  <div class="gg-page-content">
  ${buildBrandHeaderHtml(
    'SCHÜLER-AUSGABE (OHNE LÖSUNGEN)',
    'gg-badge-student',
    `Band ${chapter.bandNumber} (${chapter.level}) · Kapitel ${chapter.chapterNumber}`,
    logoSrc
  )}

  <h1>Kapitel ${chapter.chapterNumber}: ${escapeHtml(chapter.title)}</h1>
  <p class="subtitle">${escapeHtml(chapter.subtitle)}</p>

  <div class="module-box">
    <h2 class="module-title">A. Einstieg &amp; Dialog (mit DE/AR-Kurzbrücke)</h2>
    <p style="margin:0 0 6px 0;">${escapeHtml(chapter.introDe)}</p>
    <div class="ar">${escapeHtml(chapter.introAr)}</div>
    <p style="margin:8px 0 3px 0;font-weight:700;font-size:9.5pt;">Lernziele:</p>
    <ul>${chapter.learningGoals.map((g) => `<li>${escapeHtml(g)}</li>`).join('')}</ul>
    <p style="margin:9px 0 5px 0;font-weight:700;color:#0f1e3d;">Dialog: ${escapeHtml(chapter.dialogueTitle)}</p>
    ${dialogueHtml}
  </div>

  <div class="module-box">
    <h2 class="module-title">B. Wortschatz, Kollokationen &amp; Redemittel</h2>
    <table>
      <thead><tr><th>Begriff / Formen</th><th>Beispielsatz (Deutsch)</th><th style="text-align:right;">Arabisch</th></tr></thead>
      <tbody>${vocabRowsHtml}</tbody>
    </table>
    <p style="margin:8px 0 3px 0;font-weight:700;font-size:9.5pt;">Wichtige Kollokationen:</p>
    <p style="margin:0 0 8px 0;font-size:9.5pt;">${chapter.collocations.map((c) => `• ${escapeHtml(c)}`).join(' &nbsp;&nbsp; ')}</p>
    <table>
      <thead><tr><th>Kontext</th><th>Redemittel (Deutsch)</th><th style="text-align:right;">Arabisch</th></tr></thead>
      <tbody>${phrasesHtml}</tbody>
    </table>
  </div>

  <div class="module-box">
    <h2 class="module-title">C. Grammatik im Kontext: ${escapeHtml(chapter.grammarTitle)}</h2>
    <p style="margin:0 0 6px 0;">${escapeHtml(chapter.grammarExplanationDe)}</p>
    <div class="ar">${escapeHtml(chapter.grammarExplanationAr)}</div>
    <div class="formula">Merksatz / Struktur: ${escapeHtml(chapter.grammarFormula)}</div>
    ${grammarTableHtml}
    <p style="margin:8px 0 4px 0;font-weight:700;color:#991b1b;font-size:9.5pt;">Typische Stolperfallen:</p>
    ${stolperHtml}
  </div>

  <div class="page-break"></div>
  ${buildBrandHeaderHtml(
    `ÜBUNGSTEIL · ${totalTasks} AUFGABEN (OHNE LÖSUNGEN)`,
    'gg-badge-student',
    `Band ${chapter.bandNumber} (${chapter.level}) · Kapitel ${chapter.chapterNumber}: ${chapter.title}`,
    logoSrc
  )}
  <h2 class="module-title">D. Übungsteil (${totalTasks} Aufgaben)</h2>
  ${exercisesHtml}

  <div class="module-box" style="margin-top:12px;">
    <h2 class="module-title">E. Sprechen, Schreiben &amp; Prüfungsbezug (${escapeHtml(chapter.examBridge.examName)})</h2>
    <p style="margin:0 0 4px 0;"><strong>Sprechen:</strong> ${escapeHtml(chapter.examBridge.speakingTaskDe)}</p>
    <div class="ar">${escapeHtml(chapter.examBridge.speakingTaskAr)}</div>
    <ul>${chapter.examBridge.speakingChecklist.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
    <p style="margin:8px 0 4px 0;"><strong>Schreiben:</strong> ${escapeHtml(chapter.examBridge.writingTaskDe)}</p>
    <div class="ar">${escapeHtml(chapter.examBridge.writingTaskAr)}</div>
    <ul>${chapter.examBridge.writingChecklist.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
    <p style="margin:8px 0 3px 0;font-weight:700;">Prüfungstipps:</p>
    <ul>${chapter.examBridge.examTips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
  </div>

  <div class="footer">
    <span>GoGermany Übungs- &amp; Lehrbuch-Studio · Prof. Khalid</span>
    <span>www.gogermany.club · Schülerausgabe (ohne Lösungen)</span>
  </div>
  </div>
</body>
</html>`;
}

/**
 * Builds the SEPARATE Teacher Solution Sheet A4 Print HTML for a chapter.
 */
export function buildLehrbuchSolutionPrintHtml(
  chapter: LehrbuchChapter,
  logoSrc: string = DEFAULT_GOGERMANY_LOGO_SRC
): string {
  const validation = validateLehrbuchChapter(chapter);
  const badgeHtml = validation.ok
    ? `<div class="qa-badge">&#10003; Geprüft: ${validation.totalTasks}/${validation.totalTasks} Aufgaben &amp; Begründungen fehlerfrei</div>`
    : '';

  const blocksHtml = chapter.exerciseBlocks
    .map(
      (block) => `
      <div class="exercise-block">
        <div class="exercise-head">
          <strong>${escapeHtml(block.title)} – Lösungen &amp; Begründungen</strong>
          <span>${escapeHtml(block.instruction)}</span>
        </div>
        ${block.items
          .map(
            (item) => `
          <div class="solution-row">
            <div><span class="task-num">${escapeHtml(item.num)}.</span> <span class="solution-ans">${escapeHtml(item.answer)}</span></div>
            <div class="solution-exp"><strong>Begründung:</strong> ${escapeHtml(item.explanation)}</div>
          </div>`
          )
          .join('')}
      </div>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>GoGermany Lösungsblatt ${escapeHtml(chapter.level)} – Kapitel ${chapter.chapterNumber}</title>
  <style>${buildPrintStyles()}</style>
</head>
<body>
  <div class="gg-watermark" aria-hidden="true">GOGERMANY · www.gogermany.club</div>
  <div class="gg-page-content">
  ${buildBrandHeaderHtml(
    'LÖSUNGSBLATT (SEPARAT AUF LETZTER SEITE)',
    'gg-badge-solution',
    `Band ${chapter.bandNumber} (${chapter.level}) · Kapitel ${chapter.chapterNumber}`,
    logoSrc
  )}

  <h1>Lösungsblatt · Kapitel ${chapter.chapterNumber}: ${escapeHtml(chapter.title)}</h1>
  <p class="subtitle">Band ${chapter.bandNumber} (${escapeHtml(chapter.level)}) · Individuelle Lösungen &amp; grammatikalische Begründungen (separat auf letzter Seite)</p>
  ${badgeHtml}
  ${blocksHtml}

  <div class="footer">
    <span>GoGermany Übungs- &amp; Lehrbuch-Studio · Prof. Khalid</span>
    <span>www.gogermany.club · Separates Lösungsblatt (letzte Seite)</span>
  </div>
  </div>
</body>
</html>`;
}

/**
 * Builds A4 Print HTML for a Band Appendix:
 * - mode === 'student': Grammatik-Tabellen, Verbliste, Wortschatz DE-AR & Modelltest (OHNE Lösungen)
 * - mode === 'solutions': Separates Lösungsbuch des gesamten Bands (Modelltest + alle Kapitel)
 */
export function buildLehrbuchBandAppendixPrintHtml(
  volume: LehrbuchVolume,
  mode: LehrbuchPrintMode,
  logoSrc: string = DEFAULT_GOGERMANY_LOGO_SRC
): string {
  const glossary = getBandVocabGlossary(volume);

  if (mode === 'student') {
    const tablesHtml = volume.appendix.grammarTables
      .map(
        (t) => `
        <div class="module-box">
          <h2 class="module-title">${escapeHtml(t.title)}</h2>
          <table>
            <thead><tr>${t.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
            <tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>`
      )
      .join('');

    const verbRows = volume.appendix.verbList
      .map(
        (v) => `
        <tr>
          <td><strong>${escapeHtml(v.infinitiv)}</strong></td>
          <td>${escapeHtml(v.praesens3)}</td>
          <td>${escapeHtml(v.praeteritum)}</td>
          <td>${escapeHtml(v.perfekt)}</td>
          <td style="direction:rtl;text-align:right;">${escapeHtml(v.ar)}</td>
          <td>${escapeHtml(v.note || '—')}</td>
        </tr>`
      )
      .join('');

    const glossaryRows = glossary
      .map(
        (g) => `
        <tr>
          <td><strong>${escapeHtml(g.term)}</strong></td>
          <td>K${g.chapterNumber}</td>
          <td style="direction:rtl;text-align:right;">${escapeHtml(g.ar)}</td>
        </tr>`
      )
      .join('');

    const mt = volume.appendix.modelTest;
    const mtItems = mt.items
      .map(
        (item) => `
        <div class="task-item">
          <span class="task-num">${escapeHtml(item.num)}.</span>
          <strong>[${escapeHtml(item.part)}]</strong> ${formatBlankLineForPrint(item.prompt)}
          ${
            item.options && item.options.length > 0
              ? `<div class="options-row">${item.options
                  .map((o, idx) => `<span class="opt-box">&#9744; <strong>${['A', 'B', 'C'][idx] || idx + 1})</strong> ${escapeHtml(o)}</span>`)
                  .join('')}</div>`
              : '<span class="write-line"></span>'
          }
        </div>`
      )
      .join('');

    return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>GoGermany Lehrbuch Band ${volume.bandNumber} (${escapeHtml(volume.level)}) – Anhang (Schüler)</title>
  <style>${buildPrintStyles()}</style>
</head>
<body>
  <div class="gg-watermark" aria-hidden="true">GOGERMANY · www.gogermany.club</div>
  <div class="gg-page-content">
  ${buildBrandHeaderHtml(
    'BAND-ANHANG (SCHÜLER-AUSGABE OHNE LÖSUNGEN)',
    'gg-badge-student',
    `Band ${volume.bandNumber} (${volume.level}) · Anhang`,
    logoSrc
  )}
  <h1>Anhang · ${escapeHtml(volume.title)}</h1>
  <p class="subtitle">Grammatik-Tabellen, Verbliste, Wortschatz DE–AR &amp; Modelltest (ohne Lösungen)</p>

  ${tablesHtml}

  <div class="module-box">
    <h2 class="module-title">${escapeHtml(volume.appendix.verbListTitle)}</h2>
    <table>
      <thead><tr>${volume.appendix.verbListHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
      <tbody>${verbRows}</tbody>
    </table>
  </div>

  <div class="page-break"></div>
  <h2 class="module-title">Wortschatz DE–AR · Band ${volume.bandNumber} (${escapeHtml(volume.level)}, ${glossary.length} Einträge)</h2>
  <table>
    <thead><tr><th>Deutsch</th><th>Kap.</th><th style="text-align:right;">Arabisch</th></tr></thead>
    <tbody>${glossaryRows}</tbody>
  </table>

  <div class="page-break"></div>
  <div class="module-box">
    <h2 class="module-title">${escapeHtml(mt.title)}</h2>
    <p class="subtitle">${escapeHtml(mt.examFormat)} · Dauer: ${mt.durationMinutes} Min. · Max. ${mt.maxPoints} Punkte</p>
    <p style="font-weight:700;margin:6px 0 4px 0;">${escapeHtml(mt.readingTitle)}</p>
    <p style="margin:0 0 10px 0;">${escapeHtml(mt.readingText)}</p>
    ${mtItems}
    <p style="margin:10px 0 4px 0;"><strong>Schreiben:</strong> ${escapeHtml(mt.writingPromptDe)}</p>
    <p style="margin:6px 0 0 0;"><strong>Sprechen:</strong> ${escapeHtml(mt.speakingPromptDe)}</p>
  </div>

  <div class="footer">
    <span>GoGermany Lehrbuch A1–C2 · Prof. Khalid</span>
    <span>www.gogermany.club · Band-Anhang ohne Lösungen</span>
  </div>
  </div>
</body>
</html>`;
  }

  // mode === 'solutions': Separate Band Lösungsbuch
  const mt = volume.appendix.modelTest;
  const mtSolutions = mt.items
    .map(
      (item) => `
      <div class="solution-row">
        <div><span class="task-num">${escapeHtml(item.num)}.</span> <strong>[${escapeHtml(item.part)}]</strong> <span class="solution-ans">${escapeHtml(item.answer)}</span></div>
        <div class="solution-exp"><strong>Begründung:</strong> ${escapeHtml(item.explanation)}</div>
      </div>`
    )
    .join('');

  const chaptersSolutionsHtml = volume.chapters
    .map(
      (ch) => `
      <div class="module-box" style="page-break-inside:auto;">
        <h2 class="module-title">Kapitel ${ch.chapterNumber}: ${escapeHtml(ch.title)}</h2>
        ${ch.exerciseBlocks
          .map(
            (b) => `
            <p style="font-weight:700;margin:6px 0 3px 0;color:#0f1e3d;">${escapeHtml(b.title)}</p>
            ${b.items
              .map(
                (i) => `
                <div class="solution-row">
                  <div><span class="task-num">${escapeHtml(i.num)}.</span> <span class="solution-ans">${escapeHtml(i.answer)}</span></div>
                  <div class="solution-exp">${escapeHtml(i.explanation)}</div>
                </div>`
              )
              .join('')}`
          )
          .join('')}
      </div>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>GoGermany Lösungsbuch Band ${volume.bandNumber} (${escapeHtml(volume.level)})</title>
  <style>${buildPrintStyles()}</style>
</head>
<body>
  <div class="gg-watermark" aria-hidden="true">GOGERMANY · www.gogermany.club</div>
  <div class="gg-page-content">
  ${buildBrandHeaderHtml(
    'SEPARATES LÖSUNGSBUCH (DOZENTEN-AUSGABE)',
    'gg-badge-solution',
    `Band ${volume.bandNumber} (${volume.level}) · Gesamtlösungen`,
    logoSrc
  )}
  <h1>Separates Lösungsbuch · ${escapeHtml(volume.title)}</h1>
  <p class="subtitle">Lösungen zum Modelltest sowie zu sämtlichen Kapiteln von Band ${volume.bandNumber}</p>

  <div class="module-box">
    <h2 class="module-title">Modelltest-Lösungen · ${escapeHtml(mt.title)}</h2>
    ${mtSolutions}
  </div>

  ${chaptersSolutionsHtml}

  <div class="footer">
    <span>GoGermany Lehrbuch A1–C2 · Prof. Khalid</span>
    <span>www.gogermany.club · Separates Lösungsbuch</span>
  </div>
  </div>
</body>
</html>`;
}
