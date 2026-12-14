import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DOZENTEN_GRAMMAR_TOPICS } from '../data/dozentenGrammarData';
import {
  buildStarterA1VocabSet,
  buildStarterDailyVocabSet,
} from './dailyVocabLogic';
import {
  buildDailyVocabPdfFilename,
  buildDailyVocabPdfPagesHtml,
  buildGrammarPdfFilename,
  buildGrammarPdfPagesHtml,
  escapePdfHtml,
  sanitizePdfFilenameSegment,
} from './dozentenPdfLogic';

describe('dozentenPdfLogic', () => {
  const sampleTopic = DOZENTEN_GRAMMAR_TOPICS[0];
  const a1Vocab = buildStarterA1VocabSet();
  const b2Vocab = buildStarterDailyVocabSet();
  const mockLogo = 'data:image/jpeg;base64,/9j/mocklogo';

  it('sanitizes filenames with German umlauts and special characters cleanly', () => {
    assert.equal(sanitizePdfFilenameSegment('Präsens & Konjugation (Übung)'), 'Praesens_Konjugation_Uebung');
    assert.equal(sanitizePdfFilenameSegment('Straße · Größe'), 'Strasse_Groesse');
    assert.equal(sanitizePdfFilenameSegment('   '), 'Blatt');

    const exName = buildGrammarPdfFilename(
      { level: 'A1', title: 'Präsens: Regelmäßige Verben' },
      'exercises'
    );
    assert.equal(exName, 'GoGermany_A1_Praesens_Regelmaessige_Verben_Uebungen.pdf');

    const solName = buildGrammarPdfFilename(
      { level: 'B2', title: 'Konjunktiv II & Passiv' },
      'solutions'
    );
    assert.equal(solName, 'GoGermany_B2_Konjunktiv_II_Passiv_Loesungen.pdf');
  });

  it('builds distinct filenames for Daily Vocab Lernblatt, Uebungen, and Loesungen', () => {
    assert.equal(
      buildDailyVocabPdfFilename(
        { level: 'A1', dayNumber: 1, topicLabel: 'Begrüßung & Vorstellung' },
        'study'
      ),
      'GoGermany_A1_Wortschatz_Tag01_Begruessung_Vorstellung_Lernblatt.pdf'
    );
    assert.equal(
      buildDailyVocabPdfFilename(
        { level: 'A1', dayNumber: 1, topicLabel: 'Begrüßung & Vorstellung' },
        'exercises'
      ),
      'GoGermany_A1_Wortschatz_Tag01_Begruessung_Vorstellung_Uebungen.pdf'
    );
    assert.equal(
      buildDailyVocabPdfFilename(
        { level: 'B2', dayNumber: 12, topicLabel: 'Arbeit & Beruf' },
        'solutions'
      ),
      'GoGermany_B2_Wortschatz_Tag12_Arbeit_Beruf_Loesungen.pdf'
    );
  });

  const getBodyHtml = (fullHtml: string): string => {
    const start = fullHtml.indexOf('<body>');
    return start >= 0 ? fullHtml.slice(start) : fullHtml;
  };

  it('builds a clean 2-page Grammar exercises DIN-A4 HTML with ZERO leaked solutions and zero oklch()', () => {
    const html = buildGrammarPdfPagesHtml(sampleTopic, 'exercises', mockLogo);
    const body = getBodyHtml(html);

    assert.ok(body.includes('data-pdf-page="1"'), 'Must include DIN-A4 page 1');
    assert.ok(body.includes('data-pdf-page="2"'), 'Must include DIN-A4 page 2');
    assert.ok(body.includes(mockLogo), 'Must embed GoGermany logo');
    assert.ok(body.includes('gg-pdf-watermark'), 'Must include subtle watermark');
    assert.ok(body.includes('class="gg-pdf-student-bar"'), 'Must include Name/Kurs/Datum student bar');
    assert.ok(html.includes('@media print'), 'Must include clean @media print rules');
    assert.ok(!html.includes('oklch('), 'Must use pure Hex/RGB CSS (no Tailwind oklch)');

    // All 30 task numbers present
    assert.ok(body.includes('>1.<'), 'Must contain task 1');
    assert.ok(body.includes('>15.<'), 'Must contain task 15');
    assert.ok(body.includes('>16.<'), 'Must contain task 16');
    assert.ok(body.includes('>30.<'), 'Must contain task 30');

    // Zero solution spans in student exercises sheet
    const solMatches = body.match(/gg-pdf-sol/g) ?? [];
    assert.equal(solMatches.length, 0, 'Exercises PDF must contain ZERO solution spans');
  });

  it('builds a separate Grammar solutions DIN-A4 HTML containing all 30 answers', () => {
    const html = buildGrammarPdfPagesHtml(sampleTopic, 'solutions', mockLogo);
    const body = getBodyHtml(html);

    assert.ok(body.includes('DOZENTEN-LÖSUNGSBLATT'), 'Must clearly mark teacher solutions');
    assert.ok(!body.includes('class="gg-pdf-student-bar"'), 'Solutions sheet should omit student Name/Datum bar');

    const solMatches = body.match(/class="gg-pdf-sol"/g) ?? [];
    assert.equal(solMatches.length, 30, 'Solutions PDF must contain all 30 solution spans');
  });

  it('builds separate A1 Daily Vocab exercises (zero solutions), solutions, and study DIN-A4 HTML', () => {
    const exBody = getBodyHtml(buildDailyVocabPdfPagesHtml(a1Vocab, 'exercises', mockLogo));
    assert.ok(exBody.includes('Aufgabe 1 · Artikel einsetzen'), 'A1 exercises must include Aufgabe 1');
    assert.ok(exBody.includes('Aufgabe 2 · Wort zuordnen'), 'A1 exercises must include Aufgabe 2');
    assert.ok(exBody.includes('class="gg-pdf-student-bar"'), 'A1 exercises must include Name/Kurs/Datum');
    assert.equal((exBody.match(/gg-pdf-sol/g) ?? []).length, 0, 'A1 exercises must have zero solutions');

    const solBody = getBodyHtml(buildDailyVocabPdfPagesHtml(a1Vocab, 'solutions', mockLogo));
    assert.ok(solBody.includes('Lösungen · Aufgabe 1'), 'A1 solutions must include Aufgabe 1 solutions');
    assert.ok(solBody.includes('Lösungen · Aufgabe 2'), 'A1 solutions must include Aufgabe 2 solutions');
    assert.ok((solBody.match(/class="gg-pdf-sol"/g) ?? []).length >= 15, 'A1 solutions must highlight all 15 matches');
    assert.ok(solBody.includes('dir="rtl" lang="ar"'), 'A1 solutions must keep Arabic RTL');

    const studyBody = getBodyHtml(buildDailyVocabPdfPagesHtml(a1Vocab, 'study', mockLogo));
    assert.ok(studyBody.includes('gg-art-der') || studyBody.includes('gg-art-die') || studyBody.includes('gg-art-das'), 'A1 study sheet must include colored article pills');
    assert.ok(studyBody.includes('dir="rtl" lang="ar"'), 'A1 study sheet must include Arabic RTL');
  });

  it('builds separate B2 Daily Vocab exercises (zero solutions) and solutions (all 15 answers)', () => {
    const exBody = getBodyHtml(buildDailyVocabPdfPagesHtml(b2Vocab, 'exercises', mockLogo));
    assert.ok(exBody.includes('Wort-Box'), 'B2 exercises must include Wort-Box');
    assert.ok(exBody.includes('class="gg-pdf-student-bar"'), 'B2 exercises must include Name/Kurs/Datum');
    assert.equal((exBody.match(/gg-pdf-sol/g) ?? []).length, 0, 'B2 exercises must have ZERO solutions');

    const solBody = getBodyHtml(buildDailyVocabPdfPagesHtml(b2Vocab, 'solutions', mockLogo));
    const solMatches = solBody.match(/class="gg-pdf-sol"/g) ?? [];
    assert.equal(solMatches.length, 15, 'B2 solutions must contain all 15 cloze answers');
    assert.ok(solBody.includes('dir="rtl" lang="ar"'), 'B2 solutions must preserve Arabic RTL');
  });

  it('escapes HTML special characters safely', () => {
    assert.equal(
      escapePdfHtml('<script>alert("x")</script> & \'test\''),
      '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;test&#39;'
    );
  });
});
