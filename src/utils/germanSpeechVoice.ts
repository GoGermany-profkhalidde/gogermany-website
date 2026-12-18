export type OralSpeechRateValue = 0.8 | 0.9 | 1.0;

export interface OralSpeechRatePreset {
  value: OralSpeechRateValue;
  labelDe: string;
  shortLabelDe: string;
}

export const DEFAULT_ORAL_SPEECH_RATE: OralSpeechRateValue = 0.9;

export const ORAL_SPEECH_RATE_PRESETS: readonly OralSpeechRatePreset[] = [
  { value: 0.8, labelDe: 'Langsam (0,8×)', shortLabelDe: '0,8×' },
  { value: 0.9, labelDe: 'Deutlich (0,9×)', shortLabelDe: '0,9×' },
  { value: 1.0, labelDe: 'Normal (1,0×)', shortLabelDe: '1,0×' },
] as const;

export interface SpeechVoiceLike {
  name: string;
  lang: string;
  localService?: boolean;
  default?: boolean;
}

const DISTORTED_OR_NOVELTY_VOICE_RE =
  /espeak|compact|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|reed|sandy|shelley|grandma|grandpa|flo|eddy|novelty/i;

/**
 * Scores a browser SpeechSynthesisVoice for clear, natural Standard German (de-DE) articulation.
 * Prioritizes Google Deutsch, Microsoft Katja/Conrad (Natural), and Apple Anna (Enhanced/Premium),
 * while penalizing robotic, distorted, or compact fallback voices.
 */
export function scoreGermanSpeechVoice(voice: SpeechVoiceLike): number {
  const lang = (voice.lang || '').trim().toLowerCase().replace('_', '-');
  const name = (voice.name || '').trim();

  if (!lang.startsWith('de')) {
    return -1000;
  }

  let score = 0;

  // Prefer exact de-DE over regional variants (de-AT, de-CH)
  if (lang === 'de-de') {
    score += 40;
  } else {
    score += 15;
  }

  // Strongly penalize distorted, robotic, or novelty voices
  if (DISTORTED_OR_NOVELTY_VOICE_RE.test(name)) {
    score -= 80;
  }

  // Top-tier neural / studio German voices requested by Prof. Khalid
  if (/google\s+deutsch/i.test(name)) {
    score += 120;
  } else if (/microsoft\s+(katja|conrad|amala|florian|seraphina).*online.*natural/i.test(name)) {
    score += 118;
  } else if (/microsoft\s+(katja|conrad)/i.test(name)) {
    score += 110;
  } else if (/\banna\b.*(premium|enhanced)/i.test(name)) {
    score += 108;
  } else if (/\banna\b/i.test(name)) {
    score += 100;
  } else if (/natural|neural|premium|enhanced/i.test(name)) {
    score += 90;
  } else if (/\b(helena|stefan|petra|markus|viktor|katja|conrad|martin|marlene|vicki)\b/i.test(name)) {
    score += 75;
  } else if (/google/i.test(name)) {
    score += 65;
  } else if (/microsoft/i.test(name)) {
    score += 55;
  }

  // Prefer clear online/neural voices slightly when scores tie, otherwise keep clean local German voice
  if (voice.default && !DISTORTED_OR_NOVELTY_VOICE_RE.test(name)) {
    score += 2;
  }

  return score;
}

/**
 * Picks the highest-quality available German (de-DE) voice from a list of SpeechSynthesisVoices.
 */
export function pickBestGermanSpeechVoice<T extends SpeechVoiceLike>(
  voices: readonly T[]
): T | null {
  if (!voices || voices.length === 0) return null;

  let bestVoice: T | null = null;
  let bestScore = -1000;

  for (const voice of voices) {
    const score = scoreGermanSpeechVoice(voice);
    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
    }
  }

  return bestScore > -1000 ? bestVoice : null;
}

/**
 * Formats recording duration in mm:ss (tabular-friendly).
 */
export function formatRecordingDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
