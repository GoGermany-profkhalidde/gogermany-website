import assert from 'node:assert/strict';
import test from 'node:test';
import {
  filterTelcB2RedemittelGroups,
  TELC_B2_REDEMITTEL_GROUPS,
  TELC_B2_REDEMITTEL_TOTAL_COUNT,
  TELC_B2_SPRECHEN_T1_MASTER,
  TELC_B2_SPRECHEN_T2_MASTER,
  TELC_B2_SPRECHEN_T3_MASTER,
} from './telcB2SprechenMasterLogic';

test('telc B2 Redemittel & Sprechen master dataset preserves all 30 Redemittel and structured topics', () => {
  assert.equal(TELC_B2_REDEMITTEL_GROUPS.length, 10);
  assert.equal(TELC_B2_REDEMITTEL_TOTAL_COUNT, 30);

  assert.equal(TELC_B2_SPRECHEN_T1_MASTER.length, 4);
  assert.equal(TELC_B2_SPRECHEN_T1_MASTER[0].id, 'b2_s1_01');
  assert.equal(
    TELC_B2_SPRECHEN_T1_MASTER[0].thema,
    'Ein Buch, das mich beeindruckt hat'
  );
  assert.equal(TELC_B2_SPRECHEN_T1_MASTER[0].vokabeln.length, 3);
  assert.ok(TELC_B2_SPRECHEN_T1_MASTER[0].musterloesung.includes('Der Vorleser'));

  assert.equal(TELC_B2_SPRECHEN_T2_MASTER.length, 3);
  assert.equal(TELC_B2_SPRECHEN_T2_MASTER[0].id, 'b2_s2_01');
  assert.equal(TELC_B2_SPRECHEN_T2_MASTER[0].pro_argumente.length, 2);
  assert.equal(TELC_B2_SPRECHEN_T2_MASTER[0].kontra_argumente.length, 2);
  assert.equal(TELC_B2_SPRECHEN_T2_MASTER[2].vokabeln.length, 3);
  assert.ok(TELC_B2_SPRECHEN_T2_MASTER[2].musterloesung.length > 80);

  assert.equal(TELC_B2_SPRECHEN_T3_MASTER.length, 3);
});

test('filterTelcB2RedemittelGroups filters accurately by category and search query', () => {
  const writingGroups = filterTelcB2RedemittelGroups('schreiben_formell');
  assert.equal(writingGroups.length, 3);
  assert.equal(
    writingGroups.reduce((sum, g) => sum + g.phrases.length, 0),
    9
  );

  const searchHits = filterTelcB2RedemittelGroups('all', 'Rückerstattung');
  assert.equal(searchHits.length, 1);
  assert.equal(searchHits[0].id, 'schreiben_forderung');
  assert.equal(searchHits[0].phrases.length, 1);
});
