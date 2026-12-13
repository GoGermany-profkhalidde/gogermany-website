import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Handshake,
  Lightbulb,
  Lock,
  MessageSquareQuote,
  Pause,
  Play,
  RotateCcw,
  Search,
  Square,
  ThumbsDown,
  ThumbsUp,
  Volume2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { TELC_B2_MUENDLICH_T23_ALL_TOPICS } from '../../data/telcB2MuendlichT23Data';
import type { TelcB2MuendlichT23Topic } from '../../types/telcB2MuendlichT23';
import {
  filterTelcB2MuendlichT23Topics,
  getTelcB2MuendlichCategories,
  getTelcB2MuendlichT23ArticleSpeechText,
  getTelcB2MuendlichT23Teil3SpeechText,
  isTelcB2MuendlichT23Unlocked,
  pickRandomTelcB2MuendlichT23Topic,
  TELC_B2_MUENDLICH_T2_INSTRUCTION_AR,
} from '../../utils/telcB2MuendlichT23Logic';
import { formatCountdownSeconds } from '../../utils/unifiedExamTrainingLogic';
import { canUseRandomSetButton } from '../../utils/freemiumAccessLogic';

export interface TelcB2MuendlichT23SectionProps {
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onRequestUnlock?: (areaLabel: string) => void;
  externalTopicSelection?: { id: string; nonce: number } | null;
}

export function TelcB2MuendlichT23Section({
  hasFullAccess,
  isAdmin = false,
  onRequestUnlock,
  externalTopicSelection = null,
}: TelcB2MuendlichT23SectionProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(
    externalTopicSelection?.id ?? null
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Alle');
  const [showHelp, setShowHelp] = useState<boolean>(false);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<0.85 | 1.0>(1.0);
  const [secondsLeft, setSecondsLeft] = useState<number>(180);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    if (externalTopicSelection?.id) {
      setSelectedTopicId(externalTopicSelection.id);
    }
  }, [externalTopicSelection]);

  const categories = useMemo(
    () => getTelcB2MuendlichCategories(TELC_B2_MUENDLICH_T23_ALL_TOPICS),
    []
  );

  const filteredTopics = useMemo(
    () =>
      filterTelcB2MuendlichT23Topics(
        TELC_B2_MUENDLICH_T23_ALL_TOPICS,
        searchQuery,
        selectedCategory
      ),
    [searchQuery, selectedCategory]
  );

  const activeTopic = useMemo(
    () =>
      selectedTopicId
        ? TELC_B2_MUENDLICH_T23_ALL_TOPICS.find((t) => t.id === selectedTopicId) ?? null
        : null,
    [selectedTopicId]
  );

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingKey(null);
  };

  useEffect(() => {
    setShowHelp(false);
    setTimerRunning(false);
    setSecondsLeft(180);
    stopSpeech();
  }, [selectedTopicId]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const handle = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(handle);
  }, [timerRunning]);

  const speakGerman = (text: string, key: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingKey === key) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    utter.rate = speechRate;
    const deVoice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.toLowerCase().startsWith('de'));
    if (deVoice) utter.voice = deVoice;
    utter.onend = () => setSpeakingKey(null);
    utter.onerror = () => setSpeakingKey(null);
    setSpeakingKey(key);
    window.speechSynthesis.speak(utter);
  };

  const handleOpenTopic = (topic: TelcB2MuendlichT23Topic) => {
    const unlocked = isTelcB2MuendlichT23Unlocked(topic, hasFullAccess, isAdmin);
    if (!unlocked) {
      onRequestUnlock?.(
        `TELC B2 · Sprechen Teil 2 & 3 (Thema ${topic.numberLabel}: ${topic.title})`
      );
      return;
    }
    setSelectedTopicId(topic.id);
  };

  const handlePickRandom = () => {
    if (!canUseRandomSetButton(hasFullAccess, isAdmin)) {
      onRequestUnlock?.('TELC B2 · Sprechen Teil 2 & 3 · 🎲 Zufälliges Thema (ab Thema 02)');
      return;
    }
    const picked = pickRandomTelcB2MuendlichT23Topic(
      TELC_B2_MUENDLICH_T23_ALL_TOPICS,
      hasFullAccess,
      isAdmin,
      selectedTopicId
    );
    if (picked) {
      setSelectedTopicId(picked.id);
    }
  };

  const activeIndex = activeTopic
    ? TELC_B2_MUENDLICH_T23_ALL_TOPICS.findIndex((t) => t.id === activeTopic.id)
    : -1;
  const prevTopic =
    activeIndex > 0 ? TELC_B2_MUENDLICH_T23_ALL_TOPICS[activeIndex - 1] : null;
  const nextTopic =
    activeIndex >= 0 && activeIndex < TELC_B2_MUENDLICH_T23_ALL_TOPICS.length - 1
      ? TELC_B2_MUENDLICH_T23_ALL_TOPICS[activeIndex + 1]
      : null;

  return (
    <section
      data-testid="telc-b2-muendlich-t23-section"
      aria-label="Sprechen — Teil 2 & Teil 3 (Diskussion & Problemlösung)"
      className="scroll-mt-24 space-y-4"
    >
      {/* SECTION HEADER BANNER */}
      <div className="rounded-2xl border-2 border-[#162647]/15 bg-white p-4 sm:p-6 shadow-[0_4px_18px_rgba(15,27,51,0.05)] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-lg bg-[#162647] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-[#FBBF24]">
                telc Deutsch B2 · Mündlich T2 &amp; T3
              </span>
              <span className="inline-flex items-center rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800 tabular-nums">
                {TELC_B2_MUENDLICH_T23_ALL_TOPICS.length} Themen-Sets · Thema 01 kostenlos
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647] tracking-tight">
              🗣️ Sprechen — Teil 2 &amp; Teil 3 (Diskussion &amp; Problemlösung)
            </h2>
            <p className="text-xs sm:text-sm font-medium text-slate-600">
              Original-Zeitschriftentexte mit Vorlesefunktion (de-DE), Teil-3-Aufgabenimpuls sowie
              klappbarer Pro-/Contra- &amp; Redemittelhilfe auf Deutsch und Arabisch.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {activeTopic && (
              <button
                type="button"
                data-testid="b2-muendlich-back-grid-btn"
                onClick={() => setSelectedTopicId(null)}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-[#162647] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Alle {TELC_B2_MUENDLICH_T23_ALL_TOPICS.length} Themen</span>
              </button>
            )}
            <button
              type="button"
              data-testid="b2-muendlich-random-btn"
              onClick={handlePickRandom}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>🎲 Zufälliges Thema</span>
            </button>
          </div>
        </div>

        {/* SEARCH & CATEGORY FILTER (VISIBLE IN GRID MODE) */}
        {!activeTopic && (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="relative w-full lg:w-80 xl:w-96 shrink-0">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                data-testid="b2-muendlich-search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Thema suchen (z. B. Rauchen, Internet, Hochzeit, Fast Food)..."
                aria-label="Mündlich Teil 2 & 3 Themen durchsuchen"
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-9 pr-8 text-xs sm:text-sm font-medium text-[#162647] placeholder:text-slate-400 focus:bg-white focus:border-[#162647] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Suche zurücksetzen"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`h-8 rounded-lg px-2.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#162647] text-white'
                        : 'bg-[#F4F6FA] text-slate-700 hover:bg-slate-200/75'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* GRID VIEW: ALL 24 TOPIC CARDS */}
      {!activeTopic ? (
        filteredTopics.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm font-semibold text-slate-500">
            Keine passenden Themen für „{searchQuery}“ gefunden.
          </div>
        ) : (
          <div
            data-testid="b2-muendlich-t23-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
          >
            {filteredTopics.map((topic) => {
              const unlocked = isTelcB2MuendlichT23Unlocked(
                topic,
                hasFullAccess,
                isAdmin
              );
              return (
                <button
                  key={topic.id}
                  type="button"
                  data-testid={`b2-muendlich-card-${topic.numberLabel}`}
                  onClick={() => handleOpenTopic(topic)}
                  className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 text-left hover:border-[#C81E1E]/60 hover:shadow-[0_8px_24px_rgba(15,27,51,0.08)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${
                      topic.isFreeForGuests
                        ? 'bg-emerald-600'
                        : unlocked
                          ? 'bg-[#162647]'
                          : 'bg-amber-400'
                    }`}
                  />

                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-black uppercase tracking-wide text-[#C81E1E] tabular-nums">
                        Thema {topic.numberLabel} · {topic.categoryDe}
                      </span>
                      {topic.isFreeForGuests ? (
                        <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800 whitespace-nowrap">
                          Kostenlos
                        </span>
                      ) : unlocked ? (
                        <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647] whitespace-nowrap">
                          Freigeschaltet
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900 whitespace-nowrap">
                          <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>Vollzugang</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647] leading-snug group-hover:text-[#C81E1E] transition-colors">
                      {topic.title}
                    </h3>

                    <p dir="rtl" className="text-xs font-semibold text-slate-500">
                      {topic.titleAr}
                    </p>

                    <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] px-3 py-2 text-[11px] text-slate-600 leading-snug">
                      <span className="font-extrabold text-[#162647]">Teil 3: </span>
                      {topic.teil3.titleDe}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
                    <span>
                      {unlocked ? 'Aufgabenkarte öffnen' : 'Zugang anfragen'}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )
      ) : (
        /* DETAIL VIEW: SELECTED TOPIC CARD (TEIL 2 + TEIL 3 + COLLAPSIBLE DE/AR HELP) */
        <div data-testid="b2-muendlich-t23-detail" className="scroll-mt-24 space-y-4">
          {/* TOP TOPIC HEADER & TIMER + AUDIO BAR */}
          <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-r from-[#162647] to-[#1F3561] p-5 sm:p-6 text-white shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                  <span className="rounded-lg bg-[#FBBF24] px-2.5 py-0.5 text-[#0F1B33] tabular-nums">
                    Thema {activeTopic.numberLabel} / {TELC_B2_MUENDLICH_T23_ALL_TOPICS.length}
                  </span>
                  <span className="rounded-lg bg-white/15 px-2.5 py-0.5 text-slate-100">
                    {activeTopic.categoryDe}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
                  {activeTopic.title}
                </h3>
                <p dir="rtl" className="text-sm font-semibold text-amber-200/95">
                  {activeTopic.titleAr}
                </p>
              </div>

              {/* SPEAKING COUNTDOWN TIMER */}
              <div className="inline-flex h-10 items-center gap-1.5 self-start rounded-xl border border-white/20 bg-white/10 px-3 text-xs font-extrabold tabular-nums text-white shrink-0">
                <Clock className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                <span>{formatCountdownSeconds(secondsLeft)}</span>
                <button
                  type="button"
                  aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                  onClick={() => setTimerRunning((prev) => !prev)}
                  className="ml-1 rounded-md p-1 text-white hover:bg-white/20 cursor-pointer"
                >
                  {timerRunning ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Timer zurücksetzen"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(180);
                  }}
                  className="rounded-md p-1 text-slate-200 hover:bg-white/20 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* TOPIC PREV/NEXT QUICK SWITCHER */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/15">
              <button
                type="button"
                disabled={!prevTopic}
                onClick={() => prevTopic && handleOpenTopic(prevTopic)}
                className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 px-3 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {prevTopic ? `Thema ${prevTopic.numberLabel}` : 'Erstes Thema'}
                </span>
              </button>

              <button
                type="button"
                disabled={!nextTopic}
                onClick={() => nextTopic && handleOpenTopic(nextTopic)}
                className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 px-3 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <span>
                  {nextTopic ? `Thema ${nextTopic.numberLabel}` : 'Letztes Thema'}
                </span>
                {nextTopic &&
                  !isTelcB2MuendlichT23Unlocked(nextTopic, hasFullAccess, isAdmin) && (
                    <Lock className="h-3 w-3 text-[#FBBF24]" aria-hidden="true" />
                  )}
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* TWO-PART EXAM SHEET: TEIL 2 MAGAZINE ARTICLE + TEIL 3 PROBLEM-SOLVING */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT / MAIN: TEIL 2 DISKUSSION (ZEITSCHRIFTENTEXT) */}
            <article
              data-testid="b2-muendlich-teil2-card"
              className="lg:col-span-7 rounded-2xl border border-slate-200/90 border-l-4 border-l-[#162647] bg-white p-5 sm:p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#162647] text-[#FBBF24]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-wide text-[#C81E1E]">
                      Teil 2 · Diskussion (ca. 3 Min.)
                    </p>
                    <h4 className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
                      Zeitschriftentext
                    </h4>
                  </div>
                </div>

                {/* TTS AUDIO CONTROLS: 🔊 TEXT ANHÖREN + 0.85x / 1.0x */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-lg border border-slate-200 bg-[#F8FAFC] p-0.5 text-[11px] font-extrabold">
                    <button
                      type="button"
                      onClick={() => setSpeechRate(0.85)}
                      className={`rounded-md px-2 py-1 transition-colors cursor-pointer ${
                        speechRate === 0.85
                          ? 'bg-[#162647] text-white'
                          : 'text-slate-600 hover:text-[#162647]'
                      }`}
                    >
                      0.85x
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpeechRate(1.0)}
                      className={`rounded-md px-2 py-1 transition-colors cursor-pointer ${
                        speechRate === 1.0
                          ? 'bg-[#162647] text-white'
                          : 'text-slate-600 hover:text-[#162647]'
                      }`}
                    >
                      1.0x
                    </button>
                  </div>

                  <button
                    type="button"
                    data-testid="b2-muendlich-listen-article-btn"
                    onClick={() =>
                      speakGerman(
                        getTelcB2MuendlichT23ArticleSpeechText(activeTopic),
                        `article-${activeTopic.id}`
                      )
                    }
                    className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold text-white transition-colors cursor-pointer shadow-xs ${
                      speakingKey === `article-${activeTopic.id}`
                        ? 'bg-[#162647] hover:bg-[#1E335C]'
                        : 'bg-[#C81E1E] hover:bg-[#AE1919]'
                    }`}
                  >
                    {speakingKey === `article-${activeTopic.id}` ? (
                      <>
                        <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Vorlesen stoppen</span>
                      </>
                    ) : (
                      <span>🔊 Text anhören</span>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 space-y-1.5">
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                  {activeTopic.teil2.instructionDe}
                </p>
                <p
                  dir="rtl"
                  className="text-xs font-medium text-slate-500 leading-relaxed"
                >
                  {TELC_B2_MUENDLICH_T2_INSTRUCTION_AR}
                </p>
              </div>

              <div className="space-y-3.5 pt-1">
                <h5 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                  {activeTopic.title}
                </h5>
                {activeTopic.teil2.articleParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-[15px] leading-relaxed text-slate-800"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>

            {/* RIGHT COLUMN: TEIL 3 PROBLEMLÖSUNG */}
            <aside className="lg:col-span-5 space-y-4">
              <div
                data-testid="b2-muendlich-teil3-card"
                className="rounded-2xl border-2 border-[#C81E1E]/25 bg-white p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-rose-100">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FEF2F2] border border-rose-200 text-[#C81E1E]">
                      <Handshake className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-wide text-[#C81E1E]">
                        Teil 3 · Problemlösung (ca. 3 Min.)
                      </p>
                      <h4 className="font-display text-base font-extrabold text-[#162647]">
                        {activeTopic.teil3.titleDe}
                      </h4>
                    </div>
                  </div>
                </div>

                <p dir="rtl" className="text-xs font-semibold text-slate-500">
                  {activeTopic.teil3.titleAr}
                </p>

                <div className="rounded-xl border border-slate-200/85 bg-[#F8FAFC] p-4">
                  <p className="text-sm leading-relaxed font-medium text-[#162647]">
                    {activeTopic.teil3.promptDe}
                  </p>
                </div>

                <button
                  type="button"
                  data-testid="b2-muendlich-listen-teil3-btn"
                  onClick={() =>
                    speakGerman(
                      getTelcB2MuendlichT23Teil3SpeechText(activeTopic),
                      `teil3-${activeTopic.id}`
                    )
                  }
                  className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-extrabold transition-colors cursor-pointer ${
                    speakingKey === `teil3-${activeTopic.id}`
                      ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                      : 'border-slate-200 bg-white text-[#162647] hover:border-[#162647]/45'
                  }`}
                >
                  {speakingKey === `teil3-${activeTopic.id}` ? (
                    <>
                      <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Aufgabe stoppen</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                      <span>Aufgaben-Impuls anhören (de-DE)</span>
                    </>
                  )}
                </button>
              </div>
            </aside>
          </div>

          {/* COLLAPSIBLE BILINGUAL REDEMITTEL- & ARGUMENTATIONSHILFE (DE & AR) */}
          <div className="rounded-2xl border border-emerald-200 bg-white shadow-xs overflow-hidden">
            <button
              type="button"
              data-testid="b2-muendlich-help-toggle"
              aria-expanded={showHelp}
              onClick={() => setShowHelp((prev) => !prev)}
              className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-emerald-50/45 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <Lightbulb className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm sm:text-base font-extrabold text-[#162647]">
                    {showHelp
                      ? 'Redemittel- & Argumentationshilfe ausblenden'
                      : 'Redemittel- & Argumentationshilfe aufklappen (Deutsch & Arabisch)'}
                  </p>
                  <p className="text-xs text-slate-500">
                    Pro- &amp; Contra-Stichpunkte · Meinungsäußerung &amp; Begründung · Konkrete
                    Lösungsvorschläge für Teil 3
                  </p>
                </div>
              </div>
              {showHelp ? (
                <ChevronUp className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
              )}
            </button>

            {showHelp && (
              <div
                data-testid="b2-muendlich-help-content"
                className="border-t border-emerald-100 bg-[#F8FAFC] p-5 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* PRO */}
                  <div className="rounded-xl border border-emerald-200 bg-white p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-emerald-100">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
                        <ThumbsUp className="h-4 w-4" aria-hidden="true" />
                        <span>Pro-Argumente (Teil 2)</span>
                      </span>
                      <span dir="rtl" className="text-xs font-bold text-emerald-700">
                        الحجج المؤيدة
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {activeTopic.help.proArguments.map((item, idx) => (
                        <li
                          key={idx}
                          className="rounded-lg bg-emerald-50/50 border border-emerald-100 p-3 space-y-1"
                        >
                          <p className="text-xs sm:text-sm font-semibold text-[#162647] leading-relaxed">
                            {item.de}
                          </p>
                          <p dir="rtl" className="text-xs text-slate-600 leading-relaxed">
                            {item.ar}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CONTRA */}
                  <div className="rounded-xl border border-rose-200 bg-white p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-rose-100">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C81E1E]">
                        <ThumbsDown className="h-4 w-4" aria-hidden="true" />
                        <span>Contra-Argumente (Teil 2)</span>
                      </span>
                      <span dir="rtl" className="text-xs font-bold text-[#C81E1E]">
                        الحجج المعارضة
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {activeTopic.help.contraArguments.map((item, idx) => (
                        <li
                          key={idx}
                          className="rounded-lg bg-rose-50/50 border border-rose-100 p-3 space-y-1"
                        >
                          <p className="text-xs sm:text-sm font-semibold text-[#162647] leading-relaxed">
                            {item.de}
                          </p>
                          <p dir="rtl" className="text-xs text-slate-600 leading-relaxed">
                            {item.ar}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* MEINUNGSÄUSSERUNG & BEGRÜNDUNG */}
                  <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#162647]">
                        <MessageSquareQuote className="h-4 w-4 text-[#162647]" aria-hidden="true" />
                        <span>Meinungsäußerung &amp; Begründung</span>
                      </span>
                      <span dir="rtl" className="text-xs font-bold text-slate-500">
                        التعبير عن الرأي والتعليل
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {activeTopic.help.opinionPhrases.map((item, idx) => {
                        const pKey = `op-${activeTopic.id}-${idx}`;
                        return (
                          <li
                            key={idx}
                            className="rounded-lg bg-[#F8FAFC] border border-slate-200/80 p-3 space-y-1"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-xs sm:text-sm font-semibold text-[#162647] leading-relaxed">
                                {item.de}
                              </p>
                              <button
                                type="button"
                                aria-label={`Redemittel vorlesen: ${item.de}`}
                                onClick={() => speakGerman(item.de, pKey)}
                                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border cursor-pointer transition-colors ${
                                  speakingKey === pKey
                                    ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                                    : 'border-slate-200 bg-white text-slate-600 hover:text-[#162647]'
                                }`}
                              >
                                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                            <p dir="rtl" className="text-xs text-slate-600 leading-relaxed">
                              {item.ar}
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* LÖSUNGSVORSCHLÄGE TEIL 3 */}
                  <div className="rounded-xl border border-amber-200 bg-white p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-amber-100">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-900">
                        <Handshake className="h-4 w-4 text-amber-700" aria-hidden="true" />
                        <span>Lösungsvorschläge (Teil 3 · Problemlösung)</span>
                      </span>
                      <span dir="rtl" className="text-xs font-bold text-amber-800">
                        مقترحات الحل للجزء 3
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {activeTopic.help.solutionIdeas.map((item, idx) => {
                        const sKey = `sol-${activeTopic.id}-${idx}`;
                        return (
                          <li
                            key={idx}
                            className="rounded-lg bg-amber-50/50 border border-amber-100 p-3 space-y-1"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-xs sm:text-sm font-semibold text-[#162647] leading-relaxed">
                                {item.de}
                              </p>
                              <button
                                type="button"
                                aria-label={`Lösungsvorschlag vorlesen: ${item.de}`}
                                onClick={() => speakGerman(item.de, sKey)}
                                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border cursor-pointer transition-colors ${
                                  speakingKey === sKey
                                    ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                                    : 'border-slate-200 bg-white text-slate-600 hover:text-[#162647]'
                                }`}
                              >
                                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                            <p dir="rtl" className="text-xs text-slate-600 leading-relaxed">
                              {item.ar}
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
