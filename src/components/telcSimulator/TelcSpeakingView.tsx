import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CalendarCheck,
  CheckSquare,
  Eye,
  EyeOff,
  MessageSquare,
  Mic,
  Square,
  ThumbsDown,
  ThumbsUp,
  Users,
  Volume2,
} from 'lucide-react';
import {
  TELC_SPEAKING_PART1_CARDS,
  TELC_SPEAKING_PART2_TOPICS,
  TELC_SPEAKING_PART3_TASKS,
  TELC_SPEAKING_REDEMITTEL,
} from '../../data/telcSimulator/telcSpeakingData';
import { TelcSimLevel } from '../../types/telcSimulator';
import {
  PREFERRED_VOICE_STORAGE_KEY,
  SPEECH_CANCEL_DELAY_MS,
  pickBestGermanVoice,
} from '../../utils/germanVoiceSelection';
import { countGermanWords } from '../../utils/telcSimulatorEngine';

type SpeakingPartTab = 'part1' | 'part2' | 'part3';

export const TelcSpeakingView: React.FC = () => {
  const [activePart, setActivePart] = useState<SpeakingPartTab>('part1');
  const [levelFilter, setLevelFilter] = useState<'all' | TelcSimLevel>('all');

  const [selectedPart1Id, setSelectedPart1Id] = useState<string>(TELC_SPEAKING_PART1_CARDS[0].id);
  const [selectedPart2Id, setSelectedPart2Id] = useState<string>(TELC_SPEAKING_PART2_TOPICS[0].id);
  const [selectedPart3Id, setSelectedPart3Id] = useState<string>(TELC_SPEAKING_PART3_TASKS[0].id);

  const [showSamplePresentation, setShowSamplePresentation] = useState(true);
  const [showSampleDialogue, setShowSampleDialogue] = useState(true);

  // Clean single-voice TTS for reading sample presentations / dialogues aloud
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const stopSpeech = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setSpeakingId(null);
  }, []);

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  const speakGermanText = useCallback(
    (id: string, text: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      if (speakingId === id) {
        stopSpeech();
        return;
      }
      stopSpeech();
      timeoutRef.current = window.setTimeout(() => {
        const voices = window.speechSynthesis.getVoices();
        let preferredUri: string | null = null;
        try {
          preferredUri = window.localStorage.getItem(PREFERRED_VOICE_STORAGE_KEY);
        } catch {
          preferredUri = null;
        }
        const voice = pickBestGermanVoice(voices, preferredUri);
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = voice?.lang || 'de-DE';
        if (voice) utterance.voice = voice;
        utterance.rate = 0.95;
        utterance.onstart = () => setSpeakingId(id);
        utterance.onend = () => {
          if (utteranceRef.current === utterance) {
            utteranceRef.current = null;
            setSpeakingId(null);
          }
        };
        utterance.onerror = () => {
          if (utteranceRef.current === utterance) {
            utteranceRef.current = null;
            setSpeakingId(null);
          }
        };
        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      }, SPEECH_CANCEL_DELAY_MS);
    },
    [speakingId, stopSpeech]
  );

  const filteredPart1 = useMemo(
    () =>
      levelFilter === 'all'
        ? TELC_SPEAKING_PART1_CARDS
        : TELC_SPEAKING_PART1_CARDS.filter((c) => c.level === levelFilter),
    [levelFilter]
  );
  const filteredPart2 = useMemo(
    () =>
      levelFilter === 'all'
        ? TELC_SPEAKING_PART2_TOPICS
        : TELC_SPEAKING_PART2_TOPICS.filter((c) => c.level === levelFilter),
    [levelFilter]
  );
  const filteredPart3 = useMemo(
    () =>
      levelFilter === 'all'
        ? TELC_SPEAKING_PART3_TASKS
        : TELC_SPEAKING_PART3_TASKS.filter((c) => c.level === levelFilter),
    [levelFilter]
  );

  const currentPart1 =
    filteredPart1.find((c) => c.id === selectedPart1Id) ?? filteredPart1[0] ?? TELC_SPEAKING_PART1_CARDS[0];
  const currentPart2 =
    filteredPart2.find((c) => c.id === selectedPart2Id) ?? filteredPart2[0] ?? TELC_SPEAKING_PART2_TOPICS[0];
  const currentPart3 =
    filteredPart3.find((c) => c.id === selectedPart3Id) ?? filteredPart3[0] ?? TELC_SPEAKING_PART3_TASKS[0];

  const handleSwitchPart = (next: SpeakingPartTab) => {
    stopSpeech();
    setActivePart(next);
  };

  return (
    <div className="space-y-6" data-testid="telc-speaking-view">
      {/* Header & Part Sub-Tabs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
              <Mic className="w-4 h-4" />
              Mündliche Prüfung · telc Deutsch B1 &amp; B2 (Paarprüfung)
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1426]">
              Sprechkarten, Muster-Präsentationen, Diskussion &amp; Dialogbeispiele
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Trainieren Sie alle drei offiziellen Teile der mündlichen telc-Prüfung mit prüfungsauthentischen Themenkarten,
              ausformulierten B2-Muster-Präsentationen, Pro-&amp;-Contra-Redemitteln und realistischen Planungsdialogen.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-[#F8FAFC] p-1">
            {[
              { id: 'all', label: 'Alle Niveaus' },
              { id: 'B2', label: 'B2' },
              { id: 'B1', label: 'B1' },
            ].map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                data-testid={`telc-sp-level-${lvl.id}`}
                onClick={() => setLevelFilter(lvl.id as typeof levelFilter)}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                  levelFilter === lvl.id
                    ? 'bg-[#0B1426] text-white'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Official Oral Exam Parts */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-slate-100 pt-4"
          role="tablist"
          aria-label="Teile der mündlichen telc-Prüfung"
        >
          {[
            {
              id: 'part1' as const,
              icon: BookOpen,
              title: 'Teil 1: Präsentation',
              desc: `${TELC_SPEAKING_PART1_CARDS.length} Themenkarten + Muster-Vorträge`,
            },
            {
              id: 'part2' as const,
              icon: MessageSquare,
              title: 'Teil 2: Diskussion',
              desc: `${TELC_SPEAKING_PART2_TOPICS.length} Pro/Contra-Impulse + Redemittel`,
            },
            {
              id: 'part3' as const,
              icon: CalendarCheck,
              title: 'Teil 3: Gemeinsam planen',
              desc: `${TELC_SPEAKING_PART3_TASKS.length} Situationen + Dialogbeispiele`,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activePart === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`telc-sp-tab-${tab.id}`}
                onClick={() => handleSwitchPart(tab.id)}
                className={`rounded-xl border p-3.5 text-left cursor-pointer flex items-start gap-3 ${
                  isActive
                    ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-xs'
                    : 'border-slate-200 bg-[#F8FAFC] text-[#0B1426] hover:border-slate-300 hover:bg-white'
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    isActive ? 'text-amber-300' : 'text-[#C81E1E]'
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-sm font-extrabold">{tab.title}</p>
                  <p
                    className={`text-xs mt-0.5 ${
                      isActive ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {tab.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ======================== TEIL 1: PRÄSENTATION ======================== */}
      {activePart === 'part1' && (
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-5"
          data-testid="telc-speaking-part1"
        >
          {/* Left Card Selector */}
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-1">
              Themenkarten auswählen ({filteredPart1.length})
            </p>
            {filteredPart1.map((card, idx) => {
              const isSelected = currentPart1.id === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  data-testid={`telc-sp1-card-${card.id}`}
                  onClick={() => {
                    stopSpeech();
                    setSelectedPart1Id(card.id);
                  }}
                  className={`w-full text-left rounded-xl border p-3.5 transition cursor-pointer ${
                    isSelected
                      ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-[#0B1426] hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[11px] font-extrabold ${
                        isSelected ? 'text-amber-300' : 'text-[#C81E1E]'
                      }`}
                    >
                      Karte {idx + 1}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold ${
                        isSelected
                          ? 'bg-white/15 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      telc {card.level}
                    </span>
                  </div>
                  <p className="text-sm font-extrabold leading-snug">{card.title}</p>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <span className="inline-block rounded-md bg-[#0B1426] px-2.5 py-0.5 text-xs font-extrabold text-amber-300">
                  Teil 1 · Präsentation (telc {currentPart1.level})
                </span>
                <h4 className="text-xl font-extrabold text-[#0B1426]">
                  {currentPart1.title}
                </h4>
                <p className="text-xs font-semibold text-slate-500">{currentPart1.subtitle}</p>
              </div>
              <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">
                Sprechzeit: ca. 1,5–2 Min.
              </span>
            </div>

            {/* Stichpunkte */}
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426] flex items-center gap-1.5">
                <CheckSquare className="w-4 h-4 text-[#C81E1E]" />
                Leitpunkte / Stichpunkte für Ihren Vortrag
              </p>
              <ul className="space-y-2 text-sm text-slate-800">
                {currentPart1.bulletPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#0B1426] text-[11px] font-extrabold text-amber-300 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Muster-Präsentation */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h5 className="text-sm font-extrabold text-[#0B1426]">
                    Muster-Präsentation (Prüfungsniveau)
                  </h5>
                  <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-extrabold text-emerald-800">
                    {countGermanWords(currentPart1.samplePresentation)} Wörter
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid="telc-sp1-tts-btn"
                    onClick={() =>
                      speakGermanText(currentPart1.id, currentPart1.samplePresentation)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-extrabold text-amber-300 hover:bg-slate-800 transition cursor-pointer"
                  >
                    {speakingId === currentPart1.id ? (
                      <>
                        <Square className="w-3.5 h-3.5" />
                        Vorlesen stoppen
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        Muster-Vortrag anhören
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    data-testid="telc-sp1-toggle-sample"
                    onClick={() => setShowSamplePresentation((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                  >
                    {showSamplePresentation ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Verbergen (selbst üben)
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Muster-Präsentation zeigen
                      </>
                    )}
                  </button>
                </div>
              </div>

              {showSamplePresentation ? (
                <div
                  data-testid="telc-sp1-sample-text"
                  className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 text-sm text-slate-800 leading-relaxed whitespace-pre-line"
                >
                  {currentPart1.samplePresentation}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-xs font-semibold text-slate-600">
                  Üben Sie jetzt frei anhand der 4 Stichpunkte oben (ca. 1,5–2 Minuten) und blenden Sie danach die Muster-Präsentation zum Vergleich ein.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================== TEIL 2: DISKUSSION ======================== */}
      {activePart === 'part2' && (
        <div className="space-y-6" data-testid="telc-speaking-part2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Topic Selector */}
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-1">
                Diskussionsimpulse ({filteredPart2.length})
              </p>
              {filteredPart2.map((topic, idx) => {
                const isSelected = currentPart2.id === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    data-testid={`telc-sp2-card-${topic.id}`}
                    onClick={() => {
                      stopSpeech();
                      setSelectedPart2Id(topic.id);
                    }}
                    className={`w-full text-left rounded-xl border p-3.5 transition cursor-pointer ${
                      isSelected
                        ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-xs'
                        : 'border-slate-200 bg-white text-[#0B1426] hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-[11px] font-extrabold ${
                          isSelected ? 'text-amber-300' : 'text-[#C81E1E]'
                        }`}
                      >
                        Impuls {idx + 1}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold ${
                          isSelected
                            ? 'bg-white/15 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        telc {topic.level}
                      </span>
                    </div>
                    <p className="text-sm font-extrabold leading-snug">{topic.title}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Discussion Card */}
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-xs">
              <div className="space-y-1.5 border-b border-slate-100 pb-4">
                <span className="inline-block rounded-md bg-[#C81E1E] px-2.5 py-0.5 text-xs font-extrabold text-white">
                  Teil 2 · Diskussion (telc {currentPart2.level})
                </span>
                <h4 className="text-xl font-extrabold text-[#0B1426]">{currentPart2.title}</h4>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Ausgangstext / Diskussionsimpuls
                </p>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {currentPart2.impulseText}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Pro Arguments */}
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 space-y-2.5">
                  <h5 className="text-sm font-extrabold text-emerald-900 flex items-center gap-1.5">
                    <ThumbsUp className="w-4 h-4 text-emerald-700" />
                    Pro-Argumente (Dafür)
                  </h5>
                  <ul className="space-y-2 text-xs sm:text-sm text-emerald-950">
                    {currentPart2.proArguments.map((arg, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-extrabold text-emerald-700">+</span>
                        <span className="leading-snug">{arg}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contra Arguments */}
                <div className="rounded-xl border border-red-200 bg-red-50/60 p-4 space-y-2.5">
                  <h5 className="text-sm font-extrabold text-red-950 flex items-center gap-1.5">
                    <ThumbsDown className="w-4 h-4 text-[#C81E1E]" />
                    Contra-Argumente (Dagegen)
                  </h5>
                  <ul className="space-y-2 text-xs sm:text-sm text-red-950">
                    {currentPart2.contraArguments.map((arg, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-extrabold text-[#C81E1E]">–</span>
                        <span className="leading-snug">{arg}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Redemittel-Box */}
          <section
            data-testid="telc-speaking-redemittel-box"
            className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-extrabold text-[#0B1426] flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#C81E1E]" />
                Redemittel-Box für die Diskussion (telc B1 &amp; B2)
              </h4>
              <span className="text-xs font-bold text-slate-500">
                Meinung äußern · Zustimmen · Widersprechen · Nachfragen
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TELC_SPEAKING_REDEMITTEL.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2"
                >
                  <h5 className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426]">
                    {group.title}
                  </h5>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800">
                    {group.phrases.map((phrase, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#C81E1E] font-extrabold">›</span>
                        <span>„{phrase}“</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ======================== TEIL 3: GEMEINSAM PLANEN ======================== */}
      {activePart === 'part3' && (
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-5"
          data-testid="telc-speaking-part3"
        >
          {/* Left Scenario Selector */}
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-1">
              Planungsaufgaben ({filteredPart3.length})
            </p>
            {filteredPart3.map((task, idx) => {
              const isSelected = currentPart3.id === task.id;
              return (
                <button
                  key={task.id}
                  type="button"
                  data-testid={`telc-sp3-card-${task.id}`}
                  onClick={() => {
                    stopSpeech();
                    setSelectedPart3Id(task.id);
                  }}
                  className={`w-full text-left rounded-xl border p-3.5 transition cursor-pointer ${
                    isSelected
                      ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-[#0B1426] hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[11px] font-extrabold ${
                        isSelected ? 'text-amber-300' : 'text-[#C81E1E]'
                      }`}
                    >
                      Aufgabe {idx + 1}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold ${
                        isSelected
                          ? 'bg-white/15 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      telc {task.level}
                    </span>
                  </div>
                  <p className="text-sm font-extrabold leading-snug">{task.title}</p>
                </button>
              );
            })}
          </div>

          {/* Right Active Planning Task + Dialogue */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-xs">
            <div className="space-y-1.5 border-b border-slate-100 pb-4">
              <span className="inline-block rounded-md bg-[#0B1426] px-2.5 py-0.5 text-xs font-extrabold text-amber-300">
                Teil 3 · Gemeinsam etwas planen (telc {currentPart3.level})
              </span>
              <h4 className="text-xl font-extrabold text-[#0B1426]">{currentPart3.title}</h4>
              <p className="text-sm text-slate-700 leading-relaxed pt-1">
                {currentPart3.scenario}
              </p>
            </div>

            {/* Leitfragen */}
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426] flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#C81E1E]" />
                Leitfragen für das Planungsgespräch
              </p>
              <ul className="space-y-2 text-sm text-slate-800">
                {currentPart3.guideQuestions.map((q, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#C81E1E] text-[11px] font-extrabold text-white mt-0.5">
                      {i + 1}
                    </span>
                    <span className="leading-snug">{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dialogbeispiel */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h5 className="text-sm font-extrabold text-[#0B1426]">
                  Muster-Dialogbeispiel (Prüfling A &amp; Prüfling B)
                </h5>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid="telc-sp3-tts-btn"
                    onClick={() =>
                      speakGermanText(
                        currentPart3.id,
                        currentPart3.sampleDialogue
                          .map((turn) => `${turn.name}: ${turn.text}`)
                          .join(' ')
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-extrabold text-amber-300 hover:bg-slate-800 transition cursor-pointer"
                  >
                    {speakingId === currentPart3.id ? (
                      <>
                        <Square className="w-3.5 h-3.5" />
                        Vorlesen stoppen
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        Dialog anhören
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    data-testid="telc-sp3-toggle-dialogue"
                    onClick={() => setShowSampleDialogue((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                  >
                    {showSampleDialogue ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Dialog ausblenden
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Dialogbeispiel anzeigen
                      </>
                    )}
                  </button>
                </div>
              </div>

              {showSampleDialogue ? (
                <div data-testid="telc-sp3-dialogue-box" className="space-y-2.5">
                  {currentPart3.sampleDialogue.map((turn, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl border p-3.5 text-sm leading-relaxed ${
                        turn.speaker === 'A'
                          ? 'border-slate-200 bg-[#F8FAFC] text-slate-900'
                          : 'border-amber-200 bg-amber-50/50 text-slate-900'
                      }`}
                    >
                      <p
                        className={`text-xs font-extrabold mb-1 ${
                          turn.speaker === 'A' ? 'text-[#0B1426]' : 'text-[#C81E1E]'
                        }`}
                      >
                        {turn.name}
                      </p>
                      <p>{turn.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-xs font-semibold text-slate-600">
                  Spielen Sie das Planungsgespräch anhand der 4 Leitfragen durch und blenden Sie anschließend das Muster-Dialogbeispiel ein.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
