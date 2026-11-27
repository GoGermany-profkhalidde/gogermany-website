let activeUtterance: SpeechSynthesisUtterance | null = null;

export function selectGermanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  return (
    voices.find((v) => v.lang.toLowerCase() === 'de-de') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('de')) ||
    voices.find((v) => v.default) ||
    voices[0] ||
    null
  );
}

export function stopGermanSpeech(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech cancellation issues
  }
  activeUtterance = null;
}

export function speakGermanText(
  text: string,
  options?: { rate?: number; onStart?: () => void; onEnd?: () => void }
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return false;
  }
  const cleaned = text.trim();
  if (!cleaned) {
    options?.onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = 'de-DE';
    utterance.rate = options?.rate ?? 0.95;
    const voice = selectGermanVoice();
    if (voice) {
      utterance.voice = voice;
    }
    utterance.onstart = () => options?.onStart?.();
    utterance.onend = () => {
      activeUtterance = null;
      options?.onEnd?.();
    };
    utterance.onerror = () => {
      activeUtterance = null;
      options?.onEnd?.();
    };
    activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options?.onEnd?.();
    return false;
  }
}

export function isGermanSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function hasActiveSpeech(): boolean {
  return activeUtterance !== null;
}
