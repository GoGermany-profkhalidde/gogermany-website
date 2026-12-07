import rawKomplettJson from '../gogermany_telc_a1_a2_b1_komplett.json';
import type {
  TelcA1OfficialExam,
  TelcA2OfficialExam,
  TelcB1OfficialExam,
  TelcB1AdKey,
  TelcB1WordBankKey,
  TelcTranscriptLine,
} from '../../types/telcLevels';

function splitTranscriptLines(raw: string, fallbackSpeaker: string): TelcTranscriptLine[] {
  const parts = raw
    .split(/\s+[–-]\s+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) return [{ speaker: fallbackSpeaker, text: raw }];
  return parts.map((segment) => {
    const colonIdx = segment.indexOf(':');
    if (colonIdx > 0 && colonIdx < 28) {
      return {
        speaker: segment.slice(0, colonIdx).trim(),
        text: segment.slice(colonIdx + 1).trim(),
      };
    }
    return { speaker: fallbackSpeaker, text: segment };
  });
}

function parseUrlAndBody(raw: string): { url: string; title: string; body: string } {
  const split = raw.split(/\s+[–-]\s+/);
  const url = (split[0] || 'www.anzeige.de').trim();
  const body = (split.slice(1).join(' – ') || raw).trim();
  const title = url.replace(/^www\./i, '').replace(/\.de$/i, '').replace(/-/g, ' ');
  return {
    url,
    title: title.charAt(0).toUpperCase() + title.slice(1),
    body,
  };
}

function buildAcceptedValues(solution: string): string[] {
  const base = solution.trim();
  const variants = new Set<string>([base, base.toLowerCase()]);
  if (base.includes(',')) {
    const [last, first] = base.split(',').map((s) => s.trim());
    if (last && first) {
      variants.add(`${first} ${last}`);
      variants.add(`${last} ${first}`);
    }
  }
  if (base.toLowerCase() === 'bar') {
    variants.add('barzahlung');
    variants.add('in bar');
  }
  return Array.from(variants);
}

/* ============================================================================
 * 1) IMPORTED TELC A1 FROM gogermany_telc_a1_a2_b1_komplett.json
 * ========================================================================== */
function adaptUploadedTelcA1(): TelcA1OfficialExam {
  const src = rawKomplettJson.A1[0];

  const t1Transcript: TelcTranscriptLine[] = [
    ...src.hoeren.teil1.flatMap((q) =>
      splitTranscriptLines(q.transcript, `Gespräch ${q.id}`).map((line, i) => ({
        speaker: i === 0 ? `Gespräch ${q.id} (${line.speaker})` : line.speaker,
        text: line.text,
      }))
    ),
    {
      speaker: 'Gespräch 4 (Kellner)',
      text: 'Guten Tag! Möchten Sie einen Kaffee oder einen Tee? – Gast: Einen großen Kaffee mit Milch, bitte, und ein Stück Apfelkuchen.',
    },
    {
      speaker: 'Gespräch 5 (Nachbarin)',
      text: 'Hallo Herr Karimi, wohnen Sie hier im zweiten Stock? – Mann: Nein, meine Wohnung ist im dritten Stock, links neben dem Aufzug.',
    },
    {
      speaker: 'Gespräch 6 (Mutter)',
      text: 'Wann fängt das Fußballspiel von Jonas am Samstag an? – Vater: Um halb elf auf dem Sportplatz an der Schule.',
    },
  ];

  const t1Items = [
    ...src.hoeren.teil1.map((q) => ({
      number: q.id,
      prompt: q.question,
      options: q.options as { a: string; b: string; c: string },
      correctKey: q.solution as 'a' | 'b' | 'c',
      explanationDe: `Im Hörtext wird klar genannt: ${q.options[q.solution as 'a' | 'b' | 'c']}`,
    })),
    {
      number: 4,
      prompt: 'Was bestellt der Gast im Café?',
      options: { a: 'Einen Tee und ein Brötchen.', b: 'Einen Kaffee mit Milch und Apfelkuchen.', c: 'Nur ein Glas Wasser.' },
      correctKey: 'b' as const,
      explanationDe: 'Der Gast bestellt einen großen Kaffee mit Milch und ein Stück Apfelkuchen.',
    },
    {
      number: 5,
      prompt: 'In welchem Stock wohnt Herr Karimi?',
      options: { a: 'Im Erdgeschoss.', b: 'Im zweiten Stock.', c: 'Im dritten Stock.' },
      correctKey: 'c' as const,
      explanationDe: 'Er sagt, seine Wohnung ist im dritten Stock links neben dem Aufzug.',
    },
    {
      number: 6,
      prompt: 'Wann beginnt das Fußballspiel am Samstag?',
      options: { a: 'Um 10:30 Uhr.', b: 'Um 11:30 Uhr.', c: 'Um 14:30 Uhr.' },
      correctKey: 'a' as const,
      explanationDe: '„Um halb elf“ bedeutet 10:30 Uhr.',
    },
  ];

  const t2Transcript: TelcTranscriptLine[] = [
    ...src.hoeren.teil2.map((q) => ({ speaker: `Durchsage ${q.id}`, text: q.transcript })),
    {
      speaker: 'Durchsage 9',
      text: 'Achtung am Flughafen Frankfurt: Passagierin Frau Salma Rahimi, bitte kommen Sie sofort zum Flugsteig B14. Ihr Flug nach München schließt in fünf Minuten.',
    },
    {
      speaker: 'Durchsage 10',
      text: 'Liebe Gäste im Schwimmbad: Die Cafeteria im ersten Stock hat heute noch bis 19:30 Uhr geöffnet. Warme Speisen gibt es bis 19 Uhr.',
    },
  ];

  const t2Items = [
    ...src.hoeren.teil2.map((q) => ({
      number: q.id,
      statement: q.statement,
      correctKey: (q.solution ? 'richtig' : 'falsch') as 'richtig' | 'falsch',
      explanationDe: q.transcript,
    })),
    {
      number: 9,
      statement: 'Frau Salma Rahimi soll zum Flugsteig B14 gehen.',
      correctKey: 'richtig' as const,
      explanationDe: 'In der Durchsage wird Frau Rahimi direkt zu Flugsteig B14 gebeten.',
    },
    {
      number: 10,
      statement: 'In der Cafeteria kann man um 20 Uhr noch warm essen.',
      correctKey: 'falsch' as const,
      explanationDe: 'Warme Speisen gibt es nur bis 19 Uhr und die Cafeteria schließt um 19:30 Uhr.',
    },
  ];

  const t3Transcript: TelcTranscriptLine[] = [
    ...src.hoeren.teil3.map((q) => ({ speaker: `Nachricht ${q.id}`, text: q.transcript })),
    {
      speaker: 'Nachricht 12',
      text: 'Guten Tag, hier ist die Zahnarztpraxis Dr. Klein. Ihr Termin am Dienstag um 11 Uhr muss leider verschoben werden. Passt Ihnen Mittwoch um 15 Uhr? Bitte rufen Sie uns zurück.',
    },
    {
      speaker: 'Nachricht 13',
      text: 'Hi Karim, hier ist Lukas. Ich bin schon am Bahnhof, aber mein Zug hat 20 Minuten Verspätung. Warte bitte nicht draußen in der Kälte, geh schon mal in die Bäckerei!',
    },
    {
      speaker: 'Nachricht 14',
      text: 'Hallo Frau Benali, hier spricht das Fundbüro. Ihr schwarzer Rucksack wurde im Bus Linie 12 gefunden. Sie können ihn morgen zwischen 9 und 16 Uhr mit Ihrem Ausweis abholen.',
    },
    {
      speaker: 'Nachricht 15',
      text: 'Hallo Oma, hier ist Lena! Wir fahren am Sonntag mit dem Auto zu dir und bringen frische Erdbeeren vom Markt mit. Wir sind gegen 13 Uhr da.',
    },
  ];

  const t3Items = [
    ...src.hoeren.teil3.map((q) => ({
      number: q.id,
      prompt: q.question,
      options: q.options as { a: string; b: string; c: string },
      correctKey: q.solution as 'a' | 'b' | 'c',
      explanationDe: `Lösung aus der Nachricht: ${q.options[q.solution as 'a' | 'b' | 'c']}`,
    })),
    {
      number: 12,
      prompt: 'Welchen neuen Termin schlägt die Praxis Dr. Klein vor?',
      options: { a: 'Dienstag um 11 Uhr.', b: 'Mittwoch um 15 Uhr.', c: 'Donnerstag um 15 Uhr.' },
      correctKey: 'b' as const,
      explanationDe: 'Die Praxis fragt nach Mittwoch um 15 Uhr.',
    },
    {
      number: 13,
      prompt: 'Wo soll Karim auf Lukas warten?',
      options: { a: 'In der Bäckerei.', b: 'Vor dem Bahnhof.', c: 'Auf Gleis 3.' },
      correctKey: 'a' as const,
      explanationDe: 'Lukas bittet Karim, wegen der Kälte in die Bäckerei zu gehen.',
    },
    {
      number: 14,
      prompt: 'Was muss Frau Benali beim Fundbüro mitbringen?',
      options: { a: 'Ein Busticket.', b: 'Ihren Ausweis.', c: 'Zehn Euro Gebühr.' },
      correctKey: 'b' as const,
      explanationDe: 'Der Rucksack kann mit dem Ausweis abgeholt werden.',
    },
    {
      number: 15,
      prompt: 'Was bringt Lena am Sonntag mit?',
      options: { a: 'Einen Blumenstrauß.', b: 'Kaffee und Kuchen.', c: 'Frische Erdbeeren.' },
      correctKey: 'c' as const,
      explanationDe: 'Lena sagt: „und bringen frische Erdbeeren vom Markt mit.“',
    },
  ];

  const lesenT1Texts = [
    {
      id: 'mail-1',
      title: src.lesen.teil1.texts[0].title,
      body: src.lesen.teil1.texts[0].content,
    },
    {
      id: 'mail-2',
      title: 'Nachricht von Frau Weber (Sprachschule)',
      body: 'Liebe Kursteilnehmerinnen und Kursteilnehmer, nächste Woche am Mittwoch machen wir einen Ausflug ins Stadtmuseum. Wir treffen uns um 9:30 Uhr vor dem Haupteingang der Schule. Der Eintritt ist für alle Schüler kostenlos. Bitte bringen Sie einen Stift und ein kleines Heft mit. Bis Mittwoch, Ihre Lehrerin Frau Weber',
    },
  ];

  const lesenT1Items = [
    {
      number: 16,
      statement: src.lesen.teil1.questions[0].statement,
      correctKey: (src.lesen.teil1.questions[0].solution ? 'richtig' : 'falsch') as 'richtig' | 'falsch',
      explanationDe: 'Lukas feiert bei sich zu Hause in der Bahnhofstraße 14, nicht im Restaurant.',
    },
    {
      number: 17,
      statement: src.lesen.teil1.questions[1].statement,
      correctKey: (src.lesen.teil1.questions[1].solution ? 'richtig' : 'falsch') as 'richtig' | 'falsch',
      explanationDe: 'Lukas schreibt ausdrücklich: „Bitte bring nichts mit, komm einfach vorbei!“',
    },
    {
      number: 18,
      statement: 'Die Party von Lukas beginnt am Samstag um 19 Uhr.',
      correctKey: 'richtig' as const,
      explanationDe: 'In der E-Mail steht: „Wir fangen um 19 Uhr an.“',
    },
    {
      number: 19,
      statement: 'Für das Stadtmuseum müssen die Schüler 8 Euro Eintritt zahlen.',
      correctKey: 'falsch' as const,
      explanationDe: 'Frau Weber schreibt: „Der Eintritt ist für alle Schüler kostenlos.“',
    },
    {
      number: 20,
      statement: 'Die Klasse trifft sich am Mittwoch um 9:30 Uhr vor der Schule.',
      correctKey: 'richtig' as const,
      explanationDe: 'Treffpunkt ist um 9:30 Uhr vor dem Haupteingang der Schule.',
    },
  ];

  const lesenT2Items = [
    ...src.lesen.teil2.map((item, idx) => ({
      number: 21 + idx,
      situation: item.situation,
      adA: parseUrlAndBody(item.optionA),
      adB: parseUrlAndBody(item.optionB),
      correctKey: item.solution as 'a' | 'b',
      explanationDe: `Anzeige ${item.solution.toUpperCase()} passt genau zur gesuchten Situation.`,
    })),
    {
      number: 23,
      situation: 'Sie möchten am Abend online Deutsch für Anfänger lernen.',
      adA: {
        url: 'www.deutsch-abend-online.de',
        title: 'Deutsch Abend Online',
        body: 'Live-Kurse A1 & A2 montags und mittwochs 19:00–20:30 Uhr bequem von zu Hause.',
      },
      adB: {
        url: 'www.b2-beruf-muenchen.de',
        title: 'B2 Beruf München',
        body: 'Präsenzkurs B2 Medizin in München-Schwabing, vormittags 8:30–12:30 Uhr.',
      },
      correctKey: 'a' as const,
      explanationDe: 'Anzeige A bietet abends Online-Kurse für A1-Anfänger an.',
    },
    {
      number: 24,
      situation: 'Ihr Fahrrad hat einen Platten und braucht schnell eine Reparatur.',
      adA: {
        url: 'www.radtouren-rhein.de',
        title: 'Radtouren Rhein',
        body: 'Geführte Wochenendtouren am Rhein inklusive Hotelübernachtung und Frühstück.',
      },
      adB: {
        url: 'www.fahrrad-doktor-frankfurt.de',
        title: 'Fahrrad Doktor Frankfurt',
        body: 'Reifenwechsel und Bremsen-Service am selben Tag – auch ohne Termin!',
      },
      correctKey: 'b' as const,
      explanationDe: 'Anzeige B bietet schnellen Reifenwechsel am selben Tag.',
    },
    {
      number: 25,
      situation: 'Sie möchten für Ihre Mutter zum Geburtstag frische Blumen nach Hause liefern lassen.',
      adA: {
        url: 'www.blumen-express24.de',
        title: 'Blumen Express 24',
        body: 'Frische Rosen, Tulpen & Geburtstagssträuße – Wunschlieferung direkt an die Haustür.',
      },
      adB: {
        url: 'www.gartencenter-nord.de',
        title: 'Gartencenter Nord',
        body: 'Blumenerde, Rasenmäher und Gartenmöbel zum Selbstabholen am Stadtrand.',
      },
      correctKey: 'a' as const,
      explanationDe: 'Nur Anzeige A liefert frische Blumensträuße direkt nach Hause.',
    },
  ];

  const lesenT3Items = [
    ...src.lesen.teil3.map((item, idx) => ({
      number: 26 + idx,
      contextTitle: `Schild ${idx + 1}`,
      contextText: item.sign,
      statement: item.statement,
      correctKey: (item.solution ? 'richtig' : 'falsch') as 'richtig' | 'falsch',
      explanationDe: item.sign,
    })),
    {
      number: 28,
      contextTitle: 'An der Bäckereitür',
      contextText: 'Bäckerei Sonnenschein: Wegen Betriebsurlaub vom 10. bis 16. August geschlossen. Ab dem 17. August sind wir ab 6:30 Uhr wieder da!',
      statement: 'Am 12. August kann man in der Bäckerei Brötchen kaufen.',
      correctKey: 'falsch' as const,
      explanationDe: 'Vom 10. bis 16. August hat die Bäckerei geschlossen.',
    },
    {
      number: 29,
      contextTitle: 'Im Bus',
      contextText: 'Bitte beachten: Fahrkarten können ab sofort nur noch bargeldlos mit EC-Karte oder per Handy-App gekauft werden.',
      statement: 'Im Bus kann man das Ticket nicht mit Bargeld bezahlen.',
      correctKey: 'richtig' as const,
      explanationDe: 'Auf dem Schild steht „nur noch bargeldlos mit EC-Karte oder per Handy-App“.',
    },
    {
      number: 30,
      contextTitle: 'An der Arztpraxis',
      contextText: 'Praxis Dr. Hoffmann – Offene Sprechstunde ohne Termin: Mo & Do 8:00–10:00 Uhr. Nachmittags nur mit Termin.',
      statement: 'Am Montagmorgen um 8:30 Uhr darf man ohne Termin zum Arzt kommen.',
      correctKey: 'richtig' as const,
      explanationDe: 'Montags von 8:00 bis 10:00 Uhr ist offene Sprechstunde ohne Termin.',
    },
  ];

  return {
    id: src.id,
    level: 'A1',
    examNumber: 1,
    label: src.title,
    themeDe: 'Offizielles GoGermany-Paket · Alltag, Frankfurt & Freizeit',
    themeAr: 'الاختبار الرسمي المدمج · الحياة اليومية وفرانكفورت وأوقات الفراغ',
    isFreeForGuests: true,
    sourceBadge: 'Offizielles JSON-Paket',
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören sechs kurze Alltagsgespräche (1–6). Wählen Sie jeweils die richtige Lösung (a, b oder c).',
        transcript: t1Transcript,
        items: t1Items,
      },
      teil2: {
        instructionDe: 'Sie hören vier Durchsagen (7–10). Entscheiden Sie: Richtig oder Falsch?',
        transcript: t2Transcript,
        items: t2Items,
      },
      teil3: {
        instructionDe: 'Sie hören fünf Telefonnachrichten (11–15). Wählen Sie die richtige Antwort (a, b oder c).',
        transcript: t3Transcript,
        items: t3Items,
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die beiden kurzen Nachrichten und entscheiden Sie für die Aussagen 16–20: Richtig oder Falsch?',
        texts: lesenT1Texts,
        items: lesenT1Items,
      },
      teil2: {
        instructionDe: 'Lesen Sie die fünf Situationen (21–25) und wählen Sie jeweils die passende Internetanzeige (a oder b).',
        items: lesenT2Items,
      },
      teil3: {
        instructionDe: 'Lesen Sie die fünf Schilder (26–30) und entscheiden Sie: Richtig oder Falsch?',
        items: lesenT3Items,
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Helfen Sie Ihrem Freund Youssef Benali und ergänzen Sie die 5 fehlenden Angaben im Kursformular.',
        formTitle: 'Anmeldung zum Deutschkurs (Frankfurt)',
        contextText: src.schreiben.teil1.instruction,
        gaps: src.schreiben.teil1.fields.map((f, idx) => ({
          number: idx + 1,
          label: f.label,
          placeholder: f.label,
          acceptedAnswers: buildAcceptedValues(f.solution),
          displayAnswer: f.solution,
          explanationDe: `Korrekte Angabe aus dem Text: ${f.solution}`,
        })),
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze E-Mail (ca. 30 Wörter) zu allen drei Punkten. Vergessen Sie Anrede und Gruß nicht.',
        situation: src.schreiben.teil2.prompt,
        leitpunkte: [
          'Wann kommen Sie am Samstag an?',
          'Was bringen Sie mit?',
          'Fragen Sie nach dem Weg vom Bahnhof.',
        ],
        minWords: 28,
        redemittel: [
          'Liebe Julia,',
          'ich komme am Samstag um ... Uhr mit dem Zug an.',
          'Ich bringe ... mit.',
          'Wie komme ich vom Bahnhof zu deiner Wohnung?',
          'Viele Grüße',
        ],
        modelSolution: src.schreiben.teil2.sampleSolution,
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Sich vorstellen, buchstabieren & Telefonnummer (~3 Min.)',
        instructionDe: src.sprechen.teil1,
        keywords: ['Name', 'Alter', 'Land', 'Wohnort', 'Sprachen', 'Beruf', 'Hobbys'],
        spellWord: 'BENALI',
        phoneNumber: '0176 48 92 31 05',
        sampleIntro:
          'Guten Tag! Ich heiße Nadia Benali. Ich bin 24 Jahre alt und komme aus Marokko. Jetzt wohne ich in Frankfurt. Ich spreche Arabisch, Französisch und ein bisschen Deutsch. Ich bin Krankenschwester und meine Hobbys sind Kochen und Lesen.',
      },
      teil2: {
        title: 'Teil 2: Wortkarten – Fragen stellen & antworten (~6 Min.)',
        instructionDe: 'Ziehen Sie Wortkarten, stellen Sie Ihrem Partner Fragen und antworten Sie kurz.',
        themeLabel: 'Einkaufen, Freizeit & Essen',
        wordCards: src.sprechen.teil2.map((card) => {
          const word = card.split(':').pop()?.replace('?', '').trim() || card;
          return {
            word: card,
            sampleQuestion: `Entschuldigung, was machst du zum Thema „${word}“?`,
            sampleAnswer: `Zum Thema ${word}: Ich gehe gern am Samstag einkaufen und koche abends frisch.`,
          };
        }),
      },
      teil3: {
        title: 'Teil 3: Bildkarten – Bitten formulieren & reagieren (~6 Min.)',
        instructionDe: 'Formulieren Sie eine höfliche Bitte zu jeder Bildkarte und reagieren Sie auf die Bitte Ihres Partners.',
        pictureCards: [
          {
            cardLabel: 'Glas Wasser / Apfel',
            iconCue: '🥛',
            sampleRequest: 'Bitte geben Sie mir ein Glas Wasser!',
            sampleReaction: 'Ja, sehr gern! Hier ist Ihr Wasser.',
          },
          {
            cardLabel: 'Stift',
            iconCue: '🖊️',
            sampleRequest: 'Können Sie mir bitte einen Stift leihen?',
            sampleReaction: 'Natürlich, hier bitte schön!',
          },
          {
            cardLabel: 'Fenster',
            iconCue: '🪟',
            sampleRequest: 'Könnten Sie bitte das Fenster öffnen? Es ist warm hier.',
            sampleReaction: 'Gern, ich mache es sofort auf.',
          },
          {
            cardLabel: 'Buch / Wörterbuch',
            iconCue: '📘',
            sampleRequest: 'Darf ich bitte kurz dein Wörterbuch benutzen?',
            sampleReaction: 'Ja klar, nimm es ruhig!',
          },
        ],
      },
    },
  };
}

/* ============================================================================
 * 2) IMPORTED TELC A2 FROM gogermany_telc_a1_a2_b1_komplett.json
 * ========================================================================== */
function adaptUploadedTelcA2(): TelcA2OfficialExam {
  const src = rawKomplettJson.A2[0];

  const h1Transcript: TelcTranscriptLine[] = [
    ...src.hoeren.teil1.map((q) => ({ speaker: `Ansage ${q.id}`, text: q.transcript })),
    {
      speaker: 'Ansage 3',
      text: 'Liebe Fahrgäste, der Regionalexpress nach Hannover hat heute wegen einer Baustelle 15 Minuten Verspätung und fährt erst um 11:45 Uhr ab.',
    },
    {
      speaker: 'Ansage 4',
      text: 'Kundendurchsage im Kaufhaus Sonnenschein: Unser Café im dritten Obergeschoss bietet heute bis 16 Uhr Kaffee und ein Stück Erdbeerkuchen für nur 4,50 Euro an.',
    },
    {
      speaker: 'Ansage 5',
      text: 'Hallo Amina, hier ist der Fahrradladen am Markt. Dein E-Bike ist fertig repariert. Du kannst es heute noch bis 18 Uhr oder morgen früh ab 9 Uhr abholen.',
    },
  ];

  const h1Items = [
    ...src.hoeren.teil1.map((q) => ({
      number: q.id,
      prompt: q.question,
      options: q.options as { a: string; b: string; c: string },
      correctKey: q.solution as 'a' | 'b' | 'c',
      explanationDe: `Im Hörtext heißt es: ${q.options[q.solution as 'a' | 'b' | 'c']}`,
    })),
    {
      number: 3,
      prompt: 'Wann fährt der Regionalexpress nach Hannover heute ab?',
      options: { a: 'Um 11:30 Uhr.', b: 'Um 11:45 Uhr.', c: 'Um 12:00 Uhr.' },
      correctKey: 'b' as const,
      explanationDe: 'Der Zug hat 15 Minuten Verspätung und fährt um 11:45 Uhr ab.',
    },
    {
      number: 4,
      prompt: 'Wo befindet sich das Café im Kaufhaus Sonnenschein?',
      options: { a: 'Im Erdgeschoss.', b: 'Im zweiten Obergeschoss.', c: 'Im dritten Obergeschoss.' },
      correctKey: 'c' as const,
      explanationDe: 'Das Café ist im dritten Obergeschoss.',
    },
    {
      number: 5,
      prompt: 'Bis wann kann Amina ihr E-Bike heute noch abholen?',
      options: { a: 'Bis 16:00 Uhr.', b: 'Bis 18:00 Uhr.', c: 'Bis 19:00 Uhr.' },
      correctKey: 'b' as const,
      explanationDe: 'Der Fahrradladen nennt „heute noch bis 18 Uhr“.',
    },
  ];

  const boardFloors = src.lesen.teil1.directory
    .replace(/^Kaufhaus Sonnenschein:\s*/i, '')
    .split('·')
    .map((entry) => {
      const idx = entry.indexOf(':');
      if (idx > 0) {
        return {
          levelLabel: entry.slice(0, idx).trim(),
          departments: entry.slice(idx + 1).trim(),
        };
      }
      return { levelLabel: 'Info', departments: entry.trim() };
    });

  return {
    id: src.id,
    level: 'A2',
    examNumber: 1,
    label: src.title,
    themeDe: 'Offizielles GoGermany-Paket · Kaufhaus, Fahrrad & Sportverein',
    themeAr: 'الاختبار الرسمي المدمج · المتجر الكبير والدراجة والنادي الرياضي',
    isFreeForGuests: true,
    sourceBadge: 'Offizielles JSON-Paket',
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören fünf kurze Ansagen (1–5). Wählen Sie für jede Aufgabe die richtige Lösung (a, b oder c).',
        transcript: h1Transcript,
        items: h1Items,
      },
      teil2: {
        instructionDe: 'Sie hören ein Gespräch über die Planung für Thomas’ Grillabend. Wer bringt was mit? Ordnen Sie den Personen (6–10) die passende Antwort (a–g) zu.',
        conversationTitle: 'Vorbereitung für den Grillabend am Freitag',
        transcript: [
          { speaker: 'Thomas', text: 'Hallo Karim! Schön, dass du am Freitag zum Grillen kommst. Bringst du wirklich deinen frischen Salat mit?' },
          { speaker: 'Karim', text: 'Klar, ich mache einen großen Kartoffelsalat! Und was übernimmt eigentlich Amina?' },
          { speaker: 'Thomas', text: 'Amina wollte zuerst Brot kaufen, aber jetzt backt sie lieber ihren berühmten Schokoladenkuchen.' },
          { speaker: 'Karim', text: 'Lecker! Und Lukas? Holt er die Getränke mit dem Auto?' },
          { speaker: 'Thomas', text: 'Genau, Lukas besorgt Wasser, Apfelsaft und Limonade. Seine Schwester Sarah kauft frische Baguettes beim Bäcker.' },
          { speaker: 'Karim', text: 'Fehlt dann noch das Grillgemüse?' },
          { speaker: 'Thomas', text: 'Das bringt unser Kollege Martin mit – Paprika, Zucchini und Maiskolben.' },
        ],
        options: [
          { key: 'a', label: 'Kartoffelsalat' },
          { key: 'b', label: 'Schokoladenkuchen' },
          { key: 'c', label: 'Getränke (Wasser & Saft)' },
          { key: 'd', label: 'Frische Baguettes' },
          { key: 'e', label: 'Grillgemüse' },
          { key: 'f', label: 'Pappteller und Servietten' },
          { key: 'g', label: 'Obstsalat' },
        ],
        items: [
          { number: 6, prompt: 'Karim', correctKey: 'a', explanationDe: 'Karim macht einen großen Kartoffelsalat.' },
          { number: 7, prompt: 'Amina', correctKey: 'b', explanationDe: 'Amina backt ihren Schokoladenkuchen.' },
          { number: 8, prompt: 'Lukas', correctKey: 'c', explanationDe: 'Lukas besorgt Wasser, Apfelsaft und Limonade.' },
          { number: 9, prompt: 'Sarah', correctKey: 'd', explanationDe: 'Sarah kauft frische Baguettes beim Bäcker.' },
          { number: 10, prompt: 'Martin', correctKey: 'e', explanationDe: 'Martin bringt Paprika, Zucchini und Maiskolben als Grillgemüse mit.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Alltagsgespräche (11–15). Wählen Sie jeweils a, b oder c.',
        transcript: [
          { speaker: 'Gespräch 11', text: 'Kunde: Haben Sie das blaue Hemd auch in Größe L? – Verkäuferin: In Blau haben wir nur noch M, aber in Weiß gibt es noch L. – Kunde: Gut, dann probiere ich das weiße Hemd an.' },
          { speaker: 'Gespräch 12', text: 'Frau: Fährst du morgen mit der Bahn nach Bonn? – Mann: Nein, die Tickets waren zu teuer. Ich fahre mit dem Fernbus, das kostet nur zwölf Euro.' },
          { speaker: 'Gespräch 13', text: 'Kellner: Was darf es zum Nachtisch sein? – Gast: Haben Sie noch Eis? – Kellner: Leider nur noch Vanille und Erdbeere. – Gast: Dann nehme ich zwei Kugeln Erdbeereis.' },
          { speaker: 'Gespräch 14', text: 'Kollegin: Hast du die neue Wohnung schon angeschaut? – Kollege: Ja, sie ist sehr hell und hat einen großen Balkon, aber sie liegt im vierten Stock ohne Aufzug.' },
          { speaker: 'Gespräch 15', text: 'Trainer: Wann möchten Sie den Schwimmkurs besuchen, Frau Tazi? – Frau Tazi: Unter der Woche arbeite ich lang, deshalb passt mir der Samstagvormittag am besten.' },
        ],
        items: [
          {
            number: 11,
            prompt: 'Welches Hemd probiert der Kunde an?',
            options: { a: 'Das blaue in Größe M.', b: 'Das weiße in Größe L.', c: 'Er kauft kein Hemd.' },
            correctKey: 'b',
            explanationDe: 'Er entscheidet sich für das weiße Hemd in Größe L.',
          },
          {
            number: 12,
            prompt: 'Wie fährt der Mann morgen nach Bonn?',
            options: { a: 'Mit dem Zug.', b: 'Mit dem Auto.', c: 'Mit dem Fernbus.' },
            correctKey: 'c',
            explanationDe: 'Er fährt mit dem Fernbus für zwölf Euro.',
          },
          {
            number: 13,
            prompt: 'Was bestellt der Gast als Nachtisch?',
            options: { a: 'Zwei Kugeln Erdbeereis.', b: 'Schokoladeneis.', c: 'Einen Obstsalat.' },
            correctKey: 'a',
            explanationDe: 'Der Gast wählt zwei Kugeln Erdbeereis.',
          },
          {
            number: 14,
            prompt: 'Was ist der Nachteil der neuen Wohnung?',
            options: { a: 'Sie hat keinen Balkon.', b: 'Sie ist sehr dunkel.', c: 'Sie liegt im 4. Stock ohne Aufzug.' },
            correctKey: 'c',
            explanationDe: 'Die Wohnung ist hell mit Balkon, aber im 4. Stock ohne Aufzug.',
          },
          {
            number: 15,
            prompt: 'Wann möchte Frau Tazi schwimmen gehen?',
            options: { a: 'Am Montagabend.', b: 'Am Samstagvormittag.', c: 'Am Sonntagnachmittag.' },
            correctKey: 'b',
            explanationDe: 'Unter der Woche arbeitet sie lang, daher passt Samstagvormittag.',
          },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die Informationstafel im Kaufhaus Sonnenschein und wählen Sie für die Aufgaben 16–20 die richtige Etage (a, b oder c).',
        boardTitle: 'Kaufhaus Sonnenschein – Übersicht',
        boardFloors,
        items: [
          {
            number: 16,
            prompt: src.lesen.teil1.questions[0].question,
            options: src.lesen.teil1.questions[0].options as { a: string; b: string; c: string },
            correctKey: src.lesen.teil1.questions[0].solution as 'a' | 'b' | 'c',
            explanationDe: 'Bücher und Schreibwaren befinden sich im 3. OG.',
          },
          {
            number: 17,
            prompt: src.lesen.teil1.questions[1].question,
            options: src.lesen.teil1.questions[1].options as { a: string; b: string; c: string },
            correctKey: src.lesen.teil1.questions[1].solution as 'a' | 'b' | 'c',
            explanationDe: 'Herrenmode & Sport liegen im 2. OG.',
          },
          {
            number: 18,
            prompt: 'Sie möchten frisches Brot und Käse kaufen. Wohin gehen Sie?',
            options: { a: 'Ins UG.', b: 'Ins EG.', c: 'Ins 1. OG.' },
            correctKey: 'a',
            explanationDe: 'Supermarkt & Bäckerei befinden sich im UG.',
          },
          {
            number: 19,
            prompt: 'Sie suchen ein Geschenk aus der Schmuckabteilung. Wohin gehen Sie?',
            options: { a: 'Ins 1. OG.', b: 'Ins EG.', c: 'Ins 3. OG.' },
            correctKey: 'b',
            explanationDe: 'Kosmetik, Schmuck und Information sind im EG.',
          },
          {
            number: 20,
            prompt: 'Ihre Schwester sucht ein neues Winterkleid. Wohin geht sie?',
            options: { a: 'Ins 1. OG.', b: 'Ins 2. OG.', c: 'Ins UG.' },
            correctKey: 'a',
            explanationDe: 'Damenmode befindet sich im 1. OG.',
          },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie den Zeitungsartikel und entscheiden Sie für die Aussagen 21–25: Richtig oder Falsch?',
        articleTitle: src.lesen.teil2.title,
        articleParagraphs: [
          src.lesen.teil2.content,
          'Auch die Städte reagieren auf diesen Trend und bauen neue, breite Radwege sowie sichere Abstellplätze an Bahnhöfen. Laut einer Umfrage kommen Radfahrer morgens wacher und entspannter im Büro an als Autofahrer, die täglich im Stau stehen. Bei starkem Regen nutzen viele Pendler allerdings weiterhin Bus und Bahn.',
        ],
        items: [
          {
            number: 21,
            statement: src.lesen.teil2.questions[0].statement,
            correctKey: (src.lesen.teil2.questions[0].solution ? 'richtig' : 'falsch') as 'richtig' | 'falsch',
            explanationDe: 'Besonders beliebt sind moderne Elektrofahrräder für den Weg ins Büro.',
          },
          {
            number: 22,
            statement: src.lesen.teil2.questions[1].statement,
            correctKey: (src.lesen.teil2.questions[1].solution ? 'richtig' : 'falsch') as 'richtig' | 'falsch',
            explanationDe: 'Im Gegenteil: Viele Firmen unterstützen ihre Mitarbeiter finanziell beim Kauf.',
          },
          {
            number: 23,
            statement: 'Mit einem Elektrofahrrad sind auch längere Wege leichter zu schaffen.',
            correctKey: 'richtig',
            explanationDe: 'Der Text betont, dass man längere Strecken ohne große Anstrengung schafft.',
          },
          {
            number: 24,
            statement: 'Autofahrer sind laut Umfrage morgens entspannter als Radfahrer.',
            correctKey: 'falsch',
            explanationDe: 'Radfahrer kommen wacher und entspannter an als Autofahrer im Stau.',
          },
          {
            number: 25,
            statement: 'Bei starkem Regen steigen viele Radfahrer auf Bus oder Bahn um.',
            correctKey: 'richtig',
            explanationDe: 'Bei starkem Regen nutzen viele Pendler weiterhin Bus und Bahn.',
          },
        ],
      },
      teil3: {
        instructionDe: 'Lesen Sie die fünf Situationen (26–30) und wählen Sie jeweils die passende Anzeige (a–h).',
        ads: [
          { key: 'a', title: 'Sprachstudio Aktiv', body: src.lesen.teil3.ads.a },
          { key: 'b', title: 'Möbel-Fundgrube', body: src.lesen.teil3.ads.b },
          { key: 'c', title: 'Fahrrad-Verleih am Bahnhof', body: src.lesen.teil3.ads.c },
          { key: 'd', title: 'Schwimmclub Welle', body: 'Schwimmkurse für Erwachsene jeden Samstag 10–11:30 Uhr im Hallenbad Mitte. Anmeldung online.' },
          { key: 'e', title: 'Kfz-Werkstatt Berger', body: 'Reifenwechsel, TÜV und Inspektion für alle Automarken zu fairen Festpreisen.' },
          { key: 'f', title: 'Nachhilfe-Treff Klug', body: 'Mathematik und Englisch für Schüler der Klassen 5 bis 10 – Einzelnachhilfe am Nachmittag.' },
          { key: 'g', title: 'Umzugshelfer Direkt', body: 'Studentische Helfer für Umzüge und Möbeltransporte am Wochenende – 18 € pro Stunde.' },
          { key: 'h', title: 'Reisebüro Fernblick', body: 'Günstige Städtereisen nach Wien, Prag und Amsterdam inklusive Hotel und Frühstück.' },
        ],
        situations: [
          { number: 26, text: src.lesen.teil3.situations[0].text, correctKey: 'a', explanationDe: 'Sprachstudio Aktiv bietet Wochenendkurse Deutsch A1–B1 an.' },
          { number: 27, text: src.lesen.teil3.situations[1].text, correctKey: 'b', explanationDe: 'Möbel-Fundgrube verkauft günstige gebrauchte Sofas mit Lieferung.' },
          { number: 28, text: 'Sie möchten am Sonntag mit Freunden eine Radtour machen, haben aber kein eigenes Fahrrad.', correctKey: 'c', explanationDe: 'Der Fahrrad-Verleih am Bahnhof verleiht Räder für Tagestouren.' },
          { number: 29, text: 'Ihre Bekannte möchte am Samstagvormittag schwimmen lernen.', correctKey: 'd', explanationDe: 'Schwimmclub Welle bietet samstags 10–11:30 Uhr Schwimmkurse an.' },
          { number: 30, text: 'Sie ziehen nächste Woche um und brauchen kräftige Helfer zum Tragen der Kisten.', correctKey: 'g', explanationDe: 'Umzugshelfer Direkt vermittelt studentische Helfer am Wochenende.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: src.schreiben.teil1.instruction,
        formTitle: 'Anmeldung im Sportverein „Aktiv & Fit“',
        contextText:
          'Amina Tazi (geboren am 08.03.1996) möchte im Sportverein den Kurs „Schwimmen“ am Samstag besuchen. Ihre Telefonnummer ist 0172-554190 und sie bezahlt den Monatsbeitrag per Überweisung.',
        gaps: [
          ...src.schreiben.teil1.fields.map((f, idx) => ({
            number: idx + 1,
            label: f.label,
            placeholder: f.label,
            acceptedAnswers: buildAcceptedValues(f.solution),
            displayAnswer: f.solution,
            explanationDe: `Richtige Angabe: ${f.solution}`,
          })),
          {
            number: 4,
            label: 'Telefonnummer',
            placeholder: 'z. B. 0172-...',
            acceptedAnswers: ['0172-554190', '0172 554190', '0172554190'],
            displayAnswer: '0172-554190',
            explanationDe: 'Ihre Telefonnummer steht im Text: 0172-554190.',
          },
          {
            number: 5,
            label: 'Zahlungsart',
            placeholder: 'z. B. bar / Überweisung',
            acceptedAnswers: ['Überweisung', 'überweisung', 'per Überweisung', 'per überweisung'],
            displayAnswer: 'Überweisung',
            explanationDe: 'Sie bezahlt per Überweisung.',
          },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine E-Mail (ca. 45–60 Wörter) an Ihren Kollegen Thomas zu allen drei Punkten.',
        situation: src.schreiben.teil2.prompt,
        leitpunkte: [
          'Bedanken Sie sich für die Einladung.',
          'Sagen Sie, dass Sie gerne kommen, aber 30 Minuten später.',
          'Fragen Sie, ob Sie einen Salat mitbringen sollen.',
        ],
        minWords: 45,
        redemittel: [
          'Lieber Thomas, vielen Dank für deine nette Einladung!',
          'Ich komme sehr gerne, aber ich bin leider erst gegen ... da.',
          'Soll ich einen frischen Salat mitbringen?',
          'Herzliche Grüße',
        ],
        modelSolution: src.schreiben.teil2.sampleSolution,
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Sich kennenlernen (4 Stichwortkarten · ~3 Min.)',
        instructionDe: src.sprechen.teil1,
        keywordCards: [
          { keyword: 'Wohnort', sampleQuestion: 'Wo wohnen Sie und wie gefällt es Ihnen dort?', sampleAnswer: 'Ich wohne seit zwei Jahren in Köln. Die Stadt ist lebendig und ich mag den Rhein sehr.' },
          { keyword: 'Beruf / Ausbildung', sampleQuestion: 'Was machen Sie beruflich oder welche Ausbildung machen Sie?', sampleAnswer: 'Ich mache eine Ausbildung zum Mechatroniker in einem großen Betrieb.' },
          { keyword: 'Sprachen', sampleQuestion: 'Welche Sprachen sprechen Sie?', sampleAnswer: 'Ich spreche Arabisch, Französisch, ein wenig Englisch und lerne jetzt Deutsch A2.' },
          { keyword: 'Freizeit', sampleQuestion: 'Was machen Sie gern in Ihrer Freizeit?', sampleAnswer: 'Nach der Arbeit fahre ich gern Fahrrad oder treffe meine Freunde im Café.' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über sich erzählen (Themenkarte · ~6 Min.)',
        instructionDe: src.sprechen.teil2,
        topicCardTitle: 'Was machen Sie gern am Wochenende?',
        guidingPoints: ['Mit wem?', 'Wo?', 'Welche Aktivitäten?', 'Warum gefällt es Ihnen?'],
        redemittel: [
          'Am Wochenende habe ich endlich Zeit für ...',
          'Meistens treffe ich mich mit ...',
          'Besonders gern gehe ich ..., weil ...',
        ],
        sampleMonologue:
          'Am Samstag schlafe ich zuerst etwas länger und frühstücke gemütlich mit meiner Familie. Am Nachmittag gehe ich oft mit Freunden in den Park oder wir fahren mit dem Fahrrad an den See. Am Sonntag koche ich gern ein leckeres Essen und rufe meine Eltern an. Das gibt mir viel Energie für die neue Woche.',
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: src.sprechen.teil3,
        scenario: 'Am Sonntag gemeinsam kochen: Gericht wählen, Einkauf verteilen und Uhrzeit festlegen.',
        scheduleHint: 'Sonntag · 11:00 Uhr Einkauf/Vorbereitung · 14:00 Uhr gemeinsames Mittagessen',
        redemittel: [
          'Was sollen wir am Sonntag zusammen kochen?',
          'Ich kann gern das Gemüse und die Gewürze einkaufen.',
          'Wollen wir uns um 12 Uhr bei mir treffen?',
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wollen wir am Sonntag zusammen kochen? Ich hätte Lust auf Hähnchen mit Ofengemüse und Reis.' },
          { speaker: 'Partner B', text: 'Das klingt super! Ich kaufe am Samstag das frische Gemüse und den Reis ein. Besorgst du das Hähnchen und Getränke?' },
          { speaker: 'Partner A', text: 'Klar, das mache ich gern. Treffen wir uns am Sonntag um 12 Uhr bei mir in der Küche?' },
          { speaker: 'Partner B', text: 'Abgemacht! Ich bringe auch noch frische Minze für Tee danach mit.' },
        ],
      },
    },
  };
}

/* ============================================================================
 * 3) IMPORTED TELC B1 FROM gogermany_telc_a1_a2_b1_komplett.json
 * ========================================================================== */
function adaptUploadedTelcB1(): TelcB1OfficialExam {
  const src = rawKomplettJson.B1[0];
  const headingKeys = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'] as const;

  const sb1ExtendedBody = `${src.sprachbausteine.teil1.text.replace(
    'Herzliche Grüße\nSamir',
    'Außerdem wollte ich dich fragen, [24] ___ man vor deinem Haus gut parken kann, [25] ___ wir vielleicht mit dem Auto fahren. Wenn es dort kaum Parkplätze gibt, nehmen wir [26] ___ einfach die S-Bahn bis zum Hauptbahnhof. Meine Schwester lässt dich übrigens herzlich grüßen – sie wäre auch gern gekommen, [27] ___ sie muss an diesem Wochenende leider arbeiten. Ich bin schon sehr gespannt [28] ___ deine neue Wohnung und hoffe, [29] ___ das Wetter schön bleibt, damit wir auf dem Balkon sitzen können. Falls du noch Hilfe beim Aufbauen brauchst, ruf mich einfach [30] ___!\n\nHerzliche Grüße\nSamir'
  )}`;

  const sb2ExtendedBody = `${src.sprachbausteine.teil2.text.replace(
    'Mit freundlichen Grüßen\nLayla Mansouri',
    'Da ich tagsüber halbtags in einer Apotheke arbeite, wäre für mich ein Kurs am Nachmittag besonders günstig. [34] ___ ich in der Schule bereits ein wenig Deutsch gelernt habe, fällt mir das Sprechen in größeren Gruppen manchmal noch schwer. [35] ___ suche ich eine Sprachschule mit kleinen Klassen und viel Gesprächspraxis. [36] ___ der Kurs ausgebucht sein sollte, würde ich mich auch für die Warteliste im August interessieren. Könnten Sie mir außerdem mitteilen, [37] ___ die Lehrbücher bereits im Preis enthalten sind [38] ___ separat gekauft werden müssen? [39] ___ einer kurzen Rückmeldung per E-Mail wäre ich Ihnen sehr dankbar und freue mich schon [40] ___ den Kursbeginn.\n\nMit freundlichen Grüßen\nLayla Mansouri'
  )}`;

  const fullWordBank: { key: TelcB1WordBankKey; word: string }[] = [
    { key: 'a', word: src.sprachbausteine.teil2.wordBank.a },
    { key: 'b', word: src.sprachbausteine.teil2.wordBank.b },
    { key: 'c', word: src.sprachbausteine.teil2.wordBank.c },
    { key: 'd', word: src.sprachbausteine.teil2.wordBank.d },
    { key: 'e', word: src.sprachbausteine.teil2.wordBank.e },
    { key: 'f', word: src.sprachbausteine.teil2.wordBank.f },
    { key: 'g', word: 'FALLS' },
    { key: 'h', word: 'OB' },
    { key: 'i', word: 'ODER' },
    { key: 'j', word: 'FÜR' },
    { key: 'k', word: 'AUF' },
    { key: 'l', word: 'TROTZDEM' },
    { key: 'm', word: 'SEITDEM' },
    { key: 'n', word: 'OHNE' },
    { key: 'o', word: 'SONDERN' },
  ];

  const adsRecord = src.leseverstehen.teil3.ads;
  const fullAds: { key: TelcB1AdKey; title: string; body: string }[] = [
    { key: 'a', title: 'Fotokurs für Einsteiger', body: adsRecord.a },
    { key: 'b', title: 'Familientag auf dem Sonnenhof', body: adsRecord.b },
    { key: 'c', title: 'Sprachtandem International', body: adsRecord.c },
    { key: 'd', title: 'Fahrradwerkstatt Blitz', body: adsRecord.d },
    { key: 'e', title: 'Repair-Café Stadtmitte', body: 'Jeden ersten Samstag im Monat reparieren Ehrenamtliche kostenlos Toaster, Lampen und Kleingeräte.' },
    { key: 'f', title: 'Bewerbungstraining Handwerk & Büro', body: 'Kostenlose Beratung für Lebenslauf, Anschreiben und Vorstellungsgespräch – Anmeldung bei der VHS.' },
    { key: 'g', title: 'Krankenkassen-Rückenschule', body: '10 Termine mittwochs ab 18 Uhr. Bis zu 80 % Kostenerstattung durch Ihre gesetzliche Krankenkasse.' },
    { key: 'h', title: 'Unverpackt-Laden Korn & Glas', body: 'Bio-Nudeln, Reis, Kaffee und Gewürze plastikfrei in eigene Behälter abfüllen – zentral am Markt.' },
    { key: 'i', title: 'Nachtzug-Reisen Europa', body: 'Direktverbindungen im Schlaf- und Liegewagen ab Frankfurt nach Wien, Zürich und Mailand.' },
    { key: 'j', title: 'Lesepaten gesucht!', body: 'Grundschule am Park sucht ehrenamtliche Helferinnen und Helfer, die zweimal wöchentlich mit Kindern lesen.' },
    { key: 'k', title: 'Gitarrenunterricht für Jugendliche', body: 'Einzel- und Gruppenunterricht für Akustik- und E-Gitarre, Probestunde gratis.' },
    { key: 'l', title: 'Umzugstransporter Wochenendtarif', body: 'Geräumiger Kastenwagen von Freitag 17 Uhr bis Montag 8 Uhr für 99 € inkl. 200 km.' },
  ];

  return {
    id: src.id,
    level: 'B1',
    examNumber: 1,
    label: src.title,
    themeDe: 'Offizielles GoGermany-Paket · Nachhaltigkeit, Handwerk & Alltag',
    themeAr: 'الاختبار الرسمي المدمج · الاستدامة والحرف المهنية والحياة اليومية',
    isFreeForGuests: true,
    sourceBadge: 'Offizielles JSON-Paket',
    leseverstehen: {
      teil1: {
        instructionDe:
          'Lesen Sie zuerst die fünf Texte (1–5) und danach die zehn Überschriften (a–j). Welche Überschrift passt zu welchem Text? Jede Überschrift darf nur einmal verwendet werden.',
        headings: headingKeys.map((k) => ({ key: k, text: src.leseverstehen.teil1.headings[k] })),
        texts: src.leseverstehen.teil1.texts.map((t) => ({
          number: t.id,
          text: t.text,
          correctKey: t.solution as typeof headingKeys[number],
          explanationDe: `Überschrift ${t.solution.toUpperCase()} fasst die Kernaussage von Text ${t.id} genau zusammen.`,
        })),
      },
      teil2: {
        instructionDe:
          'Lesen Sie den Presseartikel und lösen Sie danach die fünf Aufgaben (6–10). Wählen Sie jeweils a, b oder c.',
        articleTitle: src.leseverstehen.teil2.title,
        articleSubtitle: 'Handwerksbetriebe bieten moderne Technik, sichere Übernahmechancen und den Weg zum Meistertitel',
        articleParagraphs: [
          src.leseverstehen.teil2.content,
          'Um mehr Jugendliche für eine praktische Ausbildung zu begeistern, laden viele Handwerkskammern regelmäßig zu Schnuppertagen und Praktika ein. Dort können Schülerinnen und Schüler selbst Werkzeuge ausprobieren und direkt mit Auszubildenden sprechen. Gerade für junge Menschen aus dem Ausland, die bereits gut Deutsch sprechen, eröffnen sich hier hervorragende Perspektiven für eine langfristige Zukunft in Deutschland.',
        ],
        questions: [
          ...src.leseverstehen.teil2.questions.map((q) => ({
            number: q.id,
            prompt: q.question,
            options: q.options as { a: string; b: string; c: string },
            correctKey: q.solution as 'a' | 'b' | 'c',
            explanationDe: `Laut Artikel trifft Option ${q.solution.toUpperCase()} zu.`,
          })),
          {
            number: 9,
            prompt: 'Wie versuchen Handwerkskammern, mehr Jugendliche zu gewinnen?',
            options: {
              a: 'Durch Schnuppertage und praktische Einblicke in Betrieben.',
              b: 'Durch das Abschaffen der Meisterprüfung.',
              c: 'Durch ein Verbot von Universitätsstudien.',
            },
            correctKey: 'a',
            explanationDe: 'Sie laden zu Schnuppertagen und Praktika ein, bei denen Jugendliche selbst ausprobieren können.',
          },
          {
            number: 10,
            prompt: 'Welche Aussage über ausländische Bewerber steht im Text?',
            options: {
              a: 'Sie dürfen im Handwerk kein Praktikum machen.',
              b: 'Mit guten Deutschkenntnissen haben sie sehr gute langfristige Chancen.',
              c: 'Sie müssen zuerst ein Studium in Deutschland abschließen.',
            },
            correctKey: 'b',
            explanationDe: 'Für junge Menschen aus dem Ausland mit guten Deutschkenntnissen eröffnen sich hervorragende Perspektiven.',
          },
        ],
      },
      teil3: {
        instructionDe:
          'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (a–l). Welche Anzeige passt? Falls keine Anzeige passt, wählen Sie „x“.',
        ads: fullAds,
        situations: [
          ...src.leseverstehen.teil3.situations.map((s) => ({
            number: s.id,
            text: s.text,
            correctKey: s.solution as TelcB1AdKey | 'x',
            explanationDe:
              s.solution === 'x'
                ? 'Keine Anzeige kauft oder verkauft ein gebrauchtes Kinderfahrrad (Anzeige d repariert nur).'
                : `Anzeige ${s.solution.toUpperCase()} entspricht genau dieser Situation.`,
          })),
          { number: 15, text: 'Ihr Toaster ist kaputt und Sie möchten ihn gemeinsam mit Freiwilligen kostenlos reparieren.', correctKey: 'e', explanationDe: 'Das Repair-Café (e) repariert kostenlos Kleingeräte wie Toaster.' },
          { number: 16, text: 'Sie möchten ohne Plastikverpackung Reis und Gewürze in eigene Gläser abfüllen.', correctKey: 'h', explanationDe: 'Der Unverpackt-Laden (h) bietet genau dieses Konzept.' },
          { number: 17, text: 'Sie haben Rückenschmerzen und suchen einen Kurs, den Ihre Krankenkasse mitbezahlt.', correctKey: 'g', explanationDe: 'Die Rückenschule (g) bietet bis zu 80 % Kostenerstattung.' },
          { number: 18, text: 'Ihre Tante ist im Ruhestand und möchte gern Kindern in der Schule beim Lesen helfen.', correctKey: 'j', explanationDe: 'Die Grundschule (j) sucht ehrenamtliche Lesepaten.' },
          { number: 19, text: 'Sie suchen eine günstige 3-Zimmer-Wohnung zur Miete in der Innenstadt.', correctKey: 'x', explanationDe: 'Es gibt keine Wohnungsanzeige unter den Anzeigen a–l.' },
          { number: 20, text: 'Sie ziehen am Wochenende um und möchten für zwei Tage einen großen Transporter mieten.', correctKey: 'l', explanationDe: 'Anzeige l bietet einen Kastenwagen im Wochenendtarif.' },
        ],
      },
    },
    sprachbausteine: {
      teil1: {
        instructionDe: 'Lesen Sie die E-Mail und wählen Sie für jede Lücke (21–30) das richtige Wort (a, b oder c).',
        title: 'Antwort auf Pauls Geburtstagseinladung',
        bodyWithGaps: sb1ExtendedBody,
        items: [
          { number: 21, options: src.sprachbausteine.teil1.items['21'].options as { a: string; b: string; c: string }, correctKey: 'a', explanationDe: 'sich freuen über + Akkusativ (über die Einladung).' },
          { number: 22, options: src.sprachbausteine.teil1.items['22'].options as { a: string; b: string; c: string }, correctKey: 'b', explanationDe: 'Relativpronomen Nominativ maskulin (mein Bruder -> der).' },
          { number: 23, options: src.sprachbausteine.teil1.items['23'].options as { a: string; b: string; c: string }, correctKey: 'a', explanationDe: 'Indirekte Ja/Nein-Frage wird mit „ob“ eingeleitet.' },
          { number: 24, options: { a: 'ob', b: 'weil', c: 'denn' }, correctKey: 'a', explanationDe: 'Fragen + ob bei indirekter Entscheidungsfrage.' },
          { number: 25, options: { a: 'obwohl', b: 'da', c: 'damit' }, correctKey: 'b', explanationDe: 'Kausalsatz: da wir vielleicht mit dem Auto fahren.' },
          { number: 26, options: { a: 'lieber', b: 'gernsten', c: 'besserer' }, correctKey: 'a', explanationDe: 'Komparativ von gern: lieber.' },
          { number: 27, options: { a: 'aber', b: 'sondern', c: 'ob' }, correctKey: 'a', explanationDe: 'Gegensatz nach positivem Hauptsatz: aber.' },
          { number: 28, options: { a: 'auf', b: 'mit', c: 'von' }, correctKey: 'a', explanationDe: 'gespannt sein auf + Akkusativ.' },
          { number: 29, options: { a: 'dass', b: 'das', c: 'was' }, correctKey: 'a', explanationDe: 'Konjunktion „dass“ nach „hoffe“.' },
          { number: 30, options: { a: 'an', b: 'auf', c: 'aus' }, correctKey: 'a', explanationDe: 'Trennbares Verb: anrufen -> ruf mich an!' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie die formelle E-Mail und ergänzen Sie die Lücken (31–40) mit den Wörtern aus der Wortbox (a–o).',
        title: 'Anfrage zu einem B1-Intensivkurs',
        bodyWithGaps: sb2ExtendedBody,
        wordBank: fullWordBank,
        items: [
          { number: 31, correctKey: 'e', explanationDe: 'WEIL leitet den kausalen Nebensatz am Satzanfang ein.' },
          { number: 32, correctKey: 'b', explanationDe: 'DAMIT drückt das Ziel aus (damit ich beginnen kann).' },
          { number: 33, correctKey: 'b', explanationDe: 'DAMIT nennt den Zweck (damit ich mich rechtzeitig anmelden kann).' },
          { number: 34, correctKey: 'd', explanationDe: 'OBWOHL drückt den Gegensatz zum Vorwissen aus.' },
          { number: 35, correctKey: 'c', explanationDe: 'DESHALB nennt die Folge im Hauptsatz (Inversion: Deshalb suche ich...).' },
          { number: 36, correctKey: 'g', explanationDe: 'FALLS leitet die Bedingung ein (Falls der Kurs ausgebucht sein sollte).' },
          { number: 37, correctKey: 'h', explanationDe: 'OB leitet die indirekte Frage ein.' },
          { number: 38, correctKey: 'i', explanationDe: 'ODER verbindet die beiden Alternativen.' },
          { number: 39, correctKey: 'j', explanationDe: 'dankbar sein FÜR + Akkusativ.' },
          { number: 40, correctKey: 'k', explanationDe: 'sich freuen AUF + Akkusativ (auf den Kursbeginn).' },
        ],
      },
    },
    hoerverstehen: {
      teil1: {
        instructionDe: 'Sie hören fünf kurze Meinungen und Berichte (41–45). Entscheiden Sie: Richtig (+) oder Falsch (-)?',
        title: 'Alltag, Verkehr & Ehrenamt',
        transcript: [
          { speaker: 'Sprecher 1 (41)', text: src.hoerverstehen.teil1[0].transcript },
          { speaker: 'Sprecher 2 (42)', text: 'Seit ich einmal im Monat im Repair-Café helfe, habe ich nicht nur viele nette Nachbarn kennengelernt, sondern auch gelernt, wie man Lampen selbst repariert.' },
          { speaker: 'Sprecher 3 (43)', text: 'Ich kaufe mein Gemüse lieber im großen Supermarkt, weil es dort viel schneller geht als auf dem Wochenmarkt, auch wenn es etwas mehr Verpackung gibt.' },
          { speaker: 'Sprecher 4 (44)', text: 'Mein Sohn macht eine Ausbildung zum Elektriker. Er ist total begeistert, weil er ab dem ersten Monat eigenes Geld verdient und tolle Kollegen hat.' },
          { speaker: 'Sprecher 5 (45)', text: 'Auf den neuen Nachtzug nach Wien möchte ich nicht mehr verzichten – abends einsteigen, gut schlafen und morgens entspannt im Zentrum ankommen.' },
        ],
        statements: [
          { number: 41, statement: src.hoerverstehen.teil1[0].statement, correctKey: 'richtig', explanationDe: 'Ab dem nächsten Monat werden mehr Fahrradwege gebaut.' },
          { number: 42, statement: 'Die zweite Person engagiert sich ehrenamtlich in einem Repair-Café.', correctKey: 'richtig', explanationDe: 'Sie hilft einmal im Monat im Repair-Café.' },
          { number: 43, statement: 'Die dritte Person kauft ihr Gemüse ausschließlich auf dem Wochenmarkt.', correctKey: 'falsch', explanationDe: 'Sie kauft lieber im großen Supermarkt, weil es schneller geht.' },
          { number: 44, statement: 'Der Sohn der vierten Person ist mit seiner Elektriker-Ausbildung sehr zufrieden.', correctKey: 'richtig', explanationDe: 'Er ist total begeistert von der Ausbildung und den Kollegen.' },
          { number: 45, statement: 'Die fünfte Person reist lieber mit dem Flugzeug als mit dem Nachtzug.', correctKey: 'falsch', explanationDe: 'Sie möchte auf den Nachtzug nicht mehr verzichten.' },
        ],
      },
      teil2: {
        instructionDe: 'Sie hören ein Radiointerview mit Krankenschwester Frau Berger aus Frankfurt. Entscheiden Sie für die Aussagen 46–55: Richtig (+) oder Falsch (-)?',
        title: 'Interview: Beruf Krankenschwester in Frankfurt',
        transcript: [
          ...splitTranscriptLines(src.hoerverstehen.teil2[0].transcript, 'Frau Berger'),
          { speaker: 'Interviewer', text: 'Wie kamen Sie eigentlich in den Pflegeberuf?' },
          { speaker: 'Frau Berger', text: 'Nach dem Abitur habe ich zuerst ein Freiwilliges Soziales Jahr in einem Seniorenheim gemacht. Dort habe ich sofort gemerkt, wie viel Freude mir die Arbeit mit Menschen macht.' },
          { speaker: 'Interviewer', text: 'Wie gehen Sie mit dem Schichtdienst um, besonders am Wochenende?' },
          { speaker: 'Frau Berger', text: 'Natürlich ist es manchmal schwer, wenn Freunde am Samstagabend feiern und ich Frühschicht habe. Aber unser Stationsleiter plant den Dienstplan immer sechs Wochen im Voraus, sodass wir Wünsche eintragen können.' },
          { speaker: 'Interviewer', text: 'Arbeiten auf Ihrer Station auch Kolleginnen aus dem Ausland?' },
          { speaker: 'Frau Berger', text: 'Ja, fast ein Drittel unseres Teams kommt aus Marokko, Polen, den Philippinen oder Brasilien. Wir helfen neuen Kolleginnen am Anfang bei der Fachsprache, und alle profitieren von dieser Vielfalt.' },
          { speaker: 'Interviewer', text: 'Was wünschen Sie sich für die Zukunft der Pflege?' },
          { speaker: 'Frau Berger', text: 'Vor allem mehr Zeit für persönliche Gespräche mit den Patienten und weniger Papierkram am Computer.' },
        ],
        statements: [
          { number: 46, statement: src.hoerverstehen.teil2[0].statement, correctKey: 'richtig', explanationDe: 'Frau Berger lobt ausdrücklich die gute Zusammenarbeit im Team.' },
          { number: 47, statement: 'Frau Berger arbeitet seit zehn Jahren als Krankenschwester.', correctKey: 'falsch', explanationDe: 'Sie arbeitet seit fünf Jahren als Krankenschwester in Frankfurt.' },
          { number: 48, statement: 'Vor ihrer Ausbildung machte sie ein Freiwilliges Soziales Jahr in einem Seniorenheim.', correctKey: 'richtig', explanationDe: 'Nach dem Abitur absolvierte sie ein FSJ im Seniorenheim.' },
          { number: 49, statement: 'Frau Berger findet den Schichtdienst überhaupt nicht anstrengend.', correctKey: 'falsch', explanationDe: 'Sie sagt, der Schichtdienst sei manchmal anstrengend.' },
          { number: 50, statement: 'Der Dienstplan auf ihrer Station wird sechs Wochen vorher erstellt.', correctKey: 'richtig', explanationDe: 'Der Stationsleiter plant immer sechs Wochen im Voraus.' },
          { number: 51, statement: 'Die Pflegekräfte dürfen keine Wünsche für den Dienstplan angeben.', correctKey: 'falsch', explanationDe: 'Sie können ihre Wünsche vorab eintragen.' },
          { number: 52, statement: 'Auf der Station arbeiten nur deutsche Pflegekräfte.', correctKey: 'falsch', explanationDe: 'Fast ein Drittel des Teams kommt aus dem Ausland.' },
          { number: 53, statement: 'Neue internationale Kolleginnen erhalten Unterstützung bei der Fachsprache.', correctKey: 'richtig', explanationDe: 'Das Team hilft neuen Kolleginnen am Anfang bei der Fachsprache.' },
          { number: 54, statement: 'Frau Berger wünscht sich mehr Zeit für Gespräche mit den Patienten.', correctKey: 'richtig', explanationDe: 'Das nennt sie als wichtigsten Wunsch für die Zukunft.' },
          { number: 55, statement: 'Sie möchte künftig noch mehr Zeit mit Computer-Dokumentation verbringen.', correctKey: 'falsch', explanationDe: 'Sie wünscht sich weniger Papierkram am Computer.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Durchsagen und Telefonnachrichten (56–60). Entscheiden Sie: Richtig (+) oder Falsch (-)?',
        title: 'Durchsagen & Nachrichten',
        transcript: [
          { speaker: 'Durchsage 56', text: src.hoerverstehen.teil3[0].transcript },
          { speaker: 'Durchsage 57', text: 'Hallo Frau Mansouri, hier ist das Sekretariat der Volkshochschule. Ihr B1-Intensivkurs im Juli hat noch drei freie Plätze. Bitte bringen Sie zur Anmeldung am Donnerstag Ihren Ausweis mit.' },
          { speaker: 'Durchsage 58', text: 'Achtung im Bürgeramt: Wegen einer technischen Umstellung können heute ab 14 Uhr keine neuen Reisepässe beantragt werden. Bereits fertige Dokumente können aber weiterhin abgeholt werden.' },
          { speaker: 'Durchsage 59', text: 'Liebe Besucher des Stadtmuseums, in fünfzehn Minuten beginnt im Erdgeschoss eine kostenlose Führung zur Geschichte des deutschen Handwerks.' },
          { speaker: 'Durchsage 60', text: 'Hallo Paul, hier ist Samir. Ich komme am Samstag mit der S-Bahn und bin um 18:45 Uhr bei dir. Ich bringe den Schokoladenkuchen mit!' },
        ],
        statements: [
          { number: 56, statement: src.hoerverstehen.teil3[0].statement, correctKey: 'falsch', explanationDe: 'Die S1 nach Wiesbaden hat wegen einer Signalstörung zehn Minuten Verspätung.' },
          { number: 57, statement: 'Im B1-Intensivkurs der Volkshochschule sind im Juli alle Plätze belegt.', correctKey: 'falsch', explanationDe: 'Es sind noch drei Plätze frei.' },
          { number: 58, statement: 'Fertige Ausweise können heute nach 14 Uhr noch im Bürgeramt abgeholt werden.', correctKey: 'richtig', explanationDe: 'Nur neue Anträge sind ab 14 Uhr nicht möglich; fertige Dokumente werden ausgegeben.' },
          { number: 59, statement: 'Die Führung im Stadtmuseum kostet 5 Euro extra.', correctKey: 'falsch', explanationDe: 'Die Führung ist kostenlos.' },
          { number: 60, statement: 'Samir kommt am Samstag mit der S-Bahn und bringt Kuchen mit.', correctKey: 'richtig', explanationDe: 'Er kommt um 18:45 Uhr mit der S-Bahn und bringt Schokoladenkuchen mit.' },
        ],
      },
    },
    schreiben: {
      instructionDe: 'Lesen Sie die Aufgabe genau und schreiben Sie eine persönliche E-Mail an Lena (ca. 120 Wörter) zu allen vier Punkten.',
      title: 'E-Mail an Lena: Hilfe beim Umzug',
      incomingSender: 'Lena <lena.hoffmann@mail.de>',
      incomingText: src.schriftlicherAusdruck.prompt,
      leitpunkte: [
        'Gratulieren Sie Lena herzlich zur neuen Wohnung.',
        'Bieten Sie Ihre konkrete Hilfe beim Umzug am Samstag an.',
        'Fragen Sie, wann Sie kommen sollen und was noch gebraucht wird.',
        'Schlagen Sie vor, nach der Arbeit zusammen etwas zu essen.',
      ],
      minWords: 100,
      redemittel: [
        'Ich habe mich riesig über deine Nachricht gefreut! Herzlichen Glückwunsch...',
        'Natürlich helfe ich dir am Samstag sehr gerne beim Umzug.',
        'Sag mir bitte kurz Bescheid, um wie viel Uhr ich da sein soll...',
        'Nach der ganzen Arbeit können wir gern zusammen etwas essen gehen!',
      ],
      modelSolution: src.schriftlicherAusdruck.sampleSolution,
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Kontaktaufnahme (~3 Min.)',
        instructionDe: src.sprechen.teil1,
        prompts: [
          'Name & Herkunft',
          'Wohnort & Familie',
          'Beruf oder Ausbildung',
          'Wie und warum lernen Sie Deutsch?',
          'Freizeit & Pläne für die Zukunft',
        ],
        redemittel: [
          'Hallo, ich heiße ... und komme aus ...',
          'Seit ... Jahren wohne ich in ... und arbeite als ...',
          'Wie lange lernst du schon Deutsch und was sind deine Ziele?',
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Hallo! Ich bin Salma, komme ursprünglich aus Rabat und wohne seit einem Jahr in Frankfurt. Und du?' },
          { speaker: 'Teilnehmer B', text: 'Freut mich, Salma! Ich bin Karim aus Tunesien. Ich mache hier eine Ausbildung im Handwerk und brauche B1 für meinen Betrieb.' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über ein Thema sprechen (~6 Min.)',
        instructionDe: src.sprechen.teil2,
        topicTitle: 'Sollten Kinder schon in der Grundschule eine Fremdsprache lernen?',
        impulseStatement: '„Kinder lernen spielerisch viel leichter neue Laute und Wörter – eine Fremdsprache ab der 1. Klasse ist ein riesiger Vorteil.“',
        partnerQuestions: [
          'Wann haben Sie Ihre erste Fremdsprache gelernt?',
          'Kann frühes Fremdsprachenlernen Kinder auch überfordern?',
          'Welche Sprache sollten Kinder zuerst lernen?',
        ],
        redemittel: [
          'In meinem Heimatland lernen Kinder schon ab ... eine Fremdsprache.',
          'Ein großer Vorteil ist, dass ...',
          'Andererseits sollte der Unterricht spielerisch bleiben, ohne Druck.',
        ],
        sampleAnswer:
          'Meiner Meinung nach ist es eine sehr gute Idee, wenn Kinder schon in der Grundschule eine Fremdsprache lernen. In diesem Alter merken sie sich neue Wörter und eine gute Aussprache fast mühelos über Lieder und Spiele. In meiner Heimat habe ich auch schon mit acht Jahren Französisch gelernt und das hat mir später sehr geholfen. Wichtig finde ich aber, dass es noch keine strengen Noten gibt, damit die Kinder Spaß am Sprechen behalten.',
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: src.sprechen.teil3,
        scenario: 'Krankenhausbesuch und passendes Geschenk für einen verletzten Kursteilnehmer gemeinsam organisieren.',
        planningPoints: [
          'Wann besuchen wir ihn im Krankenhaus?',
          'Wie fahren wir gemeinsam dorthin?',
          'Was bringen wir als Geschenk mit (Obst, Buch, Karte vom Kurs)?',
          'Wer informiert die anderen Kursteilnehmer?',
        ],
        redemittel: [
          'Wollen wir ihn direkt nach dem Deutschkurs besuchen?',
          'Was könnten wir ihm ins Krankenhaus mitbringen?',
          'Ich kaufe gern die Karte und sammle die Unterschriften im Kurs.',
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Unser Kurskollege Samir hatte leider einen Fahrradunfall und liegt im Krankenhaus. Hast du morgen nach dem Unterricht Zeit, ihn zu besuchen?' },
          { speaker: 'Teilnehmer B', text: 'Ja, um 14 Uhr bin ich frei! Wir können zusammen die Straßenbahn Linie 11 direkt vors Klinikum nehmen.' },
          { speaker: 'Teilnehmer A', text: 'Super! Als Geschenk schlage ich frisches Obst, ein spannendes deutsches Hörbuch und eine Grußkarte von der ganzen Klasse vor.' },
          { speaker: 'Teilnehmer B', text: 'Eine tolle Idee! Ich besorge das Obst und informiere unsere Lehrerin sowie die anderen Teilnehmer in der Chatgruppe.' },
        ],
      },
    },
  };
}

export const UPLOADED_TELC_A1_EXAM: TelcA1OfficialExam = adaptUploadedTelcA1();
export const UPLOADED_TELC_A2_EXAM: TelcA2OfficialExam = adaptUploadedTelcA2();
export const UPLOADED_TELC_B1_EXAM: TelcB1OfficialExam = adaptUploadedTelcB1();
