import type {
  GrammarAZCefrLevel,
  GrammarAZContextTag,
  GrammarAZEntry,
  GrammarAZExample,
  GrammarAZExtensionBlock,
  GrammarAZMergeResult,
  GrammarAZPrintMode,
  RawGrammarAZJsonBundle,
  RawGrammarAZJsonEntry,
} from '../types/grammarAZExtension';
import { GRAMMAR_AZ_COMPENDIUM_ENTRIES } from '../data/grammarAZExtensionData';

export const GRAMMAR_AZ_EXTENSION_ASSET_URL =
  '/assets/aistudio/gogermany-grammatik-az-erweiterung_6050ed18.json' as const;

export const GRAMMAR_AZ_STORAGE_KEY = 'gogermany_grammar_az_compendium_v1' as const;

export const GRAMMAR_AZ_CEFR_ORDER: readonly GrammarAZCefrLevel[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
];

const CONTEXT_ROTATION: readonly GrammarAZContextTag[] = [
  'Alltag',
  'Beruf/Ausbildung',
  'Prüfung',
];

function escapeHtml(raw: string): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeComparableText(raw: string): string {
  return String(raw ?? '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.,;:!?'"„“‚‘()[\]]+/g, '')
    .trim();
}

export function normalizeGrammarAZKey(rawKey?: string, rawId?: string): string {
  const fromKey = String(rawKey ?? '').trim().toLocaleUpperCase('de-DE');
  if (fromKey) return fromKey;
  const fromId = String(rawId ?? '')
    .trim()
    .replace(/^az-/i, '')
    .toLocaleUpperCase('de-DE');
  return fromId;
}

/**
 * Expands a CEFR level range string like "A2–B2", "B1-C2", or "C1" into ordered tags.
 */
export function parseCefrRangeTags(levelsRaw?: string): GrammarAZCefrLevel[] {
  const text = String(levelsRaw ?? '').toUpperCase();
  const matches = text.match(/A1|A2|B1|B2|C1|C2/g);
  if (!matches || matches.length === 0) return ['B1', 'B2'];

  const firstIdx = GRAMMAR_AZ_CEFR_ORDER.indexOf(matches[0] as GrammarAZCefrLevel);
  const lastIdx = GRAMMAR_AZ_CEFR_ORDER.indexOf(
    matches[matches.length - 1] as GrammarAZCefrLevel
  );
  if (firstIdx < 0 || lastIdx < 0) return ['B1', 'B2'];

  const start = Math.min(firstIdx, lastIdx);
  const end = Math.max(firstIdx, lastIdx);
  return GRAMMAR_AZ_CEFR_ORDER.slice(start, end + 1);
}

function normalizeContextTag(raw?: string, idx = 0): GrammarAZContextTag {
  const clean = String(raw ?? '').trim().toLowerCase();
  if (clean.includes('alltag')) return 'Alltag';
  if (clean.includes('beruf') || clean.includes('ausbildung')) return 'Beruf/Ausbildung';
  if (clean.includes('prüf') || clean.includes('pruef') || clean.includes('telc')) {
    return 'Prüfung';
  }
  return CONTEXT_ROTATION[idx % CONTEXT_ROTATION.length];
}

function cloneEntry(entry: GrammarAZEntry): GrammarAZEntry {
  return {
    ...entry,
    cefrTags: [...entry.cefrTags],
    examples: entry.examples.map((ex) => ({ ...ex })),
    contrast: { ...entry.contrast },
    miniTest: entry.miniTest.map((m) => ({ ...m })),
    extensions: entry.extensions.map((ext) => ({
      ...ext,
      examples: ext.examples ? ext.examples.map((ex) => ({ ...ex })) : undefined,
    })),
  };
}

function buildNewEntryFromRaw(
  raw: RawGrammarAZJsonEntry,
  sourceLabel: string
): GrammarAZEntry | null {
  const key = normalizeGrammarAZKey(raw.key, raw.id);
  const title = String(raw.title ?? '').trim();
  if (!key || !title) return null;

  const levels = String(raw.levels ?? 'B1–B2').trim() || 'B1–B2';
  const cefrTags = parseCefrRangeTags(levels);
  const ruleDe =
    String(raw.rule_de ?? '').trim() || `Grammatikregel zum Thema „${title}“ (${levels}).`;
  const explanationAr =
    String(raw.explanation_ar_darija ?? '').trim() ||
    `شرح موجز بالعربية والدارجة لموضوع «${title}» (${levels}).`;

  const rawExamples: GrammarAZExample[] = (raw.examples ?? [])
    .map((ex, idx) => ({
      de: String(ex?.de ?? '').trim(),
      ar: String(ex?.ar ?? '').trim() || '—',
      context: normalizeContextTag(ex?.context, idx),
    }))
    .filter((ex) => ex.de.length > 0);

  while (rawExamples.length < 3) {
    const ctx = CONTEXT_ROTATION[rawExamples.length % CONTEXT_ROTATION.length];
    rawExamples.push({
      de: `Beispiel (${ctx}) zu „${title}“ (${levels}).`,
      ar: `مثال تطبيقي (${ctx}) حول «${title}».`,
      context: ctx,
    });
  }

  const pitfall =
    String(raw.pitfall ?? '').trim() ||
    `Typische Verwechslung bei „${title}“ im Prüfungs- und Berufsalltag beachten.`;

  const id =
    String(raw.id ?? '')
      .trim()
      .toLowerCase() || `az-${key.toLowerCase().replace(/[^a-z0-9äöüß]+/gi, '-')}`;

  const miniTest =
    Array.isArray(raw.miniTest) && raw.miniTest.length > 0
      ? raw.miniTest
          .filter((item) => item && typeof item.prompt === 'string' && item.prompt.trim())
          .map((item, idx) => ({
            id: String(item.id ?? `${id}-mt-${idx + 1}`),
            prompt: String(item.prompt ?? '').trim(),
            answer: String(item.answer ?? '').trim() || 'Siehe Regelbox',
            explanationDe:
              String(item.explanationDe ?? '').trim() || `Regelbezug: ${title}.`,
          }))
      : [
          {
            id: `${id}-mt-1`,
            prompt: `Wenden Sie die Regel „${title}“ in einem korrekten Beispielsatz an.`,
            answer: rawExamples[0].de,
            explanationDe: ruleDe,
          },
        ];

  return {
    id,
    key,
    title,
    levels,
    cefrTags,
    examFocus:
      String(raw.examFocus ?? '').trim() ||
      `telc ${levels} · Goethe · ÖSD (${sourceLabel})`,
    rule_de: ruleDe,
    explanation_ar_darija: explanationAr,
    examples: rawExamples,
    pitfall,
    contrast: {
      wrong:
        String(raw.contrast?.wrong ?? '').trim() ||
        `Unkorrekte Verwendung bei „${title}“`,
      right: String(raw.contrast?.right ?? '').trim() || rawExamples[0].de,
      noteDe: String(raw.contrast?.noteDe ?? '').trim() || pitfall,
    },
    merksatz: String(raw.merksatz ?? '').trim() || ruleDe,
    miniTest,
    source: 'custom-merge',
    extensions: [],
  };
}

function extractAdditiveDelta(
  existing: GrammarAZEntry,
  incoming: RawGrammarAZJsonEntry,
  sourceLabel: string
): GrammarAZExtensionBlock | null {
  const existingRuleBlob = [
    existing.rule_de,
    ...existing.extensions.map((e) => e.rule_de ?? ''),
  ]
    .map(normalizeComparableText)
    .join(' ');

  const existingArBlob = [
    existing.explanation_ar_darija,
    ...existing.extensions.map((e) => e.explanation_ar_darija ?? ''),
  ]
    .map(normalizeComparableText)
    .join(' ');

  const existingPitfallBlob = [
    existing.pitfall,
    ...existing.extensions.map((e) => e.pitfall ?? ''),
  ]
    .map(normalizeComparableText)
    .join(' ');

  const existingExampleTexts = new Set(
    [
      ...existing.examples.map((ex) => ex.de),
      ...existing.extensions.flatMap((ext) => (ext.examples ?? []).map((ex) => ex.de)),
    ].map(normalizeComparableText)
  );

  const inRule = String(incoming.rule_de ?? '').trim();
  const inAr = String(incoming.explanation_ar_darija ?? '').trim();
  const inPitfall = String(incoming.pitfall ?? '').trim();
  const inTitle = String(incoming.title ?? '').trim();

  const hasNewRule =
    inRule.length > 0 && !existingRuleBlob.includes(normalizeComparableText(inRule));
  const hasNewAr =
    inAr.length > 0 && !existingArBlob.includes(normalizeComparableText(inAr));
  const hasNewPitfall =
    inPitfall.length > 0 &&
    !existingPitfallBlob.includes(normalizeComparableText(inPitfall));

  const newExamples = (incoming.examples ?? [])
    .map((ex, idx) => ({
      de: String(ex?.de ?? '').trim(),
      ar: String(ex?.ar ?? '').trim() || undefined,
      context: ex?.context ? normalizeContextTag(ex.context, idx) : undefined,
    }))
    .filter((ex) => {
      if (!ex.de) return false;
      const norm = normalizeComparableText(ex.de);
      if (!norm) return false;
      for (const existingNorm of existingExampleTexts) {
        if (existingNorm === norm || existingNorm.includes(norm)) return false;
      }
      return true;
    });

  if (!hasNewRule && !hasNewAr && !hasNewPitfall && newExamples.length === 0) {
    return null;
  }

  return {
    sourceLabel,
    addedAt: new Date().toISOString(),
    ...(inTitle && normalizeComparableText(inTitle) !== normalizeComparableText(existing.title)
      ? { title: inTitle }
      : {}),
    ...(incoming.levels ? { levels: String(incoming.levels).trim() } : {}),
    ...(hasNewRule ? { rule_de: inRule } : {}),
    ...(hasNewAr ? { explanation_ar_darija: inAr } : {}),
    ...(newExamples.length > 0 ? { examples: newExamples } : {}),
    ...(hasNewPitfall ? { pitfall: inPitfall } : {}),
  };
}

/**
 * STRICTLY ADDITIVE JSON-MERGE by `key` / `id` (Bestandsschutz).
 * - Existing entries are NEVER deleted, shortened, or overwritten.
 * - Missing keys are appended cleanly in A–Z order.
 * - Existing keys receive only genuinely new details in a separate `extensions` block.
 */
export function mergeGrammarAZExtensionAdditive(
  existingEntries: readonly GrammarAZEntry[],
  rawInput: string | RawGrammarAZJsonBundle,
  sourceLabel = 'JSON-Erweiterung'
): GrammarAZMergeResult {
  let parsed: unknown;
  if (typeof rawInput === 'string') {
    try {
      parsed = JSON.parse(rawInput);
    } catch {
      throw new Error('Ungültige JSON-Datei: Syntax konnte nicht gelesen werden.');
    }
  } else {
    parsed = rawInput;
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Ungültiges Format: JSON-Objekt mit „entries“ erwartet.');
  }

  const bundle = parsed as RawGrammarAZJsonBundle;
  const rawList: RawGrammarAZJsonEntry[] = Array.isArray(bundle.entries)
    ? bundle.entries
    : Array.isArray(parsed)
      ? (parsed as RawGrammarAZJsonEntry[])
      : [];

  if (rawList.length === 0) {
    throw new Error('Keine gültigen Grammatik-Einträge im Feld „entries“ gefunden.');
  }

  const nextList = existingEntries.map(cloneEntry);
  const byKey = new Map<string, number>();
  const byId = new Map<string, number>();

  nextList.forEach((entry, idx) => {
    byKey.set(entry.key.toLocaleUpperCase('de-DE'), idx);
    byId.set(entry.id.toLowerCase(), idx);
  });

  const addedKeys: string[] = [];
  const extendedKeys: string[] = [];
  const preservedKeys: string[] = [];
  let skippedDuplicates = 0;

  for (const rawItem of rawList) {
    if (!rawItem || typeof rawItem !== 'object') continue;
    const normKey = normalizeGrammarAZKey(rawItem.key, rawItem.id);
    const normId = String(rawItem.id ?? '').trim().toLowerCase();
    if (!normKey) continue;

    const existingIdx =
      byKey.get(normKey) ?? (normId ? byId.get(normId) : undefined);

    if (existingIdx !== undefined) {
      const target = nextList[existingIdx];
      const delta = extractAdditiveDelta(target, rawItem, sourceLabel);
      if (delta) {
        target.extensions.push(delta);
        extendedKeys.push(target.key);
      } else {
        skippedDuplicates += 1;
        preservedKeys.push(target.key);
      }
    } else {
      const created = buildNewEntryFromRaw(rawItem, sourceLabel);
      if (created) {
        nextList.push(created);
        const newIdx = nextList.length - 1;
        byKey.set(created.key.toLocaleUpperCase('de-DE'), newIdx);
        byId.set(created.id.toLowerCase(), newIdx);
        addedKeys.push(created.key);
      }
    }
  }

  nextList.sort((a, b) => a.key.localeCompare(b.key, 'de-DE'));

  return {
    entries: nextList,
    addedKeys,
    extendedKeys,
    preservedKeys,
    skippedDuplicates,
  };
}

export function filterGrammarAZEntries(
  entries: readonly GrammarAZEntry[],
  letterFilter: string,
  levelFilter: 'ALLE' | GrammarAZCefrLevel,
  searchQuery: string
): GrammarAZEntry[] {
  const q = searchQuery.trim().toLowerCase();
  const cleanLetter = letterFilter.trim().toLocaleUpperCase('de-DE');

  return entries.filter((entry) => {
    if (cleanLetter && cleanLetter !== 'ALLE' && entry.key.toLocaleUpperCase('de-DE') !== cleanLetter) {
      return false;
    }
    if (levelFilter !== 'ALLE' && !entry.cefrTags.includes(levelFilter)) {
      return false;
    }
    if (!q) return true;

    const haystack = [
      entry.key,
      entry.title,
      entry.levels,
      entry.examFocus,
      entry.rule_de,
      entry.explanation_ar_darija,
      entry.pitfall,
      entry.merksatz,
      entry.contrast.wrong,
      entry.contrast.right,
      ...entry.examples.flatMap((ex) => [ex.de, ex.ar, ex.context]),
      ...entry.extensions.flatMap((ext) => [
        ext.rule_de ?? '',
        ext.explanation_ar_darija ?? '',
        ext.pitfall ?? '',
      ]),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function loadLocalGrammarAZEntries(): GrammarAZEntry[] {
  if (typeof window === 'undefined') {
    return GRAMMAR_AZ_COMPENDIUM_ENTRIES.map(cloneEntry);
  }
  try {
    const raw = window.localStorage.getItem(GRAMMAR_AZ_STORAGE_KEY);
    if (!raw) return GRAMMAR_AZ_COMPENDIUM_ENTRIES.map(cloneEntry);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return GRAMMAR_AZ_COMPENDIUM_ENTRIES.map(cloneEntry);
    }
    // Always preserve all base A-Z entries additively
    const storedMap = new Map<string, GrammarAZEntry>();
    for (const item of parsed as GrammarAZEntry[]) {
      if (item && typeof item.key === 'string' && typeof item.title === 'string') {
        storedMap.set(item.key.toLocaleUpperCase('de-DE'), item);
      }
    }
    const merged: GrammarAZEntry[] = GRAMMAR_AZ_COMPENDIUM_ENTRIES.map((base) => {
      const saved = storedMap.get(base.key.toLocaleUpperCase('de-DE'));
      if (!saved) return cloneEntry(base);
      return {
        ...cloneEntry(base),
        extensions: Array.isArray(saved.extensions) ? saved.extensions : [],
      };
    });
    for (const [k, saved] of storedMap.entries()) {
      if (!merged.some((m) => m.key.toLocaleUpperCase('de-DE') === k)) {
        merged.push(cloneEntry(saved));
      }
    }
    merged.sort((a, b) => a.key.localeCompare(b.key, 'de-DE'));
    return merged;
  } catch {
    return GRAMMAR_AZ_COMPENDIUM_ENTRIES.map(cloneEntry);
  }
}

export function saveLocalGrammarAZEntries(entries: readonly GrammarAZEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(GRAMMAR_AZ_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors
  }
}

export function serializeGrammarAZJson(entries: readonly GrammarAZEntry[]): string {
  return JSON.stringify(
    {
      brand: 'GoGermany',
      domain: 'www.gogermany.club',
      author: 'Prof. Khalid',
      initials: 'PK',
      module: '1. Deutsche Grammatik (A–Z) – Komplettausgabe (Bestandsschutz)',
      exportedAt: new Date().toISOString(),
      entries,
    },
    null,
    2
  );
}

/**
 * Generates standalone DIN-A4 print HTML for the A–Z Grammar Compendium.
 * - `student`: Full rules, DE/AR+Darija bridges, contextual examples, pitfalls/contrasts,
 *   Merksatz, and blank Mini-Test prompts — strictly ZERO solutions!
 * - `solutions`: Separate answer sheet (Dozentenausgabe) with all Mini-Test answers & explanations.
 * Includes GoGermany PK emblem, Schwarz-Rot-Gold accent, diagonal watermark, and www.gogermany.club.
 */
export function buildGrammarAZPrintHtml(
  entries: readonly GrammarAZEntry[],
  mode: GrammarAZPrintMode,
  options?: { logoUrl?: string; titleSuffix?: string }
): string {
  const isSolutions = mode === 'solutions';
  const logoUrl = options?.logoUrl ?? '/pwa-192x192.png';
  const docTitle = isSolutions
    ? 'GoGermany · Deutsche Grammatik (A–Z) – Separates Lösungsblatt'
    : 'GoGermany · Deutsche Grammatik (A–Z) – Schüler- & Studienblatt';

  const bodyBlocks = isSolutions
    ? entries
        .map(
          (entry) => `
          <section class="sol-card">
            <div class="sol-head">
              <span class="letter-pill">${escapeHtml(entry.key)}</span>
              <div>
                <h2>${escapeHtml(entry.title)}</h2>
                <div class="meta-line">${escapeHtml(entry.levels)} · ${escapeHtml(entry.examFocus)}</div>
              </div>
            </div>
            <ol class="sol-list">
              ${entry.miniTest
                .map(
                  (mt, idx) => `
                  <li>
                    <div class="sol-prompt"><strong>Aufgabe ${idx + 1}:</strong> ${escapeHtml(mt.prompt)}</div>
                    <div class="sol-answer">🔑 Lösung: <strong>${escapeHtml(mt.answer)}</strong></div>
                    <div class="sol-note">${escapeHtml(mt.explanationDe)}</div>
                  </li>`
                )
                .join('')}
            </ol>
          </section>`
        )
        .join('')
    : entries
        .map(
          (entry) => `
          <section class="az-card">
            <div class="az-head">
              <span class="letter-pill">${escapeHtml(entry.key)}</span>
              <div class="az-head-text">
                <h2>${escapeHtml(entry.title)}</h2>
                <div class="meta-line">${escapeHtml(entry.levels)} · ${escapeHtml(entry.examFocus)}</div>
              </div>
            </div>

            <div class="rule-box">
              <div class="label">Regel (Deutsch)</div>
              <p>${escapeHtml(entry.rule_de)}</p>
            </div>

            <div class="ar-box" dir="rtl" lang="ar">
              <div class="label-ar">الجسر اللغوي (عربي / دارجة)</div>
              <p>${escapeHtml(entry.explanation_ar_darija)}</p>
            </div>

            <div class="examples-box">
              <div class="label">Beispielsätze mit Kontext</div>
              <table>
                <thead>
                  <tr><th>Kontext</th><th>Deutsch</th><th style="text-align:right;">Arabisch</th></tr>
                </thead>
                <tbody>
                  ${entry.examples
                    .map(
                      (ex) => `
                      <tr>
                        <td class="ctx-cell">${escapeHtml(ex.context)}</td>
                        <td>${escapeHtml(ex.de)}</td>
                        <td class="ar-cell" dir="rtl" lang="ar">${escapeHtml(ex.ar)}</td>
                      </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>

            <div class="contrast-grid">
              <div class="pitfall-box">
                <div class="label">Typische Stolperfalle</div>
                <p>${escapeHtml(entry.pitfall)}</p>
                <div class="wrong-line">✗ ${escapeHtml(entry.contrast.wrong)}</div>
                <div class="right-line">✓ ${escapeHtml(entry.contrast.right)}</div>
              </div>
              <div class="merksatz-box">
                <div class="label">Merksatz</div>
                <p>${escapeHtml(entry.merksatz)}</p>
              </div>
            </div>

            <div class="minitest-box">
              <div class="label">Mini-Test (Schüleraufgaben · Lösungen auf separatem Lösungsblatt)</div>
              <ol>
                ${entry.miniTest
                  .map(
                    (mt) => `
                    <li>
                      <div>${escapeHtml(mt.prompt)}</div>
                      <div class="write-line">Antwort: ____________________________________________________________</div>
                    </li>`
                  )
                  .join('')}
              </ol>
            </div>
          </section>`
        )
        .join('');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(docTitle)}</title>
  <style>
    @page { size: A4; margin: 13mm 14mm 15mm 14mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
      color: #0f172a;
      font-size: 9.8pt;
      line-height: 1.44;
      background: #ffffff;
    }
    .wm {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-30deg);
      font-size: 36pt;
      font-weight: 900;
      letter-spacing: 0.08em;
      color: rgba(15, 23, 42, 0.05);
      pointer-events: none;
      white-space: nowrap;
      z-index: 0;
    }
    .wrap { position: relative; z-index: 1; }
    .tricolor {
      height: 4px;
      display: flex;
      margin-bottom: 10px;
      border-radius: 2px;
      overflow: hidden;
    }
    .tricolor span:nth-child(1) { flex: 1; background: #0f172a; }
    .tricolor span:nth-child(2) { flex: 1; background: #dc2626; }
    .tricolor span:nth-child(3) { flex: 1; background: #f59e0b; }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 10px 14px;
      background: #0f172a;
      color: #ffffff;
      border-radius: 8px;
      margin-bottom: 12px;
    }
    .brand { display: flex; align-items: center; gap: 10px; }
    .pk-emblem {
      position: relative;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 2px solid #f59e0b;
      overflow: hidden;
      background: #1e293b;
      flex-shrink: 0;
    }
    .pk-emblem img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .pk-tag {
      display: inline-block;
      padding: 2px 7px;
      border-radius: 999px;
      background: #f59e0b;
      color: #0f172a;
      font-weight: 900;
      font-size: 8.5pt;
      margin-left: 6px;
    }
    .h-title { font-size: 12.5pt; font-weight: 800; }
    .h-sub { font-size: 8.5pt; color: #fde68a; margin-top: 2px; }
    .h-badge {
      padding: 4px 10px;
      border-radius: 6px;
      font-weight: 800;
      font-size: 8.5pt;
      background: ${isSolutions ? '#dc2626' : '#f59e0b'};
      color: ${isSolutions ? '#ffffff' : '#0f172a'};
      white-space: nowrap;
    }
    .az-card, .sol-card {
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 11px 13px;
      margin-bottom: 12px;
      page-break-inside: avoid;
      background: rgba(255, 255, 255, 0.96);
    }
    .az-head, .sol-head {
      display: flex;
      align-items: center;
      gap: 10px;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 7px;
      margin-bottom: 8px;
    }
    .letter-pill {
      width: 30px;
      height: 30px;
      border-radius: 7px;
      background: #0f172a;
      color: #fbbf24;
      font-weight: 900;
      font-size: 13pt;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    h2 { margin: 0; font-size: 11pt; color: #0f172a; }
    .meta-line { font-size: 8.2pt; color: #475569; font-weight: 600; margin-top: 1px; }
    .label {
      font-size: 7.8pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #991b1b;
      margin-bottom: 3px;
    }
    .label-ar { font-size: 8.2pt; font-weight: 800; color: #065f46; margin-bottom: 2px; }
    .rule-box p, .ar-box p, .pitfall-box p, .merksatz-box p { margin: 0; }
    .rule-box { margin-bottom: 7px; }
    .ar-box {
      background: #ecfdf5;
      border-right: 3px solid #059669;
      padding: 6px 9px;
      border-radius: 5px;
      margin-bottom: 8px;
      font-family: Tahoma, Arial, sans-serif;
    }
    .examples-box table { width: 100%; border-collapse: collapse; font-size: 9pt; margin-bottom: 8px; }
    .examples-box th {
      text-align: left;
      font-size: 7.8pt;
      color: #475569;
      border-bottom: 1px solid #cbd5e1;
      padding: 3px 5px;
    }
    .examples-box td { padding: 4px 5px; border-bottom: 1px solid #f1f5f9; vertical-align: top; }
    .ctx-cell { font-weight: 700; color: #334155; white-space: nowrap; width: 105px; }
    .ar-cell { text-align: right; color: #065f46; font-family: Tahoma, Arial, sans-serif; }
    .contrast-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 8px; margin-bottom: 8px; }
    .pitfall-box {
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: 6px;
      padding: 7px 9px;
      font-size: 8.8pt;
    }
    .wrong-line { color: #b91c1c; font-weight: 700; margin-top: 4px; }
    .right-line { color: #047857; font-weight: 700; margin-top: 2px; }
    .merksatz-box {
      background: #fffbeb;
      border: 1px solid #fde68a;
      border-radius: 6px;
      padding: 7px 9px;
      font-size: 8.8pt;
    }
    .minitest-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 7px 9px;
      font-size: 9pt;
    }
    .minitest-box ol, .sol-list { margin: 4px 0 0 16px; padding: 0; }
    .minitest-box li, .sol-list li { margin-bottom: 6px; }
    .write-line { margin-top: 3px; color: #64748b; font-size: 8.5pt; }
    .sol-answer {
      margin-top: 2px;
      padding: 3px 7px;
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      border-radius: 4px;
      color: #065f46;
      display: inline-block;
    }
    .sol-note { font-size: 8.4pt; color: #475569; margin-top: 2px; }
    .footer {
      margin-top: 10px;
      padding-top: 6px;
      border-top: 1px solid #cbd5e1;
      display: flex;
      justify-content: space-between;
      font-size: 8pt;
      color: #475569;
    }
  </style>
</head>
<body>
  <div class="wm">GoGermany · PK · www.gogermany.club</div>
  <div class="wrap">
    <div class="tricolor"><span></span><span></span><span></span></div>
    <header class="header">
      <div class="brand">
        <div class="pk-emblem"><img src="${escapeHtml(logoUrl)}" alt="GoGermany PK Emblem" /></div>
        <div>
          <div class="h-title">GoGermany · Deutsche Grammatik (A–Z) <span class="pk-tag">PK</span></div>
          <div class="h-sub">Prof. Khalid · ${escapeHtml(options?.titleSuffix ?? `${entries.length} Einträge (A1–C2)`)} · www.gogermany.club</div>
        </div>
      </div>
      <div class="h-badge">${isSolutions ? 'Separates Lösungsblatt' : 'Schüleransicht (ohne Lösungen)'}</div>
    </header>
    ${bodyBlocks}
    <footer class="footer">
      <span>GoGermany · PK · Prof. Khalid · Deutsche Grammatik (A–Z)</span>
      <span>www.gogermany.club</span>
    </footer>
  </div>
</body>
</html>`;
}
