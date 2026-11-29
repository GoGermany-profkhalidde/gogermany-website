import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { GRAMMAR_WORKSHEET_TOPICS } from '../data/grammarWorksheets/grammarTopicsData';
import { THEMATIC_VOCAB_LISTS } from '../data/grammarWorksheets/thematicVocabData';
import {
  buildBlankWorksheetSentence,
  buildSolvedSentence,
  evaluateGrammarWorksheet,
} from './grammarWorksheetEngine';

describe('grammarWorksheetEngine – All 5 Built-In A1–B2 Topics & Exact Solutions', () => {
  it('ships all 5 grammar topics (A1, A2, B1, B2 Thema 4 & 5) with 10 exercises each (50 total)', () => {
    assert.equal(GRAMMAR_WORKSHEET_TOPICS.length, 5);
    assert.deepEqual(
      GRAMMAR_WORKSHEET_TOPICS.map((t) => t.level),
      ['A1', 'A2', 'B1', 'B2', 'B2']
    );
    for (const topic of GRAMMAR_WORKSHEET_TOPICS) {
      assert.equal(topic.items.length, 10, `Topic ${topic.id} must have 10 items`);
      assert.ok(topic.tables.length >= 1);
    }
  });

  it('grades A1 Thema 1 (Artikel, Nominativ & Akkusativ) 10/10 with exact user keys', () => {
    const topic = GRAMMAR_WORKSHEET_TOPICS[0];
    const result = evaluateGrammarWorksheet(topic, {
      'a1-1': 'einen',
      'a1-2': 'Der',
      'a1-3': 'den',
      'a1-4': 'eine',
      'a1-5': 'Das',
      'a1-6a': 'ein',
      'a1-6b': 'eine',
      'a1-7': 'einen',
      'a1-8': 'Die',
      'a1-9': 'einen',
      'a1-10': 'eine',
    });
    assert.equal(result.correctItems, 10);
    assert.equal(result.totalItems, 10);
    assert.equal(result.percentage, 100);
    assert.equal(result.passed, true);
  });

  it('grades A2 Thema 2 (Perfekt haben/sein) 10/10 with exact 2-gap keys', () => {
    const topic = GRAMMAR_WORKSHEET_TOPICS[1];
    const result = evaluateGrammarWorksheet(topic, {
      'a2-1a': 'bin',
      'a2-1b': 'gefahren',
      'a2-2a': 'haben',
      'a2-2b': 'gelernt',
      'a2-3a': 'hat',
      'a2-3b': 'begonnen',
      'a2-4a': 'sind',
      'a2-4b': 'geflogen',
      'a2-5a': 'ist',
      'a2-5b': 'eingeschlafen',
      'a2-6a': 'seid',
      'a2-6b': 'geblieben',
      'a2-7a': 'habe',
      'a2-7b': 'geschrieben',
      'a2-8a': 'ist',
      'a2-8b': 'passiert',
      'a2-9a': 'hat',
      'a2-9b': 'eingekauft',
      'a2-10a': 'sind',
      'a2-10b': 'spazieren gegangen',
    });
    assert.equal(result.correctItems, 10);
    assert.equal(result.percentage, 100);
  });

  it('grades B1 Thema 3 (Nebensätze & Passiv) 10/10 with exact MC keys', () => {
    const topic = GRAMMAR_WORKSHEET_TOPICS[2];
    const keys = ['b', 'c', 'a', 'b', 'c', 'a', 'a', 'a', 'b', 'b'];
    const answers = Object.fromEntries(keys.map((k, idx) => [`mc-${idx + 1}`, k]));
    const result = evaluateGrammarWorksheet(topic, answers);
    assert.equal(result.correctItems, 10);
    assert.equal(result.percentage, 100);
  });

  it('grades B2 Thema 4 (Nomen-Verb-Verbindungen) 10/10 and accepts alternative verbs erteilen/geben & erzielen/machen', () => {
    const topic = GRAMMAR_WORKSHEET_TOPICS[3];
    const base = {
      'b2-4-1': 'steht',
      'b2-4-2': 'getroffen',
      'b2-4-3': 'nehmen',
      'b2-4-4': 'kommen',
      'b2-4-5': 'spielt',
      'b2-4-6': 'ergreifen',
      'b2-4-7': 'üben',
      'b2-4-8': 'Laufenden',
      'b2-4-9': 'erteilen',
      'b2-4-10': 'erzielen',
    };
    assert.equal(evaluateGrammarWorksheet(topic, base).correctItems, 10);

    const alt = { ...base, 'b2-4-9': 'geben', 'b2-4-10': 'machen' };
    assert.equal(evaluateGrammarWorksheet(topic, alt).correctItems, 10);
  });

  it('grades B2 Thema 5 (Präpositionen & Pronominaladverbien) 10/10 and accepts both von and vom', () => {
    const topic = GRAMMAR_WORKSHEET_TOPICS[4];
    const base = {
      'b2-5-1': 'um',
      'b2-5-2': 'auf',
      'b2-5-3': 'von',
      'b2-5-4': 'an',
      'b2-5-5': 'darüber',
      'b2-5-6': 'zur',
      'b2-5-7': 'über',
      'b2-5-8': 'für',
      'b2-5-9': 'auf',
      'b2-5-10': 'davon',
    };
    assert.equal(evaluateGrammarWorksheet(topic, base).correctItems, 10);
    assert.equal(evaluateGrammarWorksheet(topic, { ...base, 'b2-5-3': 'vom' }).correctItems, 10);
  });
});

describe('grammarWorksheetEngine – Print Formatting & Thematic Vocab Lists', () => {
  it('builds blank A4 lines without leaking solutions and solved lines with answers', () => {
    const topicB2 = GRAMMAR_WORKSHEET_TOPICS[3];
    const item2 = topicB2.items[1]; // Entscheidung getroffen
    const blank = buildBlankWorksheetSentence(item2);
    const solved = buildSolvedSentence(item2);

    assert.ok(blank.includes('________________'));
    assert.equal(blank.includes('getroffen'), false);
    assert.ok(solved.includes('[getroffen]'));
  });

  it('ships all 4 printable thematic vocabulary lists with articles, plurals, and example sentences', () => {
    assert.equal(THEMATIC_VOCAB_LISTS.length, 4);
    for (const list of THEMATIC_VOCAB_LISTS) {
      assert.ok(list.entries.length >= 12);
      for (const entry of list.entries) {
        assert.ok(entry.word.trim().length > 2);
        assert.ok(entry.articleAndPlural.trim().length > 3);
        assert.ok(entry.exampleSentence.trim().length > 12);
      }
    }
  });
});
