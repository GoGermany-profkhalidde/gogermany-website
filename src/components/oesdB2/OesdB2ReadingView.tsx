import { CheckCircle2, ClipboardCheck, RotateCcw, XCircle } from 'lucide-react';
import type {
  MultipleChoiceOptionId,
  OesdB2ModelTest,
  OesdB2ReadingGradeResult,
  OesdB2TestUserAnswers,
} from '../../types/oesdB2ModelTests';

interface OesdB2ReadingViewProps {
  test: OesdB2ModelTest;
  answers: OesdB2TestUserAnswers;
  grade: OesdB2ReadingGradeResult | null;
  onUpdateAnswers: (updater: (prev: OesdB2TestUserAnswers) => OesdB2TestUserAnswers) => void;
  onEvaluate: () => void;
  onReset: () => void;
}

export function OesdB2ReadingView({
  test,
  answers,
  grade,
  onUpdateAnswers,
  onEvaluate,
  onReset,
}: OesdB2ReadingViewProps) {
  const { reading } = test;
  const headingLetters = reading.task2.headings.map((h) => h.letter);

  const renderClozeParagraph = (paragraph: string) => {
    const tokens = paragraph.split(/(\{\{\d+\}\})/g);
    return tokens.map((token, idx) => {
      const match = /^\{\{(\d+)\}\}$/.exec(token);
      if (!match) return <span key={idx}>{token}</span>;
      const gapNum = Number(match[1]);
      const gapSpec = reading.task4.gaps.find((g) => g.number === gapNum);
      const val = answers.readingTask4[gapNum] ?? '';
      const isChecked = grade !== null;
      const isOk = grade?.task4.itemResults[String(gapNum)] ?? false;

      return (
        <span key={idx} className="inline-flex flex-wrap items-center gap-1 mx-1 align-baseline">
          <span className="text-[11px] font-extrabold text-[#0F2B5B]">({gapNum})</span>
          <input
            type="text"
            aria-label={`Leseverstehen Aufgabe 4 Lücke ${gapNum}`}
            value={val}
            onChange={(e) =>
              onUpdateAnswers((prev) => ({
                ...prev,
                readingTask4: { ...prev.readingTask4, [gapNum]: e.target.value },
              }))
            }
            placeholder="..."
            className={`w-28 sm:w-32 rounded-md border px-2 py-0.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#D4AF37] ${
              isChecked
                ? isOk
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : 'border-rose-400 bg-rose-50 text-rose-900'
                : 'border-slate-300 bg-white text-slate-900'
            }`}
          />
          {isChecked && !isOk && gapSpec && (
            <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-bold text-emerald-900">
              {gapSpec.officialAnswerDisplay}
            </span>
          )}
        </span>
      );
    });
  };

  return (
    <div data-testid="oesd-b2-reading-view" className="space-y-6">
      {/* Header & Score Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0F2B5B]">
            Leseverstehen · {reading.durationLabel} · {reading.totalPoints} Punkte
          </p>
          <p className="text-xs text-slate-600 mt-0.5">
            Aufgabe 1 (Multiple Choice) · Aufgabe 2 (Überschriften) · Aufgabe 3 (Wortteile max. 3 Buchstaben) · Aufgabe 4 (Lückentext)
          </p>
        </div>
        {grade && (
          <div
            data-testid="oesd-b2-reading-score-banner"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-900"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>
              Ergebnis: {grade.totalPointsEarned} / {grade.totalMaxPoints} Punkte ({grade.percent}%)
            </span>
          </div>
        )}
      </div>

      {/* AUFGABE 1: MULTIPLE CHOICE */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-extrabold text-[#0F2B5B]">
              Aufgabe 1 · Multiple Choice ({reading.task1.points} Punkte)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">{reading.task1.instructions}</p>
          </div>
          {grade && (
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-[#0F2B5B]">
              {grade.task1.pointsEarned} / {grade.task1.maxPoints} Pkt.
            </span>
          )}
        </div>

        <article className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-3">
          <div>
            <h4 className="text-lg font-extrabold text-slate-900">{reading.task1.articleTitle}</h4>
            {reading.task1.articleSubtitle && (
              <p className="text-sm italic text-slate-600 mt-0.5">
                {reading.task1.articleSubtitle}
              </p>
            )}
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-800">
            {reading.task1.articleSections.map((sec, sIdx) => (
              <div key={sIdx} className="space-y-2">
                {sec.heading && (
                  <h5 className="text-sm font-extrabold text-[#0F2B5B] pt-1">{sec.heading}</h5>
                )}
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            ))}
          </div>
        </article>

        <div className="space-y-4">
          {reading.task1.questions.map((q) => {
            const chosen = answers.readingTask1[q.number];
            const isChecked = grade !== null;
            const isCorrect = grade?.task1.itemResults[String(q.number)] ?? false;
            return (
              <fieldset
                key={q.number}
                className={`rounded-xl border p-4 space-y-2.5 ${
                  isChecked
                    ? isCorrect
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : 'border-rose-200 bg-rose-50/40'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <legend className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0F2B5B] text-white text-xs font-extrabold">
                    {q.number}
                  </span>
                  <span>{q.prompt}</span>
                </legend>
                <div className="space-y-2 pt-1">
                  {(['A', 'B', 'C'] as MultipleChoiceOptionId[]).map((opt) => {
                    const selected = chosen === opt;
                    const isOfficial = q.correctOption === opt;
                    return (
                      <label
                        key={opt}
                        className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-sm cursor-pointer transition-colors ${
                          isChecked && isOfficial
                            ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-950'
                            : isChecked && selected && !isOfficial
                              ? 'border-rose-400 bg-rose-50 text-rose-900'
                              : selected
                                ? 'border-[#0F2B5B] bg-blue-50/50 text-slate-900 font-semibold'
                                : 'border-slate-200 hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`oesd-b2-${test.id}-r1-q${q.number}`}
                          value={opt}
                          checked={selected}
                          onChange={() =>
                            onUpdateAnswers((prev) => ({
                              ...prev,
                              readingTask1: { ...prev.readingTask1, [q.number]: opt },
                            }))
                          }
                          className="mt-1 accent-[#0F2B5B]"
                        />
                        <span>
                          <strong className="mr-1.5">{opt}</strong>
                          {q.options[opt]}
                        </span>
                      </label>
                    );
                  })}
                </div>
                {isChecked && (
                  <p className="text-xs font-bold flex items-center gap-1.5 pt-1">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span className="text-emerald-700">Richtig ({q.correctOption})</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
                        <span className="text-rose-700">
                          Offizielle Lösung: {q.correctOption}
                        </span>
                      </>
                    )}
                  </p>
                )}
              </fieldset>
            );
          })}
        </div>
      </section>

      {/* AUFGABE 2: ÜBERSCHRIFTENZUORDNUNG */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-extrabold text-[#0F2B5B]">
              Aufgabe 2 · Überschriftenzuordnung ({reading.task2.points} Punkte)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">{reading.task2.instructions}</p>
          </div>
          {grade && (
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-[#0F2B5B]">
              {grade.task2.pointsEarned} / {grade.task2.maxPoints} Pkt.
            </span>
          )}
        </div>

        {/* 10 Headings A–J */}
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 grid grid-cols-1 md:grid-cols-2 gap-2">
          {reading.task2.headings.map((h) => (
            <div key={h.letter} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0F2B5B] text-white text-[11px] font-extrabold">
                {h.letter}
              </span>
              <span>{h.text}</span>
            </div>
          ))}
        </div>

        {/* 5 Short Texts */}
        <div className="space-y-3">
          {reading.task2.texts.map((item) => {
            const chosen = answers.readingTask2[item.number] ?? '';
            const isChecked = grade !== null;
            const isCorrect = grade?.task2.itemResults[String(item.number)] ?? false;
            return (
              <div
                key={item.number}
                className={`rounded-xl border p-4 space-y-2.5 ${
                  isChecked
                    ? isCorrect
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : 'border-rose-200 bg-rose-50/40'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#0F2B5B]">Text {item.number}</span>
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor={`oesd-b2-${test.id}-r2-t${item.number}`}
                      className="text-xs font-semibold text-slate-600"
                    >
                      Überschrift:
                    </label>
                    <select
                      id={`oesd-b2-${test.id}-r2-t${item.number}`}
                      value={chosen}
                      onChange={(e) =>
                        onUpdateAnswers((prev) => ({
                          ...prev,
                          readingTask2: { ...prev.readingTask2, [item.number]: e.target.value },
                        }))
                      }
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    >
                      <option value="">Bitte wählen (A–J)</option>
                      {headingLetters.map((letter) => (
                        <option key={letter} value={letter}>
                          Überschrift {letter}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-800">{item.content}</p>
                {isChecked && (
                  <p className="text-xs font-bold">
                    {isCorrect ? (
                      <span className="text-emerald-700">
                        ✓ Richtig ({item.correctHeading})
                      </span>
                    ) : (
                      <span className="text-rose-700">
                        ✗ Offizielle Lösung: Überschrift {item.correctHeading}
                      </span>
                    )}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* AUFGABE 3: WORTTEILE ERGÄNZEN (MAX 3 BUCHSTABEN) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-extrabold text-[#0F2B5B]">
              Aufgabe 3 · Wortteile ergänzen – max. 3 Buchstaben ({reading.task3.points} Punkte)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              {reading.task3.situation} {reading.task3.instructions}
            </p>
          </div>
          {grade && (
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-[#0F2B5B]">
              {grade.task3.correctItems}/{grade.task3.totalItems} Lücken ({grade.task3.pointsEarned} /{' '}
              {grade.task3.maxPoints} Pkt.)
            </span>
          )}
        </div>

        <div className="rounded-xl border border-slate-300 bg-[#F8FAFC] p-4 sm:p-5 space-y-2">
          <p className="text-sm sm:text-base font-extrabold text-slate-900 pb-2 border-b border-slate-200">
            {reading.task3.articleHeadingPrefix}
            <span className="inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[#78350F] underline">
              {reading.task3.articleHeadingExampleGap}
            </span>{' '}
            <span className="text-xs font-normal text-slate-500">(Beispiel)</span>
          </p>

          <div className="divide-y divide-slate-200/70">
            {reading.task3.lines.map((line, idx) => {
              const gapNum = line.gapNumber;
              const isChecked = grade !== null && gapNum !== null;
              const isCorrect =
                gapNum !== null ? (grade?.task3.itemResults[String(gapNum)] ?? false) : false;

              return (
                <div
                  key={idx}
                  className="py-1.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 text-sm text-slate-800"
                >
                  <span className="leading-snug">{line.textBeforeGap}</span>
                  {gapNum !== null && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[11px] font-bold text-slate-500 w-6 text-right">
                        ({gapNum})
                      </span>
                      <input
                        type="text"
                        aria-label={`Leseverstehen Aufgabe 3 Lücke ${gapNum}`}
                        value={answers.readingTask3[gapNum] ?? ''}
                        onChange={(e) =>
                          onUpdateAnswers((prev) => ({
                            ...prev,
                            readingTask3: { ...prev.readingTask3, [gapNum]: e.target.value },
                          }))
                        }
                        maxLength={24}
                        placeholder="max. 3"
                        className={`w-20 rounded-md border px-2 py-0.5 text-sm font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#D4AF37] ${
                          isChecked
                            ? isCorrect
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                              : 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-slate-300 bg-white text-slate-900'
                        }`}
                      />
                      {line.trailingPunctuation && (
                        <span className="font-bold text-slate-700">{line.trailingPunctuation}</span>
                      )}
                      {isChecked && !isCorrect && (
                        <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-bold text-emerald-900 whitespace-nowrap">
                          {line.officialFragment} ({line.officialFullWord})
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AUFGABE 4: LÜCKENTEXT / BRIEF */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-extrabold text-[#0F2B5B]">
              Aufgabe 4 · Lückentext / Brief ({reading.task4.points} Punkte)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              {reading.task4.situation} {reading.task4.instructions}
            </p>
          </div>
          {grade && (
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-[#0F2B5B]">
              {grade.task4.correctItems}/{grade.task4.totalItems} Lücken ({grade.task4.pointsEarned} /{' '}
              {grade.task4.maxPoints} Pkt.)
            </span>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-3 text-sm leading-8 text-slate-800">
          <p className="font-semibold">{reading.task4.salutation}</p>
          {reading.task4.paragraphs.map((p, idx) => (
            <p key={idx}>{renderClozeParagraph(p)}</p>
          ))}
          <div className="pt-2 leading-snug">
            <p>{reading.task4.closing}</p>
            <p className="font-bold text-[#0F2B5B]">{reading.task4.signatureName}</p>
            <p className="text-xs text-slate-600">{reading.task4.signatureOrg}</p>
          </div>
        </div>
      </section>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Eingaben zurücksetzen</span>
        </button>

        <button
          type="button"
          data-testid="oesd-b2-evaluate-reading-btn"
          onClick={onEvaluate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] hover:bg-[#EAB308] text-[#0F2B5B] px-5 py-2.5 text-sm font-extrabold shadow-xs transition-colors cursor-pointer"
        >
          <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
          <span>Leseverstehen auswerten &amp; Lösungen prüfen</span>
        </button>
      </div>
    </div>
  );
}
