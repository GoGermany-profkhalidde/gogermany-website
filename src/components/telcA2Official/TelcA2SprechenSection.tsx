import {
  Calendar,
  Eye,
  EyeOff,
  MessageCircle,
  Square,
  Volume2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { TelcA2OfficialSprechen } from '../../types/telcA2Official';
import { speakGermanLines, stopGermanSpeech } from '../../utils/telcA2OfficialLogic';

interface TelcA2SprechenSectionProps {
  sprechen: TelcA2OfficialSprechen;
  selfScore: number;
  onChangeSelfScore: (score: number) => void;
}

export function TelcA2SprechenSection({
  sprechen,
  selfScore,
  onChangeSelfScore,
}: TelcA2SprechenSectionProps) {
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({});
  const [showDialogue, setShowDialogue] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopGermanSpeech();
    };
  }, [sprechen]);

  const toggleCard = (key: string) => {
    setOpenCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSpeak = (id: string, lines: Array<{ speaker: string; text: string }>) => {
    if (playingId === id) {
      stopGermanSpeech();
      setPlayingId(null);
      return;
    }
    setPlayingId(id);
    speakGermanLines(lines, 1.0, undefined, () => {
      setPlayingId((cur) => (cur === id ? null : cur));
    });
  };

  return (
    <div className="space-y-8" data-testid="telc-a2-sprechen-section">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C81E1E] text-white shrink-0">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#162647]">
            4. Sprechen (ca. {sprechen.durationMinutes} Min. · {sprechen.maxPoints} Punkte · Paarprüfung)
          </h2>
          <p className="text-xs text-slate-600">
            Teil 1: Sich vorstellen + Buchstabieren &amp; Zahlen · Teil 2: 2×4 Themen-Wortkarten · Teil 3: Gemeinsam planen mit Terminkalender &amp; DE/AR-Redemitteln
          </p>
        </div>
      </div>

      {/* TEIL 1: Sich vorstellen (7 Stichwortkarten) + Buchstabieren & Zahlen */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3 space-y-1">
          <h3 className="text-base font-extrabold text-[#162647]">
            {sprechen.teil1.titleDe}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700">{sprechen.teil1.instructionDe}</p>
          <p dir="rtl" className="text-xs text-slate-500">
            {sprechen.teil1.instructionAr}
          </p>
        </div>

        {/* 7 Interactive Keyword Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {sprechen.teil1.keywordCards.map((card, idx) => {
            const key = `t1-${idx}`;
            const isOpen = Boolean(openCards[key]);
            return (
              <div
                key={card.keyword}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-extrabold text-[#162647]">{card.keyword}</div>
                    <div dir="rtl" className="text-xs font-semibold text-slate-500">
                      {card.keywordAr}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(key, [
                        { speaker: 'Frage', text: card.sampleQuestionDe },
                        { speaker: 'Antwort', text: card.sampleAnswerDe },
                      ])
                    }
                    aria-label={`Beispiel zu ${card.keyword} anhören`}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white border border-slate-200 hover:border-[#C81E1E] text-[#C81E1E] cursor-pointer shrink-0"
                  >
                    {playingId === key ? (
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {isOpen && (
                  <div className="rounded-lg bg-white border border-slate-200 p-2.5 text-xs space-y-1">
                    <p className="font-bold text-slate-700">Frage: {card.sampleQuestionDe}</p>
                    <p className="text-emerald-800 font-semibold">
                      Antwort: {card.sampleAnswerDe}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => toggleCard(key)}
                  className="text-left text-[11px] font-extrabold text-[#C81E1E] hover:underline cursor-pointer"
                >
                  {isOpen ? 'Beispiel ausblenden' : 'Musterfrage & Antwort zeigen'}
                </button>
              </div>
            );
          })}
        </div>

        {/* 2 Follow-up Questions: Buchstabieren & Zahlen */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-2">
            <div className="text-xs font-black uppercase tracking-wider text-amber-900">
              Rückfrage 1 · Buchstabieren
            </div>
            <p className="text-sm font-bold text-[#162647]">
              {sprechen.teil1.followUpSpelling.promptDe}
            </p>
            <p dir="rtl" className="text-xs text-slate-600">
              {sprechen.teil1.followUpSpelling.promptAr}
            </p>
            <div className="rounded-lg bg-white border border-amber-200 px-3 py-2 text-xs">
              <strong className="text-[#162647]">
                Beispiel ({sprechen.teil1.followUpSpelling.exampleWord}):
              </strong>{' '}
              {sprechen.teil1.followUpSpelling.sampleAnswerDe}
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-2">
            <div className="text-xs font-black uppercase tracking-wider text-amber-900">
              Rückfrage 2 · Zahlen &amp; Telefonnummern
            </div>
            <p className="text-sm font-bold text-[#162647]">
              {sprechen.teil1.followUpNumbers.promptDe}
            </p>
            <p dir="rtl" className="text-xs text-slate-600">
              {sprechen.teil1.followUpNumbers.promptAr}
            </p>
            <div className="rounded-lg bg-white border border-amber-200 px-3 py-2 text-xs">
              <strong className="text-[#162647]">
                Beispiel ({sprechen.teil1.followUpNumbers.exampleValue}):
              </strong>{' '}
              {sprechen.teil1.followUpNumbers.sampleAnswerDe}
            </div>
          </div>
        </div>
      </section>

      {/* TEIL 2: Alltagsgespräch mit 2×4 Themen-Wortkarten */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3 space-y-1">
          <h3 className="text-base font-extrabold text-[#162647]">
            {sprechen.teil2.titleDe}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700">{sprechen.teil2.instructionDe}</p>
          <p dir="rtl" className="text-xs text-slate-500">
            {sprechen.teil2.instructionAr}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {[
            { id: 'themeA', data: sprechen.teil2.themeA },
            { id: 'themeB', data: sprechen.teil2.themeB },
          ].map(({ id, data }) => (
            <div
              key={id}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
            >
              <div className="border-b border-slate-200 pb-2">
                <div className="text-sm font-extrabold text-[#162647]">
                  {data.themeTitleDe}
                </div>
                <div dir="rtl" className="text-xs font-semibold text-slate-500">
                  {data.themeTitleAr}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {data.cards.map((card, cIdx) => {
                  const key = `t2-${id}-${cIdx}`;
                  const isOpen = Boolean(openCards[key]);
                  return (
                    <div
                      key={card.word}
                      className="rounded-lg border border-slate-200 bg-white p-3 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-extrabold text-[#162647]">
                            {card.word}
                          </div>
                          <div dir="rtl" className="text-[11px] font-semibold text-slate-500">
                            {card.wordAr}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleSpeak(key, [
                              { speaker: 'Frage', text: card.sampleQuestionDe },
                              { speaker: 'Antwort', text: card.sampleAnswerDe },
                            ])
                          }
                          aria-label={`Wortkarte ${card.word} anhören`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-slate-50 border border-slate-200 hover:border-[#C81E1E] text-[#C81E1E] cursor-pointer shrink-0"
                        >
                          {playingId === key ? (
                            <Square className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      {isOpen && (
                        <div className="rounded-md bg-slate-50 border border-slate-200 p-2 text-[11px] space-y-1">
                          <p className="font-bold text-slate-800">{card.sampleQuestionDe}</p>
                          <p className="text-emerald-800 font-semibold">
                            → {card.sampleAnswerDe}
                          </p>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleCard(key)}
                        className="text-[11px] font-extrabold text-[#162647] hover:text-[#C81E1E] cursor-pointer"
                      >
                        {isOpen ? 'Zuklappen' : 'Beispielfrage öffnen'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TEIL 3: Gemeinsam etwas planen (Terminkalender + DE/AR Redemittel) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3 space-y-1">
          <h3 className="text-base font-extrabold text-[#162647]">
            {sprechen.teil3.titleDe}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700">{sprechen.teil3.instructionDe}</p>
          <p dir="rtl" className="text-xs text-slate-500">
            {sprechen.teil3.instructionAr}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
          <div className="text-sm font-extrabold text-[#162647]">
            {sprechen.teil3.taskTitleDe}
          </div>
          <p className="text-xs sm:text-sm text-slate-700">{sprechen.teil3.scenarioDe}</p>
          <p dir="rtl" className="text-xs font-medium text-slate-600">
            {sprechen.teil3.scenarioAr}
          </p>
        </div>

        {/* Two Calendars Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { owner: sprechen.teil3.calendarOwnerA, slots: sprechen.teil3.calendarA },
            { owner: sprechen.teil3.calendarOwnerB, slots: sprechen.teil3.calendarB },
          ].map((cal) => (
            <div
              key={cal.owner}
              className="rounded-xl border border-slate-200 overflow-hidden bg-white"
            >
              <div className="bg-[#162647] px-4 py-2.5 text-white text-xs font-extrabold flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>{cal.owner}</span>
              </div>
              <div className="divide-y divide-slate-200">
                {cal.slots.map((slot, idx) => (
                  <div
                    key={idx}
                    className={`px-4 py-2.5 flex items-center justify-between gap-2 text-xs ${
                      slot.busy ? 'bg-slate-50 text-slate-600' : 'bg-emerald-50 text-emerald-950 font-bold'
                    }`}
                  >
                    <span className="font-mono font-bold whitespace-nowrap">{slot.time}</span>
                    <span className="text-right">
                      {slot.busy ? slot.activity : '✓ Frei'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bilingual DE/AR Redemittel */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#162647]">
            Zweisprachige Redemittel-Hilfe (Deutsch &amp; Arabisch)
          </div>
          <div className="space-y-1.5">
            {sprechen.teil3.redemittel.map((r, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg bg-white border border-slate-200 px-3 py-2 text-xs"
              >
                <span className="font-bold text-[#162647]">{r.de}</span>
                <span dir="rtl" className="text-slate-600">
                  {r.ar}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Dialogue Toggle + Audio */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowDialogue((v) => !v)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#162647] hover:bg-slate-800 px-4 text-xs font-extrabold text-white cursor-pointer"
          >
            {showDialogue ? (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Musterdialog ausblenden</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Musterdialog Teil 3 anzeigen</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSpeak('t3-dialogue', sprechen.teil3.sampleDialogue)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 text-xs font-extrabold text-white cursor-pointer"
          >
            {playingId === 't3-dialogue' ? (
              <>
                <Square className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Stopp</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>🔊 Musterdialog anhören</span>
              </>
            )}
          </button>
        </div>

        {showDialogue && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2 text-xs sm:text-sm text-slate-800">
            {sprechen.teil3.sampleDialogue.map((line, i) => (
              <p key={i}>
                <strong className="text-[#162647]">Teilnehmer/in {line.speaker}:</strong>{' '}
                {line.text}
              </p>
            ))}
          </div>
        )}

        {/* Self-Evaluation for 60-Point Total */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-extrabold text-[#162647]">
              Selbsteinschätzung Mündlich (für Ihre 60-Punkte-Gesamtwertung)
            </div>
            <p className="text-[11px] text-slate-600">
              Offizielle telc A2 Mündlich-Wertung: 0–15 Punkte (ab 9 Pkt. = 60 %)
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={15}
              step={1}
              value={selfScore}
              onChange={(e) => onChangeSelfScore(Number(e.target.value))}
              aria-label="Selbsteinschätzung Sprechen Punkte von 0 bis 15"
              className="w-36 accent-[#C81E1E] cursor-pointer"
            />
            <span className="font-mono text-sm font-black text-[#162647] tabular-nums w-16 text-right">
              {selfScore} / 15
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
