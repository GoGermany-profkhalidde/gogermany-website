export interface VoiceLike {
  name: string;
  lang: string;
  voiceURI: string;
  default?: boolean;
  localService?: boolean;
}

export const PREFERRED_VOICE_STORAGE_KEY = 'gogermany_preferred_de_voice_uri_v1';

export const DEFAULT_GERMAN_SPEECH_RATE = 0.95;
export const SLOW_GERMAN_SPEECH_RATE = 0.8;
export const SPEECH_CANCEL_DELAY_MS = 80;

/**
 * Priority patterns for selecting the most natural-sounding German voice.
 * Ordered from highest quality neural/online voices down to high-quality built-in voices.
 */
const HIGH_QUALITY_VOICE_PATTERNS: { pattern: RegExp; bonus: number }[] = [
  { pattern: /\bnatural\b/i, bonus: 60 },
  { pattern: /\bneural\b/i, bonus: 55 },
  { pattern: /\bonline\b/i, bonus: 45 },
  { pattern: /google\s+deutsch/i, bonus: 52 },
  { pattern: /microsoft\s+katja/i, bonus: 50 },
  { pattern: /microsoft\s+conrad/i, bonus: 48 },
  { pattern: /\banna\b/i, bonus: 40 },
];

const ROBOTIC_VOICE_PATTERNS = /\b(espeak|festival|flite|mbrola|compact)\b/i;

export function isGermanVoiceLang(lang: string): boolean {
  const normalized = (lang || '').trim().toLowerCase().replace('_', '-');
  return normalized === 'de' || normalized.startsWith('de-');
}

export function isStandardDeDeLang(lang: string): boolean {
  const normalized = (lang || '').trim().toLowerCase().replace('_', '-');
  return normalized === 'de-de';
}

/**
 * Compute a deterministic quality score for a browser speech synthesis voice.
 * Higher score = more natural German voice.
 */
export function scoreGermanVoice(voice: VoiceLike): number {
  const name = voice.name || '';
  const lang = voice.lang || '';

  if (!isGermanVoiceLang(lang)) {
    return voice.default ? 5 : 1;
  }

  let score = isStandardDeDeLang(lang) ? 120 : 100;

  for (const { pattern, bonus } of HIGH_QUALITY_VOICE_PATTERNS) {
    if (pattern.test(name)) {
      score += bonus;
    }
  }

  if (ROBOTIC_VOICE_PATTERNS.test(name)) {
    score -= 35;
  }

  if (voice.default) {
    score += 3;
  }

  return score;
}

/**
 * Return all German voices sorted from most natural to least natural, deduplicated by voiceURI.
 */
export function getSortedGermanVoices<T extends VoiceLike>(voices: readonly T[]): T[] {
  const seen = new Set<string>();
  const german: T[] = [];

  for (const voice of voices) {
    if (!isGermanVoiceLang(voice.lang)) continue;
    const key = voice.voiceURI || `${voice.name}::${voice.lang}`;
    if (seen.has(key)) continue;
    seen.add(key);
    german.push(voice);
  }

  return german.sort((a, b) => {
    const diff = scoreGermanVoice(b) - scoreGermanVoice(a);
    if (diff !== 0) return diff;
    return a.name.localeCompare(b.name);
  });
}

/**
 * Pick the best available German voice, honoring an explicit user preference when available.
 * Falls back to the browser default voice only if no German voices exist at all.
 */
export function pickBestGermanVoice<T extends VoiceLike>(
  voices: readonly T[],
  preferredVoiceURI?: string | null
): T | null {
  if (!voices.length) return null;

  if (preferredVoiceURI) {
    const exact = voices.find((v) => v.voiceURI === preferredVoiceURI);
    if (exact) return exact;
  }

  const sortedGerman = getSortedGermanVoices(voices);
  if (sortedGerman.length > 0) {
    return sortedGerman[0];
  }

  return voices.find((v) => v.default) || voices[0] || null;
}

/**
 * Format a compact, student-friendly label for a voice dropdown item.
 */
export function formatGermanVoiceLabel(voice: VoiceLike): string {
  const cleanedName = (voice.name || 'Deutsche Stimme')
    .replace(/\s*\(Germany\)\s*/gi, '')
    .replace(/\s*-\s*German\s*/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const isNatural = HIGH_QUALITY_VOICE_PATTERNS.some((p) => p.pattern.test(voice.name || ''));
  return isNatural ? `${cleanedName} ★` : `${cleanedName} (${voice.lang})`;
}
