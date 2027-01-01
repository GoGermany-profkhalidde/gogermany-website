import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildOesdB1AudioCandidatePaths,
  formatMediaErrorCodeDe,
  isSpaHtmlFallbackResponse,
  isValidAudioHttpResponse,
  normalizeOesdB1AudioPath,
  probeOesdB1AudioFile,
} from './oesdB1AudioProbe.ts';

function mockResponse(status: number, contentType: string | null): Response {
  const headers = new Headers();
  if (contentType !== null) {
    headers.set('content-type', contentType);
  }
  return new Response(null, { status, headers });
}

test('normalizeOesdB1AudioPath guarantees leading slash and strips /public/ prefix', () => {
  assert.equal(
    normalizeOesdB1AudioPath('/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3'),
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3'
  );
  assert.equal(
    normalizeOesdB1AudioPath('audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3'),
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3'
  );
  assert.equal(
    normalizeOesdB1AudioPath('/public/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3'),
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3'
  );
  assert.equal(
    normalizeOesdB1AudioPath('./public/audio//osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3'),
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3'
  );
});

test('buildOesdB1AudioCandidatePaths includes root-relative path first plus diagnostic fallbacks', () => {
  const candidates = buildOesdB1AudioCandidatePaths(
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3',
    '/'
  );
  assert.deepEqual(candidates, [
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3',
    '/public/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3',
    '/assets/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3',
  ]);
});

test('isValidAudioHttpResponse rejects HTTP 200 text/html SPA fallback and accepts audio/mpeg', () => {
  assert.equal(isValidAudioHttpResponse(200, 'audio/mpeg'), true);
  assert.equal(isValidAudioHttpResponse(206, 'audio/mpeg; charset=binary'), true);
  assert.equal(isValidAudioHttpResponse(200, 'application/octet-stream'), true);

  assert.equal(isValidAudioHttpResponse(200, 'text/html; charset=utf-8'), false);
  assert.equal(isSpaHtmlFallbackResponse(200, 'text/html; charset=utf-8'), true);
  assert.equal(isValidAudioHttpResponse(404, 'audio/mpeg'), false);
  assert.equal(isValidAudioHttpResponse(200, null), false);
});

test('probeOesdB1AudioFile returns ok in 1 request when MP3 exists at primary path', async () => {
  const calledPaths: string[] = [];
  const fetchMock: typeof fetch = async (input) => {
    calledPaths.push(String(input));
    return mockResponse(200, 'audio/mpeg');
  };

  const result = await probeOesdB1AudioFile(
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3',
    { fetchImpl: fetchMock }
  );

  assert.equal(result.status, 'ok');
  assert.equal(result.checkedPath, '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3');
  assert.equal(result.resolvedSrc, '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3');
  assert.equal(result.httpStatus, 200);
  assert.equal(result.contentType, 'audio/mpeg');
  assert.equal(calledPaths.length, 1);
});

test('probeOesdB1AudioFile identifies missing_file when server returns HTTP 200 text/html SPA fallback', async () => {
  const fetchMock: typeof fetch = async () => mockResponse(200, 'text/html; charset=utf-8');

  const result = await probeOesdB1AudioFile(
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3',
    { fetchImpl: fetchMock }
  );

  assert.equal(result.status, 'missing_file');
  assert.equal(result.isSpaHtmlFallback, true);
  assert.equal(result.httpStatus, 200);
  assert.equal(result.checkedPath, '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3');
  assert.match(result.diagnosisDe, /SPA-Fallback/i);
  assert.match(result.diagnosisDe, /public\/audio\/osd-b1-hoeren/i);
});

test('probeOesdB1AudioFile identifies wrong_base_path and auto-resolves if alternate path serves MP3', async () => {
  const fetchMock: typeof fetch = async (input) => {
    const url = String(input);
    if (url.startsWith('/assets/audio/')) {
      return mockResponse(200, 'audio/mpeg');
    }
    return mockResponse(404, 'text/plain');
  };

  const result = await probeOesdB1AudioFile(
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3',
    { fetchImpl: fetchMock }
  );

  assert.equal(result.status, 'wrong_base_path');
  assert.equal(
    result.resolvedSrc,
    '/assets/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3'
  );
  assert.equal(result.checkedPath, '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3');
});

test('probeOesdB1AudioFile falls back to GET Range bytes=0-0 when HEAD returns 405', async () => {
  const methods: string[] = [];
  const fetchMock: typeof fetch = async (_input, init) => {
    const method = (init?.method ?? 'GET').toUpperCase();
    methods.push(method);
    if (method === 'HEAD') {
      return mockResponse(405, 'text/plain');
    }
    return mockResponse(206, 'audio/mpeg');
  };

  const result = await probeOesdB1AudioFile(
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3',
    { fetchImpl: fetchMock }
  );

  assert.equal(result.status, 'ok');
  assert.deepEqual(methods, ['HEAD', 'GET']);
  assert.equal(result.httpStatus, 206);
});

test('formatMediaErrorCodeDe maps standard HTMLMediaElement error codes', () => {
  assert.equal(formatMediaErrorCodeDe(4), 'MEDIA_ERR_SRC_NOT_SUPPORTED (4)');
  assert.equal(formatMediaErrorCodeDe(2), 'MEDIA_ERR_NETWORK (2)');
});
