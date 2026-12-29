import { LOGO_SRC } from './BrandLogo';

interface GlobalLogoWatermarkLayerProps {
  /** Hide the on-screen centered Filigran watermark on admin-only tables (still prints cleanly). */
  hideOnScreen?: boolean;
}

/**
 * Global GoGermany branding layer:
 * 1) Centered circular logo Filigran watermark across all interactive exercises,
 *    worksheets, lessons, exam trainers, and Dozenten-Studio views (hidden on
 *    the landing hero via CSS `body:has([data-testid="two-path-home"])`).
 * 2) Universal `@media print` top brand banner + centered page Filigran for any
 *    screen/exercise printed directly (automatically suppressed when one of the
 *    4 dedicated DIN-A4 print portals is active so the logo is never duplicated).
 */
export function GlobalLogoWatermarkLayer({
  hideOnScreen = false,
}: GlobalLogoWatermarkLayerProps) {
  return (
    <>
      {/* Print-only top brand bar (shown at the very top of generic page/exercise printouts) */}
      <div
        className="gg-global-print-top-header"
        data-testid="global-print-top-header"
        aria-hidden="true"
      >
        <img
          src={LOGO_SRC}
          alt="GoGermany – Deutsch lernen mit Prof. Khalid"
          className="gg-global-print-top-logo"
        />
        <div className="gg-global-print-top-meta">
          <div className="gg-global-print-top-brand">
            GOGERMANY.CLUB · DEUTSCH LERNEN MIT PROF. KHALID
          </div>
          <div className="gg-global-print-top-sub">
            Offizielles Übungs- &amp; Prüfungsblatt · telc A1–C1 · Grammatik &amp; Training
          </div>
        </div>
      </div>

      {/* Centered circular logo Filigran watermark (on-screen across all exercises & in @media print) */}
      <div
        className={`gg-global-logo-watermark${hideOnScreen ? ' gg-global-logo-watermark-print-only' : ''}`}
        data-testid="global-logo-watermark"
        aria-hidden="true"
      >
        <img
          src={LOGO_SRC}
          alt=""
          draggable={false}
          className="gg-global-logo-watermark-img"
        />
      </div>
    </>
  );
}
