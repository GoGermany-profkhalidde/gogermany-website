import type { BilingualText, ExamProvider } from '../types/exam';

export interface A1TrackChoiceItem {
  number: number;
  prompt: string;
  options: { key: string; label: string }[];
  correct: string;
  explanation: string;
}

export interface A1TrackReadingUnit {
  id: string;
  partLabel: string;
  title: string;
  instructions: string;
  passageTitle: string;
  passageLines: string[];
  items: A1TrackChoiceItem[];
}

export interface A1TrackListeningUnit {
  id: string;
  partLabel: string;
  title: string;
  instructions: string;
  maxReplays: 1 | 2;
  transcript: { speaker: string; line: string }[];
  items: A1TrackChoiceItem[];
}

export interface A1TrackWritingUnit {
  id: string;
  title: string;
  durationMinutes: number;
  formTitle: string;
  formContext: string;
  formFields: {
    key: string;
    label: string;
    expected: string;
    hint: string;
  }[];
  messageTitle: string;
  messageScenario: string;
  contentPoints: string[];
  minWords: number;
  expectedKeywords: string[];
  modelAnswer: string;
}

export interface A1TrackSpeakingUnit {
  id: string;
  title: string;
  durationMinutes: number;
  parts: {
    partNumber: number;
    heading: string;
    instructions: string;
    prompts: string[];
    modelLines: string[];
  }[];
  redemittel: {
    category: string;
    phrases: string[];
  }[];
}

export interface A1TrackDataset {
  provider: Exclude<ExamProvider, 'telc'>;
  officialName: string;
  shortName: string;
  badgeText: BilingualText;
  readingUnits: A1TrackReadingUnit[];
  listeningUnits: A1TrackListeningUnit[];
  writingUnits: A1TrackWritingUnit[];
  speakingUnits: A1TrackSpeakingUnit[];
  simulationId: string;
  simulationTitle: string;
  simulationDurationMinutes: number;
  passingRule: BilingualText;
}

export const A1_PROVIDER_TRACKS: Record<Exclude<ExamProvider, 'telc'>, A1TrackDataset> = {
  goethe: {
    provider: 'goethe',
    officialName: 'Goethe-Zertifikat A1: Start Deutsch 1',
    shortName: 'Goethe A1',
    badgeText: {
      de: 'GoGermany Trainingsmaterial · orientiert am Goethe-Zertifikat A1 (Start Deutsch 1)',
      ar: 'مادة تدريبية من GoGermany · مستندة إلى صيغة Goethe-Zertifikat A1 (Start Deutsch 1)',
    },
    simulationId: 'goethe-a1-simulation-1',
    simulationTitle: 'Goethe-Zertifikat A1 – Kompletter Modelltest & Simulation',
    simulationDurationMinutes: 65,
    passingRule: {
      de: 'Gesamtprüfung (100 Punkte): Schriftlich (Hören, Lesen, Schreiben) + Mündlich — bestanden ab 60 %.',
      ar: 'امتحان شامل (100 نقطة): النجاح ابتداءً من 60% في المجموع.',
    },
    readingUnits: [
      {
        id: 'goethe-a1-lesen-1',
        partLabel: 'Lesen Teil 1 (Richtig / Falsch)',
        title: 'Kurze E-Mail: Einladung zum Geburtstag in Frankfurt',
        instructions: 'Lesen Sie die Nachricht und entscheiden Sie: Ist die Aussage Richtig oder Falsch?',
        passageTitle: 'E-Mail von Nadja an Karim',
        passageLines: [
          'Hallo Karim,',
          'am nächsten Samstag werde ich 26 Jahre alt! Ich möchte meinen Geburtstag ab 18:00 Uhr bei mir zu Hause in der Berger Straße 14 feiern.',
          'Ich koche Pasta und mache einen großen Salat. Du musst kein Essen mitbringen, aber vielleicht kannst du Orangensaft mitbringen.',
          'Mein Bruder holt dich um 17:45 Uhr an der U-Bahn-Station Bornheim Mitte ab, wenn du möchtest. Schreib mir bitte bis Donnerstag, ob du kommst!',
          'Viele Grüße, Nadja',
        ],
        items: [
          {
            number: 1,
            prompt: 'Nadja feiert ihren Geburtstag am Sonntagabend.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'falsch',
            explanation: 'Im Text steht: „am nächsten Samstag werde ich 26 Jahre alt“ – nicht am Sonntag.',
          },
          {
            number: 2,
            prompt: 'Karim soll keinen Salat mitbringen.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'richtig',
            explanation: 'Nadja schreibt: „Ich mache einen großen Salat. Du musst kein Essen mitbringen.“',
          },
          {
            number: 3,
            prompt: 'Nadjas Bruder kann Karim an der U-Bahn abholen.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'richtig',
            explanation: '„Mein Bruder holt dich um 17:45 Uhr an der U-Bahn-Station Bornheim Mitte ab.“',
          },
          {
            number: 4,
            prompt: 'Karim soll am Freitag antworten.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'falsch',
            explanation: 'Nadja bittet um Antwort „bis Donnerstag“, nicht erst am Freitag.',
          },
        ],
      },
      {
        id: 'goethe-a1-lesen-2',
        partLabel: 'Lesen Teil 2 (Anzeigen a oder b wählen)',
        title: 'Passende Website & Anzeige finden',
        instructions: 'Lesen Sie die Situationen und wählen Sie die passende Anzeige (a oder b).',
        passageTitle: 'Online-Anzeigen im Überblick',
        passageLines: [
          'Anzeige a — www.fahrrad-fit-koeln.de: Fahrräder für Erwachsene und Kinder mieten. Geöffnet Mo–Sa 9:00–19:00 Uhr. 12 € pro Tag. Auch Reparaturen.',
          'Anzeige b — www.stadtbus-koeln.de: Tageskarten für Bus und Straßenbahn online kaufen. Kinder bis 6 Jahre fahren kostenlos. Infos zu Fahrplänen.',
          'Anzeige c — www.deutschkurs-abend.de: Deutsch A1 & A2 am Abend (Dienstag & Donnerstag, 18:30–20:30 Uhr). Kleine Gruppen, Anmeldung im Büro oder online.',
          'Anzeige d — www.kinder-schwimmen.de: Schwimmkurse am Samstagvormittag für Kinder von 5 bis 10 Jahren. Anmeldung nur telefonisch.',
        ],
        items: [
          {
            number: 1,
            prompt: 'Sie möchten am Wochenende in Köln ein Fahrrad ausleihen. Welche Website passt?',
            options: [
              { key: 'a', label: 'a) www.fahrrad-fit-koeln.de' },
              { key: 'b', label: 'b) www.stadtbus-koeln.de' },
            ],
            correct: 'a',
            explanation: 'Auf fahrrad-fit-koeln.de kann man samstags (Mo–Sa) Fahrräder mieten.',
          },
          {
            number: 2,
            prompt: 'Sie arbeiten tagsüber und suchen einen Deutschkurs nach 18 Uhr. Welche Anzeige passt?',
            options: [
              { key: 'a', label: 'a) www.deutschkurs-abend.de' },
              { key: 'b', label: 'b) www.kinder-schwimmen.de' },
            ],
            correct: 'a',
            explanation: 'deutschkurs-abend.de bietet Deutsch A1 & A2 von 18:30 bis 20:30 Uhr an.',
          },
          {
            number: 3,
            prompt: 'Sie brauchen ein Ticket für die Straßenbahn und fahren mit Ihrem 4-jährigen Sohn.',
            options: [
              { key: 'a', label: 'a) www.fahrrad-fit-koeln.de' },
              { key: 'b', label: 'b) www.stadtbus-koeln.de' },
            ],
            correct: 'b',
            explanation: 'Auf stadtbus-koeln.de gibt es Tageskarten für Bus und Straßenbahn; Kinder bis 6 Jahre fahren kostenlos.',
          },
        ],
      },
      {
        id: 'goethe-a1-lesen-3',
        partLabel: 'Lesen Teil 3 (Hinweisschilder Richtig / Falsch)',
        title: 'Schilder im Alltag richtig verstehen',
        instructions: 'Lesen Sie die kurzen Schilder und entscheiden Sie: Richtig oder Falsch?',
        passageTitle: 'Hinweise an Türen & öffentlichen Orten',
        passageLines: [
          'Schild 1 (An der Arztpraxis): „Heute Nachmittag geschlossen. In dringenden Fällen erreichen Sie den Notdienst unter 116 117. Morgen ab 8:00 Uhr sind wir wieder da.“',
          'Schild 2 (In der Bibliothek): „Bitte schalten Sie Ihr Handy lautlos. Essen und Trinken ist nur in der Cafeteria im Erdgeschoss erlaubt.“',
          'Schild 3 (Am Schwimmbad): „Kasse schließt 45 Minuten vor Badeschluss. Montags nur Schulschwimmen (kein öffentlicher Eintritt).“',
        ],
        items: [
          {
            number: 1,
            prompt: 'Schild 1: Sie können heute um 15:00 Uhr in dieser Arztpraxis einen normalen Termin machen.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'falsch',
            explanation: 'Die Praxis ist „heute Nachmittag geschlossen“.',
          },
          {
            number: 2,
            prompt: 'Schild 2: Im Lesesaal der Bibliothek darf man keinen Kaffee trinken.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'richtig',
            explanation: 'Essen und Trinken ist ausschließlich in der Cafeteria im Erdgeschoss erlaubt.',
          },
          {
            number: 3,
            prompt: 'Schild 3: Am Montag können alle Besucher ganz normal schwimmen gehen.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'falsch',
            explanation: 'Auf dem Schild steht: „Montags nur Schulschwimmen (kein öffentlicher Eintritt).“',
          },
        ],
      },
    ],
    listeningUnits: [
      {
        id: 'goethe-a1-hoeren-1',
        partLabel: 'Hören Teil 1 (Alltagsgespräche · 2× hören)',
        title: 'Kurze Gespräche im Café, beim Einkaufen und am Bahnhof',
        instructions: 'Hören Sie die drei kurzen Gespräche (max. 2×) und wählen Sie a, b oder c.',
        maxReplays: 2,
        transcript: [
          { speaker: 'Kellnerin', line: 'Guten Tag! Was möchten Sie bestellen?' },
          { speaker: 'Gast', line: 'Einen Kaffee mit Milch, bitte. Haben Sie auch Apfelkuchen?' },
          { speaker: 'Kellnerin', line: 'Apfelkuchen ist leider aus, aber wir haben frischen Käsekuchen für 3 Euro 50.' },
          { speaker: 'Gast', line: 'Gut, dann nehme ich den Käsekuchen und den Kaffee.' },
          { speaker: 'Verkäufer', line: 'Diese Jacke kostet 49 Euro. Welche Größe brauchen Sie? M oder L?' },
          { speaker: 'Kundin', line: 'M ist zu klein, ich nehme bitte Größe L in Dunkelblau.' },
          { speaker: 'Bahnmitarbeiter', line: 'Der Zug nach Hamburg fährt heute nicht von Gleis 4, sondern von Gleis 7 um 14 Uhr 20.' },
        ],
        items: [
          {
            number: 1,
            prompt: 'Was isst der Gast im Café?',
            options: [
              { key: 'a', label: 'a) Apfelkuchen' },
              { key: 'b', label: 'b) Käsekuchen' },
              { key: 'c', label: 'c) Ein Brötchen' },
            ],
            correct: 'b',
            explanation: 'Apfelkuchen ist aus; der Gast nimmt den Käsekuchen.',
          },
          {
            number: 2,
            prompt: 'Welche Jacke kauft die Kundin?',
            options: [
              { key: 'a', label: 'a) Größe M in Schwarz' },
              { key: 'b', label: 'b) Größe L in Dunkelblau' },
              { key: 'c', label: 'c) Größe S in Blau' },
            ],
            correct: 'b',
            explanation: 'Sie sagt: „M ist zu klein, ich nehme bitte Größe L in Dunkelblau.“',
          },
          {
            number: 3,
            prompt: 'Von welchem Gleis fährt der Zug nach Hamburg ab?',
            options: [
              { key: 'a', label: 'a) Gleis 4' },
              { key: 'b', label: 'b) Gleis 7' },
              { key: 'c', label: 'c) Gleis 14' },
            ],
            correct: 'b',
            explanation: 'Der Mitarbeiter sagt: „nicht von Gleis 4, sondern von Gleis 7“.',
          },
        ],
      },
      {
        id: 'goethe-a1-hoeren-2',
        partLabel: 'Hören Teil 2 (Durchsagen · 1× hören)',
        title: 'Durchsagen im Kaufhaus und am Flughafen',
        instructions: 'Wie im echten Goethe-Zertifikat A1 Teil 2 hören Sie jede Durchsage nur EINMAL. Richtig oder Falsch?',
        maxReplays: 1,
        transcript: [
          { speaker: 'Durchsage 1', line: 'Liebe Kundinnen und Kunden, unser Supermarkt schließt in zehn Minuten um 20 Uhr. Bitte gehen Sie jetzt zu den Kassen.' },
          { speaker: 'Durchsage 2', line: 'Achtung am Flughafen München: Der Flug LH 412 nach Rom startet heute vom Gate B18. Bitte halten Sie Ihren Reisepass bereit.' },
          { speaker: 'Durchsage 3', line: 'Liebe Fahrgäste, wegen Bauarbeiten hält die S-Bahn Linie 3 heute nicht am Hauptbahnhof, sondern endet am Ostbahnhof.' },
        ],
        items: [
          {
            number: 1,
            prompt: 'Der Supermarkt hat heute bis 21:00 Uhr geöffnet.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'falsch',
            explanation: 'In der Durchsage heißt es: „schließt in zehn Minuten um 20 Uhr“.',
          },
          {
            number: 2,
            prompt: 'Die Passagiere nach Rom müssen zum Gate B18 gehen.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'richtig',
            explanation: 'Flug LH 412 nach Rom startet vom Gate B18.',
          },
          {
            number: 3,
            prompt: 'Die S-Bahn Linie 3 fährt heute direkt zum Hauptbahnhof.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'falsch',
            explanation: 'Sie hält heute nicht am Hauptbahnhof, sondern endet am Ostbahnhof.',
          },
        ],
      },
      {
        id: 'goethe-a1-hoeren-3',
        partLabel: 'Hören Teil 3 (Telefonnachrichten · 2× hören)',
        title: 'Nachrichten auf dem Anrufbeantworter',
        instructions: 'Hören Sie die Telefonnachrichten (max. 2×) und wählen Sie die richtige Antwort.',
        maxReplays: 2,
        transcript: [
          { speaker: 'Anruf 1', line: 'Hallo Samira, hier ist Lukas. Unser Deutschkurs fällt am Mittwoch leider aus, weil die Lehrerin krank ist. Wir treffen uns erst wieder am Freitag um 9 Uhr.' },
          { speaker: 'Anruf 2', line: 'Guten Tag, hier ist die Zahnarztpraxis Dr. Weber. Ihr Termin am Dienstag um 10 Uhr muss verschoben werden. Passt Ihnen Donnerstag um 11 Uhr 30? Bitte rufen Sie uns zurück.' },
        ],
        items: [
          {
            number: 1,
            prompt: 'Wann ist der nächste Deutschkurs?',
            options: [
              { key: 'a', label: 'a) Am Mittwoch um 9 Uhr' },
              { key: 'b', label: 'b) Am Freitag um 9 Uhr' },
              { key: 'c', label: 'c) Am Donnerstag um 11 Uhr' },
            ],
            correct: 'b',
            explanation: 'Mittwoch fällt aus; das nächste Treffen ist am Freitag um 9 Uhr.',
          },
          {
            number: 2,
            prompt: 'Was schlägt die Zahnarztpraxis vor?',
            options: [
              { key: 'a', label: 'a) Dienstag um 10:00 Uhr' },
              { key: 'b', label: 'b) Donnerstag um 11:30 Uhr' },
              { key: 'c', label: 'c) Freitag um 11:30 Uhr' },
            ],
            correct: 'b',
            explanation: 'Die Praxis fragt: „Passt Ihnen Donnerstag um 11 Uhr 30?“',
          },
        ],
      },
    ],
    writingUnits: [
      {
        id: 'goethe-a1-schreiben-1',
        title: 'Goethe A1 Schreiben: Teil 1 (Formular) + Teil 2 (Kurze Nachricht)',
        durationMinutes: 20,
        formTitle: 'Teil 1: Anmeldeformular für einen Sprachkurs',
        formContext:
          'Ihre Freundin Fatima Benali (geboren am 12.05.1999 in Fès) wohnt jetzt in 50667 Köln, Breite Straße 22. Sie möchte den Kurs „Deutsch A1 intensiv“ am Vormittag besuchen und per Überweisung bezahlen.',
        formFields: [
          { key: 'nachname', label: 'Familienname', expected: 'Benali', hint: 'Familienname aus dem Text' },
          { key: 'stadt', label: 'Wohnort', expected: 'Köln', hint: 'Stadt in der Adresse' },
          { key: 'plz', label: 'Postleitzahl', expected: '50667', hint: '5-stellige Zahl' },
          { key: 'kurszeit', label: 'Kurszeit (Vormittag / Abend)', expected: 'Vormittag', hint: 'Wann möchte sie lernen?' },
          { key: 'zahlung', label: 'Zahlungsart', expected: 'Überweisung', hint: 'Wie bezahlt sie?' },
        ],
        messageTitle: 'Teil 2: Kurze E-Mail an die Sprachschule (ca. 30 Wörter)',
        messageScenario:
          'Sie möchten im nächsten Monat in München einen Deutschkurs besuchen. Schreiben Sie eine kurze E-Mail an die Sprachschule „Sprachpunkt München“:',
        contentPoints: [
          'Warum schreiben Sie? (Interesse an einem A1-Kurs)',
          'Fragen Sie nach den Kurszeiten und dem Preis.',
          'Fragen Sie nach dem Anmeldetermin.',
        ],
        minWords: 25,
        expectedKeywords: ['kurs', 'preis', 'wann', 'anmelden', 'grüße'],
        modelAnswer: `Sehr geehrte Damen und Herren,

ich möchte im nächsten Monat einen Deutschkurs A1 bei Ihnen besuchen.
Wann beginnt der Kurs und wie viel kostet er? Bis wann kann ich mich anmelden?

Vielen Dank im Voraus!
Mit freundlichen Grüßen
Youssef El Idrissi`,
      },
    ],
    speakingUnits: [
      {
        id: 'goethe-a1-sprechen-1',
        title: 'Goethe A1 Sprechen: Gruppenprüfung (Teile 1–3)',
        durationMinutes: 15,
        parts: [
          {
            partNumber: 1,
            heading: 'Teil 1: Sich vorstellen, buchstabieren & Zahlen',
            instructions: 'Stellen Sie sich anhand der 7 Stichwörter vor. Der Prüfer bittet Sie danach, Ihren Namen zu buchstabieren und Ihre Telefonnummer zu sagen.',
            prompts: ['Name', 'Alter', 'Land', 'Wohnort', 'Sprachen', 'Beruf', 'Hobby'],
            modelLines: [
              'Guten Tag! Ich heiße Omar Mansouri und bin 23 Jahre alt.',
              'Ich komme aus Marokko und wohne jetzt in Fès.',
              'Ich spreche Arabisch, Französisch und ein bisschen Deutsch.',
              'Ich bin Student und mein Hobby ist Fußball.',
              'Mein Nachname wird M-A-N-S-O-U-R-I buchstabiert.',
            ],
          },
          {
            partNumber: 2,
            heading: 'Teil 2: Um Informationen bitten und Informationen geben (Wortkarten)',
            instructions: 'Thema „Alltag & Einkaufen“: Stellen Sie Ihrem Partner eine Frage zur gezogenen Wortkarte und antworten Sie auf seine Frage.',
            prompts: ['Karte: Frühstück', 'Karte: Supermarkt', 'Karte: Wochenende', 'Karte: Lieblingsessen'],
            modelLines: [
              'Frage (Frühstück): „Wann frühstückst du am Sonntag?“',
              'Antwort: „Am Sonntag frühstücke ich um 10 Uhr mit meiner Familie.“',
              'Frage (Supermarkt): „Wo kaufst du meistens Lebensmittel ein?“',
              'Antwort: „Ich kaufe im Supermarkt neben meiner Wohnung ein.“',
            ],
          },
          {
            partNumber: 3,
            heading: 'Teil 3: Bitten formulieren und darauf reagieren (Bildkarten)',
            instructions: 'Formulieren Sie eine höfliche Bitte zu einem Gegenstand/Symbol (z. B. Fenster, Stift, Kaffee, Handy) und reagieren Sie freundlich.',
            prompts: ['Bild: Offenes Fenster (es ist kalt)', 'Bild: Stift / Kugelschreiber', 'Bild: Tasse Kaffee'],
            modelLines: [
              'Bitte: „Könnten Sie bitte das Fenster schließen? Mir ist kalt.“',
              'Reaktion: „Ja, natürlich! Kein Problem.“',
              'Bitte: „Entschuldigung, gibst du mir bitte deinen Stift?“',
              'Reaktion: „Gern, hier bitte!“',
            ],
          },
        ],
        redemittel: [
          {
            category: 'Sich vorstellen',
            phrases: ['Ich heiße …', 'Ich komme aus …', 'Ich wohne in …', 'Ich spreche …'],
          },
          {
            category: 'Höfliche Bitten',
            phrases: ['Könnten Sie bitte …?', 'Gibst du mir bitte …?', 'Ja, gern!', 'Tut mir leid, das geht leider nicht.'],
          },
        ],
      },
    ],
  },

  oesd: {
    provider: 'oesd',
    officialName: 'ÖSD Zertifikat A1 (ZA1)',
    shortName: 'ÖSD A1',
    badgeText: {
      de: 'GoGermany Trainingsmaterial · orientiert am ÖSD Zertifikat A1 (ZA1 · D-A-CH)',
      ar: 'مادة تدريبية من GoGermany · مستندة إلى صيغة ÖSD Zertifikat A1 (ZA1)',
    },
    simulationId: 'oesd-a1-simulation-1',
    simulationTitle: 'ÖSD Zertifikat A1 (ZA1) – Modelltest & Simulation',
    simulationDurationMinutes: 55,
    passingRule: {
      de: '2 Module (Schriftlich & Mündlich): Mindestens 60 % im schriftlichen Modul (Lesen, Hören, Schreiben) und 60 % im mündlichen Modul.',
      ar: 'وحدتان (كتابي وشفوي): النجاح بـ 60% على الأقل في كل وحدة.',
    },
    readingUnits: [
      {
        id: 'oesd-a1-lesen-1',
        partLabel: 'Lesen Aufgabe 1 (Alltagsnotizen · D-A-CH)',
        title: 'Nachrichten aus Wien und Graz',
        instructions: 'Lesen Sie die kurze Nachricht aus Wien und entscheiden Sie: Richtig oder Falsch?',
        passageTitle: 'SMS von Lukas aus Wien',
        passageLines: [
          'Servus Amina!',
          'Ich bin am Dienstag ab 16:30 Uhr wieder in Wien. Wollen wir um 17:30 Uhr im Kaffeehaus am Karlsplatz einen Kaffee trinken?',
          'Meine Schwester Eva kommt erst um 18:15 Uhr direkt nach der Arbeit dazu.',
          'Am Mittwoch habe ich leider keine Zeit, weil ich im Jänner für meine Prüfung lernen muss.',
          'Bis morgen, Lukas',
        ],
        items: [
          {
            number: 1,
            prompt: 'Lukas möchte Amina am Dienstag um 17:30 Uhr treffen.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'richtig',
            explanation: 'Er schreibt: „am Dienstag … Wollen wir um 17:30 Uhr im Kaffeehaus am Karlsplatz einen Kaffee trinken?“',
          },
          {
            number: 2,
            prompt: 'Eva kommt schon um 16:30 Uhr ins Kaffeehaus.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'falsch',
            explanation: 'Eva kommt erst um 18:15 Uhr nach der Arbeit.',
          },
          {
            number: 3,
            prompt: 'Am Mittwoch hat Lukas viel freie Zeit.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'falsch',
            explanation: 'Im Text steht: „Am Mittwoch habe ich leider keine Zeit“.',
          },
        ],
      },
      {
        id: 'oesd-a1-lesen-2',
        partLabel: 'Lesen Aufgabe 2 (Anzeigen zuordnen)',
        title: 'Angebote in Österreich & der Schweiz',
        instructions: 'Welche Anzeige passt zu welcher Person? Wählen Sie a oder b.',
        passageTitle: 'Anzeigen im Stadtmagazin',
        passageLines: [
          'Anzeige a — Ordination Dr. Gruber (Wien 1030): Praktischer Arzt. Mo, Di, Do 8:00–13:00 Uhr, Mi 14:00–18:00 Uhr. Alle Kassen. Termin telefonisch.',
          'Anzeige b — Sprachcafé Graz: Jeden Freitag 17:00–19:00 Uhr kostenlos Deutsch sprechen bei Tee und Kuchen. Keine Anmeldung nötig!',
          'Anzeige c — ÖBB Sparschiene: Günstige Zugtickets von Wien nach Salzburg ab 14,90 €. Nur online buchbar.',
        ],
        items: [
          {
            number: 1,
            prompt: 'Sie haben Halsschmerzen und können nur am Mittwochnachmittag zum Arzt gehen.',
            options: [
              { key: 'a', label: 'a) Ordination Dr. Gruber' },
              { key: 'b', label: 'b) Sprachcafé Graz' },
            ],
            correct: 'a',
            explanation: '„Ordination“ ist der österreichische Begriff für Arztpraxis; mittwochs 14:00–18:00 Uhr geöffnet.',
          },
          {
            number: 2,
            prompt: 'Sie möchten ohne Geld auszugeben am Freitagabend Deutsch üben.',
            options: [
              { key: 'a', label: 'a) Sprachcafé Graz' },
              { key: 'b', label: 'b) ÖBB Sparschiene' },
            ],
            correct: 'a',
            explanation: 'Das Sprachcafé Graz findet freitags 17–19 Uhr kostenlos und ohne Anmeldung statt.',
          },
          {
            number: 3,
            prompt: 'Sie möchten billig mit dem Zug nach Salzburg fahren.',
            options: [
              { key: 'a', label: 'a) Ordination Dr. Gruber' },
              { key: 'b', label: 'b) ÖBB Sparschiene' },
            ],
            correct: 'b',
            explanation: 'ÖBB Sparschiene bietet Zugtickets von Wien nach Salzburg ab 14,90 €.',
          },
        ],
      },
      {
        id: 'oesd-a1-lesen-3',
        partLabel: 'Lesen Aufgabe 3 (Hinweisschilder)',
        title: 'Informationen an Türen & Haltestellen',
        instructions: 'Lesen Sie die Hinweise und wählen Sie Richtig oder Falsch.',
        passageTitle: 'Schilder im Alltag',
        passageLines: [
          'Schild 1 (Bäckerei in Salzburg): „Ab 18:00 Uhr alle Semmeln und Brote zum halben Preis! Sonntag Ruhetag.“',
          'Schild 2 (Hausverwaltung Zürich): „Bitte stellen Sie keine Fahrräder im Hausflur ab. Der Fahrradkeller befindet sich im Hof.“',
        ],
        items: [
          {
            number: 1,
            prompt: 'Am Sonntag kann man in der Bäckerei frisches Brot kaufen.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'falsch',
            explanation: '„Sonntag Ruhetag“ bedeutet, dass die Bäckerei sonntags geschlossen ist.',
          },
          {
            number: 2,
            prompt: 'Fahrräder sollen im Fahrradkeller im Hof stehen.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'richtig',
            explanation: 'Im Hausflur sind Fahrräder verboten; sie gehören in den Fahrradkeller im Hof.',
          },
        ],
      },
    ],
    listeningUnits: [
      {
        id: 'oesd-a1-hoeren-1',
        partLabel: 'Hören Aufgabe 1 & 2 (D-A-CH Alltag)',
        title: 'Gespräche & Durchsagen in Wien und Zürich',
        instructions: 'Hören Sie die kurzen Hörtexte (max. 2×) und wählen Sie die richtige Lösung.',
        maxReplays: 2,
        transcript: [
          { speaker: 'Verkäuferin', line: 'Grüß Gott! Was darf es heute sein?' },
          { speaker: 'Kunde', line: 'Ich hätte gern ein Kilo Äpfel und vier Semmeln. Brauche ich ein Sackerl? Nein danke, ich habe eine Tasche.' },
          { speaker: 'Verkäuferin', line: 'Das macht zusammen 4 Euro 80, bitte.' },
          { speaker: 'Ansage ÖBB', line: 'Achtung am Bahnsteig 3: Der Railjet nach Innsbruck fährt heute mit zehn Minuten Verspätung um 11 Uhr 25 ab.' },
          { speaker: 'Telefon', line: 'Hallo, hier ist das Hotel Alpenblick in Innsbruck. Ihr Einzelzimmer ist ab 14 Uhr bereit. Frühstück gibt es von 7 bis 10 Uhr.' },
        ],
        items: [
          {
            number: 1,
            prompt: 'Nimmt der Kunde eine Plastiktüte („Sackerl“)?',
            options: [
              { key: 'a', label: 'a) Ja, er kauft ein Sackerl.' },
              { key: 'b', label: 'b) Nein, er hat eine eigene Tasche.' },
              { key: 'c', label: 'c) Die Verkäuferin hat keine mehr.' },
            ],
            correct: 'b',
            explanation: 'Der Kunde sagt: „Nein danke, ich habe eine Tasche.“',
          },
          {
            number: 2,
            prompt: 'Wann fährt der Zug nach Innsbruck heute ab?',
            options: [
              { key: 'a', label: 'a) Um 11:15 Uhr' },
              { key: 'b', label: 'b) Um 11:25 Uhr' },
              { key: 'c', label: 'c) Um 14:00 Uhr' },
            ],
            correct: 'b',
            explanation: 'Der Railjet fährt mit 10 Minuten Verspätung um 11:25 Uhr ab.',
          },
          {
            number: 3,
            prompt: 'Bis wie viel Uhr gibt es Frühstück im Hotel Alpenblick?',
            options: [
              { key: 'a', label: 'a) Bis 9:00 Uhr' },
              { key: 'b', label: 'b) Bis 10:00 Uhr' },
              { key: 'c', label: 'c) Bis 14:00 Uhr' },
            ],
            correct: 'b',
            explanation: '„Frühstück gibt es von 7 bis 10 Uhr.“',
          },
        ],
      },
      {
        id: 'oesd-a1-hoeren-2',
        partLabel: 'Hören Aufgabe 3 (Kurze Mitteilungen)',
        title: 'Anruf aus der Sprachschule',
        instructions: 'Hören Sie die kurze Nachricht und entscheiden Sie: Richtig oder Falsch?',
        maxReplays: 2,
        transcript: [
          { speaker: 'Sekretariat', line: 'Guten Tag Herr Tazi, hier spricht das Büro der Volkshochschule Wien. Ihr Kursbuch ist angekommen. Sie können es am Donnerstag zwischen 9 und 16 Uhr im Raum 12 abholen. Es kostet 18 Euro.' },
        ],
        items: [
          {
            number: 1,
            prompt: 'Herr Tazi kann sein Kursbuch am Donnerstag um 15:00 Uhr abholen.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'richtig',
            explanation: 'Das Büro ist Donnerstag von 9 bis 16 Uhr geöffnet (15 Uhr liegt dazwischen).',
          },
          {
            number: 2,
            prompt: 'Das Kursbuch ist kostenlos.',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correct: 'falsch',
            explanation: 'Das Kursbuch kostet 18 Euro.',
          },
        ],
      },
    ],
    writingUnits: [
      {
        id: 'oesd-a1-schreiben-1',
        title: 'ÖSD A1 Schreiben: Formular + Kurze Nachricht',
        durationMinutes: 20,
        formTitle: 'Aufgabe 1: Anmeldung in der Bibliothek Wien',
        formContext:
          'Mehdi Alaoui kommt aus Marokko und wohnt seit Jänner in 1020 Wien, Praterstraße 38. Er möchte einen Bibliotheksausweis für Studierende beantragen und erhält Infos gern per E-Mail.',
        formFields: [
          { key: 'vorname', label: 'Vorname', expected: 'Mehdi', hint: 'Vorname aus dem Text' },
          { key: 'plz', label: 'PLZ', expected: '1020', hint: '4-stellige österreichische PLZ' },
          { key: 'ort', label: 'Ort', expected: 'Wien', hint: 'Wohnort' },
          { key: 'tarif', label: 'Tarif (Studierende / Vollpreis)', expected: 'Studierende', hint: 'Welcher Ausweis?' },
        ],
        messageTitle: 'Aufgabe 2: Kurze Nachricht an eine Freundin (ca. 30 Wörter)',
        messageScenario:
          'Ihre Freundin Julia aus Graz hat Sie am Samstag zum Essen eingeladen. Schreiben Sie eine kurze Antwort:',
        contentPoints: [
          'Bedanken Sie sich für die Einladung.',
          'Sagen Sie, dass Sie gern kommen.',
          'Fragen Sie, was Sie mitbringen sollen.',
        ],
        minWords: 25,
        expectedKeywords: ['danke', 'einladung', 'komme', 'mitbringen', 'grüße'],
        modelAnswer: `Liebe Julia,

vielen Dank für deine nette Einladung! Ich komme am Samstag sehr gern zu dir nach Graz.
Was soll ich mitbringen – einen Kuchen oder Getränke?

Liebe Grüße
Mehdi`,
      },
    ],
    speakingUnits: [
      {
        id: 'oesd-a1-sprechen-1',
        title: 'ÖSD A1 Sprechen (Aufgaben 1–3: Vorstellung, Bildbeschreibung, Rollenspiel)',
        durationMinutes: 10,
        parts: [
          {
            partNumber: 1,
            heading: 'Aufgabe 1: Kurze Selbstvorstellung',
            instructions: 'Stellen Sie sich kurz vor (Name, Herkunft, Wohnort, Familie, Beruf/Studium, Freizeit).',
            prompts: ['Wie heißen Sie?', 'Woher kommen Sie?', 'Was machen Sie gern in der Freizeit?'],
            modelLines: [
              'Grüß Gott! Ich heiße Salma und komme aus Marokko.',
              'Ich bin 22 Jahre alt und lerne Deutsch für meine Ausbildung.',
              'In meiner Freizeit lese ich gern und koche mit meiner Familie.',
            ],
          },
          {
            partNumber: 2,
            heading: 'Aufgabe 2: Einfache Bildbeschreibung (typisch für ÖSD A1!)',
            instructions: 'Beschreiben Sie eine Alltagsszene (z. B. eine Familie beim Einkaufen auf dem Wochenmarkt) in 4–5 einfachen Sätzen.',
            prompts: ['Wer ist auf dem Bild?', 'Wo sind die Personen?', 'Was machen sie?', 'Welche Farben / Dinge sehen Sie?'],
            modelLines: [
              'Auf dem Bild sehe ich eine Frau und ein Kind auf dem Markt.',
              'Die Frau kauft frisches Obst und Gemüse.',
              'Es gibt rote Äpfel, Tomaten und Bananen.',
              'Das Wetter ist sonnig und alle lächeln.',
            ],
          },
          {
            partNumber: 3,
            heading: 'Aufgabe 3: Kurzes Alltags-Rollenspiel (im Café / Geschäft)',
            instructions: 'Spielen Sie eine kurze Alltagssituation mit der Prüferin / dem Prüfer: Sie bestellen etwas im Kaffeehaus und fragen nach der Rechnung.',
            prompts: ['Begrüßen', 'Getränk & Speise bestellen', 'Nach dem Preis fragen', 'Bezahlen & verabschieden'],
            modelLines: [
              'Kunde: „Grüß Gott! Ich hätte gern einen Tee mit Zitrone und ein Stück Apfelstrudel.“',
              'Prüfer: „Sehr gern! Sonst noch etwas?“',
              'Kunde: „Nein danke. Was macht das zusammen, bitte?“',
              'Prüfer: „Das macht 6 Euro 50.“ — Kunde: „Hier bitte, 7 Euro, stimmt so. Auf Wiedersehen!“',
            ],
          },
        ],
        redemittel: [
          {
            category: 'Bildbeschreibung (ÖSD A1)',
            phrases: ['Auf dem Bild sehe ich …', 'Links / Rechts ist …', 'Die Personen sind in / auf …', 'Sie kaufen / sprechen / essen …'],
          },
          {
            category: 'Rollenspiel & D-A-CH-Höflichkeit',
            phrases: ['Grüß Gott! / Guten Tag!', 'Ich hätte gern …', 'Was kostet das?', 'Zahlen, bitte!', 'Auf Wiedersehen!'],
          },
        ],
      },
    ],
  },
};

export function getA1ProviderExerciseIds(provider: Exclude<ExamProvider, 'telc'>): string[] {
  const ds = A1_PROVIDER_TRACKS[provider];
  return [
    ...ds.readingUnits.map((u) => u.id),
    ...ds.listeningUnits.map((u) => u.id),
    ...ds.writingUnits.map((u) => u.id),
    ...ds.speakingUnits.map((u) => u.id),
    ds.simulationId,
  ];
}
