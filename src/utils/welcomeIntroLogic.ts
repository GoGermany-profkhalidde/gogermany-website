export const INTRO_SESSION_SEEN_KEY = 'gogermany_intro_seen';
export const INTRO_ENABLED_STORAGE_KEY = 'gogermany_intro_enabled_v1';
export const INTRO_REPLAY_EVENT = 'gogermany:replay-welcome-intro';
export const INTRO_SETTINGS_CHANGED_EVENT = 'gogermany:welcome-intro-settings-changed';

export const DEFAULT_INTRO_VIDEO_SRC = '/video_1.mp4';
export const INTRO_DURATION_SECONDS = 10;
export const INTRO_DURATION_MS = INTRO_DURATION_SECONDS * 1000;
export const INTRO_FADEOUT_MS = 450;

const DIRECT_VIDEO_FILE_REGEX = /\.(mp4|webm|m4v)(\?|#|$)/i;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface AutoPlayIntroCheckInput {
  enabled: boolean;
  alreadySeenInSession: boolean;
  isOnStartPage: boolean;
  hasBlockingModal?: boolean;
}

/**
 * Pure decision predicate for auto-showing the 10-second welcome intro overlay.
 */
export function shouldAutoPlayWelcomeIntro({
  enabled,
  alreadySeenInSession,
  isOnStartPage,
  hasBlockingModal = false,
}: AutoPlayIntroCheckInput): boolean {
  if (!enabled) return false;
  if (alreadySeenInSession) return false;
  if (!isOnStartPage) return false;
  if (hasBlockingModal) return false;
  return true;
}

/**
 * Resolves the safe video source for the intro player.
 * Uses `/video_1.mp4` by default, or an explicit HTTPS direct MP4/WebM URL if configured.
 */
export function resolveIntroVideoSrc(customUrl?: string | null): string {
  if (typeof customUrl === 'string') {
    const trimmed = customUrl.trim();
    if (
      /^https:\/\/.+/i.test(trimmed) &&
      DIRECT_VIDEO_FILE_REGEX.test(trimmed) &&
      trimmed.length <= 600
    ) {
      return trimmed;
    }
  }
  return DEFAULT_INTRO_VIDEO_SRC;
}

export function hasSeenIntroInSession(storage?: StorageLike | null): boolean {
  try {
    const store =
      storage ?? (typeof window !== 'undefined' ? window.sessionStorage : null);
    if (!store) return false;
    return store.getItem(INTRO_SESSION_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeenInSession(storage?: StorageLike | null): void {
  try {
    const store =
      storage ?? (typeof window !== 'undefined' ? window.sessionStorage : null);
    if (!store) return;
    store.setItem(INTRO_SESSION_SEEN_KEY, '1');
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}

export function clearIntroSeenInSession(storage?: StorageLike | null): void {
  try {
    const store =
      storage ?? (typeof window !== 'undefined' ? window.sessionStorage : null);
    if (!store) return;
    store.removeItem(INTRO_SESSION_SEEN_KEY);
  } catch {
    // Ignore storage failures
  }
}

/**
 * Reads the Dozenten-Studio toggle state ("Willkommens-Video beim Öffnen aktivieren/deaktivieren").
 * Enabled by default so new visitors see the welcome intro unless disabled by Prof. Khalid.
 */
export function loadIntroEnabled(storage?: StorageLike | null): boolean {
  try {
    const store =
      storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
    if (!store) return true;
    const raw = store.getItem(INTRO_ENABLED_STORAGE_KEY);
    if (raw === null) return true;
    return raw !== '0' && raw !== 'false';
  } catch {
    return true;
  }
}

export function saveIntroEnabled(
  enabled: boolean,
  storage?: StorageLike | null
): boolean {
  try {
    const store =
      storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
    if (store) {
      store.setItem(INTRO_ENABLED_STORAGE_KEY, enabled ? '1' : '0');
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(INTRO_SETTINGS_CHANGED_EVENT, { detail: { enabled } })
      );
    }
  } catch {
    // Ignore storage failures
  }
  return enabled;
}

export function dispatchReplayWelcomeIntro(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(INTRO_REPLAY_EVENT));
}
