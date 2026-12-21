export const LEHRBUCH_3D_TAB_ID = 'lehrbuch-3d' as const;
export const LEHRBUCH_3D_TAB_LABEL = '3D-Lehrbuch (A1–C2 · erweitert)' as const;
export const LEHRBUCH_3D_EMBED_PATH =
  '/gogermany-gesamtbuch-a1-c2-3d-erweitert.html' as const;

export type Lehrbuch3DViewMode = 'embedded' | 'fullscreen';

export interface SpaFallbackCheckInput {
  hasReactRoot: boolean;
  has3dBookMarker: boolean;
}

/**
 * Builds a safe same-origin iframe URL for the standalone 3D-Lehrbuch HTML.
 * Rejects non-relative/external schemes to guarantee same-origin embedding.
 */
export function buildLehrbuch3dIframeSrc(
  basePath: string = LEHRBUCH_3D_EMBED_PATH,
  reloadVersion = 0
): string {
  const trimmed = basePath.trim();
  const safeBase =
    trimmed.startsWith('/') && !trimmed.startsWith('//')
      ? trimmed
      : LEHRBUCH_3D_EMBED_PATH;

  const safeVersion = Number.isFinite(reloadVersion) && reloadVersion > 0
    ? Math.floor(reloadVersion)
    : 0;

  if (safeVersion === 0) {
    return safeBase;
  }

  const separator = safeBase.includes('?') ? '&' : '?';
  return `${safeBase}${separator}v=${safeVersion}`;
}

/**
 * Detects whether an embedded iframe accidentally loaded the React SPA shell
 * (e.g. a server SPA 404 fallback) instead of the standalone 3D-Lehrbuch HTML.
 * Returns false for any legitimate standalone HTML file (including custom user HTML
 * uploaded directly to GitHub Pages without a custom marker).
 */
export function isSpaFallbackDocument(input: SpaFallbackCheckInput): boolean {
  if (input.has3dBookMarker) return false;
  return input.hasReactRoot;
}

/**
 * Returns the container height/positioning classes for embedded vs fullscreen mode.
 */
export function getLehrbuch3dFrameClasses(mode: Lehrbuch3DViewMode): {
  wrapper: string;
  stage: string;
} {
  if (mode === 'fullscreen') {
    return {
      wrapper:
        'fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xs flex flex-col p-2 sm:p-4',
      stage: 'flex-1 min-h-0 w-full rounded-xl overflow-hidden border border-slate-700 bg-slate-900 shadow-2xl',
    };
  }

  return {
    wrapper:
      'bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col',
    stage:
      'relative w-full h-[78vh] min-h-[620px] max-h-[960px] bg-slate-900',
  };
}
