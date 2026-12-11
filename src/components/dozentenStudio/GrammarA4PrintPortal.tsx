import { createPortal } from 'react-dom';
import type { GrammarPrintMode, GrammarTopic } from '../../types/dozentenGrammarStudio';
import { buildGrammarPrintSheetModel } from '../../utils/dozentenGrammarLogic';

interface GrammarA4PrintPortalProps {
  topic: GrammarTopic;
  mode: GrammarPrintMode;
}

export function GrammarA4PrintPortal({ topic, mode }: GrammarA4PrintPortalProps) {
  if (typeof document === 'undefined') return null;

  const model = buildGrammarPrintSheetModel(topic, mode);

  return createPortal(
    <div
      id="gg-dozenten-grammar-print-root"
      data-print-mode={model.mode}
      aria-hidden="true"
      className="hidden"
    >
      <div className="gg-grammar-a4-page">
        {/* Centered typographic GoGermany Watermark */}
        <div className="gg-grammar-watermark">
          <div className="gg-grammar-wm-brand">
            <span className="gg-grammar-wm-go">{model.watermarkBrandPrefix}</span>
            <span className="gg-grammar-wm-germany">{model.watermarkBrandSuffix}</span>
          </div>
          <div className="gg-grammar-wm-sub">{model.watermarkSubtitle}</div>
          <div className="gg-grammar-wm-domain">{model.watermarkDomain}</div>
        </div>

        {/* Sheet Header */}
        <div className="gg-grammar-a4-content">
          <header className="gg-grammar-a4-header">
            <div className="gg-grammar-a4-eyebrow">{model.headerEyebrow}</div>
            <h1 className="gg-grammar-a4-title">{model.titleLine}</h1>
            <div className="gg-grammar-a4-meta">
              <span>Name: __________________________________</span>
              <span>Kurs: ______________</span>
              <span>Datum: ______________</span>
            </div>
          </header>

          {/* 25 Numbered Exercises or Solutions */}
          <ol className="gg-grammar-a4-list">
            {model.rows.map((row) => (
              <li key={row.numberLabel} className="gg-grammar-a4-row">
                <span className="gg-grammar-a4-num">{row.numberLabel}</span>
                <span className="gg-grammar-a4-text">
                  {row.before}{' '}
                  {model.isSolutions ? (
                    <span className="gg-grammar-a4-sol">{row.answer}</span>
                  ) : (
                    <span className="gg-grammar-a4-blank">&nbsp;</span>
                  )}{' '}
                  {row.after}
                  {row.optionsBracket ? (
                    <span className="gg-grammar-a4-opts"> {row.optionsBracket}</span>
                  ) : null}
                </span>
              </li>
            ))}
          </ol>

          {/* Sheet Footer */}
          <footer className="gg-grammar-a4-footer">
            <span>{model.footerLeft}</span>
            <span>{model.footerRight}</span>
          </footer>
        </div>
      </div>
    </div>,
    document.body
  );
}
