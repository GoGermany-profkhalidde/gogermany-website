export const INTRO_REPLAY_EVENT = 'gogermany:replay-welcome-intro';

export const DEFAULT_INTRO_VIDEO_SRC = '/intro.mp4';
export const INTRO_FALLBACK_TIMEOUT_MS = 12_000;
export const INTRO_MAX_TIMEOUT_MS = 120_000;
export const INTRO_FADEOUT_MS = 400;

const DIRECT_VIDEO_FILE_REGEX = /\.(mp4|webm|m4v|mov)(\?|#|$)/i;

/**
 * Resolves the safe video source for the intro player (`/intro.mp4` by default,
 * or an explicit HTTPS direct MP4/WebM/MOV URL if configured by the admin).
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

/**
 * Computes the safety fallback auto-close timeout in milliseconds so the overlay
 * never hangs if the video stalls, while avoiding cutting off a valid clip early.
 */
export function computeIntroFallbackTimeoutMs(videoDurationSeconds?: number | null): number {
  if (
    typeof videoDurationSeconds !== 'number' ||
    !Number.isFinite(videoDurationSeconds) ||
    videoDurationSeconds <= 0
  ) {
    return INTRO_FALLBACK_TIMEOUT_MS;
  }
  const paddedMs = Math.ceil(videoDurationSeconds * 1000) + 2_000;
  return Math.min(INTRO_MAX_TIMEOUT_MS, Math.max(INTRO_FALLBACK_TIMEOUT_MS, paddedMs));
}

export function dispatchReplayWelcomeIntro(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(INTRO_REPLAY_EVENT));
}
