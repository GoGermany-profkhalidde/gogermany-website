import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Pause, Play, FileText, Loader2, RotateCcw, Lock } from 'lucide-react';
import type { ExamCenterMode, ExamCenterPassage, FontSizeScale } from '../../types/examCenter';
import { getFontScaleClasses } from '../../utils/examCenterStorage';

interface ExamListeningAudioPlayerProps {
  passage: ExamCenterPassage;
  mode: ExamCenterMode;
  isSubmitted: boolean;
  fontSizeScale: FontSizeScale;
}

export const ExamListeningAudioPlayer: React.FC<ExamListeningAudioPlayerProps> = ({
  passage,
  mode,
  isSubmitted,
  fontSizeScale,
}) => {
  const [playCount, setPlayCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioDataUrl, setAudioDataUrl] = useState<string | null>(passage.audioUrl || null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const fontClasses = getFontScaleClasses(fontSizeScale);
  const maxReplays = passage.maxReplaysInExam || 2;
  const isExamLocked = mode === 'exam' && !isSubmitted;
  const replaysExhausted = isExamLocked && playCount >= maxReplays;
  const canViewTranscript = mode === 'training' || isSubmitted;

  useEffect(() => {
    setAudioDataUrl(passage.audioUrl || null);
    setPlayCount(0);
    setIsPlaying(false);
    setShowTranscript(false);
    setErrorMsg(null);
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [passage.id, passage.audioUrl]);

  const speakWithBrowserFallback = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setErrorMsg('Ihr Browser unterstützt keine Sprachausgabe. Bitte lesen Sie das Transkript im Trainingsmodus.');
      return;
    }
    window.speechSynthesis.cancel();
    const lines = passage.transcript?.length
      ? passage.transcript.map((t) => `${t.line}`).join(' ')
      : passage.paragraphs.join(' ');
    const utter = new SpeechSynthesisUtterance(lines);
    utter.lang = 'de-DE';
    utter.rate = 0.94;
    utter.onstart = () => setIsPlaying(true);
    utter.onend = () => setIsPlaying(false);
    utter.onerror = () => setIsPlaying(false);
    setPlayCount((c) => c + 1);
    window.speechSynthesis.speak(utter);
  };

  const handlePlay = async () => {
    if (replaysExhausted) return;
    setErrorMsg(null);

    // If audio is already loaded (either custom upload or cached TTS WAV)
    if (audioDataUrl && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
        return;
      }
      try {
        audioRef.current.currentTime = 0;
        await audioRef.current.play();
        setIsPlaying(true);
        setPlayCount((c) => c + 1);
      } catch {
        speakWithBrowserFallback();
      }
      return;
    }

    // Try server Gemini German TTS first
    if (passage.transcript && passage.transcript.length > 0) {
      setIsLoadingAudio(true);
      try {
        const res = await fetch('/api/audio/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ transcript: passage.transcript }),
        });
        if (res.ok) {
          const data = (await res.json()) as { audioBase64?: string; mimeType?: string };
          if (data.audioBase64) {
            const url = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
            setAudioDataUrl(url);
            setIsLoadingAudio(false);
            setTimeout(() => {
              if (audioRef.current) {
                audioRef.current
                  .play()
                  .then(() => {
                    setIsPlaying(true);
                    setPlayCount((c) => c + 1);
                  })
                  .catch(() => speakWithBrowserFallback());
              }
            }, 60);
            return;
          }
        }
      } catch {
        // fallback cleanly
      }
      setIsLoadingAudio(false);
    }

    speakWithBrowserFallback();
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="px-5 py-4 sm:px-7 bg-[#0B1426] text-white flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
            {passage.label} · {passage.genre}
          </p>
          <h3 className="text-lg sm:text-xl font-bold mt-0.5">{passage.title}</h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{passage.instructions}</p>
        </div>

        <div className="text-right text-xs font-semibold text-slate-200">
          {isExamLocked ? (
            <span className="inline-block px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
              Prüfungsregel: {playCount} / {maxReplays}× abgespielt
            </span>
          ) : (
            <span className="inline-block px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-200">
              Trainingsmodus: Beliebig oft abspielbar
            </span>
          )}
        </div>
      </div>

      <div className="p-5 sm:px-7 flex flex-wrap items-center justify-between gap-3 bg-slate-50 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={isLoadingAudio || replaysExhausted}
            onClick={handlePlay}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-[#C81E1E] text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
          >
            {isLoadingAudio ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            {isLoadingAudio
              ? 'Audio wird vorbereitet…'
              : replaysExhausted
                ? `Limit erreicht (${maxReplays}×)`
                : isPlaying
                  ? 'Pause'
                  : playCount === 0
                    ? 'Hörtext abspielen'
                    : 'Nochmals abspielen'}
          </button>

          {isPlaying && (
            <button
              type="button"
              onClick={handleStop}
              className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl font-semibold text-sm bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Stopp
            </button>
          )}
        </div>

        <div>
          {canViewTranscript ? (
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-white border border-slate-300 text-[#0B1426] hover:bg-slate-100 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-sky-700" />
              {showTranscript ? 'Transkript ausblenden' : 'Hörtext / Transkript anzeigen'}
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <Lock className="w-3.5 h-3.5" />
              Transkript wird nach Abgabe freigeschaltet
            </span>
          )}
        </div>
      </div>

      {/* Hidden native audio element with optional playback controls after loading */}
      {audioDataUrl && (
        <div className="px-5 py-3 sm:px-7 bg-white border-b border-slate-100 flex items-center gap-3">
          <Volume2 className="w-4 h-4 text-slate-500 shrink-0" />
          <audio
            ref={audioRef}
            src={audioDataUrl}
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
        <div className={`p-5 sm:px-7 bg-white space-y-3 ${fontClasses.readingBody}`}>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Offizielles Übungs-Transkript
          </p>
          {passage.transcript && passage.transcript.length > 0 ? (
            passage.transcript.map((item, idx) => (
              <p key={idx} className="text-slate-900">
                <strong className="text-[#0B1426]">{item.speaker}:</strong> {item.line}
              </p>
            ))
          ) : (
            passage.paragraphs.map((p, idx) => (
              <p key={idx} className="text-slate-900">
                {p}
              </p>
            ))
          )}
        </div>
      )}
    </div>
  );
};
