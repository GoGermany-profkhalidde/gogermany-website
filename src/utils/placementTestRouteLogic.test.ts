import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPlacementTestDirectUrl,
  isPlacementTestRouteTarget,
  PLACEMENT_TEST_DEFAULT_ORIGIN,
  PLACEMENT_TEST_ROUTE_PATH,
} from './placementTestRouteLogic';
import { isDirectUrlAllowedForUser } from './freemiumAccessLogic';

test('recognizes /einstufungstest path route (with or without trailing slash and case)', () => {
  assert.equal(isPlacementTestRouteTarget('/einstufungstest', '', ''), true);
  assert.equal(isPlacementTestRouteTarget('/einstufungstest/', '', ''), true);
  assert.equal(isPlacementTestRouteTarget('/Einstufungstest', '', ''), true);
  assert.equal(isPlacementTestRouteTarget('/placement-test', '', ''), true);
  assert.equal(isPlacementTestRouteTarget('/', '', ''), false);
  assert.equal(isPlacementTestRouteTarget('/leseprobe-a1', '', ''), false);
});

test('recognizes ?view=einstufungstest and query variants', () => {
  assert.equal(isPlacementTestRouteTarget('/', '?view=einstufungstest', ''), true);
  assert.equal(isPlacementTestRouteTarget('/', '?view=EINSTUFUNGSTEST', ''), true);
  assert.equal(isPlacementTestRouteTarget('/', '?view=placement-test', ''), true);
  assert.equal(isPlacementTestRouteTarget('/', '?einstufungstest=1', ''), true);
  assert.equal(isPlacementTestRouteTarget('/', '?view=exam-center', ''), false);
});

test('recognizes #/einstufungstest hash route variants', () => {
  assert.equal(isPlacementTestRouteTarget('/', '', '#/einstufungstest'), true);
  assert.equal(isPlacementTestRouteTarget('/', '', '#/einstufungstest/'), true);
  assert.equal(isPlacementTestRouteTarget('/', '', '#einstufungstest'), true);
  assert.equal(isPlacementTestRouteTarget('/', '', '#/placement-test'), true);
  assert.equal(isPlacementTestRouteTarget('/', '', '#/?view=einstufungstest'), true);
  assert.equal(isPlacementTestRouteTarget('/', '', '#/other'), false);
});

test('builds canonical direct shareable URL from origin or default domain', () => {
  assert.equal(
    buildPlacementTestDirectUrl('https://gogermany.club'),
    `https://gogermany.club${PLACEMENT_TEST_ROUTE_PATH}`
  );
  assert.equal(
    buildPlacementTestDirectUrl('https://www.gogermany.club/'),
    'https://www.gogermany.club/einstufungstest'
  );
  assert.equal(
    buildPlacementTestDirectUrl('http://localhost:3000'),
    'http://localhost:3000/einstufungstest'
  );
  assert.equal(
    buildPlacementTestDirectUrl(null),
    `${PLACEMENT_TEST_DEFAULT_ORIGIN}${PLACEMENT_TEST_ROUTE_PATH}`
  );
  assert.equal(
    buildPlacementTestDirectUrl('invalid-origin'),
    `${PLACEMENT_TEST_DEFAULT_ORIGIN}${PLACEMENT_TEST_ROUTE_PATH}`
  );
});

test('freemium direct URL guard allows unauthenticated visitors on ?view=einstufungstest', () => {
  const res = isDirectUrlAllowedForUser(
    new URLSearchParams('view=einstufungstest'),
    null
  );
  assert.equal(res.allowed, true);
  assert.equal(res.blockedAreaLabel, null);

  const resAlias = isDirectUrlAllowedForUser(
    new URLSearchParams('view=placement-test'),
    null
  );
  assert.equal(resAlias.allowed, true);
});
