import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Loader2,
  Mic,
  MicOff,
  Play,
  Search,
  Send,
  Shuffle,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { UserProfile } from '../../types/account';
import type {
  OralExamEvaluation,
  OralExamLevel,
  OralExamMessage,
  OralExamPartId,
  OralExamQuotaStatus,
  OralExamRunMode,
  OralExamScenario,
} from '../../types/oralExaminer';
import {
  filterOralExamScenarios,
  findPairedB2Teil3ScenarioId,
  getCatalogScenariosForLevelAndPart,
  getDefaultCatalogScenario,
  ORAL_EXAMINER_CATALOG_COUNTS,
  pickRandomOralScenario,
} from '../../data/oralExaminerCatalogBridge';
import { ORAL_EXAM_PARTS } from '../../data/oralExaminerScenarios';
import {
  analyzeTranscriptFluency,
  consumeOralExamRound,
  formatCountdownSeconds,
  getExamPartSequence,
  getNextExamPart,
  getOralExamQuotaStatus,
  MAX_DAILY_ORAL_EXAM_ROUNDS,
  normalizeQuotaUserKey,
} from '../../utils/oralExaminerLogic';
import {
  OralExaminerClientError,
  requestOralExamEvaluation,
  requestOralExamTurn,
  requestStartOralExamRound,
} from '../../utils/oralExaminerClient';
import { ExaminerAvatar } from './ExaminerAvatar';
import { OralExaminerEvalCard } from './OralExaminerEvalCard';
import { OralExaminerStudyAidPanel } from './OralExaminerStudyAidPanel';

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<{
    isFinal: boolean;
    0?: { transcript?: string };
  }>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getBrowserSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function pickGermanVoice(synth: SpeechSynthesis): SpeechSynthesisVoice | null {
  const voices = synth.getVoices();
  if (!voices.length) return null;
  const deExact = voices.filter((v) => v.lang.toLowerCase().startsWith('de'));
  if (!deExact.length) return null;
  return (
    deExact.find((v) => /google|anna|markus|petra|stefan|natural/i.test(v.name)) ??
    deExact.find((v) => v.lang.toLowerCase() === 'de-de') ??
    deExact[0]
  );
}

interface OralExaminerViewProps {
  currentUser: UserProfile | null;
  /** Embedded inside Dozenten-Studio tab vs standalone full-page view */
  embedded?: boolean;
  onBackHome?: () => void;
}

export function OralExaminerView({
  currentUser,
  embedded = false,
  onBackHome,
}: OralExaminerViewProps) {
  const userKey = useMemo(
    () => normalizeQuotaUserKey(currentUser?.id || currentUser?.email || 'student'),
    [currentUser?.email, currentUser?.id]
  );

  // Setup state
  const [level, setLevel] = useState<OralExamLevel>('B1');
  const [mode, setMode] = useState<OralExamRunMode>('full');
  const [selectedSinglePart, setSelectedSinglePart] = useState<OralExamPartId>(1);
  const [selectedScenarioIds, setSelectedScenarioIds] = useState<
    Record<string, string>
  >(() => ({
    'B1:1': getDefaultCatalogScenario('B1', 1).id,
    'B1:2': getDefaultCatalogScenario('B1', 2).id,
    'B1:3': getDefaultCatalogScenario('B1', 3).id,
    'B2:1': getDefaultCatalogScenario('B2', 1).id,
    'B2:2': getDefaultCatalogScenario('B2', 2).id,
    'B2:3': getDefaultCatalogScenario('B2', 3).id,
  }));
  const [topicSearchByKey, setTopicSearchByKey] = useState<Record<string, string>>({});

  // Quota state (max 5 rounds / user / day)
  const [quota, setQuota] = useState<OralExamQuotaStatus>(() =>
    getOralExamQuotaStatus(userKey)
  );

  useEffect(() => {
    setQuota(getOralExamQuotaStatus(userKey));
  }, [userKey]);

  // Exam session state
  const [phase, setPhase] = useState<'setup' | 'exam' | 'evaluation'>('setup');
  const [activePart, setActivePart] = useState<OralExamPartId>(1);
  const [partsCovered, setPartsCovered] = useState<OralExamPartId[]>([1]);
  const [messages, setMessages] = useState<OralExamMessage[]>([]);
  const [secondsLeft, setSecondsLeft] = useState<number>(180);
  const [readyForNextPart, setReadyForNextPart] = useState(false);
  const [examinerTip, setExaminerTip] = useState<string | null>(null);
  const [draftText, setDraftText] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [lastInputWasVoice, setLastInputWasVoice] = useState(false);
  const [isSendingTurn, setIsSendingTurn] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<OralExamEvaluation | null>(null);
  const [errorBanner, setErrorBanner] = useState<{
    de: string;
    ar?: string;
  } | null>(null);

  // Voice synthesis & recognition state (free browser Web Speech API, de-DE)
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [micWarning, setMicWarning] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const speechSupported = useMemo(
    () => Boolean(getBrowserSpeechRecognitionCtor()),
    []
  );

  const partSequence = useMemo(
    () => getExamPartSequence(mode, selectedSinglePart),
    [mode, selectedSinglePart]
  );

  const resolveScenarioFor = useCallback(
    (lvl: OralExamLevel, part: OralExamPartId): OralExamScenario => {
      const pool = getCatalogScenariosForLevelAndPart(lvl, part);
      const chosenId = selectedScenarioIds[`${lvl}:${part}`];
      return pool.find((s) => s.id === chosenId) ?? pool[0];
    },
    [selectedScenarioIds]
  );

  const previewPart: OralExamPartId = mode === 'single' ? selectedSinglePart : 1;
  const previewScenario = useMemo(
    () => resolveScenarioFor(level, previewPart),
    [level, previewPart, resolveScenarioFor]
  );
  const activeScenario = useMemo(
    () => resolveScenarioFor(level, activePart),
    [level, activePart, resolveScenarioFor]
  );
  const activePartMeta = ORAL_EXAM_PARTS[level][activePart];
  const nextPart = useMemo(
    () => getNextExamPart(partSequence, activePart),
    [partSequence, activePart]
  );

  const candidateTurnCountInActivePart = useMemo(
    () =>
      messages.filter((m) => m.role === 'candidate' && m.part === activePart).length,
    [messages, activePart]
  );

  const totalCandidateTurns = useMemo(
    () => messages.filter((m) => m.role === 'candidate').length,
    [messages]
  );

  // Stop any browser TTS cleanly
  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech cancel quirks
      }
    }
    setIsSpeaking(false);
    setSpeakingMessageId(null);
  }, []);

  // Read German text aloud with Web Speech API (de-DE) & drive the Gold/Red pulsing ring
  const speakGerman = useCallback(
    (text: string, messageId?: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      const cleaned = text.trim();
      if (!cleaned) return;
      try {
        const synth = window.speechSynthesis;
        synth.cancel();
        const utterance = new SpeechSynthesisUtterance(cleaned);
        utterance.lang = 'de-DE';
        utterance.rate = 0.96;
        utterance.pitch = 1.0;
        const germanVoice = pickGermanVoice(synth);
        if (germanVoice) {
          utterance.voice = germanVoice;
        }
        utterance.onstart = () => {
          setIsSpeaking(true);
          setSpeakingMessageId(messageId ?? null);
        };
        utterance.onend = () => {
          setIsSpeaking(false);
          setSpeakingMessageId(null);
        };
        utterance.onerror = () => {
          setIsSpeaking(false);
          setSpeakingMessageId(null);
        };
        synth.speak(utterance);
      } catch {
        setIsSpeaking(false);
        setSpeakingMessageId(null);
      }
    },
    []
  );

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
    setInterimTranscript('');
  }, []);

  // Cleanup voice engines on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
      stopListening();
    };
  }, [stopSpeaking, stopListening]);

  // Scroll to top cleanly when switching between setup, live exam, and evaluation
  useEffect(() => {
    if (!embedded && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [phase, embedded]);

  // Countdown timer during active exam
  useEffect(() => {
    if (phase !== 'exam') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, activePart]);

  // Scroll conversation to latest turn
  useEffect(() => {
    if (phase === 'exam') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages.length, isSendingTurn, phase]);

  const handleSelectScenario = (
    targetLevel: OralExamLevel,
    part: OralExamPartId,
    scenarioId: string
  ) => {
    setSelectedScenarioIds((prev) => {
      const next = {
        ...prev,
        [`${targetLevel}:${part}`]: scenarioId,
      };
      // For B2 MASTERCLASS, selecting a Teil 2 topic (01–54) automatically pairs the matching Teil 3 task
      if (targetLevel === 'B2' && part === 2) {
        const pairedT3 = findPairedB2Teil3ScenarioId(scenarioId);
        if (pairedT3) {
          next['B2:3'] = pairedT3;
        }
      }
      return next;
    });
  };

  const handleRandomizeTopic = (part: OralExamPartId) => {
    const key = `${level}:${part}`;
    const fullPool = getCatalogScenariosForLevelAndPart(level, part);
    const filteredPool = filterOralExamScenarios(fullPool, topicSearchByKey[key] ?? '');
    const pool = filteredPool.length > 0 ? filteredPool : fullPool;
    const picked = pickRandomOralScenario(pool, selectedScenarioIds[key]);
    if (!picked) return;
    handleSelectScenario(level, part, picked.id);
  };

  const handleStartExam = async () => {
    setErrorBanner(null);
    stopSpeaking();
    stopListening();

    // 1. Check client-side daily quota first
    const localCheck = getOralExamQuotaStatus(userKey);
    if (localCheck.limitReached) {
      setQuota(localCheck);
      setErrorBanner({
        de: localCheck.limitMessageDe,
        ar: localCheck.limitMessageAr,
      });
      return;
    }

    // 2. Confirm & consume round on server (enforces 5 rounds/user/day server-side too)
    try {
      const serverStart = await requestStartOralExamRound(userKey);
      if (!serverStart.allowed) {
        setQuota(serverStart.status);
        setErrorBanner({
          de: serverStart.status.limitMessageDe,
          ar: serverStart.status.limitMessageAr,
        });
        return;
      }
      const localConsumed = consumeOralExamRound(userKey);
      setQuota(
        serverStart.status.usedToday >= localConsumed.status.usedToday
          ? serverStart.status
          : localConsumed.status
      );
    } catch (err) {
      if (err instanceof OralExaminerClientError && err.status === 429) {
        const refreshed = getOralExamQuotaStatus(userKey);
        setQuota({ ...refreshed, usedToday: MAX_DAILY_ORAL_EXAM_ROUNDS, remainingToday: 0, limitReached: true });
        setErrorBanner({
          de: err.message,
          ar: err.limitMessageAr ?? refreshed.limitMessageAr,
        });
        return;
      }
      // If server round-counter ping had a transient issue, still enforce local daily counter
      const localConsumed = consumeOralExamRound(userKey);
      if (!localConsumed.allowed) {
        setQuota(localConsumed.status);
        setErrorBanner({
          de: localConsumed.status.limitMessageDe,
          ar: localConsumed.status.limitMessageAr,
        });
        return;
      }
      setQuota(localConsumed.status);
    }

    const firstPart = partSequence[0];
    const firstScenario = resolveScenarioFor(level, firstPart);
    const openerId = `msg-open-${firstPart}-${Date.now()}`;
    const openerMsg: OralExamMessage = {
      id: openerId,
      role: 'examiner',
      part: firstPart,
      text: firstScenario.examinerOpeningDe,
      createdAt: new Date().toISOString(),
    };

    setActivePart(firstPart);
    setPartsCovered([firstPart]);
    setMessages([openerMsg]);
    setSecondsLeft(ORAL_EXAM_PARTS[level][firstPart].durationMinutes * 60);
    setReadyForNextPart(false);
    setExaminerTip(null);
    setDraftText('');
    setEvaluation(null);
    setPhase('exam');

    if (autoSpeak) {
      window.setTimeout(() => speakGerman(openerMsg.text, openerId), 120);
    }
  };

  const handleToggleMicrophone = () => {
    setMicWarning(null);
    if (isListening) {
      stopListening();
      return;
    }

    const Ctor = getBrowserSpeechRecognitionCtor();
    if (!Ctor) {
      setMicWarning(
        'Ihr Browser unterstützt keine direkte Spracherkennung (Web Speech API). Sie können Ihre Antwort einfach unten eintippen.'
      );
      return;
    }

    // Stop TTS so microphone doesn't record the examiner's voice
    stopSpeaking();

    try {
      const recognition = new Ctor();
      recognition.lang = 'de-DE';
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onstart = () => {
        setIsListening(true);
        setInterimTranscript('');
      };

      recognition.onresult = (event) => {
        let finalChunk = '';
        let interimChunk = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i];
          const text = result[0]?.transcript ?? '';
          if (result.isFinal) {
            finalChunk += text;
          } else {
            interimChunk += text;
          }
        }
        if (finalChunk.trim()) {
          setDraftText((prev) =>
            prev.trim() ? `${prev.trim()} ${finalChunk.trim()}` : finalChunk.trim()
          );
          setLastInputWasVoice(true);
        }
        setInterimTranscript(interimChunk.trim());
      };

      recognition.onerror = (ev) => {
        setIsListening(false);
        setInterimTranscript('');
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
          setMicWarning(
            'Mikrofonzugriff wurde blockiert. Bitte erlauben Sie das Mikrofon im Browser oder tippen Sie Ihre Antwort direkt ein.'
          );
        } else if (ev.error === 'no-speech') {
          setMicWarning('Keine Sprache erkannt – bitte sprechen Sie etwas lauter oder tippen Sie.');
        } else if (ev.error !== 'aborted') {
          setMicWarning('Spracherkennung kurz unterbrochen. Sie können erneut klicken oder tippen.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimTranscript('');
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setMicWarning(
        'Mikrofon konnte nicht gestartet werden. Nutzen Sie einfach das Textfeld als Alternative.'
      );
    }
  };

  const handleSendCandidateReply = async () => {
    const text = draftText.trim();
    if (!text || isSendingTurn) return;

    stopListening();
    stopSpeaking();
    setErrorBanner(null);

    const candidateMsg: OralExamMessage = {
      id: `msg-cand-${Date.now()}`,
      role: 'candidate',
      part: activePart,
      text,
      createdAt: new Date().toISOString(),
      inputSource: lastInputWasVoice ? 'voice' : 'text',
    };

    const partHistoryBefore = messages
      .filter((m) => m.part === activePart)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, candidateMsg]);
    setDraftText('');
    setLastInputWasVoice(false);
    setIsSendingTurn(true);

    try {
      const turnRes = await requestOralExamTurn({
        level,
        part: activePart,
        mode,
        scenarioId: activeScenario.id,
        scenarioTitle: activeScenario.titleDe,
        scenarioImpulse: activeScenario.impulseTextDe,
        examinerDirective: activeScenario.examinerDirectiveDe,
        guidingPoints: activeScenario.guidingPointsDe,
        examinerCounterArguments: activeScenario.examinerCounterArgumentsDe,
        history: partHistoryBefore,
        candidateMessage: text,
        candidateTurnIndex: candidateTurnCountInActivePart + 1,
        userKey,
      });

      const replyId = `msg-exam-${Date.now()}`;
      const examinerMsg: OralExamMessage = {
        id: replyId,
        role: 'examiner',
        part: activePart,
        text: turnRes.replyDe,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, examinerMsg]);
      setReadyForNextPart(Boolean(turnRes.readyForNextPart));
      setExaminerTip(turnRes.examinerTipDe ?? null);

      if (autoSpeak) {
        speakGerman(examinerMsg.text, replyId);
      }
    } catch (err) {
      const messageDe =
        err instanceof Error
          ? err.message
          : 'Der KI-Prüfer konnte gerade nicht antworten. Bitte senden Sie Ihre Antwort erneut.';
      setErrorBanner({ de: messageDe });
      // Restore draft so the user never loses what they spoke/typed
      setDraftText(text);
      setMessages((prev) => prev.filter((m) => m.id !== candidateMsg.id));
    } finally {
      setIsSendingTurn(false);
    }
  };

  const handleAdvanceToNextPart = () => {
    if (!nextPart) return;
    stopSpeaking();
    stopListening();
    setErrorBanner(null);

    const nextScenario = resolveScenarioFor(level, nextPart);
    const openerId = `msg-open-${nextPart}-${Date.now()}`;
    const openerMsg: OralExamMessage = {
      id: openerId,
      role: 'examiner',
      part: nextPart,
      text: nextScenario.examinerOpeningDe,
      createdAt: new Date().toISOString(),
    };

    setActivePart(nextPart);
    setPartsCovered((prev) => (prev.includes(nextPart) ? prev : [...prev, nextPart]));
    setMessages((prev) => [...prev, openerMsg]);
    setSecondsLeft(ORAL_EXAM_PARTS[level][nextPart].durationMinutes * 60);
    setReadyForNextPart(false);
    setExaminerTip(null);
    setDraftText('');

    if (autoSpeak) {
      window.setTimeout(() => speakGerman(openerMsg.text, openerId), 100);
    }
  };

  const handleEvaluateExam = async () => {
    if (totalCandidateTurns === 0 || isEvaluating) return;
    stopSpeaking();
    stopListening();
    setErrorBanner(null);
    setIsEvaluating(true);

    const fluencyStats = analyzeTranscriptFluency(messages);
    const scenarioSummaries = partsCovered.map((p) => {
      const sc = resolveScenarioFor(level, p);
      return {
        part: p,
        title: sc.titleDe,
        guidingPoints: sc.guidingPointsDe,
      };
    });

    try {
      const res = await requestOralExamEvaluation({
        level,
        mode,
        partsCovered,
        scenarioSummaries,
        transcript: messages.map((m) => ({
          role: m.role,
          part: m.part,
          text: m.text,
        })),
        fluencyStats,
        userKey,
      });
      setEvaluation(res.evaluation);
      setPhase('evaluation');
    } catch (err) {
      const messageDe =
        err instanceof Error
          ? err.message
          : 'Die Auswertung konnte gerade nicht erstellt werden. Bitte versuchen Sie es erneut.';
      setErrorBanner({ de: messageDe });
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleBackToSetup = () => {
    stopSpeaking();
    stopListening();
    setErrorBanner(null);
    setPhase('setup');
  };

  const wrapperClass = embedded
    ? 'w-full space-y-6'
    : 'min-h-screen bg-[#F8FAFC] text-slate-900 pb-12';

  const containerClass = embedded
    ? 'w-full space-y-6'
    : 'mx-auto max-w-6xl px-4 sm:px-6 pt-5 sm:pt-7 space-y-6';

  return (
    <div data-testid="oral-examiner-view" className={wrapperClass}>
      {/* Standalone Top Header when launched from logged-in dashboard */}
      {!embedded && (
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0F172A] text-white">
          <div className="h-1 w-full flex" aria-hidden="true">
            <span className="flex-1 bg-[#0F172A]" />
            <span className="flex-1 bg-[#C81E1E]" />
            <span className="flex-1 bg-[#FBBF24]" />
          </div>
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {onBackHome && (
                <button
                  type="button"
                  data-testid="oral-examiner-back-btn"
                  onClick={() => {
                    stopSpeaking();
                    stopListening();
                    onBackHome();
                  }}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-3 text-xs sm:text-sm font-bold text-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span>Zurück</span>
                </button>
              )}
              <div className="flex items-center gap-2.5 min-w-0">
                <ExaminerAvatar size="sm" isSpeaking={isSpeaking} />
                <div className="min-w-0">
                  <h1 className="font-display text-sm sm:text-base font-extrabold tracking-tight text-white truncate">
                    Willkommen bei deinem Prüfer (Mündlich telc)
                  </h1>
                  <p className="text-[11px] font-medium text-[#FBBF24] truncate">
                    GoGermany · Prof. Khalid · telc B1 &amp; B2
                  </p>
                </div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-300 tabular-nums shrink-0">
              <span>
                Heute: <strong className="text-[#FBBF24]">{quota.remainingToday}</strong> /{' '}
                {quota.maxPerDay} Runden frei
              </span>
            </div>
          </div>
        </header>
      )}

      <div className={containerClass}>
        {/* Error / Daily Limit Bilingual Banner */}
        {errorBanner && (
          <div
            role="alert"
            data-testid="oral-examiner-error-banner"
            className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3.5 text-sm text-rose-900 space-y-1.5"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                className="h-4 w-4 shrink-0 text-[#C81E1E] mt-0.5"
                aria-hidden="true"
              />
              <p className="font-semibold leading-snug">{errorBanner.de}</p>
            </div>
            {errorBanner.ar && (
              <p
                dir="rtl"
                lang="ar"
                className="text-right text-sm font-semibold text-rose-950 pt-1 border-t border-rose-200/80"
              >
                {errorBanner.ar}
              </p>
            )}
          </div>
        )}

        {/* ====================================================================
            PHASE 1: SETUP SCREEN (telc B1 / B2 · Komplette Prüfung / Einzelteil)
           ==================================================================== */}
        {phase === 'setup' && (
          <div data-testid="oral-examiner-setup" className="space-y-6">
            {/* Hero Header Card (Schwarz-Rot-Gold + Circular Prof. Khalid Logo) */}
            <div className="rounded-2xl border border-slate-200 bg-[#0F172A] text-white overflow-hidden shadow-md">
              <div className="h-1.5 w-full flex" aria-hidden="true">
                <span className="flex-1 bg-[#1E293B]" />
                <span className="flex-1 bg-[#C81E1E]" />
                <span className="flex-1 bg-[#FBBF24]" />
              </div>

              <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="flex items-center gap-4 min-w-0">
                  <ExaminerAvatar size="lg" isSpeaking={isSpeaking} />
                  <div className="min-w-0 space-y-1">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#FBBF24]">
                      GoGermany · Offizieller telc-Prüfungsablauf · Kostenlos
                    </p>
                    <h2 className="font-display text-xl sm:text-2xl font-black tracking-tight text-white">
                      Willkommen bei deinem Prüfer (Mündlich telc B1 &amp; B2)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Direkt verbunden mit allen {ORAL_EXAMINER_CATALOG_COUNTS.b1Teil2}+
                      {ORAL_EXAMINER_CATALOG_COUNTS.b1Teil3} B1-telc-Spezial-Themen &amp; allen{' '}
                      {ORAL_EXAMINER_CATALOG_COUNTS.b2Teil2} B2-MASTERCLASS-Themen (01–54) inkl.
                      Sprachausgabe (de-DE), Musterlösung &amp; Bewertung DE/AR.
                    </p>
                  </div>
                </div>

                <div className="shrink-0 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3 text-left md:text-right">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Tageskontingent (kostenlos)
                  </div>
                  <div
                    data-testid="oral-quota-counter"
                    className="mt-0.5 font-display text-lg font-black text-[#FBBF24] tabular-nums"
                  >
                    {quota.remainingToday} von {quota.maxPerDay} Runden frei
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Spracheingabe + Texteingabe · 0 € Betrieb
                  </div>
                </div>
              </div>
            </div>

            {/* Bilingual Daily Limit Notice if 5/5 rounds reached */}
            {quota.limitReached && (
              <div
                data-testid="oral-quota-limit-card"
                className="rounded-2xl border border-amber-300 bg-amber-50 p-5 space-y-2"
              >
                <p className="text-sm font-extrabold text-slate-900">
                  {quota.limitMessageDe}
                </p>
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-sm font-bold text-amber-950 text-right pt-2 border-t border-amber-200"
                >
                  {quota.limitMessageAr}
                </p>
              </div>
            )}

            {/* Two-Zone Setup Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left Column: Level + Mode Selection */}
              <div className="lg:col-span-5 space-y-5">
                {/* 1. Niveau wählen */}
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-slate-700">
                    1. Prüfungsniveau wählen
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {(['B1', 'B2'] as OralExamLevel[]).map((lvl) => {
                      const active = level === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          data-testid={`oral-level-${lvl}`}
                          onClick={() => setLevel(lvl)}
                          aria-pressed={active}
                          className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#C81E1E] bg-[#0F172A] text-white shadow-sm'
                              : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display text-lg font-black">
                              telc {lvl}
                            </span>
                            {active && (
                              <CheckCircle2
                                className="h-4 w-4 text-[#FBBF24]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <p
                            className={`mt-1 text-xs leading-snug ${
                              active ? 'text-slate-300' : 'text-slate-600'
                            }`}
                          >
                            {lvl === 'B1'
                              ? `B1 telc Spezial · Teil 2 (${ORAL_EXAMINER_CATALOG_COUNTS.b1Teil2}) & Teil 3 (${ORAL_EXAMINER_CATALOG_COUNTS.b1Teil3})`
                              : `B2 MASTERCLASS · Teil 2 & 3 (01–${ORAL_EXAMINER_CATALOG_COUNTS.b2Teil2})`}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Ablauf wählen */}
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-slate-700">
                    2. Prüfungsablauf wählen
                  </h3>

                  <div className="space-y-2.5">
                    <button
                      type="button"
                      data-testid="oral-mode-full"
                      onClick={() => setMode('full')}
                      aria-pressed={mode === 'full'}
                      className={`w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                        mode === 'full'
                          ? 'border-[#C81E1E] bg-red-50/60 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-extrabold">
                          Komplette Prüfung (Teil 1 → Teil 2 → Teil 3)
                        </span>
                        <span className="text-xs font-bold text-[#C81E1E] tabular-nums whitespace-nowrap">
                          ca. 15 Min.
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Alle 3 offiziellen Prüfungsteile nacheinander mit Gesamtbewertung.
                      </p>
                    </button>

                    <button
                      type="button"
                      data-testid="oral-mode-single"
                      onClick={() => setMode('single')}
                      aria-pressed={mode === 'single'}
                      className={`w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                        mode === 'single'
                          ? 'border-[#C81E1E] bg-red-50/60 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-extrabold">
                          Einzelnen Teil gezielt trainieren
                        </span>
                        <span className="text-xs font-bold text-slate-500 whitespace-nowrap">
                          Teil 1, 2 oder 3
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Perfekt für fokussiertes Training mit sofortiger telc-Auswertung.
                      </p>
                    </button>
                  </div>

                  {mode === 'single' && (
                    <div className="pt-2 grid grid-cols-3 gap-2">
                      {([1, 2, 3] as OralExamPartId[]).map((p) => {
                        const meta = ORAL_EXAM_PARTS[level][p];
                        const active = selectedSinglePart === p;
                        return (
                          <button
                            key={p}
                            type="button"
                            data-testid={`oral-part-select-${p}`}
                            onClick={() => setSelectedSinglePart(p)}
                            aria-pressed={active}
                            className={`rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                              active
                                ? 'border-[#0F172A] bg-[#0F172A] text-white'
                                : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-white'
                            }`}
                          >
                            <div className="text-xs font-extrabold">Teil {p}</div>
                            <div
                              className={`text-[11px] truncate ${
                                active ? 'text-[#FBBF24]' : 'text-slate-500'
                              }`}
                            >
                              {meta.shortTitleDe}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Official Structure Overview + Topic Selection + Launch */}
              <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-900">
                      Prüfungsablauf telc {level} Mündlich
                    </h3>
                    <p className="text-xs text-slate-500">
                      Suchen oder wählen Sie ein Thema – oder lassen Sie den Prüfer auslosen.
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={autoSpeak}
                      onChange={(e) => setAutoSpeak(e.target.checked)}
                      className="h-4 w-4 accent-[#C81E1E] rounded"
                    />
                    <span>Fragen automatisch vorlesen (de-DE)</span>
                  </label>
                </div>

                {/* Official Parts Breakdown with Live Search Filter, Randomizer & Catalog Topic Picker */}
                <div className="space-y-3">
                  {partSequence.map((p) => {
                    const meta = ORAL_EXAM_PARTS[level][p];
                    const key = `${level}:${p}`;
                    const fullPool = getCatalogScenariosForLevelAndPart(level, p);
                    const searchQuery = topicSearchByKey[key] ?? '';
                    const filteredPool = filterOralExamScenarios(fullPool, searchQuery);
                    const chosen = resolveScenarioFor(level, p);
                    const isLargeCatalog = fullPool.length > 6;
                    const chosenInFiltered = filteredPool.some((item) => item.id === chosen.id);
                    const selectOptions = chosenInFiltered
                      ? filteredPool
                      : [chosen, ...filteredPool];

                    return (
                      <div
                        key={p}
                        data-testid={`oral-setup-part-card-${level}-${p}`}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="min-w-0 flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="font-display text-sm font-extrabold text-slate-900">
                              {meta.titleDe}
                            </span>
                            <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
                              ca. {meta.durationMinutes} Min.
                            </span>
                            {isLargeCatalog && (
                              <span
                                data-testid={`oral-catalog-count-${level}-${p}`}
                                className="text-[11px] font-extrabold text-amber-900 bg-amber-100/90 border border-amber-300/80 rounded-md px-2 py-0.5 tabular-nums"
                              >
                                {searchQuery.trim()
                                  ? `${filteredPool.length} von ${fullPool.length} Themen`
                                  : `${fullPool.length} Themen`}
                              </span>
                            )}
                          </div>
                          {fullPool.length > 1 && (
                            <button
                              type="button"
                              data-testid={`oral-randomize-btn-${level}-${p}`}
                              onClick={() => handleRandomizeTopic(p)}
                              className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-[#C81E1E] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Zufallsthema</span>
                            </button>
                          )}
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {meta.candidateTaskDe}
                        </p>

                        {/* Search Filter for B1 (62 / 55 Themen) & B2 (01–54 Themen) */}
                        {isLargeCatalog && (
                          <div className="relative">
                            <Search
                              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400"
                              aria-hidden="true"
                            />
                            <label htmlFor={`scenario-search-${level}-${p}`} className="sr-only">
                              Thema für {level} Teil {p} suchen
                            </label>
                            <input
                              id={`scenario-search-${level}-${p}`}
                              data-testid={`oral-topic-search-${level}-${p}`}
                              type="text"
                              value={searchQuery}
                              onChange={(e) => {
                                const nextQuery = e.target.value;
                                setTopicSearchByKey((prev) => ({
                                  ...prev,
                                  [key]: nextQuery,
                                }));
                                const matches = filterOralExamScenarios(fullPool, nextQuery);
                                if (
                                  matches.length > 0 &&
                                  !matches.some((m) => m.id === chosen.id)
                                ) {
                                  handleSelectScenario(level, p, matches[0].id);
                                }
                              }}
                              placeholder={
                                level === 'B2'
                                  ? 'Nach Nr. (01–54), Thema oder Kategorie suchen…'
                                  : 'Nach Nr., Thema oder Stichwort suchen (z. B. Urlaub, Schule)…'
                              }
                              className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-8 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C81E1E]"
                            />
                            {searchQuery && (
                              <button
                                type="button"
                                aria-label="Suche zurücksetzen"
                                onClick={() =>
                                  setTopicSearchByKey((prev) => ({ ...prev, [key]: '' }))
                                }
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        )}

                        {fullPool.length > 1 && (
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                            <label
                              htmlFor={`scenario-select-${level}-${p}`}
                              className="text-xs font-bold text-slate-700 whitespace-nowrap"
                            >
                              Thema:
                            </label>
                            <select
                              id={`scenario-select-${level}-${p}`}
                              data-testid={`oral-topic-select-${level}-${p}`}
                              value={chosen.id}
                              onChange={(e) =>
                                handleSelectScenario(level, p, e.target.value)
                              }
                              className="flex-1 min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#C81E1E]"
                            >
                              {selectOptions.map((item) => (
                                <option key={item.id} value={item.id}>
                                  {item.titleDe}
                                  {item.categoryLabelDe ? ` — ${item.categoryLabelDe}` : ''}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}

                        {isLargeCatalog && searchQuery.trim() && filteredPool.length === 0 && (
                          <p
                            data-testid={`oral-search-empty-${level}-${p}`}
                            className="text-xs font-semibold text-rose-700"
                          >
                            Kein Thema für „{searchQuery.trim()}“ gefunden. Suchfeld leeren oder
                            Zufallsthema wählen.
                          </p>
                        )}

                        <p dir="rtl" lang="ar" className="text-xs font-semibold text-amber-800 text-right">
                          {chosen.hintAr}
                        </p>

                        {/* Optional collapsible preview of Musterantwort & Redemittel DE/AR */}
                        {chosen.redemittelGroups && chosen.redemittelGroups.length > 0 && (
                          <OralExaminerStudyAidPanel
                            key={`setup-aid-${chosen.id}`}
                            scenario={chosen}
                            compact
                            testId={`oral-setup-study-aid-${level}-${p}`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Primary Launch Action */}
                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-slate-500">
                    Startthema: <strong className="text-slate-800">{previewScenario.titleDe}</strong>
                  </p>
                  <button
                    type="button"
                    data-testid="oral-start-exam-btn"
                    disabled={quota.limitReached}
                    onClick={handleStartExam}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#C81E1E] hover:bg-[#A81818] disabled:bg-slate-300 disabled:text-slate-500 px-6 py-3 text-sm font-extrabold text-white shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>
                      {mode === 'full'
                        ? `Komplette telc-${level}-Prüfung starten`
                        : `telc ${level} · Teil ${selectedSinglePart} starten`}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            PHASE 2: LIVE ORAL EXAM STAGE
           ==================================================================== */}
        {phase === 'exam' && (
          <div data-testid="oral-examiner-live-stage" className="space-y-5">
            {/* Exam Header Bar (GoGermany Schwarz-Rot-Gold + Prof. Khalid Avatar with Speaking Ring) */}
            <div className="rounded-2xl border border-slate-200 bg-[#0F172A] text-white overflow-hidden shadow-md">
              <div className="h-1.5 w-full flex" aria-hidden="true">
                <span className="flex-1 bg-[#1E293B]" />
                <span className="flex-1 bg-[#C81E1E]" />
                <span className="flex-1 bg-[#FBBF24]" />
              </div>

              <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <ExaminerAvatar size="md" isSpeaking={isSpeaking} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-extrabold text-[#FBBF24]">
                      <span>telc {level} Mündlich</span>
                      <span aria-hidden="true">·</span>
                      <span>{activePartMeta.titleDe}</span>
                      {isSpeaking && (
                        <span
                          data-testid="examiner-speaking-label"
                          className="text-rose-300 font-bold"
                        >
                          · Prüfer spricht…
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-base sm:text-lg font-extrabold text-white truncate">
                      {activeScenario.titleDe}
                    </h2>
                  </div>
                </div>

                {/* Timer + Voice Controls + Evaluate */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <div
                    data-testid="oral-exam-timer"
                    className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-sm font-black tabular-nums ${
                      secondsLeft <= 30
                        ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                        : 'border-white/15 bg-white/[0.06] text-[#FBBF24]'
                    }`}
                  >
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{formatCountdownSeconds(secondsLeft)}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (isSpeaking) {
                        stopSpeaking();
                      }
                      setAutoSpeak((prev) => !prev);
                    }}
                    aria-label={autoSpeak ? 'Sprachausgabe ausschalten' : 'Sprachausgabe einschalten'}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-3 text-xs font-bold text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {autoSpeak ? (
                      <>
                        <Volume2 className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                        <span className="hidden sm:inline">Ton an</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        <span className="hidden sm:inline">Ton aus</span>
                      </>
                    )}
                  </button>

                  {isSpeaking && (
                    <button
                      type="button"
                      onClick={stopSpeaking}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-rose-400/40 bg-rose-500/15 hover:bg-rose-500/25 px-3 text-xs font-bold text-rose-200 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Stoppen</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleBackToSetup}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-3 text-xs font-bold text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Abbrechen</span>
                  </button>
                </div>
              </div>

              {/* Part Progression Bar in Full Exam Mode */}
              {mode === 'full' && (
                <div className="px-4 sm:px-5 pb-3.5 flex items-center gap-2 text-xs">
                  {([1, 2, 3] as OralExamPartId[]).map((p) => {
                    const isCurrent = p === activePart;
                    const isDone = partsCovered.includes(p) && p < activePart;
                    return (
                      <div
                        key={p}
                        className={`flex-1 rounded-lg px-2 py-1.5 border text-center font-bold whitespace-nowrap overflow-hidden ${
                          isCurrent
                            ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-[#FBBF24]'
                            : isDone
                              ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                              : 'border-white/10 bg-white/[0.03] text-slate-400'
                        }`}
                      >
                        <span className="sm:hidden">Teil {p}</span>
                        <span className="hidden sm:inline">
                          Teil {p}: {ORAL_EXAM_PARTS[level][p].shortTitleDe}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Two-Zone Exam Body: Scenario Impulse Card (Left) + Interactive Conversation (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left: Official telc Task / Impulse Sheet */}
              <aside
                aria-label="Prüfungsaufgabe und Leitpunkte"
                className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto"
              >
                <div className="space-y-1">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#C81E1E]">
                    Aufgabenkarte · telc {level} · Teil {activePart}
                  </p>
                  <h3 className="font-display text-base font-extrabold text-slate-900">
                    {activeScenario.titleDe}
                  </h3>
                  <p className="text-xs text-slate-500">{activeScenario.subtitleDe}</p>
                </div>

                {/* Topic Impulse: B1 Person A/B statements, B2 full MASTERCLASS article, or Task Prompt */}
                {activeScenario.personAStatementDe && activeScenario.personBStatementDe ? (
                  <div
                    data-testid="oral-b1-statements"
                    className="space-y-2.5 text-xs leading-relaxed text-slate-800"
                  >
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 space-y-1">
                      <p className="text-[11px] font-extrabold uppercase tracking-wide text-emerald-900">
                        Person A
                      </p>
                      <p>„{activeScenario.personAStatementDe}“</p>
                    </div>
                    <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-3 space-y-1">
                      <p className="text-[11px] font-extrabold uppercase tracking-wide text-sky-900">
                        Person B
                      </p>
                      <p>„{activeScenario.personBStatementDe}“</p>
                    </div>
                  </div>
                ) : activeScenario.articleParagraphsDe &&
                  activeScenario.articleParagraphsDe.length > 0 ? (
                  <div
                    data-testid="oral-b2-article"
                    className="rounded-lg bg-slate-50 border border-slate-200/90 p-3 text-xs leading-relaxed text-slate-800 max-h-[240px] overflow-y-auto space-y-2.5"
                  >
                    <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                      Lesetext · {activeScenario.subtitleDe}
                    </p>
                    {activeScenario.articleParagraphsDe.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-lg bg-slate-50 border border-slate-200/90 p-3 text-xs sm:text-sm leading-relaxed text-slate-800">
                    {activeScenario.impulseTextDe}
                  </div>
                )}

                {/* Pro & Contra for B2 Teil 2 Diskussion / B1 Teil 2 */}
                {activeScenario.proPointsDe && activeScenario.contraPointsDe && (
                  <div className="grid grid-cols-1 gap-2.5 text-xs">
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 space-y-1">
                      <p className="font-extrabold text-emerald-900">
                        {level === 'B1' ? 'Argumente Person A' : 'Pro-Argumente'}
                      </p>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                        {activeScenario.proPointsDe.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-3 space-y-1">
                      <p className="font-extrabold text-rose-900">
                        {level === 'B1'
                          ? 'Argumente Person B'
                          : 'Gegenargumente des Prüfers (Contra)'}
                      </p>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                        {activeScenario.contraPointsDe.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-slate-700">
                    Leitpunkte für Ihre Antwort
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {activeScenario.guidingPointsDe.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#C81E1E] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Collapsible Training Aid: Musterantwort & Redemittel DE/AR (hidden by default during live exam) */}
                {activeScenario.redemittelGroups &&
                  activeScenario.redemittelGroups.length > 0 && (
                    <OralExaminerStudyAidPanel
                      key={`live-aid-${activeScenario.id}`}
                      scenario={activeScenario}
                      compact
                      testId="oral-live-study-aid"
                    />
                  )}

                {examinerTip && (
                  <div className="rounded-lg border border-amber-300/80 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-950">
                    {examinerTip}
                  </div>
                )}
              </aside>

              {/* Right: Live Dialogue Feed + Voice & Text Input */}
              <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white shadow-xs flex flex-col overflow-hidden">
                {/* Conversation Messages */}
                <div
                  data-testid="oral-exam-messages"
                  className="p-4 sm:p-5 space-y-4 max-h-[460px] overflow-y-auto bg-slate-50/50"
                >
                  {messages.map((msg) => {
                    const isExaminer = msg.role === 'examiner';
                    const isThisMsgSpeaking =
                      isSpeaking && speakingMessageId === msg.id;

                    if (isExaminer) {
                      return (
                        <div
                          key={msg.id}
                          data-testid="oral-examiner-msg"
                          className="flex items-start gap-3 max-w-[92%]"
                        >
                          <ExaminerAvatar
                            size="sm"
                            isSpeaking={isThisMsgSpeaking}
                            alt="Prof. Khalid · Prüfer"
                          />
                          <div className="min-w-0 space-y-1.5">
                            <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
                              <span className="text-slate-900 font-extrabold">
                                Prof. Khalid · Prüfer
                              </span>
                              <span>· Teil {msg.part}</span>
                            </div>
                            <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 shadow-2xs">
                              {msg.text}
                            </div>
                            <button
                              type="button"
                              onClick={() => speakGerman(msg.text, msg.id)}
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-[#C81E1E] transition-colors cursor-pointer"
                            >
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Nochmals vorlesen</span>
                            </button>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={msg.id}
                        data-testid="oral-candidate-msg"
                        className="flex justify-end"
                      >
                        <div className="max-w-[88%] space-y-1 text-right">
                          <div className="text-[11px] font-bold text-slate-500">
                            Sie ({msg.inputSource === 'voice' ? 'Mikrofon' : 'Text'}) · Teil{' '}
                            {msg.part}
                          </div>
                          <div className="rounded-2xl rounded-tr-sm bg-[#0F172A] px-4 py-3 text-sm leading-relaxed text-white text-left shadow-xs">
                            {msg.text}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {isSendingTurn && (
                    <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                      <ExaminerAvatar size="sm" />
                      <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C81E1E]" />
                        <span>Prüfer hört zu und formuliert die nächste Rückfrage…</span>
                      </span>
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </div>

                {/* Input Deck: Web Speech API Microphone + Textbox Fallback */}
                <div className="border-t border-slate-200 bg-white p-4 space-y-3">
                  {micWarning && (
                    <p className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                      {micWarning}
                    </p>
                  )}

                  {isListening && (
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-900">
                      <span className="inline-flex items-center gap-2">
                        <Mic className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                        <span>
                          Aufnahme läuft (Deutsch) – sprechen Sie jetzt klar ins Mikrofon…
                        </span>
                      </span>
                      {interimTranscript && (
                        <span className="italic text-rose-700 truncate max-w-[260px]">
                          „{interimTranscript}“
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-end">
                    <button
                      type="button"
                      data-testid="oral-mic-btn"
                      onClick={handleToggleMicrophone}
                      disabled={isSendingTurn || isEvaluating}
                      aria-pressed={isListening}
                      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                        isListening
                          ? 'bg-[#C81E1E] text-white shadow-sm'
                          : 'border border-slate-300 bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      {isListening ? (
                        <>
                          <MicOff className="h-4 w-4" aria-hidden="true" />
                          <span>Aufnahme stoppen</span>
                        </>
                      ) : (
                        <>
                          <Mic className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                          <span>{speechSupported ? 'Sprechen (Mikrofon)' : 'Mikrofon testen'}</span>
                        </>
                      )}
                    </button>

                    <div className="flex-1 min-w-0">
                      <label htmlFor="oral-candidate-input" className="sr-only">
                        Ihre Antwort auf Deutsch
                      </label>
                      <textarea
                        id="oral-candidate-input"
                        data-testid="oral-candidate-input"
                        rows={2}
                        value={draftText}
                        onChange={(e) => setDraftText(e.target.value)}
                        onKeyDown={(e) => {
                          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                            e.preventDefault();
                            void handleSendCandidateReply();
                          }
                        }}
                        placeholder="Sprechen Sie per Mikrofon oder schreiben Sie Ihre deutsche Antwort hier…"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C81E1E] resize-none"
                      />
                    </div>

                    <button
                      type="button"
                      data-testid="oral-send-btn"
                      disabled={!draftText.trim() || isSendingTurn || isEvaluating}
                      onClick={() => void handleSendCandidateReply()}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#A81818] disabled:bg-slate-200 disabled:text-slate-400 px-5 py-2.5 text-sm font-extrabold text-white transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0 whitespace-nowrap"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Antworten</span>
                    </button>
                  </div>

                  {/* Next Part & telc Evaluation Action Bar */}
                  <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                    <span className="text-xs text-slate-500">
                      Beiträge in Teil {activePart}:{' '}
                      <strong className="text-slate-800 tabular-nums">
                        {candidateTurnCountInActivePart}
                      </strong>
                      {readyForNextPart && (
                        <span className="ml-2 font-bold text-emerald-700">
                          · Bereit für den nächsten Schritt
                        </span>
                      )}
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      {nextPart && (
                        <button
                          type="button"
                          data-testid="oral-next-part-btn"
                          onClick={handleAdvanceToNextPart}
                          disabled={isSendingTurn || isEvaluating}
                          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                            readyForNextPart
                              ? 'bg-[#FBBF24] hover:bg-[#F59E0B] text-[#0F172A]'
                              : 'border border-slate-300 bg-white hover:bg-slate-50 text-slate-800'
                          }`}
                        >
                          <span>
                            Weiter zu Teil {nextPart} ({ORAL_EXAM_PARTS[level][nextPart].shortTitleDe})
                          </span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}

                      <button
                        type="button"
                        data-testid="oral-evaluate-btn"
                        disabled={totalCandidateTurns === 0 || isSendingTurn || isEvaluating}
                        onClick={() => void handleEvaluateExam()}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 px-4 py-2 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                      >
                        {isEvaluating ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin text-[#FBBF24]" />
                            <span>telc-Auswertung wird erstellt…</span>
                          </>
                        ) : (
                          <>
                            <Award className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                            <span>Prüfung auswerten (DE + AR)</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            PHASE 3: TELC EVALUATION & BILINGUAL FEEDBACK (DE + AR)
           ==================================================================== */}
        {phase === 'evaluation' && evaluation && (
          <OralExaminerEvalCard
            evaluation={evaluation}
            practicedScenarios={partsCovered.map((p) => resolveScenarioFor(level, p))}
            onStartNewExam={() => void handleStartExam()}
            onBackToSetup={handleBackToSetup}
          />
        )}
      </div>
    </div>
  );
}
