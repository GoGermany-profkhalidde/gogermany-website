import { createPortal } from 'react-dom';
import {
  buildPlacementDiagnosisPdfModel,
  PLACEMENT_ORIENTATION_NOTICE,
  type FullPlacementEvaluation,
  type PlacementDiagnosisReport,
} from '../../utils/placementTestA1B2Logic';
import { LOGO_SRC } from '../BrandLogo';

interface PlacementDiagnosisA4PrintPortalProps {
  evaluation: FullPlacementEvaluation | null;
  diagnosis: PlacementDiagnosisReport | null;
}

/**
 * Verstecktes, tonersparendes GoGermany DIN-A4-Briefpapier-Layout
 * für den Einstufungstest-Diagnosebericht (ausschließlich für @media print).
 * Das dunkle Web-Design auf dem Bildschirm bleibt zu 100 % unverändert.
 */
export function PlacementDiagnosisA4PrintPortal({
  evaluation,
  diagnosis,
}: PlacementDiagnosisA4PrintPortalProps) {
  if (typeof document === 'undefined' || !evaluation || !diagnosis) return null;

  const model = buildPlacementDiagnosisPdfModel(evaluation, diagnosis);

  return createPortal(
    <div
      id="gg-placement-diagnosis-print-root"
      data-testid="placement-diagnosis-print-root"
      data-recommended-level={evaluation.recommendedLevel}
      aria-hidden="true"
      className="hidden"
    >
      <div className="gg-diag-pdf-page">
        {/* Dezentes Wasserzeichen mittig im Hintergrund */}
        <div
          className="gg-diag-pdf-watermark"
          data-testid="diagnosis-pdf-watermark"
        >
          {model.watermarkText}
        </div>

        <div className="gg-diag-pdf-content">
          {/* 1. GoGermany Briefkopf + dreifarbige Trennlinie (Schwarz / Rot / Gold) */}
          <header className="gg-diag-pdf-letterhead">
            <div className="gg-diag-pdf-brand-row">
              <img
                src={LOGO_SRC}
                alt="GOGERMANY Logo — Prof. Khalid"
                data-testid="diagnosis-pdf-logo"
                className="gg-diag-pdf-logo"
              />
              <div className="gg-diag-pdf-brand-text">
                <p className="gg-diag-pdf-brand-title">
                  {model.letterheadTitle}
                </p>
                <p className="gg-diag-pdf-brand-sub">
                  {model.letterheadSubtitle}
                </p>
              </div>
              <span className="gg-diag-pdf-badge">Diagnosebericht · A4</span>
            </div>

            <div
              className="gg-diag-pdf-tricolor"
              data-testid="diagnosis-pdf-tricolor"
            >
              <span className="gg-diag-pdf-tri-black" />
              <span className="gg-diag-pdf-tri-red" />
              <span className="gg-diag-pdf-tri-gold" />
            </div>
          </header>

          {/* 2. Gesamtergebnis & empfohlenes Einstiegsniveau */}
          <section className="gg-diag-pdf-summary">
            <div>
              <div className="gg-diag-pdf-eyebrow">
                Einstiegsniveau: {evaluation.recommendedLevel} · مستوى البداية · Stand: {model.dateLabel}
              </div>
              <h1 className="gg-diag-pdf-title-de">
                {evaluation.recommendedTitleDe}
              </h1>
              <p dir="rtl" lang="ar" className="gg-diag-pdf-title-ar">
                {evaluation.recommendedTitleAr}
              </p>
            </div>

            <div className="gg-diag-pdf-score-box">
              <div className="gg-diag-pdf-score-pct">
                {evaluation.overallScorePercent} %
              </div>
              <div className="gg-diag-pdf-score-sub">
                {evaluation.totalCorrect} / {evaluation.totalQuestions} richtig
              </div>
            </div>
          </section>

          {/* 3. Übersicht pro Stufe (A1, A2, B1, B2) mit Prozentbalken & Markierung des Einstiegsniveaus */}
          <section className="gg-diag-pdf-levels-grid">
            {evaluation.levelStats.map((stat) => {
              const isEntryLevel = evaluation.recommendedLevel === stat.level;
              return (
                <div
                  key={stat.level}
                  className={`gg-diag-pdf-level-card ${
                    isEntryLevel ? 'gg-diag-pdf-level-card-entry' : ''
                  }`}
                >
                  <div className="gg-diag-pdf-level-head">
                    <span>Niveau {stat.level}</span>
                    <span>{stat.scorePercent} %</span>
                  </div>
                  <div className="gg-diag-pdf-bar-track">
                    <div
                      className={
                        stat.mastered
                          ? 'gg-diag-pdf-bar-fill-ok'
                          : 'gg-diag-pdf-bar-fill-low'
                      }
                      style={{ width: `${stat.scorePercent}%` }}
                    />
                  </div>
                  <div className="gg-diag-pdf-level-meta">
                    <span>
                      {stat.correctCount}/{stat.total} richtig
                    </span>
                    <span
                      className={isEntryLevel ? 'gg-diag-pdf-entry-tag' : ''}
                    >
                      {isEntryLevel
                        ? '★ Einstiegsniveau'
                        : stat.mastered
                          ? 'Sicher'
                          : 'Üben'}
                    </span>
                  </div>
                </div>
              );
            })}
          </section>

          {/* 4. Detaillierter Diagnosebericht: Top-3-Schwachstellen */}
          <section className="gg-diag-pdf-section">
            <div className="gg-diag-pdf-sec-head">
              <h2 className="gg-diag-pdf-sec-title-de">
                Diagnosebericht (Wo hängt es?)
                {diagnosis.topClusters.length > 0
                  ? ` — Top-${diagnosis.topClusters.length} Schwachstellen (${diagnosis.totalWrongCount} Fehler gesamt)`
                  : ''}
              </h2>
              <span dir="rtl" lang="ar" className="gg-diag-pdf-sec-title-ar">
                تقرير التشخيص: أبرز نقاط الضعف
              </span>
            </div>

            {diagnosis.topClusters.length > 0 ? (
              <div className="gg-diag-pdf-cluster-list">
                {diagnosis.topClusters.map((cluster, idx) => (
                  <div key={cluster.clusterId} className="gg-diag-pdf-cluster">
                    <div className="gg-diag-pdf-cluster-top">
                      <span className="gg-diag-pdf-cluster-name">
                        {idx + 1}. {cluster.titleDe} ·{' '}
                        <span dir="rtl" lang="ar">
                          {cluster.titleAr}
                        </span>
                      </span>
                      <span className="gg-diag-pdf-cluster-stats">
                        {cluster.errorCount} Fehler · Fragen{' '}
                        {cluster.questionNumbers.map((n) => `#${n}`).join(', ')}{' '}
                        ({cluster.affectedLevels.join(', ')})
                      </span>
                    </div>

                    <p className="gg-diag-pdf-p-de">
                      <strong>Tipp:</strong> {cluster.tipDe}
                    </p>
                    <p dir="rtl" lang="ar" className="gg-diag-pdf-p-ar">
                      {cluster.tipAr}
                    </p>
                    <div className="gg-diag-pdf-module-hint">
                      Empfohlenes Modul („Deutsch selber lernen“):{' '}
                      {cluster.recommendedModule}
                    </div>
                  </div>
                ))}
              </div>
            ) : diagnosis.answeredCount === 0 ? (
              <div>
                <p className="gg-diag-pdf-p-de">
                  Es wurden noch keine Fragen angekreuzt. Beantworte die Aufgaben
                  auf gogermany.eu, um eine automatische Themen-Diagnose zu
                  erhalten.
                </p>
                <p dir="rtl" lang="ar" className="gg-diag-pdf-p-ar">
                  لم تتم الإجابة على أي سؤال بعد. أجب عن الأسئلة في المنصة للحصول
                  على تشخيص تلقائي لنقاط الضعف.
                </p>
              </div>
            ) : (
              <div>
                <p className="gg-diag-pdf-p-de">
                  Stark gemacht! In deinen {diagnosis.answeredCount}{' '}
                  beantworteten Fragen wurden keine Fehler erkannt.
                </p>
                <p dir="rtl" lang="ar" className="gg-diag-pdf-p-ar">
                  عمل رائع! لم يتم رصد أي أخطاء في الأسئلة التي أجبت عليها (
                  {diagnosis.answeredCount} سؤالاً).
                </p>
              </div>
            )}
          </section>

          {/* 5. Hinweis zur ersten Orientierung & Sprachnachricht */}
          <section className="gg-diag-pdf-orientation">
            <div className="gg-diag-pdf-orientation-head">
              {PLACEMENT_ORIENTATION_NOTICE.titleDe} ·{' '}
              <span dir="rtl" lang="ar">
                {PLACEMENT_ORIENTATION_NOTICE.titleAr}
              </span>
            </div>
            <p className="gg-diag-pdf-p-de">{model.orientationNoticeDe}</p>
            <p dir="rtl" lang="ar" className="gg-diag-pdf-p-ar">
              {model.orientationNoticeAr}
            </p>
          </section>

          {/* 6. Fußzeile */}
          <footer className="gg-diag-pdf-footer">
            <span>{model.footerContactLine}</span>
            <span>{model.footerRightNote}</span>
          </footer>
        </div>
      </div>
    </div>,
    document.body
  );
}
