import { createPortal } from 'react-dom';
import type { GrammarPrintMode, GrammarTopic } from '../../types/dozentenGrammarStudio';
import { buildGrammarPrintSheetModel } from '../../utils/dozentenGrammarLogic';
import { LOGO_SRC } from '../BrandLogo';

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
      data-total-tasks={model.totalTasks}
      aria-hidden="true"
      className="hidden"
    >
      <div className="gg-grammar-a4-page">
        {/* Centered GoGermany Logo Filigran repeated automatically on every printed DIN-A4 page */}
        <div className="gg-grammar-watermark" data-testid="grammar-print-watermark-logo">
          <img
            src={LOGO_SRC}
            alt=""
            aria-hidden="true"
            className="gg-grammar-wm-logo-img"
          />
        </div>

        {/* Sheet Header with Logo Ganz Oben */}
        <div className="gg-grammar-a4-content">
          <header className="gg-grammar-a4-header">
            <div className="gg-grammar-a4-brand-row">
              <img
                src={LOGO_SRC}
                alt="GoGermany Logo — Prof. Khalid"
                data-testid="grammar-print-top-logo"
                className="gg-grammar-a4-logo"
              />
              <div className="gg-grammar-a4-brand-text">
                <div className="gg-grammar-a4-eyebrow">{model.headerEyebrow}</div>
                <h1 className="gg-grammar-a4-title">{model.titleLine}</h1>
              </div>
            </div>
            <div className="gg-grammar-a4-meta">
              <span>Name: __________________________________</span>
              <span>Kurs: ______________</span>
              <span>Datum: ______________</span>
            </div>
          </header>

          {/* 30 Numbered Exercises or Solutions grouped into Teil A (1-15), Teil B (16-25), Teil C (26-30) */}
          <div className="gg-grammar-a4-sections">
            {model.sections.map((section) => (
              <section key={section.key} className="gg-grammar-a4-section">
                <h2 className="gg-grammar-a4-section-heading">{section.heading}</h2>
                <ol className="gg-grammar-a4-list">
                  {section.rows.map((row) => (
                    <li key={row.numberLabel} className="gg-grammar-a4-row">
                      <span className="gg-grammar-a4-num">{row.numberLabel}</span>
                      <span className="gg-grammar-a4-text">
                        {row.kind === 'transform' ? (
                          <>
                            <span>{row.before}</span>
                            <span className="gg-grammar-a4-transform-line">
                              {model.isSolutions ? (
                                <span className="gg-grammar-a4-sol">{row.answer}</span>
                              ) : (
                                <span className="gg-grammar-a4-blank gg-grammar-a4-blank-wide">&nbsp;</span>
                              )}
                            </span>
                          </>
                        ) : (
                          <>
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
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>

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
