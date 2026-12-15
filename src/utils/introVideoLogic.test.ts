import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeIntroSafetyTimeoutMs,
  INTRO_MAX_TIMEOUT_MS,
  INTRO_SAFETY_TIMEOUT_MS,
  INTRO_STALL_DISMISS_MS,
  INTRO_STARTUP_WATCHDOG_MS,
  INTRO_VIDEO_FALLBACK_SRC,
  INTRO_VIDEO_SRC,
  resolveNextIntroVideoSrc,
} from './introVideoLogic';

test('intro video defaults to /intro.mp4 with fallback to uploaded WhatsApp video asset', () => {
  assert.equal(INTRO_VIDEO_SRC, '/intro.mp4');
  assert.equal(resolveNextIntroVideoSrc(INTRO_VIDEO_SRC), INTRO_VIDEO_FALLBACK_SRC);
  assert.equal(resolveNextIntroVideoSrc(INTRO_VIDEO_FALLBACK_SRC), null);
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
