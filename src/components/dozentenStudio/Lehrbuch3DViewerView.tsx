import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ExternalLink,
  Loader2,
  Maximize2,
  Minimize2,
  RefreshCw,
} from 'lucide-react';
import { LOGO_SRC } from '../BrandLogo';
import {
  LEHRBUCH_3D_EMBED_PATH,
  LEHRBUCH_3D_TAB_LABEL,
  buildLehrbuch3dIframeSrc,
  getLehrbuch3dFrameClasses,
  isSpaFallbackDocument,
  type Lehrbuch3DViewMode,
} from '../../utils/lehrbuch3dEmbedLogic';

export function Lehrbuch3DViewerView() {
  const [viewMode, setViewMode] = useState<Lehrbuch3DViewMode>('embedded');
  const [reloadVersion, setReloadVersion] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isFallbackError, setIsFallbackError] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const iframeSrc = useMemo(
    () => buildLehrbuch3dIframeSrc(LEHRBUCH_3D_EMBED_PATH, reloadVersion),
    [reloadVersion]
  );

  const classes = useMemo(() => getLehrbuch3dFrameClasses(viewMode), [viewMode]);

  useEffect(() => {
    if (viewMode !== 'fullscreen') return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setViewMode('embedded');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode]);

  const handleReload = useCallback(() => {
    setIsLoading(true);
    setIsFallbackError(false);
    setReloadVersion((prev) => prev + 1);
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    setViewMode((prev) => (prev === 'fullscreen' ? 'embedded' : 'fullscreen'));
  }, []);

  const handleIframeLoad = useCallback(() => {
    setIsLoading(false);
    try {
      const doc = iframeRef.current?.contentDocument;
      if (doc) {
        const hasReactRoot = Boolean(doc.getElementById('root'));
        const has3dBookMarker = Boolean(
          doc.body?.getAttribute('data-gogermany-3d-book') === 'true'
        );
        if (isSpaFallbackDocument({ hasReactRoot, has3dBookMarker })) {
          setIsFallbackError(true);
          return;
        }
      }
    } catch {
      // Cross-origin frame access is safely ignored; assume valid external page
    }
    setIsFallbackError(false);
  }, []);

  const isFullscreen = viewMode === 'fullscreen';

  return (
    <section
      aria-label={LEHRBUCH_3D_TAB_LABEL}
      data-testid="lehrbuch-3d-viewer-section"
      className={classes.wrapper}
    >
      {/* Schwarz-Rot-Gold publisher accent strip */}
      <div
        className="h-1 w-full bg-gradient-to-r from-slate-950 via-red-600 to-amber-400 shrink-0"
        aria-hidden="true"
      />

      {/* Viewer Toolbar */}
      <div
        className={`px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b shrink-0 ${
          isFullscreen
            ? 'bg-slate-900 border-slate-700 text-white rounded-t-xl'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={LOGO_SRC}
            alt="GoGermany Logo"
            className="w-8 h-8 rounded-full object-cover ring-2 ring-amber-500/80 shrink-0"
          />
          <div className="min-w-0">
            <h2
              className={`text-sm sm:text-base font-extrabold tracking-tight truncate ${
                isFullscreen ? 'text-white' : 'text-slate-900'
              }`}
            >
              {LEHRBUCH_3D_TAB_LABEL}
            </h2>
            <p
              className={`text-[11px] truncate ${
                isFullscreen ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              Interaktive Gesamtausgabe (Band 1–6 · A1–C2) · Eingebettet aus{' '}
              <code className="font-mono text-[10px]">{LEHRBUCH_3D_EMBED_PATH}</code>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleReload}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
              isFullscreen
                ? 'border-slate-600 bg-slate-800 hover:bg-slate-700 text-slate-100'
                : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-700'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            Neu laden
          </button>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-pressed={isFullscreen}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
              isFullscreen
                ? 'border-amber-500/70 bg-amber-500 text-slate-950 hover:bg-amber-400'
                : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-700'
            }`}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                Vollbild beenden
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                Vollbild
              </>
            )}
          </button>

          <a
            href={LEHRBUCH_3D_EMBED_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            In neuem Tab öffnen
          </a>
        </div>
      </div>

      {/* Embedded Iframe Stage */}
      <div className={classes.stage}>
        {isLoading && !isFallbackError && (
          <div
            role="status"
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-slate-900/90 text-slate-100"
          >
            <Loader2 className="w-7 h-7 animate-spin text-amber-400" aria-hidden="true" />
            <span className="text-xs font-bold tracking-wide">
              3D-Lehrbuch (A1–C2 · erweitert) wird geladen…
            </span>
          </div>
        )}

        {isFallbackError ? (
          <div className="h-full w-full flex items-center justify-center p-6 bg-slate-50">
            <div className="max-w-lg w-full bg-white border border-amber-200 rounded-2xl p-6 text-center shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto mb-3">
                <AlertTriangle className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900 mb-2">
                Datei nicht gefunden: {LEHRBUCH_3D_EMBED_PATH}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Die Datei <code className="font-mono">{LEHRBUCH_3D_EMBED_PATH}</code> konnte auf
                diesem Server nicht direkt geladen werden. Stellen Sie sicher, dass sie im
                Auslieferungsordner bereitliegt, oder öffnen Sie den Link direkt.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={handleReload}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  Erneut prüfen
                </button>
                <a
                  href={LEHRBUCH_3D_EMBED_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Direkt öffnen
                </a>
              </div>
            </div>
          </div>
        ) : (
          <iframe
            ref={iframeRef}
            key={reloadVersion}
            src={iframeSrc}
            title={LEHRBUCH_3D_TAB_LABEL}
            data-testid="lehrbuch-3d-iframe"
            onLoad={handleIframeLoad}
            allowFullScreen
            className="w-full h-full border-0 bg-slate-950"
          />
        )}
      </div>
    </section>
  );
}
