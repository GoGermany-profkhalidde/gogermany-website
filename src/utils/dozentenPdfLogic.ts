import type {
  DailyVocabItem,
  DailyVocabPrintMode,
  DailyVocabSet,
} from '../types/dailyVocab';
import type { GrammarPrintMode, GrammarTopic } from '../types/dozentenGrammarStudio';
import {
  buildA1BeginnerWorksheetModel,
  buildClozeWordBank,
  buildDaySetLabel,
  splitGermanArticlePrefix,
} from './dailyVocabLogic';
import {
  buildGrammarPrintSheetModel,
  type GrammarPrintSection,
} from './dozentenGrammarLogic';

/**
 * Escapes untrusted text for safe inclusion inside standalone A4 HTML documents.
 */
export function escapePdfHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Transliterates German umlauts & strips special characters into clean ASCII filename segments.
 */
export function sanitizePdfFilenameSegment(raw: string, maxLength = 42): string {
  const transliterated = raw
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/Ä/g, 'Ae')
    .replace(/Ö/g, 'Oe')
    .replace(/Ü/g, 'Ue')
    .replace(/ß/g, 'ss')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '');

  const cleaned = transliterated
    .replace(/[^A-Za-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .replace(/_+/g, '_');

  if (!cleaned) return 'Blatt';
  if (cleaned.length <= maxLength) return cleaned;
  return cleaned.slice(0, maxLength).replace(/_+$/g, '') || 'Blatt';
}

export function buildGrammarPdfFilename(
  topic: Pick<GrammarTopic, 'level' | 'title'>,
  mode: GrammarPrintMode
): string {
  const levelSeg = sanitizePdfFilenameSegment(topic.level, 8);
  const titleSeg = sanitizePdfFilenameSegment(topic.title, 38);
  const suffix = mode === 'solutions' ? 'Loesungen' : 'Uebungen';
  return `GoGermany_${levelSeg}_${titleSeg}_${suffix}.pdf`;
}

export function buildDailyVocabPdfFilename(
  vocabSet: Pick<DailyVocabSet, 'level' | 'topicLabel' | 'dayNumber'>,
  mode: DailyVocabPrintMode
): string {
  const levelSeg = sanitizePdfFilenameSegment(vocabSet.level, 8);
  const daySeg = `Tag${String(Math.max(1, vocabSet.dayNumber)).padStart(2, '0')}`;
  const topicSeg = sanitizePdfFilenameSegment(vocabSet.topicLabel, 28);
  const suffix =
    mode === 'study'
      ? 'Lernblatt'
      : mode === 'exercises'
        ? 'Uebungen'
        : mode === 'solutions'
          ? 'Loesungen'
          : 'Uebungen_und_Loesungen';
  return `GoGermany_${levelSeg}_Wortschatz_${daySeg}_${topicSeg}_${suffix}.pdf`;
}

/**
 * Shared standalone Hex/RGB-only CSS for DIN-A4 PDF pages (794px x 1123px = 210mm x 297mm @ 96dpi).
 * Uses zero Tailwind v4 oklch() colors so html2canvas renders 100% reliably on Desktop & Mobile,
 * AND includes full @media print rules for clean native print fallback.
 */
const SHARED_A4_PDF_CSS = `
  @page {
    size: A4 portrait;
    margin: 0;
  }

  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  html, body {
    margin: 0;
    padding: 0;
    background: #ffffff;
    color: #0f172a;
    font-family: "DM Sans", "Plus Jakarta Sans", "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    font-size: 12px;
    line-height: 1.4;
  }

  .gg-pdf-page {
    position: relative;
    width: 794px;
    min-height: 1123px;
    padding: 36px 44px 32px 44px;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }

  .gg-pdf-page:last-child {
    page-break-after: auto;
    break-after: auto;
  }

  .gg-pdf-watermark {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    pointer-events: none;
    z-index: 0;
    opacity: 0.085;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .gg-pdf-watermark img {
    width: 310px;
    height: 310px;
    border-radius: 9999px;
    object-fit: cover;
    display: block;
  }

  .gg-pdf-watermark-text {
    font-size: 16px;
    font-weight: 900;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #0f1b33;
  }

  .gg-pdf-inner {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .gg-pdf-header {
    border-bottom: 2px solid #0f1b33;
    padding-bottom: 10px;
    margin-bottom: 12px;
  }

  .gg-pdf-header-compact {
    border-bottom: 1.5px solid #0f1b33;
    padding-bottom: 7px;
    margin-bottom: 11px;
  }

  .gg-pdf-brand-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .gg-pdf-logo {
    width: 52px;
    height: 52px;
    border-radius: 9999px;
    object-fit: cover;
    border: 2px solid #b45309;
    flex-shrink: 0;
    display: block;
  }

  .gg-pdf-logo-sm {
    width: 36px;
    height: 36px;
    border-radius: 9999px;
    object-fit: cover;
    border: 1.5px solid #b45309;
    flex-shrink: 0;
    display: block;
  }

  .gg-pdf-brand-text {
    flex: 1;
    min-width: 0;
  }

  .gg-pdf-eyebrow {
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #c81e1e;
    text-transform: uppercase;
    margin-bottom: 2px;
  }

  .gg-pdf-eyebrow-sol {
    color: #047857;
  }

  .gg-pdf-title {
    margin: 0;
    font-size: 17px;
    font-weight: 900;
    color: #0f1b33;
    line-height: 1.25;
  }

  .gg-pdf-title-sm {
    margin: 0;
    font-size: 13.5px;
    font-weight: 900;
    color: #0f1b33;
    line-height: 1.25;
  }

  .gg-pdf-submeta {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    margin-top: 3px;
    font-size: 10.5px;
    font-weight: 700;
    color: #334155;
  }

  .gg-pdf-student-bar {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 14px;
    margin-top: 9px;
    padding: 7px 10px;
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 5px;
    font-size: 10.5px;
    font-weight: 700;
    color: #1e293b;
  }

  .gg-pdf-field {
    display: inline-flex;
    align-items: flex-end;
    gap: 5px;
  }

  .gg-pdf-field-name {
    flex: 1.8;
  }

  .gg-pdf-field-kurs,
  .gg-pdf-field-date {
    flex: 1;
  }

  .gg-pdf-field-line {
    flex: 1;
    border-bottom: 1px solid #475569;
    height: 13px;
    min-width: 60px;
  }

  .gg-pdf-body {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .gg-pdf-section {
    margin-bottom: 12px;
  }

  .gg-pdf-section:last-child {
    margin-bottom: 0;
  }

  .gg-pdf-section-title {
    margin: 0 0 7px 0;
    padding: 4px 8px;
    background: #0f1b33;
    color: #ffffff;
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    border-radius: 4px;
    break-after: avoid;
    page-break-after: avoid;
  }

  .gg-pdf-section-title-sol {
    background: #065f46;
  }

  .gg-pdf-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .gg-pdf-row {
    display: flex;
    align-items: baseline;
    gap: 7px;
    padding: 4.5px 0;
    border-bottom: 1px dashed #e2e8f0;
    font-size: 11.4px;
    line-height: 1.55;
    color: #0f172a;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .gg-pdf-row:last-child {
    border-bottom: none;
  }

  .gg-pdf-num {
    width: 24px;
    flex-shrink: 0;
    font-weight: 800;
    color: #0f1b33;
    font-variant-numeric: tabular-nums;
  }

  .gg-pdf-text {
    flex: 1;
    min-width: 0;
  }

  .gg-pdf-blank {
    display: inline-block;
    min-width: 96px;
    border-bottom: 1.3px solid #334155;
    margin: 0 3px;
    height: 12px;
    vertical-align: baseline;
  }

  .gg-pdf-blank-wide {
    display: block;
    width: 96%;
    min-width: 300px;
    border-bottom: 1.3px solid #334155;
    margin-top: 12px;
    height: 10px;
  }

  .gg-pdf-sol {
    display: inline-block;
    font-weight: 800;
    color: #047857;
    background: #ecfdf5;
    border-bottom: 1.5px solid #047857;
    padding: 0 5px;
    border-radius: 3px;
  }

  .gg-pdf-sol-line {
    display: block;
    margin-top: 3px;
  }

  .gg-pdf-opts {
    color: #475569;
    font-size: 10.2px;
    font-weight: 600;
  }

  .gg-pdf-sol-meta {
    color: #475569;
    font-size: 10px;
    font-weight: 600;
  }

  /* Daily Vocab Study Table */
  .gg-dv-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 10.2px;
    line-height: 1.35;
  }

  .gg-dv-table th {
    background: #0f1b33;
    color: #ffffff;
    font-weight: 800;
    text-align: left;
    padding: 6px 6px;
    border: 1px solid #0f1b33;
    font-size: 9.5px;
    letter-spacing: 0.02em;
  }

  .gg-dv-table td {
    padding: 5px 6px;
    border: 1px solid #cbd5e1;
    vertical-align: top;
    background: transparent;
  }

  .gg-dv-table tr {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .gg-dv-num-cell {
    text-align: center;
    font-weight: 800;
    color: #334155;
    font-variant-numeric: tabular-nums;
  }

  .gg-dv-word-main {
    font-weight: 800;
    color: #0f172a;
    font-size: 10.6px;
  }

  .gg-dv-pos {
    font-size: 8.6px;
    font-weight: 700;
    color: #64748b;
    margin-top: 1.5px;
  }

  .gg-dv-ar-cell {
    text-align: right;
    font-weight: 700;
    color: #065f46;
    font-size: 11px;
    font-family: "Cairo", "Tahoma", "Arial", sans-serif;
  }

  .gg-art-pill {
    display: inline-block;
    padding: 0 4.5px;
    border-radius: 3px;
    font-weight: 800;
    font-size: 9.8px;
    border: 1px solid transparent;
    line-height: 1.35;
  }

  .gg-art-der {
    background: #eff6ff;
    color: #1d4ed8;
    border-color: #bfdbfe;
  }

  .gg-art-die {
    background: #fff1f2;
    color: #be123c;
    border-color: #fecdd3;
  }

  .gg-art-das {
    background: #ecfdf5;
    color: #047857;
    border-color: #a7f3d0;
  }

  /* Word bank for A2-C2 Daily Vocab exercises */
  .gg-dv-wordbank {
    border: 1.2px solid #94a3b8;
    border-radius: 6px;
    padding: 8px 10px;
    margin-bottom: 12px;
    background: #f8fafc;
  }

  .gg-dv-wordbank-title {
    font-size: 10px;
    font-weight: 800;
    color: #0f1b33;
    margin-bottom: 6px;
  }

  .gg-dv-wordbank-list {
    display: flex;
    flex-wrap: wrap;
    gap: 5px 7px;
  }

  .gg-dv-chip {
    display: inline-block;
    padding: 2px 7px;
    border: 1px solid #cbd5e1;
    border-radius: 4px;
    background: #ffffff;
    font-size: 10.4px;
    font-weight: 700;
    color: #0f172a;
  }

  /* A1 Beginner Worksheet Grids */
  .gg-a1-article-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 7px 18px;
    margin-bottom: 12px;
  }

  .gg-a1-article-row {
    display: flex;
    align-items: baseline;
    gap: 6px;
    font-size: 11px;
    padding: 3px 0;
    border-bottom: 1px dashed #e2e8f0;
    break-inside: avoid;
  }

  .gg-a1-art-blank {
    display: inline-block;
    width: 44px;
    border-bottom: 1.3px solid #334155;
    flex-shrink: 0;
  }

  .gg-a1-match-cols {
    display: grid;
    grid-template-columns: 0.92fr 1.08fr;
    gap: 16px;
    align-items: start;
  }

  .gg-a1-match-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .gg-a1-match-item {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4.5px 0;
    border-bottom: 1px dashed #e2e8f0;
    font-size: 10.6px;
    break-inside: avoid;
  }

  .gg-a1-match-word {
    flex: 1;
    font-weight: 700;
    color: #0f172a;
  }

  .gg-a1-box {
    width: 24px;
    height: 19px;
    border: 1.3px solid #334155;
    border-radius: 3px;
    background: #ffffff;
    flex-shrink: 0;
  }

  .gg-a1-option-item {
    display: flex;
    align-items: baseline;
    gap: 5px;
    padding: 4.5px 0;
    border-bottom: 1px dashed #e2e8f0;
    font-size: 10.3px;
    break-inside: avoid;
  }

  .gg-a1-letter {
    font-weight: 900;
    color: #c81e1e;
    width: 18px;
    flex-shrink: 0;
  }

  .gg-a1-opt-de {
    flex: 1;
    color: #1e293b;
  }

  .gg-a1-opt-ar {
    color: #065f46;
    font-weight: 700;
    font-family: "Cairo", "Tahoma", "Arial", sans-serif;
    font-size: 10.5px;
    text-align: right;
  }

  .gg-pdf-footer {
    margin-top: auto;
    padding-top: 8px;
    border-top: 1px solid #cbd5e1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 9.5px;
    font-weight: 700;
    color: #475569;
  }

  .gg-rtl {
    direction: rtl;
    unicode-bidi: isolate;
    font-family: "Cairo", "Tahoma", "Arial", sans-serif;
  }

  @media print {
    html, body {
      width: 210mm;
      background: #ffffff !important;
    }
    .gg-pdf-page {
      width: 210mm;
      min-height: 297mm;
      margin: 0;
      box-shadow: none;
    }
  }
`;

function wrapStandaloneA4Document(title: string, pagesHtml: string): string {
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapePdfHtml(title)}</title>
  <style>${SHARED_A4_PDF_CSS}</style>
</head>
<body>
  ${pagesHtml}
</body>
</html>`;
}

function renderWatermarkHtml(logoSrc: string): string {
  const logoImg = logoSrc ? `<img src="${escapePdfHtml(logoSrc)}" alt="" />` : '';
  return `<div class="gg-pdf-watermark" aria-hidden="true">${logoImg}<span class="gg-pdf-watermark-text">GoGermany · gogermany.club</span></div>`;
}

function renderStudentFieldsBarHtml(): string {
  return `<div class="gg-pdf-student-bar">
    <span class="gg-pdf-field gg-pdf-field-name">Name:<span class="gg-pdf-field-line"></span></span>
    <span class="gg-pdf-field gg-pdf-field-kurs">Kurs:<span class="gg-pdf-field-line"></span></span>
    <span class="gg-pdf-field gg-pdf-field-date">Datum:<span class="gg-pdf-field-line"></span></span>
  </div>`;
}

function renderGrammarSectionHtml(
  section: GrammarPrintSection,
  isSolutions: boolean
): string {
  const rowsHtml = section.rows
    .map((row) => {
      let contentHtml = '';
      if (row.kind === 'transform') {
        const answerOrBlank = isSolutions
          ? `<span class="gg-pdf-sol-line"><span class="gg-pdf-sol">${escapePdfHtml(row.answer)}</span></span>`
          : `<span class="gg-pdf-blank-wide">&nbsp;</span>`;
        contentHtml = `<span>${escapePdfHtml(row.before)}</span>${answerOrBlank}`;
      } else {
        const gapHtml = isSolutions
          ? `<span class="gg-pdf-sol">${escapePdfHtml(row.answer)}</span>`
          : `<span class="gg-pdf-blank">&nbsp;</span>`;
        const optsHtml = row.optionsBracket
          ? ` <span class="gg-pdf-opts">${escapePdfHtml(row.optionsBracket)}</span>`
          : '';
        contentHtml = `${escapePdfHtml(row.before)} ${gapHtml} ${escapePdfHtml(row.after)}${optsHtml}`;
      }

      return `<li class="gg-pdf-row">
        <span class="gg-pdf-num">${escapePdfHtml(row.numberLabel)}</span>
        <span class="gg-pdf-text">${contentHtml}</span>
      </li>`;
    })
    .join('');

  return `<section class="gg-pdf-section">
    <h2 class="gg-pdf-section-title ${isSolutions ? 'gg-pdf-section-title-sol' : ''}">${escapePdfHtml(section.heading)}</h2>
    <ol class="gg-pdf-list">${rowsHtml}</ol>
  </section>`;
}

/**
 * Generates a complete, standalone 2-page DIN-A4 HTML document for a Grammar Topic:
 * - Page 1: Full GoGermany Header (Logo + Level/Title + Name/Kurs/Datum) + Teil A (Aufgaben 1–15)
 * - Page 2: Compact GoGermany Header + Teil B (Aufgaben 16–25) + Teil C (Aufgaben 26–30)
 * In 'exercises' mode: zero solutions are included anywhere in the HTML.
 * In 'solutions' mode: all 30 answers are clearly highlighted in emerald green.
 */
export function buildGrammarPdfPagesHtml(
  topic: GrammarTopic,
  mode: GrammarPrintMode,
  logoSrc: string
): string {
  const model = buildGrammarPrintSheetModel(topic, mode);
  const isSolutions = model.isSolutions;
  const page1Sections = model.sections.filter((s) => s.key === 'A');
  const page2Sections = model.sections.filter((s) => s.key !== 'A' && s.rows.length > 0);
  const totalPages = page2Sections.length > 0 ? 2 : 1;

  const eyebrow = isSolutions
    ? 'GOGERMANY · DOZENTEN-LÖSUNGSBLATT · DEUTSCH LERNEN MIT PROF. KHALID (GOGERMANY.CLUB)'
    : 'GOGERMANY · SCHÜLER-ÜBUNGSBLATT (OHNE LÖSUNGEN) · DEUTSCH LERNEN MIT PROF. KHALID (GOGERMANY.CLUB)';

  const page1Html = `
    <div class="gg-pdf-page" data-pdf-page="1" data-pdf-mode="${escapePdfHtml(mode)}">
      ${renderWatermarkHtml(logoSrc)}
      <div class="gg-pdf-inner">
        <header class="gg-pdf-header">
          <div class="gg-pdf-brand-row">
            ${logoSrc ? `<img src="${escapePdfHtml(logoSrc)}" alt="GoGermany Logo" class="gg-pdf-logo" />` : ''}
            <div class="gg-pdf-brand-text">
              <div class="gg-pdf-eyebrow ${isSolutions ? 'gg-pdf-eyebrow-sol' : ''}">${escapePdfHtml(eyebrow)}</div>
              <h1 class="gg-pdf-title">${escapePdfHtml(model.titleLine)}</h1>
              <div class="gg-pdf-submeta">
                <span>Kategorie: ${escapePdfHtml(topic.category)}</span>
                <span>Niveau: ${escapePdfHtml(topic.level)}</span>
                <span>${model.totalTasks} Aufgaben (Teil A–C)</span>
              </div>
            </div>
          </div>
          ${!isSolutions ? renderStudentFieldsBarHtml() : ''}
        </header>

        <div class="gg-pdf-body">
          ${page1Sections.map((sec) => renderGrammarSectionHtml(sec, isSolutions)).join('')}
        </div>

        <footer class="gg-pdf-footer">
          <span>${escapePdfHtml(model.footerLeft)}</span>
          <span>${escapePdfHtml(model.footerRight)} · Seite 1 / ${totalPages}</span>
        </footer>
      </div>
    </div>
  `;

  const page2Html =
    page2Sections.length > 0
      ? `
    <div class="gg-pdf-page" data-pdf-page="2" data-pdf-mode="${escapePdfHtml(mode)}">
      ${renderWatermarkHtml(logoSrc)}
      <div class="gg-pdf-inner">
        <header class="gg-pdf-header-compact">
          <div class="gg-pdf-brand-row">
            ${logoSrc ? `<img src="${escapePdfHtml(logoSrc)}" alt="GoGermany Logo" class="gg-pdf-logo-sm" />` : ''}
            <div class="gg-pdf-brand-text">
              <div class="gg-pdf-eyebrow ${isSolutions ? 'gg-pdf-eyebrow-sol' : ''}">GOGERMANY · ${isSolutions ? 'LÖSUNGSBLATT' : 'SCHÜLER-ÜBUNGSBLATT'} · FORTSETZUNG</div>
              <h2 class="gg-pdf-title-sm">${escapePdfHtml(model.titleLine)}</h2>
            </div>
          </div>
        </header>

        <div class="gg-pdf-body">
          ${page2Sections.map((sec) => renderGrammarSectionHtml(sec, isSolutions)).join('')}
        </div>

        <footer class="gg-pdf-footer">
          <span>${escapePdfHtml(model.footerLeft)}</span>
          <span>${escapePdfHtml(model.footerRight)} · Seite 2 / ${totalPages}</span>
        </footer>
      </div>
    </div>
  `
      : '';

  return wrapStandaloneA4Document(
    buildGrammarPdfFilename(topic, mode).replace(/\.pdf$/i, ''),
    `${page1Html}${page2Html}`
  );
}

function renderVocabWordHtml(item: DailyVocabItem, isA1: boolean): string {
  if (!isA1) {
    return `<div class="gg-dv-word-main">${escapePdfHtml(item.word)}</div>`;
  }
  const { article, rest } = splitGermanArticlePrefix(item.word, item.partOfSpeech);
  if (!article) {
    return `<div class="gg-dv-word-main">${escapePdfHtml(item.word)}</div>`;
  }
  return `<div class="gg-dv-word-main"><span class="gg-art-pill gg-art-${article}">${article}</span> ${escapePdfHtml(rest)}</div>`;
}

function renderVocabClozeHtml(sentence: string, answer?: string): string {
  const parts = sentence.split('_____');
  const gap = answer
    ? `<span class="gg-pdf-sol">${escapePdfHtml(answer)}</span>`
    : `<span class="gg-pdf-blank">&nbsp;</span>`;

  if (parts.length <= 1) {
    return `${escapePdfHtml(sentence)} ${gap}`;
  }
  return parts.map((p) => escapePdfHtml(p)).join(gap);
}

function buildDailyVocabStudyPageHtml(
  vocabSet: DailyVocabSet,
  logoSrc: string
): string {
  const isA1 = vocabSet.level === 'A1';
  const daySetLabel = buildDaySetLabel(vocabSet.dayNumber, vocabSet.dateLabel);

  const rowsHtml = vocabSet.items
    .map(
      (item) => `<tr>
      <td class="gg-dv-num-cell">${item.index}.</td>
      <td>
        ${renderVocabWordHtml(item, isA1)}
        <div class="gg-dv-pos">${escapePdfHtml(item.partOfSpeech)}</div>
      </td>
      <td>${escapePdfHtml(item.explanationDe)}</td>
      <td>${escapePdfHtml(item.exampleDe)}</td>
      <td class="gg-dv-ar-cell" dir="rtl" lang="ar">${escapePdfHtml(item.arabic)}</td>
    </tr>`
    )
    .join('');

  return `
    <div class="gg-pdf-page" data-pdf-page="1" data-pdf-mode="study">
      ${renderWatermarkHtml(logoSrc)}
      <div class="gg-pdf-inner">
        <header class="gg-pdf-header">
          <div class="gg-pdf-brand-row">
            ${logoSrc ? `<img src="${escapePdfHtml(logoSrc)}" alt="GoGermany Logo" class="gg-pdf-logo" />` : ''}
            <div class="gg-pdf-brand-text">
              <div class="gg-pdf-eyebrow">GOGERMANY · DOZENTEN-STUDIO · DEUTSCH LERNEN MIT PROF. KHALID (GOGERMANY.CLUB)</div>
              <h1 class="gg-pdf-title">${escapePdfHtml(
                isA1
                  ? 'A1 · Wortschatz für Anfänger (15 Wörter)'
                  : `Täglicher Wortschatz – Niveau ${vocabSet.level} · 15 Wörter zum Auswendiglernen`
              )}</h1>
              <div class="gg-pdf-submeta">
                <span>${escapePdfHtml(daySetLabel)}</span>
                <span>Thema: ${escapePdfHtml(vocabSet.topicLabel)}</span>
                ${
                  isA1
                    ? '<span><span class="gg-art-pill gg-art-der">der</span> mask. · <span class="gg-art-pill gg-art-die">die</span> fem. · <span class="gg-art-pill gg-art-das">das</span> neutr.</span>'
                    : ''
                }
              </div>
            </div>
          </div>
        </header>

        <div class="gg-pdf-body">
          <table class="gg-dv-table">
            <thead>
              <tr>
                <th style="width: 5%; text-align: center;">Nr.</th>
                <th style="width: 27%;">${
                  isA1
                    ? 'Wort (der/die/das + Plural · ich / er)'
                    : 'Wort (Artikel/Plural · Formen · Gegenteil)'
                }</th>
                <th style="width: 22%;">${isA1 ? 'Einfache Hilfe (Deutsch)' : 'Deutsche Erklärung'}</th>
                <th style="width: 28%;">${
                  isA1 ? 'Kurzer A1-Beispielsatz' : 'Beispielsatz (Alltag / Prüfung)'
                }</th>
                <th style="width: 18%; text-align: right;" dir="rtl" lang="ar">العربية</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>

        <footer class="gg-pdf-footer">
          <span>GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club</span>
          <span>DIN-A4 · ${isA1 ? 'A1-Anfänger-Lernblatt' : `Schüler-Lernblatt (${escapePdfHtml(vocabSet.level)})`} · ${escapePdfHtml(daySetLabel)}</span>
        </footer>
      </div>
    </div>
  `;
}

function buildDailyVocabExercisesPageHtml(
  vocabSet: DailyVocabSet,
  logoSrc: string,
  pageNum: number,
  totalPages: number
): string {
  const isA1 = vocabSet.level === 'A1';
  const daySetLabel = buildDaySetLabel(vocabSet.dayNumber, vocabSet.dateLabel);

  if (isA1) {
    const a1 = buildA1BeginnerWorksheetModel(vocabSet);
    const articleHtml =
      a1.articleItems.length > 0
        ? `<section class="gg-pdf-section">
            <h2 class="gg-pdf-section-title">Aufgabe 1 · Artikel einsetzen: Schreibe „der“, „die“ oder „das“ in die Lücke.</h2>
            <div class="gg-a1-article-grid">
              ${a1.articleItems
                .map(
                  (entry) => `<div class="gg-a1-article-row">
                    <span class="gg-pdf-num">${entry.number}.</span>
                    <span class="gg-a1-art-blank">&nbsp;</span>
                    <span><strong>${escapePdfHtml(entry.nounWithoutArticle)}</strong></span>
                  </div>`
                )
                .join('')}
            </div>
          </section>`
        : '';

    const matchingHtml = `<section class="gg-pdf-section">
      <h2 class="gg-pdf-section-title">Aufgabe 2 · Wort zuordnen: Schreibe den passenden Buchstaben (A–O) in das Kästchen [ ].</h2>
      <div class="gg-a1-match-cols">
        <ol class="gg-a1-match-list">
          ${a1.matchingRows
            .map(
              (row) => `<li class="gg-a1-match-item">
                <span class="gg-pdf-num">${row.number}.</span>
                <span class="gg-a1-match-word">${escapePdfHtml(row.word)}</span>
                <span class="gg-a1-box">&nbsp;</span>
              </li>`
            )
            .join('')}
        </ol>
        <ul class="gg-a1-match-list">
          ${a1.matchingOptions
            .map(
              (opt) => `<li class="gg-a1-option-item">
                <span class="gg-a1-letter">${escapePdfHtml(opt.letter)})</span>
                <span class="gg-a1-opt-de">${escapePdfHtml(opt.explanationDe)}</span>
                <span class="gg-a1-opt-ar gg-rtl" dir="rtl" lang="ar">${escapePdfHtml(opt.arabic)}</span>
              </li>`
            )
            .join('')}
        </ul>
      </div>
    </section>`;

    return `
      <div class="gg-pdf-page" data-pdf-page="${pageNum}" data-pdf-mode="exercises">
        ${renderWatermarkHtml(logoSrc)}
        <div class="gg-pdf-inner">
          <header class="gg-pdf-header">
            <div class="gg-pdf-brand-row">
              ${logoSrc ? `<img src="${escapePdfHtml(logoSrc)}" alt="GoGermany Logo" class="gg-pdf-logo" />` : ''}
              <div class="gg-pdf-brand-text">
                <div class="gg-pdf-eyebrow">GOGERMANY · A1-ANFÄNGER-ÜBUNGSBLATT (OHNE LÖSUNGEN) · GOGERMANY.CLUB</div>
                <h1 class="gg-pdf-title">A1 · Wortschatz für Anfänger (15 Wörter) – Übungen</h1>
                <div class="gg-pdf-submeta">
                  <span>${escapePdfHtml(daySetLabel)}</span>
                  <span>Thema: ${escapePdfHtml(vocabSet.topicLabel)}</span>
                </div>
              </div>
            </div>
            ${renderStudentFieldsBarHtml()}
          </header>
          <div class="gg-pdf-body">
            ${articleHtml}
            ${matchingHtml}
          </div>
          <footer class="gg-pdf-footer">
            <span>GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club</span>
            <span>DIN-A4 · A1-Schüler-Übungsblatt (ohne Lösungen) · Seite ${pageNum} / ${totalPages}</span>
          </footer>
        </div>
      </div>
    `;
  }

  const wordBank = buildClozeWordBank(vocabSet.items, vocabSet.seed);
  return `
    <div class="gg-pdf-page" data-pdf-page="${pageNum}" data-pdf-mode="exercises">
      ${renderWatermarkHtml(logoSrc)}
      <div class="gg-pdf-inner">
        <header class="gg-pdf-header">
          <div class="gg-pdf-brand-row">
            ${logoSrc ? `<img src="${escapePdfHtml(logoSrc)}" alt="GoGermany Logo" class="gg-pdf-logo" />` : ''}
            <div class="gg-pdf-brand-text">
              <div class="gg-pdf-eyebrow">GOGERMANY · SCHÜLER-ÜBUNGSBLATT (OHNE LÖSUNGEN) · GOGERMANY.CLUB</div>
              <h1 class="gg-pdf-title">Wortschatz-Übungen – Niveau ${escapePdfHtml(vocabSet.level)} · ${escapePdfHtml(vocabSet.topicLabel)}</h1>
              <div class="gg-pdf-submeta">
                <span>${escapePdfHtml(daySetLabel)}</span>
                <span>15 Lückensätze · Bitte jedes Wort genau einmal einsetzen</span>
              </div>
            </div>
          </div>
          ${renderStudentFieldsBarHtml()}
        </header>

        <div class="gg-pdf-body">
          <section class="gg-dv-wordbank">
            <div class="gg-dv-wordbank-title">Wort-Box (Wähle das passende Wort – jedes Wort wird genau einmal eingesetzt):</div>
            <div class="gg-dv-wordbank-list">
              ${wordBank.map((w) => `<span class="gg-dv-chip">${escapePdfHtml(w)}</span>`).join('')}
            </div>
          </section>

          <ol class="gg-pdf-list">
            ${vocabSet.items
              .map(
                (item) => `<li class="gg-pdf-row">
                  <span class="gg-pdf-num">${item.index}.</span>
                  <span class="gg-pdf-text">${renderVocabClozeHtml(item.clozeSentence)}</span>
                </li>`
              )
              .join('')}
          </ol>
        </div>

        <footer class="gg-pdf-footer">
          <span>GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club</span>
          <span>DIN-A4 · Schüler-Übungsblatt (ohne Lösungen) · Niveau ${escapePdfHtml(vocabSet.level)} · Seite ${pageNum} / ${totalPages}</span>
        </footer>
      </div>
    </div>
  `;
}

function buildDailyVocabSolutionsPageHtml(
  vocabSet: DailyVocabSet,
  logoSrc: string,
  pageNum: number,
  totalPages: number
): string {
  const isA1 = vocabSet.level === 'A1';
  const daySetLabel = buildDaySetLabel(vocabSet.dayNumber, vocabSet.dateLabel);

  if (isA1) {
    const a1 = buildA1BeginnerWorksheetModel(vocabSet);
    const articleSolHtml =
      a1.articleItems.length > 0
        ? `<section class="gg-pdf-section">
            <h2 class="gg-pdf-section-title gg-pdf-section-title-sol">Lösungen · Aufgabe 1 (Artikel: der / die / das)</h2>
            <div class="gg-a1-article-grid">
              ${a1.articleItems
                .map(
                  (entry) => `<div class="gg-a1-article-row">
                    <span class="gg-pdf-num">${entry.number}.</span>
                    <span class="gg-art-pill gg-art-${entry.article} gg-pdf-sol">${entry.article}</span>
                    <span><strong>${escapePdfHtml(entry.nounWithoutArticle)}</strong></span>
                  </div>`
                )
                .join('')}
            </div>
          </section>`
        : '';

    const matchSolHtml = `<section class="gg-pdf-section">
      <h2 class="gg-pdf-section-title gg-pdf-section-title-sol">Lösungen · Aufgabe 2 (Wort zuordnen · 1–15)</h2>
      <ol class="gg-pdf-list">
        ${a1.matchingRows
          .map(
            (row) => `<li class="gg-pdf-row">
              <span class="gg-pdf-num">${row.number}.</span>
              <span class="gg-pdf-text">
                <strong>${escapePdfHtml(row.word)}</strong> &rarr;
                <span class="gg-pdf-sol">${escapePdfHtml(row.correctLetter)}</span>
                <span class="gg-pdf-sol-meta"> (${escapePdfHtml(row.explanationDe)} — <span class="gg-rtl" dir="rtl" lang="ar">${escapePdfHtml(row.correctArabic)}</span>)</span>
              </span>
            </li>`
          )
          .join('')}
      </ol>
    </section>`;

    return `
      <div class="gg-pdf-page" data-pdf-page="${pageNum}" data-pdf-mode="solutions">
        ${renderWatermarkHtml(logoSrc)}
        <div class="gg-pdf-inner">
          <header class="gg-pdf-header">
            <div class="gg-pdf-brand-row">
              ${logoSrc ? `<img src="${escapePdfHtml(logoSrc)}" alt="GoGermany Logo" class="gg-pdf-logo" />` : ''}
              <div class="gg-pdf-brand-text">
                <div class="gg-pdf-eyebrow gg-pdf-eyebrow-sol">GOGERMANY · DOZENTEN-LÖSUNGSBLATT (A1-ANFÄNGER) · GOGERMANY.CLUB</div>
                <h1 class="gg-pdf-title">Lösungen: A1 · Wortschatz für Anfänger (15 Wörter)</h1>
                <div class="gg-pdf-submeta">
                  <span>${escapePdfHtml(daySetLabel)}</span>
                  <span>Thema: ${escapePdfHtml(vocabSet.topicLabel)}</span>
                </div>
              </div>
            </div>
          </header>

          <div class="gg-pdf-body">
            ${articleSolHtml}
            ${matchSolHtml}
          </div>

          <footer class="gg-pdf-footer">
            <span>GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club</span>
            <span>DIN-A4 · Separates Lösungsblatt (A1-Anfänger) · Seite ${pageNum} / ${totalPages}</span>
          </footer>
        </div>
      </div>
    `;
  }

  return `
    <div class="gg-pdf-page" data-pdf-page="${pageNum}" data-pdf-mode="solutions">
      ${renderWatermarkHtml(logoSrc)}
      <div class="gg-pdf-inner">
        <header class="gg-pdf-header">
          <div class="gg-pdf-brand-row">
            ${logoSrc ? `<img src="${escapePdfHtml(logoSrc)}" alt="GoGermany Logo" class="gg-pdf-logo" />` : ''}
            <div class="gg-pdf-brand-text">
              <div class="gg-pdf-eyebrow gg-pdf-eyebrow-sol">GOGERMANY · DOZENTEN-LÖSUNGSBLATT · GOGERMANY.CLUB</div>
              <h1 class="gg-pdf-title">Lösungen: Täglicher Wortschatz – Niveau ${escapePdfHtml(vocabSet.level)} · ${escapePdfHtml(vocabSet.topicLabel)}</h1>
              <div class="gg-pdf-submeta">
                <span>${escapePdfHtml(daySetLabel)}</span>
                <span>Alle 15 Lösungen für den Dozenten</span>
              </div>
            </div>
          </div>
        </header>

        <div class="gg-pdf-body">
          <ol class="gg-pdf-list">
            ${vocabSet.items
              .map(
                (item) => `<li class="gg-pdf-row">
                  <span class="gg-pdf-num">${item.index}.</span>
                  <span class="gg-pdf-text">
                    ${renderVocabClozeHtml(item.clozeSentence, item.clozeAnswer)}
                    <span class="gg-pdf-sol-meta"> (${escapePdfHtml(item.word)} — <span class="gg-rtl" dir="rtl" lang="ar">${escapePdfHtml(item.arabic)}</span>)</span>
                  </span>
                </li>`
              )
              .join('')}
          </ol>
        </div>

        <footer class="gg-pdf-footer">
          <span>GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club</span>
          <span>DIN-A4 · Separates Lösungsblatt · Niveau ${escapePdfHtml(vocabSet.level)} · Seite ${pageNum} / ${totalPages}</span>
        </footer>
      </div>
    </div>
  `;
}

/**
 * Generates a standalone DIN-A4 HTML document for Daily Vocabulary in any mode:
 * - 'study': 15-word DIN-A4 study sheet (with Arabic RTL & A1 article pills)
 * - 'exercises': ONLY student worksheet (zero solutions)
 * - 'solutions': ONLY teacher solution sheet (all 15 solutions)
 * - 'worksheet-with-solutions': 2-page bundle (Page 1 Exercises, Page 2 Solutions)
 */
export function buildDailyVocabPdfPagesHtml(
  vocabSet: DailyVocabSet,
  mode: DailyVocabPrintMode,
  logoSrc: string
): string {
  let pagesHtml = '';
  if (mode === 'study') {
    pagesHtml = buildDailyVocabStudyPageHtml(vocabSet, logoSrc);
  } else if (mode === 'exercises') {
    pagesHtml = buildDailyVocabExercisesPageHtml(vocabSet, logoSrc, 1, 1);
  } else if (mode === 'solutions') {
    pagesHtml = buildDailyVocabSolutionsPageHtml(vocabSet, logoSrc, 1, 1);
  } else {
    pagesHtml =
      buildDailyVocabExercisesPageHtml(vocabSet, logoSrc, 1, 2) +
      buildDailyVocabSolutionsPageHtml(vocabSet, logoSrc, 2, 2);
  }

  return wrapStandaloneA4Document(
    buildDailyVocabPdfFilename(vocabSet, mode).replace(/\.pdf$/i, ''),
    pagesHtml
  );
}
