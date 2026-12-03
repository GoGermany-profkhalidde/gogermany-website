import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildDozentenExamA4PrintHtml,
  buildExamStep1ReadingPrompt,
  buildExamStep2SprachbausteineListeningPrompt,
  buildExamStep3WritingSpeakingPrompt,
  buildListeningSpeechQueue,
  EXAM_INSTITUTES,
  extractExamAnswerKey,
  formatExamDiagnosticError,
  getExamStepDescriptor,
  getOfficialExamSpec,
  isPlaceholderExamText,
  isRetryableNetworkError,
  mergeExamChunkIntoPaper,
  parseExamBackupJson,
  pickRandomExamTopic,
  sanitizeDozentenExamPaper,
  serializeExamBackupJson,
  validateExamChunkRealContent,
} from './dozentenExamLogic';

function makeRealisticStep1Chunk(): Record<string, unknown> {
  const headlineTexts = [
    'Neues Schwimmbad öffnet im Stadtzentrum mit günstigen Familientarifen',
    'Handwerksbetriebe im Rheinland suchen dringend motivierte Auszubildende',
    'Flexibles Arbeiten im Homeoffice steigert Zufriedenheit junger Teams',
    'Abendkurse für berufsbezogenes Deutsch starten im kommenden Monat',
    'Fahrradverleih am Hauptbahnhof erweitert Stationen für Berufspendler',
    'Krankenhäuser investieren verstärkt in digitale Patientenakten und Schulungen',
    'Stadtbibliothek verlängert Öffnungszeiten für Lernende am Wochenende',
    'Neue Förderprogramme unterstützen junge Fachkräfte bei der Wohnungssuche',
    'Regionaler Wochenmarkt bietet ab sofort auch warme Mittagsgerichte an',
    'Sportverein gründet kostenlose Laufgruppe für Berufstätige nach Feierabend',
  ];
  const letters10 = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];

  const shortNewsParagraph =
    'Immer mehr mittelständische Betriebe in Deutschland bieten ihren Beschäftigten flexible Arbeitszeitmodelle an, damit Beruf und Familie besser vereinbar bleiben. Besonders junge Fachkräfte schätzen feste Tage im Büro kombiniert mit konzentriertem Arbeiten von zu Hause. Laut einer aktuellen Umfrage der Industrie- und Handelskammer sinkt dadurch nicht nur die tägliche Pendelzeit, sondern auch die Zahl der Krankmeldungen spürbar.';

  const articleParagraph =
    'Die Arbeitswelt in Deutschland verändert sich derzeit so schnell wie selten zuvor in den letzten Jahrzehnten. Digitalisierte Abläufe, automatisierte Lagerverwaltung und virtuelle Projektbesprechungen gehören heute nicht nur in großen Konzernen, sondern auch in kleinen Handwerks- und Pflegebetrieben zum festen Alltag. Für Auszubildende und internationale Fachkräfte entstehen dadurch völlig neue Entwicklungsmöglichkeiten, aber auch höhere Anforderungen an selbstständiges Lernen und klare Kommunikation im Team.';

  const adLetters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'];

  return {
    title: 'telc Deutsch B2 – Arbeit & Beruf',
    leseverstehen: {
      teil1: {
        headlines: letters10.map((key, idx) => ({ key, text: headlineTexts[idx] })),
        texts: [1, 2, 3, 4, 5].map((number, idx) => ({
          number,
          text: `${shortNewsParagraph} Beispielbericht Nummer ${number} aus der regionalen Wirtschaftsredaktion.`,
          correctHeadline: letters10[idx + 1],
        })),
      },
      teil2: {
        articleTitle: 'Wie moderne Teams heute erfolgreich zusammenarbeiten',
        articleSubtitle: 'Neue Anforderungen und Chancen auf dem deutschen Arbeitsmarkt',
        articleParagraphs: [
          articleParagraph,
          `${articleParagraph} Zudem betonen Ausbilderinnen und Ausbilder, dass Zuverlässigkeit und Teamgeist weiterhin zu den wichtigsten Schlüsselkompetenzen zählen.`,
          `${articleParagraph} Viele Unternehmen bieten deshalb schon vor Ausbildungsbeginn praxisnahe Sprachkurse und persönliche Patenschaften an.`,
          `${articleParagraph} Wer frühzeitig praktische Erfahrungen sammelt und offen für Weiterbildung bleibt, hat langfristig hervorragende Perspektiven.`,
        ],
        questions: [6, 7, 8, 9, 10].map((number) => ({
          number,
          question: `Welche Entwicklung hebt der Artikel in Bezug auf moderne Betriebe besonders hervor (${number})?`,
          options: {
            a: 'Kleine Betriebe verzichten vollständig auf digitale Werkzeuge.',
            b: 'Digitale Abläufe und klare Kommunikation prägen heute auch kleinere Betriebe.',
            c: 'Persönliche Teamarbeit spielt im Berufsalltag keine Rolle mehr.',
          },
          correctKey: 'b',
        })),
      },
      teil3: {
        ads: adLetters.map((key, idx) => ({
          key,
          title: `Berufsakademie Köln – Kursangebot ${idx + 1} für Fachkräfte`,
          text: `Praxisnaher Abendkurs für internationale Bewerberinnen und Bewerber in Köln-Mitte, jeden Dienstag und Donnerstag von 18:00 bis 20:15 Uhr, Kursgebühr ${95 + idx * 10} Euro inklusive Lernmaterial und persönlichem Bewerbungstraining.`,
        })),
        situations: Array.from({ length: 10 }, (_, idx) => ({
          number: 11 + idx,
          text: `Amina aus Casablanca arbeitet tagsüber im Krankenhaus und sucht abends in Köln einen günstigen Weiterbildungskurs für den Beruf (${idx + 1}).`,
          correctAd: idx < 8 ? adLetters[idx] : 'x',
        })),
      },
    },
  };
}

function makeRealisticStep2Chunk(): Record<string, unknown> {
  const letters15 = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o'];
  const words15 = [
    'obwohl', 'deshalb', 'sondern', 'während', 'trotzdem',
    'damit', 'jedoch', 'außerdem', 'folglich', 'falls',
    'inzwischen', 'zunächst', 'schließlich', 'dennoch', 'sobald',
  ];

  const emailText =
    'Sehr geehrte Frau Weber, vielen Dank für Ihr freundliches Gespräch am vergangenen Dienstag. [21] ich bereits seit zwei Jahren im technischen Kundendienst arbeite, möchte ich mich beruflich weiterentwickeln. [22] Ihrer Stellenanzeige suchen Sie eine zuverlässige Fachkraft, [23] selbstständig Kundenanfragen bearbeitet. Ich habe mich [24] Ihr Unternehmen entschieden, [25] mir Ihre nachhaltigen Projekte besonders gut gefallen. Leider konnte ich mein letztes Zeugnis noch nicht beilegen, [26] mein früherer Arbeitgeber es erst morgen verschickt. [27] ich die Unterlagen erhalte, sende ich sie Ihnen umgehend per E-Mail zu. Für ein persönliches Probearbeiten stehe ich Ihnen [28] der kommenden Woche jederzeit zur Verfügung. Bitte teilen Sie mir mit, [29] Termin Ihnen am besten passt. Ich freue mich [30] eine baldige Rückmeldung und verbleibe mit freundlichen Grüßen.';

  const reportText =
    'Immer mehr Kommunen in Süddeutschland testen neue Modelle für den öffentlichen Nahverkehr. [31] viele Pendler früher täglich im Stau standen, nutzen heute deutlich mehr Menschen moderne Elektrozüge. [32] wurden die Taktzeiten im Berufsverkehr verdoppelt, [33] lange Wartezeiten am Bahnsteig vermieden werden. [34] der steigenden Fahrgastzahlen bleiben die Ticketpreise stabil, [35] das Land zusätzliche Fördermittel bereitstellt. Verkehrsforscher weisen [36] darauf hin, dass gut ausgebaute Radwege rund um die Bahnhöfe unverzichtbar sind. [37] entstehen derzeit sichere Fahrradparkhäuser direkt neben den Gleisen. [38] sind die ersten Rückmeldungen der Bürgerinnen und Bürger sehr positiv. [39] klagen einige ländliche Gemeinden noch über fehlende Busanschlüsse am späten Abend. [40] soll das Netz bis zum nächsten Herbst weiter ausgebaut werden.';

  const radioTranscript =
    'Guten Morgen aus dem Studio in Frankfurt. Ab dem kommenden Montag verlängern die städtischen Bürgerämter ihre Sprechzeiten am Donnerstag bis neunzehn Uhr, damit Berufstätige Anträge für Ausweise und Meldebescheinigungen auch nach Feierabend ohne Urlaubstag erledigen können. Termine lassen sich ab sofort kostenlos über das Online-Portal reservieren.';

  const interviewLines = [
    { speaker: 'Moderatorin', text: 'Willkommen im Magazin Arbeitswelt heute. Bei uns im Studio ist heute Dr. Markus Brenner vom Institut für Berufsbildung in München. Herr Dr. Brenner, viele Jugendliche stehen gerade vor der Frage: Studium oder duale Ausbildung? Was beobachten Sie aktuell auf dem Arbeitsmarkt?' },
    { speaker: 'Dr. Brenner', text: 'Vielen Dank für die Einladung. Wir sehen ganz deutlich, dass die duale Ausbildung in den letzten Jahren stark an Ansehen gewonnen hat. Besonders in der Mechatronik, in der Informatik und in den Gesundheitsberufen bieten die Betriebe heute moderne Lernwerkstätten und feste Übernahmegarantien.' },
    { speaker: 'Moderatorin', text: 'Welche Rolle spielen dabei internationale Bewerberinnen und Bewerber, die erst vor kurzem Deutsch gelernt haben?' },
    { speaker: 'Dr. Brenner', text: 'Eine enorm wichtige Rolle. Viele Betriebe suchen händeringend motivierten Nachwuchs und begleiten neue Auszubildende aus dem Ausland intensiv beim Start. Wer das Sprachniveau B1 oder B2 mitbringt und Freude an praktischer Arbeit hat, findet sich meist schon nach wenigen Monaten sehr gut im Betrieb zurecht.' },
    { speaker: 'Moderatorin', text: 'Oft hören wir aber, dass die Berufsschule am Anfang wegen der vielen Fachbegriffe recht anspruchsvoll ist. Welche Hilfen gibt es dort?' },
    { speaker: 'Dr. Brenner', text: 'In fast allen Bundesländern gibt es kostenlose ausbildungsbegleitende Hilfen, also Nachhilfe für Fachtheorie und Deutsch im Beruf. Außerdem stellen viele Ausbildungsbetriebe erfahrene Mitarbeiterinnen als persönliche Ansprechpersonen zur Seite, damit Fragen sofort im Alltag geklärt werden können.' },
  ];

  const announcementTranscript =
    'Achtung, eine wichtige Durchsage für alle Fahrgäste am Hauptbahnhof Düsseldorf: Der Regionalexpress nach Köln über Leverkusen fährt heute wegen Bauarbeiten ausnahmsweise von Gleis vierzehn statt Gleis neun ab. Die Abfahrtszeit um siebzehn Uhr zwanzig bleibt unverändert. Bitte nutzen Sie die hintere Unterführung.';

  return {
    sprachbausteine: {
      teil1: {
        textTitle: 'Bewerbung auf eine Stelle im Kundenservice',
        textWithGaps: emailText,
        items: Array.from({ length: 10 }, (_, idx) => ({
          number: 21 + idx,
          options: { a: 'Obwohl', b: 'Weil', c: 'Damit' },
          correctKey: idx === 0 ? 'c' : 'a',
        })),
      },
      teil2: {
        textTitle: 'Neue Wege für Pendler in der Region',
        textWithGaps: reportText,
        wordBank: letters15.map((key, idx) => ({ key, word: words15[idx] })),
        items: Array.from({ length: 10 }, (_, idx) => ({
          number: 31 + idx,
          correctKey: letters15[idx],
        })),
      },
    },
    hoerverstehen: {
      teil1: {
        items: [41, 42, 43, 44, 45].map((number, idx) => ({
          number,
          label: `Radiomeldung ${idx + 1}`,
          transcript: `${radioTranscript} Meldung ${idx + 1}.`,
          statement: `Die Bürgerämter sind donnerstags ab nächster Woche länger geöffnet (${number}).`,
          isTrue: idx % 2 === 0,
        })),
      },
      teil2: {
        contextTitle: 'Radio-Interview: Chancen der dualen Ausbildung heute',
        dialogue: interviewLines,
        statements: Array.from({ length: 10 }, (_, idx) => ({
          number: 46 + idx,
          statement: `Laut Dr. Brenner unterstützen viele Betriebe internationale Auszubildende gezielt beim Einstieg (${46 + idx}).`,
          isTrue: idx % 2 === 0,
        })),
      },
      teil3: {
        items: [56, 57, 58, 59, 60].map((number, idx) => ({
          number,
          label: `Durchsage ${idx + 1}`,
          transcript: `${announcementTranscript} Hinweis ${idx + 1}.`,
          statement: `Der Regionalexpress nach Köln fährt heute von Gleis vierzehn ab (${number}).`,
          isTrue: true,
        })),
      },
    },
  };
}

function makeRealisticStep3Chunk(): Record<string, unknown> {
  return {
    schreiben: {
      taskType: 'Formelle Beschwerde- und Anfrage-E-Mail',
      situation:
        'Sie haben sich vor drei Wochen bei einer Berufsakademie für einen berufsbezogenen Deutschkurs angemeldet und die Kursgebühr bereits überwiesen. Kurz vor Kursbeginn wurde der Kurs jedoch ohne vorherige Absprache auf den Vormittag verlegt, sodass Sie wegen Ihrer Arbeit nicht teilnehmen können.',
      promptText:
        'Schreiben Sie eine höfliche, aber bestimmte E-Mail an die Kursleitung der Akademie und gehen Sie auf alle vier Inhaltspunkte ein.',
      contentPoints: [
        'Schildern Sie kurz, warum Sie sich für diesen Abendkurs angemeldet haben.',
        'Erklären Sie, warum die Verlegung auf den Vormittag für Sie beruflich nicht möglich ist.',
        'Machen Sie einen konkreten Vorschlag für eine alternative Lösung (z. B. Online-Abendkurs).',
        'Fordern Sie für den Fall keiner passenden Alternative die Rückerstattung der Gebühr.',
      ],
      minWords: 150,
      modelAnswer: {
        salutation: 'Sehr geehrte Damen und Herren,',
        paragraphs: [
          'vor drei Wochen habe ich mich verbindlich für Ihren berufsbezogenen Deutschkurs auf dem Niveau B2 am Abend angemeldet und die vollständige Gebühr rechtzeitig überwiesen. Ich arbeite derzeit in Vollzeit im Gesundheitsbereich und möchte meine fachsprachliche Kommunikation für die Anerkennungsprüfung gezielt verbessern.',
          'Gestern erhielt ich überraschend die Mitteilung, dass der Kurs ab der kommenden Woche vormittags um neun Uhr stattfinden soll. Da meine Schicht im Krankenhaus täglich bereits um sieben Uhr beginnt, ist mir eine Teilnahme am Vormittag leider völlig unmöglich.',
          'Deshalb möchte ich Sie fragen, ob Sie mir einen Platz in einem parallelen Abendkurs oder in einem Live-Online-Kurs ab achtzehn Uhr anbieten können. Sollte es in diesem Monat keine geeignete Alternative geben, bitte ich um eine vollständige Rückerstattung der bereits gezahlten Kursgebühr bis Ende der nächsten Woche.',
        ],
        closing: 'Mit freundlichen Grüßen\nYoussef El Amrani',
      },
      rubric: [
        { criterion: 'Aufgabenbewältigung', maxPoints: 15, description: 'Alle vier Leitpunkte vollständig und nachvollziehbar behandelt.' },
        { criterion: 'Kommunikative Gestaltung', maxPoints: 15, description: 'Höflicher, formeller Ton und klare Absatzstruktur.' },
        { criterion: 'Formale Richtigkeit', maxPoints: 15, description: 'Sichere Grammatik, Konnektoren und treffender Wortschatz.' },
      ],
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Kurzvortrag & Rückfragen (Präsentation)',
        topicCardA: 'Berichten Sie über ein Praktikum oder einen Arbeitsplatz, der Sie besonders geprägt hat, und nennen Sie Vor- und Nachteile.',
        topicCardB: 'Stellen Sie eine Berufsgruppe vor, die in den nächsten Jahren besonders wichtig sein wird, und begründen Sie Ihre Wahl.',
        guidingQuestions: [
          'Welche konkreten Aufgaben gehörten zum Alltag?',
          'Welche sprachlichen und fachlichen Kompetenzen waren besonders hilfreich?',
          'Was würden Sie anderen Bewerberinnen und Bewerbern empfehlen?',
        ],
        samplePresentationA:
          'Ich möchte heute über mein dreimonatiges Praktikum in einer Rehabilitationsklinik berichten. Besonders beeindruckt hat mich die enge Zusammenarbeit zwischen Pflegekräften, Ärztinnen und Therapeuten, weil jeder Fall morgens gemeinsam besprochen wurde.',
      },
      teil2: {
        title: 'Teil 2: Diskussion über einen kurzen Zeitungsartikel',
        thesisTitle: 'Sollten alle Betriebe eine Vier-Tage-Woche testen?',
        impulseQuote:
          'Immer mehr Handwerks- und IT-Unternehmen erproben die Vier-Tage-Woche bei vollem Gehalt. Befürworter melden weniger Stress und mehr Bewerbungen, während Kritiker längere Arbeitstage und Lieferengpässe befürchten.',
        proArguments: [
          'Mehr Erholungszeit reduziert langfristig Stress und Krankheitsausfälle.',
          'Unternehmen werden für qualifizierte Bewerberinnen und Bewerber attraktiver.',
        ],
        contraArguments: [
          'In der Pflege und im Einzelhandel müssen Schichten rund um die Uhr abgedeckt werden.',
          'Zehn Stunden Arbeitszeit pro Tag können zu höherer Belastung führen.',
        ],
        sampleDialogue: [
          { speaker: 'Kandidat A', text: 'Ich finde das Modell der Vier-Tage-Woche sehr interessant, weil man einen ganzen zusätzlichen Tag für Familie oder Weiterbildung gewinnt.' },
          { speaker: 'Kandidat B', text: 'Das stimmt zwar für Büroberufe, aber wie soll das im Krankenhaus oder im Handwerk funktionieren, wenn Kunden täglich betreut werden müssen?' },
          { speaker: 'Kandidat A', text: 'Dort könnte man mit versetzten Teams arbeiten, sodass der Betrieb fünf Tage geöffnet bleibt, aber jeder Mitarbeitende nur vier Tage arbeitet.' },
          { speaker: 'Kandidat B', text: 'Das klingt nach einem vernünftigen Kompromiss, vorausgesetzt der Betrieb findet genügend Fachkräfte für die Übergaben.' },
        ],
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen',
        scenario:
          'Ihre Sprachschule möchte am kommenden Samstag einen Informationsnachmittag zum Thema „Erfolgreich bewerben in Deutschland“ für neue Kursteilnehmende organisieren. Planen Sie gemeinsam den Ablauf.',
        planningPoints: [
          'Wann und in welchem Raum soll die Veranstaltung stattfinden?',
          'Welche Gäste oder ehemaligen Auszubildenden sollten eingeladen werden?',
          'Welche praktischen Workshops (Lebenslauf, Vorstellungsgespräch) bieten wir an?',
          'Wer kümmert sich um Einladungen, Getränke und Unterlagen?',
        ],
        sampleDialogue: [
          { speaker: 'Kandidat A', text: 'Wollen wir den Infonachmittag am Samstag um vierzehn Uhr in der Aula starten, damit auch Berufstätige kommen können?' },
          { speaker: 'Kandidat B', text: 'Vierzehn Uhr ist ideal. Zuerst könnten zwei ehemalige Teilnehmende zwanzig Minuten lang über ihre Ausbildung berichten.' },
          { speaker: 'Kandidat A', text: 'Gute Idee! Danach richten wir zwei Stationen ein: eine für Lebenslauf-Checks und eine für kurze Probe-Interviews.' },
          { speaker: 'Kandidat B', text: 'Perfekt, ich übernehme das Plakat und die Anmeldung, und du bestellst Kaffee, Wasser und die Muster-Unterlagen.' },
        ],
      },
    },
  };
}

test('getOfficialExamSpec returns institute-specific titles and realistic totals across levels', () => {
  const telcB2 = getOfficialExamSpec('telc Deutsch', 'B2');
  assert.equal(telcB2.sprachbausteineTitle, 'Sprachbausteine');
  assert.equal(telcB2.totalPoints, 300);
  assert.equal(telcB2.passingPoints, 180);

  const goetheB1 = getOfficialExamSpec('Goethe-Zertifikat', 'B1');
  assert.equal(goetheB1.sprachbausteineTitle, 'Wortschatz & Strukturen');
  assert.ok(goetheB1.totalMinutes > 100);

  const osdC1 = getOfficialExamSpec('ÖSD', 'C1');
  assert.equal(osdC1.sprachbausteineTitle, 'Wortschatz & Strukturen');
  assert.equal(osdC1.level, 'C1');
  assert.equal(EXAM_INSTITUTES.length, 3);
});

test('pickRandomExamTopic avoids repeating current topic', () => {
  for (let i = 0; i < 15; i += 1) {
    const next = pickRandomExamTopic('Arbeit & Beruf');
    assert.notEqual(next.toLowerCase(), 'arbeit & beruf');
    assert.ok(next.length > 3);
  }
});

test('sanitizeDozentenExamPaper NEVER fabricates placeholder items for empty inputs', () => {
  const emptyExam = sanitizeDozentenExamPaper(
    {},
    { institute: 'telc Deutsch', level: 'B2', topic: 'Arbeit & Beruf' }
  );

  assert.equal(emptyExam.leseverstehen.teil1.headlines.length, 0);
  assert.equal(emptyExam.leseverstehen.teil1.texts.length, 0);
  assert.equal(emptyExam.leseverstehen.teil2.articleParagraphs.length, 0);
  assert.equal(emptyExam.leseverstehen.teil2.questions.length, 0);
  assert.equal(emptyExam.leseverstehen.teil3.ads.length, 0);
  assert.equal(emptyExam.leseverstehen.teil3.situations.length, 0);
  assert.equal(emptyExam.sprachbausteine.teil1.items.length, 0);
  assert.equal(emptyExam.sprachbausteine.teil2.wordBank.length, 0);
  assert.equal(emptyExam.sprachbausteine.teil2.items.length, 0);
  assert.equal(emptyExam.hoerverstehen.teil1.items.length, 0);
  assert.equal(emptyExam.hoerverstehen.teil2.statements.length, 0);
  assert.equal(emptyExam.hoerverstehen.teil3.items.length, 0);
  assert.equal(emptyExam.schreiben.contentPoints.length, 0);
  assert.equal(extractExamAnswerKey(emptyExam).length, 0);
});

test('sanitizeDozentenExamPaper preserves full 60-item real exam structure and answer key', () => {
  const fullRaw = {
    ...makeRealisticStep1Chunk(),
    ...makeRealisticStep2Chunk(),
    ...makeRealisticStep3Chunk(),
  };

  const exam = sanitizeDozentenExamPaper(fullRaw, {
    institute: 'telc Deutsch',
    level: 'B2',
    topic: 'Arbeit & Beruf',
  });

  assert.equal(exam.leseverstehen.teil1.headlines.length, 10);
  assert.equal(exam.leseverstehen.teil1.texts.length, 5);
  assert.equal(exam.leseverstehen.teil2.questions.length, 5);
  assert.equal(exam.leseverstehen.teil3.ads.length, 12);
  assert.equal(exam.leseverstehen.teil3.situations.length, 10);
  assert.equal(exam.sprachbausteine.teil1.items.length, 10);
  assert.equal(exam.sprachbausteine.teil2.wordBank.length, 15);
  assert.equal(exam.sprachbausteine.teil2.items.length, 10);
  assert.equal(exam.hoerverstehen.teil1.items.length, 5);
  assert.equal(exam.hoerverstehen.teil2.statements.length, 10);
  assert.equal(exam.hoerverstehen.teil3.items.length, 5);
  assert.equal(exam.schreiben.contentPoints.length, 4);

  const keys = extractExamAnswerKey(exam);
  assert.equal(keys.length, 60);
  assert.equal(keys[0].number, 1);
  assert.equal(keys[0].answer, 'b');
  assert.equal(keys[5].number, 6);
  assert.equal(keys[5].answer, 'b');
  assert.equal(keys[40].number, 41);
  assert.equal(keys[40].answer, 'R');
  assert.equal(keys[59].number, 60);
});

test('isPlaceholderExamText and validateExamChunkRealContent reject placeholders and accept real exam chunks', () => {
  assert.equal(isPlaceholderExamText('Überschrift A zum Thema Arbeit'), true);
  assert.equal(isPlaceholderExamText('Meldung 1 zum Themenbereich Beruf'), true);
  assert.equal(isPlaceholderExamText('Anzeige A'), true);
  assert.equal(isPlaceholderExamText('Kurzmeldung 2 zum Thema Umwelt'), true);
  assert.equal(isPlaceholderExamText('Situation 11 im Themenfeld Freizeit'), true);
  assert.equal(isPlaceholderExamText('Text 01'), true);
  assert.equal(isPlaceholderExamText('Liebe Freunde, [21] ... [22]'), true);
  assert.equal(isPlaceholderExamText('Neues Schwimmbad öffnet im Stadtzentrum'), false);
  assert.equal(isPlaceholderExamText('Sportverein sucht ehrenamtliche Trainer'), false);

  const s1Real = makeRealisticStep1Chunk();
  const s2Real = makeRealisticStep2Chunk();
  const s3Real = makeRealisticStep3Chunk();

  assert.equal(validateExamChunkRealContent(1, s1Real, 'B2').valid, true);
  assert.equal(validateExamChunkRealContent(2, s2Real, 'B2').valid, true);
  assert.equal(validateExamChunkRealContent(3, s3Real, 'B2').valid, true);

  assert.equal(
    validateExamChunkRealContent(
      1,
      {
        leseverstehen: {
          teil1: {
            headlines: [{ key: 'a', text: 'Überschrift A zum Thema Arbeit' }],
            texts: [{ number: 1, text: 'Meldung 1 zum Themenbereich Arbeit', correctHeadline: 'a' }],
          },
        },
      },
      'B2'
    ).valid,
    false
  );
  assert.equal(validateExamChunkRealContent(2, {}, 'B2').valid, false);
  assert.equal(validateExamChunkRealContent(3, {}, 'B2').valid, false);
});

test('buildListeningSpeechQueue generates playable segments for each part and all parts', () => {
  const exam = sanitizeDozentenExamPaper(makeRealisticStep2Chunk(), {
    institute: 'Goethe-Zertifikat',
    level: 'B1',
    topic: 'Umwelt & Klima',
  });

  const t1 = buildListeningSpeechQueue(exam, 'teil1');
  const t2 = buildListeningSpeechQueue(exam, 'teil2');
  const t3 = buildListeningSpeechQueue(exam, 'teil3');
  const all = buildListeningSpeechQueue(exam, 'all');

  assert.equal(t1.length, 6); // intro + 5 items
  assert.ok(t2.length >= 7); // intro + 6 dialogue lines
  assert.equal(t3.length, 6); // intro + 5 items
  assert.equal(all.length, t1.length + t2.length + t3.length);
});

test('A4 Print HTML strictly separates Student Booklet (no transcripts/solutions) from Teacher Booklet', () => {
  const exam = sanitizeDozentenExamPaper(
    {
      ...makeRealisticStep1Chunk(),
      hoerverstehen: {
        teil1: {
          items: [
            {
              number: 41,
              label: 'Radiomeldung 1',
              transcript: 'NUR_FUER_PRUEFER_TRANSKRIPT_999',
              statement: 'Sichtbare Schüleraussage 41',
              isTrue: true,
            },
          ],
        },
      },
      schreiben: {
        modelAnswer: {
          salutation: 'Sehr geehrte Damen und Herren,',
          paragraphs: ['NUR_FUER_DOZENTEN_MUSTERBRIEF_888'],
          closing: 'Mit freundlichen Grüßen',
        },
      },
    },
    { institute: 'telc Deutsch', level: 'B2', topic: 'Digitalisierung' }
  );

  const studentHtml = buildDozentenExamA4PrintHtml(exam, 'student');
  assert.ok(studentHtml.includes('Offizieller Antwortbogen'));
  assert.ok(studentHtml.includes('Sichtbare Schüleraussage 41'));
  assert.ok(!studentHtml.includes('NUR_FUER_PRUEFER_TRANSKRIPT_999'));
  assert.ok(!studentHtml.includes('NUR_FUER_DOZENTEN_MUSTERBRIEF_888'));

  const teacherHtml = buildDozentenExamA4PrintHtml(exam, 'teacher');
  assert.ok(teacherHtml.includes('Lösungsschlüssel'));
  assert.ok(teacherHtml.includes('NUR_FUER_PRUEFER_TRANSKRIPT_999'));
  assert.ok(teacherHtml.includes('NUR_FUER_DOZENTEN_MUSTERBRIEF_888'));
});

test('JSON backup serialization and parsing round-trips saved exams accurately', () => {
  const exam = sanitizeDozentenExamPaper(
    {
      ...makeRealisticStep1Chunk(),
      ...makeRealisticStep2Chunk(),
      ...makeRealisticStep3Chunk(),
    },
    { id: 'exam-test-1', institute: 'ÖSD', level: 'B1', topic: 'Gesundheit' }
  );
  const json = serializeExamBackupJson([exam]);
  const restored = parseExamBackupJson(json);
  assert.equal(restored.length, 1);
  assert.equal(restored[0].id, 'exam-test-1');
  assert.equal(restored[0].institute, 'ÖSD');
  assert.equal(restored[0].topic, 'Gesundheit');
  assert.equal(extractExamAnswerKey(restored[0]).length, 60);
});

test('mergeExamChunkIntoPaper progressively merges Step 1 -> Step 2 -> Step 3 while preserving exam ID and without placeholders', () => {
  const meta = { institute: 'telc Deutsch' as const, level: 'B2' as const, topic: 'Digitalisierung' };

  const afterStep1 = mergeExamChunkIntoPaper(null, 1, makeRealisticStep1Chunk(), meta);
  assert.equal(afterStep1.loadedParts?.part1, true);
  assert.equal(afterStep1.loadedParts?.part2, false);
  assert.equal(afterStep1.loadedParts?.part3, false);
  assert.equal(afterStep1.leseverstehen.teil1.headlines.length, 10);
  assert.equal(afterStep1.sprachbausteine.teil1.items.length, 0);

  const afterStep2 = mergeExamChunkIntoPaper(afterStep1, 2, makeRealisticStep2Chunk(), meta);
  assert.equal(afterStep2.id, afterStep1.id);
  assert.equal(afterStep2.loadedParts?.part1, true);
  assert.equal(afterStep2.loadedParts?.part2, true);
  assert.equal(afterStep2.loadedParts?.part3, false);
  assert.equal(afterStep2.leseverstehen.teil1.headlines.length, 10);
  assert.equal(afterStep2.sprachbausteine.teil1.items.length, 10);
  assert.equal(afterStep2.hoerverstehen.teil1.items.length, 5);

  const afterStep3 = mergeExamChunkIntoPaper(afterStep2, 3, makeRealisticStep3Chunk(), meta);
  assert.equal(afterStep3.id, afterStep1.id);
  assert.equal(afterStep3.loadedParts?.part1, true);
  assert.equal(afterStep3.loadedParts?.part2, true);
  assert.equal(afterStep3.loadedParts?.part3, true);
  assert.equal(afterStep3.schreiben.contentPoints.length, 4);
  assert.equal(afterStep3.sprechen.teil2.sampleDialogue.length, 4);
  assert.equal(extractExamAnswerKey(afterStep3).length, 60);
});

test('isRetryableNetworkError, formatExamDiagnosticError, and prompts enforce real content without VITE_GEMINI_API_KEY', () => {
  assert.equal(
    isRetryableNetworkError(new TypeError('NetworkError when attempting to fetch resource.')),
    true
  );
  assert.equal(isRetryableNetworkError(new Error('Failed to fetch')), true);
  assert.equal(isRetryableNetworkError(null, 503), true);
  assert.equal(isRetryableNetworkError(null, 401), false);

  const missingKeyMsg = formatExamDiagnosticError({
    step: 1,
    errorCode: 'MISSING_API_KEY',
  });
  assert.ok(!missingKeyMsg.includes('VITE_GEMINI_API_KEY'));
  assert.ok(missingKeyMsg.includes('GEMINI_API_KEY'));
  assert.ok(!missingKeyMsg.includes('NetworkError'));

  const invalidKeyMsg = formatExamDiagnosticError({
    step: 1,
    errorCode: 'INVALID_API_KEY',
  });
  assert.ok(!invalidKeyMsg.includes('VITE_GEMINI_API_KEY'));
  assert.ok(invalidKeyMsg.includes('GEMINI_API_KEY'));

  const retryMsg = formatExamDiagnosticError({
    step: 2,
    retriesAttempted: 2,
  });
  assert.ok(retryMsg.includes('Schritt 2/3'));
  assert.ok(!retryMsg.includes('VITE_GEMINI_API_KEY'));

  const spec = getOfficialExamSpec('telc Deutsch', 'B2');
  const p1 = buildExamStep1ReadingPrompt('telc Deutsch', 'B2', 'Arbeit', spec);
  const p2 = buildExamStep2SprachbausteineListeningPrompt('telc Deutsch', 'B2', 'Arbeit', spec);
  const p3 = buildExamStep3WritingSpeakingPrompt('telc Deutsch', 'B2', 'Arbeit', spec);

  assert.ok(p1.includes('LESEVERSTEHEN'));
  assert.ok(p1.includes('PLATZHALTER'));
  assert.ok(p2.includes('HÖRVERSTEHEN'));
  assert.ok(p2.includes('PLATZHALTER'));
  assert.ok(p3.includes('SCHRIFTLICHER AUSDRUCK'));
  assert.ok(p3.includes('PLATZHALTER'));

  assert.ok(getExamStepDescriptor(1).label.includes('Schritt 1/3'));
  assert.ok(getExamStepDescriptor(2, 'Sprachbausteine').label.includes('Schritt 2/3'));
  assert.ok(getExamStepDescriptor(3).label.includes('Schritt 3/3'));
});

test('custom sourceText is embedded into all 3 prompts and technicalError is always surfaced', () => {
  const spec = getOfficialExamSpec('telc Deutsch', 'B1');
  const customArticle =
    'In Köln eröffnet nächste Woche ein neues Ausbildungszentrum für Pflegekräfte aus Marokko. Über 120 Bewerberinnen und Bewerber nehmen am kostenlosen Sprach- und Praxisprogramm teil.';

  const p1With = buildExamStep1ReadingPrompt('telc Deutsch', 'B1', 'Pflege', spec, customArticle);
  const p2With = buildExamStep2SprachbausteineListeningPrompt('telc Deutsch', 'B1', 'Pflege', spec, customArticle);
  const p3With = buildExamStep3WritingSpeakingPrompt('telc Deutsch', 'B1', 'Pflege', spec, customArticle);

  assert.ok(p1With.includes(customArticle));
  assert.ok(p1With.includes('NICHT VERFÄLSCHEN'));
  assert.ok(p2With.includes(customArticle));
  assert.ok(p3With.includes(customArticle));

  const p1Without = buildExamStep1ReadingPrompt('telc Deutsch', 'B1', 'Pflege', spec, '');
  assert.ok(!p1Without.includes('EIGENER AUSGANGSTEXT'));

  const techErrMsg = formatExamDiagnosticError({
    step: 1,
    httpStatus: 502,
    technicalError: 'TypeError: Failed to fetch upstream socket',
  });
  assert.ok(techErrMsg.includes('TypeError: Failed to fetch upstream socket'));
});

