import React from 'react';
import {
  GrammarPrintMode,
  GrammarWorksheetTopic,
  ThematicVocabList,
} from '../../types/grammarWorksheets';
import {
  buildBlankWorksheetSentence,
  buildSolvedSentence,
} from '../../utils/grammarWorksheetEngine';
import { LOGO_SRC } from '../BrandLogo';

interface WorksheetPrintSheetProps {
  mode: GrammarPrintMode;
  topic: GrammarWorksheetTopic;
  vocabList: ThematicVocabList;
}

export const WorksheetPrintSheet: React.FC<WorksheetPrintSheetProps> = ({
  mode,
  topic,
  vocabList,
}) => {
  return (
    <div
      data-testid="gg-a4-print-sheet"
      data-print-mode={mode}
      className="hidden gg-print-sheet relative bg-white text-black font-sans text-[11pt] leading-snug"
    >
      {/* Centered GoGermany Logo Filigran repeated on every printed DIN-A4 page */}
      <div className="gg-worksheet-watermark" aria-hidden="true" data-testid="worksheet-print-watermark-logo">
        <img
          src={LOGO_SRC}
          alt=""
          className="gg-worksheet-wm-logo-img"
        />
      </div>

      {/* Main Content above Filigran */}
      <div className="relative z-10">
      {/* Official DIN A4 Worksheet Header with Logo Ganz Oben */}
      <header className="border-b-2 border-black pb-2.5 mb-4">
        <div className="flex items-center gap-3">
          <img
            src={LOGO_SRC}
            alt="GoGermany Logo — Prof. Khalid"
            data-testid="worksheet-print-top-logo"
            className="h-[52px] w-[52px] shrink-0 rounded-full object-cover border-2 border-[#b45309]"
          />
          <div className="flex-1 min-w-0">
            <div className="text-[8.5pt] font-extrabold uppercase tracking-wider text-[#b45309]">
              GOGERMANY.CLUB · DEUTSCH LERNEN MIT PROF. KHALID
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-3 text-[10pt] font-bold mt-0.5">
              <span>
                {mode === 'solutions'
                  ? `LEHRER-LÖSUNGSBLATT · Niveau ${topic.level}`
                  : 'Name: ________________________   |   Datum: ______________'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* MODE 1: WORKSHEET (NO SOLUTIONS) */}
      {mode === 'worksheet' && (
        <div className="space-y-4">
          <div>
            <p className="text-[9.5pt] font-bold uppercase tracking-wider text-neutral-700">
              {topic.id.startsWith('generated-')
                ? `Schüler-Arbeitsblatt · ${topic.levelLabel}`
                : `Arbeitsblatt · ${topic.levelLabel} · Thema ${topic.topicNumber}`}
            </p>
            <h1 className="text-[15pt] font-extrabold text-black mt-0.5">{topic.title}</h1>
            <p className="text-[10pt] text-neutral-800 mt-1">{topic.subtitle}</p>
          </div>

          {/* Kompakt-Erklärung & Tabellen (B&W print friendly) */}
          {topic.tables.map((table, tIdx) => (
            <section key={tIdx} className="gg-print-avoid-break space-y-1.5">
              <h2 className="text-[11pt] font-bold border-b border-neutral-400 pb-0.5">
                {table.title}
              </h2>
              {table.subtitle && (
                <p className="text-[9.5pt] text-neutral-800">{table.subtitle}</p>
              )}
              <table className="w-full border-collapse border border-black text-[9.5pt]">
                <thead>
                  <tr className="bg-neutral-200">
                    {table.columns.map((col) => (
                      <th
                        key={col.key}
                        className="border border-black px-2 py-1 text-left font-bold"
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.cells.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`border border-black px-2 py-1 align-top ${
                            cIdx === 0 ? 'font-bold' : ''
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {table.quickTip && (
                <p className="text-[9pt] italic border border-neutral-500 px-2.5 py-1 bg-neutral-100">
                  Hinweis: {table.quickTip}
                </p>
              )}
            </section>
          ))}

          {/* Leere Übungsaufgaben (OHNE Lösungen) */}
          <section className="space-y-2 pt-1">
            <h2 className="text-[11.5pt] font-extrabold border-b-2 border-black pb-1">
              {topic.exerciseTitle}
            </h2>
            <p className="text-[10pt] font-semibold">{topic.exerciseInstruction}</p>

            <ol className="space-y-2.5 pt-1 text-[10.5pt]">
              {topic.items.map((item) => (
                <li key={item.id} className="gg-print-avoid-break">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold min-w-[20px]">{item.id}.</span>
                    <div className="flex-1">
                      {item.topicTag && (
                        <p className="text-[8.5pt] font-bold uppercase tracking-wide text-neutral-600">
                          {item.sublevelTag ? `${item.sublevelTag} · ` : ''}
                          {item.topicTag}
                        </p>
                      )}
                      <p>{buildBlankWorksheetSentence(item)}</p>
                      {item.type === 'mc' && (
                        <div className="flex flex-wrap gap-5 mt-1 text-[9.5pt]">
                          {item.options.map((opt) => (
                            <span key={opt.key}>
                              ☐ {opt.key}) {opt.label}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}

      {/* MODE 2: SOLUTIONS SHEET ONLY */}
      {mode === 'solutions' && (
        <div className="space-y-4">
          <div>
            <p className="text-[9.5pt] font-bold uppercase tracking-wider text-neutral-700">
              {topic.id.startsWith('generated-')
                ? `Separates Lehrer-Lösungsblatt · ${topic.levelLabel}`
                : `Separates Lösungsblatt · ${topic.levelLabel} · Thema ${topic.topicNumber}`}
            </p>
            <h1 className="text-[15pt] font-extrabold text-black mt-0.5">
              Lösungen: {topic.title}
            </h1>
            <p className="text-[10pt] text-neutral-800 mt-0.5">{topic.exerciseTitle}</p>
          </div>

          <table className="w-full border-collapse border border-black text-[10pt]">
            <thead>
              <tr className="bg-neutral-200">
                <th className="border border-black px-2 py-1.5 text-left w-10">Nr.</th>
                <th className="border border-black px-2 py-1.5 text-left w-44">Richtige Lösung</th>
                <th className="border border-black px-2 py-1.5 text-left">
                  Vollständiger Satz &amp; Kurzerklärung
                </th>
              </tr>
            </thead>
            <tbody>
              {topic.items.map((item) => {
                const answerKeyText =
                  item.type === 'fill'
                    ? item.gaps
                        .map((g) =>
                          g.acceptedAnswers.length > 1
                            ? g.acceptedAnswers.join(' / ')
                            : g.canonicalAnswer
                        )
                        .join(' / ')
                    : (() => {
                        const opt = item.options.find((o) => o.key === item.correctKey);
                        return opt ? `${opt.key}) ${opt.label}` : item.correctKey;
                      })();

                return (
                  <tr key={item.id} className="gg-print-avoid-break">
                    <td className="border border-black px-2 py-1.5 font-bold align-top">
                      {item.id}.
                    </td>
                    <td className="border border-black px-2 py-1.5 font-extrabold align-top">
                      {answerKeyText}
                    </td>
                    <td className="border border-black px-2 py-1.5 align-top">
                      <p className="font-semibold">{buildSolvedSentence(item)}</p>
                      <p className="text-[9pt] text-neutral-700 mt-0.5">{item.explanation}</p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* MODE 3: VOCABULARY LIST A4 */}
      {mode === 'vocab' && (
        <div className="space-y-4">
          <div>
            <p className="text-[9.5pt] font-bold uppercase tracking-wider text-neutral-700">
              Thematische Vokabelliste #{vocabList.number} · Niveau {vocabList.levelBadge}
            </p>
            <h1 className="text-[15pt] font-extrabold text-black mt-0.5">
              {vocabList.title}
            </h1>
            <p className="text-[10pt] text-neutral-800 mt-0.5">{vocabList.subtitle}</p>
          </div>

          <table className="w-full border-collapse border border-black text-[9.5pt]">
            <thead>
              <tr className="bg-neutral-200">
                <th className="border border-black px-2 py-1.5 text-left w-8">Nr.</th>
                <th className="border border-black px-2 py-1.5 text-left w-44">Deutsch</th>
                <th className="border border-black px-2 py-1.5 text-left w-52">
                  Artikel &amp; Plural
                </th>
                <th className="border border-black px-2 py-1.5 text-left">Beispielsatz</th>
              </tr>
            </thead>
            <tbody>
              {vocabList.entries.map((entry, idx) => (
                <tr key={entry.word} className="gg-print-avoid-break">
                  <td className="border border-black px-2 py-1.5 font-bold align-top">
                    {idx + 1}.
                  </td>
                  <td className="border border-black px-2 py-1.5 font-extrabold align-top">
                    {entry.word}
                  </td>
                  <td className="border border-black px-2 py-1.5 align-top">
                    {entry.articleAndPlural}
                  </td>
                  <td className="border border-black px-2 py-1.5 align-top">
                    {entry.exampleSentence}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Clean A4 Footer */}
      <footer className="mt-6 pt-2 border-t border-neutral-400 flex items-center justify-between text-[8.5pt] text-neutral-700">
        <span>GoGermany.club – Deutsch lernen mit Prof. Khalid</span>
        <span>
          {mode === 'solutions'
            ? 'Lösungsblatt zum Selbstkorrigieren & für den Unterricht'
            : 'DIN A4 Arbeitsblatt · Zum Ausdrucken & Abheften'}
        </span>
      </footer>
      </div>
    </div>
  );
};
