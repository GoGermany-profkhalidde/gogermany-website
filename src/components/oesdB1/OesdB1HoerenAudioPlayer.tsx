import {
  ChevronDown,
  Clock,
  FileText,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  formatMediaErrorCodeDe,
  normalizeOesdB1AudioPath,
  probeOesdB1AudioFile,
  type OesdB1AudioProbeResult,
} from '../../utils/oesdB1AudioProbe';

export type OesdB1AudioPlaybackRate = 0.85 | 1.0 | 1.15;

export interface OesdB1HoerenAudioPlayerProps {
  audioSrc: string;
  audioFilename: string;
  titleDe: string;
  displayCode?: string;
  voiceNoteDe?: string;
  transcript?: string;
  /** Internal flag: true only for Dozenten/Admins — shows internal checked audio path & probe details */
  isDozent?: boolean;
}

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const totalSec = Math.floor(seconds);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

const PLAYBACK_RATES: readonly { value: OesdB1AudioPlaybackRate; label: string; testId: string }[] = [
  { value: 0.85, label: '0.85x', testId: 'oesd-hoeren-audio-rate-085' },
  { value: 1.0, label: '1.0x', testId: 'oesd-hoeren-audio-rate-100' },
  { value: 1.15, label: '1.15x', testId: 'oesd-hoeren-audio-rate-115' },
];

export function OesdB1HoerenAudioPlayer({
  audioSrc,
  audioFilename,
  titleDe,
  displayCode,
  voiceNoteDe,
  transcript,
  isDozent = false,
}: OesdB1HoerenAudioPlayerProps) {
  const normalizedAudioSrc = normalizeOesdB1AudioPath(audioSrc);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [effectiveAudioSrc, setEffectiveAudioSrc] = useState<string>(normalizedAudioSrc);
  const [availability, setAvailability] = useState<'loading' | 'ready' | 'preparing'>('loading');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<OesdB1AudioPlaybackRate>(1.0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [probeResult, setProbeResult] = useState<OesdB1AudioProbeResult | null>(null);
  const [mediaErrorText, setMediaErrorText] = useState<string | null>(null);

  // Reset player cleanly and verify the exact MP3 path via fetch whenever switching exercise
  useEffect(() => {
    const audioEl = audioRef.current;
    if (audioEl) {
      audioEl.pause();
      try {
        audioEl.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata loads
      }
    }
    setEffectiveAudioSrc(normalizedAudioSrc);
    setAvailability('loading');
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setShowTranscript(false);
    setProbeResult(null);
    setMediaErrorText(null);

    const controller = new AbortController();
    let cancelled = false;

    const baseUrl =
      typeof import.meta !== 'undefined' && import.meta.env && typeof import.meta.env.BASE_URL === 'string'
        ? import.meta.env.BASE_URL
        : '/';

    void probeOesdB1AudioFile(normalizedAudioSrc, {
      baseUrl,
      signal: controller.signal,
    }).then((result) => {
      if (cancelled) return;
      setProbeResult(result);

      if (result.status === 'ok' || result.status === 'wrong_base_path') {
        if (result.resolvedSrc !== normalizedAudioSrc) {
          setEffectiveAudioSrc(result.resolvedSrc);
        }
      } else {
        setAvailability('preparing');
        setShowTranscript(true);
      }
    });

    // Gentle safeguard so missing files never stall indefinitely on 'loading'
    const fallbackTimer = window.setTimeout(() => {
      if (cancelled) return;
      const el = audioRef.current;
      const hasValidAudio =
        el !== null &&
        el.error === null &&
        el.readyState >= 1 &&
        Number.isFinite(el.duration) &&
        el.duration > 0;
      if (!hasValidAudio) {
        setAvailability('preparing');
        setShowTranscript(true);
      }
    }, 1800);

    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(fallbackTimer);
      if (audioEl) {
        audioEl.pause();
      }
    };
  }, [normalizedAudioSrc]);

  // Keep HTML5 <audio> volume and playbackRate in sync
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = playbackRate;
    el.volume = isMuted ? 0 : volume;
  }, [playbackRate, volume, isMuted, availability]);

  const handleLoadedMetadata = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (Number.isFinite(el.duration) && el.duration > 0) {
      setDuration(el.duration);
      setMediaErrorText(null);
      el.playbackRate = playbackRate;
      el.volume = isMuted ? 0 : volume;
      setAvailability('ready');
    } else {
      setAvailability('preparing');
      setShowTranscript(true);
    }
  }, [isMuted, playbackRate, volume]);

  const handleAudioError = useCallback(() => {
    const el = audioRef.current;
    setMediaErrorText(formatMediaErrorCodeDe(el?.error?.code));
    setIsPlaying(false);
    setAvailability('preparing');
    setShowTranscript(true);
  }, []);

  const handleTimeUpdate = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    setCurrentTime(el.currentTime || 0);
  }, []);

  const handleTogglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el || availability !== 'ready') return;

    if (el.paused) {
      el.playbackRate = playbackRate;
      el.volume = isMuted ? 0 : volume;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false);
          setAvailability('preparing');
          setShowTranscript(true);
        });
      }
    } else {
      el.pause();
    }
  }, [availability, isMuted, playbackRate, volume]);

  const handleRestart = useCallback(() => {
    const el = audioRef.current;
    if (!el || availability !== 'ready') return;
    try {
      el.currentTime = 0;
    } catch {
      // Ignore seek errors
    }
    setCurrentTime(0);
    el.playbackRate = playbackRate;
    el.volume = isMuted ? 0 : volume;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, [availability, isMuted, playbackRate, volume]);

  const handleSeek = useCallback(
    (nextTime: number) => {
      const el = audioRef.current;
      setCurrentTime(nextTime);
      if (el && availability === 'ready') {
        try {
          el.currentTime = nextTime;
        } catch {
          // Ignore seek errors
        }
      }
    },
    [availability]
  );

  const handleRateChange = useCallback((nextRate: OesdB1AudioPlaybackRate) => {
    setPlaybackRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  }, []);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    setVolume(nextVolume);
    setIsMuted(nextVolume <= 0);
    if (audioRef.current) {
      audioRef.current.volume = nextVolume;
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      if (audioRef.current) {
        audioRef.current.volume = nextMuted ? 0 : volume || 0.8;
      }
      if (!nextMuted && volume === 0) {
        setVolume(0.8);
      }
      return nextMuted;
    });
  }, [volume]);

  const isReady = availability === 'ready';
  const progressPercent = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <div
      data-testid="oesd-hoeren-audio-panel"
      className="space-y-4"
    >
      {/* Hidden native HTML5 <audio> element bound 1:1 to this exercise's exact MP3 */}
      <audio
        key={effectiveAudioSrc}
        ref={audioRef}
        src={effectiveAudioSrc}
        preload="metadata"
        data-testid="oesd-hoeren-html5-audio"
        data-audio-src={effectiveAudioSrc}
        onLoadedMetadata={handleLoadedMetadata}
        onCanPlay={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={handleAudioError}
        className="hidden"
      />

      {/* Audio Player Card */}
      <div className="rounded-2xl border border-[#0F2B5B]/15 bg-[#F8FAFC] p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2B5B] text-[#FDE68A] shadow-xs">
              <Headphones className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6F00]">
                {displayCode ? `Hörtext ${displayCode}` : 'Hörtext'} · ÖSD B1
              </p>
              <h3 className="font-display text-sm sm:text-base font-extrabold text-[#0F2B5B] leading-snug">
                {titleDe}
              </h3>
            </div>
          </div>

          <span
            data-testid="oesd-hoeren-audio-status"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-extrabold ${
              availability === 'ready'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : availability === 'preparing'
                  ? 'border-amber-200 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>
              {availability === 'ready'
                ? isPlaying
                  ? 'Wiedergabe'
                  : 'Audio bereit'
                : availability === 'preparing'
                  ? 'Audio in Vorbereitung'
                  : 'Audio wird geladen …'}
            </span>
          </span>
        </div>

        {/* Calm notice when MP3 is not uploaded yet (no error or CORS banner) */}
        {availability === 'preparing' && (
          <p className="rounded-xl border border-amber-200/75 bg-amber-50/50 px-3 py-2 text-[11.5px] text-slate-700 leading-snug">
            Die MP3-Datei ist noch in Vorbereitung — das eigene Transkript dieser Übung steht direkt unten bereit.
          </p>
        )}

        {/* Primary Transport + Progress Scrubber */}
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              data-testid="oesd-hoeren-audio-play-btn"
              onClick={handleTogglePlay}
              disabled={!isReady}
              aria-label={isPlaying ? 'Wiedergabe pausieren' : 'Audio abspielen'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2B5B] hover:bg-[#163B77] disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 ml-0.5 text-[#FDE68A]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              data-testid="oesd-hoeren-audio-restart-btn"
              onClick={handleRestart}
              disabled={!isReady}
              aria-label="Von vorne abspielen"
              title="Neustart"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed px-3 text-xs font-extrabold text-slate-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Neustart</span>
            </button>

            <div
              data-testid="oesd-hoeren-audio-time"
              className="ml-auto text-xs font-bold text-slate-600 tabular-nums"
            >
              {formatAudioTime(currentTime)} / {formatAudioTime(duration)}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1">
            <input
              type="range"
              data-testid="oesd-hoeren-audio-progress"
              aria-label="Wiedergabeposition"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.1}
              value={isReady ? currentTime : 0}
              disabled={!isReady}
              onChange={(e) => handleSeek(Number.parseFloat(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none bg-slate-200 accent-[#0F2B5B] disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              aria-valuetext={`${Math.round(progressPercent)} Prozent`}
            />
          </div>

          {/* Speed & Volume Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-500">Tempo:</span>
              <div
                role="group"
                aria-label="Wiedergabegeschwindigkeit"
                className="inline-flex items-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-0.5"
              >
                {PLAYBACK_RATES.map((rate) => {
                  const active = playbackRate === rate.value;
                  return (
                    <button
                      key={rate.value}
                      type="button"
                      data-testid={rate.testId}
                      aria-pressed={active}
                      onClick={() => handleRateChange(rate.value)}
                      className={`rounded-md px-2 py-1 text-[11px] font-extrabold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0F2B5B] text-[#FDE68A]'
                          : 'text-slate-600 hover:text-[#0F2B5B]'
                      }`}
                    >
                      {rate.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="oesd-hoeren-audio-mute-btn"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Ton aktivieren' : 'Ton stummschalten'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 text-[#0F2B5B]" aria-hidden="true" />
                )}
              </button>
              <input
                type="range"
                data-testid="oesd-hoeren-audio-volume"
                aria-label="Lautstärke"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => handleVolumeChange(Number.parseFloat(e.target.value))}
                className="w-20 h-1.5 rounded-lg appearance-none bg-slate-200 accent-[#0F2B5B] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Quiet 1:1 Voice Metadata (Learner View unchanged) */}
        {voiceNoteDe && (
          <div className="flex flex-col gap-1 text-[11px] text-slate-500 px-0.5">
            <p className="font-semibold text-slate-600">
              Stimme: <span className="font-normal text-slate-600">{voiceNoteDe}</span>
            </p>
          </div>
        )}

        {/* Internal Dozenten-/Debug-Hinweis only (never shown to regular learners) */}
        {isDozent && (
          <div
            data-testid="oesd-hoeren-dozent-debug"
            className="rounded-xl border border-slate-200 bg-white/90 px-3 py-2.5 text-[11px] text-slate-700 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-[#0F2B5B]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#9A6F00] shrink-0" aria-hidden="true" />
                <span>Dozenten-Hinweis (intern)</span>
              </span>
              <span className="font-mono text-[10px] font-bold text-slate-500">
                {probeResult
                  ? probeResult.status === 'ok'
                    ? 'OK · Audio geladen'
                    : probeResult.status === 'wrong_base_path'
                      ? 'Basis-Pfad korrigiert'
                      : 'Datei fehlt'
                  : 'Prüfung läuft …'}
              </span>
            </div>
            <p className="font-mono text-[10.5px] text-slate-600 break-all" data-testid="oesd-hoeren-dozent-checked-path">
              <span className="font-sans font-bold text-slate-500">Geprüfter Pfad: </span>
              {probeResult?.checkedPath ?? normalizedAudioSrc}
            </p>
            <p className="font-mono text-[10px] text-slate-500 break-all" data-testid="oesd-hoeren-audio-filename">
              <span className="font-sans font-bold text-slate-500">Datei: </span>
              {audioFilename}
            </p>
            {probeResult && (
              <p className="text-[10.5px] text-slate-600 leading-snug">
                <span className="font-bold text-slate-700">fetch-Prüfung: </span>
                {probeResult.httpStatus !== null ? `HTTP ${probeResult.httpStatus}` : 'Kein HTTP-Status'}
                {probeResult.contentType ? ` · ${probeResult.contentType}` : ''} — {probeResult.diagnosisDe}
              </p>
            )}
            {mediaErrorText && (
              <p className="text-[10.5px] text-slate-500 leading-snug">
                <span className="font-bold text-slate-600">&lt;audio onError&gt;: </span>
                {mediaErrorText}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Collapsible / Auto-Shown Own Transcript Card */}
      {transcript && transcript.trim().length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
          <button
            type="button"
            data-testid="oesd-hoeren-transcript-toggle"
            aria-expanded={showTranscript}
            onClick={() => setShowTranscript((prev) => !prev)}
            className="w-full flex items-center justify-between gap-2 text-left text-xs font-extrabold text-[#0F2B5B] hover:text-[#163B77] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#9A6F00] shrink-0" aria-hidden="true" />
              <span>
                {showTranscript
                  ? 'Transkript ausblenden'
                  : 'Transkript dieser Übung anzeigen'}
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-slate-500 shrink-0 transition-transform ${
                showTranscript ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {showTranscript && (
            <div
              data-testid="oesd-hoeren-transcript-body"
              className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 text-sm text-slate-800 leading-relaxed whitespace-pre-line max-h-[380px] overflow-y-auto"
            >
              {transcript}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
