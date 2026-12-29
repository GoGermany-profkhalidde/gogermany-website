import {
  buildPresetInfographicCard,
  getDefaultTopicIdForLevel,
  getTopicsForInfographicLevel,
  INFOGRAPHIC_LEVEL_LABELS,
  INFOGRAPHIC_LEVELS,
  INFOGRAPHIC_LIBRARY_BY_LEVEL,
  INFOGRAPHIC_TOPICS,
} from '../data/infographicCardPresets';
import type {
  InfographicCardData,
  InfographicCardEntry,
  InfographicExportFormat,
  InfographicLevel,
  InfographicTopicId,
} from '../types/infographicCard';

export const INFOGRAPHIC_SAVED_STORAGE_KEY = 'gogermany_dozenten_infographic_cards_v1';
const MAX_SAVED_CARDS = 24;

export const INFOGRAPHIC_FOOTER_LINE_1 = 'GoGermany – Dein Weg nach Deutschland';
export const INFOGRAPHIC_FOOTER_LINE_2 = 'www.gogermany.club · Deutsch lernen mit Prof. Khalid';

export {
  INFOGRAPHIC_LEVELS,
  INFOGRAPHIC_LEVEL_LABELS,
  INFOGRAPHIC_LIBRARY_BY_LEVEL,
  INFOGRAPHIC_TOPICS,
  buildPresetInfographicCard,
  getDefaultTopicIdForLevel,
  getTopicsForInfographicLevel,
};

export interface FormattedTextSegment {
  text: string;
  bold: boolean;
}

/**
 * Safely splits markdown-like `**bold**` segments into plain text tokens so React
 * and HTML exporters never rely on raw HTML injection.
 */
export function parseBoldSegments(input: string): FormattedTextSegment[] {
  const source = String(input || '');
  if (!source) return [];
  const parts = source.split(/(\*\*[^*]+\*\*)/g);
  const result: FormattedTextSegment[] = [];
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      result.push({ text: part.slice(2, -2), bold: true });
    } else {
      result.push({ text: part, bold: false });
    }
  }
  return result;
}

export function escapeHtml(raw: string): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderBoldSegmentsToSafeHtml(raw: string): string {
  return parseBoldSegments(raw)
    .map((seg) =>
      seg.bold
        ? `<strong style="color:#0F172A;font-weight:700;">${escapeHtml(seg.text)}</strong>`
        : escapeHtml(seg.text)
    )
    .join('');
}

export function sanitizeSlug(input: string, maxLen = 48): string {
  const cleaned = String(input || '')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/Ä/g, 'Ae')
    .replace(/Ö/g, 'Oe')
    .replace(/Ü/g, 'Ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, maxLen);
  return cleaned || 'Infografik';
}

export function buildInfographicFilename(
  card: Pick<InfographicCardData, 'level' | 'title'>,
  format: InfographicExportFormat
): string {
  const slug = sanitizeSlug(card.title, 48);
  const ext = format === 'jpg' ? 'jpg' : format === 'pdf' ? 'pdf' : 'png';
  return `GoGermany_${card.level}_${slug}.${ext}`;
}

export function resolveInfographicTopicLabel(
  topicId: InfographicTopicId,
  customTopic?: string
): string {
  const custom = (customTopic || '').trim();
  if (custom) return custom;
  const found = INFOGRAPHIC_TOPICS.find((t) => t.id === topicId);
  return found ? found.label : INFOGRAPHIC_TOPICS[0].label;
}

export function ensureLevelInSubtitle(subtitle: string, level: InfographicLevel): string {
  const clean = subtitle.replace(/\s+/g, ' ').trim();
  if (!clean) return `Lernkarte für Deutsch als Fremdsprache (${level})`;
  const levelRegex = new RegExp(`\\(${level}\\)`, 'i');
  if (levelRegex.test(clean)) return clean;
  return `${clean} (${level})`;
}

export function normalizeInfographicCardPayload(
  raw: unknown,
  fallbackMeta: {
    level: InfographicLevel;
    topicId: InfographicTopicId;
    topicLabel: string;
    seed: number;
    source?: 'ai' | 'template';
  }
): InfographicCardData | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  const sanitizeField = (val: unknown, maxLen: number): string =>
    typeof val === 'string' ? val.replace(/\s+/g, ' ').trim().slice(0, maxLen) : '';

  const parseEntries = (list: unknown): InfographicCardEntry[] => {
    if (!Array.isArray(list)) return [];
    const cleaned: InfographicCardEntry[] = [];
    for (const item of list) {
      if (!item || typeof item !== 'object') continue;
      const rec = item as Record<string, unknown>;
      const term = sanitizeField(rec.term, 90);
      const explanation = sanitizeField(rec.explanation, 150);
      if (!term || !explanation) continue;
      cleaned.push({ term, explanation });
      if (cleaned.length >= 6) break;
    }
    return cleaned;
  };

  const title = sanitizeField(obj.title, 110);
  const rawSubtitle = sanitizeField(obj.subtitle, 150);
  const leftRaw =
    obj.leftColumn && typeof obj.leftColumn === 'object'
      ? (obj.leftColumn as Record<string, unknown>)
      : null;
  const rightRaw =
    obj.rightColumn && typeof obj.rightColumn === 'object'
      ? (obj.rightColumn as Record<string, unknown>)
      : null;

  const leftTitle = sanitizeField(leftRaw?.title, 65);
  const rightTitle = sanitizeField(rightRaw?.title, 65);
  const leftItems = parseEntries(leftRaw?.items);
  const rightItems = parseEntries(rightRaw?.items);

  const examples = Array.isArray(obj.examples)
    ? obj.examples
        .map((e) => sanitizeField(e, 220))
        .filter(Boolean)
        .slice(0, 3)
    : [];

  if (!title || !leftTitle || !rightTitle || leftItems.length < 3 || rightItems.length < 3 || examples.length < 2) {
    return null;
  }

  return {
    id: `card-${fallbackMeta.source || 'ai'}-${fallbackMeta.level}-${fallbackMeta.seed}-${Date.now()}`,
    level: fallbackMeta.level,
    topicId: fallbackMeta.topicId,
    topicLabel: fallbackMeta.topicLabel,
    title,
    subtitle: ensureLevelInSubtitle(rawSubtitle, fallbackMeta.level),
    leftColumn: {
      title: leftTitle,
      accent: 'blue',
      items: leftItems.slice(0, 5),
    },
    rightColumn: {
      title: rightTitle,
      accent: 'coral',
      items: rightItems.slice(0, 5),
    },
    examples,
    source: fallbackMeta.source || 'ai',
    createdAt: new Date().toISOString(),
    seed: fallbackMeta.seed,
  };
}

export function createRandomInfographicSeed(): number {
  return Math.floor(Math.random() * 899999) + 100000;
}

export function loadSavedInfographicCards(): InfographicCardData[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(INFOGRAPHIC_SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (c): c is InfographicCardData =>
        Boolean(c) &&
        typeof c === 'object' &&
        typeof c.id === 'string' &&
        typeof c.title === 'string' &&
        Array.isArray(c.leftColumn?.items) &&
        Array.isArray(c.rightColumn?.items) &&
        Array.isArray(c.examples)
    );
  } catch {
    return [];
  }
}

export function persistInfographicCards(cards: InfographicCardData[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      INFOGRAPHIC_SAVED_STORAGE_KEY,
      JSON.stringify(cards.slice(0, MAX_SAVED_CARDS))
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function upsertInfographicCard(
  list: InfographicCardData[],
  card: InfographicCardData
): InfographicCardData[] {
  const without = list.filter((item) => item.id !== card.id);
  return [card, ...without].slice(0, MAX_SAVED_CARDS);
}

export function removeInfographicCard(
  list: InfographicCardData[],
  id: string
): InfographicCardData[] {
  return list.filter((item) => item.id !== id);
}

/**
 * Generates an isolated, pure Hex/RGB vertical Infographic Card HTML document
 * modeled after GoGermany's `Redewendungen.jpeg` vertical poster layout.
 *
 * ZERO Tailwind `oklch()` rules (100% html2canvas-safe) and ZERO UI buttons/toolbars.
 */
export function buildInfographicCardExportHtml(
  card: InfographicCardData,
  logoDataUrl: string
): string {
  const safeLogo = logoDataUrl ? escapeHtml(logoDataUrl) : '';
  const safeTitle = escapeHtml(card.title);
  const safeSubtitle = escapeHtml(ensureLevelInSubtitle(card.subtitle, card.level));
  const safeLeftTitle = escapeHtml(card.leftColumn.title);
  const safeRightTitle = escapeHtml(card.rightColumn.title);

  const renderColumnItems = (
    items: InfographicCardEntry[],
    arrowColor: string,
    termColor: string,
    cardBorderColor: string
  ) =>
    items
      .map(
        (item) => `
          <div style="background:#FFFFFF;border:1.5px solid ${cardBorderColor};border-radius:12px;padding:12px 14px;box-shadow:0 2px 6px rgba(15,23,42,0.045);">
            <div style="font-size:15px;font-weight:700;color:${termColor};line-height:1.3;margin-bottom:4px;">
              ${escapeHtml(item.term)}
            </div>
            <div style="font-size:13.5px;font-weight:400;color:#334155;line-height:1.38;">
              <span style="color:${arrowColor};font-weight:700;margin-right:5px;">→</span>${escapeHtml(item.explanation)}
            </div>
          </div>`
      )
      .join('');

  const renderExamples = card.examples
    .map(
      (ex, idx) => `
        <table cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;margin-bottom:${idx < card.examples.length - 1 ? '8px' : '0'};">
          <tr>
            <td style="width:30px;vertical-align:top;padding-top:1px;">
              <div style="width:22px;height:22px;border-radius:11px;background:#F59E0B;color:#FFFFFF;font-size:12px;font-weight:700;line-height:22px;text-align:center;">${idx + 1}</div>
            </td>
            <td style="vertical-align:top;font-size:14px;line-height:1.48;color:#1E293B;">
              ${renderBoldSegmentsToSafeHtml(ex)}
            </td>
          </tr>
        </table>`
    )
    .join('');

  const topLogoHtml = safeLogo
    ? `<img src="${safeLogo}" alt="GoGermany Logo" style="width:72px;height:72px;border-radius:36px;object-fit:cover;border:3px solid #D97706;box-shadow:0 4px 12px rgba(15,23,42,0.14);background:#FFFFFF;display:block;margin:0 auto;" />`
    : `<div style="width:72px;height:72px;border-radius:36px;background:#0F172A;color:#FBBF24;border:3px solid #D97706;line-height:66px;text-align:center;font-weight:700;font-size:20px;margin:0 auto;">GG</div>`;

  const footerLogoHtml = safeLogo
    ? `<img src="${safeLogo}" alt="GoGermany Emblem" style="width:48px;height:48px;border-radius:24px;object-fit:cover;border:2.5px solid #D97706;background:#FFFFFF;display:block;" />`
    : `<div style="width:48px;height:48px;border-radius:24px;background:#0F172A;color:#FBBF24;border:2.5px solid #D97706;line-height:43px;text-align:center;font-weight:700;font-size:15px;">GG</div>`;

  const watermarkHtml = safeLogo
    ? `<div style="position:absolute;left:0;right:0;top:255px;text-align:center;pointer-events:none;z-index:0;">
         <img src="${safeLogo}" alt="" style="width:340px;height:340px;border-radius:170px;object-fit:cover;opacity:0.055;" />
       </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>${safeTitle} (${escapeHtml(card.level)}) – GoGermany</title>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      animation: none !important;
      transition: none !important;
    }
    html, body {
      width: 780px;
      margin: 0;
      padding: 0;
      overflow: hidden;
      background: #FFFFFF;
      font-family: Arial, Helvetica, "Liberation Sans", "DejaVu Sans", sans-serif;
      color: #0F172A;
      letter-spacing: 0;
      word-spacing: 0;
      font-kerning: none;
      font-variant-ligatures: none;
      -webkit-font-smoothing: antialiased;
    }
    @page { size: A4 portrait; margin: 0; }
  </style>
</head>
<body>
  <div id="gg-infographic-card-root" style="position:relative;width:780px;background:linear-gradient(180deg,#FFFFFF 0%,#F8FAFC 55%,#F1F5F9 100%);border:2px solid #E2E8F0;border-radius:24px;overflow:visible;max-height:none;padding:26px 28px 22px 28px;">
    ${watermarkHtml}

    <!-- Top Brand Emblem + Schwarz-Rot-Gold Accent Bar -->
    <div style="position:relative;z-index:1;text-align:center;margin-bottom:20px;">
      <table cellpadding="0" cellspacing="0" border="0" style="width:120px;height:7px;margin:0 auto 12px auto;border-collapse:collapse;">
        <tr>
          <td style="width:40px;height:7px;background:#111827;border-radius:4px 0 0 4px;"></td>
          <td style="width:40px;height:7px;background:#DC2626;"></td>
          <td style="width:40px;height:7px;background:#FACC15;border-radius:0 4px 4px 0;"></td>
        </tr>
      </table>

      <div style="margin-bottom:13px;">
        ${topLogoHtml}
      </div>

      <h1 style="font-size:30px;font-weight:700;line-height:1.18;color:#0F172A;margin:0 auto 6px auto;max-width:680px;">
        ${safeTitle}
      </h1>
      <p style="font-size:15.5px;font-weight:400;line-height:1.38;color:#475569;margin:0 auto;max-width:650px;">
        ${safeSubtitle}
      </p>
    </div>

    <!-- Two Equal-Width Unclipped Colored Columns -->
    <div id="gg-columns-row" style="position:relative;z-index:1;display:flex;flex-direction:row;align-items:stretch;gap:18px;width:100%;margin-bottom:18px;overflow:visible;">
      <!-- Left Column (Blue) -->
      <div id="gg-col-left" style="flex:1 1 0%;min-width:0;display:flex;flex-direction:column;border-radius:16px;border:1.5px solid #BFDBFE;background:#EFF6FF;overflow:visible;max-height:none;opacity:1;visibility:visible;">
        <div style="background:linear-gradient(135deg,#1D4ED8 0%,#2563EB 100%);color:#FFFFFF;padding:12px 14px;text-align:center;font-size:16px;font-weight:700;line-height:1.25;border-radius:14px 14px 0 0;">
          ${safeLeftTitle}
        </div>
        <div style="padding:12px;display:flex;flex-direction:column;gap:10px;overflow:visible;">
          ${renderColumnItems(card.leftColumn.items, '#2563EB', '#1E3A8A', '#DBEAFE')}
        </div>
      </div>

      <!-- Right Column (Coral-Red) -->
      <div id="gg-col-right" style="flex:1 1 0%;min-width:0;display:flex;flex-direction:column;border-radius:16px;border:1.5px solid #FECACA;background:#FEF2F2;overflow:visible;max-height:none;opacity:1;visibility:visible;">
        <div style="background:linear-gradient(135deg,#DC2626 0%,#E11D48 100%);color:#FFFFFF;padding:12px 14px;text-align:center;font-size:16px;font-weight:700;line-height:1.25;border-radius:14px 14px 0 0;">
          ${safeRightTitle}
        </div>
        <div style="padding:12px;display:flex;flex-direction:column;gap:10px;overflow:visible;">
          ${renderColumnItems(card.rightColumn.items, '#DC2626', '#991B1B', '#FECDD3')}
        </div>
      </div>
    </div>

    <!-- Examples Box ("Beispiele im Satz:") -->
    <div style="position:relative;z-index:1;background:linear-gradient(180deg,#FEFCE8 0%,#FEF9C3 100%);border:1.5px solid #FACC15;border-radius:16px;padding:15px 18px;margin-bottom:18px;overflow:visible;">
      <div style="font-size:15.5px;font-weight:700;color:#854D0E;margin-bottom:10px;">
        Beispiele im Satz:
      </div>
      <div>
        ${renderExamples}
      </div>
    </div>

    <!-- Bottom GoGermany Brand Footer Bar -->
    <div style="position:relative;z-index:1;border-top:1.5px solid #E2E8F0;padding-top:13px;">
      <table cellpadding="0" cellspacing="0" border="0" style="width:100%;height:3px;border-collapse:collapse;margin-bottom:12px;">
        <tr>
          <td style="width:33.33%;height:3px;background:#111827;"></td>
          <td style="width:33.33%;height:3px;background:#DC2626;"></td>
          <td style="width:33.34%;height:3px;background:#FACC15;"></td>
        </tr>
      </table>
      <table cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="width:62px;vertical-align:middle;">
            ${footerLogoHtml}
          </td>
          <td style="vertical-align:middle;">
            <div style="font-size:16px;font-weight:700;color:#0F172A;line-height:1.25;">
              ${escapeHtml(INFOGRAPHIC_FOOTER_LINE_1)}
            </div>
            <div style="font-size:13.5px;font-weight:400;color:#475569;line-height:1.35;margin-top:2px;">
              ${escapeHtml(INFOGRAPHIC_FOOTER_LINE_2)}
            </div>
          </td>
        </tr>
      </table>
    </div>
  </div>
</body>
</html>`;
}
