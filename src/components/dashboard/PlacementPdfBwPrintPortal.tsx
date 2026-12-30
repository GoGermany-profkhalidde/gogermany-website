import { createPortal } from 'react-dom';
import type { PlacementPdfEvaluation } from '../../types/placementPdf';
import { PLACEMENT_PDF_OPTION_LETTERS } from '../../utils/placementPdfEngine';
import { DEFAULT_CONTACT_SETTINGS } from '../../utils/contactConfig';
import { LOGO_SRC } from '../BrandLogo';

interface PlacementPdfBwPrintPortalProps {
  evaluation: PlacementPdfEvaluation | null;
}

/**
 * Reines Schwarz-Weiß, tonerfreundliches DIN-A4-Druckblatt
 * für den GoGermany.club Einstufungstest (ausschließlich @media print).
 * Keine dunklen Flächen, scharfe Linien, vollständige Fehlerübersicht (DE + AR).
 */
export function PlacementPdfBwPrintPortal({
  evaluation,
}: PlacementPdfBwPrintPortalProps) {
  if (typeof document === 'undefined' || !evaluation) return null;

  const dateLabel = new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  return createPortal(
    <div
      id="gg-placement-bw-print-root"
      data-testid="placement-bw-print-root"
      data-recommended-level={evaluation.recommendedLevel}
      aria-hidden="true"
      className="hidden"
    >
      <div className="gg-bw-page">
        {/* Kopfzeile (Schwarz-Weiß, tonerfreundlich) */}
        <header className="gg-bw-header">
          <div className="gg-bw-brand">
            <img
              src={LOGO_SRC}
              alt="GoGermany.club Logo"
              className="gg-bw-logo"
            />
            <div>
              <p className="gg-bw-brand-title">
                GoGermany · Deutsch lernen mit Prof. Khalid
              </p>
              <p className="gg-bw-brand-sub">
                Einstufungstest-Auswertung · {evaluation.modeTitleDe} · https://gogermany.club
              </p>
            </div>
          </div>
          <div className="gg-bw-meta">
            <span>Datum: {dateLabel}</span>
            <span>Schwarz-Weiß · A4</span>
          </div>
        </header>

        {/* Gesamtergebnis & Niveau-Empfehlung */}
        <section className="gg-bw-summary">
          <div className="gg-bw-summary-main">
            <p className="gg-bw-eyebrow">
              Empfohlenes Niveau: {evaluation.recommendedBandLabelDe} · مستوى البداية الموصى به
            </p>
            <h1 className="gg-bw-title-de">{evaluation.recommendedTitleDe}</h1>
            <p dir="rtl" lang="ar" className="gg-bw-title-ar">
              {evaluation.recommendedTitleAr}
            </p>
          </div>

          <div className="gg-bw-score-box">
            <div className="gg-bw-score-pct">
              {evaluation.overallScorePercent} %
            </div>
            <div className="gg-bw-score-sub">
              {evaluation.totalCorrect} / {evaluation.totalQuestions} richtig
            </div>
            {evaluation.skippedCount > 0 && (
              <div className="gg-bw-score-sub">
                Übersprungen: {evaluation.skippedCount}
              </div>
            )}
          </div>
        </section>

        {/* Balken pro Stufe */}
        <section className="gg-bw-section">
          <h2 className="gg-bw-section-title">
            Auswertung pro Stufe · التقييم حسب المستوى
          </h2>
          <div className="gg-bw-bands-grid">
            {evaluation.bandStats.map((band) => (
              <div key={band.bandKey} className="gg-bw-band-card">
                <div className="gg-bw-band-head">
                  <span>{band.labelDe}</span>
                  <span>
                    {band.correctCount}/{band.total} ({band.scorePercent} %)
                  </span>
                </div>
                <div className="gg-bw-bar-track">
                  <div
                    className="gg-bw-bar-fill"
                    style={{ width: `${band.scorePercent}%` }}
                  />
                </div>
                <div className="gg-bw-band-meta">
                  <span>
                    Schwelle: ≥ {band.thresholdPercent} %
                  </span>
                  <span>
                    {band.mastered ? '✓ Sicher erreicht' : '○ Trainingsbedarf'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Zweisprachige Empfehlung + Kurs-/Prüfungs-Tipp */}
        <section className="gg-bw-section">
          <h2 className="gg-bw-section-title">
            Persönliche Empfehlung &amp; Kurs-Tipp · التوصية ونصيحة الدورة
          </h2>
          <p className="gg-bw-text-de">{evaluation.summaryDe}</p>
          <p dir="rtl" lang="ar" className="gg-bw-text-ar">
            {evaluation.summaryAr}
          </p>
          <div className="gg-bw-tips">
            <p className="gg-bw-tip-line">
              <strong>Kurs-Tipp:</strong> {evaluation.courseTipDe}
            </p>
            <p dir="rtl" lang="ar" className="gg-bw-tip-line-ar">
              {evaluation.courseTipAr}
            </p>
            <p className="gg-bw-tip-line">
              <strong>Prüfungs-Tipp:</strong> {evaluation.examTipDe}
            </p>
            <p dir="rtl" lang="ar" className="gg-bw-tip-line-ar">
              {evaluation.examTipAr}
            </p>
          </div>
        </section>

        {/* Fehlerübersicht mit Erklärungen (DE + AR) */}
        <section className="gg-bw-section">
          <h2 className="gg-bw-section-title">
            Fehlerübersicht &amp; Erklärungen ({evaluation.mistakes.length}) · مراجعة الأخطاء والشرح
          </h2>

          {evaluation.mistakes.length === 0 ? (
            <div className="gg-bw-perfect">
              <p className="gg-bw-text-de">
                Perfekt! Alle {evaluation.totalQuestions} Fragen wurden korrekt beantwortet.
              </p>
              <p dir="rtl" lang="ar" className="gg-bw-text-ar">
                ممتاز! تمت الإجابة على جميع الأسئلة ({evaluation.totalQuestions}) بشكل صحيح.
              </p>
            </div>
          ) : (
            <div className="gg-bw-mistakes-list">
              {evaluation.mistakes.map((item) => {
                const correctLetter =
                  PLACEMENT_PDF_OPTION_LETTERS[item.question.correctIndex];
                const correctText =
                  item.question.options[item.question.correctIndex];
                const userLabel =
                  item.status === 'skipped'
                    ? 'Übersprungen (Weiß ich nicht)'
                    : item.status === 'unanswered'
                      ? 'Nicht beantwortet'
                      : typeof item.userAnswer === 'number'
                        ? `${PLACEMENT_PDF_OPTION_LETTERS[item.userAnswer]}) ${item.question.options[item.userAnswer]}`
                        : '—';

                return (
                  <article key={item.question.id} className="gg-bw-mistake-item">
                    <div className="gg-bw-mistake-head">
                      <span>
                        Frage #{item.questionNumber} · {item.question.subBand} ({item.question.category})
                      </span>
                      <span>
                        {item.status === 'wrong'
                          ? 'Falsch'
                          : item.status === 'skipped'
                            ? 'Übersprungen'
                            : 'Offen'}
                      </span>
                    </div>
                    <p className="gg-bw-mistake-prompt">
                      {item.question.promptDe}
                    </p>
                    <p className="gg-bw-mistake-answers">
                      <strong>Deine Antwort:</strong> {userLabel} &nbsp;|&nbsp;{' '}
                      <strong>Richtige Lösung:</strong> {correctLetter}) {correctText}
                    </p>
                    <p className="gg-bw-mistake-expl-de">
                      <strong>Erklärung (DE):</strong> {item.question.explanationDe}
                    </p>
                    <p dir="rtl" lang="ar" className="gg-bw-mistake-expl-ar">
                      {item.question.explanationAr}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Fußzeile */}
        <footer className="gg-bw-footer">
          <span>
            gogermany.club · Prof. Khalid · WhatsApp: {DEFAULT_CONTACT_SETTINGS.whatsapp}
          </span>
          <span>
            100 % lokaler Einstufungstest · Tonerfreundlicher Schwarz-Weiß-Ausdruck
          </span>
        </footer>
      </div>
    </div>,
    document.body
  );
}
