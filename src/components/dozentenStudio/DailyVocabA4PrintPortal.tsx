import { createPortal } from 'react-dom';
import type { DailyVocabItem, DailyVocabPrintMode, DailyVocabSet } from '../../types/dailyVocab';
import {
  buildA1BeginnerWorksheetModel,
  buildClozeWordBank,
  buildDaySetLabel,
  splitGermanArticlePrefix,
} from '../../utils/dailyVocabLogic';
import { LOGO_SRC } from '../BrandLogo';

interface DailyVocabA4PrintPortalProps {
  vocabSet: DailyVocabSet | null;
  mode: DailyVocabPrintMode;
}

function renderClozeParts(sentence: string, answer?: string) {
  const parts = sentence.split('_____');
  if (parts.length <= 1) {
    return (
      <>
        <span>{sentence} </span>
        {answer ? (
          <span className="gg-dv-sol">{answer}</span>
        ) : (
          <span className="gg-dv-blank">&nbsp;</span>
        )}
      </>
    );
  }
  return (
    <>
      {parts.map((part, idx) => (
        <span key={idx}>
          {part}
          {idx < parts.length - 1 ? (
            answer ? (
              <span className="gg-dv-sol">{answer}</span>
            ) : (
              <span className="gg-dv-blank">&nbsp;</span>
            )
          ) : null}
        </span>
      ))}
    </>
  );
}

function renderPrintWord(item: DailyVocabItem, isA1: boolean) {
  if (!isA1) {
    return <div className="gg-dv-word-main">{item.word}</div>;
  }
  const { article, rest } = splitGermanArticlePrefix(item.word, item.partOfSpeech);
  if (!article) {
    return <div className="gg-dv-word-main">{item.word}</div>;
  }
  return (
    <div className="gg-dv-word-main">
      <span className={`gg-dv-art-pill gg-dv-art-${article}`}>{article}</span>{' '}
      <span>{rest}</span>
    </div>
  );
}

export function DailyVocabA4PrintPortal({ vocabSet, mode }: DailyVocabA4PrintPortalProps) {
  if (typeof document === 'undefined' || !vocabSet) return null;

  const isA1 = vocabSet.level === 'A1';
  const daySetLabel = buildDaySetLabel(vocabSet.dayNumber, vocabSet.dateLabel);
  const wordBank = buildClozeWordBank(vocabSet.items, vocabSet.seed);
  const a1Worksheet = isA1 ? buildA1BeginnerWorksheetModel(vocabSet) : null;

  return createPortal(
    <div
      id="gg-dozenten-daily-vocab-print-root"
      data-print-mode={mode}
      data-level={vocabSet.level}
      data-a1-mode={isA1 ? 'true' : 'false'}
      data-word-count={vocabSet.items.length}
      aria-hidden="true"
      className="hidden"
    >
      {/* Centered GoGermany Logo Watermark repeated on every printed DIN-A4 page */}
      <div className="gg-dv-watermark" data-testid="daily-vocab-print-watermark-logo">
        <img
          src={LOGO_SRC}
          alt=""
          aria-hidden="true"
          className="gg-dv-wm-logo-img"
        />
      </div>

      {mode === 'study' ? (
        <div className="gg-dv-a4-page" data-testid="daily-vocab-study-sheet">
          <div className="gg-dv-a4-content">
            <header className="gg-dv-a4-header">
              <div className="gg-dv-a4-brand-row">
                <img
                  src={LOGO_SRC}
                  alt="GoGermany Logo — Prof. Khalid"
                  data-testid="daily-vocab-print-top-logo"
                  className="gg-dv-a4-logo"
                />
                <div className="gg-dv-a4-brand-text">
                  <div className="gg-dv-a4-eyebrow">
                    GOGERMANY · DOZENTEN-STUDIO · DEUTSCH LERNEN MIT PROF. KHALID (GOGERMANY.CLUB)
                  </div>
                  <h1 className="gg-dv-a4-title" data-testid="daily-vocab-study-title">
                    {isA1
                      ? 'A1 · Wortschatz für Anfänger (15 Wörter)'
                      : `Täglicher Wortschatz – Niveau ${vocabSet.level} · 15 Wörter zum Auswendiglernen`}
                  </h1>
                  <div className="gg-dv-a4-submeta">
                    <span>{daySetLabel}</span>
                    <span>Thema: {vocabSet.topicLabel}</span>
                    {isA1 && (
                      <span>
                        <span className="gg-dv-art-pill gg-dv-art-der">der</span> maskulin ·{' '}
                        <span className="gg-dv-art-pill gg-dv-art-die">die</span> feminin ·{' '}
                        <span className="gg-dv-art-pill gg-dv-art-das">das</span> neutral
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </header>

            <table className="gg-dv-study-table">
              <thead>
                <tr>
                  <th style={{ width: '5%' }}>Nr.</th>
                  <th style={{ width: '27%' }}>
                    {isA1
                      ? 'Wort (der/die/das + Plural · ich / er)'
                      : 'Wort (Artikel/Plural · Formen · Gegenteil)'}
                  </th>
                  <th style={{ width: '22%' }}>
                    {isA1 ? 'Einfache Hilfe (Deutsch)' : 'Deutsche Erklärung'}
                  </th>
                  <th style={{ width: '28%' }}>
                    {isA1 ? 'Kurzer A1-Beispielsatz' : 'Beispielsatz (Alltag / Prüfung)'}
                  </th>
                  <th style={{ width: '18%', textAlign: 'right' }}>العربية</th>
                </tr>
              </thead>
              <tbody>
                {vocabSet.items.map((item) => (
                  <tr key={item.index} className="gg-dv-avoid-break">
                    <td className="gg-dv-cell-num">{item.index}.</td>
                    <td className="gg-dv-cell-word">
                      {renderPrintWord(item, isA1)}
                      <div className="gg-dv-word-pos">{item.partOfSpeech}</div>
                    </td>
                    <td className="gg-dv-cell-expl">{item.explanationDe}</td>
                    <td className="gg-dv-cell-ex">{item.exampleDe}</td>
                    <td className="gg-dv-cell-ar" dir="rtl" lang="ar">
                      {item.arabic}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <footer className="gg-dv-a4-footer">
              <span>GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club</span>
              <span>
                {isA1
                  ? `DIN-A4 · A1-Anfänger-Lernblatt · ${daySetLabel}`
                  : `DIN-A4 Schüler-Lernblatt · Niveau ${vocabSet.level} · ${daySetLabel}`}
              </span>
            </footer>
          </div>
        </div>
      ) : isA1 && a1Worksheet ? (
        <>
          {/* A1 SEITE 1: GANZ LEICHTES SCHÜLER-ÜBUNGSBLATT (ARTIKEL + ZUORDNUNG, OHNE LÖSUNGEN) */}
          {(mode === 'exercises' || mode === 'worksheet-with-solutions') && (
            <div
              className="gg-dv-a4-page"
              data-testid="daily-vocab-worksheet-page"
              data-a1-worksheet="true"
            >
              <div className="gg-dv-a4-content">
                <header className="gg-dv-a4-header">
                  <div className="gg-dv-a4-brand-row">
                    <img
                      src={LOGO_SRC}
                      alt="GoGermany Logo — Prof. Khalid"
                      data-testid="daily-vocab-worksheet-top-logo"
                      className="gg-dv-a4-logo"
                    />
                    <div className="gg-dv-a4-brand-text">
                      <div className="gg-dv-a4-eyebrow">
                        GOGERMANY · A1-ANFÄNGER-ÜBUNGSBLATT (OHNE LÖSUNGEN) · GOGERMANY.CLUB
                      </div>
                      <h1 className="gg-dv-a4-title" data-testid="daily-vocab-worksheet-title">
                        A1 · Wortschatz für Anfänger (15 Wörter)
                      </h1>
                      <div className="gg-dv-a4-submeta">
                        <span>{daySetLabel}</span>
                        <span>Thema: {vocabSet.topicLabel}</span>
                      </div>
                    </div>
                  </div>
                  <div className="gg-dv-a4-student-fields">
                    <span>Name: ____________________________________</span>
                    <span>Kurs: ______________</span>
                    <span>Datum: ______________</span>
                  </div>
                </header>

                {/* A1 Aufgabe 1: Artikel einsetzen (der / die / das) */}
                {a1Worksheet.articleItems.length > 0 && (
                  <section
                    className="gg-dv-a1-section"
                    data-testid="a1-worksheet-article-section"
                  >
                    <h2 className="gg-dv-a1-section-title">
                      Aufgabe 1 · Artikel einsetzen: Schreibe „der“, „die“ oder „das“ in die Lücke.
                    </h2>
                    <div className="gg-dv-a1-article-grid">
                      {a1Worksheet.articleItems.map((entry) => (
                        <div key={entry.number} className="gg-dv-a1-article-row">
                          <span className="gg-dv-a1-num">{entry.number}.</span>
                          <span className="gg-dv-a1-art-blank">&nbsp;</span>
                          <span className="gg-dv-a1-noun">{entry.nounWithoutArticle}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* A1 Aufgabe 2: Wort zuordnen (1-15 ↔ A-O) */}
                <section
                  className="gg-dv-a1-section"
                  data-testid="a1-worksheet-matching-section"
                >
                  <h2 className="gg-dv-a1-section-title">
                    Aufgabe 2 · Wort zuordnen: Schreibe den passenden Buchstaben (A–O) in das Kästchen [ &nbsp; ].
                  </h2>
                  <div className="gg-dv-a1-match-columns">
                    <ol className="gg-dv-a1-match-list">
                      {a1Worksheet.matchingRows.map((row) => (
                        <li key={row.number} className="gg-dv-a1-match-item">
                          <span className="gg-dv-a1-num">{row.number}.</span>
                          <span className="gg-dv-a1-match-word">{row.word}</span>
                          <span className="gg-dv-a1-box">&nbsp;</span>
                        </li>
                      ))}
                    </ol>
                    <ul className="gg-dv-a1-match-list">
                      {a1Worksheet.matchingOptions.map((opt) => (
                        <li key={opt.letter} className="gg-dv-a1-option-item">
                          <span className="gg-dv-a1-letter">{opt.letter})</span>
                          <span className="gg-dv-a1-opt-de">{opt.explanationDe}</span>
                          <span className="gg-dv-a1-opt-ar" dir="rtl" lang="ar">
                            {opt.arabic}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                <footer className="gg-dv-a4-footer">
                  <span>GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club</span>
                  <span>A1-Anfänger-Übungsblatt (ohne Lösungen)</span>
                </footer>
              </div>
            </div>
          )}

          {/* A1 SEITE 2: SEPARATES LÖSUNGSBLATT FÜR DEN DOZENTEN */}
          {(mode === 'solutions' || mode === 'worksheet-with-solutions') && (
            <div
              className={`gg-dv-a4-page${mode === 'worksheet-with-solutions' ? ' gg-dv-break-before' : ''}`}
              data-testid="daily-vocab-solutions-page"
            >
              <div className="gg-dv-a4-content">
                <header className="gg-dv-a4-header">
                  <div className="gg-dv-a4-brand-row">
                    <img
                      src={LOGO_SRC}
                      alt="GoGermany Logo — Prof. Khalid"
                      data-testid="daily-vocab-solutions-top-logo"
                      className="gg-dv-a4-logo"
                    />
                    <div className="gg-dv-a4-brand-text">
                      <div className="gg-dv-a4-eyebrow">
                        GOGERMANY · DOZENTEN-LÖSUNGSBLATT (A1-ANFÄNGER) · GOGERMANY.CLUB
                      </div>
                      <h1 className="gg-dv-a4-title">
                        Lösungen: A1 · Wortschatz für Anfänger (15 Wörter)
                      </h1>
                      <div className="gg-dv-a4-submeta">
                        <span>{daySetLabel}</span>
                        <span>Thema: {vocabSet.topicLabel}</span>
                      </div>
                    </div>
                  </div>
                </header>

                {a1Worksheet.articleItems.length > 0 && (
                  <section className="gg-dv-a1-section">
                    <h2 className="gg-dv-a1-section-title">
                      Lösungen · Aufgabe 1 (Artikel: der / die / das)
                    </h2>
                    <div className="gg-dv-a1-article-grid">
                      {a1Worksheet.articleItems.map((entry) => (
                        <div key={entry.number} className="gg-dv-a1-article-row">
                          <span className="gg-dv-a1-num">{entry.number}.</span>
                          <span className={`gg-dv-art-pill gg-dv-art-${entry.article} gg-dv-sol`}>
                            {entry.article}
                          </span>
                          <span className="gg-dv-a1-noun">{entry.nounWithoutArticle}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                <section className="gg-dv-a1-section">
                  <h2 className="gg-dv-a1-section-title">
                    Lösungen · Aufgabe 2 (Wort zuordnen · 1–15)
                  </h2>
                  <ol className="gg-dv-cloze-list">
                    {a1Worksheet.matchingRows.map((row) => (
                      <li key={row.number} className="gg-dv-cloze-row">
                        <span className="gg-dv-cloze-num">{row.number}.</span>
                        <span className="gg-dv-cloze-text">
                          <strong>{row.word}</strong> →{' '}
                          <span className="gg-dv-sol">{row.correctLetter}</span>{' '}
                          <span className="gg-dv-sol-meta">
                            ({row.explanationDe} —{' '}
                            <span dir="rtl" lang="ar">
                              {row.correctArabic}
                            </span>
                            )
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>

                <footer className="gg-dv-a4-footer">
                  <span>GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club</span>
                  <span>Separates Lösungsblatt (A1-Anfänger)</span>
                </footer>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          {/* A2-C2 SEITE 1: SCHÜLER-ÜBUNGSBLATT (OHNE LÖSUNGEN) */}
          {(mode === 'exercises' || mode === 'worksheet-with-solutions') && (
            <div className="gg-dv-a4-page" data-testid="daily-vocab-worksheet-page">
              <div className="gg-dv-a4-content">
                <header className="gg-dv-a4-header">
                  <div className="gg-dv-a4-brand-row">
                    <img
                      src={LOGO_SRC}
                      alt="GoGermany Logo — Prof. Khalid"
                      data-testid="daily-vocab-worksheet-top-logo"
                      className="gg-dv-a4-logo"
                    />
                    <div className="gg-dv-a4-brand-text">
                      <div className="gg-dv-a4-eyebrow">
                        GOGERMANY · SCHÜLER-ÜBUNGSBLATT (OHNE LÖSUNGEN) · GOGERMANY.CLUB
                      </div>
                      <h1 className="gg-dv-a4-title">
                        Wortschatz-Übung – Niveau {vocabSet.level} · {vocabSet.topicLabel}
                      </h1>
                      <div className="gg-dv-a4-submeta">
                        <span>{daySetLabel}</span>
                        <span>15 Lückensätze · Bitte passend einsetzen</span>
                      </div>
                    </div>
                  </div>
                  <div className="gg-dv-a4-student-fields">
                    <span>Name: ____________________________________</span>
                    <span>Kurs: ______________</span>
                    <span>Datum: ______________</span>
                  </div>
                </header>

                <section className="gg-dv-wordbank-box">
                  <div className="gg-dv-wordbank-title">
                    Wort-Box (Wähle das passende Wort – jedes Wort wird genau einmal eingesetzt):
                  </div>
                  <div className="gg-dv-wordbank-items">
                    {wordBank.map((word, idx) => (
                      <span key={`${word}-${idx}`} className="gg-dv-wordbank-chip">
                        {word}
                      </span>
                    ))}
                  </div>
                </section>

                <ol className="gg-dv-cloze-list">
                  {vocabSet.items.map((item) => (
                    <li key={item.index} className="gg-dv-cloze-row">
                      <span className="gg-dv-cloze-num">{item.index}.</span>
                      <span className="gg-dv-cloze-text">
                        {renderClozeParts(item.clozeSentence)}
                      </span>
                    </li>
                  ))}
                </ol>

                <footer className="gg-dv-a4-footer">
                  <span>GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club</span>
                  <span>Schüler-Übungsblatt (ohne Lösungen) · Niveau {vocabSet.level}</span>
                </footer>
              </div>
            </div>
          )}

          {/* A2-C2 SEITE 2: SEPARATES LÖSUNGSBLATT FÜR DEN DOZENTEN */}
          {(mode === 'solutions' || mode === 'worksheet-with-solutions') && (
            <div
              className={`gg-dv-a4-page${mode === 'worksheet-with-solutions' ? ' gg-dv-break-before' : ''}`}
              data-testid="daily-vocab-solutions-page"
            >
              <div className="gg-dv-a4-content">
                <header className="gg-dv-a4-header">
                  <div className="gg-dv-a4-brand-row">
                    <img
                      src={LOGO_SRC}
                      alt="GoGermany Logo — Prof. Khalid"
                      data-testid="daily-vocab-solutions-top-logo"
                      className="gg-dv-a4-logo"
                    />
                    <div className="gg-dv-a4-brand-text">
                      <div className="gg-dv-a4-eyebrow">
                        GOGERMANY · DOZENTEN-LÖSUNGSBLATT · GOGERMANY.CLUB
                      </div>
                      <h1 className="gg-dv-a4-title">
                        Lösungen: Täglicher Wortschatz – Niveau {vocabSet.level} · {vocabSet.topicLabel}
                      </h1>
                      <div className="gg-dv-a4-submeta">
                        <span>{daySetLabel}</span>
                        <span>Separates Lösungsblatt für den Dozenten (15 Lösungen)</span>
                      </div>
                    </div>
                  </div>
                </header>

                <ol className="gg-dv-cloze-list">
                  {vocabSet.items.map((item) => (
                    <li key={item.index} className="gg-dv-cloze-row">
                      <span className="gg-dv-cloze-num">{item.index}.</span>
                      <span className="gg-dv-cloze-text">
                        {renderClozeParts(item.clozeSentence, item.clozeAnswer)}
                        <span className="gg-dv-sol-meta">
                          {' '}
                          ({item.word} — <span dir="rtl" lang="ar">{item.arabic}</span>)
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>

                <footer className="gg-dv-a4-footer">
                  <span>GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club</span>
                  <span>Separates Lösungsblatt · Niveau {vocabSet.level}</span>
                </footer>
              </div>
            </div>
          )}
        </>
      )}
    </div>,
    document.body
  );
}
