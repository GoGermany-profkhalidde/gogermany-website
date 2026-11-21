import type { ExamLevel, GrammatikExercise } from '../types/exam';

interface RawGrammatikItem {
  id: string;
  level: ExamLevel;
  title: string;
  topic: string;
  isExtra?: boolean;
  ruleSummary: string;
  rulePoints: string[];
  questions: {
    prompt: string;
    options: [string, string, string, string];
    correctIndex: 0 | 1 | 2 | 3;
    explanation: string;
  }[];
}

function buildGrammatik(items: RawGrammatikItem[]): GrammatikExercise[] {
  const keys: ('a' | 'b' | 'c' | 'd')[] = ['a', 'b', 'c', 'd'];
  return items.map((item) => ({
    id: item.id,
    level: item.level,
    category: 'grammatik',
    title: item.title,
    topic: item.topic,
    isExtra: item.isExtra,
    ruleSummary: item.ruleSummary,
    rulePoints: item.rulePoints,
    questions: item.questions.map((q, idx) => ({
      number: idx + 1,
      prompt: q.prompt,
      options: q.options.map((text, oIdx) => ({ key: keys[oIdx], text })),
      correct: keys[q.correctIndex],
      explanation: q.explanation,
    })),
  }));
}

export const GRAMMATIK_EXERCISES: GrammatikExercise[] = buildGrammatik([
  // ==========================================
  // NIVEAU A1 (6 Tests × 10 Fragen = 60 Fragen)
  // ==========================================
  {
    id: 'a1-gram-artikel',
    level: 'A1',
    title: 'Artikel, Plural & Verneinung (der / die / das / kein)',
    topic: 'Nomen & Artikel',
    ruleSummary:
      'Im Deutschen hat jedes Nomen ein Geschlecht (der, die, das). Für unbestimmte Nomen nutzt man „ein/eine“, zur Verneinung von Nomen „kein/keine“.',
    rulePoints: [
      'Maskulin: der Tisch → ein Tisch → kein Tisch (Akkusativ: den / einen / keinen)',
      'Feminin: die Lampe → eine Lampe → keine Lampe',
      'Neutral: das Buch → ein Buch → kein Buch',
      'Verben und Adjektive verneint man mit „nicht“ (z. B. Ich arbeite heute nicht).',
    ],
    questions: [
      {
        prompt: 'Auf dem Schreibtisch liegt ___ Wörterbuch für Deutsch.',
        options: ['ein', 'eine', 'einen', 'keinen'],
        correctIndex: 0,
        explanation: '„das Wörterbuch“ ist neutral → Nominativ „ein Wörterbuch“.',
      },
      {
        prompt: 'Tut mir leid, ich habe heute ___ Zeit für einen Kaffee.',
        options: ['nicht', 'keine', 'kein', 'keinen'],
        correctIndex: 1,
        explanation: '„die Zeit“ ist feminin → Verneinung im Akkusativ: „keine Zeit“.',
      },
      {
        prompt: 'Wohnt ihr hier? Nein, wir wohnen ___ in Berlin, sondern in Bonn.',
        options: ['kein', 'keine', 'nicht', 'keinen'],
        correctIndex: 2,
        explanation: 'Vor einer Ortsangabe mit Präposition steht „nicht“.',
      },
      {
        prompt: 'Im Wohnzimmer stehen zwei große ___.',
        options: ['Tisch', 'Tische', 'Tischen', 'Tischs'],
        correctIndex: 1,
        explanation: 'Der Plural von „der Tisch“ lautet „die Tische“.',
      },
      {
        prompt: '___ Bus fährt direkt zum Hauptbahnhof?',
        options: ['Welcher', 'Welche', 'Welches', 'Welchen'],
        correctIndex: 0,
        explanation: '„der Bus“ steht im Nominativ maskulin → „Welcher Bus“.',
      },
      {
        prompt: 'Hast du ___ Bruder oder eine Schwester?',
        options: ['ein', 'eine', 'einen', 'einer'],
        correctIndex: 2,
        explanation: '„haben“ verlangt den Akkusativ; „der Bruder“ wird zu „einen Bruder“.',
      },
      {
        prompt: 'Das ist ___ Problem, ich helfe Ihnen gern!',
        options: ['nicht', 'keinen', 'keine', 'kein'],
        correctIndex: 3,
        explanation: '„das Problem“ ist neutral → Nominativ Verneinung „kein Problem“.',
      },
      {
        prompt: 'Wie heißen die ___ dort an der Tafel?',
        options: ['Wort', 'Wörter', 'Worte', 'Wörtern'],
        correctIndex: 1,
        explanation: 'Einzelne Vokabeln im Deutschkurs heißen im Plural „die Wörter“.',
      },
      {
        prompt: 'Magst du Tee? Nein, ich trinke ___ Tee, ich trinke lieber Wasser.',
        options: ['nicht', 'kein', 'keinen', 'keine'],
        correctIndex: 2,
        explanation: '„der Tee“ steht nach „trinken“ im Akkusativ → „keinen Tee“.',
      },
      {
        prompt: 'Die Wohnung ist sehr schön, aber der Balkon ist ___ groß.',
        options: ['nicht', 'kein', 'keine', 'keinen'],
        correctIndex: 0,
        explanation: 'Adjektive („groß“) werden mit „nicht“ verneint.',
      },
    ],
  },
  {
    id: 'a1-gram-verben',
    level: 'A1',
    title: 'Präsens, trennbare Verben & Wortstellung',
    topic: 'Verbkonjugation & Satzbau',
    ruleSummary:
      'Im Aussagesatz steht das konjugierte Verb immer an Position 2. Bei trennbaren Verben (z. B. aufstehen, einkaufen) wandert die Vorsilbe ans Satzende.',
    rulePoints: [
      'Präsens-Endungen: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en.',
      'Vokalwechsel bei du & er/sie/es: sprechen → du sprichst, fahren → er fährt, lesen → sie liest.',
      'Trennbare Verben: Ich kaufe am Samstag im Supermarkt ein.',
    ],
    questions: [
      {
        prompt: 'Am Sonntag ___ Familie Weber schon um sieben Uhr auf.',
        options: ['steht', 'stehen', 'stehst', 'stehe'],
        correctIndex: 0,
        explanation: '„Familie Weber“ ist 3. Person Singular → „steht ... auf“.',
      },
      {
        prompt: 'Wie oft ___ du mit dem Fahrrad zur Arbeit?',
        options: ['fahrt', 'fährst', 'fahre', 'fährt'],
        correctIndex: 1,
        explanation: 'Bei „fahren“ wechselt der Stammvokal bei „du“ zu ä: „du fährst“.',
      },
      {
        prompt: 'Der Zug nach Hamburg ___ pünktlich um 14:20 Uhr ab.',
        options: ['abfahrt', 'fährt ... ab', 'fährt', 'abfahren'],
        correctIndex: 2,
        explanation: 'Die Verbklammer lautet „fährt ... ab“ — Position 2 braucht „fährt“.',
      },
      {
        prompt: '___ Sie schon lange in Deutschland?',
        options: ['Wohnst', 'Wohnt', 'Wohnen', 'Wohne'],
        correctIndex: 2,
        explanation: 'Die Höflichkeitsform „Sie“ nutzt immer die Endung -en: „Wohnen Sie“.',
      },
      {
        prompt: 'Am Abend ___ wir zusammen einen Film im Kino ___.',
        options: ['schauen / an', 'anschauen / an', 'schaut / an', 'schaust / auf'],
        correctIndex: 0,
        explanation: 'Das Verb „anschauen“ trennt sich bei „wir“ zu „schauen ... an“.',
      },
      {
        prompt: 'Meine Kollegin ___ sehr gut Englisch und Spanisch.',
        options: ['sprecht', 'sprechen', 'spricht', 'sprichst'],
        correctIndex: 2,
        explanation: '„sprechen“ hat Vokalwechsel e → i: „sie spricht“.',
      },
      {
        prompt: 'Wann ___ ihr morgen früh den Kursraum auf?',
        options: ['räumst', 'räumen', 'räumt', 'räume'],
        correctIndex: 2,
        explanation: 'Für „ihr“ endet das Verb im Präsens auf -t: „räumt ... auf“.',
      },
      {
        prompt: 'Morgen ___ ich meine Großeltern in Köln.',
        options: ['besuche', 'besucht', 'besuchen', 'besuchst'],
        correctIndex: 0,
        explanation: '„besuchen“ ist nicht trennbar und heißt in der 1. Person „ich besuche“.',
      },
      {
        prompt: 'Lukas ___ jeden Morgen zuerst die Zeitung.',
        options: ['lest', 'lesen', 'liest', 'lese'],
        correctIndex: 2,
        explanation: '„lesen“ wechselt bei „er/sie/es“ zu ie: „er liest“.',
      },
      {
        prompt: 'In welchem Satz stimmt die Wortstellung?',
        options: [
          'Heute ich gehe in die Stadt.',
          'Heute gehe ich in die Stadt.',
          'Ich heute gehe in die Stadt.',
          'In die Stadt heute gehe ich.',
        ],
        correctIndex: 1,
        explanation: 'Steht „Heute“ auf Position 1, folgt das Verb auf Position 2: „Heute gehe ich...“.',
      },
    ],
  },
  {
    id: 'a1-gram-kasus',
    level: 'A1',
    title: 'Nominativ, Akkusativ & Dativ im Alltag',
    topic: 'Kasus & Personalpronomen',
    ruleSummary:
      'Nach „sein/werden“ steht der Nominativ. Direktes Objekt nach „haben/kaufen/suchen“ ist Akkusativ; Verben wie „helfen, danken, gefallen, gehören“ fordern den Dativ.',
    rulePoints: [
      'Akkusativ maskulin ändert sich: der → den, ein → einen, mein → meinen, er → ihn.',
      'Dativ-Artikel: dem (m/n), der (f), den + -n am Nomen (Plural).',
      'Dativ-Pronomen: mir, dir, ihm, ihr, uns, euch, ihnen / Ihnen.',
    ],
    questions: [
      {
        prompt: 'Ich brauche dringend ___ neuen Kugelschreiber.',
        options: ['ein', 'einer', 'einen', 'einem'],
        correctIndex: 2,
        explanation: '„brauchen“ + Akkusativ maskulin („der Kugelschreiber“) → „einen neuen Kugelschreiber“.',
      },
      {
        prompt: 'Können Sie ___ bitte das Salz reichen?',
        options: ['mich', 'mir', 'ich', 'mein'],
        correctIndex: 1,
        explanation: 'Das indirekte Objekt (Person als Empfänger) steht im Dativ: „mir“.',
      },
      {
        prompt: 'Wie gefällt ___ die neue Wohnung in München?',
        options: ['dich', 'du', 'dir', 'dein'],
        correctIndex: 2,
        explanation: '„gefallen“ verlangt immer den Dativ → „Wie gefällt dir ...?“.',
      },
      {
        prompt: 'Wo ist Herr Klein? Hast du ___ heute schon gesehen?',
        options: ['er', 'ihm', 'ihn', 'ihr'],
        correctIndex: 2,
        explanation: '„sehen“ steht mit Akkusativ; das Pronomen für „er“ ist „ihn“.',
      },
      {
        prompt: 'Wir fahren heute Nachmittag mit ___ U-Bahn ins Zentrum.',
        options: ['die', 'der', 'dem', 'den'],
        correctIndex: 1,
        explanation: 'Die Präposition „mit“ verlangt den Dativ; „die U-Bahn“ wird zu „mit der U-Bahn“.',
      },
      {
        prompt: 'Ich danke ___ herzlich für die Einladung zum Fest!',
        options: ['Sie', 'Ihnen', 'dir', 'euch'],
        correctIndex: 1,
        explanation: 'Großgeschriebenes formelles „Ihnen“ steht nach „danken“ im Dativ (hier „Sie“ vs. „Ihnen“; bei Singular/Formell ist „Ihnen“ die Dativform zu „Sie“).',
      },
      {
        prompt: 'Dieser Koffer gehört ___ Touristin dort drüben.',
        options: ['die', 'den', 'der', 'das'],
        correctIndex: 2,
        explanation: '„gehören“ verlangt den Dativ → feminin „der Touristin“.',
      },
      {
        prompt: 'Am Wochenende besuchen wir ___ Freunde in Frankfurt.',
        options: ['unsere', 'unseren', 'unserem', 'unserer'],
        correctIndex: 0,
        explanation: 'Plural im Akkusativ bleibt „unsere Freunde“.',
      },
      {
        prompt: 'Mein Vater hilft ___ Kindern bei den Hausaufgaben.',
        options: ['die', 'der', 'dem', 'den'],
        correctIndex: 3,
        explanation: '„helfen“ + Dativ Plural → „den Kindern“.',
      },
      {
        prompt: 'Der Arzt gibt ___ Patienten ein Rezept.',
        options: ['der', 'den', 'dem', 'des'],
        correctIndex: 2,
        explanation: 'Der Empfänger steht im Dativ: „dem Patienten“.',
      },
    ],
  },
  {
    id: 'a1-gram-modal',
    level: 'A1',
    title: 'Modalverben (können, müssen, wollen, dürfen)',
    topic: 'Modalverben & Imperativ',
    ruleSummary:
      'Modalverben stehen an Position 2, das zweite Verb im Infinitiv ganz am Satzende. Im Singular haben Modalverben keinen Endungs-t bei er/sie/es.',
    rulePoints: [
      'ich/er/sie/es: kann, muss, will, darf, soll, möchte.',
      'Beispiele: Ich muss heute lernen. Darf man hier parken?',
      'Höfliche Aufforderung (Sie-Imperativ): Bitte sprechen Sie langsam!',
    ],
    questions: [
      {
        prompt: 'Hier ist Rauchverbot. Sie ___ hier leider nicht rauchen.',
        options: ['müssen', 'dürfen', 'wollen', 'können'],
        correctIndex: 1,
        explanation: 'Ein Verbot drückt man mit „nicht dürfen“ aus: „Sie dürfen hier nicht rauchen.“',
      },
      {
        prompt: 'Meine Schwester ___ sehr gut Klavier spielen.',
        options: ['kann', 'kannst', 'könnt', 'können'],
        correctIndex: 0,
        explanation: '3. Person Singular von „können“ lautet ohne Endung „kann“.',
      },
      {
        prompt: 'Wir haben keine Milch mehr. Ich ___ noch schnell einkaufen gehen.',
        options: ['darf', 'muss', 'möchtest', 'sollt'],
        correctIndex: 1,
        explanation: 'Notwendigkeit drückt man mit „müssen“ aus: „Ich muss einkaufen gehen.“',
      },
      {
        prompt: '___ Sie eine Tasse Kaffee oder lieber einen Tee trinken?',
        options: ['Möchtest', 'Möchte', 'Möchten', 'Möchtet'],
        correctIndex: 2,
        explanation: 'Die Höflichkeitsform „Sie“ verlangt „Möchten Sie ...?“.',
      },
      {
        prompt: 'Am Samstag ___ Jonas seine Großeltern im Krankenhaus ___.',
        options: ['will / besuchen', 'will / besucht', 'wollen / besuchen', 'willst / besuchen'],
        correctIndex: 0,
        explanation: 'Modalverb „will“ auf Position 2 + Infinitiv „besuchen“ am Satzende.',
      },
      {
        prompt: 'Die Ärztin sagt, ich ___ viel Wasser trinken und drei Tage im Bett bleiben.',
        options: ['soll', 'sollt', 'sollen', 'sollst'],
        correctIndex: 0,
        explanation: 'Bei Empfehlungen Dritter passt „sollen“: „ich soll“.',
      },
      {
        prompt: 'Bitte ___ Sie das Formular hier unten unterschreiben!',
        options: ['— (kein Modalverb, Imperativ: Unterschreiben Sie!)', 'könnt', 'müsst', 'wollt'],
        correctIndex: 0,
        explanation: 'Für eine direkte Sie-Bitte nutzt man den Imperativ oder „Unterschreiben Sie bitte...“ (hier ohne Modalverb-Fehler).',
      },
      {
        prompt: 'Kinder unter 12 Jahren ___ nicht allein in diesen Film gehen.',
        options: ['darf', 'dürfen', 'dürft', 'darfst'],
        correctIndex: 1,
        explanation: '„Kinder“ ist Plural → „dürfen“.',
      },
      {
        prompt: 'Wohin ___ ihr am Wochenende fahren?',
        options: ['wollen', 'willst', 'wollt', 'will'],
        correctIndex: 2,
        explanation: 'Bei „ihr“ endet „wollen“ auf -t: „wollt“.',
      },
      {
        prompt: 'Entschuldigung, ___ du mir kurz mit dem schweren Koffer helfen?',
        options: ['kann', 'könnt', 'kannst', 'können'],
        correctIndex: 2,
        explanation: 'Bei „du“ heißt es „kannst du ... helfen?“.',
      },
    ],
  },
  {
    id: 'a1-gram-perfekt',
    level: 'A1',
    title: 'Perfekt mit „haben“ und „sein“',
    topic: 'Vergangenheit (Perfekt)',
    ruleSummary:
      'Für Erlebnisse in der Vergangenheit verwendet man im Alltag meistens das Perfekt: Hilfsverb (haben/sein) an Position 2 + Partizip II am Satzende.',
    rulePoints: [
      '„sein“ bei Ortswechsel / Bewegung (fahren, gehen, fliegen, kommen) und Zustandswechsel (aufstehen, einschlafen) + sein/bleiben.',
      '„haben“ bei fast allen anderen Verben (arbeiten, kochen, kaufen, lesen, essen).',
      'Verben auf „-ieren“ (telefonieren, studieren) und untrennbare Verben (besuchen, bezahlen) bilden KEIN „ge-“!',
    ],
    questions: [
      {
        prompt: 'Letztes Jahr ___ wir im Sommer nach Italien geflogen.',
        options: ['haben', 'sind', 'seid', 'habt'],
        correctIndex: 1,
        explanation: '„fliegen“ bezeichnet einen Ortswechsel → Hilfsverb „sein“: „sind ... geflogen“.',
      },
      {
        prompt: 'Gestern Abend habe ich lange mit meiner Mutter ___.',
        options: ['getelefoniert', 'telefoniert', 'telefonieren', 'telefonierte'],
        correctIndex: 1,
        explanation: 'Verben auf „-ieren“ haben im Partizip II kein „ge-“: „telefoniert“.',
      },
      {
        prompt: 'Was ___ du am Wochenende im Restaurant gegessen?',
        options: ['bist', 'hast', 'habt', 'hat'],
        correctIndex: 1,
        explanation: '„essen“ bildet das Perfekt mit „haben“ → „hast ... gegessen“.',
      },
      {
        prompt: 'Mein Bruder hat die Rechnung im Café sofort ___.',
        options: ['gebezahlt', 'bezahlen', 'bezahlt', 'gebezahlen'],
        correctIndex: 2,
        explanation: 'Untrennbare Verben mit „be-“ haben kein „ge-“: „bezahlt“.',
      },
      {
        prompt: 'Am Sonntag ___ Sandra bis zehn Uhr im Bett geblieben.',
        options: ['hat', 'ist', 'war', 'wird'],
        correctIndex: 1,
        explanation: '„bleiben“ bildet das Perfekt immer mit „sein“: „ist ... geblieben“.',
      },
      {
        prompt: 'Hast du am Montag deine Einkäufe schon ___?',
        options: ['eingekauft', 'einkauft', 'geinkauft', 'eingekaufen'],
        correctIndex: 0,
        explanation: 'Bei trennbaren Verben steht „ge-“ zwischen Vorsilbe und Stamm: „ein-ge-kauft“.',
      },
      {
        prompt: 'Wie lange ___ ihr gestern im Büro gearbeitet?',
        options: ['seid', 'habt', 'haben', 'sind'],
        correctIndex: 1,
        explanation: '„arbeiten“ steht mit „haben“ → 2. Person Plural „habt ... gearbeitet“.',
      },
      {
        prompt: 'Am Morgen bin ich um 6:30 Uhr schnell ___.',
        options: ['aufgestanden', 'aufsteht', 'geaufstehen', 'aufgestehen'],
        correctIndex: 0,
        explanation: '„aufstehen“ ist trennbar und nutzt „sein“ → „bin ... aufgestanden“.',
      },
      {
        prompt: 'Wir haben gestern einen sehr spannenden Brief ___.',
        options: ['geschreibt', 'geschrieben', 'schreibt', 'schreiben'],
        correctIndex: 1,
        explanation: 'Unregelmäßiges Partizip II von „schreiben“: „geschrieben“.',
      },
      {
        prompt: 'Um wie viel Uhr ___ der Zug aus München angekommen?',
        options: ['hat', 'ist', 'haben', 'sind'],
        correctIndex: 1,
        explanation: '„ankommen“ ist ein Bewegungsverb → „ist ... angekommen“.',
      },
    ],
  },
  {
    id: 'a1-gram-extra-praep',
    level: 'A1',
    title: 'Extraübung: Präpositionen für Ort & Zeit',
    topic: 'Präpositionen am, im, um, nach, zu, bei',
    isExtra: true,
    ruleSummary:
      'Für Uhrzeiten nutzt man „um“, für Wochentage/Tageszeiten „am“, für Monate/Jahreszeiten „im“. Für Orte gelten feste Verbindungen wie „nach Berlin“, „zu Arzt/Freunden“, „bei Siemens“.',
    rulePoints: [
      'Zeit: um 8 Uhr | am Montag / am Morgen | im Juli / im Sommer | von 9 bis 17 Uhr.',
      'Länder/Städte ohne Artikel: nach Deutschland, nach Hamburg (Richtung), in Berlin (Ort).',
      'Länder mit Artikel: in die Schweiz, in die Türkei (Wohin) / in der Schweiz (Wo).',
    ],
    questions: [
      {
        prompt: 'Unser Deutschkurs beginnt pünktlich ___ 9:00 Uhr.',
        options: ['am', 'im', 'um', 'an'],
        correctIndex: 2,
        explanation: 'Vor genauen Uhrzeiten steht immer „um“.',
      },
      {
        prompt: '___ August machen wir zwei Wochen Urlaub am Meer.',
        options: ['Am', 'Im', 'Um', 'Zu'],
        correctIndex: 1,
        explanation: 'Bei Monaten und Jahreszeiten verwendet man „im“.',
      },
      {
        prompt: 'Ich gehe heute Nachmittag ___ Arzt, weil ich Halsschmerzen habe.',
        options: ['nach', 'in', 'zum', 'bei'],
        correctIndex: 2,
        explanation: 'Zu Personen/Institutionen („der Arzt“) geht man „zu + dem = zum Arzt“.',
      },
      {
        prompt: '___ Freitagabend treffen wir uns im Restaurant am Markt.',
        options: ['Um', 'Im', 'Am', 'Nach'],
        correctIndex: 2,
        explanation: 'Bei Wochentagen und Tageszeiten (außer „in der Nacht“) steht „am“.',
      },
      {
        prompt: 'Nächste Woche fährt mein Kollege ___ Österreich.',
        options: ['zu', 'nach', 'auf', 'beim'],
        correctIndex: 1,
        explanation: 'Zu Ländern und Städten ohne Artikel fährt man mit „nach“.',
      },
      {
        prompt: 'Frau Becker arbeitet schon seit fünf Jahren ___ einer Bank.',
        options: ['nach', 'zu', 'bei', 'um'],
        correctIndex: 2,
        explanation: 'Den Arbeitgeber nennt man mit „bei“: „bei einer Bank / bei BMW“.',
      },
      {
        prompt: 'Das Museum ist täglich ___ 10:00 ___ 18:00 Uhr geöffnet.',
        options: ['am / um', 'von / bis', 'seit / nach', 'ab / vor'],
        correctIndex: 1,
        explanation: 'Zeitspannen drückt man mit „von ... bis“ aus.',
      },
      {
        prompt: 'In den Winterferien fliegen wir ___ die Türkei.',
        options: ['nach', 'zu', 'in', 'auf'],
        correctIndex: 2,
        explanation: 'Länder mit femininem Artikel („die Türkei“) nutzen „in die Türkei“.',
      },
      {
        prompt: 'Wo warst du gestern? Ich war ___ meinen Eltern zum Abendessen.',
        options: ['nach', 'zu', 'bei', 'an'],
        correctIndex: 2,
        explanation: 'Aufenthalt bei Personen (Wo?) wird mit „bei“ gebildet.',
      },
      {
        prompt: 'Die Post liegt gleich rechts, ___ dem Bahnhof gegenüber.',
        options: ['vor', 'gegenüber', 'mit', 'aus'],
        correctIndex: 1,
        explanation: '„gegenüber“ steht mit Dativ und kann hinter dem Nomen stehen: „dem Bahnhof gegenüber“.',
      },
    ],
  },

  // ==========================================
  // NIVEAU A2 (6 Tests × 10 Fragen = 60 Fragen)
  // ==========================================
  {
    id: 'a2-gram-nebensaetze',
    level: 'A2',
    title: 'Nebensätze mit weil, dass, wenn & obwohl',
    topic: 'Satzverbindung & Verbendstellung',
    ruleSummary:
      'Subjunktionen wie weil, dass, wenn und obwohl leiten einen Nebensatz ein: das konjugierte Verb wandert ans Ende des Nebensatzes.',
    rulePoints: [
      'Grund: weil (Ich bleibe zu Hause, weil ich krank bin.)',
      'Fakt/Meinung: dass (Ich hoffe, dass das Wetter morgen schön wird.)',
      'Bedingung/Zeit: wenn (Wenn ich Zeit habe, besuche ich dich.)',
      'Gegensatz: obwohl (Obwohl es regnet, gehen wir spazieren.)',
    ],
    questions: [
      {
        prompt: 'Ich nehme heute die Straßenbahn, weil mein Fahrrad kaputt ___.',
        options: ['ist', 'warst', 'bin', 'seid'],
        correctIndex: 0,
        explanation: 'Im „weil“-Nebensatz steht das konjugierte Verb („ist“) am Satzende.',
      },
      {
        prompt: 'Es ist wichtig, ___ man vor der Prüfung genug schläft.',
        options: ['weil', 'dass', 'obwohl', 'denn'],
        correctIndex: 1,
        explanation: 'Nach Ausdrücken wie „Es ist wichtig / Ich glaube“ folgt ein Inhaltssatz mit „dass“.',
      },
      {
        prompt: '___ es heute sehr kalt ist, essen die Gäste draußen auf der Terrasse.',
        options: ['Weil', 'Dass', 'Obwohl', 'Denn'],
        correctIndex: 2,
        explanation: 'Ein überraschender Gegensatz wird mit „Obwohl“ eingeleitet.',
      },
      {
        prompt: '___ ich den Test bestehe, mache ich im Herbst ein Praktikum.',
        options: ['Dass', 'Wenn', 'Obwohl', 'Aber'],
        correctIndex: 1,
        explanation: 'Eine Bedingung für die Zukunft drückt „Wenn“ aus.',
      },
      {
        prompt: 'Sabine kauft viel Gemüse ein, ___ sie am Abend gesund kochen möchte.',
        options: ['obwohl', 'weil', 'dass', 'trotzdem'],
        correctIndex: 1,
        explanation: 'Hier wird der Grund genannt → „weil“ mit Verb am Ende.',
      },
      {
        prompt: 'Wenn das Telefon ___, gehe ich sofort dran.',
        options: ['klingelt', 'klingeln', 'klingelst', 'geklingelt'],
        correctIndex: 0,
        explanation: '„das Telefon“ = 3. Person Singular, Verb am Satzende: „klingelt“.',
      },
      {
        prompt: 'Ich weiß nicht genau, ___ der Zug auf Gleis 4 abfährt.',
        options: ['dass', 'ob', 'weil', 'wenn'],
        correctIndex: 1,
        explanation: 'Bei indirekten Ja/Nein-Fragen nach „nicht wissen“ steht „ob“.',
      },
      {
        prompt: 'Der Kurs beginnt schon um 8 Uhr, ___ ich normalerweise gern länger schlafe.',
        options: ['obwohl', 'dass', 'denn', 'weil'],
        correctIndex: 0,
        explanation: 'Kontrast/Einräumung: „obwohl“ (trotz meines Wunsches auszuschlafen).',
      },
      {
        prompt: 'Kannst du mir sagen, ___ du nächste Woche Zeit hast?',
        options: ['wann', 'dass', 'weil', 'obwohl'],
        correctIndex: 0,
        explanation: 'Nach dem Zeitpunkt fragt die indirekte W-Frage mit „wann“.',
      },
      {
        prompt: 'Welche Wortstellung ist im Nebensatz korrekt?',
        options: [
          'Er kommt nicht, weil er muss noch arbeiten.',
          'Er kommt nicht, weil er noch arbeiten muss.',
          'Er kommt nicht, weil muss er noch arbeiten.',
          'Er kommt nicht, dass er noch arbeiten muss.',
        ],
        correctIndex: 1,
        explanation: 'Nach „weil“ rückt das konjugierte Modalverb „muss“ ganz ans Ende.',
      },
    ],
  },
  {
    id: 'a2-gram-wechselpraep',
    level: 'A2',
    title: 'Wechselpräpositionen (Wo? Dativ vs. Wohin? Akkusativ)',
    topic: 'Lokale Präpositionen',
    ruleSummary:
      'Die neun Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen) stehen auf die Frage „Wo?“ im Dativ und auf die Frage „Wohin?“ im Akkusativ.',
    rulePoints: [
      'Position (Wo? + Dativ): stehen, liegen, sitzen, hängen (Das Bild hängt an der Wand).',
      'Richtung (Wohin? + Akkusativ): stellen, legen, setzen, hängen (Ich hänge das Bild an die Wand).',
      'Kurzformen: in dem = im, an dem = am, in das = ins, an das = ans.',
    ],
    questions: [
      {
        prompt: 'Ich stelle die frischen Blumen in ___ große Glasvase.',
        options: ['der', 'die', 'dem', 'den'],
        correctIndex: 1,
        explanation: '„stellen“ beantwortet die Frage „Wohin?“ → Akkusativ feminin: „in die Vase“.',
      },
      {
        prompt: 'Die Blumen stehen jetzt schon auf ___ Esstisch.',
        options: ['den', 'der', 'dem', 'das'],
        correctIndex: 2,
        explanation: '„stehen“ beantwortet die Frage „Wo?“ → Dativ maskulin: „auf dem Esstisch“.',
      },
      {
        prompt: 'Bitte legen Sie den Haustürschlüssel neben ___ Telefon!',
        options: ['dem', 'das', 'der', 'den'],
        correctIndex: 1,
        explanation: '„legen“ (Wohin?) + „das Telefon“ → Akkusativ „neben das Telefon“.',
      },
      {
        prompt: 'Mein Handy liegt gerade noch auf ___ Schreibtisch im Büro.',
        options: ['den', 'das', 'dem', 'der'],
        correctIndex: 2,
        explanation: '„liegen“ (Wo?) + „der Schreibtisch“ → Dativ „auf dem Schreibtisch“.',
      },
      {
        prompt: 'Am Samstagabend gehen wir alle zusammen ___ Kino.',
        options: ['im', 'in dem', 'ins', 'am'],
        correctIndex: 2,
        explanation: '„gehen“ fragt „Wohin?“ → „in das = ins Kino“.',
      },
      {
        prompt: 'Der kleine Hund schläft gern unter ___ warmen Heizung.',
        options: ['die', 'der', 'den', 'das'],
        correctIndex: 1,
        explanation: '„schläft“ zeigt einen Ort (Wo?) → Dativ feminin („die Heizung“): „unter der Heizung“.',
      },
      {
        prompt: 'Ich hänge meinen Mantel gleich in ___ Kleiderschrank.',
        options: ['dem', 'der', 'den', 'das'],
        correctIndex: 2,
        explanation: 'Bewegung (Wohin?) + „der Kleiderschrank“ → Akkusativ „in den Kleiderschrank“.',
      },
      {
        prompt: 'Zwischen ___ beiden Häusern befindet sich ein schöner Spielplatz.',
        options: ['die', 'der', 'dem', 'den'],
        correctIndex: 3,
        explanation: '„Wo?“ + Plural („die Häuser“) → Dativ Plural „zwischen den beiden Häusern“.',
      },
      {
        prompt: 'Setz dich doch bitte auf ___ bequemen Stuhl hier!',
        options: ['dem', 'den', 'der', 'des'],
        correctIndex: 1,
        explanation: '„sich setzen“ drückt eine Bewegung (Wohin?) aus → Akkusativ „auf den bequemen Stuhl“.',
      },
      {
        prompt: 'Vor ___ Supermarkt wartet Lukas schon auf seine Freundin.',
        options: ['den', 'dem', 'der', 'das'],
        correctIndex: 1,
        explanation: '„warten“ beschreibt einen festen Ort (Wo?) → Dativ „vor dem Supermarkt“.',
      },
    ],
  },
  {
    id: 'a2-gram-adjektive',
    level: 'A2',
    title: 'Adjektivdeklination Grundlagen (Nominativ, Akkusativ, Dativ)',
    topic: 'Adjektivendungen',
    ruleSummary:
      'Steht ein Adjektiv vor dem Nomen, bekommt es eine Endung. Im Dativ (nach der/die/das/einem/einer) endet das Adjektiv fast immer auf „-en“.',
    rulePoints: [
      'Bestimmter Artikel (der/die/das): Nominativ -e (der rote Bus); Akkusativ maskulin -en (den roten Bus); Plural -en (die roten Busse).',
      'Unbestimmter Artikel (ein/eine): ein neuer Kollege (m), eine neue Kollegin (f), ein neues Buch (n).',
      'Im Dativ nach Artikel: IMMER -en (mit dem neuen Auto, in einer großen Stadt).',
    ],
    questions: [
      {
        prompt: 'Wir haben uns ein ___ Sofa für das Wohnzimmer gekauft.',
        options: ['bequeme', 'bequemer', 'bequemes', 'bequemen'],
        correctIndex: 2,
        explanation: '„das Sofa“ ist neutral im Akkusativ → nach „ein“ steht „-es“: „ein bequemes Sofa“.',
      },
      {
        prompt: 'Ich trinke morgens am liebsten ___ Kaffee ohne Zucker.',
        options: ['starker', 'starken', 'starke', 'starkes'],
        correctIndex: 1,
        explanation: 'Ohne Artikel übernimmt das Adjektiv das Kasus-Signal: Akkusativ maskulin „starken Kaffee“.',
      },
      {
        prompt: 'Sie fährt jeden Tag mit dem ___ Fahrrad zur Universität.',
        options: ['alt', 'alte', 'alten', 'altes'],
        correctIndex: 2,
        explanation: 'Dativ Singular nach Artikel „dem“ endet immer auf „-en“: „mit dem alten Fahrrad“.',
      },
      {
        prompt: 'Mein ___ Bruder studiert Medizin in Heidelberg.',
        options: ['älterer', 'ältere', 'älteren', 'älteres'],
        correctIndex: 0,
        explanation: 'Nach „mein“ (Artikelwort ohne Endung) übernimmt das Adjektiv im Nominativ maskulin „-er“.',
      },
      {
        prompt: 'Kennst du die ___ Nachbarin aus dem dritten Stock schon?',
        options: ['freundlich', 'freundlichen', 'freundlicher', 'freundliche'],
        correctIndex: 3,
        explanation: 'Nach „die“ im Akkusativ feminin lautet die Endung „-e“: „die freundliche Nachbarin“.',
      },
      {
        prompt: 'In diesem Café bekommt man sehr ___ Brötchen und frischen Saft.',
        options: ['lecker', 'leckeren', 'leckere', 'leckeres'],
        correctIndex: 2,
        explanation: 'Ohne Artikel im Akkusativ Plural endet das Adjektiv auf „-e“: „leckere Brötchen“.',
      },
      {
        prompt: 'Ich suche eine ___ Wohnung mit Balkon und Einbauküche.',
        options: ['ruhigen', 'ruhige', 'ruhiges', 'ruhiger'],
        correctIndex: 1,
        explanation: 'Feminin im Akkusativ nach „eine“ bleibt „-e“: „eine ruhige Wohnung“.',
      },
      {
        prompt: 'Herr Yilmaz bedankt sich bei den ___ Teilnehmerinnen des Kurses.',
        options: ['fleißige', 'fleißiger', 'fleißigen', 'fleißiges'],
        correctIndex: 2,
        explanation: 'Dativ Plural nach „den“ endet immer auf „-en“.',
      },
      {
        prompt: 'Wir wünschen Ihnen ein ___ Wochenende und gute Erholung!',
        options: ['schöner', 'schöne', 'schönes', 'schönen'],
        correctIndex: 2,
        explanation: '„das Wochenende“ → Akkusativ neutral nach „ein“: „ein schönes Wochenende“.',
      },
      {
        prompt: 'Wer hat den ___ Regenschirm neben der Tür vergessen?',
        options: ['schwarze', 'schwarzen', 'schwarzer', 'schwarzes'],
        correctIndex: 1,
        explanation: 'Akkusativ maskulin nach „den“ → „den schwarzen Regenschirm“.',
      },
    ],
  },
  {
    id: 'a2-gram-praeteritum',
    level: 'A2',
    title: 'Präteritum (Modalverben, haben/sein) & Komparativ',
    topic: 'Vergangenheit & Vergleiche',
    ruleSummary:
      'Modalverben sowie „haben“ (hatte) und „sein“ (war) stehen in der Vergangenheit meist im Präteritum. Vergleiche bildet man mit „als“ (Ungleichheit) oder „so ... wie“ (Gleichheit).',
    rulePoints: [
      'Präteritum: ich war, hatte, konnte, musste, wollte, durfte, sollte.',
      'Komparativ + als: Der Zug ist schneller als der Bus.',
      'Positiv (gleich): Berlin ist genauso interessant wie Hamburg.',
    ],
    questions: [
      {
        prompt: 'Als Kind ___ ich jeden Tag stundenlang draußen spielen.',
        options: ['will', 'wollte', 'wollten', 'gewollt'],
        correctIndex: 1,
        explanation: 'Präteritum von „wollen“ für „ich“ lautet „wollte“.',
      },
      {
        prompt: 'Letzte Woche ___ wir leider keine Zeit für einen Besuch.',
        options: ['hatten', 'hattet', 'habt', 'waren'],
        correctIndex: 0,
        explanation: 'Präteritum von „haben“ für „wir“ heißt „hatten“.',
      },
      {
        prompt: 'Mit dem ICE ist man viel schneller in Frankfurt ___ mit dem Auto.',
        options: ['wie', 'als', 'so', 'denn'],
        correctIndex: 1,
        explanation: 'Nach dem Komparativ („schneller“) steht immer „als“.',
      },
      {
        prompt: 'Dieses Jahr ist der Sommer genauso warm ___ im letzten Jahr.',
        options: ['als', 'wie', 'mehr', 'am'],
        correctIndex: 1,
        explanation: 'Bei Gleichheit („genauso ...“) folgt „wie“.',
      },
      {
        prompt: 'Gestern Abend ___ meine Schwester noch bis 21 Uhr arbeiten.',
        options: ['muss', 'musst', 'musste', 'müssen'],
        correctIndex: 2,
        explanation: 'Präteritum von „müssen“ in der 3. Person Singular: „musste“.',
      },
      {
        prompt: 'Welches Restaurant in der Altstadt findest du am ___?',
        options: ['guter', 'besser', 'besten', 'gutesten'],
        correctIndex: 2,
        explanation: 'Unregelmäßige Steigerung von „gut“: gut – besser – am besten.',
      },
      {
        prompt: 'Ich trinke ___ grünen Tee als schwarzen Kaffee.',
        options: ['gerner', 'lieber', 'am liebsten', 'mehr gern'],
        correctIndex: 1,
        explanation: 'Steigerung von „gern“: gern – lieber – am liebsten.',
      },
      {
        prompt: 'Wo ___ ihr gestern Nachmittag nach dem Deutschkurs?',
        options: ['wart', 'waren', 'seid', 'hattet'],
        correctIndex: 0,
        explanation: 'Präteritum von „sein“ für „ihr“ heißt „wart“.',
      },
      {
        prompt: 'Mit dem neuen Laptop kann ich viel ___ arbeiten.',
        options: ['effektiv', 'effektiver', 'am effektivsten', 'mehr effektiv'],
        correctIndex: 1,
        explanation: 'Im Vergleich ohne „als“ steht oft der einfache Komparativ „effektiver“.',
      },
      {
        prompt: 'Früher ___ man im Flugzeug noch rauchen, heute ist das verboten.',
        options: ['darf', 'durfte', 'dürfte', 'durften'],
        correctIndex: 1,
        explanation: 'Präteritum von „dürfen“ bei „man“: „durfte“.',
      },
    ],
  },
  {
    id: 'a2-gram-reflexiv',
    level: 'A2',
    title: 'Reflexive Verben & Verben mit Präpositionen',
    topic: 'Verbrektion im Alltag',
    ruleSummary:
      'Reflexive Verben brauchen ein Reflexivpronomen (mich/mir, dich/dir, sich, uns, euch). Viele Verben haben feste Präpositionen wie „warten auf“, „sich freuen über/auf“.',
    rulePoints: [
      'sich freuen auf (+ Zukunft) vs. sich freuen über (+ Gegenwart/Vergangenheit).',
      'sich interessieren für (+ Akkusativ), sich ärgern über (+ Akkusativ), träumen von (+ Dativ).',
      'Dativ-Reflexiv, wenn noch ein Akkusativ-Objekt dabei ist: Ich putze mir die Zähne.',
    ],
    questions: [
      {
        prompt: 'Wir freuen uns schon sehr ___ unseren Sommerurlaub am Bodensee.',
        options: ['über', 'auf', 'für', 'von'],
        correctIndex: 1,
        explanation: 'Für ein kommendes Ereignis in der Zukunft nutzt man „sich freuen auf“.',
      },
      {
        prompt: 'Ich muss ___ morgen früh um sieben Uhr beeilen, sonst verpasse ich den Bus.',
        options: ['mir', 'sich', 'mich', 'uns'],
        correctIndex: 2,
        explanation: '„sich beeilen“ hat kein weiteres Akkusativobjekt → 1. Person: „mich“.',
      },
      {
        prompt: 'Interessierst du ___ auch für deutsche Geschichte und Kultur?',
        options: ['dir', 'dich', 'sich', 'mich'],
        correctIndex: 1,
        explanation: '„sich interessieren für“ verlangt das Akkusativ-Reflexivpronomen „dich“.',
      },
      {
        prompt: 'Vielen Dank! Ich habe mich sehr ___ dein schönes Geschenk gefreut.',
        options: ['auf', 'über', 'an', 'bei'],
        correctIndex: 1,
        explanation: 'Über etwas bereits Erhaltenes freut man sich „über“ (+ Akkusativ).',
      },
      {
        prompt: 'Hast du ___ heute Morgen schon die Zähne geputzt?',
        options: ['dich', 'sich', 'dir', 'mir'],
        correctIndex: 2,
        explanation: '„die Zähne“ ist bereits Akkusativobjekt → das Reflexivpronomen steht im Dativ („dir“).',
      },
      {
        prompt: 'Worauf wartet ihr? Wir warten ___ die Kollegin aus Berlin.',
        options: ['für', 'an', 'auf', 'über'],
        correctIndex: 2,
        explanation: 'Feste Verbindung: „warten auf“ (+ Akkusativ).',
      },
      {
        prompt: 'Kannst du dich noch gut ___ deinen ersten Schultag erinnern?',
        options: ['über', 'an', 'auf', 'für'],
        correctIndex: 1,
        explanation: 'Feste Verbindung: „sich erinnern an“ (+ Akkusativ).',
      },
      {
        prompt: 'Nach der langen Reise möchten wir ___ erst einmal im Hotel ausruhen.',
        options: ['euch', 'sich', 'uns', 'mich'],
        correctIndex: 2,
        explanation: 'Zu „wir“ gehört das Reflexivpronomen „uns“.',
      },
      {
        prompt: 'Der Nachbar ärgert sich oft ___ die laute Musik am Abend.',
        options: ['über', 'mit', 'von', 'an'],
        correctIndex: 0,
        explanation: '„sich ärgern über“ (+ Akkusativ) ist die korrekte Rektion.',
      },
      {
        prompt: 'Wir haben uns beim Stadtbummel schnell miteinander ___.',
        options: ['verabreden', 'verabredet', 'sich verabredet', 'verabredete'],
        correctIndex: 1,
        explanation: 'Perfekt von „sich verabreden“ lautet „haben uns verabredet“.',
      },
    ],
  },
  {
    id: 'a2-gram-extra-pronomen',
    level: 'A2',
    title: 'Extraübung: Pronomen, Possessivartikel & „welch-“',
    topic: 'Pronomen & Begleiter',
    isExtra: true,
    ruleSummary:
      'Possessivartikel (mein, dein, sein, ihr, unser, euer) passen sich in Kasus und Genus dem folgenden Nomen an. Frageartikel „welch-“ folgt den Endungen des bestimmten Artikels.',
    rulePoints: [
      'euer → vor Endung fällt das „e“ meist weg: eure Tasche, euren Lehrer.',
      '„Ihr“ (Höflichkeit) wird großgeschrieben; „ihr“ (sie Singular / Plural) kleingeschrieben.',
      'Indefinitpronomen „man“ wird wie „er/sie/es“ konjugiert (Man darf hier nicht parken).',
    ],
    questions: [
      {
        prompt: 'Wo habt ihr ___ neuen Rucksäcke gekauft? Die sehen toll aus!',
        options: ['euer', 'eure', 'euren', 'euers'],
        correctIndex: 1,
        explanation: 'Akkusativ Plural von „euer“ verliert das innere „e“ → „eure Rucksäcke“.',
      },
      {
        prompt: 'Herr Meier sucht seine Brille. Haben Sie ___ irgendwo gesehen?',
        options: ['es', 'ihn', 'sie', 'ihr'],
        correctIndex: 2,
        explanation: '„die Brille“ ist feminin → Akkusativ-Pronomen: „sie“.',
      },
      {
        prompt: 'Können wir ___ Fahrrad für eine Stunde ausleihen, Tobias?',
        options: ['deinen', 'dein', 'deine', 'deiner'],
        correctIndex: 1,
        explanation: '„das Fahrrad“ ist neutral → Akkusativ „dein Fahrrad“.',
      },
      {
        prompt: '___ Kleid zieht Sandra heute Abend für das Konzert an?',
        options: ['Welcher', 'Welche', 'Welches', 'Welchen'],
        correctIndex: 2,
        explanation: '„das Kleid“ (Akkusativ neutral) → „Welches Kleid“.',
      },
      {
        prompt: 'Wenn ___ gesund bleiben möchte, sollte man sich viel bewegen.',
        options: ['wir', 'ich', 'man', 'du'],
        correctIndex: 2,
        explanation: 'Die 3. Person „möchte“ und das parallele „man“ verlangen hier „man“.',
      },
      {
        prompt: 'Das ist Frau Bergmann. ___ Mann arbeitet ebenfalls im Krankenhaus.',
        options: ['Sein', 'Ihr', 'Euer', 'Unser'],
        correctIndex: 1,
        explanation: 'Für eine weibliche Besitzerin („Frau Bergmann“) nutzt man „Ihr Mann“.',
      },
      {
        prompt: 'Hat jemand meinen Regenschirm gesehen? Nein, leider weiß ___ etwas.',
        options: ['jemand', 'niemand', 'alles', 'man'],
        correctIndex: 1,
        explanation: '„Nein, leider...“ signalisiert die Verneinung → „niemand“.',
      },
      {
        prompt: 'Gefällt Ihnen das rote Hemd? Ja, ich nehme ___ gern mit.',
        options: ['ihn', 'sie', 'es', 'ihm'],
        correctIndex: 2,
        explanation: '„das Hemd“ ist neutral → Akkusativ-Pronomen „es“.',
      },
      {
        prompt: 'Vielen Dank für ___ Hilfe gestern Nachmittag, Frau Weber!',
        options: ['Ihre', 'Ihren', 'Ihrem', 'Ihr'],
        correctIndex: 0,
        explanation: '„für“ + Akkusativ feminin („die Hilfe“) in der Sie-Form → „Ihre Hilfe“.',
      },
      {
        prompt: 'Ich habe leider kein Geld mehr dabei. Kannst du ___ zehn Euro leihen?',
        options: ['mich', 'mir', 'ich', 'dich'],
        correctIndex: 1,
        explanation: '„jemandem (Dativ) etwas leihen“ → „mir“.',
      },
    ],
  },

  // ==========================================
  // NIVEAU B1 (6 Tests × 10 Fragen = 60 Fragen)
  // ==========================================
  {
    id: 'b1-gram-konjunktiv2',
    level: 'B1',
    title: 'Konjunktiv II: Höfliche Bitten, Wünsche & Ratschläge',
    topic: 'Konjunktiv II',
    ruleSummary:
      'Der Konjunktiv II drückt Unwirkliches, Wünsche, Ratschläge („du solltest“) und besonders höfliche Bitten („Könnten Sie...“, „Würden Sie...“) aus.',
    rulePoints: [
      'Grundformen: wäre (sein), hätte (haben), könnte (können), müsste (müssen), sollte (sollen).',
      'Alle anderen Verben meist mit „würde + Infinitiv“: Ich würde gern nach Japan reisen.',
      'Irreale Bedingungen mit „wenn“: Wenn ich mehr Zeit hätte, würde ich mehr Sport machen.',
    ],
    questions: [
      {
        prompt: 'Wenn ich im Lotto gewinnen würde, ___ ich sofort eine Weltreise machen.',
        options: ['werde', 'würde', 'will', 'wäre'],
        correctIndex: 1,
        explanation: 'Für irreale Handlungen im Hauptsatz nutzt man „würde + Infinitiv“.',
      },
      {
        prompt: 'An deiner Stelle ___ ich heute Abend früher ins Bett gehen.',
        options: ['werde', 'würde', 'bin', 'hatte'],
        correctIndex: 1,
        explanation: 'Ratschläge mit „An deiner Stelle ...“ stehen im Konjunktiv II („würde ... gehen“).',
      },
      {
        prompt: '___ Sie bitte so freundlich, mir das Fenster kurz zu öffnen?',
        options: ['Sind', 'Waren', 'Wären', 'Werden'],
        correctIndex: 2,
        explanation: 'Höfliche Bitte mit „sein“ im Konjunktiv II: „Wären Sie so freundlich...“.',
      },
      {
        prompt: 'Ich ___ wirklich gern mehr Freizeit für meine Hobbys!',
        options: ['hatte', 'hätte', 'habe', 'wäre'],
        correctIndex: 1,
        explanation: 'Konjunktiv II von „haben“ lautet „hätte“.',
      },
      {
        prompt: 'Wenn das Wetter nicht so schlecht ___, könnten wir im Park grillen.',
        options: ['war', 'ist', 'wäre', 'würde'],
        correctIndex: 2,
        explanation: 'Konjunktiv II von „sein“ ist „wäre“.',
      },
      {
        prompt: 'Du siehst müde aus. Du ___ wirklich einmal eine Pause machen!',
        options: ['musst', 'solltest', 'wirst', 'darfst'],
        correctIndex: 1,
        explanation: '„solltest“ ist der typische höfliche Ratschlag im Konjunktiv II.',
      },
      {
        prompt: '___ du mir bitte kurz erklären, wie dieses Programm funktioniert?',
        options: ['Kannst', 'Könntest', 'Konntest', 'Wirst'],
        correctIndex: 1,
        explanation: 'Sehr höfliche Bitte an Freunde: „Könntest du mir ... erklären?“.',
      },
      {
        prompt: 'Ohne deine schnelle Hilfe ___ wir das Projekt nicht pünktlich geschafft.',
        options: ['hätten', 'wären', 'hatten', 'würden'],
        correctIndex: 0,
        explanation: 'Vergangenheits-Irrealis mit „schaffen“ (Perfekt mit haben) → „hätten ... geschafft“.',
      },
      {
        prompt: 'Wenn er besser vorbereitet ___, hätte er die Prüfung problemlos bestanden.',
        options: ['hatte', 'wäre', 'würde', 'ist'],
        correctIndex: 1,
        explanation: '„vorbereitet sein“ bildet den Konjunktiv II mit „wäre“.',
      },
      {
        prompt: 'Er tut so, als ob er alles besser ___.',
        options: ['weiß', 'wusste', 'wüsste', 'wissen'],
        correctIndex: 2,
        explanation: 'Nach „als ob“ steht der Konjunktiv II; bei „wissen“ lautet er „wüsste“.',
      },
    ],
  },
  {
    id: 'b1-gram-passiv',
    level: 'B1',
    title: 'Passiv (Präsens, Präteritum & mit Modalverben)',
    topic: 'Vorgangspassiv',
    ruleSummary:
      'Im Passiv steht die Handlung im Vordergrund, nicht die handelnde Person. Bildung: „werden“ + Partizip II.',
    rulePoints: [
      'Passiv Präsens: Das Formular wird heute ausgefüllt.',
      'Passiv Präteritum: Die Straße wurde letzten Monat repariert.',
      'Passiv mit Modalverb: Der Brief muss noch heute verschickt werden.',
      'Urheber: „von + Dativ“ (Person/Organisation), Mittel: „durch + Akkusativ“.',
    ],
    questions: [
      {
        prompt: 'In diesem modernen Krankenhaus ___ jedes Jahr über 5.000 Patienten operiert.',
        options: ['werden', 'wird', 'wurden', 'sind'],
        correctIndex: 0,
        explanation: 'Subjekt „über 5.000 Patienten“ ist Plural im Präsens → „werden ... operiert“.',
      },
      {
        prompt: 'Das alte Rathaus ___ bereits im Jahr 1890 erbaut.',
        options: ['wird', 'wurde', 'worden', 'hat'],
        correctIndex: 1,
        explanation: 'Ein abgeschlossenes Ereignis in der Vergangenheit steht im Passiv Präteritum: „wurde erbaut“.',
      },
      {
        prompt: 'Die defekte Heizung muss noch vor dem Winter dringend repariert ___.',
        options: ['wird', 'wurde', 'werden', 'worden'],
        correctIndex: 2,
        explanation: 'Nach einem Modalverb („muss“) steht am Ende der Infinitiv „werden“.',
      },
      {
        prompt: 'Die neuen Regelungen sind gestern ___ der Direktion bekannt gegeben worden.',
        options: ['durch', 'von', 'mit', 'bei'],
        correctIndex: 1,
        explanation: 'Bei handelnden Personen oder Institutionen nutzt man „von + Dativ“ („von der Direktion“).',
      },
      {
        prompt: 'Warum darf hier nicht fotografiert ___?',
        options: ['werden', 'wird', 'worden', 'wurde'],
        correctIndex: 0,
        explanation: 'Unpersönliches Passiv mit Modalverb „darf“ verlangt „werden“ am Satzende.',
      },
      {
        prompt: 'Die E-Mail ___ sofort nach Eingang an alle Kollegen weitergeleitet.',
        options: ['hat', 'wurde', 'ist', 'werdet'],
        correctIndex: 1,
        explanation: 'Vorgang in der Vergangenheit: „Die E-Mail wurde ... weitergeleitet“.',
      },
      {
        prompt: 'In vielen Büros ___ heute hauptsächlich digital kommuniziert.',
        options: ['werden', 'wird', 'wurden', 'sind'],
        correctIndex: 1,
        explanation: 'Unpersönliches Passiv ohne Plural-Subjekt nutzt die 3. Person Singular: „wird“.',
      },
      {
        prompt: 'Das Paket konnte leider nicht rechtzeitig zugestellt ___.',
        options: ['wird', 'werden', 'wurden', 'worden'],
        correctIndex: 1,
        explanation: 'Modalverb „konnte“ + Partizip II + „werden“ am Satzende.',
      },
      {
        prompt: 'Der kleine Garten wurde ___ einen starken Sturm beschädigt.',
        options: ['von', 'mit', 'durch', 'aus'],
        correctIndex: 2,
        explanation: 'Naturgewalten oder Ursachen/Mittel nennt man oft mit „durch + Akkusativ“.',
      },
      {
        prompt: 'Wann ___ die Testergebnisse normalerweise veröffentlicht?',
        options: ['wird', 'wurde', 'werden', 'worden'],
        correctIndex: 2,
        explanation: '„die Testergebnisse“ ist Plural → „werden ... veröffentlicht“.',
      },
    ],
  },
  {
    id: 'b1-gram-relativ',
    level: 'B1',
    title: 'Relativsätze (Nominativ, Akkusativ, Dativ & Präpositionen)',
    topic: 'Attributsätze',
    ruleSummary:
      'Relativpronomen richten sich in Geschlecht (m/f/n) und Zahl (Sg/Pl) nach dem Bezugswort im Hauptsatz, aber ihr Kasus hängt vom Verb (oder der Präposition) im Relativsatz ab!',
    rulePoints: [
      'Bezugswort maskulin: der (Nom), den (Akk), dem (Dat), dessen (Gen).',
      'Bezugswort feminin: die (Nom/Akk), der (Dat), deren (Gen).',
      'Bezugswort Plural: die (Nom/Akk), denen (Dat), deren (Gen).',
    ],
    questions: [
      {
        prompt: 'Das ist der neue Kollege, ___ gestern aus Hamburg angekommen ist.',
        options: ['den', 'dem', 'der', 'dessen'],
        correctIndex: 2,
        explanation: '„der Kollege“ ist das Subjekt von „angekommen ist“ → Nominativ maskulin „der“.',
      },
      {
        prompt: 'Die Wohnung, ___ wir uns gestern angesehen haben, ist leider zu teuer.',
        options: ['der', 'die', 'denen', 'deren'],
        correctIndex: 1,
        explanation: '„sich etwas ansehen“ steht im Akkusativ; feminin → „die“.',
      },
      {
        prompt: 'Wie heißt die Freundin, mit ___ du morgen ins Theater gehst?',
        options: ['die', 'deren', 'der', 'dem'],
        correctIndex: 2,
        explanation: 'Nach der Präposition „mit“ steht Dativ feminin → „mit der“.',
      },
      {
        prompt: 'Alle Studenten, ___ ich beim Lernen geholfen habe, haben bestanden.',
        options: ['die', 'denen', 'der', 'deren'],
        correctIndex: 1,
        explanation: '„helfen“ verlangt Dativ; Plural „Studenten“ → Dativ Plural „denen“.',
      },
      {
        prompt: 'Das Buch, über ___ wir im Deutschkurs gesprochen haben, ist ein Bestseller.',
        options: ['dem', 'den', 'das', 'der'],
        correctIndex: 2,
        explanation: '„sprechen über“ verlangt Akkusativ; „das Buch“ → „über das“.',
      },
      {
        prompt: 'Der Film, ___ Titel mir gerade nicht einfällt, lief gestern im Fernsehen.',
        options: ['der', 'dem', 'dessen', 'deren'],
        correctIndex: 2,
        explanation: 'Besitzverhältnis (der Titel des Films) bei maskulin/neutral → Genitiv „dessen“.',
      },
      {
        prompt: 'Das sind die Nachbarn, ___ Katze immer in unserem Garten sitzt.',
        options: ['denen', 'dessen', 'deren', 'die'],
        correctIndex: 2,
        explanation: 'Genitiv Plural lautet „deren“ („die Katze der Nachbarn“).',
      },
      {
        prompt: 'Kennst du den Arzt, ___ meine Eltern seit Jahren vertrauen?',
        options: ['der', 'den', 'dem', 'dessen'],
        correctIndex: 2,
        explanation: '„vertrauen“ verlangt den Dativ; maskulin „der Arzt“ → „dem“.',
      },
      {
        prompt: 'Das Hotel, in ___ wir letzten Sommer übernachtet haben, liegt direkt am See.',
        options: ['das', 'dem', 'den', 'der'],
        correctIndex: 1,
        explanation: '„übernachten in“ antwortet auf „Wo?“ → Dativ neutral: „in dem“.',
      },
      {
        prompt: 'Alles, ___ er mir über die Konferenz erzählt hat, stimmt genau.',
        options: ['das', 'welches', 'was', 'wer'],
        correctIndex: 2,
        explanation: 'Nach unbestimmten Wörtern wie „alles, etwas, nichts“ steht immer „was“.',
      },
    ],
  },
  {
    id: 'b1-gram-konnektoren',
    level: 'B1',
    title: 'Konnektoren & zweiteilige Verbindungen',
    topic: 'Satzverknüpfung',
    ruleSummary:
      'Auf B1-Niveau spielen zweiteilige Konnektoren sowie Konjunktionaladverbien („deshalb, trotzdem, außerdem“) eine zentrale Rolle für flüssige Texte.',
    rulePoints: [
      'sowohl ... als auch / nicht nur ... sondern auch (Aufzählung)',
      'entweder ... oder (Alternative) / weder ... noch (doppelte Verneinung)',
      'je + Komparativ ... desto + Komparativ (proportionale Entwicklung)',
    ],
    questions: [
      {
        prompt: 'Sabine spricht ___ Englisch als auch fließend Französisch.',
        options: ['entweder', 'weder', 'sowohl', 'zwar'],
        correctIndex: 2,
        explanation: 'Die feste Paarung lautet „sowohl ... als auch“.',
      },
      {
        prompt: 'Wir fahren im Juli ___ nach Spanien oder bleiben einfach zu Hause.',
        options: ['weder', 'entweder', 'sowohl', 'nicht nur'],
        correctIndex: 1,
        explanation: 'Bei einer Auswahl von zwei Optionen nutzt man „entweder ... oder“.',
      },
      {
        prompt: 'Das Zimmer hat ___ einen Balkon noch eine Klimaanlage.',
        options: ['entweder', 'sowohl', 'weder', 'nicht'],
        correctIndex: 2,
        explanation: 'Verneinung von zwei Dingen: „weder ... noch“.',
      },
      {
        prompt: '___ mehr man auf Deutsch liest, ___ schneller erweitert sich der Wortschatz.',
        options: ['Je / desto', 'Wenn / dann', 'Sowohl / als', 'Zwar / aber'],
        correctIndex: 0,
        explanation: 'Steigende Zusammenhänge bildet man mit „je ... desto“ (+ Komparativ).',
      },
      {
        prompt: 'Das Angebot ist ___ ziemlich günstig, aber die Lage gefällt mir nicht.',
        options: ['deshalb', 'trotzdem', 'zwar', 'sondern'],
        correctIndex: 2,
        explanation: 'Einer Einschränkung geht „zwar ... aber“ voraus.',
      },
      {
        prompt: 'Es hat stark geschneit; ___ sind alle Züge pünktlich abgefahren.',
        options: ['deshalb', 'trotzdem', 'darum', 'folglich'],
        correctIndex: 1,
        explanation: 'Gegensatz im Hauptsatz: „trotzdem“.',
      },
      {
        prompt: 'Lukas hatte starke Kopfschmerzen, ___ ging er sofort nach Hause.',
        options: ['obwohl', 'trotzdem', 'deshalb', 'weil'],
        correctIndex: 2,
        explanation: 'Folge im Hauptsatz mit Verb an Position 2: „deshalb ging er...“.',
      },
      {
        prompt: 'Wir sparen nicht nur Energie, ___ schützen damit auch die Umwelt.',
        options: ['aber', 'sondern', 'und', 'oder'],
        correctIndex: 1,
        explanation: 'Die feste Konstruktion heißt „nicht nur ..., sondern (auch)“.',
      },
      {
        prompt: 'Während meiner Ausbildung habe ich viel gelernt; ___ verdiene ich heute gut.',
        options: ['außerdem', 'trotzdem', 'obwohl', 'weder'],
        correctIndex: 0,
        explanation: 'Ein zusätzlicher Punkt wird mit „außerdem“ angeschlossen.',
      },
      {
        prompt: '___ meines Urlaubs habe ich komplett auf E-Mails verzichtet.',
        options: ['Während', 'Seit', 'Trotz', 'Wegen'],
        correctIndex: 0,
        explanation: 'Die temporale Präposition „während“ (+ Genitiv) beschreibt den Zeitraum.',
      },
    ],
  },
  {
    id: 'b1-gram-infinitiv',
    level: 'B1',
    title: 'Infinitivsätze mit zu, um...zu, ohne...zu & statt...zu',
    topic: 'Infinitivkonstruktionen',
    ruleSummary:
      'Bei gleichem Subjekt in Haupt- und Nebensatz nutzt man „um ... zu“ (Zweck), „ohne ... zu“ (Fehlendes) oder „statt ... zu“ (Ersatz). Bei verschiedenen Subjekten verwendet man „damit“.',
    rulePoints: [
      'Gleiches Subjekt: Ich lerne Deutsch, um in Deutschland zu studieren.',
      'Verschiedene Subjekte: Ich erkläre es langsam, damit alle es verstehen.',
      'Ohne Modalverben/Wahrnehmungsverben brauchen Verben nach „hoffen, versuchen, vergessen“ ein „zu“.',
    ],
    questions: [
      {
        prompt: 'Ich lerne jeden Tag zwanzig Minuten Vokabeln, ___ meinen Wortschatz zu verbessern.',
        options: ['damit', 'um', 'weil', 'ohne'],
        correctIndex: 1,
        explanation: 'Gleiches Subjekt („ich“) + Ziel/Absicht → „um ... zu“.',
      },
      {
        prompt: 'Der Dozent spricht extra deutlich, ___ auch die neuen Teilnehmer alles verstehen.',
        options: ['um', 'damit', 'ohne', 'statt'],
        correctIndex: 1,
        explanation: 'Unterschiedliche Subjekte („Der Dozent“ vs. „die neuen Teilnehmer“) → „damit“.',
      },
      {
        prompt: 'Er hat das Büro verlassen, ___ das Licht auszuschalten.',
        options: ['um', 'damit', 'ohne', 'weil'],
        correctIndex: 2,
        explanation: 'Etwas wurde unterlassen / nicht gemacht → „ohne ... zu“.',
      },
      {
        prompt: '___ den ganzen Abend fernzusehen, sollten wir lieber spazieren gehen.',
        options: ['Statt', 'Um', 'Ohne', 'Damit'],
        correctIndex: 0,
        explanation: 'Eine Alternative zur genannten Handlung drückt „Statt ... zu“ aus.',
      },
      {
        prompt: 'Ich habe völlig vergessen, den Brief heute Morgen ___.',
        options: ['einwerfen', 'einzuwerfen', 'zugeworfen', 'zu einwerfen'],
        correctIndex: 1,
        explanation: 'Bei trennbaren Verben („einwerfen“) steht „zu“ zwischen Vorsilbe und Stamm: „einzuwerfen“.',
      },
      {
        prompt: 'Es ist uns leider nicht möglich, den Termin noch einmal ___.',
        options: ['verschieben', 'zu verschieben', 'verzuschieben', 'verschoben'],
        correctIndex: 1,
        explanation: 'Untrennbare Verben („verschieben“) setzen „zu“ davor: „zu verschieben“.',
      },
      {
        prompt: 'Vergiss bitte nicht, vor der Reise deinen Reisepass ___!',
        options: ['mitnehmen', 'mitzuzunehmen', 'mitzunehmen', 'zu mitnehmen'],
        correctIndex: 2,
        explanation: 'Trennbares Verb „mitnehmen“ + zu → „mitzunehmen“.',
      },
      {
        prompt: 'Ich helfe meinem Bruder beim Umzug, ___ er schneller fertig wird.',
        options: ['um', 'statt', 'damit', 'ohne'],
        correctIndex: 2,
        explanation: 'Subjektwechsel („ich“ vs. „er“) → zwingend „damit“.',
      },
      {
        prompt: 'Wir haben vor, nächstes Jahr ein eigenes Geschäft ___.',
        options: ['eröffnen', 'erzuöffnen', 'zu eröffnen', 'eröffnet'],
        correctIndex: 2,
        explanation: 'Nach „vorhaben“ folgt „zu + Infinitiv“; „eröffnen“ ist untrennbar → „zu eröffnen“.',
      },
      {
        prompt: 'Lukas ging aus dem Haus, ___ ein Wort zu sagen.',
        options: ['um', 'ohne', 'statt', 'damit'],
        correctIndex: 1,
        explanation: 'Fehlende Handlung: „ohne ein Wort zu sagen“.',
      },
    ],
  },
  {
    id: 'b1-gram-extra-zeiten',
    level: 'B1',
    title: 'Extraübung: Plusquamperfekt & temporale Nebensätze',
    topic: 'Vorzeitigkeit (nachdem, bevor, als, wenn)',
    isExtra: true,
    ruleSummary:
      'Für abgeschlossene Handlungen vor einem anderen Zeitpunkt in der Vergangenheit nutzt man das Plusquamperfekt („hatte/war + Partizip II“) — besonders nach „nachdem“.',
    rulePoints: [
      'nachdem + Plusquamperfekt → Hauptsatz im Präteritum/Perfekt.',
      'als (einmalig in der Vergangenheit) vs. wenn (wiederholt oder Gegenwart/Zukunft).',
      'seit / seitdem (Beginn in der Vergangenheit, dauert noch an).',
    ],
    questions: [
      {
        prompt: 'Nachdem wir das Abendessen gekocht ___, haben wir gemeinsam gegessen.',
        options: ['haben', 'hatten', 'sind', 'waren'],
        correctIndex: 1,
        explanation: 'Vorzeitigkeit vor „haben gegessen“ verlangt Plusquamperfekt: „hatten“.',
      },
      {
        prompt: '___ ich 2018 nach Deutschland kam, sprach ich noch kein einziges Wort Deutsch.',
        options: ['Wenn', 'Als', 'Nachdem', 'Während'],
        correctIndex: 1,
        explanation: 'Einmaliges Ereignis in der Vergangenheit → „Als“.',
      },
      {
        prompt: 'Immer ___ meine Großeltern zu Besuch kamen, brachten sie Kuchen mit.',
        options: ['als', 'wenn', 'seit', 'bis'],
        correctIndex: 1,
        explanation: 'Wiederholtes Ereignis in der Vergangenheit („Immer...“) → „wenn“.',
      },
      {
        prompt: 'Nachdem der Zug in Köln angekommen ___, stiegen alle Fahrgäste aus.',
        options: ['hatte', 'ist', 'war', 'wurde'],
        correctIndex: 2,
        explanation: '„ankommen“ bildet Plusquamperfekt mit „war“: „angekommen war“.',
      },
      {
        prompt: '___ ich meine Wohnung abschließe, prüfe ich noch einmal alle Fenster.',
        options: ['Nachdem', 'Bevor', 'Seitdem', 'Als'],
        correctIndex: 1,
        explanation: 'Eine vorherige Kontrolle vor dem Abschließen drückt „Bevor“ aus.',
      },
      {
        prompt: '___ Jonas regelmäßig Sport treibt, fühlt er sich deutlich fitter.',
        options: ['Bevor', 'Nachdem', 'Seitdem', 'Als'],
        correctIndex: 2,
        explanation: 'Zeitpunkt in der Vergangenheit mit Wirkung bis heute → „Seitdem“.',
      },
      {
        prompt: 'Warte bitte hier am Eingang, ___ der Regen aufgehört hat!',
        options: ['seit', 'bis', 'bevor', 'während'],
        correctIndex: 1,
        explanation: 'Endpunkt einer Handlung: „bis“.',
      },
      {
        prompt: '___ ich meinen Kaffee ausgetrunken hatte, machte ich mich auf den Weg.',
        options: ['Bevor', 'Während', 'Nachdem', 'Bis'],
        correctIndex: 2,
        explanation: 'Plusquamperfekt + abgeschlossene Vorhandlung → „Nachdem“.',
      },
      {
        prompt: 'Während die Musik im Konzertsaal ___, durfte niemand fotografieren.',
        options: ['spielte', 'gespielt hat', 'spielt', 'hatte gespielt'],
        correctIndex: 0,
        explanation: 'Gleichzeitigkeit in der Vergangenheit steht meist im Präteritum („spielte“).',
      },
      {
        prompt: 'Kaum hatte sie das Haus verlassen, ___ es plötzlich stark zu regnen.',
        options: ['begann', 'beginnt', 'begonnen', 'fängt'],
        correctIndex: 0,
        explanation: 'Erzählung zweier unmittelbar aufeinanderfolgender Ereignisse in der Vergangenheit: „begann“.',
      },
    ],
  },

  // ==========================================
  // NIVEAU B2 (6 Tests × 10 Fragen = 60 Fragen)
  // ==========================================
  {
    id: 'b2-gram-passiversatz',
    level: 'B2',
    title: 'Zustandspassiv & Passiversatzformen (sich lassen, -bar, zu)',
    topic: 'Passiv-Varianten',
    ruleSummary:
      'Im B2-Bereich ersetzt man das Passiv mit Modalverb häufig durch elegante Strukturen wie „sich lassen + Infinitiv“, „sein + zu + Infinitiv“ oder Adjektive auf „-bar/-lich“.',
    rulePoints: [
      'Das Problem kann gelöst werden = Das Problem lässt sich lösen / ist lösbar / ist zu lösen.',
      'Muss getan werden / darf nicht getan werden = ist zu + Infinitiv.',
      'Zustandspassiv (Ergebnis eines Vorgangs): Das Fenster ist geöffnet (sein + Partizip II).',
    ],
    questions: [
      {
        prompt: 'Viele Missverständnisse im Team ___ durch klare Kommunikation vermeiden.',
        options: ['lassen sich', 'lässt sich', 'sind zu', 'werden zu'],
        correctIndex: 0,
        explanation: 'Plural-Subjekt („Missverständnisse“) + „lassen sich + Infinitiv“ = können vermieden werden.',
      },
      {
        prompt: 'Der Antrag ist vollständig auszufüllen und bis Freitag ___.',
        options: ['einreichen', 'einzureichen', 'eingereicht', 'zu einreichen'],
        correctIndex: 1,
        explanation: '„sein + zu + Infinitiv“: Bei trennbaren Verben steht „zu“ zwischen Vorsilbe und Verb („einzureichen“).',
      },
      {
        prompt: 'Die Rechnung war zum Glück bereits ___, als ich anrief.',
        options: ['bezahlt werden', 'bezahlt worden', 'bezahlt', 'zu bezahlen'],
        correctIndex: 2,
        explanation: 'Zustandspassiv Vergangenheit = „war + Partizip II“ („war bezahlt“).',
      },
      {
        prompt: 'Dieses alte Gerät lässt sich leider nicht mehr ___.',
        options: ['repariert', 'reparieren', 'zu reparieren', 'reparierbar'],
        correctIndex: 1,
        explanation: 'Nach „sich lassen“ folgt der reine Infinitiv ohne „zu“ („reparieren“).',
      },
      {
        prompt: 'Die Ergebnisse der Umfrage sind kaum noch ___.',
        options: ['übersehen', 'zu übersehen', 'übersehend', 'übersehbar'],
        correctIndex: 1,
        explanation: '„sind kaum zu übersehen“ = können kaum übersehen werden.',
      },
      {
        prompt: 'Welcher Satz hat dieselbe Bedeutung wie „Der Vertrag muss unterschrieben werden“?',
        options: [
          'Der Vertrag lässt sich unterschreiben.',
          'Der Vertrag ist zu unterschreiben.',
          'Der Vertrag war unterschrieben.',
          'Der Vertrag wird unterschreibbar.',
        ],
        correctIndex: 1,
        explanation: '„ist zu + Infinitiv“ drückt eine Notwendigkeit (= muss ... werden) aus.',
      },
      {
        prompt: 'Die Wasserqualität im Stadtsee ist für alle Besucher sofort ___.',
        options: ['trinken', 'zu trinkend', 'trinkbar', 'getrunken'],
        correctIndex: 2,
        explanation: 'Adjektive auf „-bar“ entsprechen „kann getrunken werden“ → „trinkbar“.',
      },
      {
        prompt: 'Wegen Bauarbeiten bleibt der Haupteingang bis Montag ___.',
        options: ['geschlossen', 'zu schließen', 'schließen', 'geschlossen werden'],
        correctIndex: 0,
        explanation: 'Nach „bleiben“ + Partizip II entsteht ein dauerhafter Zustand („bleibt geschlossen“).',
      },
      {
        prompt: 'Ohne genaue Daten ___ über die Kosten noch nichts Sicheres sagen.',
        options: ['lassen sich', 'lässt sich', 'wird sich', 'ist zu'],
        correctIndex: 1,
        explanation: 'Unpersönliches „es / nichts“ → Singular „lässt sich ... sagen“.',
      },
      {
        prompt: 'Bei dieser Prüfung sind keinerlei Hilfsmittel ___.',
        options: ['erlauben', 'zugelassen', 'zuzulassen', 'erlaubbar'],
        correctIndex: 1,
        explanation: 'Zustandspassiv („sind zugelassen“ = sind erlaubt).',
      },
    ],
  },
  {
    id: 'b2-gram-konjunktiv1',
    level: 'B2',
    title: 'Konjunktiv I & Indirekte Rede in Berichten',
    topic: 'Indirekte Rede',
    ruleSummary:
      'Für neutrale Berichte und Aussagen Dritter (z. B. in Zeitungen oder Zusammenfassungen) verwendet man den Konjunktiv I. Wenn Konjunktiv I und Indikativ gleich sind (oft Plural), weicht man auf den Konjunktiv II aus.',
    rulePoints: [
      'Konjunktiv I: sein → sei / seien; haben → habe / hätten (Pl); Verben: Stamm + -e (er komme, sie arbeite, man müsse).',
      'Ersatzregel: Identisch mit Indikativ? → Konjunktiv II (sie sagten, sie hätten / würden ...).',
      'Zeitformen: Gegenwart → Konj. I; Vergangenheit → habe/sei + Partizip II.',
    ],
    questions: [
      {
        prompt: 'Die Ministerin erklärte im Interview, das Gesetz ___ noch in diesem Jahr in Kraft treten.',
        options: ['sollt', 'solle', 'sollen', 'sollte'],
        correctIndex: 1,
        explanation: 'Konjunktiv I von „sollen“ (3. Person Singular) ist „solle“.',
      },
      {
        prompt: 'Laut dem Polizeibericht ___ der Fahrer vor dem Unfall zu schnell gefahren.',
        options: ['ist', 'sei', 'wird', 'habe'],
        correctIndex: 1,
        explanation: 'Vergangenheit in indirekter Rede mit „fahren“ → „sei ... gefahren“.',
      },
      {
        prompt: 'Die Experten betonten, sie ___ mit den Ergebnissen noch nicht zufrieden.',
        options: ['sind', 'seien', 'wären', 'hätten'],
        correctIndex: 1,
        explanation: 'Konjunktiv I Plural von „sein“ unterscheidet sich vom Indikativ: „seien“.',
      },
      {
        prompt: 'Der Zeuge sagte aus, er ___ zur Tatzeit bereits zu Hause gewesen.',
        options: ['war', 'sei', 'habe', 'wäre'],
        correctIndex: 1,
        explanation: 'Perfekt/Vergangenheit von „sein“ im Konjunktiv I: „sei ... gewesen“.',
      },
      {
        prompt: 'Die Sprecherin teilte mit, die Firma ___ im nächsten Jahr zehn neue Stellen schaffen.',
        options: ['will', 'wolle', 'wollte', 'wollt'],
        correctIndex: 1,
        explanation: 'Konjunktiv I von „wollen“ (3. Person Sg.): „wolle“.',
      },
      {
        prompt: 'Mehrere Anwohner klagten, sie ___ wochenlang keinen Brief erhalten.',
        options: ['haben', 'hätten', 'hätte', 'seien'],
        correctIndex: 1,
        explanation: 'Da „sie haben“ gleich wie Indikativ ist, weicht man auf Konjunktiv II aus: „hätten“.',
      },
      {
        prompt: 'Der Arzt versicherte dem Patienten, der Eingriff ___ völlig schmerzfrei.',
        options: ['ist', 'sei', 'wäre', 'wird'],
        correctIndex: 1,
        explanation: 'Eindeutiger Konjunktiv I von „sein“: „sei“.',
      },
      {
        prompt: 'In dem Artikel heißt es, die Mieten in Großstädten ___ weiter stark.',
        options: ['steigen', 'stiegen', 'steige', 'gestiegen'],
        correctIndex: 1,
        explanation: 'Plural „steigen“ ist im Indikativ und Konjunktiv I gleich → Ersatzform Konjunktiv II „stiegen“.',
      },
      {
        prompt: 'Die Leiterin bat darum, dass jeder Teilnehmer pünktlich ___ .',
        options: ['erscheint', 'erscheine', 'erschienen', 'erscheinen'],
        correctIndex: 1,
        explanation: 'Konjunktiv I von „erscheinen“ (3. Pers. Sg.): „erscheine“.',
      },
      {
        prompt: 'Der Sprecher betonte, man ___ diese Chance unbedingt nutzen.',
        options: ['muss', 'müsse', 'müsste', 'musste'],
        correctIndex: 1,
        explanation: 'Konjunktiv I von „müssen“ lautet „müsse“.',
      },
    ],
  },
  {
    id: 'b2-gram-subjektiv',
    level: 'B2',
    title: 'Subjektive Bedeutung der Modalverben',
    topic: 'Vermutung & Redewiedergabe',
    ruleSummary:
      'Modalverben können ausdrücken, wie sicher der Sprecher einer Vermutung ist (muss / dürfte / könnte / kann nicht) oder auf wessen Behauptung man sich stützt (soll / will).',
    rulePoints: [
      'Sehr sicher (ca. 95%): muss sein | Ziemlich wahrscheinlich: dürfte sein | Möglich: kann/könnte sein | Unmöglich: kann nicht sein.',
      'Gerücht/Presse (man sagt): Er soll ein hervorragender Chirurg sein.',
      'Eigenbehauptung (Zweifel): Er will von nichts gewusst haben.',
    ],
    questions: [
      {
        prompt: 'Im Büro brennt noch Licht. Frau Krüger ___ noch da sein.',
        options: ['soll', 'muss', 'will', 'darf'],
        correctIndex: 1,
        explanation: 'Starke logische Schlussfolgerung aus einem Indiz („Licht brennt“) → „muss“.',
      },
      {
        prompt: 'Das neue Restaurant ___ laut Berichten in der Zeitung ausgezeichnet sein.',
        options: ['will', 'muss', 'soll', 'dürfte'],
        correctIndex: 2,
        explanation: 'Information aus zweiter Hand / Gerücht / Presse → „soll“.',
      },
      {
        prompt: 'Der Angeklagte ___ den ganzen Abend im Theater gewesen sein, doch niemand hat ihn gesehen.',
        options: ['will', 'soll', 'muss', 'darf'],
        correctIndex: 0,
        explanation: 'Eine bezweifelte Behauptung über sich selbst drückt „will“ aus.',
      },
      {
        prompt: 'Bei diesem dichten Nebel ___ der Flug aus München sich etwas verspäten.',
        options: ['soll', 'dürfte', 'will', 'müsst'],
        correctIndex: 1,
        explanation: 'Eine plausible Wahrscheinlichkeit („vermutlich“) gibt man mit „dürfte“ wieder.',
      },
      {
        prompt: 'Das ___ unmöglich wahr sein! Gestern sah er noch völlig gesund aus.',
        options: ['soll', 'will', 'kann', 'dürfte'],
        correctIndex: 2,
        explanation: 'Logische Unmöglichkeit: „Das kann unmöglich wahr sein!“',
      },
      {
        prompt: 'Die Straße ist komplett nass — es ___ vorhin stark geregnet haben.',
        options: ['soll', 'muss', 'will', 'darf'],
        correctIndex: 1,
        explanation: 'Vermutung über die Vergangenheit mit sicherem Indiz: „muss ... geregnet haben“.',
      },
      {
        prompt: 'Wo ist meine Tasche? Sie ___ vielleicht noch im Auto liegen.',
        options: ['will', 'könnte', 'muss', 'soll'],
        correctIndex: 1,
        explanation: 'Offene Möglichkeit (ca. 50%) → „könnte“.',
      },
      {
        prompt: 'Die Mieten in diesem Viertel ___ angeblich um zehn Prozent gestiegen sein.',
        options: ['wollen', 'dürften', 'sollen', 'können'],
        correctIndex: 2,
        explanation: '„angeblich“ weist eindeutig auf Hörensagen hin → „sollen“.',
      },
      {
        prompt: 'Wenn der Brief am Montag abgeschickt wurde, ___ er heute eigentlich ankommen.',
        options: ['müsste', 'will', 'soll', 'kann nicht'],
        correctIndex: 0,
        explanation: 'Erwartbare Schlussfolgerung („eigentlich müsste...“).',
      },
      {
        prompt: 'Der neue Mitarbeiter ___ schon in drei verschiedenen Ländern studiert haben, erzählt er.',
        options: ['soll', 'will', 'muss', 'dürfte'],
        correctIndex: 1,
        explanation: '„erzählt er“ markiert eine Selbstbehauptung → „will ... studiert haben“.',
      },
    ],
  },
  {
    id: 'b2-gram-partizipial',
    level: 'B2',
    title: 'Partizip I und II als Attribute (erweiterte Linksattribute)',
    topic: 'Partizipialattribute',
    ruleSummary:
      'In Sachtexten werden Relativsätze oft verkürzt und als dekliniertes Partizip direkt zwischen Artikel und Nomen gesetzt.',
    rulePoints: [
      'Partizip I (Infinitiv + -d + Endung) = aktiv und gleichzeitig: das laut lachende Kind (= das Kind, das lacht).',
      'Partizip II (+ Endung) = passiv oder abgeschlossen: der gestern unterschriebene Vertrag (= der Vertrag, der unterschrieben wurde).',
      'Bei „zu + Partizip I“ = Passiv mit Notwendigkeit: die bis morgen abzugebende Arbeit.',
    ],
    questions: [
      {
        prompt: 'Die am Bahnhof auf den Zug ___ Fahrgäste wurden über Lautsprecher informiert.',
        options: ['gewarteten', 'wartenden', 'gewartete', 'wartende'],
        correctIndex: 1,
        explanation: 'Aktiv + gleichzeitig (die Fahrgäste warten selbst) → Partizip I Plural nach „Die“: „wartenden“.',
      },
      {
        prompt: 'Das vor zwei Jahren ___ Museum zieht täglich hunderte Besucher an.',
        options: ['eröffnende', 'eröffnete', 'eröffneten', 'eröffnet'],
        correctIndex: 1,
        explanation: 'Passiv + abgeschlossen (das Museum wurde eröffnet) → Partizip II nach „Das“: „eröffnete“.',
      },
      {
        prompt: 'Der laut ___ Hund weckte heute früh die ganze Nachbarschaft auf.',
        options: ['gebellte', 'bellenden', 'bellende', 'gebellten'],
        correctIndex: 2,
        explanation: 'Der Hund bellt aktiv → Nominativ maskulin nach „Der“: „bellende“.',
      },
      {
        prompt: 'Alle von der Jury ___ Filme werden am Wochenende noch einmal gezeigt.',
        options: ['auszeichnenden', 'ausgezeichneten', 'ausgezeichnete', 'auszeichnende'],
        correctIndex: 1,
        explanation: 'Passiv abgeschlossen („wurden ausgezeichnet“) im Plural nach „Alle“ → „ausgezeichneten“.',
      },
      {
        prompt: 'Die dringend ___ Reparaturen an der Brücke beginnen bereits nächsten Montag.',
        options: ['durchzuführen', 'durchzuführenden', 'durchgeführten', 'durchgeführt'],
        correctIndex: 1,
        explanation: 'Passiv mit „müssen durchgeführt werden“ (Gerundiv) → „durchzuführenden“.',
      },
      {
        prompt: 'In einem schnell ___ Markt müssen Unternehmen flexibel reagieren.',
        options: ['wachsenden', 'gewachsenen', 'wachsende', 'wachsendem'],
        correctIndex: 0,
        explanation: '„in einem“ = Dativ maskulin; der Markt wächst aktiv → Partizip I „wachsenden“.',
      },
      {
        prompt: 'Der gestern per E-Mail ___ Bericht enthält sämtliche Zahlen.',
        options: ['sendende', 'gesendete', 'gesendeten', 'sendenden'],
        correctIndex: 1,
        explanation: 'Passiv + abgeschlossen („wurde gesendet“) → Nominativ maskulin „gesendete“.',
      },
      {
        prompt: 'Die weltweit ___ Preise für Rohstoffe belasten viele Betriebe.',
        options: ['gestiegen', 'steigende', 'steigenden', 'gestiegener'],
        correctIndex: 2,
        explanation: 'Plural nach „Die“ im Nominativ → „steigenden“.',
      },
      {
        prompt: 'Man fand die längst ___ Dokumente schließlich im Archivkeller.',
        options: ['verlierenden', 'verlorenen', 'verlorene', 'verlierende'],
        correctIndex: 1,
        explanation: 'Abgeschlossen („waren verloren“) im Akkusativ Plural nach „die“ → „verlorenen“.',
      },
      {
        prompt: 'Welcher Relativsatz entspricht „das zu lösende Problem“?',
        options: [
          'das Problem, das gelöst wurde',
          'das Problem, das sich selbst löst',
          'das Problem, das gelöst werden muss',
          'das Problem, das schon gelöst ist',
        ],
        correctIndex: 2,
        explanation: '„zu + Partizip I“ drückt eine passive Notwendigkeit/Möglichkeit aus (= muss/kann gelöst werden).',
      },
    ],
  },
  {
    id: 'b2-gram-nv',
    level: 'B2',
    title: 'Nomen-Verb-Verbindungen (Funktionsverbgefüge)',
    topic: 'Wortschatz & Grammatik',
    ruleSummary:
      'In formellen Texten, Behördenbriefen und TELC-B2-Sprachbausteinen werden einfache Verben oft durch feste Nomen-Verb-Paare ersetzt.',
    rulePoints: [
      'eine Entscheidung treffen (= entscheiden) | Kritik üben an (+ Dat) (= kritisieren).',
      'in Anspruch nehmen (= nutzen) | zur Verfügung stehen/stellen (= bereitstehen).',
      'Maßnahmen ergreifen (= handeln) | Rücksicht nehmen auf (+ Akk) (= berücksichtigen).',
    ],
    questions: [
      {
        prompt: 'Nach langen Verhandlungen konnte endlich ein guter Kompromiss ___ werden.',
        options: ['gemacht', 'gefunden', 'gestellt', 'getan'],
        correctIndex: 1,
        explanation: 'Die idiomatische Verbindung lautet „einen Kompromiss finden“.',
      },
      {
        prompt: 'In Notfällen sollten Patienten sofort ärztliche Hilfe in ___ nehmen.',
        options: ['Anspruch', 'Kraft', 'Betracht', 'Frage'],
        correctIndex: 0,
        explanation: 'Feste Wendung: „Hilfe / eine Leistung in Anspruch nehmen“.',
      },
      {
        prompt: 'Unser Beratungsbüro ___ Ihnen montags bis freitags jederzeit zur Verfügung.',
        options: ['stellt', 'legt', 'steht', 'gibt'],
        correctIndex: 2,
        explanation: '„zur Verfügung stehen“ = für jemanden erreichbar/bereit sein.',
      },
      {
        prompt: 'Die Geschäftsleitung muss jetzt schnell wirksame Maßnahmen ___.',
        options: ['machen', 'ergreifen', 'stellen', 'leisten'],
        correctIndex: 1,
        explanation: 'Feste Verbindung: „Maßnahmen ergreifen“ (oder treffen).',
      },
      {
        prompt: 'Auf die Wünsche der Nachbarn sollte man unbedingt Rücksicht ___.',
        options: ['geben', 'machen', 'nehmen', 'führen'],
        correctIndex: 2,
        explanation: 'Feste Verbindung: „Rücksicht nehmen auf + Akkusativ“.',
      },
      {
        prompt: 'Wann tritt die neue Verkehrsregelung offiziell in ___?',
        options: ['Gang', 'Kraft', 'Frage', 'Betrieb'],
        correctIndex: 1,
        explanation: 'Gesetze und Regelungen „treten in Kraft“ (= werden gültig).',
      },
      {
        prompt: 'Die Bürgerinitiative hat heftige Kritik ___ dem Bauprojekt geübt.',
        options: ['über', 'auf', 'an', 'gegen'],
        correctIndex: 2,
        explanation: '„Kritik üben an + Dativ“.',
      },
      {
        prompt: 'Ein solcher Schritt kommt für unser Team überhaupt nicht in ___.',
        options: ['Kraft', 'Betracht', 'Frage', 'Ordnung'],
        correctIndex: 2,
        explanation: '„nicht in Frage kommen“ = völlig ausgeschlossen sein.',
      },
      {
        prompt: 'Das Labor hat gestern ein neues modernes Messgerät in ___ genommen.',
        options: ['Anspruch', 'Betrieb', 'Bewegung', 'Stand'],
        correctIndex: 1,
        explanation: 'Maschinen/Anlagen werden „in Betrieb genommen“ (= gestartet).',
      },
      {
        prompt: 'Viele Freiwillige haben einen wichtigen Beitrag zum Gelingen des Festes ___.',
        options: ['gemacht', 'gestellt', 'geleistet', 'geführt'],
        correctIndex: 2,
        explanation: 'Feste Verbindung: „einen Beitrag leisten“.',
      },
    ],
  },
  {
    id: 'b2-gram-extra-konzessiv',
    level: 'B2',
    title: 'Extraübung: Komplexe Konnektoren & Präpositionen (B2)',
    topic: 'Kausal, konzessiv & konsekutiv',
    isExtra: true,
    ruleSummary:
      'Auf B2 unterscheidet man sicher zwischen Nebensatz-Konnektoren (obwohl, sodass, da), Hauptsatz-Adverbien (folglich, dennoch) und Präpositionen (trotz, wegen, infolge + Genitiv).',
    rulePoints: [
      'Präposition + Genitiv: trotz des Regens, wegen der Verspätung, aufgrund eines Fehlers.',
      'Konzessiv: obwohl (Nebensatz) = trotzdem / dennoch (Hauptsatz).',
      'Konsekutiv (Folge): sodass (Nebensatz) = folglich / infolgedessen (Hauptsatz).',
    ],
    questions: [
      {
        prompt: '___ der hohen Energiepreise investieren viele Betriebe in Solaranlagen.',
        options: ['Obwohl', 'Angesichts', 'Weil', 'Sodass'],
        correctIndex: 1,
        explanation: 'Vor einer Nomengruppe im Genitiv steht die Präposition „Angesichts“.',
      },
      {
        prompt: 'Die Vorbereitung war sehr intensiv, ___ wir alle Aufgaben sicher lösen konnten.',
        options: ['trotzdem', 'sodass', 'dennoch', 'wegen'],
        correctIndex: 1,
        explanation: 'Ein Nebensatz der Folge (Konsekutivsatz) wird mit „sodass“ eingeleitet.',
      },
      {
        prompt: '___ eines technischen Defekts fiel die Veranstaltung leider aus.',
        options: ['Trotz', 'Infolge', 'Während', 'Weil'],
        correctIndex: 1,
        explanation: '„Infolge + Genitiv“ benennt die Ursache eines Vorfalls.',
      },
      {
        prompt: 'Das Projekt war äußerst komplex; ___, erreichten wir den Termin pünktlich.',
        options: ['deshalb', 'dennoch', 'infolgedessen', 'weil'],
        correctIndex: 1,
        explanation: 'Einen Gegensatz (trotz Komplexität) drückt das Adverb „dennoch“ aus.',
      },
      {
        prompt: '___ er sich intensiv vorbereitet hatte, war er vor dem Gespräch nervös.',
        options: ['Trotz', 'Wegen', 'Obgleich', 'Sodass'],
        correctIndex: 2,
        explanation: '„Obgleich“ ist ein gehobenes Synonym für „obwohl“ (Nebensatz).',
      },
      {
        prompt: 'Die Nachfrage nach E-Bikes ist stark gestiegen; ___ verlängern sich die Lieferzeiten.',
        options: ['trotzdem', 'folglich', 'jedoch', 'obwohl'],
        correctIndex: 1,
        explanation: 'Eine logische Konsequenz im Hauptsatz markiert „folglich“.',
      },
      {
        prompt: '___ man pünktlich erscheint, sollte man zehn Minuten Reserve einplanen.',
        options: ['Damit', 'Um zu', 'Anstatt dass', 'Indem'],
        correctIndex: 0,
        explanation: 'Nebensatz der Absicht (mit finitem Verb am Ende): „Damit“.',
      },
      {
        prompt: 'Man kann die Sprache am schnellsten verbessern, ___ man jeden Tag frei spricht.',
        options: ['indem', 'obwohl', 'sodass', 'falls'],
        correctIndex: 0,
        explanation: 'Das Mittel oder die Methode gibt „indem“ an („dadurch, dass...“).',
      },
      {
        prompt: '___ der schlechten Wettervorhersage wanderten über hundert Personen mit.',
        options: ['Wegen', 'Ungeachtet', 'Aufgrund', 'Weil'],
        correctIndex: 1,
        explanation: '„Ungeachtet + Genitiv“ entspricht „trotz“.',
      },
      {
        prompt: 'Wir verschieben das Treffen auf Montag, ___ alle Abteilungsleiter teilnehmen können.',
        options: ['trotz', 'sofern', 'damit', 'indem'],
        correctIndex: 2,
        explanation: 'Zweck/Absicht mit Subjektwechsel → „damit“.',
      },
    ],
  },

  // ==========================================
  // NIVEAU C1 (6 Tests × 10 Fragen = 60 Fragen)
  // ==========================================
  {
    id: 'c1-gram-nominalisierung',
    level: 'C1',
    title: 'Nominalisierung & Verbalisierung komplexer Sätze',
    topic: 'Nominal- und Verbalstil',
    ruleSummary:
      'Für TELC C1 ist die sichere Umformung zwischen Verbalstil (Nebensätze) und Nominalstil (Präposition + Nomen im Genitiv/Dativ) essenziell.',
    rulePoints: [
      'Verbal: Obwohl die Kosten steigen → Nominal: Trotz des Kostenanstiegs / ungeachtet der steigenden Kosten.',
      'Verbal: Bevor das Gesetz verabschiedet wird → Nominal: Vor der Verabschiedung des Gesetzes.',
      'Verbal: Dadurch, dass man frühzeitig plant → Nominal: Durch eine frühzeitige Planung.',
    ],
    questions: [
      {
        prompt: '„Nachdem die Studie veröffentlicht worden war“ entspricht im Nominalstil:',
        options: [
          'Vor der Veröffentlichung der Studie',
          'Nach der Veröffentlichung der Studie',
          'Während der Veröffentlichung der Studie',
          'Bei der Veröffentlichung der Studie',
        ],
        correctIndex: 1,
        explanation: '„nachdem“ (Vorzeitigkeit) wird im Nominalstil zu „nach + Dativ“ („Nach der Veröffentlichung“).',
      },
      {
        prompt: '„Bei Ankunft der Delegation“ lässt sich im Verbalstil wiedergeben als:',
        options: [
          'Als die Delegation ankam',
          'Bevor die Delegation ankam',
          'Obwohl die Delegation ankam',
          'Damit die Delegation ankommt',
        ],
        correctIndex: 0,
        explanation: '„bei + Nomen“ drückt Gleichzeitigkeit aus → „Als / Wenn die Delegation ankam“.',
      },
      {
        prompt: '„Zwecks einer besseren Vergleichbarkeit der Daten“ bedeutet:',
        options: [
          'obwohl die Daten besser vergleichbar sind',
          'um die Daten besser miteinander vergleichen zu können',
          'weil die Daten unvergleichbar waren',
          'seitdem die Daten verglichen wurden',
        ],
        correctIndex: 1,
        explanation: 'Die finale Präposition „zwecks“ entspricht einem „um ... zu“-Satz.',
      },
      {
        prompt: 'Ergänzen Sie die passende Nominalisierung: „___ der strengen Auflagen erhielt der Betrieb die Genehmigung.“',
        options: ['Dank', 'Trotz', 'Zwecks', 'Mangels'],
        correctIndex: 1,
        explanation: 'Konzessiver Gegensatz (strenge Auflagen vs. Genehmigung erteilt) → „Trotz“.',
      },
      {
        prompt: '„Mangels ausreichender Beweise wurde das Verfahren eingestellt“ heißt verbal:',
        options: [
          'Weil es keine ausreichenden Beweise gab',
          'Obwohl es viele Beweise gab',
          'Nachdem es Beweise gegeben hatte',
          'Indem Beweise vorgelegt wurden',
        ],
        correctIndex: 0,
        explanation: '„mangels + Genitiv“ bedeutet „weil es an etwas fehlt“.',
      },
      {
        prompt: 'Formen Sie um: „Indem er die Prozesse automatisierte, sparte er Zeit“ → „Durch ___ der Prozesse...“',
        options: ['die Automatisierung', 'automatisieren', 'das Automatisieren von', 'Automatisierungen'],
        correctIndex: 0,
        explanation: 'Standard-Nominalisierung mit Artikel: „Durch die Automatisierung der Prozesse“.',
      },
      {
        prompt: '„Unbeschadet der bisherigen Regelung“ bedeutet sinngemäß:',
        options: [
          'ohne dass die bisherige Regelung dadurch eingeschränkt wird',
          'weil die bisherige Regelung abgeschafft wird',
          'nachdem ein Schaden entstanden ist',
          'bevor eine Regelung in Kraft tritt',
        ],
        correctIndex: 0,
        explanation: '„unbeschadet + Genitiv“ = ohne Beeinträchtigung der genannten Regelung.',
      },
      {
        prompt: '„Vorbehaltlich der Zustimmung des Vorstands“ steht im Nebensatz für:',
        options: [
          'unter der Bedingung, dass der Vorstand zustimmt',
          'obwohl der Vorstand abgelehnt hat',
          'nachdem der Vorstand zugestimmt hatte',
          'ohne dass der Vorstand informiert wird',
        ],
        correctIndex: 0,
        explanation: '„vorbehaltlich“ drückt einen rechtlichen Vorbehalt bzw. eine Bedingung aus.',
      },
      {
        prompt: '„Im Falle einer kurzfristigen Absage“ entspricht:',
        options: [
          'Falls kurzfristig abgesagt wird',
          'Weil kurzfristig abgesagt wurde',
          'Während abgesagt wird',
          'Obwohl abgesagt wurde',
        ],
        correctIndex: 0,
        explanation: '„im Falle + Genitiv“ verbalisiert man konditional mit „falls / wenn“.',
      },
      {
        prompt: '„Zugunsten höherer Investitionen in die Forschung“ drückt aus:',
        options: [
          'zum Vorteil höherer Forschungsinvestitionen',
          'im Gegensatz zu Investitionen',
          'trotz fehlender Forschungsmittel',
          'innerhalb eines Forschungsjahres',
        ],
        correctIndex: 0,
        explanation: '„zugunsten + Genitiv“ = im Interesse / zum Vorteil von.',
      },
    ],
  },
  {
    id: 'c1-gram-partizipialsatz',
    level: 'C1',
    title: 'Verkürzte Partizipialsätze & komplexe Attributstrukturen',
    topic: 'Satzverkürzung C1',
    ruleSummary:
      'Auf C1-Niveau stehen Partizipialkonstruktionen häufig ohne Artikel am Satzanfang oder nach dem Subjekt und verdichten temporale, kausale oder modale Nebensätze.',
    rulePoints: [
      'Aktiv: „In Berlin angekommen, bezog sie sofort ihr Büro“ (= Nachdem sie angekommen war...).',
      'Passiv: „Von den Argumenten überzeugt, stimmte der Ausschuss zu“ (= Da er überzeugt war...).',
      'Wichtig: Das Subjekt des Partizipialsatzes muss mit dem Subjekt des Hauptsatzes identisch sein!',
    ],
    questions: [
      {
        prompt: '___ der langjährigen Erfahrung in der Logistik leitete Frau Hartmann die Reform.',
        options: ['Ausgehend von', 'Aufgrund', 'Zufolge', 'Entsprechend'],
        correctIndex: 1,
        explanation: 'Vor dem Genitiv („der langjährigen Erfahrung“) passt „Aufgrund“; „Ausgehend von“ verlangt Dativ.',
      },
      {
        prompt: '„Von den Ergebnissen der Analyse ___, korrigierte das Team den Entwurf.“',
        options: ['überraschend', 'überrascht', 'zu überraschen', 'überraschte'],
        correctIndex: 1,
        explanation: 'Das Team wurde passiv überrascht → Partizip II „überrascht“.',
      },
      {
        prompt: '„Auf eine schnelle Lösung ___, verfassten die Studierenden einen offenen Brief.“',
        options: ['gehofft', 'hoffend', 'zu hoffen', 'hoffende'],
        correctIndex: 1,
        explanation: 'Die Studierenden hoffen aktiv und gleichzeitig → Partizip I „hoffend“.',
      },
      {
        prompt: 'Welcher Satz ist grammatisch FEHLERHAFT (unterschiedliche Subjekte)?',
        options: [
          'In München gelandet, fuhr ich direkt ins Hotel.',
          'Kaum angekommen, klingelte mein Handy.',
          'Die Zeitung lesend, trank er seinen Espresso.',
          'Gut vorbereitet, bestand sie die mündliche Prüfung.',
        ],
        correctIndex: 1,
        explanation: 'Bei „Kaum angekommen, klingelte mein Handy“ passt das Subjekt („mein Handy“) nicht zum Ankommen!',
      },
      {
        prompt: 'Das neu ___ Verfahren reduziert den Energieverbrauch um dreißig Prozent.',
        options: ['entwickelnde', 'entwickelte', 'zu entwickelnden', 'entwickelnd'],
        correctIndex: 1,
        explanation: 'Bereits entwickeltes Verfahren (Passiv abgeschlossen) → „entwickelte“.',
      },
      {
        prompt: '„___ man das Problem aus ökonomischer Sicht, ergeben sich neue Perspektiven.“',
        options: ['Betrachtend', 'Betrachtet', 'Betrachten', 'Zu betrachten'],
        correctIndex: 1,
        explanation: 'Passiver Konditionalsatz ohne „wenn“ wird hier mit Partizip II oder „Betrachtet man...“ (Verb 1. Pers./3. Pers. Sg. im Fragesatz-Stil) gebildet!',
      },
      {
        prompt: 'Die im Koalitionsvertrag ___ Ziele stoßen auf breite Zustimmung.',
        options: ['verankernden', 'verankerten', 'verankerte', 'verankernde'],
        correctIndex: 1,
        explanation: 'Plural nach „Die“ im Nominativ, abgeschlossen → „verankerten“.',
      },
      {
        prompt: 'Streng ___ lässt sich diese Hypothese ohne weitere Versuche nicht halten.',
        options: ['nehmend', 'genommen', 'zu nehmen', 'genommene'],
        correctIndex: 1,
        explanation: 'Feste verkürzte Partizipialphrase: „Streng genommen“ (= genau betrachtet).',
      },
      {
        prompt: 'Alle noch ___ Unterlagen müssen spätestens am Montag eingereicht werden.',
        options: ['fehlende', 'fehlenden', 'ge fehlten', 'zu fehlenden'],
        correctIndex: 1,
        explanation: 'Nach „Alle“ folgt die schwache Pluralendung „-en“; aktiv gleichzeitig → „fehlenden“.',
      },
      {
        prompt: 'Die von niemandem ___ Nebenwirkungen zwangen zum Abbruch der Studie.',
        options: ['erwartenden', 'erwarteten', 'erwartete', 'erwarten'],
        correctIndex: 1,
        explanation: 'Passiv abgeschlossen („von niemandem erwartet“) nach „Die“ Plural → „erwarteten“.',
      },
    ],
  },
  {
    id: 'c1-gram-modalpartikel',
    level: 'C1',
    title: 'Modalpartikeln & Konjunktiv II der Vergangenheit',
    topic: 'Nuancen & Irrealis',
    ruleSummary:
      'Modalpartikeln (doch, wohl, ja, halt, bloß, allerdings) färben Aussagen emotional oder argumentativ. Der Konjunktiv II der Vergangenheit („hätte/wäre + Partizip II“) beschreibt unveränderbare vergangene Situationen.',
    rulePoints: [
      '„ja“ (überraschte Feststellung / bekanntes Wissen): Das ist ja fantastisch!',
      '„doch“ (Erinnerung an Bekanntes / Widerspruch): Das wissen Sie doch selbst.',
      '„wohl“ (Vermutung): Er wird den Zug wohl verpasst haben.',
      'Irrealis Vergangenheit: Hätte ich das gewusst, wäre ich nicht gekommen.',
    ],
    questions: [
      {
        prompt: '„Wie Sie ___ wissen, wurde die Frist bis zum Monatsende verlängert.“',
        options: ['denn', 'ja', 'bloß', 'etwa'],
        correctIndex: 1,
        explanation: 'Appell an gemeinsames Vorwissen in formeller Sprache → „ja“.',
      },
      {
        prompt: 'Hätte die Behörde früher reagiert, ___ dieser Engpass vermieden werden können.',
        options: ['wäre', 'hätte', 'wurde', 'würde'],
        correctIndex: 1,
        explanation: 'Modalverb im Konjunktiv II Vergangenheit + Ersatzinfinitiv verlangt immer „hätte“ („hätte ... werden können“).',
      },
      {
        prompt: 'Ohne diese gezielte Förderung ___ viele Start-ups das erste Jahr nicht überlebt.',
        options: ['wären', 'hätten', 'würden', 'hatten'],
        correctIndex: 1,
        explanation: '„überleben“ bildet Perfekt/Plusquamperfekt mit „haben“ → „hätten ... überlebt“.',
      },
      {
        prompt: '„Das kannst du ___ nicht ernst meinen!“ (ungläubige Rückfrage)',
        options: ['wohl', 'doch', 'ja', 'schon'],
        correctIndex: 1,
        explanation: 'In ungläubigen/widersprechenden Aussagen steht typischerweise „doch“.',
      },
      {
        prompt: 'Die Studie liefert interessante Zahlen, ___ bleibt die Stichprobe recht klein.',
        options: ['bloß', 'allerdings', 'etwa', 'halt'],
        correctIndex: 1,
        explanation: 'Eine sachliche Einschränkung im Text leitet „allerdings“ ein.',
      },
      {
        prompt: 'Wäre der Referent rechtzeitig eingetroffen, ___ die Diskussion pünktlich begonnen.',
        options: ['hat', 'hätte', 'wäre', 'würde'],
        correctIndex: 1,
        explanation: '„beginnen“ (ohne Ortswechsel) bildet die Vergangenheit mit „haben“ → „hätte ... begonnen“.',
      },
      {
        prompt: '„Ist der Vortrag ___ schon vorbei? Ich bin erst fünf Minuten zu spät!“',
        options: ['etwa', 'allerdings', 'halt', 'ja'],
        correctIndex: 0,
        explanation: 'Eine besorgte/überraschte Entscheidungsfrage wird durch „etwa“ verstärkt.',
      },
      {
        prompt: 'Der Artikel ___ wohl doch nicht so objektiv verfasst worden sein, wie behauptet.',
        options: ['mag', 'dürfte', 'sollte', 'wollte'],
        correctIndex: 1,
        explanation: 'Vermutung mit hoher Plausibilität in der Vergangenheit: „dürfte ... verfasst worden sein“.',
      },
      {
        prompt: 'Wenn wir damals genauer hingeschaut ___, hätten wir den Fehler sofort bemerkt.',
        options: ['sind', 'wären', 'hatten', 'hätten'],
        correctIndex: 3,
        explanation: '„hinschauen“ nutzt „haben“ → Konjunktiv II Vergangenheit „hätten“.',
      },
      {
        prompt: '„Das lässt sich kurzfristig leider nicht ändern, das müssen wir ___ akzeptieren.“',
        options: ['etwa', 'eben', 'denn', 'bloß'],
        correctIndex: 1,
        explanation: '„eben / halt“ drückt eine unvermeidbare Tatsache aus.',
      },
    ],
  },
  {
    id: 'c1-gram-fvg',
    level: 'C1',
    title: 'Akademische Funktionsverbgefüge (C1-Stil)',
    topic: 'Wissenschaftssprache',
    ruleSummary:
      'Wissenschaftliche und juristische Texte auf C1-Niveau verwenden präzise Nomen-Verb-Verbindungen mit stilistischer Genauigkeit und festen Präpositionen.',
    rulePoints: [
      'in Betracht ziehen (= erwägen) | in Kauf nehmen (= akzeptieren)',
      'Stellung beziehen / nehmen zu (+ Dat) | Rechnung tragen (+ Dat) (= berücksichtigen)',
      'zu dem Schluss gelangen / kommen | außer Acht lassen (= übersehen)',
    ],
    questions: [
      {
        prompt: 'Die neue Stadtplanung trägt den Bedürfnissen älterer Menschen besonders ___.',
        options: ['Rücksicht', 'Rechnung', 'Bezug', 'Wert'],
        correctIndex: 1,
        explanation: 'Gehobene Wendung: „einer Sache (Dativ) Rechnung tragen“ (= berücksichtigen).',
      },
      {
        prompt: 'Bei der Auswertung darf dieser entscheidende Faktor nicht außer ___ gelassen werden.',
        options: ['Betracht', 'Acht', 'Frage', 'Stand'],
        correctIndex: 1,
        explanation: 'Feste Wendung: „etwas außer Acht lassen“ (= ignorieren/übersehen).',
      },
      {
        prompt: 'Wer im Zentrum wohnt, muss manchmal einen gewissen Lärmpegel in ___ nehmen.',
        options: ['Anspruch', 'Kauf', 'Betracht', 'Betrieb'],
        correctIndex: 1,
        explanation: '„etwas in Kauf nehmen“ = einen Nachteil akzeptieren.',
      },
      {
        prompt: 'Der Vorstand ___ diese Option angesichts der hohen Kosten gar nicht erst in Betracht.',
        options: ['nimmt', 'stellt', 'zieht', 'bringt'],
        correctIndex: 2,
        explanation: 'Feste Wendung: „etwas in Betracht ziehen“ (= erwägen).',
      },
      {
        prompt: 'Die Autorin nimmt in ihrem Essay ausführlich ___ zu den ethischen Fragen der KI.',
        options: ['Meinung', 'Stellung', 'Ansicht', 'Kritik'],
        correctIndex: 1,
        explanation: '„Stellung nehmen zu + Dativ“.',
      },
      {
        prompt: 'Durch das neue Verfahren konnten langwierige Konflikte frühzeitig aus der Welt ___ werden.',
        options: ['gebracht', 'geschafft', 'gestellt', 'geführt'],
        correctIndex: 1,
        explanation: 'Redewendung: „ein Problem aus der Welt schaffen“ (= endgültig lösen).',
      },
      {
        prompt: 'Die Untersuchung ___ eindeutige Belege für den Zusammenhang zutage.',
        options: ['förderte', 'machte', 'legte', 'zog'],
        correctIndex: 0,
        explanation: 'Gehoben: „Ergebnisse / Belege zutage fördern“ (= aufdecken).',
      },
      {
        prompt: 'Wir sollten diese Argumentation zunächst einmal unter die ___ nehmen.',
        options: ['Probe', 'Lupe', 'Hand', 'Stimme'],
        correctIndex: 1,
        explanation: '„etwas unter die Lupe nehmen“ = genau untersuchen.',
      },
      {
        prompt: 'Viele Initiativen haben das Thema nachhaltiges Bauen erst ins ___ gerückt.',
        options: ['Licht', 'Bewusstsein', 'Bild', 'Wissen'],
        correctIndex: 1,
        explanation: '„etwas ins Bewusstsein rücken“ = auf etwas aufmerksam machen.',
      },
      {
        prompt: 'Nach intensiver Prüfung gelangte das Gremium zu einem einstimmigen ___.',
        options: ['Erfolg', 'Entschluss', 'Versuch', 'Blick'],
        correctIndex: 1,
        explanation: '„zu einem Entschluss / Ergebnis gelangen“.',
      },
    ],
  },
  {
    id: 'c1-gram-genitivpraep',
    level: 'C1',
    title: 'Gehobene Präpositionen mit Genitiv & Dativ',
    topic: 'Präpositionale Rektion C1',
    ruleSummary:
      'Prüfungstexte auf C1 nutzen anstelle langer Nebensätze präzise Präpositionen, die fast immer den Genitiv (seltener den Dativ) verlangen.',
    rulePoints: [
      'Mit Genitiv: anhand, angesichts, anlässlich, infolge, innerhalb, statt, während, zwecks, unweit.',
      'Mit Dativ: entgegen, entsprechend, gemäß, zufolge (nachgestellt!), zuliebe.',
      'Besonderheit „zufolge“: Den Berichten zufolge (= Dativ nachgestellt).',
    ],
    questions: [
      {
        prompt: '___ einer detaillierten Analyse lassen sich Schwachstellen rasch erkennen.',
        options: ['Entgegen', 'Anhand', 'Zufolge', 'Gemäß'],
        correctIndex: 1,
        explanation: '„Anhand + Genitiv“ bedeutet „mit Hilfe von / auf Grundlage von“.',
      },
      {
        prompt: '___ der internationalen Fachtagung hielt Prof. Weber den Eröffnungsvortrag.',
        options: ['Infolge', 'Anlässlich', 'Mangels', 'Ungeachtet'],
        correctIndex: 1,
        explanation: '„Anlässlich + Genitiv“ nennt einen besonderen Anlass oder ein Ereignis.',
      },
      {
        prompt: 'Aktuellen Prognosen ___ dürfte die Nachfrage im Herbst weiter anziehen.',
        options: ['gemäß', 'zufolge', 'anhand', 'aufgrund'],
        correctIndex: 1,
        explanation: 'Nachgestellt mit Dativ („Prognosen zufolge“) = laut aktuellen Prognosen.',
      },
      {
        prompt: '___ den Vorgaben des Ministeriums gelten ab Januar strengere Grenzwerte.',
        options: ['Infolge', 'Entsprechend', 'Anlässlich', 'Zwecks'],
        correctIndex: 1,
        explanation: '„Entsprechend + Dativ“ (= in Übereinstimmung mit den Vorgaben).',
      },
      {
        prompt: '___ der Warnungen mehrerer Fachleute wurde das Tempo nicht reduziert.',
        options: ['Dank', 'Ungeachtet', 'Anhand', 'Zulieb'],
        correctIndex: 1,
        explanation: '„Ungeachtet + Genitiv“ = trotz der Warnungen.',
      },
      {
        prompt: 'Seiner Familie ___ verzichtete er auf das lukrative Angebot im Ausland.',
        options: ['zuliebe', 'zufolge', 'entgegen', 'gemäß'],
        correctIndex: 0,
        explanation: 'Nachgestellt mit Dativ: „jemandem zuliebe“ (= aus Rücksicht auf).',
      },
      {
        prompt: '___ des raschen Eingreifens der Feuerwehr entstand kaum Sachschaden.',
        options: ['Trotz', 'Dank', 'Mangels', 'Unweit'],
        correctIndex: 1,
        explanation: 'Positiver Grund/Verdienst → „Dank + Genitiv (oder Dativ)“.',
      },
      {
        prompt: 'Das neue Forschungsinstitut liegt ___ des historischen Universitätsgeländes.',
        options: ['unweit', 'entgegen', 'zwecks', 'anlässlich'],
        correctIndex: 0,
        explanation: '„unweit + Genitiv“ = ganz in der Nähe.',
      },
      {
        prompt: '___ aller Erwartungen schloss der Konzern das Quartal mit einem Gewinn ab.',
        options: ['Gemäß', 'Entgegen', 'Infolge', 'Anhand'],
        correctIndex: 1,
        explanation: '„Entgegen + Dativ“ = im Widerspruch zu den Erwartungen.',
      },
      {
        prompt: 'Der Antrag muss ___ einer Frist von vierzehn Tagen schriftlich vorliegen.',
        options: ['außerhalb', 'innerhalb', 'unweit', 'anlässlich'],
        correctIndex: 1,
        explanation: '„innerhalb + Genitiv“ bezeichnet einen Zeitraum bis zum Fristablauf.',
      },
    ],
  },
  {
    id: 'c1-gram-extra-kohaerenz',
    level: 'C1',
    title: 'Extraübung: Wissenschaftliche Konnektoren & Textkohärenz',
    topic: 'Argumentationsstruktur C1',
    isExtra: true,
    ruleSummary:
      'Für Erörterungen und Sachtexte auf C1 verbindet man Argumente differenziert: konzessiv („wenngleich“), einschränkend („insofern ... als“), bedingend („vorausgesetzt, dass“) oder kontrastierend („wohingegen“).',
    rulePoints: [
      '„insofern ... als“: präzisiert den Geltungsbereich einer Aussage.',
      '„wenngleich / wiewohl“: gehobene konzessive Nebensätze (= obwohl).',
      '„je nachdem, ob / wie / wer“: situationsabhängige Bedingung.',
    ],
    questions: [
      {
        prompt: 'Die Reform ist ___ zu begrüßen, als sie vor allem kleine Betriebe entlastet.',
        options: ['dadurch', 'insofern', 'wenngleich', 'wohingegen'],
        correctIndex: 1,
        explanation: 'Die feste Korrelation lautet „insofern ..., als“ (Einschränkung des Geltungsbereichs).',
      },
      {
        prompt: 'Städte setzen verstärkt auf Radwege, ___ ländliche Regionen oft noch Nachholbedarf haben.',
        options: ['wenngleich', 'wohingegen', 'indem', 'sodass'],
        correctIndex: 1,
        explanation: 'Direkte Gegenüberstellung zweier Sachverhalte → „wohingegen“.',
      },
      {
        prompt: 'Der Entwurf überzeugt fachlich, ___ die Finanzierung im Detail noch offenbleibt.',
        options: ['wenngleich', 'deshalb', 'sofern', 'infolgedessen'],
        correctIndex: 0,
        explanation: 'Gehobenes „obwohl“ im Nebensatz: „wenngleich“.',
      },
      {
        prompt: 'Die Ergebnisse variieren stark, ___ welche Messmethode angewendet wird.',
        options: ['sofern', 'je nachdem', 'insofern', 'zumal'],
        correctIndex: 1,
        explanation: 'Abhängigkeit von variablen Faktoren: „je nachdem, welche/ob/wie...“.',
      },
      {
        prompt: 'Eine solche Investition lohnt sich besonders, ___ die Fördermittel rechtzeitig bewilligt werden.',
        options: ['sofern', 'obgleich', 'wohingegen', 'dennoch'],
        correctIndex: 0,
        explanation: 'Bedingungssatz („unter der Voraussetzung, dass“) → „sofern“.',
      },
      {
        prompt: 'Wir sollten den Termin verschieben, ___ nächste Woche ohnehin mehrere Kollegen verreist sind.',
        options: ['obschon', 'zumal', 'wiewohl', 'sofern'],
        correctIndex: 1,
        explanation: '„zumal“ fügt einen besonders starken zusätzlichen Grund hinzu.',
      },
      {
        prompt: 'Die Digitalisierung spart Papier, erfordert ___ aber höhere Sicherheitsstandards.',
        options: ['hingegen', 'deswegen', 'insofern', 'damit'],
        correctIndex: 0,
        explanation: 'Kontrastierendes Adverb im Satzinneren: „hingegen“.',
      },
      {
        prompt: '___ man den Bericht auch betrachtet, die Kernbotschaft bleibt eindeutig.',
        options: ['Wie auch immer', 'Sofern', 'Zumal', 'Insofern'],
        correctIndex: 0,
        explanation: 'Verallgemeinernder Konzessivsatz: „Wie auch immer man ... betrachtet“.',
      },
      {
        prompt: 'Die Teilnahme ist kostenlos, ___ eine verbindliche Anmeldung bis Montag erfolgt.',
        options: ['vorausgesetzt, dass', 'obgleich', 'wohingegen', 'zumal'],
        correctIndex: 0,
        explanation: 'Klare Bedingung: „vorausgesetzt, dass“.',
      },
      {
        prompt: 'Er hat sich intensiv vorbereitet, ___ er die komplexen Fragen souverän beantworten konnte.',
        options: ['sodass', 'obwohl', 'wohingegen', 'falls'],
        correctIndex: 0,
        explanation: 'Konsekutive Folge im Nebensatz: „sodass“.',
      },
    ],
  },
]);
