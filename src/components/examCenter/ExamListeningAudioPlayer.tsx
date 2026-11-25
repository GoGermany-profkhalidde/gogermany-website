import React, { useEffect, useRef, useState } from 'react';
import {
  Volume2,
  Pause,
  Play,
  FileText,
  RotateCcw,
  Lock,
  ShieldCheck,
  Gauge,
} from 'lucide-react';
import type { ExamCenterMode, ExamCenterPassage, FontSizeScale } from '../../types/examCenter';
import { getFontScaleClasses } from '../../utils/examCenterStorage';

interface ExamListeningAudioPlayerProps {
  passage: ExamCenterPassage;
  mode: ExamCenterMode;
  isSubmitted: boolean;
  fontSizeScale: FontSizeScale;
}

const SPEED_OPTIONS = [
  { value: 0.85, label: '0,85×' },
  { value: 0.95, label: '0,95×' },
  { value: 1.05, label: '1,05×' },
] as const;

export const ExamListeningAudioPlayer: React.FC<ExamListeningAudioPlayerProps> = ({
  passage,
  mode,
  isSubmitted,
  fontSizeScale,
}) => {
  const [playCount, setPlayCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [enforceTrainingLimit, setEnforceTrainingLimit] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playbackCancelledRef = useRef(false);

  const fontClasses = getFontScaleClasses(fontSizeScale);
  const maxReplays = passage.maxReplaysInExam || 2;
  const isExamLocked = mode === 'exam' && !isSubmitted;
  const limitActive = isExamLocked || (mode === 'training' && enforceTrainingLimit);
  const replaysExhausted = limitActive && playCount >= maxReplays;
  const canViewTranscript = mode === 'training' || isSubmitted;
  const customAudioUrl = passage.audioUrl || null;

  const spokenTurns = React.useMemo(() => {
    if (passage.transcript && passage.transcript.length > 0) {
      return passage.transcript;
    }
    return passage.paragraphs.map((p) => {
      const colonIdx = p.indexOf(':');
      if (colonIdx > 0 && colonIdx < 28) {
        return {
          speaker: p.slice(0, colonIdx).trim(),
          line: p.slice(colonIdx + 1).trim(),
        };
      }
      return { speaker: 'Sprecher', line: p };
    });
  }, [passage.transcript, passage.paragraphs]);

  useEffect(() => {
    playbackCancelledRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlayCount(0);
    setIsPlaying(false);
    setActiveLineIdx(null);
    setShowTranscript(false);
    setErrorMsg(null);
    return () => {
      playbackCancelledRef.current = true;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [passage.id, passage.audioUrl]);

  const pickGermanVoices = (): SpeechSynthesisVoice[] => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    const all = window.speechSynthesis.getVoices();
    return all.filter((v) => v.lang.toLowerCase().startsWith('de'));
  };

  const speakTurnsWithWebSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setErrorMsg(
        'Ihr Browser unterstützt keine integrierte deutsche Sprachausgabe (Web Speech API). Bitte öffnen Sie das Transkript im Trainingsmodus.'
      );
      return;
    }

    window.speechSynthesis.cancel();
    playbackCancelledRef.current = false;

    const germanVoices = pickGermanVoices();
    const speakerOrder: string[] = [];
    for (const t of spokenTurns) {
      if (!speakerOrder.includes(t.speaker)) speakerOrder.push(t.speaker);
    }

    setPlayCount((c) => c + 1);
    setIsPlaying(true);

    const speakIndex = (idx: number) => {
      if (playbackCancelledRef.current || idx >= spokenTurns.length) {
        setIsPlaying(false);
        setActiveLineIdx(null);
        return;
      }

      const turn = spokenTurns[idx];
      const utter = new SpeechSynthesisUtterance(turn.line);
      utter.lang = 'de-DE';
      utter.rate = speechRate;

      const spIdx = speakerOrder.indexOf(turn.speaker);
      if (germanVoices.length > 0) {
        utter.voice = germanVoices[spIdx % germanVoices.length];
      }
      // Subtle pitch differentiation for multi-speaker clarity when only 1 German voice is installed
      utter.pitch = spIdx % 2 === 0 ? 1.0 : 1.08;

      utter.onstart = () => {
        if (!playbackCancelledRef.current) {
          setActiveLineIdx(idx);
          setIsPlaying(true);
        }
      };
      utter.onend = () => {
        if (!playbackCancelledRef.current) {
          speakIndex(idx + 1);
        }
      };
      utter.onerror = () => {
        setIsPlaying(false);
        setActiveLineIdx(null);
      };

      window.speechSynthesis.speak(utter);
    };

    speakIndex(0);
  };

  const handleStop = () => {
    playbackCancelledRef.current = true;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setActiveLineIdx(null);
  };

  const handlePlay = async () => {
    if (isPlaying) {
      handleStop();
      return;
    }
    if (replaysExhausted) return;
    setErrorMsg(null);

    if (customAudioUrl && audioRef.current) {
      try {
        audioRef.current.currentTime = 0;
        audioRef.current.playbackRate = speechRate;
        await audioRef.current.play();
        setIsPlaying(true);
        setPlayCount((c) => c + 1);
        return;
      } catch {
        // Fallback immediately to clean Web Speech API de-DE
      }
    }

    speakTurnsWithWebSpeech();
  };

  const activeSpeakerName =
    activeLineIdx !== null && spokenTurns[activeLineIdx]
      ? spokenTurns[activeLineIdx].speaker
      : null;

  return (
    <div
      className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
      data-testid={`listening-player-${passage.id}`}
    >
      <div className="px-5 py-4 sm:px-7 bg-[#0B1426] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
            {passage.label} · {passage.genre}
          </p>
          <h3 className="text-lg sm:text-xl font-bold mt-0.5">{passage.title}</h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{passage.instructions}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {limitActive ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-amber-200 tabular-nums whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              Abspiel-Limit: {playCount} / {maxReplays}×
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 tabular-nums whitespace-nowrap">
              <Volume2 className="w-3.5 h-3.5 shrink-0" />
              Deutsch (de-DE) · {playCount}× abgespielt
            </span>
          )}
        </div>
      </div>

      {/* Main Audio Controls Bar */}
      <div className="p-4 sm:px-7 flex flex-wrap items-center justify-between gap-3 bg-slate-50 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={replaysExhausted && !isPlaying}
            onClick={handlePlay}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-[#C81E1E] text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer whitespace-nowrap shrink-0"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {replaysExhausted && !isPlaying
              ? `Abspiel-Limit erreicht (${maxReplays}×)`
              : isPlaying
                ? 'Wiedergabe stoppen'
                : playCount === 0
                  ? 'Hörtext abspielen (de-DE)'
                  : 'Nochmals abspielen'}
          </button>

          {/* Speech Rate Controls */}
          <div
            className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1"
            role="group"
            aria-label="Sprechgeschwindigkeit wählen"
          >
            <Gauge className="w-3.5 h-3.5 text-slate-500 ml-1.5 mr-0.5 shrink-0" />
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSpeechRate(opt.value)}
                className={`px-2 py-1 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap tabular-nums ${
                  speechRate === opt.value
                    ? 'bg-[#0B1426] text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Training Mode Optional Exam Replay-Limit Toggle */}
          {mode === 'training' && !isSubmitted && (
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer select-none whitespace-nowrap">
              <input
                type="checkbox"
                checked={enforceTrainingLimit}
                onChange={(e) => {
                  setEnforceTrainingLimit(e.target.checked);
                  if (!e.target.checked) setPlayCount(0);
                }}
                className="rounded border-slate-300 text-[#0B1426] focus:ring-[#0B1426]"
              />
              <span>Prüfungslimit ({maxReplays}×) simulieren</span>
            </label>
          )}

          {mode === 'training' && enforceTrainingLimit && replaysExhausted && (
            <button
              type="button"
              onClick={() => setPlayCount(0)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Limit zurücksetzen
            </button>
          )}
        </div>

        <div>
          {canViewTranscript ? (
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-white border border-slate-300 text-[#0B1426] hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4 text-sky-700 shrink-0" />
              {showTranscript ? 'Transkript ausblenden' : 'Hörtext / Transkript anzeigen'}
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              Transkript nach Abgabe verfügbar
            </span>
          )}
        </div>
      </div>

      {/* Active Speaker Live Indicator while speaking */}
      {isPlaying && activeSpeakerName && (
        <div className="px-5 py-2.5 sm:px-7 bg-amber-50 border-b border-amber-200 flex items-center justify-between gap-3 text-xs font-bold text-amber-950">
          <span className="inline-flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-[#C81E1E] animate-pulse shrink-0" />
            Es spricht gerade: <strong className="text-[#0B1426]">{activeSpeakerName}</strong>
          </span>
          <span className="tabular-nums text-amber-800">
            Abschnitt {(activeLineIdx ?? 0) + 1} / {spokenTurns.length}
          </span>
        </div>
      )}

      {/* Optional custom uploaded audio element */}
      {customAudioUrl && (
        <div className="px-5 py-3 sm:px-7 bg-white border-b border-slate-100 flex items-center gap-3">
          <Volume2 className="w-4 h-4 text-slate-500 shrink-0" />
          <audio
            ref={audioRef}
            src={customAudioUrl}
            controls={!isExamLocked}
            onEnded={() => setIsPlaying(false)}
            onPause={() => setIsPlaying(false)}
            className="w-full h-9"
          />
        </div>
      )}

      {errorMsg && (
        <div className="px-5 py-3 bg-rose-50 text-rose-800 text-sm font-medium border-b border-rose-200">
          {errorMsg}
        </div>
      )}

      {/* Transcript View (unlocked in Training mode or after submission) */}
      {canViewTranscript && showTranscript && (
        <div className={`p-5 sm:px-7 bg-white space-y-2.5 ${fontClasses.readingBody}`}>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Vollständiges Hörtext-Transkript (Deutsch)
          </p>
          {spokenTurns.map((item, idx) => (
            <p
              key={idx}
              className={`rounded-xl px-3.5 py-2 transition ${
                activeLineIdx === idx
                  ? 'bg-amber-50 border border-amber-300 text-[#0B1426]'
                  : 'text-slate-900'
              }`}
            >
              <strong className="text-[#0B1426]">{item.speaker}:</strong> {item.line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};
