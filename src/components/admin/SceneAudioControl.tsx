import { Mic, Pause, Play, Square, Trash2, Upload, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { VideoSceneType } from '../../types/videoStudio';
import { blobToAudioDataUrl, readAudioFileAsDataUrl } from '../../utils/videoSceneAudioStore';
import { playCustomSceneAudio, stopGermanSpeech } from '../learningCenter/LearningCenterSpeech';

interface SceneAudioControlProps {
  sceneType: VideoSceneType;
  sceneLabel: string;
  audioDataUrl?: string;
  onChange: (nextAudioDataUrl: string | undefined) => void;
}

export function SceneAudioControl({
  sceneType,
  sceneLabel,
  audioDataUrl,
  onChange,
}: SceneAudioControlProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // Ignore cleanup stop errors
        }
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
      stopGermanSpeech();
    };
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setStatusError(null);
    try {
      const dataUrl = await readAudioFileAsDataUrl(file);
      onChange(dataUrl);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Audio konnte nicht geladen werden.');
    }
  };

  const handleStartRecording = async () => {
    setStatusError(null);
    stopGermanSpeech();
    setIsPreviewing(false);

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setStatusError('Mikrofonaufnahme wird in diesem Browser nicht unterstützt – bitte .mp3/.wav hochladen.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      chunksRef.current = [];

      const preferredMime =
        typeof MediaRecorder.isTypeSupported === 'function' &&
        MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
          ? 'audio/webm;codecs=opus'
          : undefined;

      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime, audioBitsPerSecond: 24000 })
        : new MediaRecorder(stream);

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        const tracks = mediaStreamRef.current?.getTracks() ?? [];
        tracks.forEach((t) => t.stop());
        mediaStreamRef.current = null;
        setIsRecording(false);

        if (chunksRef.current.length === 0) return;
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        });
        try {
          const dataUrl = await blobToAudioDataUrl(blob);
          onChange(dataUrl);
        } catch (err) {
          setStatusError(err instanceof Error ? err.message : 'Aufnahme fehlgeschlagen.');
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setStatusError('Mikrofon-Zugriff wurde abgelehnt oder kein Mikrofon gefunden.');
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  const handleTogglePreview = () => {
    if (!audioDataUrl) return;
    if (isPreviewing) {
      stopGermanSpeech();
      setIsPreviewing(false);
      return;
    }
    setIsPreviewing(true);
    playCustomSceneAudio(audioDataUrl, {
      onEnd: () => setIsPreviewing(false),
    });
  };

  const handleRemove = () => {
    if (isPreviewing) {
      stopGermanSpeech();
      setIsPreviewing(false);
    }
    setStatusError(null);
    onChange(undefined);
  };

  return (
    <div
      data-testid={`admin-scene-audio-${sceneType}`}
      className="rounded-lg border border-indigo-200/80 bg-indigo-50/50 px-3 py-2 space-y-1.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-950">
          <Volume2 className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
          <span>Eigene Stimme · {sceneLabel} (optional)</span>
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          <input
            ref={fileInputRef}
            type="file"
            accept=".mp3,.wav,.m4a,.ogg,.webm,audio/*"
            data-testid={`admin-scene-audio-upload-${sceneType}`}
            onChange={(e) => void handleFileUpload(e)}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Upload className="h-3 w-3 text-indigo-600" aria-hidden="true" />
            <span>.mp3 / .wav</span>
          </button>

          {!isRecording ? (
            <button
              type="button"
              data-testid={`admin-scene-audio-record-${sceneType}`}
              onClick={() => void handleStartRecording()}
              className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <Mic className="h-3 w-3" aria-hidden="true" />
              <span>Aufnehmen</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStopRecording}
              className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white animate-pulse cursor-pointer"
            >
              <Square className="h-3 w-3 fill-current" aria-hidden="true" />
              <span>Stopp</span>
            </button>
          )}
        </div>
      </div>

      {audioDataUrl && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1.5">
          <span className="text-[11px] font-bold text-emerald-900">
            🎙️ Prof. Khalid Audio hinterlegt (ersetzt Computerstimme)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleTogglePreview}
              className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              {isPreviewing ? (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  <span>Stopp</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  <span>Anhören</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleRemove}
              aria-label={`Audio für ${sceneLabel} entfernen`}
              className="inline-flex items-center gap-1 rounded border border-rose-200 bg-white px-2 py-0.5 text-[11px] font-bold text-rose-700 hover:bg-rose-50 cursor-pointer"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              <span>Entfernen</span>
            </button>
          </div>
        </div>
      )}

      {statusError && (
        <p className="text-[11px] font-semibold text-rose-700">{statusError}</p>
      )}
    </div>
  );
}
