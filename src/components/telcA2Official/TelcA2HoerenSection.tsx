import {
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  TelcA2OfficialHoeren,
  TelcA2OfficialMatchKey,
  TelcA2OfficialMcKey,
  TelcA2TranscriptLine,
} from '../../types/telcA2Official';
import {
  canPlayAudioTrack,
  isAcceptedA2GapAnswer,
  speakGermanLines,
  stopGermanSpeech,
} from '../../utils/telcA2OfficialLogic';

interface TelcA2HoerenSectionProps {
  hoeren: TelcA2OfficialHoeren;
  answersT1: Record<number, string>;
  answersT2: Record<number, TelcA2OfficialMcKey>;
  answersT3: Record<number, TelcA2OfficialMatchKey>;
  checked: boolean;
  onChangeT1: (num: number, val: string) => void;
  onChangeT2: (num: number, key: TelcA2OfficialMcKey) => void;
  onChangeT3: (num: number, key: TelcA2OfficialMatchKey) => void;
  onCheck: () => void;
  onReset: () => void;
}

export function TelcA2HoerenSection({
  hoeren,
  answersT1,
  answersT2,
  answersT3,
  checked,
  onChangeT1,
  onChangeT2,
  onChangeT3,
  onCheck,
  onReset,
}: TelcA2HoerenSectionProps) {
  const [rate, setRate] = useState<0.85 | 1.0>(1.0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [playCounts, setPlayCounts] = useState<Record<string, number>>({});
  const [openTranscripts, setOpenTranscripts] = useState<Record<string, boolean>>({});

  useEffect(() => {
    return () => {
      stopGermanSpeech();
    };
  }, [hoeren]);

  const handleTogglePlay = (
    trackId: string,
    maxPlays: number,
    lines: TelcA2TranscriptLine[]
  ) => {
    if (playingId === trackId) {
      stopGermanSpeech();
      setPlayingId(null);
      return;
    }
    const used = playCounts[trackId] ?? 0;
    if (!checked && !canPlayAudioTrack(used, maxPlays)) {
      return;
    }
    setPlayCounts((prev) => ({ ...prev, [trackId]: (prev[trackId] ?? 0) + 1 }));
    setPlayingId(trackId);
    speakGermanLines(lines, rate, undefined, () => {
      setPlayingId((cur) => (cur === trackId ? null : cur));
    });
  };

  const toggleTranscript = (id: string) => {
    setOpenTranscripts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const t1Correct = hoeren.teil1.items.filter((it) =>
    isAcceptedA2GapAnswer(it.acceptedAnswers, answersT1[it.number])
  ).length;
  const t2Correct = hoeren.teil2.items.filter(
    (it) => answersT2[it.number] === it.correctKey
  ).length;
  const t3Correct = hoeren.teil3.items.filter(
    (it) => answersT3[it.number] === it.correctKey
  ).length;
  const totalCorrect = t1Correct + t2Correct + t3Correct;

  const t3TrackId = 't3-conversation';
  const t3Plays = playCounts[t3TrackId] ?? 0;
  const t3Blocked = !checked && !canPlayAudioTrack(t3Plays, hoeren.teil3.maxPlays);

  return (
    <div className="space-y-8" data-testid="telc-a2-hoeren-section">
      {/* Audio Controls Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C81E1E] text-white shrink-0">
            <Headphones className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#162647]">
              1. Hören (ca. {hoeren.durationMinutes} Min. · {hoeren.maxPoints} Punkte)
            </h2>
            <p className="text-xs text-slate-600">
              Deutsche Sprachausgabe (de-DE) · Teil 1 (2×), Teil 2 (1×), Teil 3 (2×) · Transkript &amp; DE/AR-Erklärungen
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Tempo:</span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {([0.85, 1.0] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                className={`px-2.5 py-1 rounded-md text-xs font-extrabold cursor-pointer transition-colors ${
                  rate === r
                    ? 'bg-[#162647] text-white'
                    : 'text-slate-600 hover:bg-white'
                }`}
              >
                {r === 0.85 ? '0.85× Langsam' : '1.0× Normal'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TEIL 1: 5 Telefonansagen (2x) mit Telefonnotizen */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-[#162647]">
              {hoeren.teil1.titleDe}
            </h3>
            <span className="rounded-md bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-[11px] font-extrabold text-[#C81E1E]">
              Max. 2× abspielbar · 5 Punkte
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700">{hoeren.teil1.instructionDe}</p>
          <p dir="rtl" className="text-xs text-slate-500">
            {hoeren.teil1.instructionAr}
          </p>
        </div>

        <div className="space-y-4">
          {hoeren.teil1.items.map((item) => {
            const trackId = `t1-${item.number}`;
            const plays = playCounts[trackId] ?? 0;
            const isPlaying = playingId === trackId;
            const blocked = !checked && !canPlayAudioTrack(plays, hoeren.teil1.maxPlays);
            const showTrans = Boolean(openTranscripts[trackId] || checked);
            const userVal = answersT1[item.number] ?? '';
            const isCorrect = checked && isAcceptedA2GapAnswer(item.acceptedAnswers, userVal);

            return (
              <div
                key={item.number}
                className={`rounded-xl border p-4 space-y-3 transition-colors ${
                  checked
                    ? isCorrect
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-rose-300 bg-rose-50/40'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#162647]">
                    Aufgabe {item.number} · {item.announcementTitle}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={blocked && !isPlaying}
                      onClick={() =>
                        handleTogglePlay(trackId, hoeren.teil1.maxPlays, item.transcript)
                      }
                      aria-label={`Ansage ${item.number} anhören`}
                      className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                        isPlaying
                          ? 'bg-[#162647] text-white'
                          : 'bg-[#C81E1E] hover:bg-[#AE1919] text-white'
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <Square className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Stopp</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            🔊 Anhören ({Math.min(plays, hoeren.teil1.maxPlays)}/{hoeren.teil1.maxPlays})
                          </span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleTranscript(trackId)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-2.5 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      {showTrans ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Transkript zu</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Transkript</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Structured Telefonnotiz Box */}
                <div className="rounded-lg border border-amber-200/80 bg-amber-50/40 p-3.5 space-y-2">
                  <div className="text-[11px] font-black uppercase tracking-wider text-amber-900">
                    {item.noteHeader}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-slate-800">
                    <label
                      htmlFor={`a2-h1-input-${item.number}`}
                      className="font-semibold"
                    >
                      {item.notePrefix}
                    </label>
                    <input
                      id={`a2-h1-input-${item.number}`}
                      type="text"
                      value={userVal}
                      onChange={(e) => onChangeT1(item.number, e.target.value)}
                      placeholder={item.placeholder}
                      aria-label={`Aufgabe ${item.number}: ${item.fieldLabel}`}
                      className={`h-9 w-44 sm:w-52 rounded-lg border px-3 text-sm font-bold text-[#162647] bg-white focus:outline-none focus:ring-2 focus:ring-[#162647] ${
                        checked
                          ? isCorrect
                            ? 'border-emerald-500'
                            : 'border-rose-500'
                          : 'border-slate-300'
                      }`}
                    />
                    {item.noteSuffix ? (
                      <span className="font-semibold">{item.noteSuffix}</span>
                    ) : null}
                  </div>
                </div>

                {showTrans && (
                  <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700 leading-relaxed space-y-1">
                    {item.transcript.map((line, i) => (
                      <p key={i}>
                        <strong className="text-[#162647]">{line.speaker}:</strong> {line.text}
                      </p>
                    ))}
                  </div>
                )}

                {checked && (
                  <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 font-extrabold">
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          Richtig! Lösung: {item.displayAnswer}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700">
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          Korrekte Lösung: {item.displayAnswer}
                        </span>
                      )}
                    </div>
                    <p className="text-slate-600">
                      <strong className="text-slate-800">Beleg:</strong> „{item.evidenceQuote}“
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

      {/* TEIL 2: 5 Radioinformationen (1x) Multiple Choice a/b/c */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-[#162647]">
              {hoeren.teil2.titleDe}
            </h3>
            <span className="rounded-md bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-[11px] font-extrabold text-[#C81E1E]">
              Max. 1× abspielbar · 5 Punkte
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700">{hoeren.teil2.instructionDe}</p>
          <p dir="rtl" className="text-xs text-slate-500">
            {hoeren.teil2.instructionAr}
          </p>
        </div>

        <div className="space-y-4">
          {hoeren.teil2.items.map((item) => {
            const trackId = `t2-${item.number}`;
            const plays = playCounts[trackId] ?? 0;
            const isPlaying = playingId === trackId;
            const blocked = !checked && !canPlayAudioTrack(plays, hoeren.teil2.maxPlays);
            const showTrans = Boolean(openTranscripts[trackId] || checked);
            const selected = answersT2[item.number];
            const isCorrect = checked && selected === item.correctKey;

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
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#162647]">
                    Aufgabe {item.number} · {item.radioTitle}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={blocked && !isPlaying}
                      onClick={() =>
                        handleTogglePlay(trackId, hoeren.teil2.maxPlays, item.transcript)
                      }
                      aria-label={`Radioinformation ${item.number} anhören`}
                      className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                        isPlaying
                          ? 'bg-[#162647] text-white'
                          : 'bg-[#C81E1E] hover:bg-[#AE1919] text-white'
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <Square className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Stopp</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            🔊 Anhören ({Math.min(plays, hoeren.teil2.maxPlays)}/{hoeren.teil2.maxPlays})
                          </span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleTranscript(trackId)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-2.5 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      {showTrans ? 'Transkript zu' : 'Transkript'}
                    </button>
                  </div>
                </div>

                <p className="text-sm font-bold text-slate-900">
                  {item.number}. {item.question}
                </p>

                <div className="grid grid-cols-1 gap-2">
                  {(['a', 'b', 'c'] as const).map((key) => {
                    const isPicked = selected === key;
                    const isRightOpt = checked && item.correctKey === key;
                    const isWrongPick = checked && isPicked && !isRightOpt;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onChangeT2(item.number, key)}
                        className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          isRightOpt
                            ? 'border-emerald-500 bg-emerald-100/70 text-emerald-950'
                            : isWrongPick
                              ? 'border-rose-500 bg-rose-100/70 text-rose-950'
                              : isPicked
                                ? 'border-[#162647] bg-[#162647] text-white'
                                : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                        }`}
                      >
                        <span className="font-mono font-black uppercase">{key})</span>
                        <span>{item.options[key]}</span>
                      </button>
                    );
                  })}
                </div>

                {showTrans && (
                  <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700 leading-relaxed">
                    {item.transcript.map((line, i) => (
                      <p key={i}>
                        <strong className="text-[#162647]">{line.speaker}:</strong> {line.text}
                      </p>
                    ))}
                  </div>
                )}

                {checked && (
                  <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-1 text-xs">
                    <p className="font-extrabold text-[#162647]">
                      Lösung: {item.correctKey.toUpperCase()} · {item.options[item.correctKey]}
                    </p>
                    <p className="text-slate-600">
                      <strong>Beleg:</strong> „{item.evidenceQuote}“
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

      {/* TEIL 3: 1 Alltagsgespräch (2x) mit Zuordnung a–i */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-[#162647]">
              {hoeren.teil3.titleDe}
            </h3>
            <span className="rounded-md bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-[11px] font-extrabold text-[#C81E1E]">
              Max. 2× abspielbar · Auswahl a–i · 5 Punkte
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700">{hoeren.teil3.instructionDe}</p>
          <p dir="rtl" className="text-xs text-slate-500">
            {hoeren.teil3.instructionAr}
          </p>
        </div>

        {/* Conversation Player */}
        <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
              Alltagsgespräch
            </p>
            <p className="text-sm font-extrabold text-[#162647]">
              {hoeren.teil3.conversationTitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={t3Blocked && playingId !== t3TrackId}
              onClick={() =>
                handleTogglePlay(t3TrackId, hoeren.teil3.maxPlays, hoeren.teil3.transcript)
              }
              aria-label="Alltagsgespräch Teil 3 anhören"
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-extrabold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                playingId === t3TrackId
                  ? 'bg-[#162647] text-white'
                  : 'bg-[#C81E1E] hover:bg-[#AE1919] text-white'
              }`}
            >
              {playingId === t3TrackId ? (
                <>
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Stopp</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    🔊 Gespräch anhören ({Math.min(t3Plays, hoeren.teil3.maxPlays)}/{hoeren.teil3.maxPlays})
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleTranscript(t3TrackId)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 text-xs font-bold text-slate-700 cursor-pointer"
            >
              {openTranscripts[t3TrackId] || checked ? 'Transkript zu' : 'Transkript zeigen'}
            </button>
          </div>
        </div>

        {(openTranscripts[t3TrackId] || checked) && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-800 leading-relaxed">
            {hoeren.teil3.transcript.map((line, idx) => (
              <p key={idx}>
                <strong className="text-[#162647]">{line.speaker}:</strong> {line.text}
              </p>
            ))}
          </div>
        )}

        {/* Options a–i Box */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
            Auswahlmöglichkeiten (a–i)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {hoeren.teil3.options.map((opt) => (
              <div
                key={opt.key}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
              >
                <strong className="font-mono uppercase text-[#C81E1E] mr-1.5">
                  {opt.key})
                </strong>
                <span>{opt.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Matching Table (11–15) */}
        <div className="space-y-3">
          {hoeren.teil3.items.map((item) => {
            const picked = answersT3[item.number] ?? '';
            const isCorrect = checked && picked === item.correctKey;
            const correctOption = hoeren.teil3.options.find(
              (o) => o.key === item.correctKey
            );

            return (
              <div
                key={item.number}
                className={`rounded-xl border p-3.5 space-y-2 ${
                  checked
                    ? isCorrect
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-rose-300 bg-rose-50/40'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label
                    htmlFor={`a2-h3-select-${item.number}`}
                    className="text-sm font-bold text-[#162647]"
                  >
                    {item.number}. {item.personOrTopic}
                  </label>
                  <select
                    id={`a2-h3-select-${item.number}`}
                    value={picked}
                    onChange={(e) => {
                      const val = e.target.value as TelcA2OfficialMatchKey | '';
                      if (val) onChangeT3(item.number, val);
                    }}
                    className="h-9 sm:w-80 rounded-lg border border-slate-300 bg-white px-3 text-xs sm:text-sm font-semibold text-slate-900 focus:border-[#162647] focus:outline-none cursor-pointer"
                  >
                    <option value="">— Bitte wählen (a–i) —</option>
                    {hoeren.teil3.options.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.key.toUpperCase()}) {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {checked && (
                  <div className="pt-2 border-t border-slate-200/80 text-xs space-y-1">
                    <p className="font-extrabold text-[#162647]">
                      Korrekte Zuordnung: {item.correctKey.toUpperCase()} · {correctOption?.label}
                    </p>
                    <p className="text-slate-600">
                      <strong>Beleg:</strong> „{item.evidenceQuote}“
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
              Ergebnis Hören: <span className="text-emerald-700">{totalCorrect} / 15 Punkte</span>{' '}
              (T1: {t1Correct}/5 · T2: {t2Correct}/5 · T3: {t3Correct}/5)
            </p>
          ) : (
            <p className="text-xs sm:text-sm text-slate-600">
              Nach dem Prüfen erscheinen alle Transkripte, Belegstellen und Erklärungen auf Deutsch &amp; Arabisch.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              stopGermanSpeech();
              setPlayingId(null);
              setPlayCounts({});
              setOpenTranscripts({});
              onReset();
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 text-xs font-extrabold text-slate-700 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zurücksetzen</span>
          </button>
          <button
            type="button"
            data-testid="telc-a2-check-hoeren-btn"
            onClick={onCheck}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-5 text-xs sm:text-sm font-extrabold text-white cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Hören prüfen &amp; auswerten</span>
          </button>
        </div>
      </div>
    </div>
  );
}
