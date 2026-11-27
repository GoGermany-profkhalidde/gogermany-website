import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_GERMAN_SPEECH_RATE,
  formatGermanVoiceLabel,
  getSortedGermanVoices,
  pickBestGermanVoice,
  PREFERRED_VOICE_STORAGE_KEY,
  SPEECH_CANCEL_DELAY_MS,
} from '../../utils/germanVoiceSelection';

let speechSessionId = 0;
let pendingSpeakTimer: number | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let activeAudioElement: HTMLAudioElement | null = null;

function readSavedVoiceURI(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(PREFERRED_VOICE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function savePreferredGermanVoiceURI(voiceURI: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (voiceURI) {
      window.localStorage.setItem(PREFERRED_VOICE_STORAGE_KEY, voiceURI);
    } else {
      window.localStorage.removeItem(PREFERRED_VOICE_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getAvailableGermanVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  try {
    const voices = window.speechSynthesis.getVoices();
    return getSortedGermanVoices(voices);
  } catch {
    return [];
  }
}

export function selectGermanVoice(preferredVoiceURI?: string | null): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    const targetUri = preferredVoiceURI ?? readSavedVoiceURI();
    return pickBestGermanVoice(voices, targetUri);
  } catch {
    return null;
  }
}

/**
 * Strictly cancels every active or queued Web Speech utterance AND any playing custom audio clip.
 * Increments the global session counter so stale async callbacks can never overlap or fire late.
 */
export function stopGermanSpeech(): void {
  speechSessionId += 1;

  if (pendingSpeakTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }

  if (activeAudioElement) {
    try {
      activeAudioElement.onended = null;
      activeAudioElement.onerror = null;
      activeAudioElement.pause();
      activeAudioElement.currentTime = 0;
    } catch {
      // Ignore audio stop issues
    }
    activeAudioElement = null;
  }

  if (activeUtterance) {
    try {
      activeUtterance.onstart = null;
      activeUtterance.onend = null;
      activeUtterance.onerror = null;
    } catch {
      // Ignore cleanup issues
    }
    activeUtterance = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser speech cancellation issues
    }
  }
}

export interface SpeakGermanTextOptions {
  rate?: number;
  voiceURI?: string | null;
  onUtteranceCreated?: (utterance: SpeechSynthesisUtterance) => void;
  onStart?: () => void;
  onEnd?: (meta: { elapsedMs: number; errored: boolean }) => void;
}

/**
 * Central German speech controller:
 * 1. Immediately cancels any active speech or custom audio.
 * 2. Waits 80ms so the browser audio engine clears its queue cleanly.
 * 3. Starts strictly ONE SpeechSynthesisUtterance (de-DE, pitch 1.0, rate 0.95 default)
 *    using the highest-priority natural German voice.
 */
export function speakGermanText(text: string, options?: SpeakGermanTextOptions): boolean {
  stopGermanSpeech();

  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    typeof SpeechSynthesisUtterance === 'undefined'
  ) {
    options?.onEnd?.({ elapsedMs: 0, errored: true });
    return false;
  }

  const cleaned = text.trim();
  if (!cleaned) {
    options?.onEnd?.({ elapsedMs: 0, errored: false });
    return false;
  }

  const mySession = speechSessionId;

  pendingSpeakTimer = window.setTimeout(() => {
    pendingSpeakTimer = null;
    if (speechSessionId !== mySession) return;

    try {
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = 'de-DE';
      utterance.pitch = 1.0;
      utterance.rate = options?.rate ?? DEFAULT_GERMAN_SPEECH_RATE;

      const voice = selectGermanVoice(options?.voiceURI);
      if (voice) {
        try {
          utterance.voice = voice;
        } catch {
          // Keep de-DE default voice if browser rejects stale/non-native voice reference
        }
      }

      const startedAt = Date.now();
      let settled = false;

      const finish = (errored: boolean) => {
        if (settled) return;
        settled = true;
        if (activeUtterance === utterance) {
          activeUtterance = null;
        }
        if (speechSessionId !== mySession) return;
        options?.onEnd?.({ elapsedMs: Date.now() - startedAt, errored });
      };

      utterance.onstart = () => {
        if (speechSessionId !== mySession) return;
        options?.onStart?.();
      };
      utterance.onend = () => finish(false);
      utterance.onerror = () => finish(true);

      activeUtterance = utterance;
      options?.onUtteranceCreated?.(utterance);
      window.speechSynthesis.speak(utterance);
    } catch {
      if (speechSessionId !== mySession) return;
      options?.onEnd?.({ elapsedMs: 0, errored: true });
    }
  }, SPEECH_CANCEL_DELAY_MS);

  return true;
}

export interface PlayCustomAudioOptions {
  playbackRate?: number;
  onStart?: () => void;
  onEnd?: (meta: { errored: boolean }) => void;
}

/**
 * Play a custom uploaded or recorded Prof. Khalid audio clip under the same
 * global single-audio lock so it can never overlap with Web Speech synthesis.
 */
export function playCustomSceneAudio(
  audioSrc: string,
  options?: PlayCustomAudioOptions
): boolean {
  stopGermanSpeech();

  if (typeof window === 'undefined' || typeof Audio === 'undefined' || !audioSrc.trim()) {
    options?.onEnd?.({ errored: true });
    return false;
  }

  const mySession = speechSessionId;

  pendingSpeakTimer = window.setTimeout(() => {
    pendingSpeakTimer = null;
    if (speechSessionId !== mySession) return;

    try {
      const audio = new Audio(audioSrc);
      audio.playbackRate = options?.playbackRate ?? 1.0;

      let settled = false;
      const finish = (errored: boolean) => {
        if (settled) return;
        settled = true;
        if (activeAudioElement === audio) {
          activeAudioElement = null;
        }
        if (speechSessionId !== mySession) return;
        options?.onEnd?.({ errored });
      };

      audio.onended = () => finish(false);
      audio.onerror = () => finish(true);

      activeAudioElement = audio;
      options?.onStart?.();
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => finish(true));
      }
    } catch {
      if (speechSessionId !== mySession) return;
      options?.onEnd?.({ errored: true });
    }
  }, SPEECH_CANCEL_DELAY_MS);

  return true;
}

export function isGermanSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function hasActiveSpeech(): boolean {
  return activeUtterance !== null || activeAudioElement !== null;
}

/**
 * React hook that loads available German voices via getVoices() + voiceschanged
 * and keeps the user's preferred natural German voice synchronized.
 */
export function useGermanVoices(): {
  germanVoices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  selectVoiceURI: (voiceURI: string) => void;
  formatVoiceLabel: (voice: SpeechSynthesisVoice) => string;
} {
  const [germanVoices, setGermanVoices] = useState<SpeechSynthesisVoice[]>(() =>
    getAvailableGermanVoices()
  );
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>(() => {
    const best = selectGermanVoice();
    return best?.voiceURI ?? readSavedVoiceURI() ?? '';
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const refreshVoices = () => {
      const sorted = getAvailableGermanVoices();
      setGermanVoices(sorted);
      setSelectedVoiceURI((prev) => {
        const saved = prev || readSavedVoiceURI();
        if (saved && sorted.some((v) => v.voiceURI === saved)) {
          return saved;
        }
        const best = pickBestGermanVoice(sorted, saved);
        return best?.voiceURI ?? '';
      });
    };

    refreshVoices();
    const synth = window.speechSynthesis;
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', refreshVoices);
      return () => {
        synth.removeEventListener('voiceschanged', refreshVoices);
      };
    }

    const prevHandler = synth.onvoiceschanged;
    synth.onvoiceschanged = refreshVoices;
    return () => {
      if (synth.onvoiceschanged === refreshVoices) {
        synth.onvoiceschanged = prevHandler ?? null;
      }
    };
  }, []);

  const selectVoiceURI = useCallback((voiceURI: string) => {
    setSelectedVoiceURI(voiceURI);
    savePreferredGermanVoiceURI(voiceURI || null);
  }, []);

  return {
    germanVoices,
    selectedVoiceURI,
    selectVoiceURI,
    formatVoiceLabel: formatGermanVoiceLabel,
  };
}
