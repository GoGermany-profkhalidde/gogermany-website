import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_EXERCISES } from '../data/exercises';
import {
  build14DayCalendar,
  buildStudentDashboardSnapshot,
  recordDashboardActivity,
  type DashboardActivityStore,
} from './studentDashboardLogic';

test('buildStudentDashboardSnapshot starts cleanly with 4 stations, 8 remaining pass-chance units, and 14 calendar days', () => {
  const today = new Date(2026, 11, 4); // 2026-12-04
  const store: DashboardActivityStore = { completedStations: {}, activeDates: [] };

  const snap = buildStudentDashboardSnapshot({
    level: 'B1',
    exercises: ALL_EXERCISES,
    progressMap: {},
    vocabMasteryCount: 0,
    store,
    today,
  });

  assert.equal(snap.stations.length, 4);
  assert.equal(snap.completedStationsCount, 0);
  assert.equal(snap.stations[0].titleDe, '10 Wörter lernen');
  assert.equal(snap.stations[0].isCurrent, true);
  assert.equal(snap.nextStation.id, 'words');

  assert.equal(snap.calendarDays.length, 14);
  assert.equal(snap.calendarDays[13].isToday, true);
  assert.equal(snap.activeDaysIn14, 0);

  assert.equal(snap.passChance.isCalculated, false);
  assert.equal(snap.passChance.remainingStations, 8);
  assert.equal(snap.skillsChecklist.length, 4);
});

test('completing roadmap stations advances active station, updates overall stats, calendar, and unlocks pass chance', () => {
  const today = new Date(2026, 11, 4);
  let store: DashboardActivityStore = { completedStations: {}, activeDates: [] };
  store = recordDashboardActivity(store, 'B2', 'words', today);
  store = recordDashboardActivity(store, 'B2', 'grammar', today);
  store = recordDashboardActivity(store, 'B2', 'reading', today);
  store = recordDashboardActivity(store, 'B2', 'listening', today);

  const snap = buildStudentDashboardSnapshot({
    level: 'B2',
    exercises: ALL_EXERCISES,
    progressMap: {},
    vocabMasteryCount: 12,
    store,
    today,
  });

  assert.equal(snap.completedStationsCount, 4);
  assert.equal(snap.activeDaysIn14, 1);
  assert.ok(snap.overall.vocabPercent > 0);
  assert.ok(snap.overall.grammarPercent > 0);
  assert.ok(snap.overall.examsPercent > 0);
  assert.equal(snap.passChance.isCalculated, true);
  assert.ok(typeof snap.passChance.percent === 'number' && snap.passChance.percent >= 45);
});

test('build14DayCalendar marks matching active dates accurately across a 14-day span', () => {
  const today = new Date(2026, 11, 4);
  const cal = build14DayCalendar(['2026-12-04', '2026-12-01'], today);
  assert.equal(cal.length, 14);
  assert.equal(cal.filter((d) => d.isActive).length, 2);
  assert.equal(cal[13].isoDate, '2026-12-04');
  assert.equal(cal[13].isActive, true);
});
