export const INTRO_VIDEO_SRC = '/intro.mp4';
export const INTRO_VIDEO_FALLBACK_SRC =
  '/assets/aistudio/WhatsApp_Video_2026-12-12_at_23.18.38_0dcec417.mp4';

export const INTRO_SAFETY_TIMEOUT_MS = 15_000;
export const INTRO_MAX_TIMEOUT_MS = 60_000;
export const INTRO_STARTUP_WATCHDOG_MS = 4_500;
export const INTRO_STALL_DISMISS_MS = 3_000;
export const INTRO_FADEOUT_MS = 400;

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
