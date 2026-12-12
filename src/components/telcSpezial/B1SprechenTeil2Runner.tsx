import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Square,
  Volume2,
} from 'lucide-react';
import {
  B1_SPRECHEN_TEIL2_TOPICS,
  B1_SPRECHEN_TEIL2_TOTAL,
} from '../../data/b1SprechenTeil2Catalog';
import type { B1SprechenTeil2Topic } from '../../types/b1SprechenTeil2';
import {
  B1_SPRECHEN_TEIL2_INSTRUCTION_AR,
  B1_SPRECHEN_TEIL2_INSTRUCTION_DE,
  getB1SprechenTeil2CategoryMeta,
  isB1SprechenTeil2Unlocked,
} from '../../utils/b1SprechenTeil2Logic';
import { formatCountdownMmSs } from '../../utils/b1TelcSpezialLogic';

export interface B1SprechenTeil2RunnerProps {
  topic: B1SprechenTeil2Topic;
  isPracticed: boolean;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBack: () => void;
  onSelectTopic: (target: B1SprechenTeil2Topic) => void;
  onPickRandom: () => void;
  onTogglePracticed: (topicId: string) => void;
}

const DEFAULT_SECONDS = 6 * 60; // Official telc B1 Sprechen Teil 2 (~6 minutes)

function pickGermanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase() === 'de-de') ??
    voices.find((v) => v.lang.toLowerCase().startsWith('de')) ??
    null
  );
}

export function B1SprechenTeil2Runner({
  topic,
  isPracticed,
  hasFullAccess,
  isAdmin = false,
  onBack,
  onSelectTopic,
  onPickRandom,
  onTogglePracticed,
}: B1SprechenTeil2RunnerProps) {
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(1.0);

  const categoryMeta = getB1SprechenTeil2CategoryMeta(topic.categoryId);

  const currentIdx = B1_SPRECHEN_TEIL2_TOPICS.findIndex(
    (t) => t.id === topic.id
  );
  const prevTopic =
    currentIdx > 0 ? B1_SPRECHEN_TEIL2_TOPICS[currentIdx - 1] : null;
  const nextTopic =
    currentIdx >= 0 && currentIdx < B1_SPRECHEN_TEIL2_TOPICS.length - 1
      ? B1_SPRECHEN_TEIL2_TOPICS[currentIdx + 1]
      : null;

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  };

  useEffect(() => {
    stopSpeech();
    setSecondsLeft(DEFAULT_SECONDS);
    setTimerRunning(false);
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [topic.id]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const speakGerman = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (speakingId === id) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = speechRate;
    const voice = pickGermanVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = () => setSpeakingId((cur) => (cur === id ? null : cur));
    utterance.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur));
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const cycleSpeechRate = () => {
    setSpeechRate((prev) => (prev === 1.0 ? 0.85 : prev === 0.85 ? 1.15 : 1.0));
  };

  const numPadded = String(topic.topicNumber).padStart(2, '0');

  return (
    <div
      data-testid="b1-s2-runner"
      className="mx-auto max-w-6xl space-y-5 pb-10"
    >
      {/* TOP NAVY/GOLD HEADER BAR */}
      <header className="rounded-2xl border-2 border-[#FBBF24]/80 bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#162647] p-4 sm:p-5 text-white shadow-[0_12px_30px_rgba(11,20,38,0.24)] space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <button
              type="button"
              data-testid="b1-s2-back-btn"
              onClick={onBack}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span>Alle {B1_SPRECHEN_TEIL2_TOTAL} Themen</span>
            </button>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-black uppercase tracking-wide text-[#FBBF24]">
                <span>
                  ⭐ B1 telc Spezial · Sprechen Teil 2 · Thema {numPadded} von{' '}
                  {B1_SPRECHEN_TEIL2_TOTAL}
                </span>
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-200 normal-case">
                  {categoryMeta.labelDe}
                </span>
              </div>
              <h1 className="font-display text-lg sm:text-2xl font-black text-white leading-snug mt-0.5">
                {numPadded} · {topic.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-testid="b1-s2-prev-btn"
              disabled={!prevTopic}
              onClick={() => prevTopic && onSelectTopic(prevTopic)}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 disabled:opacity-40 disabled:cursor-not-allowed px-2.5 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vorheriges</span>
            </button>
            <button
              type="button"
              data-testid="b1-s2-next-btn"
              disabled={!nextTopic}
              onClick={() => nextTopic && onSelectTopic(nextTopic)}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 disabled:opacity-40 disabled:cursor-not-allowed px-2.5 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <span>Nächstes</span>
              {nextTopic &&
              !isB1SprechenTeil2Unlocked(
                nextTopic.topicNumber,
                hasFullAccess,
                isAdmin
              ) ? (
                <Lock className="h-3 w-3 text-[#FBBF24]" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* CONTROLS ROW */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            {/* Timer */}
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-xs font-bold tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{formatCountdownMmSs(secondsLeft)}</span>
              <button
                type="button"
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                onClick={() => setTimerRunning((r) => !r)}
                className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                {timerRunning ? (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Play className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                aria-label="Timer zurücksetzen"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(DEFAULT_SECONDS);
                }}
                className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            {/* Speech Rate */}
            <button
              type="button"
              data-testid="b1-s2-speed-btn"
              onClick={cycleSpeechRate}
              title="Vorlesegeschwindigkeit ändern"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-1.5 text-xs font-extrabold text-white transition-colors cursor-pointer tabular-nums"
            >
              <Volume2
                className="h-3.5 w-3.5 text-[#FBBF24]"
                aria-hidden="true"
              />
              <span>{speechRate.toFixed(speechRate === 0.85 || speechRate === 1.15 ? 2 : 1)}×</span>
            </button>

            {/* Random Topic */}
            <button
              type="button"
              data-testid="b1-s2-random-btn"
              onClick={onPickRandom}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-3 py-1.5 text-xs font-black text-[#0B1426] transition-colors cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>🎲 Zufälliges Thema</span>
            </button>
          </div>

          <button
            type="button"
            data-testid="b1-s2-toggle-practiced-btn"
            onClick={() => onTogglePracticed(topic.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
              isPracticed
                ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
                : 'border-white/20 bg-white/[0.06] text-slate-200 hover:bg-white/15'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isPracticed ? 'Geübt ✓' : 'Als geübt markieren'}</span>
          </button>
        </div>
      </header>

      {/* TOP SECTION: AUFGABENKARTE (ORIGINAL STATEMENTS PERSON A & PERSON B SIDE BY SIDE) */}
      <section
        data-testid="b1-s2-task-card"
        className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
      >
        <div className="border-b border-slate-200 bg-slate-50/90 px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#0F1B33] px-2 py-0.5 text-[11px] font-black uppercase tracking-wide text-[#FBBF24]">
                Aufgabenkarte · {topic.code}
              </span>
              <span className="text-xs font-bold text-slate-600">
                {categoryMeta.labelDe} ·{' '}
                <bdi dir="rtl" className="text-slate-500">
                  {categoryMeta.labelAr}
                </bdi>
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
              <strong className="text-[#0F1B33]">Aufgabe:</strong>{' '}
              {B1_SPRECHEN_TEIL2_INSTRUCTION_DE}
            </p>
            <p
              dir="rtl"
              className="text-xs font-semibold text-slate-600 text-right leading-relaxed"
            >
              {B1_SPRECHEN_TEIL2_INSTRUCTION_AR}
            </p>
          </div>

          <button
            type="button"
            data-testid="b1-s2-speak-both-btn"
            onClick={() =>
              speakGerman(
                'both-statements',
                `Thema: ${topic.title}. Person A sagt: ${topic.personA} Person B sagt: ${topic.personB}`
              )
            }
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer self-start sm:self-center ${
              speakingId === 'both-statements'
                ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                : 'border-slate-300 bg-white text-[#0F1B33] hover:border-[#0F1B33]'
            }`}
          >
            {speakingId === 'both-statements' ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Stopp</span>
              </>
            ) : (
              <>
                <Volume2
                  className="h-3.5 w-3.5 text-[#C81E1E]"
                  aria-hidden="true"
                />
                <span>Beide vorlesen</span>
              </>
            )}
          </button>
        </div>

        {/* PERSON A & PERSON B SIDE BY SIDE */}
        <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* PERSON A */}
          <article
            data-testid="b1-s2-person-a-card"
            className="rounded-xl border border-emerald-200 bg-emerald-50/35 p-4 flex flex-col justify-between gap-3"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-2.5 py-1 text-xs font-black text-white">
                  <span>Person A</span>
                </span>
                <button
                  type="button"
                  data-testid="b1-s2-speak-person-a"
                  aria-label="Aussage von Person A auf Deutsch vorlesen"
                  onClick={() =>
                    speakGerman('person-a', `Person A: ${topic.personA}`)
                  }
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-extrabold transition-colors cursor-pointer ${
                    speakingId === 'person-a'
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-emerald-300 bg-white text-emerald-900 hover:bg-emerald-100'
                  }`}
                >
                  {speakingId === 'person-a' ? (
                    <>
                      <Square
                        className="h-3 w-3 fill-current"
                        aria-hidden="true"
                      />
                      <span>Stopp</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Vorlesen</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800 font-medium">
                „{topic.personA}“
              </p>
            </div>
          </article>

          {/* PERSON B */}
          <article
            data-testid="b1-s2-person-b-card"
            className="rounded-xl border border-rose-200 bg-rose-50/35 p-4 flex flex-col justify-between gap-3"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 py-1 text-xs font-black text-white">
                  <span>Person B</span>
                </span>
                <button
                  type="button"
                  data-testid="b1-s2-speak-person-b"
                  aria-label="Aussage von Person B auf Deutsch vorlesen"
                  onClick={() =>
                    speakGerman('person-b', `Person B: ${topic.personB}`)
                  }
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-extrabold transition-colors cursor-pointer ${
                    speakingId === 'person-b'
                      ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                      : 'border-rose-300 bg-white text-rose-900 hover:bg-rose-100'
                  }`}
                >
                  {speakingId === 'person-b' ? (
                    <>
                      <Square
                        className="h-3 w-3 fill-current"
                        aria-hidden="true"
                      />
                      <span>Stopp</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Vorlesen</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800 font-medium">
                „{topic.personB}“
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* BOTTOM SECTION: UNIVERSELLES 2×2-KARTENRASTER (DEUTSCH + ARABISCH) */}
      <section
        data-testid="b1-s2-grid-2x2"
        aria-label="Universelles 2×2-Kartenraster für Sprechen Teil 2"
        className="grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        {/* 1) PRO-ARGUMENTE / VORTEILE (PERSON A) — GRÜNER RAHMEN */}
        <article
          data-testid="b1-s2-card-pro"
          className="rounded-2xl border-2 border-emerald-400 bg-white shadow-xs overflow-hidden flex flex-col"
        >
          <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-black text-emerald-950">
              👍 Pro-Argumente / Vorteile (Person A)
            </h2>
            <span
              dir="rtl"
              className="text-xs font-extrabold text-emerald-800"
            >
              الحجج المؤيدة / الإيجابيات
            </span>
          </div>

          <ul className="p-4 space-y-3 flex-1">
            {topic.proPersonA.map((item, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-emerald-100 bg-emerald-50/35 p-3 space-y-1.5"
              >
                <div className="flex items-start gap-2.5">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-[11px] font-black text-white mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                    {item.de}
                  </p>
                </div>
                <p
                  dir="rtl"
                  className="text-xs font-medium text-slate-600 text-right leading-relaxed pr-1"
                >
                  {item.ar}
                </p>
              </li>
            ))}
          </ul>
        </article>

        {/* 2) CONTRA-ARGUMENTE / NACHTEILE (PERSON B) — ROTER RAHMEN */}
        <article
          data-testid="b1-s2-card-contra"
          className="rounded-2xl border-2 border-rose-400 bg-white shadow-xs overflow-hidden flex flex-col"
        >
          <div className="bg-rose-50 border-b border-rose-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-black text-rose-950">
              👎 Contra-Argumente / Nachteile (Person B)
            </h2>
            <span dir="rtl" className="text-xs font-extrabold text-rose-800">
              الحجج المعارضة / السلبيات
            </span>
          </div>

          <ul className="p-4 space-y-3 flex-1">
            {topic.contraPersonB.map((item, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-rose-100 bg-rose-50/35 p-3 space-y-1.5"
              >
                <div className="flex items-start gap-2.5">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#C81E1E] text-[11px] font-black text-white mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                    {item.de}
                  </p>
                </div>
                <p
                  dir="rtl"
                  className="text-xs font-medium text-slate-600 text-right leading-relaxed pr-1"
                >
                  {item.ar}
                </p>
              </li>
            ))}
          </ul>
        </article>

        {/* 3) EIGENE MEINUNG & ERFAHRUNG — HELLBLAUER RAHMEN + AUDIO PRO SATZ */}
        <article
          data-testid="b1-s2-card-opinion"
          className="rounded-2xl border-2 border-sky-400 bg-white shadow-xs overflow-hidden flex flex-col"
        >
          <div className="bg-sky-50 border-b border-sky-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-black text-sky-950">
              💬 Eigene Meinung &amp; Erfahrung
            </h2>
            <span dir="rtl" className="text-xs font-extrabold text-sky-800">
              التعبير عن الرأي والتجربة الشخصية
            </span>
          </div>

          <ul className="p-4 space-y-3 flex-1">
            {topic.opinionSamples.map((item, idx) => {
              const audioId = `opinion-${idx}`;
              const isActive = speakingId === audioId;
              return (
                <li
                  key={idx}
                  className="rounded-xl border border-sky-100 bg-sky-50/35 p-3 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-sky-600 text-[11px] font-black text-white mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                        „{item.de}“
                      </p>
                    </div>
                    <button
                      type="button"
                      data-testid={`b1-s2-speak-opinion-${idx}`}
                      aria-label={`Mustersatz ${idx + 1} für eigene Meinung vorlesen`}
                      onClick={() => speakGerman(audioId, item.de)}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-sky-700 bg-sky-700 text-white'
                          : 'border-sky-300 bg-white text-sky-800 hover:bg-sky-100'
                      }`}
                    >
                      {isActive ? (
                        <Square
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <p
                    dir="rtl"
                    className="text-xs font-medium text-slate-600 text-right leading-relaxed pr-1"
                  >
                    {item.ar}
                  </p>
                </li>
              );
            })}
          </ul>
        </article>

        {/* 4) FRAGEN AN DEN PARTNER & REAKTION — GELBER RAHMEN + AUDIO PRO SATZ */}
        <article
          data-testid="b1-s2-card-partner"
          className="rounded-2xl border-2 border-amber-400 bg-white shadow-xs overflow-hidden flex flex-col"
        >
          <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-black text-amber-950">
              🤝 Fragen an den Partner &amp; Reaktion
            </h2>
            <span dir="rtl" className="text-xs font-extrabold text-amber-900">
              أسئلة للشريك والتفاعل
            </span>
          </div>

          <ul className="p-4 space-y-3 flex-1">
            {topic.partnerQuestions.map((item, idx) => {
              const audioId = `partner-${idx}`;
              const isActive = speakingId === audioId;
              return (
                <li
                  key={idx}
                  className="rounded-xl border border-amber-100 bg-amber-50/40 p-3 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="space-y-1 min-w-0">
                      {item.tagDe && (
                        <span className="inline-block rounded-md bg-amber-200/80 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-amber-950">
                          {item.tagDe}
                        </span>
                      )}
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                        „{item.de}“
                      </p>
                    </div>
                    <button
                      type="button"
                      data-testid={`b1-s2-speak-partner-${idx}`}
                      aria-label={`Partner-Frage oder Reaktion ${idx + 1} vorlesen`}
                      onClick={() => speakGerman(audioId, item.de)}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-amber-700 bg-amber-700 text-white'
                          : 'border-amber-300 bg-white text-amber-900 hover:bg-amber-100'
                      }`}
                    >
                      {isActive ? (
                        <Square
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <p
                    dir="rtl"
                    className="text-xs font-medium text-slate-600 text-right leading-relaxed pr-1"
                  >
                    {item.ar}
                  </p>
                </li>
              );
            })}
          </ul>
        </article>
      </section>
    </div>
  );
}
