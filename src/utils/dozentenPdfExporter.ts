import { LOGO_SRC } from '../components/BrandLogo';
import type { DailyVocabPrintMode, DailyVocabSet } from '../types/dailyVocab';
import type { GrammarPrintMode, GrammarTopic } from '../types/dozentenGrammarStudio';
import {
  buildDailyVocabPdfFilename,
  buildDailyVocabPdfPagesHtml,
  buildGrammarPdfFilename,
  buildGrammarPdfPagesHtml,
} from './dozentenPdfLogic';

export interface PdfExportResult {
  filename: string;
  method: 'pdf-download' | 'print-fallback';
  pageCount: number;
}

const A4_WIDTH_PX = 794;
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;

let cachedLogoDataUrl: string | null = null;

/**
 * Resolves the GoGermany Prof. Khalid logo into an inline Data URL and caches it once valid.
 * Retries automatically if an earlier attempt failed so header & watermark logos always render
 * crisply inside html2canvas without cross-origin or taint issues.
 */
async function resolveLogoDataUrl(): Promise<string> {
  if (typeof window === 'undefined') return '';
  if (cachedLogoDataUrl) return cachedLogoDataUrl;

  const absoluteUrl = new URL(LOGO_SRC, window.location.origin).href;
  try {
    const response = await fetch(absoluteUrl, { credentials: 'same-origin' });
    if (!response.ok) return absoluteUrl;
    const blob = await response.blob();
    const dataUrl = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(typeof reader.result === 'string' ? reader.result : '');
      };
      reader.onerror = () => resolve('');
      reader.readAsDataURL(blob);
    });
    if (dataUrl.startsWith('data:image/')) {
      cachedLogoDataUrl = dataUrl;
      return dataUrl;
    }
    return absoluteUrl;
  } catch {
    return absoluteUrl;
  }
}

async function waitForIframeAssets(doc: Document): Promise<void> {
  const images = Array.from(doc.querySelectorAll('img'));
  await Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            resolve();
            return;
          }
          const done = () => resolve();
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
          window.setTimeout(done, 2500);
        })
    )
  );

  if (doc.fonts && typeof doc.fonts.ready?.then === 'function') {
    await Promise.race([
      doc.fonts.ready.then(() => undefined),
      new Promise<void>((resolve) => window.setTimeout(resolve, 1500)),
    ]);
  }

  await new Promise<void>((resolve) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => resolve());
    });
  });
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Give mobile browsers (iOS Safari / Android Chrome) plenty of time to consume the Blob
  window.setTimeout(() => {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // Ignore revoke errors
    }
  }, 20_000);
}

async function renderStandaloneHtmlToPdf(
  htmlDoc: string,
  filename: string
): Promise<PdfExportResult> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    throw new Error('PDF-Export ist nur im Browser verfügbar.');
  }

  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.setAttribute('title', filename);
  iframe.style.position = 'fixed';
  iframe.style.left = '-12000px';
  iframe.style.top = '0';
  iframe.style.width = `${A4_WIDTH_PX}px`;
  iframe.style.height = '1200px';
  iframe.style.border = '0';
  iframe.style.opacity = '0.01';
  iframe.style.zIndex = '-1';
  iframe.style.pointerEvents = 'none';
  iframe.style.background = '#ffffff';
  document.body.appendChild(iframe);

  try {
    const iframeDoc = iframe.contentDocument;
    if (!iframeDoc) {
      throw new Error('Isoliertes Druck-Dokument konnte nicht initialisiert werden.');
    }

    iframeDoc.open();
    iframeDoc.write(htmlDoc);
    iframeDoc.close();

    await waitForIframeAssets(iframeDoc);

    const pageNodes = Array.from(
      iframeDoc.querySelectorAll<HTMLElement>('.gg-pdf-page')
    );
    if (pageNodes.length === 0) {
      throw new Error('Keine DIN-A4-Seiten für den PDF-Export gefunden.');
    }

    try {
      const [{ jsPDF }, html2canvasModule] = await Promise.all([
        import('jspdf'),
        import('html2canvas'),
      ]);
      const html2canvas = html2canvasModule.default;

      const isCompactMobile = window.innerWidth <= 768;
      const captureScale = isCompactMobile ? 1.75 : 2;

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      for (let idx = 0; idx < pageNodes.length; idx += 1) {
        const pageEl = pageNodes[idx];
        const captureHeight = Math.max(1123, Math.ceil(pageEl.scrollHeight));
        iframe.style.height = `${captureHeight + 40}px`;

        const canvas = await html2canvas(pageEl, {
          scale: captureScale,
          useCORS: true,
          allowTaint: false,
          backgroundColor: '#ffffff',
          width: A4_WIDTH_PX,
          height: captureHeight,
          windowWidth: A4_WIDTH_PX,
          windowHeight: captureHeight,
          scrollX: 0,
          scrollY: 0,
          logging: false,
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.94);

        if (idx > 0) {
          pdf.addPage('a4', 'portrait');
        }

        // Fit proportionally into exact DIN-A4 (210 x 297 mm) so nothing is ever clipped
        const canvasAspect = canvas.width / canvas.height;
        const pageAspect = A4_WIDTH_MM / A4_HEIGHT_MM;

        let renderWidthMm = A4_WIDTH_MM;
        let renderHeightMm = A4_HEIGHT_MM;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasAspect < pageAspect - 0.004) {
          // Taller than A4: scale to full A4 height and center horizontally
          renderHeightMm = A4_HEIGHT_MM;
          renderWidthMm = A4_HEIGHT_MM * canvasAspect;
          offsetX = (A4_WIDTH_MM - renderWidthMm) / 2;
        } else {
          renderWidthMm = A4_WIDTH_MM;
          renderHeightMm = Math.min(A4_HEIGHT_MM, A4_WIDTH_MM / canvasAspect);
        }

        pdf.addImage(
          imgData,
          'JPEG',
          offsetX,
          offsetY,
          renderWidthMm,
          renderHeightMm,
          undefined,
          'FAST'
        );
      }

      const pdfBlob = pdf.output('blob');
      triggerBlobDownload(pdfBlob, filename);

      return {
        filename,
        method: 'pdf-download',
        pageCount: pageNodes.length,
      };
    } catch (canvasErr) {
      // Failsafe fallback: print the isolated clean DIN-A4 iframe directly (never blocked by pop-up blockers)
      console.warn('Direkter PDF-Canvas-Export fehlgeschlagen, wechsle zu Druck-Fallback:', canvasErr);
      const prevTitle = document.title;
      document.title = filename.replace(/\.pdf$/i, '');
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } finally {
        window.setTimeout(() => {
          document.title = prevTitle;
        }, 1200);
      }
      return {
        filename,
        method: 'print-fallback',
        pageCount: pageNodes.length,
      };
    }
  } finally {
    window.setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 1500);
  }
}

export async function exportGrammarTopicPdf(
  topic: GrammarTopic,
  mode: GrammarPrintMode
): Promise<PdfExportResult> {
  const logoDataUrl = await resolveLogoDataUrl();
  const filename = buildGrammarPdfFilename(topic, mode);
  const htmlDoc = buildGrammarPdfPagesHtml(topic, mode, logoDataUrl);
  return renderStandaloneHtmlToPdf(htmlDoc, filename);
}

export async function exportDailyVocabPdf(
  vocabSet: DailyVocabSet,
  mode: DailyVocabPrintMode
): Promise<PdfExportResult> {
  const logoDataUrl = await resolveLogoDataUrl();
  const filename = buildDailyVocabPdfFilename(vocabSet, mode);
  const htmlDoc = buildDailyVocabPdfPagesHtml(vocabSet, mode, logoDataUrl);
  return renderStandaloneHtmlToPdf(htmlDoc, filename);
}
