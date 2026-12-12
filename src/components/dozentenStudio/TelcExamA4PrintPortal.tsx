import { createPortal } from 'react-dom';
import type { TelcExamPrintDocumentModel } from '../../types/telcExamPrintCenter';
import { LOGO_SRC } from '../BrandLogo';
import { TelcExamSheetRenderer } from './TelcExamSheetRenderer';

interface TelcExamA4PrintPortalProps {
  doc: TelcExamPrintDocumentModel | null;
}

export function TelcExamA4PrintPortal({ doc }: TelcExamA4PrintPortalProps) {
  if (typeof document === 'undefined' || !doc || doc.modules.length === 0) {
    return null;
  }

  return createPortal(
    <div
      id="gg-dozenten-telc-exam-print-root"
      data-telc-print-mode={doc.mode}
      data-telc-print-level={doc.level}
      data-telc-has-oral-rubric={doc.oralRubric ? 'true' : 'false'}
      aria-hidden="true"
      className="hidden"
    >
      {/* Centered GoGermany Logo Filigran repeated automatically on every printed DIN-A4 page */}
      <div className="gg-telc-watermark" data-testid="telc-print-watermark-logo">
        <img
          src={LOGO_SRC}
          alt=""
          aria-hidden="true"
          className="gg-telc-wm-logo-img"
        />
      </div>

      <div className="gg-telc-print-content">
        <TelcExamSheetRenderer doc={doc} variant="print" />
      </div>
    </div>,
    document.body
  );
}
