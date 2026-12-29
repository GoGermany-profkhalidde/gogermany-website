import type {
  TelcB2MuendlichPrintMode,
  TelcB2MuendlichT23Topic,
} from '../types/telcB2MuendlichT23';

export const TELC_B2_MUENDLICH_T2_INSTRUCTION_DE =
  'Lesen Sie folgenden Text aus einer Zeitschrift. Diskutieren Sie mit Ihrem Partner/Ihrer Partnerin über den Inhalt des Textes, bringen Sie Ihre Erfahrungen ein und äußern Sie Ihre Meinung. Begründen Sie Ihre Argumente. Sprechen Sie über mögliche Lösungen.';

export const TELC_B2_MUENDLICH_T2_INSTRUCTION_AR =
  'اقرأ النص التالي من مجلة. ناقش محتوى النص مع شريكك/شريكتك، أضف تجاربك الشخصية وعبّر عن رأيك مع تعليل حججك وطرح حلول ممكنة.';

export function isTelcB2MuendlichT23Unlocked(
  topic: Pick<TelcB2MuendlichT23Topic, 'number' | 'isFreeForGuests'>,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (topic.isFreeForGuests || topic.number === 1) return true;
  return Boolean(hasFullAccess || isAdmin);
}

export function filterTelcB2MuendlichT23Topics(
  topics: TelcB2MuendlichT23Topic[],
  query: string,
  categoryDe = 'Alle'
): TelcB2MuendlichT23Topic[] {
  const q = query.trim().toLowerCase();
  return topics.filter((topic) => {
    if (categoryDe && categoryDe !== 'Alle' && topic.categoryDe !== categoryDe) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      topic.numberLabel,
      String(topic.number),
      topic.title,
      topic.titleAr,
      topic.categoryDe,
      topic.teil3.titleDe,
      topic.teil3.promptDe,
      ...topic.teil2.articleParagraphs,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function getTelcB2MuendlichCategories(
  topics: TelcB2MuendlichT23Topic[]
): string[] {
  const seen = new Set<string>();
  for (const topic of topics) {
    if (topic.categoryDe) seen.add(topic.categoryDe);
  }
  return ['Alle', ...Array.from(seen)];
}

export function getTelcB2MuendlichT23ArticleSpeechText(
  topic: TelcB2MuendlichT23Topic
): string {
  return [topic.title, ...topic.teil2.articleParagraphs].join('. ').replace(/\.\./g, '.');
}

export function getTelcB2MuendlichT23Teil3SpeechText(
  topic: TelcB2MuendlichT23Topic
): string {
  return `Teil 3, Problemlösung. ${topic.teil3.promptDe}`;
}

export function pickRandomTelcB2MuendlichT23Topic(
  topics: TelcB2MuendlichT23Topic[],
  hasFullAccess: boolean,
  isAdmin = false,
  excludeId?: string | null,
  randomFn: () => number = Math.random
): TelcB2MuendlichT23Topic | null {
  if (topics.length === 0) return null;
  const unlocked = topics.filter((t) =>
    isTelcB2MuendlichT23Unlocked(t, hasFullAccess, isAdmin)
  );
  const pool = unlocked.length > 0 ? unlocked : topics.slice(0, 1);
  const filtered =
    excludeId && pool.length > 1
      ? pool.filter((t) => t.id !== excludeId)
      : pool;
  const idx = Math.floor(randomFn() * filtered.length);
  return filtered[Math.max(0, Math.min(idx, filtered.length - 1))] ?? pool[0] ?? null;
}

export type Spezial2MasterRandomCategory = 'lesen-sb' | 'hoeren' | 'muendlich';

export function pickRandomSpezial2MasterCategory(
  lesenCount: number,
  hoerenCount: number,
  muendlichCount: number,
  randomFn: () => number = Math.random
): Spezial2MasterRandomCategory | null {
  const total = lesenCount + hoerenCount + muendlichCount;
  if (total <= 0) return null;
  const clamped = Math.max(0, Math.min(randomFn(), 0.9999999));
  const roll = Math.floor(clamped * total);
  if (roll < lesenCount) return 'lesen-sb';
  if (roll < lesenCount + hoerenCount) return 'hoeren';
  return 'muendlich';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildTelcB2MuendlichT23PrintHtml(
  topics: TelcB2MuendlichT23Topic[],
  options: {
    mode: TelcB2MuendlichPrintMode;
    includeArabic?: boolean;
  }
): string {
  const { mode, includeArabic = true } = options;
  const modeLabel =
    mode === 'teacher'
      ? 'Dozenten- & Unterrichtsfassung (inkl. Redemittel & Argumentationshilfe)'
      : 'Schüler-Arbeitsblatt (Teil 2 Diskussion & Teil 3 Problemlösung)';

  const pagesHtml = topics
    .map((topic, index) => {
      const paragraphsHtml = topic.teil2.articleParagraphs
        .map((p) => `<p class="article-p">${escapeHtml(p)}</p>`)
        .join('\n');

      const helpHtml =
        mode === 'teacher'
          ? `
        <section class="help-section">
          <div class="help-header">
            <span>Redemittel- &amp; Argumentationshilfe (Dozenten-Handreichung)</span>
            ${includeArabic ? '<span dir="rtl">عبارات وحجج مساعدة (ألماني / عربي)</span>' : ''}
          </div>
          <div class="help-grid">
            <div class="help-card pro">
              <h4>Pro-Argumente</h4>
              <ul>
                ${topic.help.proArguments
                  .map(
                    (pt) =>
                      `<li><div class="de">${escapeHtml(pt.de)}</div>${
                        includeArabic ? `<div class="ar" dir="rtl">${escapeHtml(pt.ar)}</div>` : ''
                      }</li>`
                  )
                  .join('')}
              </ul>
            </div>
            <div class="help-card contra">
              <h4>Contra-Argumente</h4>
              <ul>
                ${topic.help.contraArguments
                  .map(
                    (pt) =>
                      `<li><div class="de">${escapeHtml(pt.de)}</div>${
                        includeArabic ? `<div class="ar" dir="rtl">${escapeHtml(pt.ar)}</div>` : ''
                      }</li>`
                  )
                  .join('')}
              </ul>
            </div>
            <div class="help-card opinion">
              <h4>Meinungsäußerung &amp; Begründung</h4>
              <ul>
                ${topic.help.opinionPhrases
                  .map(
                    (pt) =>
                      `<li><div class="de">${escapeHtml(pt.de)}</div>${
                        includeArabic ? `<div class="ar" dir="rtl">${escapeHtml(pt.ar)}</div>` : ''
                      }</li>`
                  )
                  .join('')}
              </ul>
            </div>
            <div class="help-card solution">
              <h4>Lösungsvorschläge (Teil 3)</h4>
              <ul>
                ${topic.help.solutionIdeas
                  .map(
                    (pt) =>
                      `<li><div class="de">${escapeHtml(pt.de)}</div>${
                        includeArabic ? `<div class="ar" dir="rtl">${escapeHtml(pt.ar)}</div>` : ''
                      }</li>`
                  )
                  .join('')}
              </ul>
            </div>
          </div>
        </section>`
          : `
        <section class="notes-box">
          <h4>Eigene Notizen für die Vorbereitung (20 Min. · Stichpunkte zu Teil 2 &amp; Teil 3)</h4>
          <div class="note-line"></div>
          <div class="note-line"></div>
          <div class="note-line"></div>
          <div class="note-line"></div>
        </section>`;

      return `
      <article class="sheet${index > 0 ? ' page-break' : ''}">
        <header class="sheet-header">
          <div>
            <div class="brand">GoGermany · gogermany.club · Dozenten-Studio</div>
            <div class="subline">telc Deutsch B2 · Mündliche Prüfung · ${escapeHtml(modeLabel)}</div>
          </div>
          <div class="topic-badge">Thema ${escapeHtml(topic.numberLabel)} · ${escapeHtml(topic.categoryDe)}</div>
        </header>

        <section class="teil2-box">
          <div class="part-tag">Teil 2 · Diskussion (ca. 3 Minuten)</div>
          <p class="instruction">${escapeHtml(topic.teil2.instructionDe)}</p>
          <h1 class="topic-title">${escapeHtml(topic.numberLabel)}. ${escapeHtml(topic.title)}</h1>
          ${
            includeArabic
              ? `<p class="topic-title-ar" dir="rtl">${escapeHtml(topic.titleAr)}</p>`
              : ''
          }
          <div class="article-body">
            ${paragraphsHtml}
          </div>
        </section>

        <section class="teil3-box">
          <div class="part-tag teil3-tag">Teil 3 · Problemlösung (ca. 3 Minuten)</div>
          <h2 class="teil3-title">${escapeHtml(topic.teil3.titleDe)}</h2>
          <p class="teil3-prompt">${escapeHtml(topic.teil3.promptDe)}</p>
        </section>

        ${helpHtml}

        <footer class="sheet-footer">
          <span>GoGermany Sprachakademie (gogermany.club) · Prof. Khalid</span>
          <span>telc B2 Mündlich · Set ${escapeHtml(topic.numberLabel)} von ${topics.length}</span>
        </footer>
      </article>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>GoGermany – telc B2 Mündlich Teil 2 &amp; Teil 3 (${topics.length} Sets)</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #0F172A;
      background: #FFFFFF;
      font-size: 11px;
      line-height: 1.5;
    }
    .sheet {
      max-width: 190mm;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .page-break { page-break-before: always; break-before: page; }
    .sheet-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid #162647;
      padding-bottom: 7px;
      gap: 10px;
    }
    .brand { font-weight: 800; font-size: 12px; color: #162647; }
    .subline { font-size: 9.5px; color: #475569; }
    .topic-badge {
      background: #162647;
      color: #FBBF24;
      font-weight: 800;
      font-size: 10px;
      padding: 4px 9px;
      border-radius: 6px;
      white-space: nowrap;
    }
    .teil2-box {
      border: 1px solid #CBD5E1;
      border-left: 4px solid #162647;
      border-radius: 8px;
      padding: 10px 12px;
      background: #F8FAFC;
    }
    .part-tag {
      display: inline-block;
      font-size: 9px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #FFFFFF;
      background: #162647;
      padding: 2px 7px;
      border-radius: 4px;
      margin-bottom: 5px;
    }
    .teil3-tag { background: #C81E1E; }
    .instruction {
      margin: 0 0 6px;
      font-size: 9.5px;
      color: #475569;
      font-style: italic;
    }
    .topic-title {
      margin: 0 0 2px;
      font-size: 14px;
      font-weight: 800;
      color: #162647;
    }
    .topic-title-ar {
      margin: 0 0 8px;
      font-size: 10.5px;
      color: #475569;
    }
    .article-body { margin-top: 6px; }
    .article-p { margin: 0 0 6px; text-align: justify; }
    .article-p:last-child { margin-bottom: 0; }
    .teil3-box {
      border: 1.5px solid #C81E1E;
      border-radius: 8px;
      padding: 10px 12px;
      background: #FFFDFD;
    }
    .teil3-title {
      margin: 2px 0 4px;
      font-size: 12px;
      font-weight: 800;
      color: #162647;
    }
    .teil3-prompt { margin: 0; font-size: 10.5px; }
    .help-section { margin-top: 2px; }
    .help-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 800;
      font-size: 10.5px;
      color: #162647;
      margin-bottom: 6px;
    }
    .help-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .help-card {
      border: 1px solid #CBD5E1;
      border-radius: 6px;
      padding: 7px 9px;
      background: #FFFFFF;
    }
    .help-card.pro { border-top: 3px solid #059669; }
    .help-card.contra { border-top: 3px solid #DC2626; }
    .help-card.opinion { border-top: 3px solid #162647; }
    .help-card.solution { border-top: 3px solid #D97706; }
    .help-card h4 { margin: 0 0 4px; font-size: 10px; font-weight: 800; color: #162647; }
    .help-card ul { margin: 0; padding-left: 14px; }
    .help-card li { margin-bottom: 4px; }
    .help-card li:last-child { margin-bottom: 0; }
    .de { font-weight: 600; color: #0F172A; font-size: 9.8px; }
    .ar { color: #475569; font-size: 9.5px; margin-top: 1px; }
    .notes-box {
      border: 1px dashed #94A3B8;
      border-radius: 8px;
      padding: 10px 12px;
    }
    .notes-box h4 { margin: 0 0 8px; font-size: 10px; color: #334155; }
    .note-line { border-bottom: 1px solid #CBD5E1; height: 22px; }
    .sheet-footer {
      margin-top: 6px;
      padding-top: 6px;
      border-top: 1px solid #E2E8F0;
      display: flex;
      justify-content: space-between;
      font-size: 9px;
      color: #64748B;
    }
  </style>
</head>
<body>
  ${pagesHtml}
</body>
</html>`;
}

export function printTelcB2MuendlichT23A4(
  topics: TelcB2MuendlichT23Topic[],
  options: {
    mode: TelcB2MuendlichPrintMode;
    includeArabic?: boolean;
  }
): void {
  if (typeof document === 'undefined' || topics.length === 0) return;
  const html = buildTelcB2MuendlichT23PrintHtml(topics, options);

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  iframe.title = 'GoGermany telc B2 Mündlich Teil 2 & Teil 3 A4';

  const cleanup = () => {
    window.setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 1200);
  };

  iframe.onload = () => {
    try {
      const win = iframe.contentWindow;
      if (win) {
        win.focus();
        win.print();
      }
    } finally {
      cleanup();
    }
  };

  iframe.srcdoc = html;
  document.body.appendChild(iframe);
}

export function downloadTelcB2MuendlichHtmlFile(
  topics: TelcB2MuendlichT23Topic[],
  options: {
    mode: TelcB2MuendlichPrintMode;
    includeArabic?: boolean;
  }
): void {
  if (typeof document === 'undefined' || topics.length === 0) return;
  const html = buildTelcB2MuendlichT23PrintHtml(topics, options);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const suffix =
    topics.length === 1
      ? `thema-${topics[0].numberLabel}`
      : `${topics.length}-sets`;
  a.href = url;
  a.download = `gogermany-telc-b2-muendlich-t2-t3-${options.mode}-${suffix}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
