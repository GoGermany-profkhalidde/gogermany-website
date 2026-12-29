import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  parseWelcomeVideoUrl,
  validateWelcomeVideoInput,
} from './welcomeVideoService';

describe('welcomeVideoService URL parsing & validation', () => {
  it('parses standard YouTube watch, youtu.be, shorts, and embed URLs into youtube-nocookie embeds', () => {
    const watch = parseWelcomeVideoUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    assert.equal(watch?.kind, 'youtube');
    assert.equal(
      watch?.embedUrl,
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&autoplay=1'
    );

    const short = parseWelcomeVideoUrl('https://youtu.be/dQw4w9WgXcQ?si=abc');
    assert.equal(short?.kind, 'youtube');
    assert.equal(
      short?.embedUrl,
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&autoplay=1'
    );

    const shorts = parseWelcomeVideoUrl('https://youtube.com/shorts/dQw4w9WgXcQ');
    assert.equal(shorts?.kind, 'youtube');
  });

  it('recognizes direct MP4/WebM links and Vimeo links', () => {
    const mp4 = parseWelcomeVideoUrl('https://cdn.gogermany.club/videos/welcome.mp4?token=1');
    assert.equal(mp4?.kind, 'mp4');
    assert.equal(mp4?.embedUrl, 'https://cdn.gogermany.club/videos/welcome.mp4?token=1');

    const vimeo = parseWelcomeVideoUrl('https://vimeo.com/123456789');
    assert.equal(vimeo?.kind, 'vimeo');
    assert.equal(vimeo?.embedUrl, 'https://player.vimeo.com/video/123456789?autoplay=1');
  });

  it('allows clearing the video link with an empty string', () => {
    const res = validateWelcomeVideoInput('   ');
    assert.equal(res.valid, true);
    assert.equal(res.normalizedUrl, '');
    assert.equal(res.parsed, null);
  });

  it('rejects non-HTTPS, javascript:, and overly long URLs', () => {
    assert.equal(parseWelcomeVideoUrl('javascript:alert(1)'), null);
    assert.equal(parseWelcomeVideoUrl('http://example.com/video.mp4'), null);
    assert.equal(validateWelcomeVideoInput('http://youtube.com/watch?v=dQw4w9WgXcQ').valid, false);
    assert.equal(
      validateWelcomeVideoInput(`https://example.com/${'a'.repeat(600)}.mp4`).valid,
      false
    );
  });
});
