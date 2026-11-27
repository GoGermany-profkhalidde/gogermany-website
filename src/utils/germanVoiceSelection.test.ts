import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_GERMAN_SPEECH_RATE,
  formatGermanVoiceLabel,
  getSortedGermanVoices,
  pickBestGermanVoice,
  scoreGermanVoice,
  SLOW_GERMAN_SPEECH_RATE,
  SPEECH_CANCEL_DELAY_MS,
  type VoiceLike,
} from './germanVoiceSelection';

const SAMPLE_VOICES: VoiceLike[] = [
  { name: 'English US', lang: 'en-US', voiceURI: 'en-us-1', default: true },
  { name: 'eSpeak German', lang: 'de-DE', voiceURI: 'espeak-de' },
  { name: 'Standard Deutsch', lang: 'de-DE', voiceURI: 'std-de' },
  { name: 'Austrian German', lang: 'de-AT', voiceURI: 'de-at' },
  { name: 'Anna', lang: 'de-DE', voiceURI: 'apple-anna' },
  { name: 'Google Deutsch', lang: 'de-DE', voiceURI: 'google-de' },
  { name: 'Microsoft Conrad - German (Germany)', lang: 'de-DE', voiceURI: 'ms-conrad' },
  { name: 'Microsoft Katja Online (Natural) - German (Germany)', lang: 'de-DE', voiceURI: 'ms-katja-natural' },
];

test('pickBestGermanVoice prefers Natural/Online/Neural/Google/Katja/Conrad/Anna voices over generic or robotic German voices', () => {
  const best = pickBestGermanVoice(SAMPLE_VOICES);
  assert.equal(best?.voiceURI, 'ms-katja-natural');

  const withoutNatural = SAMPLE_VOICES.filter((v) => v.voiceURI !== 'ms-katja-natural');
  assert.equal(pickBestGermanVoice(withoutNatural)?.voiceURI, 'google-de');

  const onlyAnnaAndGeneric = SAMPLE_VOICES.filter((v) =>
    ['espeak-de', 'std-de', 'apple-anna', 'en-us-1'].includes(v.voiceURI)
  );
  assert.equal(pickBestGermanVoice(onlyAnnaAndGeneric)?.voiceURI, 'apple-anna');

  const onlyGenericAndRobotic = SAMPLE_VOICES.filter((v) =>
    ['espeak-de', 'std-de', 'de-at', 'en-us-1'].includes(v.voiceURI)
  );
  assert.equal(pickBestGermanVoice(onlyGenericAndRobotic)?.voiceURI, 'std-de');
});

test('pickBestGermanVoice honors explicit user voiceURI preference and falls back to default voice when no German voices exist', () => {
  const chosen = pickBestGermanVoice(SAMPLE_VOICES, 'apple-anna');
  assert.equal(chosen?.voiceURI, 'apple-anna');

  const noGerman: VoiceLike[] = [
    { name: 'French', lang: 'fr-FR', voiceURI: 'fr-1' },
    { name: 'English Default', lang: 'en-US', voiceURI: 'en-def', default: true },
  ];
  assert.equal(pickBestGermanVoice(noGerman)?.voiceURI, 'en-def');
  assert.equal(pickBestGermanVoice([]), null);
});

test('getSortedGermanVoices filters out non-German voices, deduplicates, and ranks natural voices first', () => {
  const sorted = getSortedGermanVoices([...SAMPLE_VOICES, SAMPLE_VOICES[5]]);
  assert.equal(sorted.length, 7);
  assert.equal(sorted[0].voiceURI, 'ms-katja-natural');
  assert.equal(sorted[sorted.length - 1].voiceURI, 'espeak-de');
  assert.ok(scoreGermanVoice(sorted[0]) > scoreGermanVoice(sorted[1]));
  assert.ok(formatGermanVoiceLabel(sorted[0]).includes('★'));
});

test('speech constants enforce 0.95x default, 0.8x slow, and 80ms cancel delay', () => {
  assert.equal(DEFAULT_GERMAN_SPEECH_RATE, 0.95);
  assert.equal(SLOW_GERMAN_SPEECH_RATE, 0.8);
  assert.equal(SPEECH_CANCEL_DELAY_MS, 80);
});
