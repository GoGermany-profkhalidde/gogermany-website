import { createPortal } from 'react-dom';
import type { TelcExamPrintDocumentModel } from '../../types/telcExamPrintCenter';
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
      {/* Centered subtle typographic GoGermany Watermark repeated cleanly on every printed DIN-A4 page */}
      <div className="gg-telc-watermark">
        <div className="gg-telc-wm-brand">
          <span className="gg-telc-wm-go">GO</span>
          <span className="gg-telc-wm-germany">GERMANY</span>
        </div>
        <div className="gg-telc-wm-sub">
          {doc.watermarkLine2} · {doc.watermarkDomain}
        </div>
      </div>

      <div className="gg-telc-print-content">
        <TelcExamSheetRenderer doc={doc} variant="print" />
      </div>
    </div>,
    document.body
  );
}
