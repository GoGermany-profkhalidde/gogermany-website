export interface VoiceDescriptor {
  name: string;
  lang: string;
  localService?: boolean;
}

/**
 * Pure helper to pick the highest-quality German voice from available SpeechSynthesis voices.
 */
export function pickBestGermanVoice<T extends VoiceDescriptor>(
  voices: T[],
  preferredName?: string
): T | undefined {
  const germanVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith('de')
  );
  if (germanVoices.length === 0) return undefined;

  if (preferredName) {
    const exact = germanVoices.find((v) => v.name === preferredName);
    if (exact) return exact;
  }

  const priorityKeywords = [
    'google deutsch',
    'katja',
    'conrad',
    'hedda',
    'anna',
    'petra',
    'markus',
    'yannick',
    'natural',
    'neural',
  ];

  const scored = [...germanVoices].sort((a, b) => {
    const aLower = a.name.toLowerCase();
    const bLower = b.name.toLowerCase();
    const aIdx = priorityKeywords.findIndex((kw) => aLower.includes(kw));
    const bIdx = priorityKeywords.findIndex((kw) => bLower.includes(kw));
    const aScore = aIdx === -1 ? 99 : aIdx;
    const bScore = bIdx === -1 ? 99 : bIdx;
    if (aScore !== bScore) return aScore - bScore;
    if (a.lang.toLowerCase() === 'de-de' && b.lang.toLowerCase() !== 'de-de') {
      return -1;
    }
    if (b.lang.toLowerCase() === 'de-de' && a.lang.toLowerCase() !== 'de-de') {
      return 1;
    }
    return a.name.localeCompare(b.name, 'de');
  });

  return scored[0];
}

/**
 * Pure helper returning subtle pitch variation per speaker so dialogues sound distinct.
 */
export function getSpeakerPitch(speaker: string): number {
  const lower = speaker.toLowerCase();
  if (
    lower.includes('moderatorin') ||
    lower.includes('sprecherin') ||
    lower.includes('frau') ||
    lower.includes('ärztin') ||
    lower.includes('prof. dr. kerstin') ||
    lower.includes('dr. weber') ||
    lower.includes('lena') ||
    lower.includes('claudia') ||
    lower.includes('sabine')
  ) {
    return 1.07;
  }
  if (
    lower.includes('moderator') ||
    lower.includes('herr') ||
    lower.includes('martin') ||
    lower.includes('prof.') ||
    lower.includes('experte') ||
    lower.includes('lukas') ||
    lower.includes('dr. bauer')
  ) {
    return 0.91;
  }
  return 1.0;
}

/**
 * Computes estimated duration in ms for a transcript line at a given playback rate.
 */
export function estimateSegmentDurationMs(line: string, rate: number): number {
  const safeRate = rate > 0 ? rate : 1;
  return Math.max(2800, Math.round((line.length * 64) / safeRate));
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Plays a gentle two-tone TELC exam chime ("Gong") before an announcement or interview.
 */
export function playExamGong(): Promise<void> {
  return new Promise((resolve) => {
    const ctx = getAudioContext();
    if (!ctx) {
      resolve();
      return;
    }
    try {
      const now = ctx.currentTime;
      const notes = [
        { freq: 659.25, start: 0, dur: 0.28 }, // E5
        { freq: 523.25, start: 0.24, dur: 0.42 }, // C5
      ];
      for (const n of notes) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.freq, now + n.start);
        gain.gain.setValueAtTime(0.001, now + n.start);
        gain.gain.exponentialRampToValueAtTime(0.14, now + n.start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + n.start);
        osc.stop(now + n.start + n.dur + 0.02);
      }
      window.setTimeout(resolve, 480);
    } catch {
      resolve();
    }
  });
}
