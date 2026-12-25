import { createPortal } from 'react-dom';
import {
  buildLiveCoursePdfDocumentModel,
  type LiveCourseProgramInfo,
} from '../../utils/liveCourseCatalogLogic';
import { LOGO_SRC } from '../BrandLogo';

interface LiveCourseInfoA4PrintPortalProps {
  program: LiveCourseProgramInfo | null;
}

/**
 * Verstecktes, tonersparendes DIN-A4-Briefpapier-Layout (nur für @media print).
 * Das dunkle Web-Design auf dem Bildschirm bleibt zu 100 % unverändert.
 */
export function LiveCourseInfoA4PrintPortal({
  program,
}: LiveCourseInfoA4PrintPortalProps) {
  if (typeof document === 'undefined' || !program) return null;

  const model = buildLiveCoursePdfDocumentModel(program);

  return createPortal(
    <div
      id="gg-live-course-info-print-root"
      data-testid="live-course-info-print-root"
      data-program-id={model.programId}
      aria-hidden="true"
      className="hidden"
    >
      <div className="gg-course-pdf-page">
        {/* Ganz leichtes, kaum sichtbares Wasserzeichen mittig im Hintergrund */}
        <div
          className="gg-course-pdf-watermark"
          data-testid="course-pdf-watermark"
        >
          {model.watermarkText}
        </div>

        <div className="gg-course-pdf-content">
          {/* 1. GoGermany Briefkopf + dreifarbige Trennlinie (Schwarz / Rot / Gold) */}
          <header className="gg-course-pdf-letterhead">
            <div className="gg-course-pdf-brand-row">
              <img
                src={LOGO_SRC}
                alt="GOGERMANY Logo — Prof. Khalid"
                data-testid="course-pdf-logo"
                className="gg-course-pdf-logo"
              />
              <div className="gg-course-pdf-brand-text">
                <p className="gg-course-pdf-brand-title">
                  {model.letterheadTitle}
                </p>
                <p className="gg-course-pdf-brand-sub">
                  {model.letterheadSubtitle}
                </p>
              </div>
              <span className="gg-course-pdf-doc-badge">Kurs-Info · A4</span>
            </div>

            <div
              className="gg-course-pdf-tricolor"
              data-testid="course-pdf-tricolor"
            >
              <span className="gg-course-pdf-tri-black" />
              <span className="gg-course-pdf-tri-red" />
              <span className="gg-course-pdf-tri-gold" />
            </div>
          </header>

          {/* 2. Kurstitel (Deutsch + Arabisch) */}
          <section className="gg-course-pdf-hero">
            <div className="gg-course-pdf-eyebrow">{model.badgeDe}</div>
            <h1 className="gg-course-pdf-title-de">{model.courseTitleDe}</h1>
            <p dir="rtl" lang="ar" className="gg-course-pdf-title-ar">
              {model.courseTitleAr}
            </p>
          </section>

          {/* 3. Für wen ist der Kurs geeignet? */}
          <section className="gg-course-pdf-box">
            <div className="gg-course-pdf-box-head">
              <h2 className="gg-course-pdf-box-title-de">
                Für wen ist der Kurs geeignet?
              </h2>
              <span dir="rtl" lang="ar" className="gg-course-pdf-box-title-ar">
                لمن هذه الدورة؟
              </span>
            </div>
            <p className="gg-course-pdf-p-de">{model.suitableForDe}</p>
            <p dir="rtl" lang="ar" className="gg-course-pdf-p-ar">
              {model.suitableForAr}
            </p>
          </section>

          {/* 4. Was ist im Kurs enthalten? */}
          <section className="gg-course-pdf-box">
            <div className="gg-course-pdf-box-head">
              <h2 className="gg-course-pdf-box-title-de">
                Was ist im Kurs enthalten?
              </h2>
              <span dir="rtl" lang="ar" className="gg-course-pdf-box-title-ar">
                ماذا تتضمن الدورة؟
              </span>
            </div>
            <ul className="gg-course-pdf-list">
              {model.includedItems.map((item) => (
                <li key={item.de} className="gg-course-pdf-list-item">
                  <div className="gg-course-pdf-bullet-de">✓ {item.de}</div>
                  {item.ar && (
                    <div dir="rtl" lang="ar" className="gg-course-pdf-bullet-ar">
                      {item.ar}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* 5. Zeiten & Preise */}
          <section className="gg-course-pdf-highlight">
            <div className="gg-course-pdf-highlight-label">
              Zeiten &amp; Preise · الأوقات والأسعار
            </div>
            <div className="gg-course-pdf-highlight-value">
              {model.timesAndPricesText}
            </div>
          </section>

          {/* 6. Nächster Schritt */}
          <section className="gg-course-pdf-next-step">
            <div className="gg-course-pdf-next-head">
              Nächster Schritt · الخطوة التالية
            </div>
            <p className="gg-course-pdf-p-de">{model.nextStepDe}</p>
            <p dir="rtl" lang="ar" className="gg-course-pdf-p-ar">
              {model.nextStepAr}
            </p>
          </section>

          {/* 7. Fußzeile */}
          <footer className="gg-course-pdf-footer">
            <span>{model.footerContactLine}</span>
            <span className="gg-course-pdf-footer-right">
              {model.footerArrangementNote}
            </span>
          </footer>
        </div>
      </div>
    </div>,
    document.body
  );
}
