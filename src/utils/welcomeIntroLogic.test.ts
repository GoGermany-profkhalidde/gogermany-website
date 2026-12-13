import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clearIntroSeenInSession,
  DEFAULT_INTRO_VIDEO_FILENAME,
  DEFAULT_INTRO_VIDEO_SRC,
  hasSeenIntroInSession,
  INTRO_SESSION_SEEN_KEY,
  loadIntroEnabled,
  markIntroSeenInSession,
  resolveIntroVideoSources,
  resolveIntroVideoSrc,
  saveIntroEnabled,
  shouldAutoPlayWelcomeIntro,
  type StorageLike,
} from './welcomeIntroLogic';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, val) => {
      map.set(key, val);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

test('shouldAutoPlayWelcomeIntro only auto-opens on start page when enabled and unseen in session', () => {
  assert.equal(
    shouldAutoPlayWelcomeIntro({
      enabled: true,
      alreadySeenInSession: false,
      isOnStartPage: true,
      hasBlockingModal: false,
    }),
    true
  );

  assert.equal(
    shouldAutoPlayWelcomeIntro({
      enabled: false,
      alreadySeenInSession: false,
      isOnStartPage: true,
    }),
    false
  );

  assert.equal(
    shouldAutoPlayWelcomeIntro({
      enabled: true,
      alreadySeenInSession: true,
      isOnStartPage: true,
    }),
    false
  );

  assert.equal(
    shouldAutoPlayWelcomeIntro({
      enabled: true,
      alreadySeenInSession: false,
      isOnStartPage: false,
    }),
    false
  );

  assert.equal(
    shouldAutoPlayWelcomeIntro({
      enabled: true,
      alreadySeenInSession: false,
      isOnStartPage: true,
      hasBlockingModal: true,
    }),
    false
  );
});

test('sessionStorage helper uses exact key gogermany_intro_seen', () => {
  const session = createMemoryStorage();
  assert.equal(INTRO_SESSION_SEEN_KEY, 'gogermany_intro_seen');
  assert.equal(hasSeenIntroInSession(session), false);

  markIntroSeenInSession(session);
  assert.equal(session.getItem('gogermany_intro_seen'), '1');
  assert.equal(hasSeenIntroInSession(session), true);

  clearIntroSeenInSession(session);
  assert.equal(hasSeenIntroInSession(session), false);
});

test('Dozenten-Studio intro enabled toggle defaults to true and persists false/true cleanly', () => {
  const storage = createMemoryStorage();
  assert.equal(loadIntroEnabled(storage), true);

  saveIntroEnabled(false, storage);
  assert.equal(loadIntroEnabled(storage), false);

  saveIntroEnabled(true, storage);
  assert.equal(loadIntroEnabled(storage), true);
});

test('resolveIntroVideoSrc defaults to WhatsApp Video 2026-12-12 at 23.18.38.mp4 and accepts only safe HTTPS video URLs', () => {
  assert.equal(DEFAULT_INTRO_VIDEO_FILENAME, 'WhatsApp Video 2026-12-12 at 23.18.38.mp4');
  assert.equal(
    DEFAULT_INTRO_VIDEO_SRC,
    '/WhatsApp%20Video%202026-12-12%20at%2023.18.38.mp4'
  );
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
    '/WhatsApp%20Video%202026-12-12%20at%2023.18.38.mp4',
    '/assets/aistudio/WhatsApp%20Video%202026-12-12%20at%2023.18.38.mp4',
    '/video_1.mp4',
  ]);
});
