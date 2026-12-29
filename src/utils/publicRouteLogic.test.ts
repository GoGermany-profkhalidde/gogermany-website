import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildPublicDirectUrl,
  isNonHomePublicDeepLink,
  parsePublicRouteFromLocation,
  PUBLIC_ROUTE_PATHS,
  serializePublicRoutePath,
  type PublicRouteTarget,
} from './publicRouteLogic';
import { isDirectUrlAllowedForUser } from './freemiumAccessLogic';

test('parsePublicRouteFromLocation resolves all primary public routes and aliases', () => {
  assert.deepEqual(parsePublicRouteFromLocation('/', '', ''), { kind: 'home' });
  assert.deepEqual(parsePublicRouteFromLocation('/online-lernen', '', ''), {
    kind: 'online-courses',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/online-kurse/', '', ''), {
    kind: 'online-courses',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/einstufungstest', '', ''), {
    kind: 'placement-test',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/selber-lernen', '', ''), {
    kind: 'self-study',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/deutsch-lernen', '', ''), {
    kind: 'learn-level',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/deutsch-lernen/b1', '', ''), {
    kind: 'learn-workspace',
    level: 'B1',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/deutsch-lernen/C2/', '', ''), {
    kind: 'learn-workspace',
    level: 'C2',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/pruefungen', '', ''), {
    kind: 'exam-level',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/pruefungen/b2', '', ''), {
    kind: 'exam-provider',
    level: 'B2',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/pruefungen/telc/b2', '', ''), {
    kind: 'exam-workspace',
    provider: 'telc',
    level: 'B2',
    skill: null,
  });
  assert.deepEqual(parsePublicRouteFromLocation('/pruefungen/goethe/b1/lesen', '', ''), {
    kind: 'exam-workspace',
    provider: 'goethe',
    level: 'B1',
    skill: 'lesen',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/pruefungen/oesd/a2/hoeren', '', ''), {
    kind: 'exam-workspace',
    provider: 'oesd',
    level: 'A2',
    skill: 'hoeren',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/telc-b2', '', ''), {
    kind: 'exam-workspace',
    provider: 'telc',
    level: 'B2',
    skill: null,
  });
  assert.deepEqual(parsePublicRouteFromLocation('/goethe-b1', '', ''), {
    kind: 'exam-workspace',
    provider: 'goethe',
    level: 'B1',
    skill: null,
  });
  assert.deepEqual(parsePublicRouteFromLocation('/oesd-b1', '', ''), {
    kind: 'exam-workspace',
    provider: 'oesd',
    level: 'B1',
    skill: null,
  });
  assert.deepEqual(parsePublicRouteFromLocation('/pruefungen/telc-b1-spezial', '', ''), {
    kind: 'telc-b1-spezial',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/pruefungen/telc-b2-spezial', '', ''), {
    kind: 'telc-b2-spezial',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/pruefungen/telc-b2-schreiben', '', ''), {
    kind: 'telc-b2-schreiben',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/pruefungen/telc-b2-spezial-2', '', ''), {
    kind: 'telc-b2-spezial-2',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/telc-b2-masterclass', '', ''), {
    kind: 'telc-b2-spezial-2',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/lehrbuch', '', ''), {
    kind: 'lehrbuch',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/lehrbuch-a1-c2', '', ''), {
    kind: 'lehrbuch',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/leseprobe', '', ''), {
    kind: 'leseprobe',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/leseprobe-a1', '', ''), {
    kind: 'leseprobe-a1',
  });
});

test('parsePublicRouteFromLocation supports query params and hash routes', () => {
  assert.deepEqual(parsePublicRouteFromLocation('/', '?view=online-lernen', ''), {
    kind: 'online-courses',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/', '?view=einstufungstest', ''), {
    kind: 'placement-test',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/', '?view=selber-lernen', ''), {
    kind: 'self-study',
  });
  assert.deepEqual(
    parsePublicRouteFromLocation('/', '?view=deutsch-lernen&level=a2', ''),
    { kind: 'learn-workspace', level: 'A2' }
  );
  assert.deepEqual(
    parsePublicRouteFromLocation('/', '?view=pruefungen&provider=telc&level=b2&skill=lesen', ''),
    { kind: 'exam-workspace', provider: 'telc', level: 'B2', skill: 'lesen' }
  );
  assert.deepEqual(parsePublicRouteFromLocation('/', '', '#/online-lernen'), {
    kind: 'online-courses',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/', '', '#/pruefungen/goethe/b2'), {
    kind: 'exam-workspace',
    provider: 'goethe',
    level: 'B2',
    skill: null,
  });
  assert.deepEqual(parsePublicRouteFromLocation('/', '?view=lehrbuch', ''), {
    kind: 'lehrbuch',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/', '', '#/lehrbuch'), {
    kind: 'lehrbuch',
  });
  assert.deepEqual(parsePublicRouteFromLocation('/', '', '#/?view=selber-lernen'), {
    kind: 'self-study',
  });
});

test('serializePublicRoutePath round-trips every public target cleanly', () => {
  const targets: PublicRouteTarget[] = [
    { kind: 'home' },
    { kind: 'online-courses' },
    { kind: 'placement-test' },
    { kind: 'self-study' },
    { kind: 'learn-level' },
    { kind: 'learn-workspace', level: 'A1' },
    { kind: 'learn-workspace', level: 'C1' },
    { kind: 'exam-level' },
    { kind: 'exam-provider', level: 'B2' },
    { kind: 'exam-workspace', provider: 'telc', level: 'B1', skill: null },
    { kind: 'exam-workspace', provider: 'goethe', level: 'B2', skill: 'schreiben' },
    { kind: 'exam-workspace', provider: 'oesd', level: 'C1', skill: 'sprechen' },
    { kind: 'telc-b1-spezial' },
    { kind: 'telc-b2-spezial' },
    { kind: 'telc-b2-schreiben' },
    { kind: 'telc-b2-spezial-2' },
    { kind: 'lehrbuch' },
    { kind: 'leseprobe' },
    { kind: 'leseprobe-a1' },
  ];

  for (const target of targets) {
    const serialized = serializePublicRoutePath(target);
    const reparsed = parsePublicRouteFromLocation(serialized, '', '');
    assert.deepEqual(reparsed, target, `Round-trip failed for ${serialized}`);
  }
});

test('protected admin / studio routes are NEVER matched as public deep links', () => {
  assert.equal(parsePublicRouteFromLocation('/admin', '', ''), null);
  assert.equal(parsePublicRouteFromLocation('/dozenten-studio', '', ''), null);
  assert.equal(parsePublicRouteFromLocation('/', '?view=admin', ''), null);
  assert.equal(parsePublicRouteFromLocation('/', '?view=dozenten-studio', ''), null);
  assert.equal(parsePublicRouteFromLocation('/', '?view=career-studio', ''), null);
  assert.equal(parsePublicRouteFromLocation('/', '?dozentenStudio=1', ''), null);
  assert.equal(parsePublicRouteFromLocation('/', '', '#/?view=admin'), null);
  assert.equal(isNonHomePublicDeepLink('/admin', '', ''), false);
  assert.equal(isNonHomePublicDeepLink('/', '?view=dozenten-studio', ''), false);
  assert.equal(isNonHomePublicDeepLink('/', '', ''), false);
  assert.equal(isNonHomePublicDeepLink('/online-lernen', '', ''), true);
  assert.equal(isNonHomePublicDeepLink('/pruefungen/telc/b2', '', ''), true);

  // Guest URL guard must still block protected views and allow public views
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('view=dozenten-studio'), null).allowed,
    false
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('view=admin'), null).allowed,
    false
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('view=career-studio'), null).allowed,
    false
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('view=online-lernen'), null).allowed,
    true
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('view=selber-lernen'), null).allowed,
    true
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('view=pruefungen'), null).allowed,
    true
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('view=lehrbuch'), null).allowed,
    true
  );
});

test('buildPublicDirectUrl builds canonical URLs with custom or default GoGermany origin', () => {
  assert.equal(
    buildPublicDirectUrl(PUBLIC_ROUTE_PATHS.onlineCourses, 'https://gogermany.club/'),
    'https://gogermany.club/online-lernen'
  );
  assert.equal(
    buildPublicDirectUrl('/pruefungen/telc/b2', 'http://localhost:3000'),
    'http://localhost:3000/pruefungen/telc/b2'
  );
  assert.equal(
    buildPublicDirectUrl('/', null),
    'https://www.gogermany.club/'
  );
});
