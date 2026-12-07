import type { TelcA1OfficialExam } from '../../types/telcLevels';

export const TELC_A1_EXAMS_PART_2: TelcA1OfficialExam[] = [
  /* ==========================================================================
   * TELC A1 — MODELLPRÜFUNG 4: Arzt, Gesundheit & Apotheke
   * ======================================================================== */
  {
    id: 'telc-a1-modell-4',
    level: 'A1',
    examNumber: 4,
    label: 'telc Deutsch A1 · Modellprüfung 4',
    themeDe: 'Arzt, Gesundheit & Apotheke',
    themeAr: 'الطبيب والصحة والصيدلية',
    isFreeForGuests: false,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören sechs kurze Gespräche (1–6). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Gespräch 1', text: 'Ärztin: Was haben Sie? – Patient: Ich habe starke Zahnschmerzen seit gestern Abend.' },
          { speaker: 'Gespräch 2', text: 'Apotheker: Das macht 7,50 Euro. Nehmen Sie die Tropfen dreimal am Tag! – Kundin: Danke schön.' },
          { speaker: 'Gespräch 3', text: 'Praxis: Ihr Termin ist am Dienstag um 10:30 Uhr. Bringen Sie bitte Ihre Krankenkassenkarte mit! – Patient: Mache ich.' },
          { speaker: 'Gespräch 4', text: 'Freund: Kommst du heute zum Fußball? – Mann: Nein, ich habe Fieber und bleibe im Bett.' },
          { speaker: 'Gespräch 5', text: 'Frau: Entschuldigung, wo ist hier eine Apotheke? – Mann: Gehen Sie geradeaus, direkt neben der Bank.' },
          { speaker: 'Gespräch 6', text: 'Arzt: Sie müssen fünf Tage zu Hause bleiben und viel Tee trinken. – Patientin: Gut, vielen Dank Herr Doktor!' },
        ],
        items: [
          { number: 1, prompt: 'Was tut dem Patienten weh?', options: { a: 'Der Kopf.', b: 'Ein Zahn.', c: 'Der Rücken.' }, correctKey: 'b', explanationDe: 'Er hat starke Zahnschmerzen.' },
          { number: 2, prompt: 'Wie oft soll die Kundin die Tropfen nehmen?', options: { a: 'Einmal am Tag.', b: 'Zweimal am Tag.', c: 'Dreimal am Tag.' }, correctKey: 'c', explanationDe: 'Dreimal am Tag.' },
          { number: 3, prompt: 'Was soll der Patient zum Arzt mitbringen?', options: { a: 'Seine Krankenkassenkarte.', b: 'Sein Rezept.', c: '10 Euro.' }, correctKey: 'a', explanationDe: 'Bitte bringen Sie Ihre Krankenkassenkarte mit.' },
          { number: 4, prompt: 'Warum spielt der Mann heute kein Fußball?', options: { a: 'Es regnet.', b: 'Er muss arbeiten.', c: 'Er hat Fieber.' }, correctKey: 'c', explanationDe: 'Er hat Fieber und bleibt im Bett.' },
          { number: 5, prompt: 'Wo ist die Apotheke?', options: { a: 'Neben der Bank.', b: 'Neben dem Kino.', c: 'Am Bahnhof.' }, correctKey: 'a', explanationDe: 'Geradeaus, direkt neben der Bank.' },
          { number: 6, prompt: 'Wie lange bleibt die Patientin zu Hause?', options: { a: 'Zwei Tage.', b: 'Drei Tage.', c: 'Fünf Tage.' }, correctKey: 'c', explanationDe: 'Fünf Tage zu Hause bleiben.' },
        ],
      },
      teil2: {
        instructionDe: 'Sie hören vier Durchsagen (7–10). Richtig oder falsch?',
        transcript: [
          { speaker: 'Durchsage 7 (Krankenhaus)', text: 'Liebe Besucher, die Besuchszeit endet heute um 20 Uhr. Bitte verlassen Sie dann die Stationen.' },
          { speaker: 'Durchsage 8 (Schwimmbad)', text: 'Das Kinderbecken ist heute warm mit 31 Grad. Die Sauna öffnet um 13 Uhr.' },
          { speaker: 'Durchsage 9 (Praxis)', text: 'Unsere Arztpraxis ist heute Nachmittag ab 14 Uhr geschlossen. Morgen öffnen wir wieder um 8 Uhr.' },
          { speaker: 'Durchsage 10 (Apotheke)', text: 'Heute messen wir Ihren Blutdruck kostenlos! Sprechen Sie uns einfach an.' },
        ],
        items: [
          { number: 7, statement: 'Man darf im Krankenhaus bis 20 Uhr zu Besuch bleiben.', correctKey: 'richtig', explanationDe: 'Die Besuchszeit endet um 20 Uhr.' },
          { number: 8, statement: 'Die Sauna ist schon am Vormittag um 10 Uhr geöffnet.', correctKey: 'falsch', explanationDe: 'Die Sauna öffnet erst um 13 Uhr.' },
          { number: 9, statement: 'Am Nachmittag um 15 Uhr kann man in die Arztpraxis gehen.', correctKey: 'falsch', explanationDe: 'Sie ist ab 14 Uhr geschlossen.' },
          { number: 10, statement: 'Die Blutdruckmessung in der Apotheke kostet heute nichts.', correctKey: 'richtig', explanationDe: 'Sie ist heute kostenlos.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf Telefonnachrichten (11–15). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Nachricht 11', text: 'Hallo Frau Klein, hier ist die Praxis Dr. Meier. Ihr Rezept ist fertig. Sie können es heute bis 17 Uhr abholen.' },
          { speaker: 'Nachricht 12', text: 'Hallo Mama, ich bin krank und liege im Bett. Kannst du mir bitte Äpfel und Tee aus dem Supermarkt bringen?' },
          { speaker: 'Nachricht 13', text: 'Guten Tag Herr Nabil, Ihr Termin beim Augenarzt ist morgen um 9:15 Uhr in Raum 3. Bitte kommen Sie pünktlich!' },
          { speaker: 'Nachricht 14', text: 'Hallo Lena, ich habe heute Rückenschmerzen und gehe nicht ins Fitnessstudio. Ich mache lieber einen ruhigen Abend.' },
          { speaker: 'Nachricht 15', text: 'Hier spricht die Sonnen-Apotheke. Ihre Salbe kostet 6,20 Euro und ist ab morgen früh 8:30 Uhr da.' },
        ],
        items: [
          { number: 11, prompt: 'Bis wann kann Frau Klein das Rezept abholen?', options: { a: 'Bis 15 Uhr.', b: 'Bis 17 Uhr.', c: 'Bis 19 Uhr.' }, correctKey: 'b', explanationDe: 'Heute bis 17 Uhr.' },
          { number: 12, prompt: 'Was möchte der kranke Sohn haben?', options: { a: 'Äpfel und Tee.', b: 'Pizza und Cola.', c: 'Brot und Käse.' }, correctKey: 'a', explanationDe: 'Äpfel und Tee.' },
          { number: 13, prompt: 'Zu welchem Arzt geht Herr Nabil morgen?', options: { a: 'Zum Zahnarzt.', b: 'Zum Hausarzt.', c: 'Zum Augenarzt.' }, correctKey: 'c', explanationDe: 'Termin beim Augenarzt um 9:15 Uhr.' },
          { number: 14, prompt: 'Was macht die Freundin heute Abend?', options: { a: 'Sie geht ins Fitnessstudio.', b: 'Sie bleibt ruhig zu Hause.', c: 'Sie geht ins Kino.' }, correctKey: 'b', explanationDe: 'Wegen Rückenschmerzen macht sie einen ruhigen Abend.' },
          { number: 15, prompt: 'Ab wann ist die Salbe in der Apotheke da?', options: { a: 'Ab heute Abend.', b: 'Ab morgen 8:30 Uhr.', c: 'Erst am Montag.' }, correctKey: 'b', explanationDe: 'Ab morgen früh 8:30 Uhr.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die zwei Texte und entscheiden Sie: richtig oder falsch (16–20)?',
        texts: [
          {
            id: 'a1-4-t1',
            title: 'E-Mail an die Lehrerin',
            body: 'Liebe Frau Weber,\nmein Sohn Sami ist heute leider krank. Er hat Husten und 38,5 Grad Fieber. Wir gehen heute um 10 Uhr zum Kinderarzt. Sami kann heute und morgen nicht in die Schule kommen.\nViele Grüße\nAmira Haddad',
          },
          {
            id: 'a1-4-t2',
            title: 'Praxis Dr. König – Sprechzeiten',
            body: 'Montag, Dienstag, Donnerstag: 8:00–12:00 Uhr und 15:00–18:00 Uhr\nMittwoch & Freitag: 8:00–12:00 Uhr\nSamstag & Sonntag geschlossen.',
          },
        ],
        items: [
          { number: 16, statement: 'Sami hat Fieber und Husten.', correctKey: 'richtig', explanationDe: 'Er hat Husten und 38,5 Grad Fieber.' },
          { number: 17, statement: 'Amira geht mit Sami erst morgen zum Arzt.', correctKey: 'falsch', explanationDe: 'Sie gehen heute um 10 Uhr.' },
          { number: 18, statement: 'Sami bleibt zwei Tage zu Hause.', correctKey: 'richtig', explanationDe: 'Er kann heute und morgen nicht in die Schule kommen.' },
          { number: 19, statement: 'Am Mittwoch Nachmittag ist die Praxis Dr. König geöffnet.', correctKey: 'falsch', explanationDe: 'Mittwoch nur von 8:00 bis 12:00 Uhr.' },
          { number: 20, statement: 'Am Donnerstag kann man um 16 Uhr zum Arzt gehen.', correctKey: 'richtig', explanationDe: 'Donnerstag Nachmittag 15:00–18:00 Uhr.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie die fünf Situationen (21–25). Welche Seite (a oder b) passt?',
        items: [
          {
            number: 21,
            situation: 'Sie suchen eine Apotheke, die heute Nacht geöffnet hat.',
            adA: { url: 'www.apotheken-notdienst.de', title: 'Apotheken-Notdienst', body: 'Finden Sie sofort geöffnete Apotheken in der Nacht und am Sonntag.' },
            adB: { url: 'www.parfuem-welt.de', title: 'Parfüm & Kosmetik', body: 'Cremes, Seifen und Parfüm günstig online bestellen.' },
            correctKey: 'a',
            explanationDe: 'Seite a zeigt den Nacht-Notdienst der Apotheken.',
          },
          {
            number: 22,
            situation: 'Sie möchten einen Termin beim Zahnarzt online buchen.',
            adA: { url: 'www.zahnarzt-termin-online.de', title: 'Praxis Dr. Lächeln', body: 'Buchen Sie Ihren Zahnarzttermin einfach online – auch für neue Patienten.' },
            adB: { url: 'www.zahnbuersten-shop.de', title: 'Elektrische Zahnbürsten', body: 'Günstige Zahnbürsten und Zahnpasta direkt nach Hause.' },
            correctKey: 'a',
            explanationDe: 'Auf Seite a kann man direkt einen Zahnarzttermin buchen.',
          },
          {
            number: 23,
            situation: 'Sie möchten am Abend schwimmen gehen.',
            adA: { url: 'www.hallenbad-stadt.de', title: 'Stadtbad Zentral', body: 'Geöffnet Mo–So 7:00 bis 21:00 Uhr. Eintritt 4,50 €.' },
            adB: { url: 'www.bademode-sommer.de', title: 'Badeanzüge & Handtücher', body: 'Neue Kollektion für den Strandurlaub.' },
            correctKey: 'a',
            explanationDe: 'Das Stadtbad hat bis 21 Uhr geöffnet.',
          },
          {
            number: 24,
            situation: 'Sie suchen einen Kinderarzt in Ihrer Stadt.',
            adA: { url: 'www.kinderarzt-suche.de', title: 'Kinderärzte in Ihrer Nähe', body: 'Adressen, Sprachen und Öffnungszeiten aller Kinderarztpraxen.' },
            adB: { url: 'www.spielzeug-kinder.de', title: 'Spielzeugland', body: 'Puppen, Autos und Bücher für Kinder von 1 bis 10 Jahren.' },
            correctKey: 'a',
            explanationDe: 'Seite a listet Kinderarztpraxen auf.',
          },
          {
            number: 25,
            situation: 'Sie brauchen eine neue Brille.',
            adA: { url: 'www.optik-sehen.de', title: 'Optik Klar', body: 'Brillen, Kontaktlinsen und kostenloser Sehtest.' },
            adB: { url: 'www.uhren-schmuck.de', title: 'Uhren & Ringe', body: 'Schöne Geschenke für Geburtstag und Hochzeit.' },
            correctKey: 'a',
            explanationDe: 'Optik Klar bietet Brillen und Sehtests.',
          },
        ],
      },
      teil3: {
        instructionDe: 'Lesen Sie die fünf Schilder (26–30). Richtig oder falsch?',
        items: [
          { number: 26, contextTitle: 'Im Wartezimmer', contextText: 'Bitte schalten Sie Ihr Handy auf lautlos!', statement: 'Im Wartezimmer soll das Handy nicht laut klingeln.', correctKey: 'richtig', explanationDe: 'Auf lautlos schalten.' },
          { number: 27, contextTitle: 'Am Krankenhaus', contextText: 'Notaufnahme: 24 Stunden geöffnet (Eingang Süd).', statement: 'Die Notaufnahme ist nachts geschlossen.', correctKey: 'falsch', explanationDe: 'Sie ist 24 Stunden geöffnet.' },
          { number: 28, contextTitle: 'In der Apotheke', contextText: 'Bitte warten Sie hinter der gelben Linie.', statement: 'Man soll bis zur gelben Linie Abstand halten.', correctKey: 'richtig', explanationDe: 'Hinter der gelben Linie warten.' },
          { number: 29, contextTitle: 'Im Fitnessstudio', contextText: 'Bitte saubere Sportschuhe und ein Handtuch mitbringen!', statement: 'Man braucht für das Training ein Handtuch.', correctKey: 'richtig', explanationDe: 'Sportschuhe und Handtuch mitbringen.' },
          { number: 30, contextTitle: 'An der Arztpraxis', contextText: 'Wir machen Urlaub vom 1. bis 10. August.', statement: 'Am 5. August kann man hier zum Arzt gehen.', correctKey: 'falsch', explanationDe: 'Vom 1. bis 10. August ist Urlaub.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Ihre Freundin Fatima meldet sich beim Arzt an. Ergänzen Sie die 5 Angaben.',
        formTitle: 'Patientenkarte – Praxis Dr. Lindner',
        contextText:
          'Frau Fatima Al-Mansour ist am 25.09.1992 geboren. Sie wohnt in der Marktstraße 7, 60311 Frankfurt. Ihre Krankenkasse ist die TK. Sie hat heute starke Halsschmerzen.',
        gaps: [
          { number: 1, label: 'Name', acceptedAnswers: ['Fatima Al-Mansour', 'Al-Mansour, Fatima'], displayAnswer: 'Fatima Al-Mansour', explanationDe: 'Fatima Al-Mansour.' },
          { number: 2, label: 'Geburtsdatum', acceptedAnswers: ['25.09.1992', '25.9.1992'], displayAnswer: '25.09.1992', explanationDe: '25.09.1992.' },
          { number: 3, label: 'Wohnort', acceptedAnswers: ['Frankfurt', '60311 Frankfurt'], displayAnswer: '60311 Frankfurt', explanationDe: '60311 Frankfurt.' },
          { number: 4, label: 'Krankenkasse', acceptedAnswers: ['TK'], displayAnswer: 'TK', explanationDe: 'TK.' },
          { number: 5, label: 'Beschwerden', acceptedAnswers: ['Halsschmerzen', 'starke Halsschmerzen'], displayAnswer: 'Halsschmerzen', explanationDe: 'Starke Halsschmerzen.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze Nachricht (ca. 30 Wörter) an die Arztpraxis Dr. Weber.',
        situation: 'Sie haben morgen einen Termin, können aber nicht kommen.',
        leitpunkte: [
          'Schreiben Sie, dass Sie den Termin morgen absagen müssen.',
          'Nennen Sie kurz den Grund (z. B. Arbeit oder Reise).',
          'Bitten Sie um einen neuen Termin nächste Woche.',
        ],
        minWords: 30,
        redemittel: [
          'Sehr geehrte Damen und Herren, ich habe morgen um ... Uhr einen Termin.',
          'Leider kann ich nicht kommen, weil ...',
          'Haben Sie nächste Woche einen neuen Termin für mich?',
        ],
        modelSolution:
          'Sehr geehrte Damen und Herren,\n\nich habe morgen um 10 Uhr einen Termin bei Dr. Weber. Leider kann ich nicht kommen, weil ich morgen lange arbeiten muss. Haben Sie nächste Woche am Dienstag einen neuen Termin für mich? Vielen Dank!\n\nMit freundlichen Grüßen\n[Name]',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Sich vorstellen, buchstabieren & Zahlen (~3 Min.)',
        instructionDe: 'Stellen Sie sich vor, buchstabieren Sie Ihren Namen und nennen Sie Ihr Alter und Ihre Postleitzahl.',
        keywords: ['Name', 'Alter', 'Wohnort', 'Postleitzahl', 'Sport / Hobby'],
        spellWord: 'H-A-D-D-A-D (Haddad)',
        phoneNumber: '60311 (PLZ) · 0174 – 22 90 11 4',
        sampleIntro:
          'Guten Tag! Ich heiße Nadia Haddad, bin 27 Jahre alt und wohne in Frankfurt. Meine Postleitzahl ist 6-0-3-1-1. Ich schwimme gern und trinke gern Tee.',
      },
      teil2: {
        title: 'Teil 2: Wortkarten – Thema Gesundheit & Sport (~6 Min.)',
        instructionDe: 'Stellen Sie Fragen zu den Wortkarten und antworten Sie.',
        themeLabel: 'Thema: Gesundheit & Sport',
        wordCards: [
          { word: 'Sport', sampleQuestion: 'Welchen Sport machst du gern?', sampleAnswer: 'Ich gehe gern spazieren und spiele manchmal Fußball.' },
          { word: 'Arzt', sampleQuestion: 'Gehst du oft zum Arzt?', sampleAnswer: 'Nein, zum Glück nur selten, einmal im Jahr zur Kontrolle.' },
          { word: 'Obst', sampleQuestion: 'Welches Obst isst du am liebsten?', sampleAnswer: 'Ich esse am liebsten Äpfel, Bananen und Orangen.' },
          { word: 'Fahrrad', sampleQuestion: 'Fährst du gern Fahrrad?', sampleAnswer: 'Ja, im Sommer fahre ich jeden Tag mit dem Fahrrad.' },
        ],
      },
      teil3: {
        title: 'Teil 3: Bildkarten – Bitten formulieren & reagieren (~6 Min.)',
        instructionDe: 'Formulieren Sie eine Bitte zur Bildkarte und reagieren Sie.',
        pictureCards: [
          { cardLabel: 'Eine Tasse Tee', iconCue: '🍵', sampleRequest: 'Mir ist kalt. Kannst du mir bitte einen heißen Tee machen?', sampleReaction: 'Ja, sehr gern! Möchtest du Honig dazu?' },
          { cardLabel: 'Medikamente / Tabletten', iconCue: '💊', sampleRequest: 'Ich habe Kopfschmerzen. Haben Sie bitte Tabletten dafür?', sampleReaction: 'Ja, nehmen Sie eine Tablette mit viel Wasser.' },
          { cardLabel: 'Ein Arzttermin-Kalender', iconCue: '📅', sampleRequest: 'Ich brauche bitte einen Termin für morgen.', sampleReaction: 'Gern! Passt Ihnen 11 Uhr?' },
          { cardLabel: 'Ein Pflaster', iconCue: '🩹', sampleRequest: 'Au, mein Finger! Hast du bitte ein Pflaster für mich?', sampleReaction: 'Oh je! Ja, hier ist sofort ein Pflaster.' },
        ],
      },
    },
  },

  /* ==========================================================================
   * TELC A1 — MODELLPRÜFUNG 5: Freizeit, Feste & Freunde
   * ======================================================================== */
  {
    id: 'telc-a1-modell-5',
    level: 'A1',
    examNumber: 5,
    label: 'telc Deutsch A1 · Modellprüfung 5',
    themeDe: 'Freizeit, Feste & Freunde',
    themeAr: 'أوقات الفراغ والحفلات والأصدقاء',
    isFreeForGuests: false,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören sechs kurze Gespräche (1–6). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Gespräch 1', text: 'Frau: Was machst du heute Abend? – Mann: Ich gehe mit meinem Bruder ins Kino. Der Film fängt um 20 Uhr an.' },
          { speaker: 'Gespräch 2', text: 'Freundin: Welche Musik hörst du gern? – Freund: Ich höre gern arabische Musik und Pop, aber keinen Rock.' },
          { speaker: 'Gespräch 3', text: 'Mann: Wann hast du Geburtstag, Lena? – Frau: Am 15. Mai! Ich werde 24 Jahre alt.' },
          { speaker: 'Gespräch 4', text: 'Kunde: Was kostet eine Eintrittskarte für das Konzert? – Verkäuferin: 18 Euro für Erwachsene, 10 Euro für Schüler.' },
          { speaker: 'Gespräch 5', text: 'Freund: Treffen wir uns am See oder im Park? – Freundin: Im Park! Da ist es näher für mich.' },
          { speaker: 'Gespräch 6', text: 'Frau: Spielst du ein Instrument? – Mann: Ja, ich spiele Gitarre – schon seit fünf Jahren.' },
        ],
        items: [
          { number: 1, prompt: 'Wann beginnt der Kinofilm?', options: { a: 'Um 18 Uhr.', b: 'Um 20 Uhr.', c: 'Um 21 Uhr.' }, correctKey: 'b', explanationDe: 'Der Film fängt um 20 Uhr an.' },
          { number: 2, prompt: 'Welche Musik mag der Freund NICHT?', options: { a: 'Pop.', b: 'Arabische Musik.', c: 'Rock.' }, correctKey: 'c', explanationDe: 'Er hört keinen Rock.' },
          { number: 3, prompt: 'Wann hat Lena Geburtstag?', options: { a: 'Am 15. März.', b: 'Am 15. Mai.', c: 'Am 24. Mai.' }, correctKey: 'b', explanationDe: 'Am 15. Mai.' },
          { number: 4, prompt: 'Was kostet das Ticket für einen Schüler?', options: { a: '10 Euro.', b: '15 Euro.', c: '18 Euro.' }, correctKey: 'a', explanationDe: '10 Euro für Schüler.' },
          { number: 5, prompt: 'Wo treffen sich die Freunde?', options: { a: 'Am See.', b: 'Im Café.', c: 'Im Park.' }, correctKey: 'c', explanationDe: 'Im Park, weil es näher ist.' },
          { number: 6, prompt: 'Welches Instrument spielt der Mann?', options: { a: 'Klavier.', b: 'Gitarre.', c: 'Geige.' }, correctKey: 'b', explanationDe: 'Er spielt Gitarre.' },
        ],
      },
      teil2: {
        instructionDe: 'Sie hören vier Durchsagen (7–10). Richtig oder falsch?',
        transcript: [
          { speaker: 'Durchsage 7 (Kino)', text: 'Liebe Gäste, Saal 4 für den Film „Mein Sommer“ ist jetzt geöffnet. Viel Spaß!' },
          { speaker: 'Durchsage 8 (Museum)', text: 'Am Sonntag ist der Eintritt in unser Museum für Kinder unter 12 Jahren kostenlos.' },
          { speaker: 'Durchsage 9 (Stadtfest)', text: 'Um 16 Uhr spielt die Band „Nordwind“ auf der großen Bühne am Marktplatz.' },
          { speaker: 'Durchsage 10 (Zoo)', text: 'Bitte füttern Sie die Tiere im Zoo nicht! Sie bekommen von uns spezielles Futter.' },
        ],
        items: [
          { number: 7, statement: 'Die Besucher können jetzt in Kinosaal 4 gehen.', correctKey: 'richtig', explanationDe: 'Saal 4 ist jetzt geöffnet.' },
          { number: 8, statement: 'Kinder unter 12 Jahren zahlen am Sonntag keinen Eintritt.', correctKey: 'richtig', explanationDe: 'Für Kinder unter 12 kostenlos.' },
          { number: 9, statement: 'Die Band spielt um 18 Uhr.', correctKey: 'falsch', explanationDe: 'Sie spielt um 16 Uhr.' },
          { number: 10, statement: 'Besucher sollen den Tieren im Zoo Brot geben.', correctKey: 'falsch', explanationDe: 'Bitte füttern Sie die Tiere nicht.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf Telefonnachrichten (11–15). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Nachricht 11', text: 'Hallo Amir, hier ist Jonas! Wir grillen am Samstag ab 16 Uhr im Garten. Bring bitte deine Gitarre mit!' },
          { speaker: 'Nachricht 12', text: 'Hallo Sara, hier ist Miriam. Ich habe zwei Karten für das Theater am Freitagabend um 19 Uhr. Kommst du mit?' },
          { speaker: 'Nachricht 13', text: 'Hallo Omar, ich warte vor dem Kino. Mein Bus hatte Verspätung, ich bin in fünf Minuten da!' },
          { speaker: 'Nachricht 14', text: 'Hallo Papa, wir sind im Park beim Fußballspielen. Um 18 Uhr kommen wir zum Essen nach Hause.' },
          { speaker: 'Nachricht 15', text: 'Hallo Katja, alles Gute zum Geburtstag! Ich bringe dir morgen Blumen und Schokolade vorbei!' },
        ],
        items: [
          { number: 11, prompt: 'Was soll Amir zum Grillen mitbringen?', options: { a: 'Einen Salat.', b: 'Seine Gitarre.', c: 'Getränke.' }, correctKey: 'b', explanationDe: 'Bring bitte deine Gitarre mit.' },
          { number: 12, prompt: 'Wohin möchte Miriam am Freitag gehen?', options: { a: 'Ins Theater.', b: 'Ins Schwimmbad.', c: 'In ein Konzert.' }, correctKey: 'a', explanationDe: 'Sie hat Karten für das Theater.' },
          { number: 13, prompt: 'Warum kommt der Freund später?', options: { a: 'Sein Fahrrad ist kaputt.', b: 'Der Bus hatte Verspätung.', c: 'Er hat verschlafen.' }, correctKey: 'b', explanationDe: 'Sein Bus hatte Verspätung.' },
          { number: 14, prompt: 'Wann kommen die Kinder nach Hause?', options: { a: 'Um 16 Uhr.', b: 'Um 17 Uhr.', c: 'Um 18 Uhr.' }, correctKey: 'c', explanationDe: 'Um 18 Uhr zum Essen.' },
          { number: 15, prompt: 'Was schenkt die Freundin Katja?', options: { a: 'Ein Buch.', b: 'Blumen und Schokolade.', c: 'Eine Tasche.' }, correctKey: 'b', explanationDe: 'Blumen und Schokolade.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die zwei Texte und entscheiden Sie: richtig oder falsch (16–20)?',
        texts: [
          {
            id: 'a1-5-t1',
            title: 'Einladung zum Sommerfest',
            body: 'Liebe Freunde!\nAm Sonntag, den 12. Juli, machen wir ein großes Picknick am See! Wir treffen uns um 14 Uhr am Bootsverleih. Jeder bringt etwas zum Essen oder Trinken mit. Bei Regen feiern wir bei mir zu Hause.\nEuer Lukas',
          },
          {
            id: 'a1-5-t2',
            title: 'Kinoprogramm Samstag',
            body: '15:00 Uhr: Der kleine Bär (Kinderfilm) – Eintritt 6 €\n18:00 Uhr: Sommer in Rom (Komödie) – Eintritt 9 €\n20:30 Uhr: Nacht in Berlin (Krimi) – Eintritt 10 €',
          },
        ],
        items: [
          { number: 16, statement: 'Das Picknick von Lukas ist am Samstag.', correctKey: 'falsch', explanationDe: 'Es ist am Sonntag, den 12. Juli.' },
          { number: 17, statement: 'Wenn es regnet, findet das Fest bei Lukas zu Hause statt.', correctKey: 'richtig', explanationDe: 'Bei Regen feiern sie bei ihm zu Hause.' },
          { number: 18, statement: 'Um 15 Uhr läuft ein Kinderfilm.', correctKey: 'richtig', explanationDe: 'Der kleine Bär (Kinderfilm) um 15 Uhr.' },
          { number: 19, statement: 'Die Komödie um 18 Uhr kostet 10 Euro.', correctKey: 'falsch', explanationDe: 'Sie kostet 9 Euro.' },
          { number: 20, statement: 'Abends um 20:30 Uhr zeigt das Kino einen Krimi.', correctKey: 'richtig', explanationDe: 'Nacht in Berlin (Krimi) um 20:30 Uhr.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie die fünf Situationen (21–25). Welche Seite (a oder b) passt?',
        items: [
          {
            number: 21,
            situation: 'Sie möchten heute Abend ins Kino gehen und die Zeiten sehen.',
            adA: { url: 'www.kino-stern.de', title: 'Kino Stern Programm', body: 'Alle Filme heute und morgen mit Uhrzeiten und Tickets.' },
            adB: { url: 'www.fernseher-kaufen.de', title: 'TV & Technik Shop', body: 'Neue Fernseher und Lautsprecher für Ihr Wohnzimmer.' },
            correctKey: 'a',
            explanationDe: 'Kino Stern zeigt das aktuelle Filmprogramm.',
          },
          {
            number: 22,
            situation: 'Sie suchen ein schönes Geburtstagsgeschenk für Ihre Mutter (Blumen).',
            adA: { url: 'www.blumen-express.de', title: 'Frische Blumensträuße', body: 'Rosen, Tulpen und bunte Sträuße mit Grußkarte direkt nach Hause.' },
            adB: { url: 'www.werkzeug-bau.de', title: 'Baumarkt Online', body: 'Hammer, Bohrmaschinen und Schrauben.' },
            correctKey: 'a',
            explanationDe: 'Blumen-Express bietet frische Blumensträuße.',
          },
          {
            number: 23,
            situation: 'Sie möchten am Wochenende Fußball in einem Verein spielen.',
            adA: { url: 'www.sv-eintracht.de', title: 'Sportverein Eintracht', body: 'Fußball, Volleyball und Tischtennis für Anfänger und Fortgeschrittene.' },
            adB: { url: 'www.stadion-tickets.de', title: 'Bundesliga Tickets', body: 'Eintrittskarten für Profispiele im Stadion.' },
            correctKey: 'a',
            explanationDe: 'Beim Sportverein Eintracht kann man selbst Fußball spielen.',
          },
          {
            number: 24,
            situation: 'Sie möchten Gitarre lernen.',
            adA: { url: 'www.musikschule-klang.de', title: 'Musikschule Klang', body: 'Gitarren-, Klavier- und Gesangsunterricht für Erwachsene und Kinder.' },
            adB: { url: 'www.radio-hits.de', title: 'Webradio Live', body: 'Hören Sie 24 Stunden kostenlose Musik am Computer.' },
            correctKey: 'a',
            explanationDe: 'Die Musikschule Klang bietet Gitarrenunterricht.',
          },
          {
            number: 25,
            situation: 'Sie möchten mit Ihren Kindern am Sonntag in den Zoo gehen.',
            adA: { url: 'www.tierpark-sonne.de', title: 'Tierpark Sonne', body: 'Täglich 9–18 Uhr geöffnet. Elefanten, Löwen, Spielplatz und Café.' },
            adB: { url: 'www.hundefutter-shop.de', title: 'Alles für Haustiere', body: 'Futter und Spielzeug für Hunde und Katzen.' },
            correctKey: 'a',
            explanationDe: 'Tierpark Sonne ist der Zoo mit Öffnungszeiten.',
          },
        ],
      },
      teil3: {
        instructionDe: 'Lesen Sie die fünf Schilder (26–30). Richtig oder falsch?',
        items: [
          { number: 26, contextTitle: 'Im Museum', contextText: 'Fotos ohne Blitz erlaubt.', statement: 'Man darf hier Fotos mit Blitz machen.', correctKey: 'falsch', explanationDe: 'Nur ohne Blitz erlaubt.' },
          { number: 27, contextTitle: 'Im Park', contextText: 'Grillen ist nur auf der Wiese am See erlaubt.', statement: 'Man darf auf der Wiese am See grillen.', correctKey: 'richtig', explanationDe: 'Dort ist Grillen erlaubt.' },
          { number: 28, contextTitle: 'Am Spielplatz', contextText: 'Spielplatz für Kinder bis 12 Jahre · Geöffnet bis 20:00 Uhr.', statement: 'Abends um 22 Uhr darf man hier noch laut spielen.', correctKey: 'falsch', explanationDe: 'Nur bis 20 Uhr geöffnet.' },
          { number: 29, contextTitle: 'Im Konzertsaal', contextText: 'Kein Essen und keine Getränke im Saal!', statement: 'Man darf keine Cola mit in den Konzertsaal nehmen.', correctKey: 'richtig', explanationDe: 'Keine Getränke im Saal.' },
          { number: 30, contextTitle: 'An der Bibliothek', contextText: 'Eintritt und Lesen vor Ort für alle kostenlos!', statement: 'Man muss bezahlen, um in der Bibliothek eine Zeitung zu lesen.', correctKey: 'falsch', explanationDe: 'Lesen vor Ort ist kostenlos.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Ihr Freund Herr Bilal Mansour meldet sich im Sportverein an. Ergänzen Sie die 5 Angaben.',
        formTitle: 'Mitgliedsantrag – Sportverein Blau-Weiß',
        contextText:
          'Herr Bilal Mansour wohnt in der Parkstraße 4, 44137 Dortmund. Er ist 26 Jahre alt. Er möchte ab dem 01.09.2026 in der Gruppe Fußball spielen. Der Monatsbeitrag ist 15 Euro.',
        gaps: [
          { number: 1, label: 'Vor- und Nachname', acceptedAnswers: ['Bilal Mansour', 'Mansour, Bilal'], displayAnswer: 'Bilal Mansour', explanationDe: 'Bilal Mansour.' },
          { number: 2, label: 'Straße und Hausnummer', acceptedAnswers: ['Parkstraße 4', 'Parkstr. 4'], displayAnswer: 'Parkstraße 4', explanationDe: 'Parkstraße 4.' },
          { number: 3, label: 'Wohnort', acceptedAnswers: ['Dortmund', '44137 Dortmund'], displayAnswer: '44137 Dortmund', explanationDe: '44137 Dortmund.' },
          { number: 4, label: 'Sportart', acceptedAnswers: ['Fußball', 'Fussball'], displayAnswer: 'Fußball', explanationDe: 'Gruppe Fußball.' },
          { number: 5, label: 'Beginn', acceptedAnswers: ['01.09.2026', '1.9.2026'], displayAnswer: '01.09.2026', explanationDe: 'Ab dem 01.09.2026.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze E-Mail (ca. 30 Wörter) an Ihre Freundin Anna.',
        situation: 'Anna hat Sie zu ihrem Geburtstag eingeladen. Sie antworten ihr.',
        leitpunkte: [
          'Danken Sie für die Einladung und sagen Sie, dass Sie kommen.',
          'Fragen Sie, ob Sie etwas mitbringen sollen.',
          'Fragen Sie nach dem Weg oder der Uhrzeit.',
        ],
        minWords: 30,
        redemittel: [
          'Liebe Anna, vielen Dank für deine Einladung!',
          'Ich komme sehr gern zu deiner Party.',
          'Soll ich einen Kuchen oder Getränke mitbringen?',
        ],
        modelSolution:
          'Liebe Anna,\n\nvielen Dank für deine Einladung zum Geburtstag! Ich komme sehr gern am Samstag. Soll ich einen Salat oder Saft mitbringen? Um wie viel Uhr fängt die Party an? Bis Samstag!\n\nLiebe Grüße\n[Name]',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Sich vorstellen, buchstabieren & Zahlen (~3 Min.)',
        instructionDe: 'Stellen Sie sich vor, buchstabieren Sie Ihren Vornamen und nennen Sie Ihr Geburtsdatum.',
        keywords: ['Name', 'Alter', 'Land', 'Wohnort', 'Freizeit', 'Freunde'],
        spellWord: 'Y-O-U-S-S-E-F (Youssef)',
        phoneNumber: '12.05.1997 · 0163 – 88 12 45 0',
        sampleIntro:
          'Hallo! Ich bin Youssef, man buchstabiert das Y-O-U-S-S-E-F. Ich bin 28 Jahre alt, komme aus Marokko und wohne in Dortmund. Am Wochenende treffe ich gern Freunde und höre Musik.',
      },
      teil2: {
        title: 'Teil 2: Wortkarten – Thema Freizeit & Feste (~6 Min.)',
        instructionDe: 'Stellen Sie Fragen zu den Wortkarten und antworten Sie.',
        themeLabel: 'Thema: Freizeit & Feste',
        wordCards: [
          { word: 'Kino', sampleQuestion: 'Gehst du gern ins Kino?', sampleAnswer: 'Ja, ich sehe gern lustige Filme mit Freunden.' },
          { word: 'Geburtstag', sampleQuestion: 'Wie feierst du deinen Geburtstag?', sampleAnswer: 'Ich koche mit meiner Familie und wir essen Kuchen.' },
          { word: 'Musik', sampleQuestion: 'Welche Musik hörst du am liebsten?', sampleAnswer: 'Ich höre sehr gern Popmusik und traditionelle Musik.' },
          { word: 'Sonntag', sampleQuestion: 'Was machst du am Sonntag?', sampleAnswer: 'Am Sonntag gehe ich im Park spazieren und lese.' },
        ],
      },
      teil3: {
        title: 'Teil 3: Bildkarten – Bitten formulieren & reagieren (~6 Min.)',
        instructionDe: 'Formulieren Sie eine Bitte zur Bildkarte und reagieren Sie.',
        pictureCards: [
          { cardLabel: 'Ein Lautsprecher / Musik', iconCue: '🔊', sampleRequest: 'Entschuldigung, kannst du die Musik bitte etwas leiser machen?', sampleReaction: 'Ja, klar, tut mir leid!' },
          { cardLabel: 'Ein Buch', iconCue: '📖', sampleRequest: 'Kannst du mir bitte dieses Buch ausleihen?', sampleReaction: 'Sehr gern, du kannst es zwei Wochen behalten.' },
          { cardLabel: 'Ein Fußball', iconCue: '⚽', sampleRequest: 'Wollen wir heute Nachmittag im Park Fußball spielen?', sampleReaction: 'Super Idee! Ich bringe den Ball mit.' },
          { cardLabel: 'Ein Stück Kuchen', iconCue: '🍰', sampleRequest: 'Kann ich bitte noch ein Stück Kuchen haben?', sampleReaction: 'Natürlich! Bedien dich gern!' },
        ],
      },
    },
  },

  /* ==========================================================================
   * TELC A1 — MODELLPRÜFUNG 6: Sprachkurs, Arbeit & Termine
   * ======================================================================== */
  {
    id: 'telc-a1-modell-6',
    level: 'A1',
    examNumber: 6,
    label: 'telc Deutsch A1 · Modellprüfung 6',
    themeDe: 'Sprachkurs, Arbeit & Termine',
    themeAr: 'دورة اللغة والعمل والمواعيد',
    isFreeForGuests: false,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören sechs kurze Gespräche (1–6). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Gespräch 1', text: 'Lehrer: Auf welcher Seite ist die Übung? – Schülerin: Auf Seite 28, Übung zwei!' },
          { speaker: 'Gespräch 2', text: 'Frau: Wo arbeitest du, Amir? – Mann: Ich arbeite in einer Bäckerei im Zentrum. Ich fange um 6 Uhr an.' },
          { speaker: 'Gespräch 3', text: 'Mann: Wann haben wir die Prüfung? – Frau: Am Mittwoch, den 14. Juni, um 9 Uhr.' },
          { speaker: 'Gespräch 4', text: 'Kollegin: Hast du morgen Zeit für ein Gespräch? – Kollege: Vormittags nicht, aber um 15 Uhr passt es gut.' },
          { speaker: 'Gespräch 5', text: 'Student: Wie viel kostet das Deutschbuch? – Verkäuferin: 19 Euro. Das Arbeitsbuch kostet 14 Euro.' },
          { speaker: 'Gespräch 6', text: 'Frau: Wie kommst du zum Kurs? – Mann: Ich fahre mit der U-Bahn. Das dauert nur zehn Minuten.' },
        ],
        items: [
          { number: 1, prompt: 'Auf welcher Seite ist die Übung?', options: { a: 'Seite 18.', b: 'Seite 28.', c: 'Seite 38.' }, correctKey: 'b', explanationDe: 'Auf Seite 28, Übung zwei.' },
          { number: 2, prompt: 'Wann beginnt Amir seine Arbeit?', options: { a: 'Um 6 Uhr.', b: 'Um 8 Uhr.', c: 'Um 9 Uhr.' }, correctKey: 'a', explanationDe: 'Er fängt um 6 Uhr in der Bäckerei an.' },
          { number: 3, prompt: 'An welchem Tag ist die Prüfung?', options: { a: 'Am Montag.', b: 'Am Dienstag.', c: 'Am Mittwoch.' }, correctKey: 'c', explanationDe: 'Am Mittwoch, den 14. Juni.' },
          { number: 4, prompt: 'Wann hat der Kollege morgen Zeit?', options: { a: 'Um 10 Uhr.', b: 'Um 15 Uhr.', c: 'Um 18 Uhr.' }, correctKey: 'b', explanationDe: 'Um 15 Uhr passt es gut.' },
          { number: 5, prompt: 'Was kostet das Arbeitsbuch?', options: { a: '14 Euro.', b: '19 Euro.', c: '33 Euro.' }, correctKey: 'a', explanationDe: 'Das Arbeitsbuch kostet 14 Euro.' },
          { number: 6, prompt: 'Wie fährt der Mann zum Deutschkurs?', options: { a: 'Mit dem Bus.', b: 'Mit dem Fahrrad.', c: 'Mit der U-Bahn.' }, correctKey: 'c', explanationDe: 'Er fährt zehn Minuten mit der U-Bahn.' },
        ],
      },
      teil2: {
        instructionDe: 'Sie hören vier Durchsagen (7–10). Richtig oder falsch?',
        transcript: [
          { speaker: 'Durchsage 7 (Sprachschule)', text: 'Achtung: Der Kurs A1 von Frau Klein findet heute in Raum 14 statt, nicht in Raum 8.' },
          { speaker: 'Durchsage 8 (Büro)', text: 'Liebe Mitarbeiter, unsere Kaffeepause ist heute um 10:30 Uhr in der Küche im ersten Stock.' },
          { speaker: 'Durchsage 9 (Jobcenter)', text: 'Unser Haus ist am Freitag ab 12 Uhr geschlossen. Bitte kommen Sie am Montag ab 8 Uhr wieder.' },
          { speaker: 'Durchsage 10 (Bibliothek)', text: 'Hier können Sie kostenlos das WLAN nutzen. Das Passwort erhalten Sie an der Information.' },
        ],
        items: [
          { number: 7, statement: 'Der Kurs A1 ist heute in Raum 14.', correctKey: 'richtig', explanationDe: 'Er findet heute in Raum 14 statt.' },
          { number: 8, statement: 'Die Kaffeepause ist im Erdgeschoss.', correctKey: 'falsch', explanationDe: 'Sie ist im ersten Stock.' },
          { number: 9, statement: 'Am Freitag Nachmittag ist das Jobcenter geöffnet.', correctKey: 'falsch', explanationDe: 'Am Freitag ab 12 Uhr geschlossen.' },
          { number: 10, statement: 'Das WLAN in der Bibliothek ist kostenlos.', correctKey: 'richtig', explanationDe: 'Man kann es kostenlos nutzen.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf Telefonnachrichten (11–15). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Nachricht 11', text: 'Hallo Mina, hier ist Frau Sommer aus der Sprachschule. Morgen fällt der Unterricht leider aus. Wir sehen uns am Donnerstag!' },
          { speaker: 'Nachricht 12', text: 'Guten Tag Herr Karim, hier ist die Firma Nordbau. Wir möchten Sie gern am Freitag um 11 Uhr zu einem Gespräch einladen.' },
          { speaker: 'Nachricht 13', text: 'Hallo Omar, hier ist Max aus dem Deutschkurs. Kannst du mir heute Abend ein Foto von den Hausaufgaben schicken?' },
          { speaker: 'Nachricht 14', text: 'Guten Tag, hier ist das Bürgeramt. Ihr neuer Personalausweis ist fertig! Sie können ihn in Zimmer 12 abholen.' },
          { speaker: 'Nachricht 15', text: 'Hallo Mama, ich arbeite heute bis 17 Uhr und kaufe danach noch Brot ein. Ich bin um 17:30 Uhr zu Hause.' },
        ],
        items: [
          { number: 11, prompt: 'Wann ist der nächste Deutschunterricht?', options: { a: 'Morgen.', b: 'Am Donnerstag.', c: 'Nächste Woche.' }, correctKey: 'b', explanationDe: 'Morgen fällt er aus; nächster Termin Donnerstag.' },
          { number: 12, prompt: 'Wann hat Herr Karim das Gespräch bei Nordbau?', options: { a: 'Am Donnerstag um 11 Uhr.', b: 'Am Freitag um 11 Uhr.', c: 'Am Freitag um 15 Uhr.' }, correctKey: 'b', explanationDe: 'Am Freitag um 11 Uhr.' },
          { number: 13, prompt: 'Was braucht Max von Omar?', options: { a: 'Das Wörterbuch.', b: 'Ein Foto von den Hausaufgaben.', c: 'Die Telefonnummer der Lehrerin.' }, correctKey: 'b', explanationDe: 'Ein Foto von den Hausaufgaben.' },
          { number: 14, prompt: 'In welchem Zimmer liegt der Personalausweis?', options: { a: 'Zimmer 2.', b: 'Zimmer 12.', c: 'Zimmer 20.' }, correctKey: 'b', explanationDe: 'In Zimmer 12.' },
          { number: 15, prompt: 'Wann kommt das Kind nach Hause?', options: { a: 'Um 17:00 Uhr.', b: 'Um 17:30 Uhr.', c: 'Um 18:00 Uhr.' }, correctKey: 'b', explanationDe: 'Um 17:30 Uhr.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die zwei Texte und entscheiden Sie: richtig oder falsch (16–20)?',
        texts: [
          {
            id: 'a1-6-t1',
            title: 'Aushang in der Sprachschule',
            body: 'Liebe Teilnehmer!\nUnser neuer Kurs A2 beginnt am 3. November. Der Unterricht ist Montag bis Donnerstag von 9:00 bis 12:15 Uhr. Bitte melden Sie sich bis zum 25. Oktober im Büro (Erdgeschoss, Raum 2) an.',
          },
          {
            id: 'a1-6-t2',
            title: 'E-Mail vom Chef',
            body: 'Hallo Herr Rami,\nam Samstag haben wir viele Kunden. Können Sie bitte von 8 bis 13 Uhr arbeiten? Am Montag haben Sie dann frei! Bitte geben Sie mir heute kurz Bescheid.\nViele Grüße\nM. Weber',
          },
        ],
        items: [
          { number: 16, statement: 'Der neue A2-Kurs findet am Nachmittag statt.', correctKey: 'falsch', explanationDe: 'Vormittags von 9:00 bis 12:15 Uhr.' },
          { number: 17, statement: 'Am Freitag hat der A2-Kurs keinen Unterricht.', correctKey: 'richtig', explanationDe: 'Der Unterricht ist Montag bis Donnerstag.' },
          { number: 18, statement: 'Man meldet sich im Erdgeschoss an.', correctKey: 'richtig', explanationDe: 'Erdgeschoss, Raum 2.' },
          { number: 19, statement: 'Herr Rami soll am Samstag fünf Stunden arbeiten.', correctKey: 'richtig', explanationDe: 'Von 8 bis 13 Uhr sind fünf Stunden.' },
          { number: 20, statement: 'Am Montag muss Herr Rami früh zur Arbeit kommen.', correctKey: 'falsch', explanationDe: 'Am Montag hat er dann frei.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie die fünf Situationen (21–25). Welche Seite (a oder b) passt?',
        items: [
          {
            number: 21,
            situation: 'Sie möchten kostenlos am Computer Deutsch-Wörter üben.',
            adA: { url: 'www.deutsch-ueben-gratis.de', title: 'Deutsch A1–B1 kostenlos', body: 'Vokabeln, Grammatik und Hörübungen gratis im Browser.' },
            adB: { url: 'www.buecher-versand.de', title: 'Lehrbuch-Shop', body: 'Alle Kursbücher ab 18,50 € bestellen.' },
            correctKey: 'a',
            explanationDe: 'Seite a bietet kostenlose Übungen am Computer.',
          },
          {
            number: 22,
            situation: 'Sie suchen eine Arbeit als Verkäufer in einem Supermarkt.',
            adA: { url: 'www.jobs-handel-stadt.de', title: 'Stellen im Verkauf', body: 'Kassierer und Verkäufer für Supermärkte und Bäckereien gesucht.' },
            adB: { url: 'www.supermarkt-angebote.de', title: 'Wochenangebote', body: 'Obst, Käse und Getränke diese Woche besonders günstig.' },
            correctKey: 'a',
            explanationDe: 'Seite a bietet Jobs im Verkauf.',
          },
          {
            number: 23,
            situation: 'Sie möchten ein Wörterbuch Deutsch-Arabisch kaufen.',
            adA: { url: 'www.buchladen-sprachen.de', title: 'Wörterbücher & Lernhilfen', body: 'Große Auswahl an Wörterbüchern für über 20 Sprachen.' },
            adB: { url: 'www.papier-und-stifte.de', title: 'Bürobedarf', body: 'Druckerpapier, Ordner und Kugelschreiber.' },
            correctKey: 'a',
            explanationDe: 'Buchladen-Sprachen verkauft Wörterbücher.',
          },
          {
            number: 24,
            situation: 'Sie möchten einen Termin beim Bürgeramt online vereinbaren.',
            adA: { url: 'www.stadt-buergeramt-termin.de', title: 'Bürgeramt Online-Termin', body: 'Wählen Sie Ihren Wunschtag für Anmeldung, Pass oder Ausweis.' },
            adB: { url: 'www.stadt-museum.de', title: 'Historisches Museum', body: 'Ausstellungen zur Geschichte unserer Stadt.' },
            correctKey: 'a',
            explanationDe: 'Auf Seite a vereinbart man Termine beim Bürgeramt.',
          },
          {
            number: 25,
            situation: 'Sie brauchen Passfotos für Ihren neuen Ausweis.',
            adA: { url: 'www.foto-studio-blitz.de', title: 'Biometrische Passfotos', body: 'Sofort zum Mitnehmen ohne Termin – 4 Fotos für 12 €.' },
            adB: { url: 'www.kamera-reparatur.de', title: 'Kamera-Service', body: 'Wir reparieren alte und neue Digitalkameras.' },
            correctKey: 'a',
            explanationDe: 'Foto-Studio Blitz macht sofort Passfotos.',
          },
        ],
      },
      teil3: {
        instructionDe: 'Lesen Sie die fünf Schilder (26–30). Richtig oder falsch?',
        items: [
          { number: 26, contextTitle: 'In der Sprachschule', contextText: 'Bitte pünktlich um 9:00 Uhr im Kursraum sein!', statement: 'Der Unterricht beginnt um 9 Uhr.', correctKey: 'richtig', explanationDe: 'Pünktlich um 9:00 Uhr.' },
          { number: 27, contextTitle: 'Am Büro', contextText: 'Eingang nur für Mitarbeiter!', statement: 'Besucher dürfen durch diese Tür gehen.', correctKey: 'falsch', explanationDe: 'Nur für Mitarbeiter.' },
          { number: 28, contextTitle: 'An der Kopiermaschine', contextText: '1 Kopie = 10 Cent · Bitte passend zahlen.', statement: 'Kopieren ist hier kostenlos.', correctKey: 'falsch', explanationDe: 'Eine Kopie kostet 10 Cent.' },
          { number: 29, contextTitle: 'Im Prüfungsraum', contextText: 'Wörterbücher und Handys sind nicht erlaubt.', statement: 'In der Prüfung darf man kein Wörterbuch benutzen.', correctKey: 'richtig', explanationDe: 'Wörterbücher sind nicht erlaubt.' },
          { number: 30, contextTitle: 'An der Kantine', contextText: 'Mittagessen von 11:30 bis 14:00 Uhr.', statement: 'Um 12:30 Uhr kann man in der Kantine essen.', correctKey: 'richtig', explanationDe: '12:30 Uhr liegt zwischen 11:30 und 14:00 Uhr.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Ihre Freundin Samira meldet sich zur A1-Prüfung an. Ergänzen Sie die 5 Angaben.',
        formTitle: 'Prüfungsanmeldung – telc Deutsch A1',
        contextText:
          'Frau Samira Benjelloun ist am 08.03.1995 in Fès geboren. Sie möchte die Prüfung telc A1 am 18.07.2026 machen. Ihre E-Mail-Adresse ist samira.b@mail.de.',
        gaps: [
          { number: 1, label: 'Vorname', acceptedAnswers: ['Samira'], displayAnswer: 'Samira', explanationDe: 'Samira.' },
          { number: 2, label: 'Nachname', acceptedAnswers: ['Benjelloun'], displayAnswer: 'Benjelloun', explanationDe: 'Benjelloun.' },
          { number: 3, label: 'Geburtsdatum', acceptedAnswers: ['08.03.1995', '8.3.1995'], displayAnswer: '08.03.1995', explanationDe: '08.03.1995.' },
          { number: 4, label: 'Prüfungsdatum', acceptedAnswers: ['18.07.2026', '18.7.2026'], displayAnswer: '18.07.2026', explanationDe: '18.07.2026.' },
          { number: 5, label: 'E-Mail', acceptedAnswers: ['samira.b@mail.de'], displayAnswer: 'samira.b@mail.de', explanationDe: 'samira.b@mail.de.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze E-Mail (ca. 30 Wörter) an die Sprachschule „Dialog“.',
        situation: 'Sie möchten einen Deutschkurs A2 besuchen.',
        leitpunkte: [
          'Schreiben Sie, welchen Kurs Sie suchen (A2, abends oder vormittags).',
          'Fragen Sie nach dem Preis und dem Startdatum.',
          'Bitten Sie um eine schnelle Antwort.',
        ],
        minWords: 30,
        redemittel: [
          'Sehr geehrte Damen und Herren, ich suche einen Deutschkurs A2.',
          'Wann beginnt der nächste Kurs und wie viel kostet er?',
          'Bitte antworten Sie mir bald!',
        ],
        modelSolution:
          'Sehr geehrte Damen und Herren,\n\nich möchte gern einen Deutschkurs A2 am Abend besuchen. Wann beginnt der nächste Kurs und wie viel kostet er? Bitte senden Sie mir bald eine Antwort. Vielen Dank!\n\nMit freundlichen Grüßen\n[Name]',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Sich vorstellen, buchstabieren & Zahlen (~3 Min.)',
        instructionDe: 'Stellen Sie sich vor, buchstabieren Sie Ihren Nachnamen und nennen Sie Ihre Telefonnummer.',
        keywords: ['Name', 'Alter', 'Land', 'Wohnort', 'Beruf', 'Sprachen'],
        spellWord: 'K-A-R-I-M-I (Karimi)',
        phoneNumber: '0178 – 51 90 34 2',
        sampleIntro:
          'Guten Tag! Ich heiße Omar Karimi, ich buchstabiere: K-A-R-I-M-I. Ich bin 31 Jahre alt, komme aus Jordanien und wohne in Berlin. Ich arbeite als Koch und lerne Deutsch.',
      },
      teil2: {
        title: 'Teil 2: Wortkarten – Thema Kurs & Arbeit (~6 Min.)',
        instructionDe: 'Stellen Sie Fragen zu den Wortkarten und antworten Sie.',
        themeLabel: 'Thema: Deutschkurs & Arbeit',
        wordCards: [
          { word: 'Beruf', sampleQuestion: 'Was bist du von Beruf?', sampleAnswer: 'Ich bin Mechaniker und arbeite in einer Werkstatt.' },
          { word: 'Hausaufgaben', sampleQuestion: 'Machst du jeden Tag Hausaufgaben?', sampleAnswer: 'Ja, ich lerne jeden Nachmittag eine Stunde Deutsch.' },
          { word: 'Pause', sampleQuestion: 'Wann hast du Mittagspause?', sampleAnswer: 'Meine Pause ist von 12:30 bis 13:00 Uhr.' },
          { word: 'Computer', sampleQuestion: 'Arbeitest du viel am Computer?', sampleAnswer: 'Abends lerne ich oft am Computer Deutsch.' },
        ],
      },
      teil3: {
        title: 'Teil 3: Bildkarten – Bitten formulieren & reagieren (~6 Min.)',
        instructionDe: 'Formulieren Sie eine Bitte zur Bildkarte und reagieren Sie.',
        pictureCards: [
          { cardLabel: 'Ein Wörterbuch', iconCue: '📚', sampleRequest: 'Kannst du mir bitte dein Wörterbuch geben?', sampleReaction: 'Ja, natürlich! Hier bitte.' },
          { cardLabel: 'Eine Tafel / langsam sprechen', iconCue: '🗣️', sampleRequest: 'Entschuldigung, können Sie das bitte noch einmal langsam sagen?', sampleReaction: 'Gern! Ich wiederhole den Satz.' },
          { cardLabel: 'Ein Blatt Papier', iconCue: '📄', sampleRequest: 'Hast du bitte ein Blatt Papier für mich?', sampleReaction: 'Ja, nimm gern dieses Blatt!' },
          { cardLabel: 'Eine Uhr', iconCue: '⌚', sampleRequest: 'Entschuldigung, wie spät ist es bitte?', sampleReaction: 'Es ist genau halb zwölf.' },
        ],
      },
    },
  },
];
