import assert from 'node:assert/strict';
import test from 'node:test';
import {
  canOpenStudyPlanDay,
  computeStudyPlanProgress,
  getStudyPlanForLevel,
  getStudyPlanStorageKey,
  HANGMAN_VOCAB_BY_LEVEL,
  isStudyPlanDayFreeForGuest,
  LEVEL_STUDY_PLANS,
  markStudyPlanDayCompleted,
  STUDY_PLAN_BADGE_META,
  toggleStudyPlanDay,
} from './studyPlanData';

test('study plans define exact day counts (A1/A2 = 30 days, B1/B2 = 15 days) with bilingual copy', () => {
  assert.equal(getStudyPlanForLevel('A1').totalDays, 30);
  assert.equal(getStudyPlanForLevel('A2').totalDays, 30);
  assert.equal(getStudyPlanForLevel('B1').totalDays, 15);
  assert.equal(getStudyPlanForLevel('B2').totalDays, 15);

  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    const plan = LEVEL_STUDY_PLANS[level];
    assert.equal(plan.days.length, plan.totalDays);
    assert.ok(plan.bannerTitleDe.length > 10);
    assert.ok(plan.bannerTitleAr.length > 10);
    assert.ok(HANGMAN_VOCAB_BY_LEVEL[level].length >= 6);

    plan.days.forEach((day, idx) => {
      assert.equal(day.dayNumber, idx + 1);
      assert.ok(day.titleDe.trim().length > 3);
      assert.ok(day.titleArDarija.trim().length > 3);
      assert.ok(day.descDe.trim().length > 10);
      assert.ok(day.descArDarija.trim().length > 10);
      assert.ok(STUDY_PLAN_BADGE_META[day.badge], `Unknown badge ${day.badge}`);
    });
  }
});

test('B2 15-day telc sprint matches exact requested milestones from Day 1 to Day 15', () => {
  const b2 = getStudyPlanForLevel('B2');
  assert.equal(b2.days[0].badge, 'start');
  assert.match(b2.days[0].titleDe, /Überblick telc B2/);
  assert.equal(b2.days[1].badge, 'schreiben');
  assert.match(b2.days[1].titleDe, /Bitte um Information/);
  assert.equal(b2.days[6].badge, 'modelltest');
  assert.match(b2.days[6].titleDe, /Modelltest 1/);
  assert.equal(b2.days[7].badge, 'review');
  assert.equal(b2.days[7].target.kind, 'hangman');
  assert.equal(b2.days[13].badge, 'modelltest');
  assert.match(b2.days[13].titleDe, /Modelltest 2/);
  assert.equal(b2.days[14].badge, 'ready');
});

test('guest access rule: Day 1 and Day 2 are free for guests, Day 3+ requires GoGermany unlock', () => {
  assert.equal(isStudyPlanDayFreeForGuest(1), true);
  assert.equal(isStudyPlanDayFreeForGuest(2), true);
  assert.equal(isStudyPlanDayFreeForGuest(3), false);
  assert.equal(isStudyPlanDayFreeForGuest(15), false);

  // Guest user
  assert.equal(canOpenStudyPlanDay(1, false, false), true);
  assert.equal(canOpenStudyPlanDay(2, false, false), true);
  assert.equal(canOpenStudyPlanDay(3, false, false), false);

  // Authenticated but locked level
  assert.equal(canOpenStudyPlanDay(1, true, false), true);
  assert.equal(canOpenStudyPlanDay(2, true, false), true);
  assert.equal(canOpenStudyPlanDay(3, true, false), false);

  // Authenticated with unlocked level
  assert.equal(canOpenStudyPlanDay(3, true, true), true);
  assert.equal(canOpenStudyPlanDay(15, true, true), true);
});

test('progress helpers compute completion percentage, next day, toggle, and storage key safely', () => {
  let map = {};
  assert.equal(computeStudyPlanProgress('B2', map).completedCount, 0);
  assert.equal(computeStudyPlanProgress('B2', map).nextDayNumber, 1);

  map = markStudyPlanDayCompleted(map, 'B2', 1);
  map = markStudyPlanDayCompleted(map, 'B2', 1); // idempotent
  map = markStudyPlanDayCompleted(map, 'B2', 2);

  const summary = computeStudyPlanProgress('B2', map);
  assert.equal(summary.completedCount, 2);
  assert.equal(summary.totalDays, 15);
  assert.equal(summary.percent, 13);
  assert.equal(summary.nextDayNumber, 3);
  assert.equal(summary.completedSet.has(2), true);

  map = toggleStudyPlanDay(map, 'B2', 2);
  assert.equal(computeStudyPlanProgress('B2', map).completedCount, 1);
  assert.equal(computeStudyPlanProgress('B2', map).nextDayNumber, 2);

  assert.equal(getStudyPlanStorageKey(null), 'gogermany-study-plan-v1:guest');
  assert.equal(getStudyPlanStorageKey('uid-123'), 'gogermany-study-plan-v1:uid-123');
});
