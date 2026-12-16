import { LOGO_SRC } from '../components/BrandLogo';
import type {
  InfographicCardData,
  InfographicExportResult,
} from '../types/infographicCard';
import {
  buildInfographicCardExportHtml,
  buildInfographicFilename,
} from './infographicCardLogic';

const CARD_EXPORT_WIDTH_PX = 780;
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const A4_MARGIN_MM = 8;

let cachedInfographicLogoDataUrl: string | null = null;

async function resolveInfographicLogoDataUrl(): Promise<string> {
  if (typeof window === 'undefined') return '';
  if (cachedInfographicLogoDataUrl) return cachedInfographicLogoDataUrl;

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
      cachedInfographicLogoDataUrl = dataUrl;
      return dataUrl;
    }
    return absoluteUrl;
  } catch {
    return absoluteUrl;
  }
}

async function waitForExportAssets(doc: Document): Promise<void> {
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

function triggerFileBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // Ignore cleanup errors
    }
  }, 20_000);
}

async function renderInfographicCardToCanvas(
  card: InfographicCardData
): Promise<{ canvas: HTMLCanvasElement; htmlDoc: string }> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    throw new Error('Export ist nur im Browser verfügbar.');
  }

  const logoDataUrl = await resolveInfographicLogoDataUrl();
  const htmlDoc = buildInfographicCardExportHtml(card, logoDataUrl);

  // Oversized offscreen iframe with scrolling disabled so no OS scrollbar gutter can ever appear on the right edge
  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.setAttribute('scrolling', 'no');
  iframe.setAttribute('title', `Infografik Export: ${card.title}`);
  iframe.style.position = 'fixed';
  iframe.style.left = '-12000px';
  iframe.style.top = '0';
  iframe.style.width = `${CARD_EXPORT_WIDTH_PX + 120}px`;
  iframe.style.height = '2400px';
  iframe.style.border = '0';
  iframe.style.overflow = 'hidden';
  iframe.style.opacity = '0.01';
  iframe.style.zIndex = '-1';
  iframe.style.pointerEvents = 'none';
  iframe.style.background = '#ffffff';
  document.body.appendChild(iframe);

  try {
    const iframeDoc = iframe.contentDocument;
    if (!iframeDoc) {
      throw new Error('Isoliertes Export-Dokument konnte nicht geöffnet werden.');
    }

    iframeDoc.open();
    iframeDoc.write(htmlDoc);
    iframeDoc.close();

    await waitForExportAssets(iframeDoc);

    const cardRoot = iframeDoc.getElementById('gg-infographic-card-root');
    if (!cardRoot) {
      throw new Error('Infografik-Container für Export nicht gefunden.');
    }

    // Force full unclipped end state and pixel-equal column heights on both left & right columns
    cardRoot.style.overflow = 'visible';
    cardRoot.style.maxHeight = 'none';
    cardRoot.style.opacity = '1';

    const leftCol = iframeDoc.getElementById('gg-col-left');
    const rightCol = iframeDoc.getElementById('gg-col-right');
    if (leftCol && rightCol) {
      leftCol.style.overflow = 'visible';
      leftCol.style.maxHeight = 'none';
      leftCol.style.opacity = '1';
      rightCol.style.overflow = 'visible';
      rightCol.style.maxHeight = 'none';
      rightCol.style.opacity = '1';

      const equalColHeight = Math.ceil(
        Math.max(
          leftCol.getBoundingClientRect().height,
          rightCol.getBoundingClientRect().height
        )
      );
      if (equalColHeight > 0) {
        leftCol.style.minHeight = `${equalColHeight}px`;
        rightCol.style.minHeight = `${equalColHeight}px`;
      }
    }

    // Wait one frame for equalized column layout to settle before measuring exact crop bounds
    await new Promise<void>((resolve) => {
      window.requestAnimationFrame(() => resolve());
    });

    const rect = cardRoot.getBoundingClientRect();
    const exactWidth = Math.round(rect.width) || CARD_EXPORT_WIDTH_PX;
    const exactHeight = Math.ceil(Math.max(rect.height, cardRoot.scrollHeight));

    iframe.style.width = `${exactWidth + 120}px`;
    iframe.style.height = `${exactHeight + 120}px`;

    const html2canvasModule = await import('html2canvas');
    const html2canvas = html2canvasModule.default;

    const captureScale = Math.max(
      3,
      Math.min(4, Math.ceil(window.devicePixelRatio || 2))
    );

    const canvas = await html2canvas(cardRoot, {
      scale: captureScale,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      width: exactWidth,
      height: exactHeight,
      windowWidth: exactWidth + 120,
      windowHeight: exactHeight + 120,
      x: 0,
      y: 0,
      scrollX: 0,
      scrollY: 0,
      logging: false,
    });

    return { canvas, htmlDoc };
  } finally {
    window.setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 600);
  }
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: 'image/png' | 'image/jpeg',
  quality?: number
): Promise<Blob> {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Bilddatei konnte nicht erzeugt werden.'));
      },
      mimeType,
      quality
    );
  });
}

export async function exportInfographicCardAsImage(
  card: InfographicCardData,
  format: 'png' | 'jpg'
): Promise<InfographicExportResult> {
  const filename = buildInfographicFilename(card, format);
  const { canvas } = await renderInfographicCardToCanvas(card);
  const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png';
  const quality = format === 'jpg' ? 0.95 : undefined;
  const blob = await canvasToBlob(canvas, mimeType, quality);

  triggerFileBlobDownload(blob, filename);

  return {
    filename,
    format,
    method: 'file-download',
    byteSize: blob.size,
  };
}

export async function exportInfographicCardAsPdf(
  card: InfographicCardData
): Promise<InfographicExportResult> {
  const filename = buildInfographicFilename(card, 'pdf');
  const { canvas } = await renderInfographicCardToCanvas(card);
  const { jsPDF } = await import('jspdf');

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const maxWidthMm = A4_WIDTH_MM - A4_MARGIN_MM * 2;
  const maxHeightMm = A4_HEIGHT_MM - A4_MARGIN_MM * 2;
  const canvasAspect = canvas.width / canvas.height;
  const boxAspect = maxWidthMm / maxHeightMm;

  let renderWidthMm = maxWidthMm;
  let renderHeightMm = maxHeightMm;

  if (canvasAspect > boxAspect) {
    renderWidthMm = maxWidthMm;
    renderHeightMm = maxWidthMm / canvasAspect;
  } else {
    renderHeightMm = maxHeightMm;
    renderWidthMm = maxHeightMm * canvasAspect;
  }

  const offsetX = (A4_WIDTH_MM - renderWidthMm) / 2;
  const offsetY = (A4_HEIGHT_MM - renderHeightMm) / 2;
  const imgData = canvas.toDataURL('image/jpeg', 0.95);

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

  const pdfBlob = pdf.output('blob');
  triggerFileBlobDownload(pdfBlob, filename);

  return {
    filename,
    format: 'pdf',
    method: 'file-download',
    byteSize: pdfBlob.size,
  };
}
