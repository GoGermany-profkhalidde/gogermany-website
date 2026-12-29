import { CheckCircle2, Image as ImageIcon, MessageSquare, PenLine } from 'lucide-react';
import type {
  OesdB2ModelTest,
  OesdB2TestUserAnswers,
} from '../../types/oesdB2ModelTests';
import { countGermanWords } from '../../utils/oesdB2ModelTestsLogic';

interface OesdB2WritingViewProps {
  test: OesdB2ModelTest;
  answers: OesdB2TestUserAnswers;
  onUpdateAnswers: (updater: (prev: OesdB2TestUserAnswers) => OesdB2TestUserAnswers) => void;
}

export function OesdB2WritingView({
  test,
  answers,
  onUpdateAnswers,
}: OesdB2WritingViewProps) {
  const { writing } = test;
  const activeVariant =
    writing.task2.variants.find((v) => v.id === answers.writingTask2Variant) ??
    writing.task2.variants[0];

  const task1WordCount = countGermanWords(answers.writingTask1Draft);
  const task2WordCount = countGermanWords(answers.writingTask2Draft);

  return (
    <div data-testid="oesd-b2-writing-view" className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0F2B5B]">
          Schreiben · {writing.durationLabel} · {writing.totalPoints} Punkte
        </p>
        <p className="text-xs text-slate-600 mt-0.5">
          Aufgabe 1: Formeller Brief / Beschwerde-E-Mail (15 Pkt.) · Aufgabe 2: Meinungsäußerung Variante A / B / C (15 Pkt.)
        </p>
      </div>

      {/* AUFGABE 1: FORMELLER BRIEF / E-MAIL */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <PenLine className="h-4 w-4 text-[#0F2B5B]" aria-hidden="true" />
            <h3 className="text-base font-extrabold text-[#0F2B5B]">
              Aufgabe 1 · Formeller Brief / Beschwerde-E-Mail ({writing.task1.points} Punkte)
            </h3>
          </div>
          <p className="text-xs text-slate-600 mt-1">{writing.task1.situation}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Flyer / Offer Card */}
          <div className="lg:col-span-7 rounded-xl border border-slate-300 bg-[#F8FAFC] p-5 space-y-3">
            {writing.task1.adEyebrow && (
              <p className="text-xs font-bold text-[#0F2B5B] uppercase tracking-wide">
                {writing.task1.adEyebrow}
              </p>
            )}
            <h4 className="text-lg font-extrabold text-slate-900">{writing.task1.adTitle}</h4>
            <div className="space-y-2 text-sm leading-relaxed text-slate-800">
              {writing.task1.adBodyParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {writing.task1.adBullets && (
                <ul className="list-disc pl-5 space-y-1">
                  {writing.task1.adBullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="pt-3 border-t border-slate-200 text-xs font-semibold text-slate-700 space-y-0.5">
              {writing.task1.adFooterLines.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          </div>

          {/* 4 Margin Notes + Checklist */}
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#78350F]">
                Ihre 4 Randnotizen (alle einbauen!)
              </h4>
              <ul className="space-y-2">
                {writing.task1.marginNotes.map((mn, idx) => (
                  <li
                    key={idx}
                    className="rounded-lg border border-amber-200/90 bg-white px-3 py-2 text-xs"
                  >
                    <p className="font-extrabold text-slate-900">
                      {idx + 1}. {mn.note}
                    </p>
                    <p className="text-slate-500 mt-0.5">Bezug: {mn.relatesTo}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2B5B]">
                ÖSD-B2-Checkliste (Aufgabe 1)
              </h4>
              <ul className="space-y-1 text-xs text-slate-700">
                {writing.task1.modelGuidancePoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="text-xs font-semibold text-slate-700">{writing.task1.instructions}</p>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={`oesd-b2-${test.id}-writing-t1`}
              className="text-xs font-extrabold text-[#0F2B5B]"
            >
              Ihr Entwurf (Aufgabe 1)
            </label>
            <span
              className={`text-xs font-bold ${
                task1WordCount >= writing.task1.minWords
                  ? 'text-emerald-700'
                  : 'text-slate-600'
              }`}
            >
              {task1WordCount} Wörter (Ziel: mind. {writing.task1.minWords} Wörter)
            </span>
          </div>
          <textarea
            id={`oesd-b2-${test.id}-writing-t1`}
            rows={8}
            value={answers.writingTask1Draft}
            onChange={(e) =>
              onUpdateAnswers((prev) => ({
                ...prev,
                writingTask1Draft: e.target.value,
              }))
            }
            placeholder="Schreiben Sie hier Ihren formellen Brief / Ihre Beschwerde-E-Mail (wird lokal gespeichert)..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          />
        </div>
      </section>

      {/* AUFGABE 2: MEINUNGSÄUSSERUNG (VARIANTE A / B / C) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <PenLine className="h-4 w-4 text-[#0F2B5B]" aria-hidden="true" />
            <h3 className="text-base font-extrabold text-[#0F2B5B]">
              Aufgabe 2 · Meinungsäußerung ({writing.task2.points} Punkte)
            </h3>
          </div>
          <p className="text-xs text-slate-600 mt-1">{writing.task2.instructions}</p>
        </div>

        {/* Variant Tabs A / B / C */}
        <div role="tablist" aria-label="Variante für Schreiben Aufgabe 2" className="flex flex-wrap gap-2">
          {writing.task2.variants.map((variant) => {
            const active = variant.id === activeVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`oesd-b2-writing-variant-${variant.id}`}
                onClick={() =>
                  onUpdateAnswers((prev) => ({
                    ...prev,
                    writingTask2Variant: variant.id,
                  }))
                }
                className={`rounded-xl border px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F2B5B]'
                }`}
              >
                Variante {variant.id}: {variant.topicTitle}
              </button>
            );
          })}
        </div>

        {/* Active Variant Stimulus */}
        <div
          data-testid="oesd-b2-writing-variant-panel"
          className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-3"
        >
          <p className="text-sm font-bold text-slate-900">{activeVariant.promptIntro}</p>
          {activeVariant.stimulusTitle && (
            <p className="text-sm font-extrabold text-[#0F2B5B]">{activeVariant.stimulusTitle}</p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {activeVariant.stimulusQuotes.map((quote, idx) => (
              <blockquote
                key={idx}
                className={`rounded-xl border border-slate-200 bg-white p-3.5 text-xs sm:text-sm italic leading-relaxed text-slate-800 ${
                  activeVariant.stimulusQuotes.length === 1 ? 'md:col-span-3' : ''
                }`}
              >
                {quote}
              </blockquote>
            ))}
          </div>
          <div className="pt-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F2B5B] mb-1.5">
              Gehen Sie dabei auf folgende Punkte ein:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-800">
              {activeVariant.bulletPoints.map((bp, idx) => (
                <li key={idx}>{bp}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={`oesd-b2-${test.id}-writing-t2`}
              className="text-xs font-extrabold text-[#0F2B5B]"
            >
              Ihr Entwurf · Variante {activeVariant.id} ({activeVariant.topicTitle})
            </label>
            <span
              className={`text-xs font-bold ${
                task2WordCount >= writing.task2.minWords
                  ? 'text-emerald-700'
                  : 'text-slate-600'
              }`}
            >
              {task2WordCount} Wörter (Ziel: mind. {writing.task2.minWords} Wörter)
            </span>
          </div>
          <textarea
            id={`oesd-b2-${test.id}-writing-t2`}
            rows={8}
            value={answers.writingTask2Draft}
            onChange={(e) =>
              onUpdateAnswers((prev) => ({
                ...prev,
                writingTask2Draft: e.target.value,
              }))
            }
            placeholder={`Schreiben Sie hier Ihren Text zu Variante ${activeVariant.id} (wird lokal gespeichert)...`}
            className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          />
        </div>
      </section>
    </div>
  );
}

interface OesdB2SpeakingViewProps {
  test: OesdB2ModelTest;
  answers: OesdB2TestUserAnswers;
  onUpdateAnswers: (updater: (prev: OesdB2TestUserAnswers) => OesdB2TestUserAnswers) => void;
}

export function OesdB2SpeakingView({
  test,
  answers,
  onUpdateAnswers,
}: OesdB2SpeakingViewProps) {
  const { speaking } = test;
  const selectedImg =
    speaking.task2.images.find((img) => img.id === answers.speakingSelectedImageId) ??
    speaking.task2.images[0];

  return (
    <div data-testid="oesd-b2-speaking-view" className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0F2B5B]">
          Sprechen · {speaking.durationLabel} · {speaking.totalPoints} Punkte
        </p>
        <p className="text-xs text-slate-600 mt-0.5">
          Aufgabe 1: Kontaktaufnahme · Aufgabe 2: Über ein Bild sprechen (3 Originalbilder) · Aufgabe 3: Diskussion mit zwei Stellungnahmen
        </p>
      </div>

      {/* AUFGABE 1: KONTAKTAUFNAHME */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h3 className="text-base font-extrabold text-[#0F2B5B]">{speaking.task1.title}</h3>
          <span className="text-xs font-bold text-slate-500">{speaking.task1.durationLabel}</span>
        </div>
        <p className="text-sm leading-relaxed text-slate-800">{speaking.task1.situation}</p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-800">
          {speaking.task1.bulletPoints.map((bp, idx) => (
            <li key={idx}>{bp}</li>
          ))}
        </ul>
        <p className="text-xs font-extrabold text-[#0F2B5B] pt-1">{speaking.task1.closingPrompt}</p>
      </section>

      {/* AUFGABE 2: BILDBESCHREIBUNG (3 ORIGINALBILDER) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-[#0F2B5B]" aria-hidden="true" />
            <h3 className="text-base font-extrabold text-[#0F2B5B]">{speaking.task2.title}</h3>
          </div>
          <span className="text-xs font-bold text-slate-500">{speaking.task2.durationLabel}</span>
        </div>

        <div className="text-sm text-slate-800 space-y-1">
          <p className="font-semibold">{speaking.task2.instructions}</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {speaking.task2.bulletPoints.map((bp, idx) => (
              <li key={idx}>{bp}</li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {speaking.task2.images.map((img) => {
            const active = img.id === selectedImg.id;
            return (
              <button
                key={img.id}
                type="button"
                aria-pressed={active}
                data-testid={`oesd-b2-speaking-img-${img.id}`}
                onClick={() =>
                  onUpdateAnswers((prev) => ({
                    ...prev,
                    speakingSelectedImageId: img.id,
                  }))
                }
                className={`group rounded-2xl border p-3 text-left transition-all cursor-pointer flex flex-col gap-2.5 ${
                  active
                    ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/40 bg-amber-50/40 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-[#0F2B5B]'
                }`}
              >
                <div className="w-full h-52 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img
                    src={img.imageUrl}
                    alt={img.altText}
                    className="w-full h-full object-contain bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#0F2B5B]">{img.label}</span>
                    {active && (
                      <span className="text-[11px] font-extrabold text-[#9A6F00]">Ausgewählt</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-snug">{img.altText}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-extrabold text-[#0F2B5B]">
            Themen-Impulse für {selectedImg.label}:
          </span>
          {selectedImg.themeHints.map((hint, idx) => (
            <span
              key={idx}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700"
            >
              {hint}
            </span>
          ))}
        </div>
      </section>

      {/* AUFGABE 3: DISKUSSION MIT ZWEI STELLUNGNAHMEN */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-[#0F2B5B]" aria-hidden="true" />
            <h3 className="text-base font-extrabold text-[#0F2B5B]">
              {speaking.task3.title} · Thema „{speaking.task3.topicTitle}“
            </h3>
          </div>
          <span className="text-xs font-bold text-slate-500">{speaking.task3.durationLabel}</span>
        </div>

        <p className="text-sm leading-relaxed text-slate-700">{speaking.task3.situation}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {speaking.task3.opinions.map((op, idx) => (
            <article
              key={idx}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                {op.heading && (
                  <h4 className="text-sm font-extrabold text-[#0F2B5B]">{op.heading}</h4>
                )}
                <p className="text-sm leading-relaxed text-slate-800">{op.text}</p>
              </div>
              <p className="text-xs font-extrabold text-right text-[#0F2B5B] border-t border-slate-200 pt-2">
                — {op.authorLabel}
              </p>
            </article>
          ))}
        </div>

        {/* Personal Prep Notes */}
        <div className="space-y-1.5 pt-2">
          <label
            htmlFor={`oesd-b2-${test.id}-speaking-notes`}
            className="text-xs font-extrabold text-[#0F2B5B]"
          >
            Ihre Stichpunkte zur Vorbereitung (Aufgaben 1–3)
          </label>
          <textarea
            id={`oesd-b2-${test.id}-speaking-notes`}
            rows={4}
            value={answers.speakingNotes}
            onChange={(e) =>
              onUpdateAnswers((prev) => ({
                ...prev,
                speakingNotes: e.target.value,
              }))
            }
            placeholder="Notieren Sie hier Argumente, Redemittel und Stichpunkte für Ihr Prüfungsgespräch..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          />
        </div>
      </section>
    </div>
  );
}
