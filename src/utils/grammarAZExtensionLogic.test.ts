import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { GRAMMAR_AZ_COMPENDIUM_ENTRIES } from '../data/grammarAZExtensionData';
import { DOZENTEN_GRAMMAR_TOPICS } from '../data/dozentenGrammarData';
import {
  buildGrammarAZPrintHtml,
  filterGrammarAZEntries,
  mergeGrammarAZExtensionAdditive,
  parseCefrRangeTags,
} from './grammarAZExtensionLogic';

test('A–Z Grammar Compendium covers all 26 letters A–Z with full CEFR, exam focus, RTL AR/Darija, >=3 contextual examples, contrast, Merksatz, and Mini-Test', () => {
  const expectedAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  assert.deepEqual(
    GRAMMAR_AZ_COMPENDIUM_ENTRIES.map((e) => e.key),
    expectedAlphabet
  );

  for (const entry of GRAMMAR_AZ_COMPENDIUM_ENTRIES) {
    assert.ok(entry.title.length >= 10, `${entry.key}: title too short`);
    assert.ok(entry.cefrTags.length >= 1, `${entry.key}: missing CEFR tags`);
    assert.match(entry.examFocus, /telc|Goethe|ÖSD/i, `${entry.key}: missing exam focus`);
    assert.ok(entry.rule_de.length >= 60, `${entry.key}: German rule too short`);
    assert.match(
      entry.explanation_ar_darija,
      /[\u0600-\u06FF]/,
      `${entry.key}: missing Arabic/Darija RTL explanation`
    );
    assert.ok(entry.examples.length >= 3, `${entry.key}: needs >= 3 examples`);
    const contexts = new Set(entry.examples.map((ex) => ex.context));
    assert.ok(contexts.has('Alltag'), `${entry.key}: missing Alltag example`);
    assert.ok(contexts.has('Beruf/Ausbildung'), `${entry.key}: missing Beruf/Ausbildung example`);
    assert.ok(contexts.has('Prüfung'), `${entry.key}: missing Prüfung example`);
    assert.ok(entry.pitfall.length >= 15, `${entry.key}: missing pitfall`);
    assert.ok(entry.contrast.wrong.length >= 8 && entry.contrast.right.length >= 8);
    assert.ok(entry.merksatz.length >= 20, `${entry.key}: missing Merksatz`);
    assert.ok(entry.miniTest.length >= 2, `${entry.key}: needs >= 2 Mini-Test tasks`);
    for (const mt of entry.miniTest) {
      assert.ok(mt.prompt.length >= 10 && mt.answer.length >= 2);
    }
  }
});

test('Additive merge with attached gogermany-grammatik-az-erweiterung_6050ed18.json preserves all 26 entries without deleting or shortening', () => {
  const rawJson = fs.readFileSync(
    path.resolve(
      process.cwd(),
      'public/assets/aistudio/gogermany-grammatik-az-erweiterung_6050ed18.json'
    ),
    'utf8'
  );
  const parsed = JSON.parse(rawJson) as { entries: Array<{ key: string }> };
  assert.deepEqual(
    parsed.entries.map((e) => e.key),
    ['A', 'D', 'F', 'G', 'K', 'M', 'N', 'P', 'T', 'V']
  );

  const result = mergeGrammarAZExtensionAdditive(
    GRAMMAR_AZ_COMPENDIUM_ENTRIES,
    rawJson,
    'gogermany-grammatik-az-erweiterung.json'
  );

  // Never removes or overwrites existing entries
  assert.equal(result.entries.length, 26);
  for (const original of GRAMMAR_AZ_COMPENDIUM_ENTRIES) {
    const after = result.entries.find((e) => e.key === original.key);
    assert.ok(after, `Entry ${original.key} disappeared after merge`);
    assert.equal(after.rule_de, original.rule_de, `Original rule_de of ${original.key} was modified`);
    assert.equal(after.examples.length, original.examples.length);
  }
});

test('Additive merge appends novel details for existing keys into separate extensions[] block and appends brand-new keys', () => {
  const customBundle = {
    entries: [
      {
        key: 'G',
        title: 'Genitiv Zusatz-Vertiefung (C2 Stilistik)',
        levels: 'C1–C2',
        rule_de: 'Sonderregel: Vorangestellter sächsischer Genitiv bei Eigennamen (Prof. Khalids Lehrbuch).',
        examples: [{ de: 'Prof. Khalids Lehrbuch erklärt den Genitiv klar.', ar: 'كتاب الأستاذ خالد يشرح المضاف إليه بوضوح.' }],
        pitfall: 'Kein Apostroph vor dem Genitiv-s bei Eigennamen ohne End-s.',
      },
      {
        key: 'Ä',
        title: 'Ähnliche Verben & Umlaut-Wechsel (fallen / fällen)',
        levels: 'B2–C1',
        rule_de: 'Transitive vs. intransitive Verbpaare unterscheiden sich oft durch Umlaut (liegen/legen, sitzen/setzen).',
        explanation_ar_darija: 'الفرق بين الأفعال اللازمة والمتعدية يظهر أحيانًا عبر تغيير حرف العلة.',
        examples: [
          { de: 'Der Baum fällt um (intransitiv).', ar: 'تسقط الشجرة.' },
          { de: 'Der Arbeiter fällt den Baum (transitiv).', ar: 'يقطع العامل الشجرة.' },
        ],
        pitfall: 'Umlaut-Verben sind schwach (fällte/gefällt), Grundverben stark (fiel/gefallen).',
      },
    ],
  };

  const merged = mergeGrammarAZExtensionAdditive(
    GRAMMAR_AZ_COMPENDIUM_ENTRIES,
    customBundle,
    'custom-c2-test.json'
  );

  assert.deepEqual(merged.addedKeys, ['Ä']);
  assert.deepEqual(merged.extendedKeys, ['G']);
  assert.equal(merged.entries.length, 27);

  const gEntry = merged.entries.find((e) => e.key === 'G')!;
  const origG = GRAMMAR_AZ_COMPENDIUM_ENTRIES.find((e) => e.key === 'G')!;
  assert.equal(gEntry.rule_de, origG.rule_de, 'Existing G rule_de must stay untouched');
  assert.equal(gEntry.extensions.length, 1);
  assert.match(gEntry.extensions[0].rule_de ?? '', /sächsischer Genitiv/);

  const umlautEntry = merged.entries.find((e) => e.key === 'Ä')!;
  assert.equal(umlautEntry.source, 'custom-merge');
  assert.ok(umlautEntry.examples.length >= 3);
});

test('filterGrammarAZEntries and parseCefrRangeTags filter accurately by letter, CEFR level, and search', () => {
  assert.deepEqual(parseCefrRangeTags('A2–B2'), ['A2', 'B1', 'B2']);
  assert.deepEqual(parseCefrRangeTags('B1–C2'), ['B1', 'B2', 'C1', 'C2']);

  const onlyG = filterGrammarAZEntries(GRAMMAR_AZ_COMPENDIUM_ENTRIES, 'G', 'ALLE', '');
  assert.equal(onlyG.length, 1);
  assert.equal(onlyG[0].key, 'G');

  const c2Entries = filterGrammarAZEntries(GRAMMAR_AZ_COMPENDIUM_ENTRIES, 'ALLE', 'C2', '');
  assert.ok(c2Entries.length >= 8);
  assert.ok(c2Entries.every((e) => e.cefrTags.includes('C2')));

  const tekamolo = filterGrammarAZEntries(GRAMMAR_AZ_COMPENDIUM_ENTRIES, 'ALLE', 'ALLE', 'TeKaMoLo');
  assert.equal(tekamolo.length, 1);
  assert.equal(tekamolo[0].key, 'T');
});

test('Print HTML strictly separates Student Sheet (zero answers) from Solution Sheet (all answers) with PK emblem & watermark', () => {
  const sample = GRAMMAR_AZ_COMPENDIUM_ENTRIES.slice(0, 3); // A, B, C
  const studentHtml = buildGrammarAZPrintHtml(sample, 'student');
  const solutionsHtml = buildGrammarAZPrintHtml(sample, 'solutions');

  // Branding present in both
  for (const html of [studentHtml, solutionsHtml]) {
    assert.match(html, /PK/);
    assert.match(html, /www\.gogermany\.club/);
    assert.match(html, /tricolor/);
    assert.match(html, /GoGermany · PK · www\.gogermany\.club/);
  }

  // Student HTML strictly omits Mini-Test answers
  assert.doesNotMatch(studentHtml, /🔑 Lösung:/);
  assert.doesNotMatch(studentHtml, /meinem Bruder/);
  assert.doesNotMatch(studentHtml, /Frischen/);

  // Solution HTML contains all Mini-Test answers
  assert.match(solutionsHtml, /🔑 Lösung:/);
  assert.match(solutionsHtml, /aktuellen/);
  assert.match(solutionsHtml, /Frischen/);
  assert.match(solutionsHtml, /meinem Bruder/);
  assert.match(solutionsHtml, /den Kollegen/);
});

test('Bestandsschutz: Existing Dozenten-Studio grammar topics and cleaned-up navigation controls remain intact', () => {
  assert.ok(DOZENTEN_GRAMMAR_TOPICS.length >= 25, 'Existing grammar topics must not be removed');
  const studioSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/dozentenStudio/DozentenStudioScreen.tsx'),
    'utf8'
  );
  assert.ok(studioSource.includes('Dozentenbereich'), 'Back button ← Dozentenbereich must stay intact');
  assert.ok(studioSource.includes("id: 'grammatik'"), 'Tab 1 grammatik must stay intact');
  assert.ok(studioSource.includes("label: '4. Grammatik-Glossar (A–Z)'"), 'Glossar must be renumbered to 4.');
  assert.equal(studioSource.includes("id: 'diktate'"), false, 'Diktate tab must be removed');
  assert.equal(studioSource.includes("id: 'wortschatz-taeglich'"), false, 'Daily vocab tab must be removed');
  assert.equal(studioSource.includes("id: 'lehrbuch'"), false, 'Lehrbuch tab must be removed');
  assert.equal(studioSource.includes("id: 'lehrbuch-3d'"), false, '3D-Lehrbuch tab must be removed');
});
