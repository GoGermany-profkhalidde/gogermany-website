import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeIntroSafetyTimeoutMs,
  hasSeenIntroVideo,
  INTRO_MAX_TIMEOUT_MS,
  INTRO_SAFETY_TIMEOUT_MS,
  INTRO_SEEN_STORAGE_KEY,
  INTRO_STALL_DISMISS_MS,
  INTRO_STARTUP_WATCHDOG_MS,
  INTRO_VIDEO_FALLBACK_SRC,
  INTRO_VIDEO_SRC,
  markIntroVideoSeen,
  resolveNextIntroVideoSrc,
  shouldShowIntroVideoOnLoad,
} from './introVideoLogic';

test('intro video defaults to /intro.mp4 with fallback to uploaded WhatsApp video asset', () => {
  assert.equal(INTRO_VIDEO_SRC, '/intro.mp4');
  assert.equal(resolveNextIntroVideoSrc(INTRO_VIDEO_SRC), INTRO_VIDEO_FALLBACK_SRC);
  assert.equal(resolveNextIntroVideoSrc(INTRO_VIDEO_FALLBACK_SRC), null);
});

test('intro video shows only once per browser via localStorage key gogermany_intro_seen_v1', () => {
  assert.equal(INTRO_SEEN_STORAGE_KEY, 'gogermany_intro_seen_v1');

  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };

  // Very first visit: not seen yet -> should show
  assert.equal(hasSeenIntroVideo(mockStorage), false);
  assert.equal(shouldShowIntroVideoOnLoad(mockStorage), true);

  // Mark seen on start / end / skip / timer -> never show again
  markIntroVideoSeen(mockStorage);
  assert.equal(store.get('gogermany_intro_seen_v1'), 'true');
  assert.equal(hasSeenIntroVideo(mockStorage), true);
  assert.equal(shouldShowIntroVideoOnLoad(mockStorage), false);

  // Storage throwing errors never crashes the app
  const brokenStorage = {
    getItem: () => {
      throw new Error('SecurityError');
    },
    setItem: () => {
      throw new Error('QuotaExceededError');
    },
  };
  assert.equal(hasSeenIntroVideo(brokenStorage), false);
  assert.equal(shouldShowIntroVideoOnLoad(brokenStorage), true);
  assert.doesNotThrow(() => markIntroVideoSeen(brokenStorage));
});

test('computeIntroSafetyTimeoutMs defaults to 15s and bounds longer durations safely', () => {
  assert.equal(INTRO_SAFETY_TIMEOUT_MS, 15_000);
  assert.ok(INTRO_STARTUP_WATCHDOG_MS > 0 && INTRO_STARTUP_WATCHDOG_MS <= 5_000);
  assert.ok(INTRO_STALL_DISMISS_MS > 0 && INTRO_STALL_DISMISS_MS <= 4_000);
  assert.equal(computeIntroSafetyTimeoutMs(undefined), 15_000);
  assert.equal(computeIntroSafetyTimeoutMs(0), 15_000);
  assert.equal(computeIntroSafetyTimeoutMs(Number.NaN), 15_000);
  assert.equal(computeIntroSafetyTimeoutMs(9.6), 15_000);
  assert.equal(computeIntroSafetyTimeoutMs(20), 23_000);
  assert.equal(computeIntroSafetyTimeoutMs(999), INTRO_MAX_TIMEOUT_MS);
});
