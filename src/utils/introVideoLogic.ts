export const INTRO_VIDEO_SRC = '/intro.mp4';
export const INTRO_VIDEO_FALLBACK_SRC =
  '/assets/aistudio/WhatsApp_Video_2026-12-12_at_23.18.38_0dcec417.mp4';

export const INTRO_SEEN_STORAGE_KEY = 'gogermany_intro_seen_v1';

export const INTRO_SAFETY_TIMEOUT_MS = 15_000;
export const INTRO_MAX_TIMEOUT_MS = 60_000;
export const INTRO_STARTUP_WATCHDOG_MS = 4_500;
export const INTRO_STALL_DISMISS_MS = 3_000;
export const INTRO_FADEOUT_MS = 400;

interface SimpleStorageReader {
  getItem: (key: string) => string | null;
}

interface SimpleStorageWriter {
  setItem: (key: string, value: string) => void;
}

function getBrowserLocalStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // Ignore storage access errors (private browsing / restricted iframes)
  }
  return null;
}

/**
 * Returns true if the visitor has already seen or dismissed the intro video
 * (`localStorage.getItem("gogermany_intro_seen_v1") === "true"`).
 */
export function hasSeenIntroVideo(storage?: SimpleStorageReader | null): boolean {
  try {
    const target = storage === undefined ? getBrowserLocalStorage() : storage;
    if (!target) return false;
    return target.getItem(INTRO_SEEN_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Returns true only on the very first browser visit (before `gogermany_intro_seen_v1` is `"true"`).
 */
export function shouldShowIntroVideoOnLoad(storage?: SimpleStorageReader | null): boolean {
  return !hasSeenIntroVideo(storage);
}

/**
 * Marks the intro video permanently seen in `localStorage` so it never plays again
 * on subsequent visits or reloads.
 */
export function markIntroVideoSeen(storage?: SimpleStorageWriter | null): void {
  try {
    const target = storage === undefined ? getBrowserLocalStorage() : storage;
    if (!target) return;
    target.setItem(INTRO_SEEN_STORAGE_KEY, 'true');
  } catch {
    // Never throw if localStorage is full or restricted
  }
}

/**
 * Computes a safe auto-close timeout in milliseconds so the intro overlay
 * can NEVER hang if `/intro.mp4` stalls or fails to load (15s default),
 * while avoiding cutting off a valid video before `onEnded`.
 */
export function computeIntroSafetyTimeoutMs(videoDurationSeconds?: number | null): number {
  if (
    typeof videoDurationSeconds !== 'number' ||
    !Number.isFinite(videoDurationSeconds) ||
    videoDurationSeconds <= 0
  ) {
    return INTRO_SAFETY_TIMEOUT_MS;
  }
  const paddedMs = Math.ceil(videoDurationSeconds * 1000) + 3_000;
  return Math.min(INTRO_MAX_TIMEOUT_MS, Math.max(INTRO_SAFETY_TIMEOUT_MS, paddedMs));
}

/**
 * Returns the next fallback video URL when the current source errors,
 * or null if no further fallback remains.
 */
export function resolveNextIntroVideoSrc(currentSrc: string): string | null {
  if (currentSrc === INTRO_VIDEO_SRC) {
    return INTRO_VIDEO_FALLBACK_SRC;
  }
  return null;
}
