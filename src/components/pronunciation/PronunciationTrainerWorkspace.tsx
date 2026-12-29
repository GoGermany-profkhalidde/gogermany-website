import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Headphones,
  Info,
  MessageSquare,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  PHONETIC_SOUND_GUIDES,
  PRONUNCIATION_CATEGORIES,
  PRONUNCIATION_EXERCISES,
  getPronunciationExercisesByCategory,
} from '../../data/pronunciationExercises';
import type {
  PronunciationCategoryId,
  PronunciationEvaluationResult,
  PronunciationExercise,
  PronunciationProgressMap,
} from '../../types/pronunciationTrainer';
import {
  computePronunciationSummary,
  evaluatePronunciation,
  formatRecordingTimer,
  loadPronunciationProgress,
  mergePronunciationScore,
  savePronunciationProgress,
} from '../../utils/pronunciationEvaluator';
import { emitLiveActivity } from '../../utils/liveMonitoringClient';
import { speakGermanText, stopGermanSpeech } from '../learningCenter/LearningCenterSpeech';
import { DialogSpeakingTrainer } from './DialogSpeakingTrainer';

// Browser SpeechRecognition ambient definitions
interface BrowserSpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}
interface BrowserSpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  [index: number]: BrowserSpeechRecognitionAlternative;
}
interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: BrowserSpeechRecognitionResult;
  };
}
interface BrowserSpeechRecognitionErrorEvent {
  error: string;
}
interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((ev: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}
type BrowserSpeechRecognitionCtor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): BrowserSpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: BrowserSpeechRecognitionCtor;
    webkitSpeechRecognition?: BrowserSpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function selectSupportedAudioMimeType(): string | undefined {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return undefined;
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type));
}

function renderStressMarkedSentence(stressMarkedText: string) {
  const parts = stressMarkedText.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      const inner = part.slice(2, -2);
      return (
        <span
          key={idx}
          className="font-black text-[#C81E1E] underline decoration-[#FBBF24] decoration-2 underline-offset-4"
        >
          {inner}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

interface PronunciationTrainerWorkspaceProps {
  userId?: string | null;
  initialCategory?: PronunciationCategoryId | 'all';
  compact?: boolean;
}

export function PronunciationTrainerWorkspace({
  userId = null,
  initialCategory = 'a1-grundlagen',
  compact = false,
}: PronunciationTrainerWorkspaceProps) {
  const [trainerMode, setTrainerMode] = useState<'dialog' | 'pronunciation'>('dialog');
  const [selectedCategory, setSelectedCategory] = useState<PronunciationCategoryId | 'all'>(
    initialCategory
  );
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [showPhonetics, setShowPhonetics] = useState(true);
  const [showTranslations, setShowTranslations] = useState(true);

  // Persisted best scores per sentence
  const [progressMap, setProgressMap] = useState<PronunciationProgressMap>(() =>
    loadPronunciationProgress(userId)
  );
  const [isNewBestBanner, setIsNewBestBanner] = useState(false);

  // Step 1: Model audio playback state
  const [modelSpeakingMode, setModelSpeakingMode] = useState<'normal' | 'slow' | null>(null);

  // Step 2: Recording + SpeechRecognition state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioLevels, setAudioLevels] = useState<number[]>(() => Array(14).fill(14));
  const [liveTranscript, setLiveTranscript] = useState('');
  const [micError, setMicError] = useState<{ titleDe: string; bodyDe: string; bodyAr: string } | null>(
    null
  );
  const [speechRecSupported] = useState<boolean>(() => Boolean(getSpeechRecognitionCtor()));
  const [speechRecNotice, setSpeechRecNotice] = useState<string | null>(null);

  // Step 3: Recorded voice playback
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [isPlayingOwnAudio, setIsPlayingOwnAudio] = useState(false);

  // Step 4: Evaluation result & fallback manual dictation check
  const [evaluation, setEvaluation] = useState<PronunciationEvaluationResult | null>(null);
  const [manualCheckInput, setManualCheckInput] = useState('');

  // Refs for cleanup
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const transcriptBufferRef = useRef<{ finalText: string; interimText: string }>({
    finalText: '',
    interimText: '',
  });
  const timerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const ownAudioElRef = useRef<HTMLAudioElement | null>(null);
  const activeExerciseRef = useRef<PronunciationExercise>(PRONUNCIATION_EXERCISES[0]);
  const recordedUrlRef = useRef<string | null>(null);

  // Reload progress when signed-in user changes
  useEffect(() => {
    setProgressMap(loadPronunciationProgress(userId));
  }, [userId]);

  const categoryExercises = useMemo(
    () => getPronunciationExercisesByCategory(selectedCategory),
    [selectedCategory]
  );

  const safeIdx =
    categoryExercises.length > 0 ? Math.min(exerciseIdx, categoryExercises.length - 1) : 0;
  const currentExercise = categoryExercises[safeIdx] ?? PRONUNCIATION_EXERCISES[0];

  useEffect(() => {
    activeExerciseRef.current = currentExercise;
  }, [currentExercise]);

  const overallSummary = useMemo(
    () => computePronunciationSummary(PRONUNCIATION_EXERCISES, progressMap),
    [progressMap]
  );

  const currentBest = progressMap[currentExercise.id]?.bestScore ?? null;

  const stopVisualizerAndStream = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setAudioLevels(Array(14).fill(14));
  };

  const revokeRecordedAudio = () => {
    if (ownAudioElRef.current) {
      ownAudioElRef.current.pause();
      ownAudioElRef.current.currentTime = 0;
    }
    setIsPlayingOwnAudio(false);
    if (recordedUrlRef.current) {
      URL.revokeObjectURL(recordedUrlRef.current);
      recordedUrlRef.current = null;
    }
    setRecordedAudioUrl(null);
  };

  const resetCurrentAttempt = () => {
    stopGermanSpeech();
    setModelSpeakingMode(null);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore abort errors
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    mediaRecorderRef.current = null;
    stopVisualizerAndStream();
    revokeRecordedAudio();
    transcriptBufferRef.current = { finalText: '', interimText: '' };
    setIsRecording(false);
    setRecordingSeconds(0);
    setLiveTranscript('');
    setMicError(null);
    setSpeechRecNotice(null);
    setEvaluation(null);
    setIsNewBestBanner(false);
    setManualCheckInput('');
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopGermanSpeech();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
      stopVisualizerAndStream();
      if (recordedUrlRef.current) {
        URL.revokeObjectURL(recordedUrlRef.current);
      }
    };
  }, []);

  const handleSelectCategory = (nextCat: PronunciationCategoryId | 'all') => {
    resetCurrentAttempt();
    setSelectedCategory(nextCat);
    setExerciseIdx(0);
  };

  const handleSelectExercise = (idx: number) => {
    resetCurrentAttempt();
    setExerciseIdx(idx);
  };

  const handleNextExercise = () => {
    if (categoryExercises.length === 0) return;
    resetCurrentAttempt();
    setExerciseIdx((prev) => (prev + 1) % categoryExercises.length);
  };

  const handlePrevExercise = () => {
    if (categoryExercises.length === 0) return;
    resetCurrentAttempt();
    setExerciseIdx((prev) => (prev - 1 + categoryExercises.length) % categoryExercises.length);
  };

  // Step 1: Model pronunciation via Web Speech API (de-DE)
  const handleSpeakModel = (mode: 'normal' | 'slow') => {
    if (ownAudioElRef.current) {
      ownAudioElRef.current.pause();
      setIsPlayingOwnAudio(false);
    }
    if (modelSpeakingMode === mode) {
      stopGermanSpeech();
      setModelSpeakingMode(null);
      return;
    }
    const rate = mode === 'slow' ? 0.75 : 1.0;
    const started = speakGermanText(currentExercise.germanText, {
      rate,
      onStart: () => setModelSpeakingMode(mode),
      onEnd: () => setModelSpeakingMode(null),
    });
    if (!started) {
      setModelSpeakingMode(null);
    }
  };

  const finalizeEvaluation = (transcriptText: string) => {
    const ex = activeExerciseRef.current;
    const cleaned = transcriptText.trim();
    const result = evaluatePronunciation(ex.germanText, cleaned, ex.focusSounds);
    setEvaluation(result);

    if (cleaned.length > 0) {
      setProgressMap((prev) => {
        const { next, isNewBest } = mergePronunciationScore(prev, ex.id, result.score);
        savePronunciationProgress(next, userId);
        // Also persist under default guest key so progress remains visible across views
        if (userId) {
          savePronunciationProgress(next, null);
        }
        setIsNewBestBanner(isNewBest);
        return next;
      });
      emitLiveActivity({
        page: 'Aussprache & Sprechtrainer',
        area: 'Deutsch-Lernzentrum',
        activity: `Übt Aussprache (${ex.level}): ${result.score} % Genauigkeit`,
      });
    } else {
      setIsNewBestBanner(false);
    }
  };

  // Step 2: Start Recording (MediaRecorder + Web Audio level meter + SpeechRecognition de-DE)
  const handleStartRecording = async () => {
    stopGermanSpeech();
    setModelSpeakingMode(null);
    revokeRecordedAudio();
    setEvaluation(null);
    setMicError(null);
    setSpeechRecNotice(null);
    setIsNewBestBanner(false);
    setLiveTranscript('');
    transcriptBufferRef.current = { finalText: '', interimText: '' };

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== 'function'
    ) {
      setMicError({
        titleDe: 'Mikrofon in diesem Browser nicht verfügbar',
        bodyDe:
          'Dein Browser unterstützt keine direkte Mikrofon-Aufnahme oder die Seite wird nicht über HTTPS geöffnet. Bitte öffne GoGermany über https://gogermany.club in Chrome, Edge oder Safari.',
        bodyAr:
          'المتصفح الحالي لا يدعم تسجيل الميكروفون مباشرة أو الصفحة غير مفتوحة عبر HTTPS. يرجى فتح GoGermany عبر https://gogermany.club في متصفح Chrome أو Safari.',
      });
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;
      audioChunksRef.current = [];

      // Start MediaRecorder for real voice playback
      const mimeType = selectSupportedAudioMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        const blobType = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type: blobType });
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          recordedUrlRef.current = url;
          setRecordedAudioUrl(url);
        }
        stopVisualizerAndStream();
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250);

      // Start live audio level visualizer via AudioContext AnalyserNode
      try {
        const AudioContextCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioContextCtor) {
          const ctx = new AudioContextCtor();
          audioCtxRef.current = ctx;
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          source.connect(analyser);
          const dataArray = new Uint8Array(analyser.frequencyBinCount);

          const updateLevels = () => {
            analyser.getByteFrequencyData(dataArray);
            const bars: number[] = [];
            for (let i = 0; i < 14; i++) {
              const sample = dataArray[i + 1] ?? 0;
              bars.push(Math.max(14, Math.min(100, Math.round((sample / 255) * 100))));
            }
            setAudioLevels(bars);
            rafRef.current = requestAnimationFrame(updateLevels);
          };
          rafRef.current = requestAnimationFrame(updateLevels);
        }
      } catch {
        // Visualizer is optional; recording continues cleanly
      }

      // Start parallel SpeechRecognition (de-DE)
      const SpeechRecCtor = getSpeechRecognitionCtor();
      if (SpeechRecCtor) {
        try {
          const rec = new SpeechRecCtor();
          rec.lang = 'de-DE';
          rec.continuous = true;
          rec.interimResults = true;
          rec.maxAlternatives = 1;

          rec.onresult = (event) => {
            let finalPart = '';
            let interimPart = '';
            for (let i = 0; i < event.results.length; i++) {
              const res = event.results[i];
              const chunk = res[0]?.transcript ?? '';
              if (res.isFinal) {
                finalPart += `${chunk} `;
              } else {
                interimPart += `${chunk} `;
              }
            }
            transcriptBufferRef.current = {
              finalText: finalPart.trim(),
              interimText: interimPart.trim(),
            };
            const combined = `${finalPart} ${interimPart}`.trim();
            setLiveTranscript(combined);
          };

          rec.onerror = (err) => {
            if (err.error === 'not-allowed' || err.error === 'service-not-allowed') {
              setSpeechRecNotice(
                'Die automatische Browser-Spracherkennung wurde blockiert. Deine Stimmaufnahme funktioniert trotzdem — du kannst dein Gesprochenes unten auch kurz zur Prüfung eintippen.'
              );
            } else if (err.error === 'no-speech') {
              setSpeechRecNotice(
                'Kein deutliches Sprachsignal erkannt — sprich etwas lauter und näher am Mikrofon.'
              );
            }
          };

          recognitionRef.current = rec;
          rec.start();
        } catch {
          setSpeechRecNotice(
            'Automatische Spracherkennung ist in diesem Browser eingeschränkt. Deine Stimmaufnahme wird dennoch gespeichert und kann unten direkt verglichen werden.'
          );
        }
      } else {
        setSpeechRecNotice(
          'Dieser Browser unterstützt keine automatische de-DE Spracherkennung (empfohlen: Chrome, Edge oder Safari). Deine Stimme wird trotzdem aufgenommen und du kannst den Text unten manuell prüfen.'
        );
      }

      // Start recording timer
      setRecordingSeconds(0);
      timerRef.current = window.setInterval(() => {
        setRecordingSeconds((s) => s + 1);
      }, 1000);
      setIsRecording(true);
    } catch (err) {
      stopVisualizerAndStream();
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setMicError({
          titleDe: 'Mikrofon-Zugriff wurde blockiert',
          bodyDe:
            'Klicke in der Adressleiste deines Browsers auf das Schloss- oder Mikrofon-Symbol, wähle „Mikrofon zulassen“ und tippe danach erneut auf „Aufnahme starten“.',
          bodyAr:
            'تم حظر الوصول إلى الميكروفون. اضغط على أيقونة القفل أو الميكروفون في شريط العنوان أعلى المتصفح، اختر «السماح بالميكروفون» ثم اضغط مجدداً على «بدء التسجيل».',
        });
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        setMicError({
          titleDe: 'Kein Mikrofon gefunden',
          bodyDe:
            'Bitte schließe ein Mikrofon oder Headset an bzw. prüfe in den Systemeinstellungen, ob ein Eingabegerät aktiviert ist.',
          bodyAr:
            'لم يتم العثور على ميكروفون متصل. يرجى توصيل سماعة أو التحقق من تفعيل الميكروفون في إعدادات جهازك.',
        });
      } else {
        setMicError({
          titleDe: 'Mikrofon konnte nicht gestartet werden',
          bodyDe:
            'Bitte prüfe die Mikrofon-Freigabe deines Browsers und stelle sicher, dass keine andere App das Mikrofon exklusiv verwendet.',
          bodyAr:
            'تعذر تشغيل الميكروفون. يرجى التأكد من إذن المتصفح وعدم استخدام الميكروفون من قبل تطبيق آخر.',
        });
      }
    }
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        stopVisualizerAndStream();
      }
    } else {
      stopVisualizerAndStream();
    }

    const rec = recognitionRef.current;
    if (rec) {
      let evaluated = false;
      const runEvalOnce = () => {
        if (evaluated) return;
        evaluated = true;
        const combined = `${transcriptBufferRef.current.finalText} ${transcriptBufferRef.current.interimText}`.trim();
        finalizeEvaluation(combined);
      };
      rec.onend = () => {
        recognitionRef.current = null;
        runEvalOnce();
      };
      try {
        rec.stop();
      } catch {
        recognitionRef.current = null;
        runEvalOnce();
      }
      // Safety fallback in case onend does not fire within 650ms
      window.setTimeout(runEvalOnce, 650);
    } else {
      const combined = `${transcriptBufferRef.current.finalText} ${transcriptBufferRef.current.interimText}`.trim();
      if (combined) {
        finalizeEvaluation(combined);
      }
    }
  };

  // Step 3: Toggle recorded voice playback
  const handleToggleOwnAudio = () => {
    const audioEl = ownAudioElRef.current;
    if (!audioEl || !recordedAudioUrl) return;
    stopGermanSpeech();
    setModelSpeakingMode(null);

    if (isPlayingOwnAudio) {
      audioEl.pause();
      setIsPlayingOwnAudio(false);
    } else {
      audioEl.currentTime = 0;
      void audioEl.play().catch(() => {
        setIsPlayingOwnAudio(false);
      });
    }
  };

  const handleManualEvaluate = () => {
    const text = manualCheckInput.trim();
    if (!text) return;
    setLiveTranscript(text);
    finalizeEvaluation(text);
  };

  const activeCategoryMeta =
    selectedCategory === 'all'
      ? null
      : PRONUNCIATION_CATEGORIES.find((c) => c.id === selectedCategory) ?? null;

  const displayedSoundGuides = useMemo(() => {
    const keys =
      evaluation && evaluation.triggeredSoundKeys.length > 0
        ? evaluation.triggeredSoundKeys
        : currentExercise.focusSounds;
    return keys.map((k) => PHONETIC_SOUND_GUIDES[k]).filter(Boolean);
  }, [evaluation, currentExercise.focusSounds]);

  const handleSwitchTrainerMode = (nextMode: 'dialog' | 'pronunciation') => {
    if (nextMode === trainerMode) return;
    stopGermanSpeech();
    setModelSpeakingMode(null);
    setTrainerMode(nextMode);
  };

  return (
    <div className="space-y-6" data-testid="pronunciation-trainer-workspace">
      {/* Top Mode Switcher: Dialog- & Prüfungs-Sprechtrainer (A1–B2) vs. Aussprache- & Phonetik-Labor */}
      <div
        role="tablist"
        aria-label="Sprechtrainer-Modus"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-xs"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            role="tab"
            aria-selected={trainerMode === 'dialog'}
            data-testid="sprechtrainer-mode-dialog"
            onClick={() => handleSwitchTrainerMode('dialog')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap cursor-pointer ${
              trainerMode === 'dialog'
                ? 'bg-[#0B1426] text-[#FBBF24] shadow-xs'
                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Dialog- &amp; Prüfungs-Sprechtrainer (A1–B2)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={trainerMode === 'pronunciation'}
            data-testid="sprechtrainer-mode-pronunciation"
            onClick={() => handleSwitchTrainerMode('pronunciation')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap cursor-pointer ${
              trainerMode === 'pronunciation'
                ? 'bg-[#0B1426] text-[#FBBF24] shadow-xs'
                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Mic className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Aussprache- &amp; Phonetik-Labor ({PRONUNCIATION_EXERCISES.length} Sätze)</span>
          </button>
        </div>

        <p className="hidden xl:block pr-2 text-xs font-medium text-slate-500 whitespace-nowrap">
          13 Dialog-Szenarien (A1–B2) · {PRONUNCIATION_EXERCISES.length} Phonetik-Übungen
        </p>
      </div>

      {trainerMode === 'dialog' ? (
        <DialogSpeakingTrainer compact={compact} />
      ) : (
      <>
      {/* Compact Hero Summary Header */}
      <section className="rounded-2xl border border-slate-200 bg-[#0B1426] p-5 sm:p-6 text-white space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-bold tracking-wide text-[#FBBF24]">
              GoGermany Sprachlabor · Hören · Aufnehmen · Vergleichen · Korrektur
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Interaktiver Aussprache- &amp; Sprechtrainer (A1–B2)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Höre die Muster-Aussprache auf Deutsch, nimm deine eigene Stimme auf, vergleiche beide Aufnahmen direkt und erhalte sofort deine Wort-für-Wort-Korrektur mit Phonetik-Tipps.
            </p>
            <p dir="rtl" lang="ar" className="text-xs sm:text-sm text-[#FBBF24]/90">
              استمع للنطق النموذجي، سجّل صوتك، قارن تسجيلك بالنطق الصحيح، واحصل فوراً على التصحيح كلمة بكلمة مع نصائح النطق.
            </p>
          </div>

          {/* Real Progress Summary (Unboxed tabular figures) */}
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-3 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0 shrink-0">
            <div>
              <p className="text-[11px] text-slate-400">Übungssätze</p>
              <p
                data-testid="pronunciation-total-count"
                className="font-mono text-xl font-extrabold text-white tabular-nums"
              >
                {overallSummary.totalExercises}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Gemeistert (≥85 %)</p>
              <p
                data-testid="pronunciation-mastered-count"
                className="font-mono text-xl font-extrabold text-emerald-400 tabular-nums"
              >
                {overallSummary.masteredCount}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Ø Bestwert</p>
              <p
                data-testid="pronunciation-avg-score"
                className="font-mono text-xl font-extrabold text-[#FBBF24] tabular-nums"
              >
                {overallSummary.practicedCount > 0 ? `${overallSummary.averageBestScore} %` : '—'}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Sprechtrainer-Kategorien"
          className="flex flex-wrap gap-2 border-t border-white/10 pt-4"
        >
          {PRONUNCIATION_CATEGORIES.map((cat) => {
            const count = getPronunciationExercisesByCategory(cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`pron-cat-${cat.id}`}
                onClick={() => handleSelectCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#FBBF24] text-[#0B1426] shadow-sm'
                    : 'bg-white/10 text-slate-100 hover:bg-white/15'
                }`}
              >
                <span>{cat.labelDe}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? 'text-[#0B1426]/80' : 'text-slate-300'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            data-testid="pron-cat-all"
            onClick={() => handleSelectCategory('all')}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#FBBF24] text-[#0B1426] shadow-sm'
                : 'bg-white/10 text-slate-100 hover:bg-white/15'
            }`}
          >
            <span>Alle Übungen</span>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                selectedCategory === 'all' ? 'text-[#0B1426]/80' : 'text-slate-300'
              }`}
            >
              ({PRONUNCIATION_EXERCISES.length})
            </span>
          </button>
        </div>
      </section>

      {/* Main Two-Zone Interactive Workspace */}
      <div className={`grid grid-cols-1 gap-6 ${compact ? 'xl:grid-cols-12' : 'lg:grid-cols-12'} items-start`}>
        {/* LEFT / PRIMARY STAGE (8 cols): 4-Step Trainer */}
        <div className={`${compact ? 'xl:col-span-8' : 'lg:col-span-8'} space-y-5`}>
          {/* =============================================================== */}
          {/* SCHRITT 1: MUSTER-AUSSPRACHE ANHÖREN */}
          {/* =============================================================== */}
          <section
            aria-label="Schritt 1: Muster-Aussprache anhören"
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-extrabold text-[#C81E1E]">Schritt 1</span>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-slate-900">Niveau {currentExercise.level}</span>
                <span aria-hidden="true">·</span>
                <span>{currentExercise.topicDe}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  Satz {safeIdx + 1} / {categoryExercises.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {currentBest !== null && (
                  <span
                    data-testid="pron-current-best"
                    className={`inline-flex items-center gap-1 text-xs font-extrabold tabular-nums ${
                      currentBest >= 85
                        ? 'text-emerald-700'
                        : currentBest >= 60
                          ? 'text-amber-700'
                          : 'text-rose-700'
                    }`}
                  >
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Bestwert: {currentBest} %</span>
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setShowPhonetics((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  {showPhonetics ? (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>IPA &amp; Betonung</span>
                </button>
              </div>
            </div>

            {/* Large Target Sentence Display */}
            <div className="space-y-3">
              <p
                data-testid="pron-target-sentence"
                className="font-display text-2xl sm:text-3xl font-extrabold leading-snug text-slate-900"
              >
                {showPhonetics
                  ? renderStressMarkedSentence(currentExercise.stressMarkedText)
                  : currentExercise.germanText}
              </p>

              {showPhonetics && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-600">
                  <span className="font-semibold text-slate-500">Lautschrift (IPA):</span>
                  <span
                    data-testid="pron-ipa-text"
                    className="font-mono text-slate-800 break-words"
                  >
                    {currentExercise.ipa}
                  </span>
                </div>
              )}

              {/* Multilingual Translations (AR · FR · Darija) */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowTranslations((v) => !v)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline underline-offset-2 cursor-pointer"
                >
                  {showTranslations
                    ? 'Übersetzungen (AR · FR · Darija) ausblenden'
                    : 'Übersetzungen (AR · FR · Darija) anzeigen'}
                </button>

                {showTranslations && (
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 rounded-xl bg-slate-50 p-3.5 border border-slate-200/80">
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-bold text-slate-500">العربية (Arabisch)</p>
                      <p
                        dir="rtl"
                        lang="ar"
                        data-testid="pron-translation-ar"
                        className="text-sm font-medium text-slate-800 leading-relaxed"
                      >
                        {currentExercise.translationAr}
                      </p>
                    </div>
                    <div className="space-y-0.5 sm:border-x sm:border-slate-200 sm:px-3">
                      <p className="text-[11px] font-bold text-slate-500">Français</p>
                      <p
                        data-testid="pron-translation-fr"
                        className="text-sm text-slate-700 leading-relaxed"
                      >
                        {currentExercise.translationFr}
                      </p>
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-bold text-slate-500">الدارجة (Darija)</p>
                      <p
                        dir="rtl"
                        lang="ar"
                        data-testid="pron-translation-darija"
                        className="text-sm text-slate-700 leading-relaxed"
                      >
                        {currentExercise.translationDarija}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Step 1 Audio Controls (Large touch targets for mobile & desktop) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                data-testid="pron-play-normal-btn"
                onClick={() => handleSpeakModel('normal')}
                className={`inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  modelSpeakingMode === 'normal'
                    ? 'bg-[#C81E1E] text-white'
                    : 'bg-[#0B1426] text-white hover:bg-[#17284A]'
                }`}
              >
                {modelSpeakingMode === 'normal' ? (
                  <Square className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                )}
                <span>
                  {modelSpeakingMode === 'normal' ? 'Stoppen' : 'Muster anhören (1,0x)'}
                </span>
              </button>

              <button
                type="button"
                data-testid="pron-play-slow-btn"
                onClick={() => handleSpeakModel('slow')}
                className={`inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  modelSpeakingMode === 'slow'
                    ? 'border-[#C81E1E] bg-rose-50 text-[#C81E1E]'
                    : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
                }`}
              >
                {modelSpeakingMode === 'slow' ? (
                  <Square className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Headphones className="h-4 w-4 text-slate-600 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {modelSpeakingMode === 'slow' ? 'Stoppen' : 'Langsam anhören (0,75x)'}
                </span>
              </button>
            </div>
          </section>

          {/* =============================================================== */}
          {/* SCHRITT 2: EIGENE STIMME AUFNEHMEN */}
          {/* =============================================================== */}
          <section
            aria-label="Schritt 2: Eigene Stimme aufnehmen"
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <p className="text-xs font-extrabold text-[#C81E1E]">
                  Schritt 2 · Eigene Stimme aufnehmen
                </p>
                <p className="text-sm text-slate-600">
                  Tippe auf das Mikrofon, sprich den deutschen Satz deutlich ein und stoppe danach die Aufnahme.
                </p>
              </div>
              {isRecording && (
                <div
                  data-testid="pron-recording-timer"
                  className="inline-flex items-center gap-2 font-mono text-base font-extrabold text-[#C81E1E] tabular-nums"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-[#C81E1E] animate-pulse"
                    aria-hidden="true"
                  />
                  <span>AUFNAHME · {formatRecordingTimer(recordingSeconds)}</span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {!isRecording ? (
                <button
                  type="button"
                  data-testid="pron-record-start-btn"
                  onClick={() => void handleStartRecording()}
                  className="inline-flex min-h-[56px] w-full sm:w-auto items-center justify-center gap-3 rounded-2xl bg-[#C81E1E] px-7 py-3.5 text-base font-extrabold text-white shadow-sm transition-colors hover:bg-[#DC2626] cursor-pointer"
                >
                  <Mic className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Aufnahme starten</span>
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="pron-record-stop-btn"
                  onClick={handleStopRecording}
                  className="inline-flex min-h-[56px] w-full sm:w-auto items-center justify-center gap-3 rounded-2xl bg-[#0B1426] px-7 py-3.5 text-base font-extrabold text-[#FBBF24] shadow-sm transition-colors hover:bg-[#17284A] cursor-pointer"
                >
                  <Square className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" />
                  <span>Aufnahme stoppen ({formatRecordingTimer(recordingSeconds)})</span>
                </button>
              )}

              {/* Live Voice Level Meter while recording */}
              <div
                aria-hidden="true"
                className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-50 border border-slate-200 px-4"
              >
                {audioLevels.map((lvl, idx) => (
                  <span
                    key={idx}
                    className={`w-1.5 rounded-full transition-all duration-100 ${
                      isRecording ? 'bg-[#C81E1E]' : 'bg-slate-300'
                    }`}
                    style={{ height: `${Math.max(18, Math.round(lvl * 0.42))}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Live transcript preview while speaking */}
            {(isRecording || liveTranscript) && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm">
                <p className="text-[11px] font-bold text-slate-500">
                  {isRecording ? 'Live-Spracherkennung (de-DE)…' : 'Erkannter Text (de-DE):'}
                </p>
                <p
                  data-testid="pron-live-transcript"
                  className="mt-1 font-medium text-slate-900"
                >
                  {liveTranscript || 'Sprich jetzt laut und deutlich auf Deutsch …'}
                </p>
              </div>
            )}

            {/* Clear Bilingual Microphone Error State */}
            {micError && (
              <div
                role="alert"
                data-testid="pron-mic-error"
                className="rounded-xl border border-rose-200 bg-rose-50 p-4 space-y-2"
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="h-5 w-5 shrink-0 text-[#C81E1E] mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <p className="text-sm font-extrabold text-rose-950">{micError.titleDe}</p>
                    <p className="text-xs leading-relaxed text-rose-900">{micError.bodyDe}</p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-xs leading-relaxed text-rose-900 pt-1 border-t border-rose-200/70"
                    >
                      {micError.bodyAr}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {speechRecNotice && !micError && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
                <Info className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                <span>{speechRecNotice}</span>
              </div>
            )}

            {/* Optional Fallback Text/Dictation Check for Browsers without Web SpeechRecognition */}
            {(!speechRecSupported || micError || speechRecNotice) && !isRecording && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
                <label
                  htmlFor="pron-manual-transcript"
                  className="block text-xs font-bold text-slate-700"
                >
                  Alternative Sofort-Prüfung (z. B. Handy-Tastatur-Diktat oder Test ohne Mikrofon):
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="pron-manual-transcript"
                    data-testid="pron-manual-input"
                    type="text"
                    value={manualCheckInput}
                    onChange={(e) => setManualCheckInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleManualEvaluate();
                      }
                    }}
                    placeholder="Gesprochenen Satz hier diktieren oder eingeben …"
                    className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
                  />
                  <button
                    type="button"
                    data-testid="pron-manual-check-btn"
                    onClick={handleManualEvaluate}
                    disabled={!manualCheckInput.trim()}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0B1426] px-4 py-2 text-xs font-extrabold text-[#FBBF24] hover:bg-[#17284A] disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    Aussprache prüfen
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* =============================================================== */}
          {/* SCHRITT 3: EIGENE AUFNAHME WIEDERGEBEN & VERGLEICHEN */}
          {/* =============================================================== */}
          {recordedAudioUrl && (
            <section
              aria-label="Schritt 3: Eigene Aufnahme wiedergeben"
              data-testid="pron-playback-panel"
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
            >
              <div className="space-y-0.5">
                <p className="text-xs font-extrabold text-[#0B1426]">
                  Schritt 3 · Eigene Aufnahme anhören &amp; vergleichen
                </p>
                <p className="text-sm text-slate-600">
                  Höre deine eigene Stimme direkt ab und vergleiche Betonung, Tempo und Umlaute mit der Muster-Aussprache.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-testid="pron-play-own-btn"
                  onClick={handleToggleOwnAudio}
                  className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-[#FBBF24] px-5 py-3 text-sm font-extrabold text-[#0B1426] hover:bg-[#FDE047] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isPlayingOwnAudio ? (
                    <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {isPlayingOwnAudio ? 'Wiedergabe pausieren' : 'Meine Aufnahme anhören'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSpeakModel('normal')}
                  className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Volume2 className="h-4 w-4 text-[#C81E1E] shrink-0" aria-hidden="true" />
                  <span>Muster zum Vergleich</span>
                </button>
              </div>

              <audio
                ref={ownAudioElRef}
                controls
                src={recordedAudioUrl}
                onPlay={() => setIsPlayingOwnAudio(true)}
                onPause={() => setIsPlayingOwnAudio(false)}
                onEnded={() => setIsPlayingOwnAudio(false)}
                className="w-full h-11"
                aria-label="Aufgenommene eigene Stimme"
              />
            </section>
          )}

          {/* =============================================================== */}
          {/* SCHRITT 4: AUTOMATISCHE AUSSPRACHE-KORREKTUR & BEWERTUNG */}
          {/* =============================================================== */}
          {evaluation && (
            <section
              aria-label="Schritt 4: Automatische Aussprache-Korrektur"
              data-testid="pron-evaluation-panel"
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-extrabold text-[#0B1426]">
                    Schritt 4 · Automatische Aussprache-Korrektur
                  </p>
                  <p className="text-sm font-medium text-slate-700">{evaluation.feedbackDe}</p>
                  <p dir="rtl" lang="ar" className="text-xs text-slate-600">
                    {evaluation.feedbackAr}
                  </p>
                </div>

                {/* Accuracy Score Indicator (Color + Label + Icon, never hue-only) */}
                <div
                  data-testid="pron-score-badge"
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shrink-0 ${
                    evaluation.tier === 'excellent'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : evaluation.tier === 'good'
                        ? 'border-amber-200 bg-amber-50 text-amber-950'
                        : 'border-rose-200 bg-rose-50 text-rose-950'
                  }`}
                >
                  {evaluation.tier === 'excellent' ? (
                    <CheckCircle2 className="h-7 w-7 text-emerald-600 shrink-0" aria-hidden="true" />
                  ) : evaluation.tier === 'good' ? (
                    <AlertTriangle className="h-7 w-7 text-amber-600 shrink-0" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-7 w-7 text-[#C81E1E] shrink-0" aria-hidden="true" />
                  )}
                  <div>
                    <p
                      data-testid="pron-score-value"
                      className="font-mono text-2xl font-black leading-none tabular-nums"
                    >
                      {evaluation.score} %
                    </p>
                    <p className="mt-1 text-[11px] font-bold">
                      {evaluation.matchedCount} / {evaluation.totalTargetWords} Wörter richtig
                      {isNewBestBanner ? ' · Neuer Bestwert!' : ''}
                    </p>
                  </div>
                </div>
              </div>

              {/* Word-by-Word Correction Diff */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-slate-700">
                  Wort-für-Wort-Vergleich (grün = richtig · rot durchgestrichen = korrigieren):
                </p>
                <div
                  data-testid="pron-word-diffs"
                  className="flex flex-wrap gap-2 rounded-xl bg-slate-50 border border-slate-200 p-3.5"
                >
                  {evaluation.wordDiffs.map((item, idx) => {
                    if (item.status === 'correct') {
                      return (
                        <span
                          key={idx}
                          data-word-status="correct"
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-sm font-bold text-emerald-900"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-emerald-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item.targetWord}</span>
                        </span>
                      );
                    }
                    if (item.status === 'wrong') {
                      return (
                        <span
                          key={idx}
                          data-word-status="wrong"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-sm"
                        >
                          <span className="line-through font-semibold text-rose-700">
                            {item.spokenWord}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                          <span className="font-extrabold text-slate-900">{item.targetWord}</span>
                        </span>
                      );
                    }
                    return (
                      <span
                        key={idx}
                        data-word-status="missing"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-sm"
                      >
                        <span className="line-through font-semibold text-rose-700">
                          {item.targetWord}
                        </span>
                        <span className="text-[11px] font-bold text-rose-700">(fehlt)</span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                        <span className="font-extrabold text-slate-900">{item.targetWord}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons: Nochmal versuchen & Nächster Satz */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  data-testid="pron-retry-btn"
                  onClick={resetCurrentAttempt}
                  className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Nochmal versuchen</span>
                </button>

                <button
                  type="button"
                  data-testid="pron-next-btn"
                  onClick={handleNextExercise}
                  className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-6 py-3 text-sm font-extrabold text-[#FBBF24] hover:bg-[#17284A] cursor-pointer whitespace-nowrap"
                >
                  <span>Nächster Satz</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          )}

          {/* =============================================================== */}
          {/* KONKRETE AUSSPRACHE- & PHONETIK-TIPPS (DE · AR · FR) */}
          {/* =============================================================== */}
          <section
            aria-label="Konkrete Aussprache-Tipps"
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
          >
            <div className="space-y-1 border-b border-slate-100 pb-3">
              <p className="text-xs font-extrabold text-amber-700">
                Phonetik-Coach · Prof. Khalid (DE · AR · FR)
              </p>
              <h3 className="font-display text-base font-bold text-slate-900">
                Konkrete Aussprache-Tipps für diesen Satz
              </h3>
            </div>

            {/* Exercise-Specific Tip */}
            <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-4 space-y-2">
              <p className="text-sm font-bold text-slate-900">{currentExercise.specificTipDe}</p>
              <p dir="rtl" lang="ar" className="text-sm text-slate-800 leading-relaxed">
                {currentExercise.specificTipAr}
              </p>
              <p className="text-xs text-slate-600">
                <strong className="text-slate-800">FR:</strong> {currentExercise.specificTipFr}
              </p>
            </div>

            {/* Targeted Sound Rules (Umlaute, ch, r, sch/sp/st, z/ts...) */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {displayedSoundGuides.map((guide) => (
                <div
                  key={guide.key}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-extrabold text-slate-900">{guide.titleDe}</p>
                    <span className="font-mono text-xs font-bold text-[#C81E1E]">
                      {guide.symbol}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700">{guide.explanationDe}</p>
                  <p dir="rtl" lang="ar" className="text-xs leading-relaxed text-slate-800">
                    {guide.explanationAr}
                  </p>
                  <p className="text-[11px] leading-relaxed text-slate-600">
                    <strong>FR:</strong> {guide.explanationFr}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 pt-1 border-t border-slate-200/70">
                    Beispiele: {guide.examplePair}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT DECK (4 cols): Sentence Navigator & Best Scores */}
        <aside className={`${compact ? 'xl:col-span-4' : 'lg:col-span-4'} space-y-4`}>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-display text-sm font-extrabold text-slate-900">
                  {activeCategoryMeta ? activeCategoryMeta.labelDe : 'Alle 45 Sprechübungen'}
                </h3>
                <p className="text-xs text-slate-500">
                  {activeCategoryMeta
                    ? activeCategoryMeta.descriptionDe
                    : 'Wähle direkt einen Satz aus A1–B2, Pflege oder Phonetik.'}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handlePrevExercise}
                  aria-label="Vorheriger Satz"
                  className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextExercise}
                  aria-label="Nächster Satz"
                  className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="max-h-[580px] overflow-y-auto space-y-1.5 pr-1">
              {categoryExercises.map((item, idx) => {
                const active = item.id === currentExercise.id;
                const best = progressMap[item.id]?.bestScore;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`pron-exercise-item-${item.id}`}
                    onClick={() => handleSelectExercise(idx)}
                    className={`w-full rounded-xl border p-3 text-left transition-colors cursor-pointer space-y-1 ${
                      active
                        ? 'border-[#0B1426] bg-[#0B1426] text-white'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={`font-bold ${active ? 'text-[#FBBF24]' : 'text-slate-500'}`}
                      >
                        {idx + 1}. {item.level} · {item.topicDe}
                      </span>
                      {typeof best === 'number' && (
                        <span
                          className={`font-mono font-extrabold tabular-nums ${
                            best >= 85
                              ? active
                                ? 'text-emerald-300'
                                : 'text-emerald-700'
                              : best >= 60
                                ? active
                                  ? 'text-amber-300'
                                  : 'text-amber-700'
                                : active
                                  ? 'text-rose-300'
                                  : 'text-rose-700'
                          }`}
                        >
                          {best} %
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs leading-snug line-clamp-2 ${
                        active ? 'text-slate-100' : 'text-slate-700'
                      }`}
                    >
                      {item.germanText}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
      </>
      )}
    </div>
  );
}
