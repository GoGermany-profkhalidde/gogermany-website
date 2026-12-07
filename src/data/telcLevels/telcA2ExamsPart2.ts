import type { TelcA2OfficialExam } from '../../types/telcLevels';

export const TELC_A2_EXAMS_PART_2: TelcA2OfficialExam[] = [
  /* ==========================================================================
   * TELC A2 — MODELLPRÜFUNG 4: Gesundheit, Arzt & Sport
   * ======================================================================== */
  {
    id: 'telc-a2-modell-4',
    level: 'A2',
    examNumber: 4,
    label: 'telc Deutsch A2 · Modellprüfung 4',
    themeDe: 'Gesundheit, Arzt & Sport',
    themeAr: 'الصحة والطبيب والرياضة',
    isFreeForGuests: false,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören fünf kurze Ansagen (1–5). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Ansage 1 (Arztpraxis)', text: 'Willkommen in der Praxis Dr. Winter. Unsere Praxis ist wegen Urlaub vom 10. bis 17. Juli geschlossen. In dringenden Fällen hilft Ihnen Dr. Braun in der Marktstraße 5.' },
          { speaker: 'Ansage 2 (Fitnessstudio)', text: 'Liebe Mitglieder, unser Schwimmbecken bleibt heute wegen Reinigung bis 14 Uhr geschlossen. Der Fitnessraum und die Kurse finden normal statt.' },
          { speaker: 'Ansage 3 (Apotheke)', text: 'Guten Tag Frau Youssef, Ihre bestellten Hustentropfen sind da. Sie kosten 8,90 Euro und liegen ab sofort bis 18:30 Uhr für Sie bereit.' },
          { speaker: 'Ansage 4 (Sportverein)', text: 'Hallo alle zusammen, unser Volleyballtraining findet heute wegen der Hitze nicht in der Halle, sondern draußen auf dem Beachplatz am See statt. Denkt an Wasser!' },
          { speaker: 'Ansage 5 (Zahnarzt)', text: 'Hier spricht die Zahnarztpraxis Dr. Klein. Herr Al-Mansouri, wir müssen Ihren Termin morgen um 11 Uhr leider auf 15 Uhr verschieben. Bitte rufen Sie uns kurz zurück.' },
        ],
        items: [
          { number: 1, prompt: 'Warum ist die Praxis Dr. Winter geschlossen?', options: { a: 'Wegen Umbau.', b: 'Wegen Urlaub.', c: 'Wegen Krankheit.' }, correctKey: 'b', explanationDe: 'Sie ist wegen Urlaub geschlossen.' },
          { number: 2, prompt: 'Wann öffnet das Schwimmbecken heute wieder?', options: { a: 'Um 12 Uhr.', b: 'Um 14 Uhr.', c: 'Erst morgen.' }, correctKey: 'b', explanationDe: 'Es bleibt bis 14 Uhr geschlossen.' },
          { number: 3, prompt: 'Was hat Frau Youssef in der Apotheke bestellt?', options: { a: 'Kopfschmerztabletten.', b: 'Hustentropfen.', c: 'Eine Salbe.' }, correctKey: 'b', explanationDe: 'Ihre bestellten Hustentropfen sind eingetroffen.' },
          { number: 4, prompt: 'Wo findet das Volleyballtraining heute statt?', options: { a: 'In der Sporthalle.', b: 'Auf dem Beachplatz am See.', c: 'Es fällt aus.' }, correctKey: 'b', explanationDe: 'Wegen der Hitze draußen auf dem Beachplatz am See.' },
          { number: 5, prompt: 'Auf welche Uhrzeit wurde der Zahnarzttermin verschoben?', options: { a: 'Auf 11 Uhr.', b: 'Auf 14 Uhr.', c: 'Auf 15 Uhr.' }, correctKey: 'c', explanationDe: 'Von 11 Uhr auf 15 Uhr.' },
        ],
      },
      teil2: {
        instructionDe: 'Zwei Freunde sprechen darüber, welchen Sport ihre Bekannten machen. Ordnen Sie 6–10 zu (a–g).',
        conversationTitle: 'Sportarten im Freundeskreis',
        transcript: [
          { speaker: 'Timo', text: 'Hallo Sara! Gehst du heute wieder ins Schwimmbad?' },
          { speaker: 'Sara', text: 'Ja, ich schwimme jeden Dienstag eine Stunde – das tut meinem Rücken gut. Und was macht dein Bruder Omar?' },
          { speaker: 'Timo', text: 'Omar spielt zweimal pro Woche Fußball im Verein. Und meine Schwester Hannah macht jetzt begeistert Yoga.' },
          { speaker: 'Sara', text: 'Schön! Und wie hält sich Paul fit?' },
          { speaker: 'Timo', text: 'Paul fährt jedes Wochenende dreißig Kilometer Fahrrad am Fluss entlang. Und seine Frau Miriam geht jeden Morgen vor der Arbeit joggen.' },
          { speaker: 'Sara', text: 'Und du selbst, Timo?' },
          { speaker: 'Timo', text: 'Ich spiele seit einem Monat Tischtennis im Sportclub.' },
        ],
        options: [
          { key: 'a', label: 'Schwimmen' },
          { key: 'b', label: 'Fußball' },
          { key: 'c', label: 'Yoga' },
          { key: 'd', label: 'Fahrrad fahren' },
          { key: 'e', label: 'Joggen' },
          { key: 'f', label: 'Tischtennis' },
          { key: 'g', label: 'Tennis' },
        ],
        items: [
          { number: 6, prompt: 'Sara', correctKey: 'a', explanationDe: 'Sara schwimmt jeden Dienstag.' },
          { number: 7, prompt: 'Omar', correctKey: 'b', explanationDe: 'Omar spielt Fußball im Verein.' },
          { number: 8, prompt: 'Hannah', correctKey: 'c', explanationDe: 'Hannah macht Yoga.' },
          { number: 9, prompt: 'Paul', correctKey: 'd', explanationDe: 'Paul fährt am Wochenende Fahrrad.' },
          { number: 10, prompt: 'Timo', correctKey: 'f', explanationDe: 'Timo spielt Tischtennis.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Gespräche (11–15). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Gespräch 11 (Beim Arzt)', text: 'Ärztin: Was tut Ihnen weh? – Patient: Ich habe seit zwei Tagen starke Halsschmerzen und leichten Husten. – Ärztin: Fieber haben Sie keins. Trinken Sie viel warmen Tee und bleiben Sie drei Tage zu Hause.' },
          { speaker: 'Gespräch 12 (In der Apotheke)', text: 'Apothekerin: Nehmen Sie diese Tabletten zweimal täglich nach dem Essen mit einem Glas Wasser. – Kunde: Also morgens und abends? – Apothekerin: Genau, fünf Tage lang.' },
          { speaker: 'Gespräch 13 (Im Sportverein)', text: 'Mann: Wie viel kostet die Mitgliedschaft pro Monat? – Mitarbeiterin: Für Erwachsene 18 Euro, für Schüler und Studenten 12 Euro. Das Probetraining ist gratis.' },
          { speaker: 'Gespräch 14 (Am Telefon)', text: 'Frau: Hallo, ich möchte gern einen Termin zur Impfung machen. – Praxis: Passt Ihnen Freitag um 10:15 Uhr? – Frau: Ja, super! – Praxis: Bringen Sie bitte Ihren Impfpass mit.' },
          { speaker: 'Gespräch 15 (Im Park)', text: 'Läuferin: Wollen wir noch eine Runde laufen? – Läufer: Puh, ich bin heute ziemlich müde. Lass uns lieber auf der Bank eine Pause machen und etwas trinken.' },
        ],
        items: [
          { number: 11, prompt: 'Wie lange soll der Patient zu Hause bleiben?', options: { a: 'Zwei Tage.', b: 'Drei Tage.', c: 'Eine Woche.' }, correctKey: 'b', explanationDe: 'Die Ärztin rät, drei Tage zu Hause zu bleiben.' },
          { number: 12, prompt: 'Wann soll der Kunde die Tabletten einnehmen?', options: { a: 'Vor dem Essen.', b: 'Nach dem Essen.', c: 'Nur vor dem Schlafen.' }, correctKey: 'b', explanationDe: 'Zweimal täglich nach dem Essen.' },
          { number: 13, prompt: 'Was kostet die Mitgliedschaft für Studenten?', options: { a: '12 Euro.', b: '15 Euro.', c: '18 Euro.' }, correctKey: 'a', explanationDe: 'Für Schüler und Studenten 12 Euro.' },
          { number: 14, prompt: 'Was soll die Frau zum Termin mitbringen?', options: { a: 'Ihren Reisepass.', b: 'Ihren Impfpass.', c: 'Ein Foto.' }, correctKey: 'b', explanationDe: 'Bitte bringen Sie Ihren Impfpass mit.' },
          { number: 15, prompt: 'Was möchte der Läufer jetzt tun?', options: { a: 'Noch zwei Runden laufen.', b: 'Nach Hause fahren.', c: 'Eine Pause auf der Bank machen.' }, correctKey: 'c', explanationDe: 'Er möchte sich auf die Bank setzen und trinken.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die Wegweiser-Tafel im Ärztehaus und wählen Sie a, b oder c (16–20).',
        boardTitle: 'ÄRZTEHAUS AM STADTPARK – Übersicht',
        boardFloors: [
          { levelLabel: 'Erdgeschoss', departments: 'Apotheke am Park · Sanitätshaus · Café & Bäckerei' },
          { levelLabel: '1. Stock', departments: 'Hausarztpraxis Dr. Weber · Kinderarzt Dr. Sommer' },
          { levelLabel: '2. Stock', departments: 'Zahnarztpraxis Dr. Al-Khatib · Augenarzt Dr. Lindner' },
          { levelLabel: '3. Stock', departments: 'Physiotherapie & Massage · Orthopädie · Röntgen' },
        ],
        items: [
          { number: 16, prompt: 'Ihr kleines Kind hat Fieber und muss zum Kinderarzt.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Stock.', c: 'Im 2. Stock.' }, correctKey: 'b', explanationDe: 'Der Kinderarzt Dr. Sommer ist im 1. Stock.' },
          { number: 17, prompt: 'Sie brauchen eine neue Brille und wollen Ihre Augen untersuchen lassen.', options: { a: 'Im 1. Stock.', b: 'Im 2. Stock.', c: 'Im 3. Stock.' }, correctKey: 'b', explanationDe: 'Der Augenarzt ist im 2. Stock.' },
          { number: 18, prompt: 'Sie haben ein Rezept und möchten sofort Medikamente abholen.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Stock.', c: 'Im 3. Stock.' }, correctKey: 'a', explanationDe: 'Die Apotheke befindet sich im Erdgeschoss.' },
          { number: 19, prompt: 'Sie haben starke Rückenschmerzen und einen Termin zur Massage.', options: { a: 'Im Erdgeschoss.', b: 'Im 2. Stock.', c: 'Im 3. Stock.' }, correctKey: 'c', explanationDe: 'Physiotherapie & Massage sind im 3. Stock.' },
          { number: 20, prompt: 'Sie haben Zahnschmerzen.', options: { a: 'Im 1. Stock.', b: 'Im 2. Stock.', c: 'Im 3. Stock.' }, correctKey: 'b', explanationDe: 'Die Zahnarztpraxis ist im 2. Stock.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie den Text und entscheiden Sie: richtig oder falsch (21–25)?',
        articleTitle: 'Gesund durch den Winter – einfache Tipps',
        articleParagraphs: [
          'In der kalten Jahreszeit erkälten sich viele Menschen schnell. Doch mit ein paar einfachen Gewohnheiten kann man seinen Körper gut schützen. Besonders wichtig ist regelmäßige Bewegung an der frischen Luft – auch wenn es draußen kalt ist. Ein täglicher Spaziergang von dreißig Minuten stärkt das Immunsystem.',
          'Außerdem sollte man genug trinken, am besten Wasser oder warmen Kräutertee, weil die trockene Heizungsluft den Hals reizt. Frisches Wintergemüse wie Kohl, Karotten und Äpfel liefert wichtige Vitamine. Und wenn man doch einmal Fieber bekommt, sollte man keinen Sport machen, sondern sich im Bett richtig ausruhen.',
        ],
        items: [
          { number: 21, statement: 'Im Winter sollte man am besten gar nicht nach draußen gehen.', correctKey: 'falsch', explanationDe: 'Tägliche Bewegung an der frischen Luft stärkt das Immunsystem.' },
          { number: 22, statement: 'Trockene Heizungsluft kann schlecht für den Hals sein.', correctKey: 'richtig', explanationDe: 'Heizungsluft reizt den Hals, deshalb soll man viel trinken.' },
          { number: 23, statement: 'Karotten und Äpfel geben dem Körper im Winter Vitamine.', correctKey: 'richtig', explanationDe: 'Sie liefern wichtige Vitamine.' },
          { number: 24, statement: 'Bei Fieber hilft intensives Joggen beim Gesundwerden.', correctKey: 'falsch', explanationDe: 'Bei Fieber soll man keinen Sport machen, sondern sich ausruhen.' },
          { number: 25, statement: 'Ein halbstündiger Spaziergang am Tag ist gut für die Gesundheit.', correctKey: 'richtig', explanationDe: 'Dreißig Minuten täglich stärken das Immunsystem.' },
        ],
      },
      teil3: {
        instructionDe: 'Ordnen Sie die Situationen (26–30) den Anzeigen (a–h) zu.',
        ads: [
          { key: 'a', title: 'Hallenbad Aquapark', body: 'Täglich 7–21 Uhr geöffnet. Frühschwimmer-Tarif bis 9 Uhr nur 3,50 €.' },
          { key: 'b', title: 'Rückenfit im Bürgerhaus', body: 'Einfache Gymnastik für Anfänger jeden Mittwoch um 18 Uhr. 10 Termine für 60 €.' },
          { key: 'c', title: 'Apotheken-Notdienst heute', body: 'Löwen-Apotheke, Bahnhofstraße 12, durchgehend geöffnet bis morgen früh 8 Uhr.' },
          { key: 'd', title: 'Erste-Hilfe-Kurs am Samstag', body: '9–16 Uhr im Rotkreuz-Haus. Ideal für Führerschein und Alltag.' },
          { key: 'e', title: 'Bioladen Naturkorb', body: 'Frisches Obst, Gemüse und Vollkornbrot. Jeden Freitag 10 % Rabatt auf alle Äpfel und Birnen.' },
          { key: 'f', title: 'Optiker Durchblick', body: 'Kostenloser Sehtest und Brillenreparatur sofort. Mo–Sa 9–18 Uhr.' },
          { key: 'g', title: 'Kinderturnen (4–7 Jahre)', body: 'Spielen, klettern und laufen jeden Donnerstagnachmittag in der Grundschule.' },
          { key: 'h', title: 'Fahrradgruppe 50+', body: 'Gemütliche Touren am Sonntagvormittag (ca. 20 km) mit Kaffeepause.' },
        ],
        situations: [
          { number: 26, text: 'Es ist Sonntagabend um 22 Uhr und Sie brauchen dringend Fiebersaft.', correctKey: 'c', explanationDe: 'Die Löwen-Apotheke hat durchgehend Notdienst.' },
          { number: 27, text: 'Sie möchten morgens vor der Arbeit günstig schwimmen gehen.', correctKey: 'a', explanationDe: 'Das Hallenbad öffnet um 7 Uhr mit günstigem Frühschwimmer-Tarif.' },
          { number: 28, text: 'Ihre Brille ist verbogen und muss schnell repariert werden.', correctKey: 'f', explanationDe: 'Optiker Durchblick repariert Brillen sofort.' },
          { number: 29, text: 'Sie suchen für Ihren fünfjährigen Sohn einen Sportkurs am Nachmittag.', correctKey: 'g', explanationDe: 'Kinderturnen (4–7 Jahre) ist donnerstagnachmittags.' },
          { number: 30, text: 'Sie möchten abends einmal pro Woche einfache Übungen für Ihren Rücken machen.', correctKey: 'b', explanationDe: 'Rückenfit findet mittwochs um 18 Uhr statt.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Ergänzen Sie die 5 Angaben auf dem Anmeldebogen der Arztpraxis.',
        formTitle: 'Patienten-Aufnahmebogen – Praxis Dr. Weber',
        contextText:
          'Herr Tariq Al-Mansoor (geboren am 19.11.1989) ist bei der Krankenkasse AOK versichert. Er hat seit drei Tagen starke Kopfschmerzen. Gegen Penicillin hat er eine Allergie. Seine Handynummer ist 0176-5521098.',
        gaps: [
          { number: 1, label: 'Vor- und Nachname', acceptedAnswers: ['Tariq Al-Mansoor', 'Al-Mansoor, Tariq'], displayAnswer: 'Tariq Al-Mansoor', explanationDe: 'Name laut Text: Tariq Al-Mansoor.' },
          { number: 2, label: 'Geburtsdatum', acceptedAnswers: ['19.11.1989'], displayAnswer: '19.11.1989', explanationDe: 'Geboren am 19.11.1989.' },
          { number: 3, label: 'Krankenkasse', acceptedAnswers: ['AOK'], displayAnswer: 'AOK', explanationDe: 'Versichert bei der AOK.' },
          { number: 4, label: 'Aktuelle Beschwerden', acceptedAnswers: ['Kopfschmerzen', 'starke Kopfschmerzen'], displayAnswer: 'Kopfschmerzen', explanationDe: 'Seit drei Tagen starke Kopfschmerzen.' },
          { number: 5, label: 'Bekannte Allergien', acceptedAnswers: ['Penicillin'], displayAnswer: 'Penicillin', explanationDe: 'Allergie gegen Penicillin.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze Nachricht (ca. 45–60 Wörter) an Ihren Sportpartner Jonas.',
        situation: 'Sie sind heute zum Joggen verabredet, aber Ihr Knie tut weh.',
        leitpunkte: [
          'Sagen Sie den Termin heute ab und erklären Sie den Grund.',
          'Schreiben Sie, was Sie stattdessen machen (z. B. ausruhen / zum Arzt gehen).',
          'Schlagen Sie einen neuen Termin nächste Woche vor.',
        ],
        minWords: 45,
        redemittel: [
          'Es tut mir sehr leid, aber ich kann heute nicht mit dir joggen.',
          'Mein Knie tut weh, deshalb muss ich ...',
          'Wollen wir uns nächste Woche am ... treffen?',
        ],
        modelSolution:
          'Lieber Jonas,\n\nes tut mir sehr leid, aber ich muss unser Joggen heute Abend leider absagen. Gestern bin ich beim Treppensteigen umgeknickt und jetzt tut mein rechtes Knie weh. Ich ruhe mich heute lieber aus und gehe morgen früh kurz zum Arzt. Wenn es besser ist, können wir gern nächsten Mittwoch um 18 Uhr zusammen laufen!\n\nViele Grüße\n[Name]',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Fragen zur Person (~3 Min.)',
        instructionDe: 'Stellen Sie Fragen zu den Stichwortkarten.',
        keywordCards: [
          { keyword: 'Sport', sampleQuestion: 'Machst du gern Sport?', sampleAnswer: 'Ja, ich gehe zweimal pro Woche schwimmen und fahre viel Fahrrad.' },
          { keyword: 'Essen', sampleQuestion: 'Was isst du morgens zum Frühstück?', sampleAnswer: 'Ich esse meistens Vollkornbrot mit Käse, Tomaten und trinke Tee.' },
          { keyword: 'Schlaf', sampleQuestion: 'Wie viele Stunden schläfst du normalerweise?', sampleAnswer: 'Ich schlafe ungefähr sieben bis acht Stunden pro Nacht.' },
          { keyword: 'Entspannung', sampleQuestion: 'Wie entspannst du dich nach einem stressigen Tag?', sampleAnswer: 'Ich gehe gern eine halbe Stunde im Park spazieren und höre ruhige Musik.' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über sich selbst erzählen (~6 Min.)',
        instructionDe: 'Erzählen Sie, was Sie für Ihre Gesundheit tun.',
        topicCardTitle: 'Gesund bleiben im Alltag',
        guidingPoints: ['Was essen Sie gern?', 'Welchen Sport machen Sie?', 'Wie oft gehen Sie spazieren?', 'Was machen Sie bei Erkältung?'],
        redemittel: ['Für meine Gesundheit ist es mir wichtig, ...', 'Ich koche fast jeden Tag frisch.', 'Wenn ich erkältet bin, trinke ich ...'],
        sampleMonologue:
          'Für meine Gesundheit versuche ich, jeden Tag viel Wasser zu trinken und frisches Gemüse zu essen. Zweimal pro Woche gehe ich nach der Arbeit im Park joggen. Außerdem fahre ich fast immer mit dem Fahrrad statt mit dem Bus. Wenn ich einmal erkältet bin, mache ich mir heißen Ingwertee mit Honig und schlafe viel.',
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: 'Sie möchten am Wochenende zusammen ins Schwimmbad gehen. Planen Sie den Ausflug.',
        scenario: 'Wann fahren wir? Wie kommen wir dorthin? Was nehmen wir mit?',
        scheduleHint: 'A arbeitet Samstag bis 13 Uhr; Sonntagvormittag haben beide frei.',
        redemittel: ['Hast du am Sonntagvormittag Zeit?', 'Sollen wir mit dem Bus fahren?', 'Ich bringe Obst und Wasser für die Pause mit.'],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wollen wir am Wochenende ins Hallenbad gehen? Passt es dir am Samstagvormittag?' },
          { speaker: 'Partner B', text: 'Samstag arbeite ich bis 13 Uhr. Aber am Sonntag um 10 Uhr habe ich Zeit!' },
          { speaker: 'Partner A', text: 'Super! Wir können zusammen die Buslinie 14 nehmen und nach dem Schwimmen noch einen Kaffee trinken.' },
        ],
      },
    },
  },

  /* ==========================================================================
   * TELC A2 — MODELLPRÜFUNG 5: Freizeit, Ausflug & Reisen
   * ======================================================================== */
  {
    id: 'telc-a2-modell-5',
    level: 'A2',
    examNumber: 5,
    label: 'telc Deutsch A2 · Modellprüfung 5',
    themeDe: 'Freizeit, Ausflug & Reisen',
    themeAr: 'أوقات الفراغ والرحلات والسفر',
    isFreeForGuests: false,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören fünf kurze Ansagen (1–5). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Ansage 1 (Museum)', text: 'Willkommen im Stadtmuseum. Die Führung durch die Ausstellung „Alte Autos“ beginnt um 14:30 Uhr im Innenhof. Der Eintritt kostet für Erwachsene 6 Euro.' },
          { speaker: 'Ansage 2 (Hotel)', text: 'Liebe Gäste, das Frühstücksbuffet ist montags bis freitags von 6:30 bis 10 Uhr geöffnet, am Wochenende bis 11 Uhr. Bitte geben Sie Ihren Zimmerschlüssel bis 11 Uhr an der Rezeption ab.' },
          { speaker: 'Ansage 3 (Flughafen)', text: 'Durchsage für Passagiere nach Barcelona: Ihr Flug EW 412 startet heute von Ausgang C4 statt C9. Die Abflugzeit bleibt 16:20 Uhr.' },
          { speaker: 'Ansage 4 (Kino)', text: 'Achtung, der Film „Sommer am Meer“ um 19 Uhr in Saal 2 ist leider ausverkauft. Für die Vorstellung um 21:15 Uhr sind noch Plätze frei.' },
          { speaker: 'Ansage 5 (Reisebus)', text: 'Liebe Reisegäste, wir machen jetzt eine Pause von dreißig Minuten an dieser Raststätte. Bitte seien Sie um 13:15 Uhr pünktlich wieder am Bus!' },
        ],
        items: [
          { number: 1, prompt: 'Wo beginnt die Museumsführung?', options: { a: 'An der Kasse.', b: 'Im Innenhof.', c: 'Im 2. Stock.' }, correctKey: 'b', explanationDe: 'Sie beginnt um 14:30 Uhr im Innenhof.' },
          { number: 2, prompt: 'Bis wann gibt es am Sonntag Frühstück im Hotel?', options: { a: 'Bis 10:00 Uhr.', b: 'Bis 10:30 Uhr.', c: 'Bis 11:00 Uhr.' }, correctKey: 'c', explanationDe: 'Am Wochenende ist das Buffet bis 11 Uhr geöffnet.' },
          { number: 3, prompt: 'Was ändert sich bei Flug EW 412?', options: { a: 'Die Abflugzeit.', b: 'Der Ausgang (Gate).', c: 'Der Flug fällt aus.' }, correctKey: 'b', explanationDe: 'Ausgang C4 statt C9.' },
          { number: 4, prompt: 'Wann gibt es noch freie Kinokarten?', options: { a: 'Um 19:00 Uhr.', b: 'Um 21:15 Uhr.', c: 'Gar nicht mehr.' }, correctKey: 'b', explanationDe: 'Für 21:15 Uhr sind noch Plätze frei.' },
          { number: 5, prompt: 'Wie lange dauert die Buspause?', options: { a: '15 Minuten.', b: '30 Minuten.', c: '45 Minuten.' }, correctKey: 'b', explanationDe: 'Eine Pause von dreißig Minuten.' },
        ],
      },
      teil2: {
        instructionDe: 'Freunde erzählen über ihre Urlaubspläne. Wohin fährt wer? Ordnen Sie 6–10 zu (a–g).',
        conversationTitle: 'Sommerurlaub der Freunde',
        transcript: [
          { speaker: 'Elena', text: 'Hallo Amir! Hast du schon Pläne für den Sommerurlaub?' },
          { speaker: 'Amir', text: 'Ja, ich fliege zwei Wochen nach Marokko und besuche meine Eltern in Casablanca. Und du?' },
          { speaker: 'Elena', text: 'Ich fahre mit dem Zug in die Berge nach Österreich zum Wandern.' },
          { speaker: 'Amir', text: 'Wunderbar! Und was macht Max?' },
          { speaker: 'Elena', text: 'Max fährt mit seinem Wohnmobil an die Nordsee. Und seine Schwester Julia fliegt nach Italien ans Meer.' },
          { speaker: 'Amir', text: 'Und was macht Herr Köhler?' },
          { speaker: 'Elena', text: 'Er bleibt diesmal zu Hause und renoviert seinen Garten!' },
        ],
        options: [
          { key: 'a', label: 'Familie in Marokko besuchen' },
          { key: 'b', label: 'Wandern in Österreich' },
          { key: 'c', label: 'Mit dem Wohnmobil an die Nordsee' },
          { key: 'd', label: 'Urlaub am Meer in Italien' },
          { key: 'e', label: 'Zu Hause bleiben und im Garten arbeiten' },
          { key: 'f', label: 'Städtereise nach Paris' },
          { key: 'g', label: 'Kreuzfahrt machen' },
        ],
        items: [
          { number: 6, prompt: 'Amir', correctKey: 'a', explanationDe: 'Amir besucht seine Eltern in Marokko.' },
          { number: 7, prompt: 'Elena', correctKey: 'b', explanationDe: 'Elena fährt zum Wandern nach Österreich.' },
          { number: 8, prompt: 'Max', correctKey: 'c', explanationDe: 'Max fährt mit dem Wohnmobil an die Nordsee.' },
          { number: 9, prompt: 'Julia', correctKey: 'd', explanationDe: 'Julia fliegt nach Italien ans Meer.' },
          { number: 10, prompt: 'Herr Köhler', correctKey: 'e', explanationDe: 'Er bleibt zu Hause und arbeitet im Garten.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Gespräche (11–15). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Gespräch 11 (Am Fahrkartenschalter)', text: 'Kunde: Einmal hin und zurück nach Heidelberg, bitte. – Mitarbeiter: Mit dem Regionalzug kostet das Tagesticket 26 Euro. Möchten Sie heute noch zurückfahren? – Kunde: Ja, heute Abend um 19 Uhr.' },
          { speaker: 'Gespräch 12 (Im Hotel)', text: 'Gast: Guten Abend, ich habe ein Einzelzimmer auf den Namen Yilmaz reserviert. – Rezeption: Herzlich willkommen! Ihr Zimmer ist die Nummer 214 im zweiten Stock. Der Aufzug ist gleich links.' },
          { speaker: 'Gespräch 13 (Im Zoo)', text: 'Kind: Mama, wann bekommen die Pinguine ihr Essen? – Mutter: Schau mal auf das Schild: um 11 Uhr und um 15:30 Uhr. Es ist jetzt 10:45 Uhr, wir schaffen es noch!' },
          { speaker: 'Gespräch 14 (Im Restaurant)', text: 'Kellner: Hat es Ihnen geschmeckt? – Gast: Ja, der Fisch war fantastisch! Wir möchten bitte zahlen, getrennt bitte.' },
          { speaker: 'Gespräch 15 (Fahrradverleih)', text: 'Tourist: Wie viel kostet ein Fahrrad für den ganzen Tag? – Verleiher: Ein normales Rad kostet 12 Euro, ein E-Bike 25 Euro. Helme gibt es gratis dazu.' },
        ],
        items: [
          { number: 11, prompt: 'Wann fährt der Kunde aus Heidelberg zurück?', options: { a: 'Heute Abend um 19 Uhr.', b: 'Morgen früh.', c: 'Nächste Woche.' }, correctKey: 'a', explanationDe: 'Heute Abend um 19 Uhr.' },
          { number: 12, prompt: 'Welche Zimmernummer bekommt der Gast?', options: { a: '114.', b: '214.', c: '314.' }, correctKey: 'b', explanationDe: 'Zimmer 214 im zweiten Stock.' },
          { number: 13, prompt: 'In wie vielen Minuten werden die Pinguine gefüttert?', options: { a: 'In 15 Minuten.', b: 'In einer Stunde.', c: 'Erst morgen.' }, correctKey: 'a', explanationDe: 'Es ist 10:45 Uhr und die Fütterung ist um 11 Uhr.' },
          { number: 14, prompt: 'Wie möchten die Gäste bezahlen?', options: { a: 'Zusammen.', b: 'Getrennt.', c: 'Gar nicht.' }, correctKey: 'b', explanationDe: 'Sie möchten getrennt zahlen.' },
          { number: 15, prompt: 'Was kostet ein Fahrradhelm beim Verleih?', options: { a: '5 Euro.', b: '12 Euro.', c: 'Er ist kostenlos.' }, correctKey: 'c', explanationDe: 'Helme gibt es gratis dazu.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die Tafel im Hauptbahnhof und wählen Sie a, b oder c (16–20).',
        boardTitle: 'HAUPTBAHNHOF – Service & Orientierung',
        boardFloors: [
          { levelLabel: 'Untergeschoss', departments: 'U-Bahn & S-Bahn · Schließfächer für Gepäck · Toiletten · Supermarkt (täglich bis 22 Uhr)' },
          { levelLabel: 'Erdgeschoss (Halle)', departments: 'Gleise 1–12 · Reisezentrum (Fahrkarten) · Information · Bäckerei · Buchhandlung' },
          { levelLabel: '1. Obergeschoss', departments: 'Bahnhof-Lounge · Restaurant · Apotheke · Fundbüro der Bahn' },
          { levelLabel: 'Vorplatz (Ausgang Süd)', departments: 'Taxistand · Fernbusse · Fahrradverleih · Parkhaus' },
        ],
        items: [
          { number: 16, prompt: 'Sie möchten Ihren schweren Koffer für vier Stunden sicher einschließen.', options: { a: 'Im Untergeschoss.', b: 'Im Erdgeschoss.', c: 'Im 1. Obergeschoss.' }, correctKey: 'a', explanationDe: 'Die Schließfächer sind im Untergeschoss.' },
          { number: 17, prompt: 'Sie haben Ihren Rucksack im Zug vergessen.', options: { a: 'Im Untergeschoss.', b: 'Im 1. Obergeschoss.', c: 'Auf dem Vorplatz.' }, correctKey: 'b', explanationDe: 'Das Fundbüro der Bahn ist im 1. Obergeschoss.' },
          { number: 18, prompt: 'Sie möchten ein Taxi zum Hotel nehmen.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Obergeschoss.', c: 'Auf dem Vorplatz Süd.' }, correctKey: 'c', explanationDe: 'Der Taxistand ist am Ausgang Süd.' },
          { number: 19, prompt: 'Sie möchten vor der Abfahrt ein Buch und Brötchen kaufen.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Obergeschoss.', c: 'Auf dem Vorplatz.' }, correctKey: 'a', explanationDe: 'Buchhandlung und Bäckerei liegen in der Halle (EG).' },
          { number: 20, prompt: 'Sie möchten am Sonntagabend um 21 Uhr noch Milch und Obst kaufen.', options: { a: 'Im Untergeschoss.', b: 'Im Erdgeschoss.', c: 'Im 1. Obergeschoss.' }, correctKey: 'a', explanationDe: 'Der Supermarkt im UG hat täglich bis 22 Uhr geöffnet.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie den Reisebericht und entscheiden Sie: richtig oder falsch (21–25)?',
        articleTitle: 'Ein Wochenende am Bodensee',
        articleParagraphs: [
          'Letztes Wochenende bin ich mit meiner Familie an den Bodensee gefahren. Wir haben in einer kleinen Pension in Konstanz übernachtet. Am Samstagvormittag haben wir eine Schiffsfahrt zur Blumeninsel Mainau gemacht. Dort gab es tausende bunte Tulpen und ein warmes Schmetterlingshaus, das unseren Kindern am besten gefallen hat.',
          'Am Sonntag hat es morgens kurz geregnet, deshalb haben wir zuerst das Seemuseum besucht. Nachmittags schien wieder die Sonne und wir sind am Ufer spazieren gegangen und haben Eis gegessen. Die Rückfahrt mit dem Zug dauerte drei Stunden, aber alle waren glücklich und entspannt.',
        ],
        items: [
          { number: 21, statement: 'Die Familie hat in einem großen Fünf-Sterne-Hotel übernachtet.', correctKey: 'falsch', explanationDe: 'Sie übernachteten in einer kleinen Pension.' },
          { number: 22, statement: 'Am Samstag sind sie mit dem Schiff zur Insel Mainau gefahren.', correctKey: 'richtig', explanationDe: 'Sie machten eine Schiffsfahrt zur Blumeninsel Mainau.' },
          { number: 23, statement: 'Das Schmetterlingshaus gefiel den Kindern besonders gut.', correctKey: 'richtig', explanationDe: 'Es gefiel den Kindern am besten.' },
          { number: 24, statement: 'Am Sonntag hat es den ganzen Tag geregnet.', correctKey: 'falsch', explanationDe: 'Es regnete nur morgens kurz; nachmittags schien die Sonne.' },
          { number: 25, statement: 'Die Familie fuhr mit dem eigenen Auto nach Hause.', correctKey: 'falsch', explanationDe: 'Sie fuhren drei Stunden mit dem Zug zurück.' },
        ],
      },
      teil3: {
        instructionDe: 'Ordnen Sie die Situationen (26–30) den Anzeigen (a–h) zu.',
        ads: [
          { key: 'a', title: 'Stadtrundfahrt im roten Bus', body: 'Alle 30 Minuten ab Hauptbahnhof. Audio-Guide in 10 Sprachen, Tagesticket 16 €.' },
          { key: 'b', title: 'Bootsverleih am Stadtparksee', body: 'Ruder- und Tretboote für 2–4 Personen. 12 € pro Stunde, täglich 10–19 Uhr.' },
          { key: 'c', title: 'Familien-Hostel Altstadt', body: 'Saubere 4-Bett-Zimmer mit eigenem Bad ab 85 € pro Nacht inklusive Frühstück.' },
          { key: 'd', title: 'Wanderclub Naturfreunde', body: 'Kostenlose geführte Tagestour am Sonntag (12 km). Treffpunkt 9 Uhr Bahnhof Nord.' },
          { key: 'e', title: 'Koffergeschäft ReiseWelt', body: 'Leichte Trolleys und Rucksäcke. Aktuell 20 % Sommerrabatt auf alle Handgepäckkoffer.' },
          { key: 'f', title: 'Restaurant Hafenblick', body: 'Frische Fischgerichte und vegetarische Pasta direkt am Wasser. Kindermenü 6 €.' },
          { key: 'g', title: 'Konzert im Schlossgarten', body: 'Samstag 19 Uhr: Klassik und Filmmusik unter freiem Himmel. Eintritt frei!' },
          { key: 'h', title: 'Sprachführer & Stadtpläne', body: 'Reisebuchhandlung Kompass: Karten für ganz Europa und Wanderführer.' },
        ],
        situations: [
          { number: 26, text: 'Sie möchten am Sonntag ohne Kosten mit einer Gruppe in der Natur wandern.', correctKey: 'd', explanationDe: 'Der Wanderclub bietet sonntags eine kostenlose geführte Tour an.' },
          { number: 27, text: 'Sie brauchen einen kleinen, günstigen Koffer für Ihre nächste Flugreise.', correctKey: 'e', explanationDe: 'ReiseWelt gibt 20 % Rabatt auf Handgepäckkoffer.' },
          { number: 28, text: 'Ihre Eltern besuchen Ihre Stadt und möchten bequem im Bus die Sehenswürdigkeiten sehen.', correctKey: 'a', explanationDe: 'Die Stadtrundfahrt im roten Bus fährt alle 30 Minuten mit Audio-Guide.' },
          { number: 29, text: 'Sie suchen ein kostenloses Musik-Event für Samstagabend.', correctKey: 'g', explanationDe: 'Das Konzert im Schlossgarten hat am Samstag um 19 Uhr freien Eintritt.' },
          { number: 30, text: 'Sie möchten mit drei Freunden am Nachmittag eine Stunde Tretboot fahren.', correctKey: 'b', explanationDe: 'Der Bootsverleih bietet Tretboote für 2–4 Personen.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Ergänzen Sie die 5 Angaben auf dem Hotel-Buchungsformular.',
        formTitle: 'Hotelreservierung – Hotel Seeblick',
        contextText:
          'Frau Samira Benali reist mit ihrem Ehemann vom 12.09.2026 bis 15.09.2026 (3 Nächte) an. Sie möchte ein ruhiges Doppelzimmer mit Frühstück buchen. Da sie mit dem Zug anreisen, brauchen sie keinen Parkplatz.',
        gaps: [
          { number: 1, label: 'Name des Gastes', acceptedAnswers: ['Samira Benali', 'Benali, Samira'], displayAnswer: 'Samira Benali', explanationDe: 'Gast: Samira Benali.' },
          { number: 2, label: 'Anreisedatum', acceptedAnswers: ['12.09.2026'], displayAnswer: '12.09.2026', explanationDe: 'Anreise: 12.09.2026.' },
          { number: 3, label: 'Anzahl der Nächte', acceptedAnswers: ['3', '3 Nächte'], displayAnswer: '3', explanationDe: 'Vom 12. bis 15. September = 3 Nächte.' },
          { number: 4, label: 'Zimmertyp', acceptedAnswers: ['Doppelzimmer'], displayAnswer: 'Doppelzimmer', explanationDe: 'Gewünscht: Doppelzimmer.' },
          { number: 5, label: 'Verpflegung', acceptedAnswers: ['Frühstück', 'mit Frühstück'], displayAnswer: 'Frühstück', explanationDe: 'Mit Frühstück.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine Urlaubspostkarte / E-Mail (ca. 45–60 Wörter) an Ihre Freundin Lisa.',
        situation: 'Sie sind gerade im Urlaub und erzählen Lisa davon.',
        leitpunkte: [
          'Wo sind Sie und wie ist das Wetter?',
          'Was haben Sie gestern gemacht?',
          'Wann kommen Sie zurück und wann wollen Sie Lisa treffen?',
        ],
        minWords: 45,
        redemittel: [
          'Viele Grüße aus ...! Hier scheint die Sonne und es ist ...',
          'Gestern habe ich ... besucht / gemacht.',
          'Am Sonntag komme ich zurück. Wollen wir nächste Woche ...?',
        ],
        modelSolution:
          'Liebe Lisa,\n\nviele sonnige Grüße aus München! Wir sind seit drei Tagen hier und das Wetter ist wunderbar warm. Gestern waren wir im Englischen Garten, haben einen langen Spaziergang gemacht und abends sehr lecker gegessen. Am Sonntagabend fahren wir wieder mit dem Zug nach Hause. Hast du nächste Woche Zeit für einen Kaffee? Ich zeige dir dann alle Fotos!\n\nLiebe Grüße\n[Name]',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Fragen zur Person (~3 Min.)',
        instructionDe: 'Stellen Sie Fragen zu den Stichwortkarten.',
        keywordCards: [
          { keyword: 'Reisen', sampleQuestion: 'Reist du lieber ans Meer oder in die Berge?', sampleAnswer: 'Ich fahre am liebsten ans Meer, weil ich gern schwimme.' },
          { keyword: 'Verkehrsmittel', sampleQuestion: 'Reist du lieber mit dem Zug oder mit dem Flugzeug?', sampleAnswer: 'Innerhalb von Deutschland fahre ich sehr gern mit dem Zug.' },
          { keyword: 'Freizeit', sampleQuestion: 'Was machst du am Wochenende mit deinen Freunden?', sampleAnswer: 'Wir gehen oft ins Café, machen Picknick im Park oder spielen Fußball.' },
          { keyword: 'Musik / Kino', sampleQuestion: 'Gehst du oft ins Kino?', sampleAnswer: 'Ungefähr einmal im Monat schaue ich eine Komödie im Kino.' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über sich selbst erzählen (~6 Min.)',
        instructionDe: 'Erzählen Sie über Ihren letzten schönen Ausflug oder Urlaub.',
        topicCardTitle: 'Mein letzter Urlaub',
        guidingPoints: ['Wohin sind Sie gefahren?', 'Mit wem waren Sie dort?', 'Was haben Sie gesehen?', 'Wie hat es Ihnen gefallen?'],
        redemittel: ['Mein letzter Urlaub war in ...', 'Ich bin dort mit ... hingefahren.', 'Besonders schön fand ich ...'],
        sampleMonologue:
          'Letzten Sommer bin ich für fünf Tage mit meiner Schwester nach Hamburg gefahren. Wir sind mit dem ICE gereist und haben in einem kleinen Hotel nahe dem Hafen gewohnt. Wir haben eine Hafenrundfahrt gemacht, die Elbphilharmonie gesehen und frische Fischbrötchen gegessen. Es war ein toller Urlaub, obwohl es einen Tag geregnet hat.',
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: 'Planen Sie einen gemeinsamen Tagesausflug am Wochenende.',
        scenario: 'Wohin fahren wir? Wann fährt der Zug? Was nehmen wir zum Essen mit?',
        scheduleHint: 'A möchte in den Zoo oder in eine Altstadt; B mag keine langen Autofahrten.',
        redemittel: ['Wollen wir am Samstag mit dem Zug nach ... fahren?', 'Der Zug fährt um 9:15 Uhr ab.', 'Ich bringe belegte Brötchen und Äpfel mit.'],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wollen wir am Samstag einen Ausflug machen? Vielleicht nach Köln?' },
          { speaker: 'Partner B', text: 'Gute Idee! Mit dem Zug brauchen wir nur eine Stunde. Sollen wir den Zug um 9:15 Uhr nehmen?' },
          { speaker: 'Partner A', text: 'Ja, perfekt! Wir schauen uns den Dom an und spazieren am Rhein. Ich mache uns Sandwiches für die Fahrt!' },
        ],
      },
    },
  },

  /* ==========================================================================
   * TELC A2 — MODELLPRÜFUNG 6: Schule, Sprachkurs & Nachbarschaft
   * ======================================================================== */
  {
    id: 'telc-a2-modell-6',
    level: 'A2',
    examNumber: 6,
    label: 'telc Deutsch A2 · Modellprüfung 6',
    themeDe: 'Schule, Sprachkurs & Nachbarschaft',
    themeAr: 'المدرسة ودورة اللغة والجيران',
    isFreeForGuests: false,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören fünf Ansagen aus Schule, Kurs und Nachbarschaft (1–5). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Ansage 1 (Sprachschule)', text: 'Liebe Kursteilnehmer! Am kommenden Freitag endet der Deutschkurs schon um 11:30 Uhr, weil die Lehrer eine Konferenz haben. Am Montag geht es normal um 9 Uhr weiter.' },
          { speaker: 'Ansage 2 (Schule)', text: 'Guten Tag, hier ist die Grundschule am Park. Der Elternabend für die Klasse 3b findet am Donnerstag um 19 Uhr im Klassenzimmer statt.' },
          { speaker: 'Ansage 3 (Bibliothek)', text: 'Hallo Herr Karimi, Ihr vorbestelltes Wörterbuch ist da! Sie können es bis nächsten Dienstag in der Stadtbibliothek abholen.' },
          { speaker: 'Ansage 4 (Nachbarschaftsfest)', text: 'Liebe Nachbarn der Gartenstraße! Unser Sommerfest am Samstag beginnt um 15 Uhr im Hof. Bei Regen treffen wir uns im großen Raum des Gemeindehauses.' },
          { speaker: 'Ansage 5 (Volkshochschule)', text: 'Die Anmeldung für die neuen Herbstkurse startet am 1. September um 8 Uhr online und persönlich im Büro Raum 4.' },
        ],
        items: [
          { number: 1, prompt: 'Wann ist der Deutschkurs am Freitag zu Ende?', options: { a: 'Um 9:00 Uhr.', b: 'Um 11:30 Uhr.', c: 'Um 13:00 Uhr.' }, correctKey: 'b', explanationDe: 'Wegen der Lehrerkonferenz endet er um 11:30 Uhr.' },
          { number: 2, prompt: 'Wann ist der Elternabend der Klasse 3b?', options: { a: 'Am Mittwoch um 18 Uhr.', b: 'Am Donnerstag um 19 Uhr.', c: 'Am Freitag um 19 Uhr.' }, correctKey: 'b', explanationDe: 'Donnerstag um 19 Uhr.' },
          { number: 3, prompt: 'Was kann Herr Karimi in der Bibliothek abholen?', options: { a: 'Einen Roman.', b: 'Ein Wörterbuch.', c: 'Eine DVD.' }, correctKey: 'b', explanationDe: 'Sein vorbestelltes Wörterbuch.' },
          { number: 4, prompt: 'Wo findet das Sommerfest statt, wenn es regnet?', options: { a: 'Es fällt aus.', b: 'Im Gemeindehaus.', c: 'In einem Restaurant.' }, correctKey: 'b', explanationDe: 'Bei Regen im großen Raum des Gemeindehauses.' },
          { number: 5, prompt: 'Ab wann kann man sich für die Herbstkurse anmelden?', options: { a: 'Ab dem 1. August.', b: 'Ab dem 1. September.', c: 'Ab dem 15. September.' }, correctKey: 'b', explanationDe: 'Start am 1. September um 8 Uhr.' },
        ],
      },
      teil2: {
        instructionDe: 'Zwei Teilnehmer sprechen darüber, wie ihre Mitschüler Deutsch lernen. Ordnen Sie 6–10 zu (a–g).',
        conversationTitle: 'Wie lernen die Teilnehmer im A2-Kurs Deutsch?',
        transcript: [
          { speaker: 'Hana', text: 'Hallo Bilal! Bald haben wir die A2-Prüfung. Wie übst du zu Hause?' },
          { speaker: 'Bilal', text: 'Ich schreibe jeden Tag zehn neue Wörter auf kleine Lernkarten und wiederhole sie im Bus.' },
          { speaker: 'Hana', text: 'Gute Methode! Und was macht Amina?' },
          { speaker: 'Bilal', text: 'Amina schaut abends gern deutsche Serien mit Untertiteln. Und Pedro hört jeden Morgen langsame Nachrichten im Radio.' },
          { speaker: 'Hana', text: 'Klingt super! Und unsere Mitschülerin Olga?' },
          { speaker: 'Bilal', text: 'Olga liest einfache kurze Bücher aus der Stadtbibliothek. Und wie lernst du, Hana?' },
          { speaker: 'Hana', text: 'Ich treffe mich einmal pro Woche mit meiner deutschen Nachbarin zum Kaffee und wir sprechen nur Deutsch!' },
        ],
        options: [
          { key: 'a', label: 'Vokabeln auf Lernkarten schreiben' },
          { key: 'b', label: 'Deutsche Serien mit Untertiteln schauen' },
          { key: 'c', label: 'Langsame Nachrichten im Radio hören' },
          { key: 'd', label: 'Einfache Bücher aus der Bibliothek lesen' },
          { key: 'e', label: 'Mit der Nachbarin Deutsch sprechen' },
          { key: 'f', label: 'Deutsche Lieder singen' },
          { key: 'g', label: 'Briefe an Zeitungen schreiben' },
        ],
        items: [
          { number: 6, prompt: 'Bilal', correctKey: 'a', explanationDe: 'Bilal nutzt Vokabel-Lernkarten im Bus.' },
          { number: 7, prompt: 'Amina', correctKey: 'b', explanationDe: 'Amina schaut deutsche Serien mit Untertiteln.' },
          { number: 8, prompt: 'Pedro', correctKey: 'c', explanationDe: 'Pedro hört langsame Nachrichten im Radio.' },
          { number: 9, prompt: 'Olga', correctKey: 'd', explanationDe: 'Olga liest einfache Bücher aus der Bibliothek.' },
          { number: 10, prompt: 'Hana', correctKey: 'e', explanationDe: 'Hana spricht mit ihrer deutschen Nachbarin.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Gespräche (11–15). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Gespräch 11 (Im Sprachkurs)', text: 'Lehrerin: Was ist die Hausaufgabe für morgen? – Schüler: Auf Seite 42 Übung 3 und 4? – Lehrerin: Genau, und schreibt bitte eine kurze E-Mail über euer Wochenende!' },
          { speaker: 'Gespräch 12 (In der Bibliothek)', text: 'Leser: Wie lange darf ich dieses Lehrbuch behalten? – Bibliothekarin: Vier Wochen. Sie können es danach noch zweimal online verlängern.' },
          { speaker: 'Gespräch 13 (Auf dem Schulhof)', text: 'Mutter: Wann holst du heute die Kinder ab? – Vater: Um 15 Uhr nach der Hausaufgabenbetreuung. Danach fahren wir noch zum Fußballplatz.' },
          { speaker: 'Gespräch 14 (Im Kursbüro)', text: 'Student: Ich möchte mich für die telc-A2-Prüfung im Juni anmelden. – Mitarbeiterin: Gern! Bringen Sie bitte Ihren Ausweis mit. Die Prüfungsgebühr beträgt 110 Euro.' },
          { speaker: 'Gespräch 15 (Im Hausflur)', text: 'Nachbar: Hallo Frau Kaya, könnten Sie nächste Woche meine Blumen gießen? Ich bin fünf Tage verreist. – Frau Kaya: Sehr gern, geben Sie mir einfach den Schlüssel!' },
        ],
        items: [
          { number: 11, prompt: 'Welche Schreibaufgabe gibt die Lehrerin auf?', options: { a: 'Einen Lebenslauf.', b: 'Eine E-Mail über das Wochenende.', c: 'Eine Einkaufsliste.' }, correctKey: 'b', explanationDe: 'Eine kurze E-Mail über das Wochenende.' },
          { number: 12, prompt: 'Wie lange ist die normale Ausleihzeit für das Buch?', options: { a: 'Zwei Wochen.', b: 'Drei Wochen.', c: 'Vier Wochen.' }, correctKey: 'c', explanationDe: 'Vier Wochen.' },
          { number: 13, prompt: 'Wann holt der Vater die Kinder ab?', options: { a: 'Um 13 Uhr.', b: 'Um 15 Uhr.', c: 'Um 17 Uhr.' }, correctKey: 'b', explanationDe: 'Um 15 Uhr nach der Hausaufgabenbetreuung.' },
          { number: 14, prompt: 'Was kostet die Prüfung?', options: { a: '90 Euro.', b: '110 Euro.', c: '140 Euro.' }, correctKey: 'b', explanationDe: 'Die Prüfungsgebühr beträgt 110 Euro.' },
          { number: 15, prompt: 'Wobei soll Frau Kaya ihrem Nachbarn helfen?', options: { a: 'Sein Auto waschen.', b: 'Seine Blumen gießen.', c: 'Seine Katze füttern.' }, correctKey: 'b', explanationDe: 'Sie soll fünf Tage lang seine Blumen gießen.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die Tafel in der Volkshochschule und wählen Sie a, b oder c (16–20).',
        boardTitle: 'VOLKSHOCHSCHULE STADTZENTRUM – Räume',
        boardFloors: [
          { levelLabel: 'Erdgeschoss', departments: 'Anmeldung & Beratung · Kasse · Café · Lernzentrum mit PCs' },
          { levelLabel: '1. Stock (Räume 101–112)', departments: 'Deutschkurse A1, A2 und B1 · Prüfungsbüro' },
          { levelLabel: '2. Stock (Räume 201–210)', departments: 'Englisch, Französisch, Spanisch · Computerkurse' },
          { levelLabel: '3. Stock (Räume 301–306)', departments: 'Lehrküche (Kochkurse) · Kunstatelier · Gymnastikraum' },
        ],
        items: [
          { number: 16, prompt: 'Sie möchten sich für einen neuen Kurs anmelden und bezahlen.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Stock.', c: 'Im 2. Stock.' }, correctKey: 'a', explanationDe: 'Anmeldung und Kasse sind im Erdgeschoss.' },
          { number: 17, prompt: 'Ihr Deutschkurs A2 beginnt gleich.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Stock.', c: 'Im 2. Stock.' }, correctKey: 'b', explanationDe: 'Deutschkurse A1–B1 sind im 1. Stock.' },
          { number: 18, prompt: 'Sie besuchen heute Abend einen Kochkurs.', options: { a: 'Im 1. Stock.', b: 'Im 2. Stock.', c: 'Im 3. Stock.' }, correctKey: 'c', explanationDe: 'Die Lehrküche ist im 3. Stock.' },
          { number: 19, prompt: 'Sie möchten am Computer Übungen für die Prüfung machen.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Stock.', c: 'Im 3. Stock.' }, correctKey: 'a', explanationDe: 'Das Lernzentrum mit PCs ist im Erdgeschoss.' },
          { number: 20, prompt: 'Ihre Freundin macht einen Spanischkurs.', options: { a: 'Im 1. Stock.', b: 'Im 2. Stock.', c: 'Im 3. Stock.' }, correctKey: 'b', explanationDe: 'Spanischkurse sind im 2. Stock.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie den Text und entscheiden Sie: richtig oder falsch (21–25)?',
        articleTitle: 'Unser internationales Frühstück im Deutschkurs',
        articleParagraphs: [
          'Am letzten Kurstag vor den Sommerferien haben wir in unserer A2-Klasse ein großes internationales Frühstück organisiert. Alle sechzehn Teilnehmer haben ein typisches Gericht oder Getränk aus ihrem Heimatland mitgebracht: frisches Fladenbrot, Oliven, marokkanischen Minztee, polnischen Käsekuchen und Obstsalat.',
          'Unsere Lehrerin Frau Schneider hat Brötchen und deutschen Filterkaffee mitgebracht. Wir haben zwei Stunden lang zusammen gegessen, viel gelacht und natürlich nur auf Deutsch gesprochen. Zum Schluss haben wir ein Gruppenfoto vor der Schule gemacht und unsere Telefonnummern ausgetauscht, damit wir auch im B1-Kurs in Kontakt bleiben.',
        ],
        items: [
          { number: 21, statement: 'Das Frühstück fand am ersten Tag des Deutschkurses statt.', correctKey: 'falsch', explanationDe: 'Es war am letzten Kurstag vor den Sommerferien.' },
          { number: 22, statement: 'Sechzehn Teilnehmer haben zusammen gefrühstückt.', correctKey: 'richtig', explanationDe: 'Alle sechzehn Teilnehmer brachten etwas mit.' },
          { number: 23, statement: 'Die Lehrerin brachte Brötchen und Kaffee mit.', correctKey: 'richtig', explanationDe: 'Frau Schneider brachte Brötchen und Filterkaffee mit.' },
          { number: 24, statement: 'Während des Frühstücks sprachen alle in ihrer Muttersprache.', correctKey: 'falsch', explanationDe: 'Alle sprachen nur auf Deutsch.' },
          { number: 25, statement: 'Die Teilnehmer möchten auch nach dem Kurs Kontakt halten.', correctKey: 'richtig', explanationDe: 'Sie tauschten ihre Telefonnummern aus.' },
        ],
      },
      teil3: {
        instructionDe: 'Ordnen Sie die Situationen (26–30) den Anzeigen (a–h) zu.',
        ads: [
          { key: 'a', title: 'Hausaufgabenhilfe für Grundschüler', body: 'Mo–Do 14–16 Uhr im Jugendzentrum. Kostenlos für Kinder von 6 bis 10 Jahren.' },
          { key: 'b', title: 'Wörterbuch Deutsch-Arabisch zu verkaufen', body: 'Wie neu, kaum benutzt, mit Beispielsätzen. Nur 9 €.' },
          { key: 'c', title: 'Sprachtreff im Café Nachbar', body: 'Jeden Mittwoch 17–19 Uhr. Locker Deutsch sprechen bei einer Tasse Tee, kostenlos.' },
          { key: 'd', title: 'Klavierunterricht für Kinder', body: 'Freundliche Musiklehrerin unterrichtet ab 6 Jahren, erste Stunde gratis.' },
          { key: 'e', title: 'Nachbarschaftshilfe „Hand in Hand“', body: 'Wir helfen beim Ausfüllen von Formularen und Behördenbriefen. Dienstags 10–13 Uhr, gratis.' },
          { key: 'f', title: 'Schreibwaren Papiertraum', body: 'Hefte, Stifte, Ordner und Schulranzen. 15 % Rabatt für Schüler und Kursteilnehmer.' },
          { key: 'g', title: 'Kinderbetreuung während des Sprachkurses', body: 'Liebevolle Spielgruppe vormittags 9–12:30 Uhr direkt neben der Sprachschule.' },
          { key: 'h', title: 'Vorlesestunde in der Bücherei', body: 'Jeden Freitag um 16 Uhr spannende Geschichten für Kinder ab 4 Jahren.' },
        ],
        situations: [
          { number: 26, text: 'Sie haben einen schwierigen Brief vom Amt bekommen und brauchen kostenlose Hilfe beim Verstehen.', correctKey: 'e', explanationDe: '„Hand in Hand“ hilft dienstags kostenlos bei Formularen und Behördenbriefen.' },
          { number: 27, text: 'Sie besuchen vormittags einen Deutschkurs und suchen einen Platz für Ihr dreijähriges Kind.', correctKey: 'g', explanationDe: 'Die Spielgruppe bietet Betreuung vormittags direkt neben der Sprachschule.' },
          { number: 28, text: 'Ihr achtjähriger Sohn braucht nachmittags Hilfe bei den Schulaufgaben.', correctKey: 'a', explanationDe: 'Das Jugendzentrum bietet kostenlose Hausaufgabenhilfe Mo–Do 14–16 Uhr.' },
          { number: 29, text: 'Sie suchen günstig ein gebrauchtes Wörterbuch.', correctKey: 'b', explanationDe: 'Anzeige b verkauft ein neuwertiges Wörterbuch für 9 €.' },
          { number: 30, text: 'Sie möchten nachmittags ohne Kursgebühr frei Deutsch sprechen üben.', correctKey: 'c', explanationDe: 'Der Sprachtreff im Café Nachbar ist mittwochs kostenlos.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Ergänzen Sie die 5 Angaben auf der Kursanmeldung.',
        formTitle: 'Anmeldung Deutschkurs B1 – Sprachschule Dialog',
        contextText:
          'Herr Omar El-Khatib (E-Mail: omar.khatib@mail.de) hat das Niveau A2 abgeschlossen. Er möchte ab dem 04.10.2026 den Abendkurs B1 besuchen. Er benötigt auch das Kursbuch für 22 Euro.',
        gaps: [
          { number: 1, label: 'Vor- und Nachname', acceptedAnswers: ['Omar El-Khatib', 'El-Khatib, Omar'], displayAnswer: 'Omar El-Khatib', explanationDe: 'Name: Omar El-Khatib.' },
          { number: 2, label: 'E-Mail-Adresse', acceptedAnswers: ['omar.khatib@mail.de'], displayAnswer: 'omar.khatib@mail.de', explanationDe: 'E-Mail laut Text.' },
          { number: 3, label: 'Gewünschter Kurs', acceptedAnswers: ['Abendkurs B1', 'B1', 'Deutschkurs B1'], displayAnswer: 'Abendkurs B1', explanationDe: 'Abendkurs B1.' },
          { number: 4, label: 'Kursbeginn', acceptedAnswers: ['04.10.2026', '4.10.2026'], displayAnswer: '04.10.2026', explanationDe: 'Ab dem 04.10.2026.' },
          { number: 5, label: 'Kursbuch mitbestellen? (Ja/Nein)', acceptedAnswers: ['Ja'], displayAnswer: 'Ja', explanationDe: 'Er benötigt das Kursbuch.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze E-Mail (ca. 45–60 Wörter) an Ihre Deutschlehrerin Frau Klein.',
        situation: 'Sie können morgen nicht zum Deutschkurs kommen.',
        leitpunkte: [
          'Entschuldigen Sie sich und schreiben Sie, warum Sie fehlen (z. B. Termin beim Amt / Kind krank).',
          'Fragen Sie nach den Hausaufgaben für übermorgen.',
          'Schreiben Sie, dass Sie am nächsten Kurstag wieder da sind.',
        ],
        minWords: 45,
        redemittel: [
          'Liebe Frau Klein, ich kann morgen leider nicht zum Kurs kommen, weil ...',
          'Könnten Sie mir bitte die Hausaufgaben schreiben?',
          'Am ... bin ich auf jeden Fall wieder im Unterricht.',
        ],
        modelSolution:
          'Liebe Frau Klein,\n\nes tut mir sehr leid, aber ich kann morgen leider nicht zum Deutschkurs kommen. Ich habe um 10 Uhr einen wichtigen Termin beim Bürgeramt, den ich nicht verschieben kann. Könnten Sie mir bitte kurz schreiben, welche Seiten wir als Hausaufgabe machen sollen? Am Donnerstag bin ich wieder pünktlich im Unterricht!\n\nViele Grüße\n[Name]',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Fragen zur Person (~3 Min.)',
        instructionDe: 'Stellen Sie Fragen zu den Stichwortkarten.',
        keywordCards: [
          { keyword: 'Sprachen', sampleQuestion: 'Welche Sprachen sprichst du?', sampleAnswer: 'Ich spreche Arabisch, ein bisschen Französisch und lerne jetzt Deutsch.' },
          { keyword: 'Deutschkurs', sampleQuestion: 'Was gefällt dir im Deutschkurs am besten?', sampleAnswer: 'Mir gefällt das gemeinsame Sprechen mit den anderen Teilnehmern sehr gut.' },
          { keyword: 'Lernen', sampleQuestion: 'Wann lernst du am liebsten?', sampleAnswer: 'Ich lerne am liebsten morgens nach dem Frühstück, wenn es ruhig ist.' },
          { keyword: 'Pläne', sampleQuestion: 'Was möchtest du nach der A2-Prüfung machen?', sampleAnswer: 'Ich möchte sofort den B1-Kurs besuchen und danach eine Ausbildung beginnen.' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über sich selbst erzählen (~6 Min.)',
        instructionDe: 'Erzählen Sie über Ihr Deutschlernen.',
        topicCardTitle: 'Deutsch lernen',
        guidingPoints: ['Seit wann lernen Sie Deutsch?', 'Wie oft haben Sie Unterricht?', 'Was ist einfach und was ist schwer?', 'Wie üben Sie zu Hause?'],
        redemittel: ['Ich lerne seit ... Monaten Deutsch.', 'Am einfachsten finde ich ..., aber ... ist manchmal schwer.', 'Zu Hause übe ich jeden Tag ...'],
        sampleMonologue:
          'Ich lerne seit sieben Monaten Deutsch an einer Sprachschule in meiner Stadt. Ich habe von Montag bis Freitag jeden Vormittag vier Stunden Unterricht. Lesen und Hören fallen mir schon ziemlich leicht, aber die Artikel der, die und das sind manchmal noch schwierig. Zu Hause höre ich deutsche Podcasts und spreche oft mit meinen Nachbarn.',
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: 'Ihr Deutschkurs endet nächste Woche. Planen Sie gemeinsam ein kleines Abschlussfest.',
        scenario: 'Wann feiern wir? Was bringen wir zum Essen mit? Kaufen wir ein Geschenk für die Lehrerin?',
        scheduleHint: 'A schlägt Freitag nach dem Kurs vor; B möchte Kuchen backen.',
        redemittel: ['Sollen wir am Freitag um 12:30 Uhr feiern?', 'Ich backe einen Kuchen und du bringst Getränke mit?', 'Für unsere Lehrerin kaufen wir eine schöne Blume!'],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Nächsten Freitag ist unser letzter Kurstag! Wollen wir direkt nach dem Unterricht um 12:30 Uhr im Klassenzimmer feiern?' },
          { speaker: 'Partner B', text: 'Ja, das ist super! Ich backe einen Schokoladenkuchen. Was bringst du mit?' },
          { speaker: 'Partner A', text: 'Ich besorge Tee, Saft und Becher. Und sollen wir Frau Klein einen schönen Blumenstrauß schenken?' },
          { speaker: 'Partner B', text: 'Wunderbare Idee! Alle Teilnehmer zahlen zwei Euro dazu.' },
        ],
      },
    },
  },
];
