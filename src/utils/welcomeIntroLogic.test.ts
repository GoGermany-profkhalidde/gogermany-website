import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeIntroFallbackTimeoutMs,
  DEFAULT_INTRO_VIDEO_SRC,
  INTRO_FALLBACK_TIMEOUT_MS,
  INTRO_MAX_TIMEOUT_MS,
  resolveIntroVideoSrc,
} from './welcomeIntroLogic';

test('resolveIntroVideoSrc defaults to /intro.mp4 and accepts only safe HTTPS video URLs', () => {
  assert.equal(DEFAULT_INTRO_VIDEO_SRC, '/intro.mp4');
  assert.equal(resolveIntroVideoSrc(null), '/intro.mp4');
  assert.equal(resolveIntroVideoSrc(''), '/intro.mp4');
  assert.equal(resolveIntroVideoSrc('javascript:alert(1)'), '/intro.mp4');
  assert.equal(resolveIntroVideoSrc('http://example.com/intro.mp4'), '/intro.mp4');
  assert.equal(
    resolveIntroVideoSrc('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    '/intro.mp4'
  );
  assert.equal(
    resolveIntroVideoSrc('https://cdn.gogermany.eu/media/intro.mp4'),
    'https://cdn.gogermany.eu/media/intro.mp4'
  );
});

test('computeIntroFallbackTimeoutMs defaults to 12 seconds and caps safely for longer clips', () => {
  assert.equal(INTRO_FALLBACK_TIMEOUT_MS, 12_000);
  assert.equal(computeIntroFallbackTimeoutMs(undefined), 12_000);
  assert.equal(computeIntroFallbackTimeoutMs(0), 12_000);
  assert.equal(computeIntroFallbackTimeoutMs(Number.NaN), 12_000);
  assert.equal(computeIntroFallbackTimeoutMs(10), 12_000);
  assert.equal(computeIntroFallbackTimeoutMs(15), 17_000);
  assert.equal(computeIntroFallbackTimeoutMs(999), INTRO_MAX_TIMEOUT_MS);
});
