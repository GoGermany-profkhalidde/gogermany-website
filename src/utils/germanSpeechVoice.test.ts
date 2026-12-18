import assert from 'node:assert/strict';
import test from 'node:test';
import { getScenariosForLevelAndPart } from '../data/oralExaminerScenarios.ts';
import {
  DEFAULT_ORAL_SPEECH_RATE,
  formatRecordingDuration,
  ORAL_SPEECH_RATE_PRESETS,
  pickBestGermanSpeechVoice,
  scoreGermanSpeechVoice,
  type SpeechVoiceLike,
} from './germanSpeechVoice.ts';

test('speech rate presets expose Langsam (0,8×), Deutlich (0,9×) default, and Normal (1,0×)', () => {
  assert.equal(DEFAULT_ORAL_SPEECH_RATE, 0.9);
  assert.deepEqual(
    ORAL_SPEECH_RATE_PRESETS.map((p) => p.value),
    [0.8, 0.9, 1.0]
  );
  assert.equal(ORAL_SPEECH_RATE_PRESETS[0].labelDe, 'Langsam (0,8×)');
  assert.equal(ORAL_SPEECH_RATE_PRESETS[1].labelDe, 'Deutlich (0,9×)');
  assert.equal(ORAL_SPEECH_RATE_PRESETS[2].labelDe, 'Normal (1,0×)');
});

test('pickBestGermanSpeechVoice selects Google Deutsch, Microsoft Katja/Conrad, or Anna over distorted/non-German voices', () => {
  const poolWithGoogle: SpeechVoiceLike[] = [
    { name: 'Google US English', lang: 'en-US' },
    { name: 'eSpeak German', lang: 'de-DE' },
    { name: 'Anna (Compact)', lang: 'de-DE' },
    { name: 'Google Deutsch', lang: 'de-DE' },
    { name: 'Microsoft Stefan', lang: 'de-DE' },
  ];
  assert.equal(pickBestGermanSpeechVoice(poolWithGoogle)?.name, 'Google Deutsch');

  const poolWithMicrosoftNatural: SpeechVoiceLike[] = [
    { name: 'eSpeak German', lang: 'de-DE' },
    { name: 'Microsoft Katja Online (Natural) - German (Germany)', lang: 'de-DE' },
    { name: 'Anna', lang: 'de-DE' },
  ];
  assert.equal(
    pickBestGermanSpeechVoice(poolWithMicrosoftNatural)?.name,
    'Microsoft Katja Online (Natural) - German (Germany)'
  );

  const poolWithMicrosoftConrad: SpeechVoiceLike[] = [
    { name: 'Microsoft Conrad', lang: 'de-DE' },
    { name: 'Anna', lang: 'de-DE' },
    { name: 'Albert', lang: 'de-DE' },
  ];
  assert.equal(pickBestGermanSpeechVoice(poolWithMicrosoftConrad)?.name, 'Microsoft Conrad');

  const poolWithAppleAnna: SpeechVoiceLike[] = [
    { name: 'Whisper', lang: 'de-DE' },
    { name: 'Anna (Enhanced)', lang: 'de-DE' },
    { name: 'Martin', lang: 'de-CH' },
  ];
  assert.equal(pickBestGermanSpeechVoice(poolWithAppleAnna)?.name, 'Anna (Enhanced)');

  // Never picks English or non-German voices
  const nonGermanOnly: SpeechVoiceLike[] = [
    { name: 'Google US English', lang: 'en-US' },
    { name: 'Samantha', lang: 'en-US' },
  ];
  assert.equal(pickBestGermanSpeechVoice(nonGermanOnly), null);
  assert.ok(
    scoreGermanSpeechVoice({ name: 'Google Deutsch', lang: 'de-DE' }) >
      scoreGermanSpeechVoice({ name: 'eSpeak German', lang: 'de-DE' })
  );
});

test('formatRecordingDuration formats seconds cleanly as mm:ss', () => {
  assert.equal(formatRecordingDuration(0), '00:00');
  assert.equal(formatRecordingDuration(7), '00:07');
  assert.equal(formatRecordingDuration(65), '01:05');
  assert.equal(formatRecordingDuration(-4), '00:00');
});

test('all telc B1 and B2 Teil 1 scenarios provide bilingual Musterlösung & Redemittel (DE / AR)', () => {
  for (const level of ['B1', 'B2'] as const) {
    const t1Scenarios = getScenariosForLevelAndPart(level, 1);
    assert.ok(t1Scenarios.length >= 2);
    for (const sc of t1Scenarios) {
      assert.ok(
        Array.isArray(sc.redemittelGroups) && sc.redemittelGroups.length >= 1,
        `Missing redemittelGroups for ${sc.id}`
      );
      const totalItems = sc.redemittelGroups!.reduce((sum, g) => sum + g.items.length, 0);
      assert.ok(totalItems >= 3, `Expected at least 3 DE/AR items for ${sc.id}`);
      for (const grp of sc.redemittelGroups!) {
        assert.ok(grp.items.length >= 2);
        for (const item of grp.items) {
          assert.ok(item.de.trim().length > 5);
          assert.ok(item.ar.trim().length > 5);
        }
      }
    }
  }
});
