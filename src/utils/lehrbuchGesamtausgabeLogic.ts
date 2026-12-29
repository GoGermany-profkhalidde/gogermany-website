import {
  GESAMTAUSGABE_ALL_CHAPTERS,
  GESAMTAUSGABE_VOLUMES,
  getGesamtausgabeChapterByNumber,
} from '../data/lehrbuchGesamtausgabe';
import type {
  ExamProviderId,
  GesamtausgabeChapter,
  GesamtausgabeDialogueLine,
  GesamtausgabeExerciseBlock,
  GesamtausgabeGrammarTable,
  GesamtausgabeVocabItem,
} from '../data/lehrbuchGesamtausgabeTypes';
import type { LehrbuchLevel } from '../types/lehrbuch';

export const GESAMTAUSGABE_WATERMARK = 'www.gogermany.club · Prof. Khalid';
export const GESAMTAUSGABE_DOMAIN = 'www.gogermany.club';
export const GESAMTAUSGABE_AUTHOR = 'Prof. Khalid';

export type ExamProviderFilter = 'all' | ExamProviderId;

/**
 * Strictly student-facing exercise item (ZERO answer/explanation/mistake fields).
 */
export interface PublicStudentExerciseItem {
  num: string;
  prompt: string;
  options?: string[];
}

export interface PublicStudentExerciseBlock {
  id: string;
  title: string;
  instruction: string;
  kind: GesamtausgabeExerciseBlock['kind'];
  items: PublicStudentExerciseItem[];
}

/**
 * Full student chapter view (strictly without solutions).
 */
export interface PublicStudentChapter {
  id: string;
  chapterNumber: number;
  bandNumber: number;
  level: LehrbuchLevel;
  title: string;
  subtitle: string;
  isFreeSample: boolean;
  startPage: number;
  exercisePage: number;
  grammarFocus: string[];
  exerciseTypes: string[];
  examReference: string;
  introDe: string;
  introAr: string;
  darijaBridgeTitle: string;
  darijaBridgeDe: string;
  darijaBridgeAr: string;
  learningGoals: string[];
  dialogueTitle: string;
  dialogue: GesamtausgabeDialogueLine[];
  vocabulary: GesamtausgabeVocabItem[];
  grammarTitle: string;
  grammarExplanationDe: string;
  grammarExplanationAr: string;
  grammarFormula: string;
  grammarTable: GesamtausgabeGrammarTable;
  stolperfallen: Array<{ wrong: string; right: string; note: string }>;
  exercises: PublicStudentExerciseBlock[];
  totalExercises: number;
  examBridge: GesamtausgabeChapter['examBridge'];
}

export interface PublicBand1SampleBook {
  title: string;
  subtitle: string;
  examTargets: string;
  author: string;
  domain: string;
  watermark: string;
  solutionLockNotice: string;
  solutionLockNoticeAr: string;
  ctaHeadline: string;
  coverPage: number;
  tocPage: number;
  ctaPage: number;
  totalPages: number;
  chapters: PublicStudentChapter[];
}

export interface PublicCatalogChapterMeta {
  id: string;
  chapterNumber: number;
  bandNumber: number;
  level: LehrbuchLevel;
  title: string;
  subtitle: string;
  isFreeSample: boolean;
  grammarFocus: string[];
  exerciseTypes: string[];
  examReference: string;
  taskCount: number;
}

export interface PublicExamTask {
  num: string;
  prompt: string;
  options?: string[];
}

export interface PublicExamSection {
  durationMinutes: number;
  title: string;
  instructionDe: string;
  instructionAr: string;
  readingPassage?: string;
  tasks: PublicExamTask[];
}

export interface PublicExamModuleSummary {
  level: LehrbuchLevel;
  bandNumber: number;
  title: string;
  subtitleDe: string;
  subtitleAr: string;
  providers: ExamProviderId[];
  examFormatsLabel: string;
  totalDurationMinutes: number;
  maxPoints: number;
  lesen: PublicExamSection;
  sprachbausteine: PublicExamSection;
  schreiben: {
    durationMinutes: number;
    title: string;
    taskDe: string;
    taskAr: string;
    checklist: string[];
  };
  sprechen: {
    durationMinutes: number;
    title: string;
    impulses: Array<{
      part: string;
      promptDe: string;
      promptAr: string;
      redemittel: string[];
    }>;
  };
}

export interface PublicGesamtausgabeVolume {
  bandNumber: number;
  level: LehrbuchLevel;
  title: string;
  shortTitle: string;
  subtitleDe: string;
  subtitleAr: string;
  examFocus: string;
  status: 'free-sample' | 'course-unlocked';
  statusLabelDe: string;
  statusLabelAr: string;
  chapterCount: number;
  totalExercises: number;
  chapters: PublicCatalogChapterMeta[];
  examModule: PublicExamModuleSummary;
}

export interface ChapterSolutionItem {
  num: string;
  prompt: string;
  shortAnswer: string;
  grammarRuleOneSentence: string;
  commonMistake: string;
}

export interface ChapterSolutionBlock {
  id: string;
  title: string;
  items: ChapterSolutionItem[];
}

export interface ChapterSolutionSheet {
  chapterId: string;
  chapterNumber: number;
  bandNumber: number;
  level: LehrbuchLevel;
  title: string;
  examReference: string;
  blocks: ChapterSolutionBlock[];
  totalItems: number;
}

function sanitizeChapterToStudent(
  ch: GesamtausgabeChapter,
  startPage: number,
  exercisePage: number
): PublicStudentChapter {
  const exercises: PublicStudentExerciseBlock[] = ch.exerciseBlocks.map((block) => ({
    id: block.id,
    title: block.title,
    instruction: block.instruction,
    kind: block.kind,
    items: block.items.map((item) => {
      const clean: PublicStudentExerciseItem = {
        num: item.num,
        prompt: item.prompt,
      };
      if (Array.isArray(item.options) && item.options.length > 0) {
        clean.options = [...item.options];
      }
      return clean;
    }),
  }));

  const totalExercises = exercises.reduce((sum, b) => sum + b.items.length, 0);

  return {
    id: ch.id,
    chapterNumber: ch.chapterNumber,
    bandNumber: ch.bandNumber,
    level: ch.level,
    title: ch.title,
    subtitle: ch.subtitle,
    isFreeSample: ch.isFreeSample,
    startPage,
    exercisePage,
    grammarFocus: [...ch.grammarFocus],
    exerciseTypes: [...ch.exerciseTypes],
    examReference: ch.examReference,
    introDe: ch.introDe,
    introAr: ch.introAr,
    darijaBridgeTitle: ch.darijaBridgeTitle,
    darijaBridgeDe: ch.darijaBridgeDe,
    darijaBridgeAr: ch.darijaBridgeAr,
    learningGoals: [...ch.learningGoals],
    dialogueTitle: ch.dialogueTitle,
    dialogue: ch.dialogue.map((d) => ({ ...d })),
    vocabulary: ch.vocabulary.map((v) => ({ ...v })),
    grammarTitle: ch.grammarTitle,
    grammarExplanationDe: ch.grammarExplanationDe,
    grammarExplanationAr: ch.grammarExplanationAr,
    grammarFormula: ch.grammarFormula,
    grammarTable: {
      title: ch.grammarTable.title,
      headers: [...ch.grammarTable.headers],
      rows: ch.grammarTable.rows.map((r) => [...r]),
    },
    stolperfallen: ch.stolperfallen.map((s) => ({ ...s })),
    exercises,
    totalExercises,
    examBridge: {
      examName: ch.examBridge.examName,
      speakingTaskDe: ch.examBridge.speakingTaskDe,
      speakingTaskAr: ch.examBridge.speakingTaskAr,
      speakingChecklist: [...ch.examBridge.speakingChecklist],
      writingTaskDe: ch.examBridge.writingTaskDe,
      writingTaskAr: ch.examBridge.writingTaskAr,
      writingChecklist: [...ch.examBridge.writingChecklist],
      examTips: [...ch.examBridge.examTips],
    },
  };
}

/**
 * Builds the public, strictly zero-solution Band 1 (A1) Leseprobe book (Kapitel 1–3, Pages 1–9).
 */
export function buildPublicBand1SampleBook(): PublicBand1SampleBook {
  const band1 = GESAMTAUSGABE_VOLUMES[0];
  const coverPage = 1;
  const tocPage = 2;

  const chapters = band1.chapters.slice(0, 3).map((ch, idx) => {
    const startPage = tocPage + 1 + idx * 2;
    const exercisePage = startPage + 1;
    return sanitizeChapterToStudent(ch, startPage, exercisePage);
  });

  const ctaPage = chapters.length > 0 ? chapters[chapters.length - 1].exercisePage + 1 : 3;

  return {
    title: 'GoGermany Lehrbuch – Band 1 (A1) – Einstieg in die deutsche Sprache',
    subtitle: 'Kostenlose Leseprobe · Kapitel 1–3',
    examTargets: 'telc Deutsch A1 · Goethe-Zertifikat A1 · ÖSD ZA1',
    author: GESAMTAUSGABE_AUTHOR,
    domain: GESAMTAUSGABE_DOMAIN,
    watermark: GESAMTAUSGABE_WATERMARK,
    solutionLockNotice: 'Lösungsblatt & Korrekturen im GoGermany-Kurs / nach Anmeldung',
    solutionLockNoticeAr: 'ورقة الحلول والتصحيح الكامل متوفرة داخل دورة GoGermany أو بعد التسجيل.',
    ctaHeadline: 'Komplettes Lehrbuch (A1–C2), Lösungsblätter & Prüfungstraining sichern',
    coverPage,
    tocPage,
    ctaPage,
    totalPages: ctaPage,
    chapters,
  };
}

/**
 * Builds the strictly public catalog for all 6 Bände (A1–C2) & 16 Kapitel + 6 Prüfungstraining modules.
 * Guarantees ZERO answers, explanations, or common-mistake solutions leak into public state.
 */
export function buildPublicGesamtausgabeCatalog(): PublicGesamtausgabeVolume[] {
  return GESAMTAUSGABE_VOLUMES.map((vol) => {
    const chapters: PublicCatalogChapterMeta[] = vol.chapters.map((ch) => ({
      id: ch.id,
      chapterNumber: ch.chapterNumber,
      bandNumber: ch.bandNumber,
      level: ch.level,
      title: ch.title,
      subtitle: ch.subtitle,
      isFreeSample: ch.isFreeSample,
      grammarFocus: [...ch.grammarFocus],
      exerciseTypes: [...ch.exerciseTypes],
      examReference: ch.examReference,
      taskCount: ch.exerciseBlocks.reduce((sum, b) => sum + b.items.length, 0),
    }));

    const totalExercises = chapters.reduce((sum, c) => sum + c.taskCount, 0);
    const em = vol.examModule;

    return {
      bandNumber: vol.bandNumber,
      level: vol.level,
      title: vol.title,
      shortTitle: vol.shortTitle,
      subtitleDe: vol.subtitleDe,
      subtitleAr: vol.subtitleAr,
      examFocus: vol.examFocus,
      status: vol.status,
      statusLabelDe: vol.statusLabelDe,
      statusLabelAr: vol.statusLabelAr,
      chapterCount: chapters.length,
      totalExercises,
      chapters,
      examModule: {
        level: em.level,
        bandNumber: em.bandNumber,
        title: em.title,
        subtitleDe: em.subtitleDe,
        subtitleAr: em.subtitleAr,
        providers: [...em.providers],
        examFormatsLabel: em.examFormatsLabel,
        totalDurationMinutes: em.totalDurationMinutes,
        maxPoints: em.maxPoints,
        lesen: {
          durationMinutes: em.lesen.durationMinutes,
          title: em.lesen.title,
          instructionDe: em.lesen.instructionDe,
          instructionAr: em.lesen.instructionAr,
          readingPassage: em.lesen.readingPassage,
          tasks: em.lesen.tasks.map((t) => ({
            num: t.num,
            prompt: t.prompt,
            ...(t.options ? { options: [...t.options] } : {}),
          })),
        },
        sprachbausteine: {
          durationMinutes: em.sprachbausteine.durationMinutes,
          title: em.sprachbausteine.title,
          instructionDe: em.sprachbausteine.instructionDe,
          instructionAr: em.sprachbausteine.instructionAr,
          tasks: em.sprachbausteine.tasks.map((t) => ({
            num: t.num,
            prompt: t.prompt,
            ...(t.options ? { options: [...t.options] } : {}),
          })),
        },
        schreiben: {
          durationMinutes: em.schreiben.durationMinutes,
          title: em.schreiben.title,
          taskDe: em.schreiben.taskDe,
          taskAr: em.schreiben.taskAr,
          checklist: [...em.schreiben.checklist],
        },
        sprechen: {
          durationMinutes: em.sprechen.durationMinutes,
          title: em.sprechen.title,
          impulses: em.sprechen.impulses.map((imp) => ({
            part: imp.part,
            promptDe: imp.promptDe,
            promptAr: imp.promptAr,
            redemittel: [...imp.redemittel],
          })),
        },
      },
    };
  });
}

export function filterGesamtausgabeExamsByProvider(
  catalog: readonly PublicGesamtausgabeVolume[],
  provider: ExamProviderFilter
): PublicGesamtausgabeVolume[] {
  if (provider === 'all') return [...catalog];
  return catalog.filter((vol) => vol.examModule.providers.includes(provider));
}

/**
 * Returns a sanitized full student chapter (strictly without solutions).
 * Band 1 (Kapitel 1–3) is always publicly accessible; Kapitel 4–16 require approved course access.
 */
export function getAccessibleStudentChapter(
  chapterNumber: number,
  hasCourseAccess: boolean
): PublicStudentChapter | null {
  const ch = getGesamtausgabeChapterByNumber(chapterNumber);
  if (!ch) return null;
  if (!ch.isFreeSample && !hasCourseAccess) return null;
  return sanitizeChapterToStudent(ch, 1, 2);
}

/**
 * Returns the separate 3-part Lösungsblatt (Kurzantwort + 1-Satz-Grammatikbegründung + häufigster Fehler)
 * for any of the 16 chapters ONLY for authenticated, approved course accounts / admins.
 */
export function getChapterSolutionSheet(
  chapterNumber: number,
  hasCourseAccess: boolean
): ChapterSolutionSheet | null {
  if (!hasCourseAccess) return null;
  const ch = getGesamtausgabeChapterByNumber(chapterNumber);
  if (!ch) return null;

  const blocks: ChapterSolutionBlock[] = ch.exerciseBlocks.map((block) => ({
    id: block.id,
    title: block.title,
    items: block.items.map((item) => ({
      num: item.num,
      prompt: item.prompt,
      shortAnswer: item.shortAnswer,
      grammarRuleOneSentence: item.grammarRuleOneSentence,
      commonMistake: item.commonMistake,
    })),
  }));

  return {
    chapterId: ch.id,
    chapterNumber: ch.chapterNumber,
    bandNumber: ch.bandNumber,
    level: ch.level,
    title: ch.title,
    examReference: ch.examReference,
    blocks,
    totalItems: blocks.reduce((sum, b) => sum + b.items.length, 0),
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface TonerSavingExportPayload {
  filename: string;
  html: string;
}

/**
 * Builds a pure-white, minimal-toner printable/PDF-ready HTML document
 * with the GoGermany Schwarz-Rot-Gold hairline and "www.gogermany.club · Prof. Khalid" watermark.
 * Strictly enforces Freemium zero-solution rules.
 */
export function buildTonerSavingStudentPrintHtml(options: {
  mode: 'band1-sample' | 'chapter' | 'exam-module' | 'solution-sheet';
  chapterNumber?: number;
  level?: LehrbuchLevel;
  hasCourseAccess: boolean;
}): TonerSavingExportPayload | null {
  const baseStyles = `
    @page { size: A4 portrait; margin: 15mm 16mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0; padding: 0;
      background: #ffffff; color: #1c1917;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 11pt; line-height: 1.5;
    }
    .sheet {
      position: relative;
      background: #ffffff;
      padding: 6mm 2mm 8mm;
      page-break-after: always;
    }
    .sheet:last-of-type { page-break-after: auto; }
    .flag-bar { display: flex; height: 2.5px; width: 100%; margin-bottom: 10px; }
    .flag-bar span { flex: 1; }
    .flag-black { background: #111827; }
    .flag-red { background: #b91c1c; }
    .flag-gold { background: #d97706; }
    .watermark {
      position: fixed; top: 48%; left: 50%; transform: translate(-50%, -50%) rotate(-24deg);
      font-size: 26pt; letter-spacing: 0.16em; color: rgba(28, 25, 23, 0.055);
      pointer-events: none; white-space: nowrap; text-transform: uppercase;
    }
    header.run-head {
      display: flex; justify-content: space-between; font-family: system-ui, sans-serif;
      font-size: 8.5pt; color: #57534e; border-bottom: 1px solid #d6d3d1; padding-bottom: 5px; margin-bottom: 14px;
    }
    h1 { font-size: 18pt; margin: 0 0 6px; color: #0c0a09; }
    h2 { font-size: 13pt; margin: 16px 0 6px; border-bottom: 1px solid #e7e5e4; padding-bottom: 3px; }
    h3 { font-size: 10.5pt; font-family: system-ui, sans-serif; margin: 12px 0 4px; color: #991b1b; }
    p { margin: 4px 0 8px; font-family: system-ui, sans-serif; font-size: 10pt; }
    .ar { direction: rtl; text-align: right; font-family: "Cairo", "Segoe UI", Tahoma, sans-serif; color: #44403c; }
    table { width: 100%; border-collapse: collapse; margin: 8px 0 12px; font-family: system-ui, sans-serif; font-size: 9.5pt; }
    th, td { border: 1px solid #d6d3d1; padding: 5px 7px; text-align: left; vertical-align: top; }
    th { background: #fafaf9; font-weight: 700; }
    .box { border: 1px solid #d6d3d1; padding: 8px 10px; margin: 8px 0; background: #ffffff; }
    .sol-row { border-bottom: 1px solid #e7e5e4; padding: 6px 0; font-family: system-ui, sans-serif; font-size: 9.5pt; }
    footer.run-foot {
      display: flex; justify-content: space-between; font-family: system-ui, sans-serif;
      font-size: 8.5pt; color: #57534e; border-top: 1px solid #d6d3d1; padding-top: 5px; margin-top: 16px;
    }
  `;

  const wrapDoc = (title: string, bodyHtml: string) => `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>${baseStyles}</style>
</head>
<body>
  <div class="watermark">${escapeHtml(GESAMTAUSGABE_WATERMARK)}</div>
  ${bodyHtml}
</body>
</html>`;

  const renderChapterSheet = (ch: PublicStudentChapter, pageLabel: string) => `
    <section class="sheet">
      <div class="flag-bar"><span class="flag-black"></span><span class="flag-red"></span><span class="flag-gold"></span></div>
      <header class="run-head">
        <span>GoGermany Lehrbuch · Band ${ch.bandNumber} (${ch.level})</span>
        <span>Kapitel ${ch.chapterNumber} · ${escapeHtml(ch.title)}</span>
      </header>
      <h1>Kapitel ${ch.chapterNumber}: ${escapeHtml(ch.title)}</h1>
      <p>${escapeHtml(ch.introDe)}</p>
      <p class="ar" dir="rtl" lang="ar">${escapeHtml(ch.introAr)}</p>

      <h2>A · ${escapeHtml(ch.dialogueTitle)}</h2>
      <div class="box">
        ${ch.dialogue
          .map(
            (line) =>
              `<p><strong>${escapeHtml(line.speaker)}:</strong> ${escapeHtml(line.de)}${
                line.ar ? `<br/><span class="ar" dir="rtl" lang="ar">${escapeHtml(line.ar)}</span>` : ''
              }</p>`
          )
          .join('')}
      </div>

      <h2>B · Wortschatz (Deutsch · Arabisch · Darija)</h2>
      <table>
        <thead><tr><th>Deutsch</th><th>Arabisch / Darija</th><th>Beispiel</th></tr></thead>
        <tbody>
          ${ch.vocabulary
            .map(
              (v) =>
                `<tr><td><strong>${escapeHtml(v.term)}</strong>${
                  v.forms ? ` <small>(${escapeHtml(v.forms)})</small>` : ''
                }</td><td class="ar" dir="rtl" lang="ar">${escapeHtml(v.ar)} · ${escapeHtml(
                  v.darija
                )}</td><td>${escapeHtml(v.exampleDe)}</td></tr>`
            )
            .join('')}
        </tbody>
      </table>

      <h2>C · ${escapeHtml(ch.grammarTitle)}</h2>
      <p>${escapeHtml(ch.grammarExplanationDe)}</p>
      <p class="ar" dir="rtl" lang="ar">${escapeHtml(ch.grammarExplanationAr)}</p>
      <div class="box"><strong>Formel:</strong> ${escapeHtml(ch.grammarFormula)}</div>
      <table>
        <thead><tr>${ch.grammarTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
        <tbody>
          ${ch.grammarTable.rows
            .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
            .join('')}
        </tbody>
      </table>

      <h2>D · Schüleraufgaben (ohne Lösungen)</h2>
      ${ch.exercises
        .map(
          (blk) => `
          <h3>${escapeHtml(blk.title)}</h3>
          <p><em>${escapeHtml(blk.instruction)}</em></p>
          ${blk.items
            .map(
              (it) =>
                `<p><strong>${escapeHtml(it.num)}.</strong> ${escapeHtml(it.prompt)}${
                  it.options ? ` <small>[${it.options.map(escapeHtml).join(' | ')}]</small>` : ''
                }</p>`
            )
            .join('')}`
        )
        .join('')}

      <h2>E · Prüfungsbezug (${escapeHtml(ch.examReference)})</h2>
      <div class="box">
        <p><strong>Sprechen:</strong> ${escapeHtml(ch.examBridge.speakingTaskDe)}</p>
        <p><strong>Schreiben:</strong> ${escapeHtml(ch.examBridge.writingTaskDe)}</p>
      </div>

      <footer class="run-foot">
        <span>${escapeHtml(GESAMTAUSGABE_WATERMARK)} · Tonersparende Schülerausgabe</span>
        <span>${escapeHtml(pageLabel)}</span>
      </footer>
    </section>
  `;

  if (options.mode === 'band1-sample') {
    const sample = buildPublicBand1SampleBook();
    const sheetsHtml = sample.chapters
      .map((ch, idx) => renderChapterSheet(ch, `Leseprobe Kap. ${idx + 1} / 3`))
      .join('\n');
    return {
      filename: 'GoGermany-Lehrbuch-Band1-A1-Leseprobe-Kap1-3.html',
      html: wrapDoc(sample.title, sheetsHtml),
    };
  }

  if (options.mode === 'chapter' && typeof options.chapterNumber === 'number') {
    const ch = getAccessibleStudentChapter(options.chapterNumber, options.hasCourseAccess);
    if (!ch) return null;
    return {
      filename: `GoGermany-Lehrbuch-Band${ch.bandNumber}-${ch.level}-Kapitel-${String(ch.chapterNumber).padStart(2, '0')}.html`,
      html: wrapDoc(`GoGermany Lehrbuch · Kapitel ${ch.chapterNumber} (${ch.level})`, renderChapterSheet(ch, `Kapitel ${ch.chapterNumber} (${ch.level})`)),
    };
  }

  if (options.mode === 'solution-sheet' && typeof options.chapterNumber === 'number') {
    const sheet = getChapterSolutionSheet(options.chapterNumber, options.hasCourseAccess);
    if (!sheet) return null;
    const body = `
      <section class="sheet">
        <div class="flag-bar"><span class="flag-black"></span><span class="flag-red"></span><span class="flag-gold"></span></div>
        <header class="run-head">
          <span>GoGermany Separates Lösungsblatt · Band ${sheet.bandNumber} (${sheet.level})</span>
          <span>Kapitel ${sheet.chapterNumber} · ${escapeHtml(sheet.title)}</span>
        </header>
        <h1>Lösungsblatt Kapitel ${sheet.chapterNumber}: ${escapeHtml(sheet.title)}</h1>
        <p>Prüfungsbezug: ${escapeHtml(sheet.examReference)}</p>
        ${sheet.blocks
          .map(
            (blk) => `
            <h2>${escapeHtml(blk.title)}</h2>
            ${blk.items
              .map(
                (it) => `
                <div class="sol-row">
                  <div><strong>${escapeHtml(it.num)} · Kurzantwort:</strong> ${escapeHtml(it.shortAnswer)}</div>
                  <div><strong>Grammatikbegründung:</strong> ${escapeHtml(it.grammarRuleOneSentence)}</div>
                  <div><strong>Häufigster Fehler:</strong> ${escapeHtml(it.commonMistake)}</div>
                </div>`
              )
              .join('')}`
          )
          .join('')}
        <footer class="run-foot">
          <span>${escapeHtml(GESAMTAUSGABE_WATERMARK)} · Separates Lösungsblatt</span>
          <span>Band ${sheet.bandNumber} · Kap. ${sheet.chapterNumber}</span>
        </footer>
      </section>
    `;
    return {
      filename: `GoGermany-Loesungsblatt-Kapitel-${String(sheet.chapterNumber).padStart(2, '0')}-${sheet.level}.html`,
      html: wrapDoc(`GoGermany Lösungsblatt · Kapitel ${sheet.chapterNumber}`, body),
    };
  }

  if (options.mode === 'exam-module' && options.level) {
    const catalog = buildPublicGesamtausgabeCatalog();
    const vol = catalog.find((v) => v.level === options.level);
    if (!vol) return null;
    const em = vol.examModule;
    const body = `
      <section class="sheet">
        <div class="flag-bar"><span class="flag-black"></span><span class="flag-red"></span><span class="flag-gold"></span></div>
        <header class="run-head">
          <span>GoGermany Prüfungstraining · ${escapeHtml(em.examFormatsLabel)}</span>
          <span>Gesamtzeit: ${em.totalDurationMinutes} Min. · Max. ${em.maxPoints} Pkt.</span>
        </header>
        <h1>${escapeHtml(em.title)}</h1>
        <p>${escapeHtml(em.subtitleDe)}</p>
        <p class="ar" dir="rtl" lang="ar">${escapeHtml(em.subtitleAr)}</p>

        <h2>1. ${escapeHtml(em.lesen.title)}</h2>
        ${em.lesen.readingPassage ? `<div class="box"><p>${escapeHtml(em.lesen.readingPassage)}</p></div>` : ''}
        ${em.lesen.tasks
          .map(
            (t) =>
              `<p><strong>${escapeHtml(t.num)}.</strong> ${escapeHtml(t.prompt)}${
                t.options ? ` <small>[${t.options.map(escapeHtml).join(' | ')}]</small>` : ''
              }</p>`
          )
          .join('')}

        <h2>2. ${escapeHtml(em.sprachbausteine.title)}</h2>
        ${em.sprachbausteine.tasks
          .map(
            (t) =>
              `<p><strong>${escapeHtml(t.num)}.</strong> ${escapeHtml(t.prompt)}${
                t.options ? ` <small>[${t.options.map(escapeHtml).join(' | ')}]</small>` : ''
              }</p>`
          )
          .join('')}

        <h2>3. ${escapeHtml(em.schreiben.title)}</h2>
        <div class="box">
          <p>${escapeHtml(em.schreiben.taskDe)}</p>
          <p class="ar" dir="rtl" lang="ar">${escapeHtml(em.schreiben.taskAr)}</p>
        </div>

        <h2>4. ${escapeHtml(em.sprechen.title)}</h2>
        ${em.sprechen.impulses
          .map(
            (imp) => `
            <div class="box">
              <p><strong>${escapeHtml(imp.part)}:</strong> ${escapeHtml(imp.promptDe)}</p>
              <p class="ar" dir="rtl" lang="ar">${escapeHtml(imp.promptAr)}</p>
              <p><em>Redemittel:</em> ${imp.redemittel.map(escapeHtml).join(' · ')}</p>
            </div>`
          )
          .join('')}

        <footer class="run-foot">
          <span>${escapeHtml(GESAMTAUSGABE_WATERMARK)} · Tonersparendes Prüfungstraining</span>
          <span>${em.level} · ${em.totalDurationMinutes} Min.</span>
        </footer>
      </section>
    `;
    return {
      filename: `GoGermany-Pruefungstraining-${em.level}-telc-Goethe-OESD.html`,
      html: wrapDoc(em.title, body),
    };
  }

  return null;
}

export function triggerTonerSavingDownload(payload: TonerSavingExportPayload): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const blob = new Blob([payload.html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = payload.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    return true;
  } catch {
    return false;
  }
}

export function getTotalGesamtausgabeStats(): {
  totalVolumes: number;
  totalChapters: number;
  totalExercises: number;
} {
  return {
    totalVolumes: GESAMTAUSGABE_VOLUMES.length,
    totalChapters: GESAMTAUSGABE_ALL_CHAPTERS.length,
    totalExercises: GESAMTAUSGABE_ALL_CHAPTERS.reduce(
      (sum, ch) => sum + ch.exerciseBlocks.reduce((s, b) => s + b.items.length, 0),
      0
    ),
  };
}
