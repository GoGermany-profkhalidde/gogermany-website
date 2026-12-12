import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  B2_SCHREIBEN_HAUPTTHEMEN_COUNT,
  B2_SCHREIBEN_TOPICS,
  B2_SCHREIBEN_TOTAL,
  B2_SCHREIBEN_ZUSATZTHEMEN_COUNT,
} from '../data/b2SchreibenCatalog.ts';
import { TELC_PRINT_EXAM_CATALOG } from '../data/telcExamPrintCatalog.ts';
import {
  B2_SCHREIBEN_SATZBAUSTEINE,
  countGermanWords,
  filterB2SchreibenTopics,
  formatCountdownMmSs,
  formatModelLetterBodyText,
  formatModelLetterFullText,
  GERMAN_UMLAUT_KEYS,
  getWordCountStatus,
  insertTextAtCursor,
  isB2SchreibenTopicUnlocked,
  pickRandomB2SchreibenTopic,
} from './b2SchreibenLogic.ts';
import { buildTelcExamPrintDocument } from './telcExamPrintLogic.ts';

describe('B2 Schreiben (63 Beschwerdethemen) Catalog Integrity', () => {
  it('contains all 63 topics (32 Hauptthemen + 31 Zusatzthemen) in exact PDF order', () => {
    assert.equal(B2_SCHREIBEN_TOTAL, 63);
    assert.equal(B2_SCHREIBEN_HAUPTTHEMEN_COUNT, 32);
    assert.equal(B2_SCHREIBEN_ZUSATZTHEMEN_COUNT, 31);

    const ids = new Set<string>();
    B2_SCHREIBEN_TOPICS.forEach((topic, idx) => {
      const expectedNum = idx + 1;
      assert.equal(topic.topicNumber, expectedNum);
      assert.equal(topic.pdfPage, 7 + idx * 2);
      assert.equal(topic.id, `b2-sch-${String(expectedNum).padStart(2, '0')}`);
      assert.equal(topic.group, expectedNum <= 32 ? 'hauptthemen' : 'zusatzthemen');
      assert.equal(topic.isFreeForGuests, expectedNum === 1);
      assert.ok(!ids.has(topic.id), `Duplicate ID ${topic.id}`);
      ids.add(topic.id);
    });

    assert.equal(B2_SCHREIBEN_TOPICS[0].title, 'Abenteuer „TIKKI TAKKA“');
    assert.equal(B2_SCHREIBEN_TOPICS[4].title, 'Premium-Fotobuch24');
    assert.equal(B2_SCHREIBEN_TOPICS[31].title, 'Securvia Reisegepäckversicherung');
    assert.equal(B2_SCHREIBEN_TOPICS[32].title, 'Wohnungsbesichtigung in Offenbach');
    assert.equal(B2_SCHREIBEN_TOPICS[62].title, 'Freizeitpark Märchenland');
  });

  it('has complete bilingual content, verbatim PDF guide points, and 150–180 word B2 model letters', () => {
    for (const topic of B2_SCHREIBEN_TOPICS) {
      assert.ok(topic.offerTitle.length > 3, `Missing offerTitle on #${topic.topicNumber}`);
      assert.ok(topic.offerLinesDe.length >= 1, `Missing offerLinesDe on #${topic.topicNumber}`);
      assert.ok(topic.situationPromptDe.length > 20, `Missing situationPromptDe on #${topic.topicNumber}`);
      assert.ok(topic.situationAr.length > 15, `Missing situationAr on #${topic.topicNumber}`);
      assert.ok(topic.aufgabeAr.length > 15, `Missing aufgabeAr on #${topic.topicNumber}`);
      assert.ok(topic.tippAr.length > 10, `Missing tippAr on #${topic.topicNumber}`);
      assert.ok(topic.satzbausteinDe.length > 10, `Missing satzbausteinDe on #${topic.topicNumber}`);
      assert.ok(
        topic.guidePoints.length >= 3 && topic.guidePoints.length <= 4,
        `Unexpected guide point count on #${topic.topicNumber}`
      );
      for (const gp of topic.guidePoints) {
        assert.ok(gp.textDe.length > 5);
        assert.ok(gp.textAr.length > 5);
        assert.ok(gp.sampleIdeaDe.length > 10);
      }

      const bodyWords = countGermanWords(formatModelLetterBodyText(topic));
      assert.ok(
        bodyWords >= 150 && bodyWords <= 180,
        `Topic #${topic.topicNumber} (${topic.title}) model letter body has ${bodyWords} words (expected 150–180)`
      );
      const fullLetter = formatModelLetterFullText(topic);
      assert.ok(fullLetter.includes('Betreff:'));
      assert.ok(fullLetter.includes('Sehr geehrte Damen und Herren,'));
      assert.ok(fullLetter.includes('Mit freundlichen Grüßen'));
    }

    // Topic 05 uses the PDF Page 6 verbatim Fotobuch Musterbrief
    assert.equal(B2_SCHREIBEN_TOPICS[4].modelLetter.signature, 'Samira Amrani');
    assert.ok(
      formatModelLetterFullText(B2_SCHREIBEN_TOPICS[4]).includes('Beschwerde über mein Fotobuch')
    );
  });

  it('includes all 14 PDF Schreibwerkstatt Satzbausteine and all 7 German Umlaut keys', () => {
    assert.equal(B2_SCHREIBEN_SATZBAUSTEINE.length, 14);
    assert.deepEqual([...GERMAN_UMLAUT_KEYS], ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü']);
  });
});

describe('B2 Schreiben Pure Workbench Helpers', () => {
  it('counts German words accurately and computes 150–180 status', () => {
    assert.equal(countGermanWords(''), 0);
    assert.equal(countGermanWords('   \n  '), 0);
    assert.equal(countGermanWords('Sehr geehrte Damen und Herren, ich beschwere mich.'), 8);
    assert.equal(getWordCountStatus(0), 'empty');
    assert.equal(getWordCountStatus(149), 'too-short');
    assert.equal(getWordCountStatus(150), 'optimal');
    assert.equal(getWordCountStatus(180), 'optimal');
    assert.equal(getWordCountStatus(181), 'over-limit');
  });

  it('inserts German Umlauts at exact cursor/selection position', () => {
    const r1 = insertTextAtCursor('Grun', 'ü', 2, 3);
    assert.equal(r1.nextValue, 'Grün');
    assert.equal(r1.nextCaret, 3);

    const r2 = insertTextAtCursor('Strase', 'ß', 4, 5);
    assert.equal(r2.nextValue, 'Straße');
    assert.equal(r2.nextCaret, 5);
  });

  it('formats 30-minute countdown timer cleanly', () => {
    assert.equal(formatCountdownMmSs(1800), '30:00');
    assert.equal(formatCountdownMmSs(1766), '29:26');
    assert.equal(formatCountdownMmSs(5), '00:05');
    assert.equal(formatCountdownMmSs(-10), '00:00');
  });

  it('enforces guest gate on Topic 01 free vs Topic 02–63 locked', () => {
    assert.equal(isB2SchreibenTopicUnlocked(1, false, false), true);
    assert.equal(isB2SchreibenTopicUnlocked(2, false, false), false);
    assert.equal(isB2SchreibenTopicUnlocked(63, false, false), false);
    assert.equal(isB2SchreibenTopicUnlocked(2, true, false), true);
    assert.equal(isB2SchreibenTopicUnlocked(63, false, true), true);
  });

  it('filters by group/search and picks random topics excluding current', () => {
    assert.equal(filterB2SchreibenTopics(B2_SCHREIBEN_TOPICS, 'all', '').length, 63);
    assert.equal(filterB2SchreibenTopics(B2_SCHREIBEN_TOPICS, 'hauptthemen', '').length, 32);
    assert.equal(filterB2SchreibenTopics(B2_SCHREIBEN_TOPICS, 'zusatzthemen', '').length, 31);

    const searchHits = filterB2SchreibenTopics(B2_SCHREIBEN_TOPICS, 'all', 'Märchenland');
    assert.equal(searchHits.length, 1);
    assert.equal(searchHits[0].topicNumber, 63);

    const picked = pickRandomB2SchreibenTopic(B2_SCHREIBEN_TOPICS, 'b2-sch-01', () => 0);
    assert.ok(picked && picked.id !== 'b2-sch-01');
  });
});

describe('B2 Schreiben Print Center Integration', () => {
  it('registers all 63 B2 Schreiben sets in Print Center without affecting existing B2 sources', () => {
    const b2SchreibenSets = TELC_PRINT_EXAM_CATALOG.filter(
      (s) => s.level === 'B2' && s.sourceGroup === 'b2-schreiben-63'
    );
    assert.equal(b2SchreibenSets.length, 63);

    // Ensure existing B2 print sets remain intact
    assert.equal(
      TELC_PRINT_EXAM_CATALOG.filter((s) => s.sourceGroup === 'b2-spezial-2').length,
      71
    );
    assert.equal(
      TELC_PRINT_EXAM_CATALOG.filter((s) => s.sourceGroup === 'b2-spezial-1').length,
      21
    );
    assert.equal(
      TELC_PRINT_EXAM_CATALOG.filter((s) => s.sourceGroup === 'b2-muendlich-54').length,
      54
    );

    // Verify Student & Teacher document generation for Topic 01 and Topic 63
    for (const setItem of [b2SchreibenSets[0], b2SchreibenSets[62]]) {
      const studentDoc = buildTelcExamPrintDocument(setItem, ['schreiben-2'], 'student', false);
      assert.equal(studentDoc.modules.length, 1);
      assert.equal(studentDoc.isTeacherSheet, false);
      assert.equal(studentDoc.modules[0].kind, 'schreiben');

      const teacherDoc = buildTelcExamPrintDocument(setItem, ['schreiben-2'], 'teacher', true);
      assert.equal(teacherDoc.isTeacherSheet, true);
      const schMod = teacherDoc.modules[0];
      assert.equal(schMod.kind, 'schreiben');
      if (schMod.kind === 'schreiben') {
        assert.ok((schMod.modelSolutionDe ?? '').includes('Betreff:'));
        assert.ok((schMod.redemittel?.length ?? 0) >= 4);
      }
    }
  });
});
