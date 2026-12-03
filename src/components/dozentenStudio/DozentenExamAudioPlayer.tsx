import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { DozentenExamPaper, ExamSpeechSegment } from '../../types/dozentenExam';
import { buildListeningSpeechQueue } from '../../utils/dozentenExamLogic';
import {
  DEFAULT_GERMAN_SPEECH_RATE,
  pickBestGermanVoice,
  SPEECH_CANCEL_DELAY_MS,
} from '../../utils/germanVoiceSelection';

interface DozentenExamAudioPlayerProps {
  exam: DozentenExamPaper;
}

type AudioScope = 'all' | 'teil1' | 'teil2' | 'teil3';

export function DozentenExamAudioPlayer({ exam }: DozentenExamAudioPlayerProps) {
  const [scope, setScope] = useState<AudioScope>('all');
  const [rate, setRate] = useState<number>(DEFAULT_GERMAN_SPEECH_RATE);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentIdx, setCurrentIdx] = useState<number>(-1);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const sessionIdRef = useRef(0);
  const queueRef = useRef<ExamSpeechSegment[]>([]);

  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const queue = useMemo(() => buildListeningSpeechQueue(exam, scope), [exam, scope]);

  useEffect(() => {
    return () => {
      sessionIdRef.current += 1;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [exam.id]);

  const stopPlayback = () => {
    sessionIdRef.current += 1;
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentIdx(-1);
  };

  const speakSegmentAt = (index: number, sessionId: number, activeRate: number) => {
    if (sessionId !== sessionIdRef.current) return;
    const list = queueRef.current;
    if (index >= list.length) {
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentIdx(-1);
      setStatusNote('Hörtext vollständig abgespielt.');
      return;
    }

    const segment = list[index];
    setCurrentIdx(index);

    const utterance = new window.SpeechSynthesisUtterance(segment.text);
    utterance.lang = 'de-DE';
    utterance.rate = Math.max(0.7, Math.min(1.25, activeRate * segment.rateMultiplier));
    utterance.pitch = segment.pitch;

    const voices = window.speechSynthesis.getVoices();
    const bestVoice = pickBestGermanVoice(voices);
    if (bestVoice) {
      utterance.voice = bestVoice;
      utterance.lang = bestVoice.lang || 'de-DE';
    }

    utterance.onend = () => {
      if (sessionId !== sessionIdRef.current) return;
      window.setTimeout(() => speakSegmentAt(index + 1, sessionId, activeRate), 320);
    };

    utterance.onerror = () => {
      if (sessionId !== sessionIdRef.current) return;
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentIdx(-1);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handlePlay = (overrideScope?: AudioScope) => {
    if (!speechSupported) {
      setStatusNote(
        'Die Browser-Sprachausgabe (speechSynthesis) ist in diesem Browser leider nicht verfügbar.'
      );
      return;
    }
    setStatusNote(null);

    if (!overrideScope && isPaused && isPlaying) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      return;
    }

    const targetScope = overrideScope ?? scope;
    if (overrideScope) setScope(overrideScope);

    const nextQueue = buildListeningSpeechQueue(exam, targetScope);
    queueRef.current = nextQueue;

    sessionIdRef.current += 1;
    const mySession = sessionIdRef.current;
    window.speechSynthesis.cancel();
    setIsPlaying(true);
    setIsPaused(false);
    setCurrentIdx(0);

    window.setTimeout(() => {
      speakSegmentAt(0, mySession, rate);
    }, SPEECH_CANCEL_DELAY_MS);
  };

  const handlePause = () => {
    if (!speechSupported || !isPlaying || isPaused) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
  };

  const activeSegment = currentIdx >= 0 ? queueRef.current[currentIdx] : null;

  return (
    <div
      data-testid="exam-audio-player"
      className="print:hidden rounded-xl border border-slate-200 bg-[#0F1B33] p-4 text-white space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FBBF24] text-[#0B1426]">
            <Volume2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-white">
              Audio-Simulation für den Unterricht (de-DE)
            </h3>
            <p className="text-xs text-slate-300">
              {activeSegment
                ? `Läuft (${currentIdx + 1}/${queueRef.current.length}): ${activeSegment.trackLabel}`
                : `Prüfungsechtes Vorlesen über Browser-Sprachausgabe · ${queue.length} Abschnitte bereit`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {!isPlaying || isPaused ? (
            <button
              type="button"
              data-testid="exam-audio-play-btn"
              onClick={() => handlePlay()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FBBF24] px-3.5 py-2 text-xs font-extrabold text-[#0B1426] hover:bg-[#F59E0B] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>{isPaused ? 'Fortsetzen' : 'Hörtext abspielen'}</span>
            </button>
          ) : (
            <button
              type="button"
              data-testid="exam-audio-pause-btn"
              onClick={handlePause}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/25 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause</span>
            </button>
          )}

          <button
            type="button"
            data-testid="exam-audio-stop-btn"
            disabled={!isPlaying && !isPaused}
            onClick={stopPlayback}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20 disabled:opacity-40 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Square className="h-3 w-3 fill-current" aria-hidden="true" />
            <span>Stopp</span>
          </button>
        </div>
      </div>

      {/* Scope & Speed Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-1">
          {(
            [
              { id: 'all', label: 'Komplett (Teil 1–3)' },
              { id: 'teil1', label: 'Nur Teil 1' },
              { id: 'teil2', label: 'Nur Teil 2 (Interview)' },
              { id: 'teil3', label: 'Nur Teil 3 (Durchsagen)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (isPlaying) {
                  handlePlay(item.id);
                } else {
                  setScope(item.id);
                }
              }}
              className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                scope === item.id
                  ? 'bg-white text-[#0F1B33]'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <span className="text-[11px] text-slate-300 mr-1">Tempo:</span>
          {[
            { val: 0.82, label: '0.8× Langsam' },
            { val: 0.95, label: '1.0× Normal' },
            { val: 1.08, label: '1.1× Prüftempo' },
          ].map((spd) => (
            <button
              key={spd.val}
              type="button"
              onClick={() => setRate(spd.val)}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                rate === spd.val
                  ? 'bg-[#FBBF24] text-[#0B1426]'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {spd.label}
            </button>
          ))}
        </div>
      </div>

      {statusNote && (
        <div className="rounded-lg bg-white/10 px-3 py-1.5 text-[11px] font-medium text-amber-200">
          {statusNote}
        </div>
      )}
    </div>
  );
}
