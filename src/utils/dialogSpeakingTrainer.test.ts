import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DIALOG_SPEAKING_LEVELS,
  DIALOG_SPEAKING_SCENARIOS,
  getDialogScenariosByLevel,
} from '../data/dialogSpeakingScenarios';
import {
  createSpeakingTimerState,
  formatSpeakingCountdown,
  getSpeakingTimerProgress,
  pauseSpeakingTimer,
  resetSpeakingTimer,
  SPEAKING_SELF_CHECK_DURATION_SEC,
  startSpeakingTimer,
  tickSpeakingTimer,
} from './dialogSpeakingTimer';

test('All four levels A1, A2, B1, B2 provide complete required scenarios in German and Arabic', () => {
  assert.deepEqual(
    DIALOG_SPEAKING_LEVELS.map((l) => l.level),
    ['A1', 'A2', 'B1', 'B2']
  );

  const a1 = getDialogScenariosByLevel('A1');
  const a2 = getDialogScenariosByLevel('A2');
  const b1 = getDialogScenariosByLevel('B1');
  const b2 = getDialogScenariosByLevel('B2');

  assert.equal(a1.length, 4, 'A1 must have 4 practical scenarios');
  assert.equal(a2.length, 3, 'A2 must have 3 practical scenarios');
  assert.equal(b1.length, 3, 'B1 must have 3 telc/Goethe scenarios');
  assert.equal(b2.length, 3, 'B2 must have 3 telc/Goethe scenarios');

  // Verify key requested topics exist
  assert.ok(a1.some((s) => s.titleDe.includes('vorstellen') && s.titleDe.includes('buchstabieren')));
  assert.ok(a1.some((s) => s.titleDe.includes('Einkaufen')));
  assert.ok(a1.some((s) => s.titleDe.includes('Weg fragen')));
  assert.ok(a1.some((s) => s.titleDe.includes('Arzttermin')));

  assert.ok(a2.some((s) => s.titleDe.includes('Familie') && s.titleDe.includes('Beruf')));
  assert.ok(a2.some((s) => s.titleDe.includes('Gemeinsam') && s.titleDe.includes('planen')));
  assert.ok(a2.some((s) => s.titleDe.includes('Wohnung') && s.titleDe.includes('Freizeit')));

  const b1b2 = [...b1, ...b2];
  assert.ok(b1b2.some((s) => s.titleDe.includes('Projekt')));
  assert.ok(b1b2.some((s) => s.titleDe.includes('Pro-Contra-Diskussion')));
  assert.ok(b1b2.some((s) => s.titleDe.includes('Vorstellungsgespräch')));
});

test('Every scenario turn has German+Arabic partner prompt, exactly 3 bilingual Redemittel, and bilingual model answer', () => {
  const seenIds = new Set<string>();
  for (const scenario of DIALOG_SPEAKING_SCENARIOS) {
    assert.ok(!seenIds.has(scenario.id), `Duplicate scenario id: ${scenario.id}`);
    seenIds.add(scenario.id);
    assert.ok(scenario.titleDe.trim().length > 0);
    assert.ok(scenario.titleAr.trim().length > 0);
    assert.ok(scenario.turns.length >= 4, `Scenario ${scenario.id} should have >= 4 turns`);

    for (const turn of scenario.turns) {
      assert.ok(turn.partnerPromptDe.trim().length > 5);
      assert.ok(turn.partnerPromptAr.trim().length > 3);
      assert.equal(
        turn.redemittel.length,
        3,
        `Turn ${turn.id} must have exactly 3 Redemittel building blocks`
      );
      for (const phrase of turn.redemittel) {
        assert.ok(phrase.de.trim().length > 3);
        assert.ok(phrase.ar.trim().length > 2);
      }
      assert.ok(turn.modelAnswerDe.trim().length > 10);
      assert.ok(turn.modelAnswerAr.trim().length > 5);
    }
  }
});

test('60-second self-check timer state machine counts down cleanly, pauses, resets, and restarts after finish', () => {
  let state = createSpeakingTimerState();
  assert.equal(state.durationSeconds, SPEAKING_SELF_CHECK_DURATION_SEC);
  assert.equal(state.remainingSeconds, 60);
  assert.equal(state.status, 'idle');
  assert.equal(formatSpeakingCountdown(state.remainingSeconds), '01:00');
  assert.equal(getSpeakingTimerProgress(state), 0);

  // Ticking while idle does nothing
  assert.equal(tickSpeakingTimer(state).remainingSeconds, 60);

  // Start and tick twice
  state = startSpeakingTimer(state);
  assert.equal(state.status, 'running');
  state = tickSpeakingTimer(state);
  state = tickSpeakingTimer(state);
  assert.equal(state.remainingSeconds, 58);
  assert.equal(formatSpeakingCountdown(state.remainingSeconds), '00:58');
  assert.ok(getSpeakingTimerProgress(state) > 0 && getSpeakingTimerProgress(state) < 0.1);

  // Pause holds remaining time
  state = pauseSpeakingTimer(state);
  assert.equal(state.status, 'paused');
  assert.equal(tickSpeakingTimer(state).remainingSeconds, 58);

  // Resume and count down to zero
  state = startSpeakingTimer(state);
  for (let i = 0; i < 65; i++) {
    state = tickSpeakingTimer(state);
  }
  assert.equal(state.remainingSeconds, 0);
  assert.equal(state.status, 'finished');
  assert.equal(formatSpeakingCountdown(state.remainingSeconds), '00:00');
  assert.equal(getSpeakingTimerProgress(state), 1);

  // Starting from finished automatically restarts a fresh 60-second run
  state = startSpeakingTimer(state);
  assert.equal(state.remainingSeconds, 60);
  assert.equal(state.status, 'running');

  // Reset restores clean idle 60-second state
  state = resetSpeakingTimer(state);
  assert.equal(state.remainingSeconds, 60);
  assert.equal(state.status, 'idle');
});
