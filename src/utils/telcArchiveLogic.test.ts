import assert from 'node:assert/strict';
import test from 'node:test';
import { BUILT_IN_TELC_ARCHIVE_TOPICS } from '../data/telcArchive';
import type { DozentenExamPaper } from '../types/dozentenExam';
import type { TelcArchivePartId } from '../types/telcArchive';
import {
  convertDozentenExamToArchiveTopics,
  evaluateArchiveVersion,
  filterArchiveTopics,
  mergeArchiveTopics,
  TELC_ARCHIVE_PARTS,
} from './telcArchiveLogic';

test('built-in telc archive has at least 12 complete authentic B1 & B2 topics covering all 6 parts', () => {
  assert.ok(
    BUILT_IN_TELC_ARCHIVE_TOPICS.length >= 12,
    `Expected >= 12 starter topics, got ${BUILT_IN_TELC_ARCHIVE_TOPICS.length}`
  );

  // Verify every combination of level (B1, B2) x all 6 parts has at least 1 playable topic
  for (const level of ['B1', 'B2'] as const) {
    for (const part of TELC_ARCHIVE_PARTS) {
      const matches = BUILT_IN_TELC_ARCHIVE_TOPICS.filter(
        (t) => t.level === level && t.part === part.id
      );
      assert.ok(
        matches.length >= 1,
        `Missing starter topic for level=${level}, part=${part.id}`
      );
    }
  }

  // Verify multi-version topics exist (for "Mit Varianten (Version 1–3)" filter)
  const withVariants = BUILT_IN_TELC_ARCHIVE_TOPICS.filter((t) => t.versions.length >= 2);
  assert.ok(withVariants.length >= 6, `Expected >= 6 multi-version topics, got ${withVariants.length}`);

  // Verify requested flagship titles exist with Arabic translations and zero placeholders
  const titles = BUILT_IN_TELC_ARCHIVE_TOPICS.map((t) => t.titleDe);
  for (const requiredTitle of [
    'Sport ist gesund',
    'Tanzkurs',
    'Impfung',
    'Programmierer',
    'Umwelt & Klima',
    'Jugend forscht',
    'Schlafzug',
  ]) {
    assert.ok(titles.includes(requiredTitle), `Missing required topic: ${requiredTitle}`);
  }

  for (const topic of BUILT_IN_TELC_ARCHIVE_TOPICS) {
    assert.ok(topic.titleDe.trim().length > 2);
    assert.ok(topic.titleAr.trim().length > 2);
    assert.ok(topic.versions.length >= 1);

    for (const ver of topic.versions) {
      const p = ver.payload;
      if (p.kind === 'lesen-1') {
        assert.equal(p.headlines.length, 10, `${topic.id} v${ver.versionNumber} must have 10 headlines`);
        assert.equal(p.texts.length, 5, `${topic.id} v${ver.versionNumber} must have 5 texts`);
        const headlineKeys = new Set(p.headlines.map((h) => h.key));
        for (const txt of p.texts) {
          assert.ok(headlineKeys.has(txt.correctHeadline));
          assert.ok(txt.text.length > 80);
          assert.ok(txt.explanationDe.length > 10);
          assert.ok(txt.explanationAr.length > 5);
        }
      } else if (p.kind === 'lesen-2') {
        assert.ok(p.articleParagraphs.length >= 3);
        assert.equal(p.questions.length, 5);
      } else if (p.kind === 'lesen-3') {
        assert.equal(p.ads.length, 12);
        assert.equal(p.situations.length, 10);
      } else if (p.kind === 'sprachbausteine-1') {
        assert.equal(p.items.length, 10);
        for (const it of p.items) {
          assert.ok(p.textWithGaps.includes(`[${it.number}]`));
        }
      } else if (p.kind === 'sprachbausteine-2') {
        assert.equal(p.wordBank.length, 15);
        assert.equal(p.items.length, 10);
        for (const it of p.items) {
          assert.ok(p.textWithGaps.includes(`[${it.number}]`));
        }
      } else if (p.kind === 'hoeren-schreiben') {
        assert.ok(p.listeningTranscript.length >= 3);
        assert.ok(p.listeningItems.length >= 5);
        assert.ok(p.writingTask.modelAnswer.length > 150);
      }
    }
  }
});

test('filterArchiveTopics supports German search, Arabic search, and variantsOnly filter', () => {
  const byGerman = filterArchiveTopics(BUILT_IN_TELC_ARCHIVE_TOPICS, {
    level: 'B2',
    part: 'lesen-2',
    query: 'impfung',
    variantsOnly: false,
  });
  assert.equal(byGerman.length, 1);
  assert.equal(byGerman[0].id, 'b2-l2-impfung');

  const byArabic = filterArchiveTopics(BUILT_IN_TELC_ARCHIVE_TOPICS, {
    level: 'B2',
    part: 'lesen-1',
    query: 'الرياضة',
    variantsOnly: false,
  });
  assert.equal(byArabic.length, 1);
  assert.equal(byArabic[0].id, 'b2-l1-sport-gesund');

  const variantsOnlyB2L2 = filterArchiveTopics(BUILT_IN_TELC_ARCHIVE_TOPICS, {
    level: 'B2',
    part: 'lesen-2',
    query: '',
    variantsOnly: true,
  });
  assert.ok(variantsOnlyB2L2.every((t) => t.versions.length >= 2));
  assert.ok(!variantsOnlyB2L2.some((t) => t.id === 'b2-l2-schlafzug'));
});

test('evaluateArchiveVersion scores all 6 exam parts accurately with bilingual explanations', () => {
  const partList: TelcArchivePartId[] = [
    'lesen-1',
    'lesen-2',
    'lesen-3',
    'sprachbausteine-1',
    'sprachbausteine-2',
    'hoeren-schreiben',
  ];

  for (const partId of partList) {
    const topic = BUILT_IN_TELC_ARCHIVE_TOPICS.find((t) => t.part === partId);
    assert.ok(topic, `Expected topic for ${partId}`);
    const version = topic.versions[0];
    const p = version.payload;

    const perfectAnswers: Record<string, string> = {};
    if (p.kind === 'lesen-1') {
      p.texts.forEach((t) => (perfectAnswers[t.id] = t.correctHeadline));
    } else if (p.kind === 'lesen-2') {
      p.questions.forEach((q) => (perfectAnswers[q.id] = q.correctKey));
    } else if (p.kind === 'lesen-3') {
      p.situations.forEach((s) => (perfectAnswers[s.id] = s.correctAd));
    } else if (p.kind === 'sprachbausteine-1') {
      p.items.forEach((it) => (perfectAnswers[it.id] = it.correctKey));
    } else if (p.kind === 'sprachbausteine-2') {
      p.items.forEach((it) => (perfectAnswers[it.id] = it.correctKey));
    } else if (p.kind === 'hoeren-schreiben') {
      p.listeningItems.forEach((it) => (perfectAnswers[it.id] = it.isTrue ? 'richtig' : 'falsch'));
    }

    const res = evaluateArchiveVersion(version, perfectAnswers);
    assert.equal(res.percentage, 100);
    assert.equal(res.passed, true);
    assert.equal(res.correctCount, res.totalCount);
    assert.ok(res.items.every((it) => it.explanationDe.length > 5 && it.explanationAr.length > 3));

    const emptyRes = evaluateArchiveVersion(version, {});
    assert.equal(emptyRes.percentage, 0);
    assert.equal(emptyRes.passed, false);
  }
});

test('convertDozentenExamToArchiveTopics publishes new topics and appends Version 2/3 cleanly', () => {
  const samplePaper: DozentenExamPaper = {
    id: 'exam-sample-1',
    institute: 'telc Deutsch',
    level: 'B2',
    topic: 'Digitalisierung im Büro',
    title: 'telc Deutsch B2 – Digitalisierung im Büro',
    spec: {
      institute: 'telc Deutsch',
      level: 'B2',
      examFullName: 'telc Deutsch B2',
      sprachbausteineTitle: 'Sprachbausteine',
      readingMinutes: 90,
      readingPoints: 75,
      sprachbausteineMinutes: 20,
      sprachbausteinePoints: 30,
      listeningMinutes: 20,
      listeningPoints: 75,
      writingMinutes: 30,
      writingPoints: 45,
      speakingMinutes: 15,
      speakingPoints: 75,
      totalMinutes: 175,
      totalPoints: 300,
      passingPoints: 180,
      articleWordRange: '450-550',
      writingMinWords: 150,
    },
    leseverstehen: {
      timeMinutes: 90,
      points: 75,
      teil1: {
        title: 'Leseverstehen Teil 1',
        instruction: 'Ordnen Sie zu.',
        points: 25,
        headlines: [
          { key: 'a', text: 'Papierloses Büro spart Platz und Kosten' },
          { key: 'b', text: 'Neue Regeln für Videokonferenzen' },
        ],
        texts: [
          {
            number: 1,
            text: 'Viele Firmen digitalisieren ihre Akten und sparen so enorme Lagerflächen ein.',
            correctHeadline: 'a',
          },
        ],
      },
      teil2: {
        title: 'Leseverstehen Teil 2',
        instruction: 'Wählen Sie a, b oder c.',
        points: 25,
        articleTitle: 'Digitale Arbeit',
        articleParagraphs: ['Absatz eins über digitale Werkzeuge im Betrieb.'],
        questions: [
          {
            number: 6,
            question: 'Was erleichtert die Zusammenarbeit?',
            options: { a: 'Digitale Werkzeuge', b: 'Mehr Papier', c: 'Keine Pausen' },
            correctKey: 'a',
          },
        ],
      },
      teil3: {
        title: 'Leseverstehen Teil 3',
        instruction: 'Anzeigen zuordnen.',
        points: 25,
        ads: [{ key: 'a', title: 'IT-Kurs', text: 'Excel und Cloud-Tools am Samstag.' }],
        situations: [{ number: 11, text: 'Sie suchen einen IT-Kurs am Samstag.', correctAd: 'a' }],
      },
    },
    sprachbausteine: {
      sectionTitle: 'Sprachbausteine',
      timeMinutes: 20,
      points: 30,
      teil1: {
        title: 'Sprachbausteine 1',
        instruction: 'Wählen Sie a, b oder c.',
        points: 15,
        textTitle: 'E-Mail',
        textWithGaps: 'Ich arbeite [21] Entwickler.',
        items: [{ number: 21, options: { a: 'wie', b: 'als', c: 'für' }, correctKey: 'b' }],
      },
      teil2: {
        title: 'Sprachbausteine 2',
        instruction: 'Wählen Sie aus dem Wortkasten.',
        points: 15,
        textTitle: 'Bericht',
        textWithGaps: 'Wir [31] digitale Lösungen.',
        wordBank: [{ key: 'a', word: 'nutzen' }],
        items: [{ number: 31, correctKey: 'a' }],
      },
    },
    hoerverstehen: {
      timeMinutes: 20,
      points: 75,
      teil1: { title: 'Teil 1', instruction: '', points: 25, items: [] },
      teil2: {
        title: 'Teil 2',
        instruction: '',
        points: 25,
        interviewTitle: 'Interview Digitalisierung',
        contextNote: 'Gespräch im Radio.',
        dialogue: [{ speaker: 'Moderator', text: 'Digitalisierung hilft kleinen Betrieben.' }],
        statements: [{ number: 46, statement: 'Digitalisierung hilft Betrieben.', isTrue: true }],
      },
      teil3: { title: 'Teil 3', instruction: '', points: 25, items: [] },
    },
    schreiben: {
      title: 'Anfrage IT-Kurs',
      timeMinutes: 30,
      points: 45,
      minWords: 150,
      taskType: 'Bitte um Informationen',
      situation: 'Sie interessieren sich für einen Kurs.',
      promptText: 'Schreiben Sie eine E-Mail.',
      contentPoints: ['Termine erfragen', 'Kosten erfragen'],
      writingInstruction: 'Schreiben Sie mindestens 150 Wörter.',
      modelAnswer: {
        subject: 'Anfrage IT-Kurs',
        salutation: 'Sehr geehrte Damen und Herren,',
        paragraphs: ['Ich interessiere mich sehr für Ihren neuen Kurs.'],
        closing: 'Mit freundlichen Grüßen',
        wordCount: 150,
      },
      gradingCriteria: [],
    },
    sprechen: {
      title: 'Sprechen',
      timeMinutes: 15,
      points: 75,
      formatNote: '',
      teil1: {
        title: '',
        instruction: '',
        topicCardA: '',
        topicCardB: '',
        guidingQuestions: [],
        samplePresentationA: '',
        samplePresentationB: '',
        redemittel: [],
      },
      teil2: {
        title: '',
        instruction: '',
        thesisTitle: '',
        impulseQuote: '',
        impulseSource: '',
        guidingQuestions: [],
        sampleDialogue: [],
        redemittel: [],
      },
      teil3: {
        title: '',
        instruction: '',
        scenario: '',
        planningPoints: [],
        sampleDialogue: [],
        redemittel: [],
      },
    },
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };

  // Mode 1: Publish as brand-new topic across 2 parts
  const newCards = convertDozentenExamToArchiveTopics(samplePaper, {
    level: 'B2',
    titleDe: 'Digitalisierung im Büro',
    titleAr: 'الرقمنة في المكتب',
    partsToPublish: ['lesen-1', 'sprachbausteine-1'],
    mode: 'new-topic',
  });
  assert.equal(newCards.length, 2);
  assert.equal(newCards[0].titleAr, 'الرقمنة في المكتب');
  assert.equal(newCards[0].versions.length, 1);

  // Mode 2: Append as Version 2 to Schlafzug (which currently has 1 version)
  const appendCards = convertDozentenExamToArchiveTopics(samplePaper, {
    level: 'B2',
    titleDe: 'Schlafzug',
    titleAr: 'قطار النوم',
    partsToPublish: ['lesen-2'],
    mode: 'append-version',
    targetTopicId: 'b2-l2-schlafzug',
  });
  assert.equal(appendCards.length, 1);
  const merged = mergeArchiveTopics(BUILT_IN_TELC_ARCHIVE_TOPICS, appendCards);
  const updatedSchlafzug = merged.find((t) => t.id === 'b2-l2-schlafzug');
  assert.ok(updatedSchlafzug);
  assert.equal(updatedSchlafzug.versions.length, 2);
  assert.equal(updatedSchlafzug.versions[1].versionNumber, 2);
});
