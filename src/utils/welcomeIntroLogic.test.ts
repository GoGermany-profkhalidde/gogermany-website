import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeIntroFallbackTimeoutMs,
  DEFAULT_INTRO_VIDEO_FILENAME,
  DEFAULT_INTRO_VIDEO_SRC,
  INTRO_FALLBACK_TIMEOUT_MS,
  INTRO_MAX_TIMEOUT_MS,
  resolveIntroVideoSources,
  resolveIntroVideoSrc,
} from './welcomeIntroLogic';

test('resolveIntroVideoSrc defaults to /intro.mp4 and accepts only safe HTTPS video URLs', () => {
  assert.equal(DEFAULT_INTRO_VIDEO_FILENAME, 'intro.mp4');
  assert.equal(DEFAULT_INTRO_VIDEO_SRC, '/intro.mp4');
  assert.equal(resolveIntroVideoSrc(null), DEFAULT_INTRO_VIDEO_SRC);
  assert.equal(resolveIntroVideoSrc(''), DEFAULT_INTRO_VIDEO_SRC);
  assert.equal(resolveIntroVideoSrc('javascript:alert(1)'), DEFAULT_INTRO_VIDEO_SRC);
  assert.equal(resolveIntroVideoSrc('http://example.com/intro.mp4'), DEFAULT_INTRO_VIDEO_SRC);
  assert.equal(
    resolveIntroVideoSrc('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    DEFAULT_INTRO_VIDEO_SRC
  );
  assert.equal(
    resolveIntroVideoSrc('https://cdn.gogermany.eu/media/intro.mp4'),
    'https://cdn.gogermany.eu/media/intro.mp4'
  );

  const fallbackChain = resolveIntroVideoSources(null);
  assert.deepEqual(fallbackChain, [
    '/intro.mp4',
    '/WhatsApp%20Video%202026-12-12%20at%2023.18.38.mp4',
    '/assets/aistudio/WhatsApp%20Video%202026-12-12%20at%2023.18.38.mp4',
    '/video_1.mp4',
  ]);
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
