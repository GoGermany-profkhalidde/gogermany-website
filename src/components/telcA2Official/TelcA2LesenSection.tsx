import { BookOpen, CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import type {
  TelcA2OfficialAdAnswerKey,
  TelcA2OfficialLesen,
  TelcA2OfficialMcKey,
  TelcA2OfficialRfKey,
} from '../../types/telcA2Official';
import { splitParagraphWithEvidenceHighlights } from '../../utils/telcA2OfficialLogic';

interface TelcA2LesenSectionProps {
  lesen: TelcA2OfficialLesen;
  answersT1: Record<number, TelcA2OfficialMcKey>;
  answersT2: Record<number, TelcA2OfficialRfKey>;
  answersT3: Record<number, TelcA2OfficialAdAnswerKey>;
  checked: boolean;
  onChangeT1: (num: number, key: TelcA2OfficialMcKey) => void;
  onChangeT2: (num: number, key: TelcA2OfficialRfKey) => void;
  onChangeT3: (num: number, key: TelcA2OfficialAdAnswerKey) => void;
  onCheck: () => void;
  onReset: () => void;
}

export function TelcA2LesenSection({
  lesen,
  answersT1,
  answersT2,
  answersT3,
  checked,
  onChangeT1,
  onChangeT2,
  onChangeT3,
  onCheck,
  onReset,
}: TelcA2LesenSectionProps) {
  const t1Correct = lesen.teil1.items.filter(
    (it) => answersT1[it.number] === it.correctKey
  ).length;
  const t2Correct = lesen.teil2.items.filter(
    (it) => answersT2[it.number] === it.correctKey
  ).length;
  const t3Correct = lesen.teil3.items.filter(
    (it) => answersT3[it.number] === it.correctKey
  ).length;
  const totalCorrect = t1Correct + t2Correct + t3Correct;

  const t2EvidenceQuotes = lesen.teil2.items.map((it) => ({
    number: it.number,
    quote: it.evidenceQuote,
  }));

  return (
    <div className="space-y-8" data-testid="telc-a2-lesen-section">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#162647] text-white shrink-0">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#162647]">
              2. Lesen (Teil der 50 Min. Lesen &amp; Schreiben · {lesen.maxPoints} Punkte)
            </h2>
            <p className="text-xs text-slate-600">
              Teil 1: Wegweiser ({lesen.teil1.directoryLocationTag}) · Teil 2: Zeitungsartikel mit Belegstellen-Markierung · Teil 3: 8 Anzeigen + 1× „X“
            </p>
          </div>
        </div>
      </div>

      {/* TEIL 1: Wegweiser / Verzeichnis */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3 space-y-1">
          <h3 className="text-base font-extrabold text-[#162647]">
            {lesen.teil1.titleDe}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700">{lesen.teil1.instructionDe}</p>
          <p dir="rtl" className="text-xs text-slate-500">
            {lesen.teil1.instructionAr}
          </p>
        </div>

        {/* Wegweiser Board */}
        <div className="rounded-xl border-2 border-[#162647] overflow-hidden">
          <div className="bg-[#162647] px-4 py-2.5 text-white text-xs sm:text-sm font-black tracking-wide uppercase">
            {lesen.teil1.directoryTitle}
          </div>
          <div className="divide-y divide-slate-200 bg-white">
            {lesen.teil1.floors.map((floor) => (
              <div
                key={floor.levelCode}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-4 py-3 text-xs sm:text-sm"
              >
                <div className="sm:col-span-4 font-extrabold text-[#C81E1E]">
                  {floor.levelCode}
                </div>
                <div className="sm:col-span-8 text-slate-800 font-medium">
                  {floor.areas.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Teil 1 Tasks 1–5 */}
        <div className="space-y-3">
          {lesen.teil1.items.map((item) => {
            const picked = answersT1[item.number];
            const isCorrect = checked && picked === item.correctKey;

            return (
              <div
                key={item.number}
                className={`rounded-xl border p-4 space-y-3 ${
                  checked
                    ? isCorrect
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-rose-300 bg-rose-50/40'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <p className="text-sm font-bold text-[#162647]">
                  {item.number}. {item.situation}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(['a', 'b', 'c'] as const).map((key) => {
                    const isSelected = picked === key;
                    const isRight = checked && item.correctKey === key;
                    const isWrong = checked && isSelected && !isRight;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onChangeT1(item.number, key)}
                        className={`rounded-lg border px-3 py-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                          isRight
                            ? 'border-emerald-500 bg-emerald-100 text-emerald-950'
                            : isWrong
                              ? 'border-rose-500 bg-rose-100 text-rose-950'
                              : isSelected
                                ? 'border-[#162647] bg-[#162647] text-white'
                                : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                        }`}
                      >
                        <span className="font-mono uppercase mr-1.5">{key})</span>
                        <span>{item.options[key]}</span>
                      </button>
                    );
                  })}
                </div>

                {checked && (
                  <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs space-y-1">
                    <p className="font-extrabold text-[#162647]">
                      Lösung: {item.correctKey.toUpperCase()} · {item.options[item.correctKey]}
                    </p>
                    <p className="text-slate-600">
                      <strong>Beleg im Wegweiser:</strong> {item.evidenceQuote}
                    </p>
                    <p className="text-slate-700">{item.explanationDe}</p>
                    <p dir="rtl" className="text-slate-600 font-medium">
                      {item.explanationAr}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* TEIL 2: Zeitungsartikel + richtig (+) / falsch (–) mit automatischer Textmarkierung */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-[#162647]">
              {lesen.teil2.titleDe}
            </h3>
            {checked && (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Belegstellen im Text markiert
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-700">{lesen.teil2.instructionDe}</p>
          <p dir="rtl" className="text-xs text-slate-500">
            {lesen.teil2.instructionAr}
          </p>
        </div>

        {/* Newspaper Article Card with automatic safe evidence highlighting */}
        <article
          data-testid="telc-a2-lesen-t2-article"
          className="rounded-xl border border-slate-200 bg-[#FCFBF8] p-5 sm:p-6 space-y-3"
        >
          <div className="text-[11px] font-black uppercase tracking-wider text-[#C81E1E]">
            {lesen.teil2.sourceLabel}
          </div>
          <h4 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
            {lesen.teil2.articleTitle}
          </h4>
          <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-slate-800">
            {lesen.teil2.articleParagraphs.map((para, pIdx) => {
              if (!checked) {
                return <p key={pIdx}>{para}</p>;
              }
              const segments = splitParagraphWithEvidenceHighlights(para, t2EvidenceQuotes);
              return (
                <p key={pIdx}>
                  {segments.map((seg, sIdx) =>
                    seg.highlighted ? (
                      <mark
                        key={sIdx}
                        data-testid="telc-a2-evidence-highlight"
                        className="rounded bg-amber-200/85 px-1 py-0.5 text-[#162647] font-semibold"
                      >
                        <span className="inline-block mr-1 rounded bg-[#162647] px-1 text-[10px] font-mono font-bold text-white align-middle">
                          {seg.questionNumbers.join(',')}
                        </span>
                        {seg.text}
                      </mark>
                    ) : (
                      <span key={sIdx}>{seg.text}</span>
                    )
                  )}
                </p>
              );
            })}
          </div>
        </article>

        {/* Statements 6–10 */}
        <div className="space-y-3">
          {lesen.teil2.items.map((item) => {
            const picked = answersT2[item.number];
            const isCorrect = checked && picked === item.correctKey;

            return (
              <div
                key={item.number}
                className={`rounded-xl border p-4 space-y-2.5 ${
                  checked
                    ? isCorrect
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-rose-300 bg-rose-50/40'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm font-bold text-[#162647]">
                    {item.number}. {item.statement}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    {(
                      [
                        { key: 'richtig', label: 'richtig (+)' },
                        { key: 'falsch', label: 'falsch (–)' },
                      ] as const
                    ).map((opt) => {
                      const isSel = picked === opt.key;
                      const isRight = checked && item.correctKey === opt.key;
                      const isWrong = checked && isSel && !isRight;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => onChangeT2(item.number, opt.key)}
                          className={`h-9 rounded-lg border px-3.5 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                            isRight
                              ? 'border-emerald-500 bg-emerald-100 text-emerald-950'
                              : isWrong
                                ? 'border-rose-500 bg-rose-100 text-rose-950'
                                : isSel
                                  ? 'border-[#162647] bg-[#162647] text-white'
                                  : 'border-slate-300 bg-white text-slate-800 hover:border-slate-500'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {checked && (
                  <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-extrabold">
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Richtig! ({item.correctKey === 'richtig' ? 'richtig +' : 'falsch –'})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700">
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Korrekt: {item.correctKey === 'richtig' ? 'richtig (+)' : 'falsch (–)'}
                        </span>
                      )}
                    </div>
                    <p className="text-slate-600">
                      <strong>Beleg im Text:</strong> „{item.evidenceQuote}“
                    </p>
                    <p className="text-slate-700">{item.explanationDe}</p>
                    <p dir="rtl" className="text-slate-600 font-medium">
                      {item.explanationAr}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* TEIL 3: 5 Situationen + 8 Anzeigen (a–h) + genau 1× X */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3 space-y-1">
          <h3 className="text-base font-extrabold text-[#162647]">
            {lesen.teil3.titleDe}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700">{lesen.teil3.instructionDe}</p>
          <p dir="rtl" className="text-xs text-slate-500">
            {lesen.teil3.instructionAr}
          </p>
        </div>

        {/* 8 Ads Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {lesen.teil3.ads.map((ad) => (
            <div
              key={ad.key}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#162647]">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white font-mono text-xs uppercase">
                    {ad.key}
                  </span>
                  <span>{ad.title}</span>
                </span>
                {ad.meta ? (
                  <span className="text-[11px] font-semibold text-slate-500">{ad.meta}</span>
                ) : null}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{ad.body}</p>
            </div>
          ))}
        </div>

        {/* 5 Situations */}
        <div className="space-y-3">
          {lesen.teil3.items.map((item) => {
            const picked = answersT3[item.number] ?? '';
            const isCorrect = checked && picked === item.correctKey;

            return (
              <div
                key={item.number}
                className={`rounded-xl border p-4 space-y-2.5 ${
                  checked
                    ? isCorrect
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-rose-300 bg-rose-50/40'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <label
                    htmlFor={`a2-l3-select-${item.number}`}
                    className="text-sm font-bold text-[#162647]"
                  >
                    {item.number}. {item.situation}
                  </label>
                  <select
                    id={`a2-l3-select-${item.number}`}
                    value={picked}
                    onChange={(e) => {
                      const val = e.target.value as TelcA2OfficialAdAnswerKey | '';
                      if (val) onChangeT3(item.number, val);
                    }}
                    className="h-9 sm:w-64 rounded-lg border border-slate-300 bg-white px-3 text-xs sm:text-sm font-bold text-slate-900 focus:border-[#162647] focus:outline-none cursor-pointer shrink-0"
                  >
                    <option value="">— Anzeige wählen —</option>
                    {lesen.teil3.ads.map((ad) => (
                      <option key={ad.key} value={ad.key}>
                        {ad.key.toUpperCase()}) {ad.title}
                      </option>
                    ))}
                    <option value="x">X — Keine Anzeige passt</option>
                  </select>
                </div>

                {checked && (
                  <div className="pt-2 border-t border-slate-200/80 text-xs space-y-1">
                    <p className="font-extrabold text-[#162647]">
                      Korrekte Lösung:{' '}
                      {item.correctKey === 'x'
                        ? 'X (Keine Anzeige passt)'
                        : `Anzeige ${item.correctKey.toUpperCase()}`}
                    </p>
                    <p className="text-slate-600">
                      <strong>Beleg:</strong> {item.evidenceQuote}
                    </p>
                    <p className="text-slate-700">{item.explanationDe}</p>
                    <p dir="rtl" className="text-slate-600 font-medium">
                      {item.explanationAr}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Action Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          {checked ? (
            <p className="text-sm font-extrabold text-[#162647] tabular-nums">
              Ergebnis Lesen: <span className="text-emerald-700">{totalCorrect} / 15 Punkte</span>{' '}
              (T1: {t1Correct}/5 · T2: {t2Correct}/5 · T3: {t3Correct}/5)
            </p>
          ) : (
            <p className="text-xs sm:text-sm text-slate-600">
              Nach dem Prüfen werden alle Belegstellen im Artikel (Teil 2) automatisch markiert und DE/AR-Erklärungen angezeigt.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 text-xs font-extrabold text-slate-700 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zurücksetzen</span>
          </button>
          <button
            type="button"
            data-testid="telc-a2-check-lesen-btn"
            onClick={onCheck}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-5 text-xs sm:text-sm font-extrabold text-white cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Lesen prüfen &amp; Belegstellen markieren</span>
          </button>
        </div>
      </div>
    </div>
  );
}
