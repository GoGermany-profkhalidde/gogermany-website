import {
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  MessageCircle,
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
import {
  filterTelcB2RedemittelGroups,
  TELC_B2_REDEMITTEL,
  TELC_B2_REDEMITTEL_TOTAL_COUNT,
  TELC_B2_SPRECHEN_T1_MASTER,
  TELC_B2_SPRECHEN_T2_MASTER,
  TELC_B2_SPRECHEN_T3_MASTER,
  type TelcB2RedemittelCategoryId,
  type TelcB2VokabelItem,
} from '../../utils/telcB2SprechenMasterLogic';
import { saveExamVocabItem } from '../../utils/unifiedExamCustomStorage';
import {
  formatCountdownSeconds,
  lookupWordTranslation,
} from '../../utils/unifiedExamTrainingLogic';

type TrainerMode = 'teil1' | 'teil2' | 'teil3' | 'redemittel';

export function TelcB2SprechenMasterTrainer() {
  const [mode, setMode] = useState<TrainerMode>('teil1');
  const [selectedT1Id, setSelectedT1Id] = useState<string>(
    TELC_B2_SPRECHEN_T1_MASTER[0]?.id ?? 'b2_s1_01'
  );
  const [selectedT2Id, setSelectedT2Id] = useState<string>(
    TELC_B2_SPRECHEN_T2_MASTER[0]?.id ?? 'b2_s2_01'
  );
  const [selectedT3Id, setSelectedT3Id] = useState<string>(
    TELC_B2_SPRECHEN_T3_MASTER[0]?.id ?? 'b2_s3_01'
  );

  // Interactive states
  const [checkedPoints, setCheckedPoints] = useState<Record<string, boolean>>({});
  const [showMuster, setShowMuster] = useState<boolean>(false);
  const [savedWords, setSavedWords] = useState<Record<string, boolean>>({});
  const [copiedPhrase, setCopiedPhrase] = useState<string | null>(null);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);

  // Redemittel bank filter
  const [rmCategory, setRmCategory] = useState<TelcB2RedemittelCategoryId>('all');
  const [rmQuery, setRmQuery] = useState<string>('');

  // Speaking countdown timer (90s for Teil 1, 180s for Teil 2 & 3)
  const initialSeconds = mode === 'teil1' ? 90 : 180;
  const [secondsLeft, setSecondsLeft] = useState<number>(initialSeconds);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const activeT1 =
    TELC_B2_SPRECHEN_T1_MASTER.find((t) => t.id === selectedT1Id) ??
    TELC_B2_SPRECHEN_T1_MASTER[0];
  const activeT2 =
    TELC_B2_SPRECHEN_T2_MASTER.find((t) => t.id === selectedT2Id) ??
    TELC_B2_SPRECHEN_T2_MASTER[0];
  const activeT3 =
    TELC_B2_SPRECHEN_T3_MASTER.find((t) => t.id === selectedT3Id) ??
    TELC_B2_SPRECHEN_T3_MASTER[0];

  const activeTopicKey =
    mode === 'teil1'
      ? activeT1.id
      : mode === 'teil2'
        ? activeT2.id
        : mode === 'teil3'
          ? activeT3.id
          : 'redemittel';

  useEffect(() => {
    setShowMuster(false);
    setTimerRunning(false);
    setSecondsLeft(mode === 'teil1' ? 90 : 180);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingKey(null);
  }, [mode, activeTopicKey]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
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

  const filteredRedemittelGroups = useMemo(
    () => filterTelcB2RedemittelGroups(rmCategory, rmQuery),
    [rmCategory, rmQuery]
  );

  const stopAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingKey(null);
  };

  const speakGerman = (text: string, key: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingKey === key) {
      stopAudio();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text.replace(/\.\.\./g, ''));
    utter.lang = 'de-DE';
    utter.rate = 0.95;
    const deVoice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.toLowerCase().startsWith('de'));
    if (deVoice) utter.voice = deVoice;
    utter.onend = () => setSpeakingKey(null);
    utter.onerror = () => setSpeakingKey(null);
    setSpeakingKey(key);
    window.speechSynthesis.speak(utter);
  };

  const handleSaveVocab = (v: TelcB2VokabelItem, sourceTitle: string) => {
    const hit = lookupWordTranslation(v.wort.replace(/^(der|die|das)\s+/i, ''));
    saveExamVocabItem({
      id: `telc-b2-sprechen-${v.wort.toLowerCase()}-${Date.now()}`,
      word: v.wort,
      translationAr: hit.translationAr,
      explanationDe: v.erklaerung,
      level: 'B2',
      sourceSetTitle: `TELC B2 · Sprechen · ${sourceTitle}`,
      savedAt: new Date().toISOString(),
    });
    setSavedWords((prev) => ({ ...prev, [v.wort]: true }));
  };

  const handleCopyPhrase = async (phrase: string) => {
    try {
      await navigator.clipboard?.writeText(phrase);
    } catch {
      // clipboard unavailable in restricted contexts
    }
    setCopiedPhrase(phrase);
    window.setTimeout(() => {
      setCopiedPhrase((curr) => (curr === phrase ? null : curr));
    }, 1500);
  };

  const renderVocabAndRedemittelSidebar = (
    vokabeln: TelcB2VokabelItem[],
    sourceTitle: string,
    redemittelSections: { label: string; phrases: string[] }[]
  ) => (
    <div className="lg:col-span-5 space-y-4">
      {/* Wichtige Vokabeln */}
      <div
        data-testid="b2-sprechen-vokabeln-card"
        className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-display text-sm font-extrabold text-[#162647]">
            Wichtige B2-Vokabeln ({vokabeln.length})
          </h4>
          <span className="text-xs font-medium text-slate-400">
            Anhören &amp; speichern
          </span>
        </div>

        <div className="space-y-2.5">
          {vokabeln.map((v, idx) => {
            const audioKey = `vocab-${activeTopicKey}-${idx}`;
            const isSaved = Boolean(savedWords[v.wort]);
            return (
              <div
                key={v.wort}
                className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-extrabold text-[#162647]">{v.wort}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {v.erklaerung}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    data-testid={`b2-vocab-speak-${idx}`}
                    onClick={() => speakGerman(`${v.wort}. ${v.erklaerung}`, audioKey)}
                    className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                      speakingKey === audioKey
                        ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                        : 'border-slate-200 bg-white text-[#162647] hover:border-[#162647]/40'
                    }`}
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Anhören</span>
                  </button>
                  <button
                    type="button"
                    data-testid={`b2-vocab-save-${idx}`}
                    onClick={() => handleSaveVocab(v, sourceTitle)}
                    className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                      isSaved
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-white text-[#162647] hover:border-[#162647]/40'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                        <span>In Merkliste</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                        <span>+ Merkliste</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Passende Redemittel */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3.5">
        <h4 className="font-display text-sm font-extrabold text-[#162647]">
          Passende B2-Redemittel
        </h4>
        <div className="space-y-3">
          {redemittelSections.map((sec) => (
            <div key={sec.label} className="space-y-1.5">
              <p className="text-xs font-extrabold text-[#C81E1E]">{sec.label}</p>
              <div className="space-y-1.5">
                {sec.phrases.map((phrase, idx) => {
                  const pKey = `rm-${sec.label}-${idx}`;
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/75 bg-[#F8FAFC] px-3 py-2"
                    >
                      <p className="text-xs font-medium text-[#162647] leading-relaxed">
                        {phrase}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakGerman(phrase, pKey)}
                        aria-label={`Redemittel vorlesen: ${phrase}`}
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border cursor-pointer transition-colors ${
                          speakingKey === pKey
                            ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:text-[#162647]'
                        }`}
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderMusterloesungBox = (musterloesung: string) => {
    const audioKey = `muster-${activeTopicKey}`;
    const isPlaying = speakingKey === audioKey;
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white shadow-xs overflow-hidden">
        <button
          type="button"
          data-testid="b2-sprechen-muster-toggle"
          aria-expanded={showMuster}
          onClick={() => setShowMuster((prev) => !prev)}
          className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-emerald-50/40 transition-colors cursor-pointer"
        >
          <div>
            <p className="font-display text-sm font-extrabold text-[#162647]">
              {showMuster ? 'Musterlösung ausblenden' : 'Musterlösung anzeigen'}
            </p>
            <p className="text-xs text-slate-500">
              Vollständige B2-Beispielantwort inkl. deutscher Sprachausgabe
            </p>
          </div>
          {showMuster ? (
            <ChevronUp className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
          )}
        </button>

        {showMuster && (
          <div
            data-testid="b2-sprechen-muster-content"
            className="border-t border-slate-100 bg-[#F8FAFC] px-5 py-4 space-y-3"
          >
            <p className="text-sm leading-relaxed text-[#162647] font-medium">
              {musterloesung}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                data-testid="b2-sprechen-muster-audio-btn"
                onClick={() => speakGerman(musterloesung, audioKey)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold text-white transition-colors cursor-pointer ${
                  isPlaying
                    ? 'bg-[#162647] hover:bg-[#1E335C]'
                    : 'bg-[#C81E1E] hover:bg-[#AE1919]'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Vorlesen stoppen</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Musterlösung vorlesen</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderTimerBar = () => (
    <div className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs font-extrabold tabular-nums text-[#162647]">
      <Clock className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
      <span>{formatCountdownSeconds(secondsLeft)}</span>
      <button
        type="button"
        aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
        onClick={() => setTimerRunning((prev) => !prev)}
        className="ml-1 rounded p-1 text-slate-600 hover:bg-slate-200/70 cursor-pointer"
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
          setSecondsLeft(initialSeconds);
        }}
        className="rounded p-1 text-slate-500 hover:bg-slate-200/70 cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <section
      data-testid="telc-b2-sprechen-master-trainer"
      aria-label="telc Deutsch B2 Sprechen & Redemittel Master-Trainer"
      className="space-y-5"
    >
      {/* HEADER + 4-TAB SEGMENTED CONTROL */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-[0_3px_14px_rgba(15,27,51,0.04)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] border border-emerald-200/80 text-emerald-700">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-0.5">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647] tracking-tight">
                telc Deutsch B2 · Sprechen &amp; Redemittel-Studio
              </h2>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                Teil 1 Präsentation · Teil 2 Pro/Kontra-Diskussion · Teil 3 Problemlösung ·{' '}
                {TELC_B2_REDEMITTEL_TOTAL_COUNT} prüfungsrelevante Redemittel &amp; Musterlösungen
              </p>
            </div>
          </div>
          {mode !== 'redemittel' && renderTimerBar()}
        </div>

        <div
          role="tablist"
          aria-label="B2 Sprechen Bereich wählen"
          className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/75"
        >
          {(
            [
              {
                id: 'teil1',
                label: `Teil 1 · Präsentation (${TELC_B2_SPRECHEN_T1_MASTER.length})`,
              },
              {
                id: 'teil2',
                label: `Teil 2 · Diskussion (${TELC_B2_SPRECHEN_T2_MASTER.length})`,
              },
              {
                id: 'teil3',
                label: `Teil 3 · Problemlösung (${TELC_B2_SPRECHEN_T3_MASTER.length})`,
              },
              {
                id: 'redemittel',
                label: `Redemittel-Bank (${TELC_B2_REDEMITTEL_TOTAL_COUNT})`,
              },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`b2-sprechen-mode-${tab.id}`}
                onClick={() => setMode(tab.id)}
                className={`h-9 px-3.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  active
                    ? 'bg-[#162647] text-white shadow-xs'
                    : 'text-[#162647] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* MODE 1: TEIL 1 PRÄSENTATION */}
      {mode === 'teil1' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {TELC_B2_SPRECHEN_T1_MASTER.map((item, idx) => {
              const active = item.id === activeT1.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`b2-t1-card-${item.id}`}
                  onClick={() => setSelectedT1Id(item.id)}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#162647] bg-[#162647] text-white shadow-sm'
                      : 'border-slate-200/90 bg-white text-[#162647] hover:border-[#162647]/45'
                  }`}
                >
                  <p
                    className={`text-[11px] font-bold tabular-nums mb-1 ${
                      active ? 'text-[#FBBF24]' : 'text-slate-400'
                    }`}
                  >
                    Thema {idx + 1} · ca. 1,5 Min.
                  </p>
                  <p className="font-display text-sm font-extrabold leading-snug">
                    {item.thema}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-500">
                    telc Deutsch B2 · Sprechen Teil 1 (Präsentation)
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647]">
                    {activeT1.thema}
                  </h3>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <p className="text-xs font-extrabold text-slate-500">
                    Leitpunkte für deinen Kurzvortrag (zum Abhaken)
                  </p>
                  {activeT1.leitpunkte.map((pt, idx) => {
                    const key = `${activeT1.id}-${idx}`;
                    const checked = Boolean(checkedPoints[key]);
                    return (
                      <button
                        key={key}
                        type="button"
                        data-testid={`b2-t1-point-${idx}`}
                        aria-pressed={checked}
                        onClick={() =>
                          setCheckedPoints((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        className={`w-full flex items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                          checked
                            ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                            : 'border-slate-200/85 bg-[#F8FAFC] hover:bg-white text-[#162647]'
                        }`}
                      >
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            checked
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                        <span>{pt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {renderMusterloesungBox(activeT1.musterloesung)}
            </div>

            {renderVocabAndRedemittelSidebar(activeT1.vokabeln, activeT1.thema, [
              {
                label: 'Einleitung',
                phrases: TELC_B2_REDEMITTEL.sprechen_teil_1_praesentation.einleitung,
              },
              {
                label: 'Hauptteil',
                phrases: TELC_B2_REDEMITTEL.sprechen_teil_1_praesentation.hauptteil,
              },
              {
                label: 'Schluss',
                phrases: TELC_B2_REDEMITTEL.sprechen_teil_1_praesentation.schluss,
              },
            ])}
          </div>
        </div>
      )}

      {/* MODE 2: TEIL 2 DISKUSSION (PRO & KONTRA) */}
      {mode === 'teil2' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TELC_B2_SPRECHEN_T2_MASTER.map((item, idx) => {
              const active = item.id === activeT2.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`b2-t2-card-${item.id}`}
                  onClick={() => setSelectedT2Id(item.id)}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#162647] bg-[#162647] text-white shadow-sm'
                      : 'border-slate-200/90 bg-white text-[#162647] hover:border-[#162647]/45'
                  }`}
                >
                  <p
                    className={`text-[11px] font-bold tabular-nums mb-1 ${
                      active ? 'text-[#FBBF24]' : 'text-slate-400'
                    }`}
                  >
                    Diskussion {idx + 1} · ca. 3 Min.
                  </p>
                  <p className="font-display text-sm font-extrabold leading-snug">
                    {item.titel}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-500">
                    telc Deutsch B2 · Sprechen Teil 2 (Diskussion)
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647]">
                    {activeT2.titel}
                  </h3>
                </div>

                {/* Pro & Kontra 2-column comparison */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-100">
                  <div
                    data-testid="b2-t2-pro-box"
                    className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2.5"
                  >
                    <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
                      <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pro-Argumente</span>
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#162647]">
                      {activeT2.pro_argumente.map((arg, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <Check
                            className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{arg}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    data-testid="b2-t2-kontra-box"
                    className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 space-y-2.5"
                  >
                    <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C81E1E]">
                      <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Kontra-Argumente</span>
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#162647]">
                      {activeT2.kontra_argumente.map((arg, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <X
                            className="h-4 w-4 shrink-0 text-[#C81E1E] mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{arg}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {renderMusterloesungBox(activeT2.musterloesung)}
            </div>

            {renderVocabAndRedemittelSidebar(activeT2.vokabeln, activeT2.titel, [
              {
                label: 'Meinung äußern',
                phrases: TELC_B2_REDEMITTEL.sprechen_teil_2_diskussion.meinung_aeussern,
              },
              {
                label: 'Zustimmen & Widersprechen',
                phrases:
                  TELC_B2_REDEMITTEL.sprechen_teil_2_diskussion
                    .zustimmen_und_widersprechen,
              },
            ])}
          </div>
        </div>
      )}

      {/* MODE 3: TEIL 3 PROBLEMLÖSUNG */}
      {mode === 'teil3' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TELC_B2_SPRECHEN_T3_MASTER.map((item, idx) => {
              const active = item.id === activeT3.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`b2-t3-card-${item.id}`}
                  onClick={() => setSelectedT3Id(item.id)}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#162647] bg-[#162647] text-white shadow-sm'
                      : 'border-slate-200/90 bg-white text-[#162647] hover:border-[#162647]/45'
                  }`}
                >
                  <p
                    className={`text-[11px] font-bold tabular-nums mb-1 ${
                      active ? 'text-[#FBBF24]' : 'text-slate-400'
                    }`}
                  >
                    Planung {idx + 1} · ca. 3 Min.
                  </p>
                  <p className="font-display text-sm font-extrabold leading-snug">
                    {item.titel}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-500">
                    telc Deutsch B2 · Sprechen Teil 3 (Problemlösung)
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647]">
                    {activeT3.titel}
                  </h3>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <p className="text-xs font-extrabold text-slate-500">
                    Gemeinsam planen &amp; einigen (zum Abhaken)
                  </p>
                  {activeT3.aufgabenpunkte.map((pt, idx) => {
                    const key = `${activeT3.id}-${idx}`;
                    const checked = Boolean(checkedPoints[key]);
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={checked}
                        onClick={() =>
                          setCheckedPoints((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        className={`w-full flex items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                          checked
                            ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                            : 'border-slate-200/85 bg-[#F8FAFC] hover:bg-white text-[#162647]'
                        }`}
                      >
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            checked
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                        <span>{pt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {renderMusterloesungBox(activeT3.musterloesung)}
            </div>

            {renderVocabAndRedemittelSidebar(activeT3.vokabeln, activeT3.titel, [
              {
                label: 'Vorschläge machen',
                phrases:
                  TELC_B2_REDEMITTEL.sprechen_teil_3_problemloesung.vorschlaege_machen,
              },
              {
                label: 'Einigung & Abschluss',
                phrases: TELC_B2_REDEMITTEL.sprechen_teil_3_problemloesung.einigung,
              },
            ])}
          </div>
        </div>
      )}

      {/* MODE 4: COMPLETE SEARCHABLE REDEMITTEL-BANK (30 PHRASES) */}
      {mode === 'redemittel' && (
        <div
          data-testid="b2-redemittel-bank"
          className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-5"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/75">
              {(
                [
                  { id: 'all', label: `Alle (${TELC_B2_REDEMITTEL_TOTAL_COUNT})` },
                  { id: 'sprechen_teil_1', label: 'Sprechen Teil 1' },
                  { id: 'sprechen_teil_2', label: 'Sprechen Teil 2' },
                  { id: 'sprechen_teil_3', label: 'Sprechen Teil 3' },
                  { id: 'schreiben_formell', label: 'Schreiben formell' },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  data-testid={`b2-rm-filter-${cat.id}`}
                  onClick={() => setRmCategory(cat.id)}
                  className={`h-8 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                    rmCategory === cat.id
                      ? 'bg-white text-[#162647] shadow-xs'
                      : 'text-slate-600 hover:text-[#162647]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                data-testid="b2-rm-search"
                value={rmQuery}
                onChange={(e) => setRmQuery(e.target.value)}
                placeholder="Redemittel suchen..."
                aria-label="Redemittel durchsuchen"
                className="h-9 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-8 pr-8 text-xs font-semibold text-[#162647] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#162647]/20"
              />
              {rmQuery && (
                <button
                  type="button"
                  onClick={() => setRmQuery('')}
                  aria-label="Suche löschen"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {filteredRedemittelGroups.length === 0 ? (
            <div className="py-10 text-center text-sm font-semibold text-slate-500">
              Keine Redemittel für „{rmQuery}“ gefunden.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRedemittelGroups.map((group) => (
                <div
                  key={group.id}
                  data-testid={`b2-rm-group-${group.id}`}
                  className="rounded-xl border border-slate-200/85 bg-[#F8FAFC] p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200/70">
                    <div>
                      <p className="text-[11px] font-bold text-slate-500">
                        {group.categoryLabelDe}
                      </p>
                      <h4 className="font-display text-sm font-extrabold text-[#162647]">
                        {group.subLabelDe}
                      </h4>
                    </div>
                    <BookOpen className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                  </div>

                  <div className="space-y-2">
                    {group.phrases.map((phrase, idx) => {
                      const pKey = `bank-${group.id}-${idx}`;
                      const isCopied = copiedPhrase === phrase;
                      return (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white px-3 py-2.5"
                        >
                          <p className="text-xs sm:text-sm font-medium text-[#162647] leading-relaxed">
                            {phrase}
                          </p>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => speakGerman(phrase, pKey)}
                              aria-label="Redemittel anhören"
                              className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border cursor-pointer transition-colors ${
                                speakingKey === pKey
                                  ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                                  : 'border-slate-200 bg-[#F8FAFC] text-slate-600 hover:text-[#162647]'
                              }`}
                            >
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopyPhrase(phrase)}
                              aria-label="Redemittel kopieren"
                              className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border cursor-pointer transition-colors ${
                                isCopied
                                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                                  : 'border-slate-200 bg-[#F8FAFC] text-slate-600 hover:text-[#162647]'
                              }`}
                            >
                              {isCopied ? (
                                <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
