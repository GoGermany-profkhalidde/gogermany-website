import type { Sprachbausteine1Exercise } from '../types/exam';

function makeB2Sb1(
  id: string,
  title: string,
  salutation: string,
  paragraphs: string[],
  closing: string,
  gaps: {
    options: [string, string, string];
    correctIndex: 0 | 1 | 2;
    explanation: string;
  }[]
): Sprachbausteine1Exercise {
  const keys: ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];
  return {
    id,
    level: 'B2',
    category: 'sprachbausteine-1',
    title,
    salutation,
    paragraphs,
    closing,
    gaps: gaps.map((g, idx) => ({
      number: idx + 1,
      options: g.options.map((text, oIdx) => ({ key: keys[oIdx], text })),
      correct: keys[g.correctIndex],
      explanation: g.explanation,
    })),
  };
}

export const B2_SB1_FULL: Sprachbausteine1Exercise[] = [
  makeB2Sb1(
    'b2-sb1-herr-martini',
    'Herr Martini',
    'Sehr geehrter Herr Martini,',
    [
      'vielen Dank für Ihre E-Mail vom 12. Mai und das freundliche Telefongespräch, in {{1}} Sie mir genauere Informationen über die ausgeschriebene Stelle als Projektassistent gegeben haben.',
      'Wie vereinbart übersende ich Ihnen im Anhang mein Abschlusszeugnis sowie eine Übersicht {{2}} meiner bisherigen Tätigkeiten. Während meines Praktikums konnte ich nicht nur Budgets planen, {{3}} auch internationale Gäste betreuen.',
      'Da ich meinen Arbeitsvertrag fristgerecht kündigen muss, stehe ich Ihnen {{4}} dem 1. August zur Verfügung. Über eine kurze Bestätigung des Gesprächstermins {{5}} ich mich sehr freuen.',
    ],
    'Mit freundlichen Grüßen\nLukas Weber',
    [
      {
        options: ['der', 'dem', 'den'],
        correctIndex: 1,
        explanation: '„das Telefongespräch“ steht nach „in“ im Dativ Singular: „in dem“.',
      },
      {
        options: ['über', 'all', 'auf'],
        correctIndex: 1,
        explanation: '„eine Übersicht all meiner bisherigen Tätigkeiten“ (Genitiv Plural nach „all“).',
      },
      {
        options: ['aber', 'sondern', 'obwohl'],
        correctIndex: 1,
        explanation: 'Zweiteiliger Konjunktor: „nicht nur ..., sondern auch ...“.',
      },
      {
        options: ['seit', 'ab', 'bis'],
        correctIndex: 1,
        explanation: 'Für einen künftigen Arbeitsbeginn verwendet man „ab dem 1. August“.',
      },
      {
        options: ['würde', 'werde', 'möchte'],
        correctIndex: 0,
        explanation: 'Höfliche Schlussformel im Konjunktiv II: „würde ich mich sehr freuen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-judith-oder-lina',
    'Judith oder Lina',
    'Liebe Judith, liebe Lina,',
    [
      'ihr habt mir gestern unabhängig voneinander geschrieben, {{1}} ihr am kommenden Wochenende gemeinsam nach Freiburg fahren möchtet. Das freut mich riesig, {{2}} wir uns seit der Studienzeit kaum noch gesehen haben.',
      'Da meine Wohnung gerade renoviert wird, kann ich euch leider nicht beide bei mir {{3}}. Eine Freundin von mir wohnt jedoch ganz in der Nähe und {{4}} euch ihr Gästezimmer überlassen.',
      'Gebt mir doch bis Donnerstag kurz Bescheid, {{5}} Zugverbindung ihr genau nehmt, damit ich euch rechtzeitig vom Bahnhof abholen kann.',
    ],
    'Alles Liebe\nEure Hannah',
    [
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: 'Aussageinhalt nach „geschrieben“: Nebensatz mit „dass“.',
      },
      {
        options: ['denn', 'weil', 'deshalb'],
        correctIndex: 1,
        explanation: 'Nebensatzstellung mit Verb am Ende: „weil wir uns ... gesehen haben“.',
      },
      {
        options: ['unterbringen', 'übernachten', 'einziehen'],
        correctIndex: 0,
        explanation: 'Jemanden bei sich aufnehmen/beherbergen: „unterbringen“.',
      },
      {
        options: ['würde', 'hätte', 'wäre'],
        correctIndex: 0,
        explanation: 'Höfliches Angebot im Konjunktiv II: „würde euch überlassen“.',
      },
      {
        options: ['welche', 'welcher', 'welches'],
        correctIndex: 0,
        explanation: 'Akkusativ Femininum („die Zugverbindung“): „welche Zugverbindung“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-igor',
    'Igor',
    'Lieber Igor,',
    [
      'herzlichen Dank für deinen ausführlichen Bericht über die IT-Konferenz in Berlin! Es klingt so, {{1}} hättest du dort viele spannende Kontakte für unsere neue Softwareabteilung geknüpft.',
      'Unser Abteilungsleiter hat mich heute gefragt, {{2}} wir deinen Vorschlag zur automatisierten Testumgebung bereits im nächsten Quartal umsetzen könnten. Er legt großen Wert {{3}}, dass die Umstellung ohne Störungen für unsere Kunden erfolgt.',
      'Könnten wir uns morgen Vormittag um zehn Uhr kurz {{4}} zusammensetzen? Bitte bring auch die Unterlagen mit, {{5}} du auf der Messe gesammelt hast.',
    ],
    'Viele Grüße\nTobias',
    [
      {
        options: ['als', 'ob', 'wie'],
        correctIndex: 0,
        explanation: 'Irrealer Vergleichssatz ohne „ob“ bei Spitzenstellung des Verbs: „als hättest du ...“.',
      },
      {
        options: ['ob', 'dass', 'wann'],
        correctIndex: 0,
        explanation: 'Indirekte Ja/Nein-Frage nach „gefragt“: „ob“.',
      },
      {
        options: ['darauf', 'daran', 'dafür'],
        correctIndex: 0,
        explanation: 'Feste Wendung: „Wert darauf legen, dass ...“.',
      },
      {
        options: ['darüber', 'dazu', 'damit'],
        correctIndex: 1,
        explanation: '„sich dazu zusammensetzen“ (um dieses Vorhaben zu besprechen).',
      },
      {
        options: ['die', 'denen', 'welche'],
        correctIndex: 0,
        explanation: 'Relativpronomen Akkusativ Plural („die Unterlagen“): „die“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-maria',
    'Maria',
    'Liebe Maria,',
    [
      'ich hoffe, du hast dich in deiner neuen Heimatstadt schon gut eingelebt, {{1}} der Umzug mitten in die Prüfungsphase gefallen ist. Bei mir an der Universität geht es momentan ebenfalls ziemlich turbulent {{2}}.',
      'Gestern habe ich endlich das Seminar über interkulturelle Kommunikation abgeschlossen, {{3}} ich dir schon im Wintersemester erzählt hatte. Die Dozentin war so begeistert von unserer Gruppenarbeit, {{4}} sie uns ein Praktikum bei einer Partnerorganisation vermitteln möchte.',
      'Falls du über Pfingsten frei hast, komm mich doch einfach hier besuchen, {{5}} wir wieder gemeinsam an den See fahren können.',
    ],
    'Liebe Grüße\nKatja',
    [
      {
        options: ['obwohl', 'trotzdem', 'während'],
        correctIndex: 0,
        explanation: 'Konzessiver Nebensatz (Verb am Ende): „obwohl“.',
      },
      {
        options: ['zu', 'auf', 'an'],
        correctIndex: 0,
        explanation: 'Feste Wendung: „turbulent zugehen“ -> „geht es turbulent zu“.',
      },
      {
        options: ['wovon', 'worüber', 'von dem'],
        correctIndex: 2,
        explanation: 'Rückbezug auf ein bestimmtes Substantiv („das Seminar“): „von dem ich dir erzählt hatte“.',
      },
      {
        options: ['sodass', 'damit', 'weil'],
        correctIndex: 0,
        explanation: 'Konsekutiver Ausdruck „so begeistert ..., sodass sie ...“.',
      },
      {
        options: ['damit', 'um', 'sodass'],
        correctIndex: 0,
        explanation: 'Finalsatz mit Subjektwechsel (du -> wir): „damit“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-ida',
    'Ida',
    'Liebe Ida,',
    [
      'vielen Dank für die schönen Fotos von eurer Bergwanderung! Man sieht euch richtig an, {{1}} viel Spaß ihr bei dem strahlenden Sonnenschein hattet.',
      'Ich wollte dich fragen, ob du mir den Kontakt von der kleinen Pension in Tirol schicken könntest, {{2}} ihr übernachtet habt. Mein Partner und ich planen im September eine Woche Urlaub und suchen etwas Ruhiges {{3}} der Hauptstraße.',
      'Außerdem wäre es toll, wenn du mir kurz verraten würdest, {{4}} Wanderschuhe sich für die steilen Wege am besten eignen. Ich möchte nämlich nicht wieder Blasen bekommen, {{5}} im letzten Sommer.',
    ],
    'Herzliche Grüße\nDeine Nora',
    [
      {
        options: ['wie', 'so', 'was'],
        correctIndex: 0,
        explanation: 'Gradueller Fragesatz: „wie viel Spaß ihr hattet“.',
      },
      {
        options: ['in der', 'in die', 'wohin'],
        correctIndex: 0,
        explanation: 'Lokale Angabe („in der Pension“, Dativ): „in der ihr übernachtet habt“.',
      },
      {
        options: ['abseits', 'innerhalb', 'gegenüber'],
        correctIndex: 0,
        explanation: 'Präposition mit Genitiv für ruhige Lage: „abseits der Hauptstraße“.',
      },
      {
        options: ['welche', 'welcher', 'welchen'],
        correctIndex: 0,
        explanation: 'Nominativ Plural („die Wanderschuhe“): „welche Wanderschuhe“.',
      },
      {
        options: ['wie', 'als', 'so'],
        correctIndex: 0,
        explanation: 'Gleichartiger Vergleich: „wie im letzten Sommer“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-andrea',
    'Andrea',
    'Liebe Andrea,',
    [
      'wie du weißt, organisiert unser Sportverein am ersten Juliwochenende ein großes Sommerfest für alle Mitglieder und {{1}} Familien. Da unsere bisherige Ansprechpartnerin für das Kinderprogramm leider kurzfristig abgesagt hat, suchen wir dringend {{2}} Unterstützung.',
      'Du hast doch im letzten Jahr schon bei den Jugendspielen geholfen und bist hervorragend mit den Kindern {{3}}. Hättest du eventuell Lust, am Samstagnachmittag drei Stunden lang die Bastelstation zu {{4}}?',
      'Selbstverständlich werden dir sämtliche Materialkosten {{5}}. Über eine schnelle Antwort würde ich mich sehr freuen.',
    ],
    'Viele Grüße\nMartin',
    [
      {
        options: ['deren', 'ihre', 'dessen'],
        correctIndex: 1,
        explanation: 'Possessivartikel im Akkusativ Plural („alle Mitglieder und ihre Familien“).',
      },
      {
        options: ['nach', 'auf', 'für'],
        correctIndex: 0,
        explanation: '„nach Unterstützung suchen“.',
      },
      {
        options: ['ausgekommen', 'umgegangen', 'zurechtgekommen'],
        correctIndex: 2,
        explanation: '„gut mit jemandem zurechtkommen“.',
      },
      {
        options: ['betreuen', 'beaufsichtigt', 'begleitet'],
        correctIndex: 0,
        explanation: 'Nach „zu“ steht der Infinitiv: „zu betreuen“.',
      },
      {
        options: ['erstattet', 'bezahlt', 'gerechnet'],
        correctIndex: 0,
        explanation: 'Feste Wendung im Passiv: „Materialkosten erstattet bekommen / werden erstattet“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-andrea-2',
    'Andrea 2',
    'Liebe Andrea,',
    [
      'noch einmal herzlichen Dank, {{1}} du dich sofort bereit erklärt hast, die Leitung unseres Lesekreises während meiner Reise zu übernehmen. Ich weiß dein Engagement wirklich sehr {{2}} schätzen.',
      'Alle wichtigen Notizen sowie die Schlüssel für den Gemeindesaal habe ich heute Morgen in deinen Briefkasten {{3}}. Falls du bei der Auswahl der nächsten Lektüre unsicher bist, kannst du dich jederzeit an Frau Kramer {{4}}.',
      'Sobald ich Anfang Oktober wieder zurück bin, lade ich dich zum Dank {{5}} ein gemütliches Abendessen ein.',
    ],
    'Bis bald\nSabine',
    [
      {
        options: ['dass', 'weil', 'ob'],
        correctIndex: 0,
        explanation: 'Begründungssatz / Inhaltssatz nach „Dank“: „dass“.',
      },
      {
        options: ['zu', 'für', 'um'],
        correctIndex: 0,
        explanation: 'Feste Verbindung: „etwas zu schätzen wissen“.',
      },
      {
        options: ['geworfen', 'gelegt', 'gesteckt'],
        correctIndex: 0,
        explanation: 'Etwas in einen Briefkasten einwerfen: „geworfen“.',
      },
      {
        options: ['wenden', 'fragen', 'sprechen'],
        correctIndex: 0,
        explanation: 'Feste Verbindung: „sich an jemanden wenden“.',
      },
      {
        options: ['auf', 'zu', 'für'],
        correctIndex: 1,
        explanation: '„jemanden zu einem Abendessen einladen“ -> „zu“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-autorinnen-und-autoren',
    'Autorinnen und Autoren',
    'Sehr geehrte Autorinnen und Autoren,',
    [
      'im Namen der Literaturstiftung möchten wir Sie herzlich zur diesjährigen Herbsttagung in Weimar einladen, {{1}} Leitthema „Literatur im digitalen Wandel“ lautet.',
      'In drei praxisorientierten Workshops diskutieren wir gemeinsam mit Verlagen, {{2}} sich das Leseverhalten junger Menschen verändert hat und welche Chancen Hörbücher sowie digitale Formate bieten. Bitte teilen Sie uns bis zum 15. September mit, {{3}} Programmpunkten Sie teilnehmen möchten.',
      'Reisekosten bis zu 180 Euro werden nach Vorlage der Originalbelege {{4}}. Wir freuen uns darauf, Sie persönlich in Weimar {{5}} zu dürfen.',
    ],
    'Mit freundlichen Grüßen\nIhre Programmleitung',
    [
      {
        options: ['deren', 'dessen', 'welche'],
        correctIndex: 0,
        explanation: 'Relativpronomen Genitiv Femininum („die Herbsttagung“): „deren Leitthema“.',
      },
      {
        options: ['inwiefern', 'weshalb', 'obwohl'],
        correctIndex: 0,
        explanation: 'Indirekter Fragesatz (in welchem Maße/wie): „inwiefern“.',
      },
      {
        options: ['an welchen', 'mit welchen', 'auf welche'],
        correctIndex: 0,
        explanation: '„teilnehmen an“ + Dativ Plural: „an welchen Programmpunkten“.',
      },
      {
        options: ['übernommen', 'mitgenommen', 'angenommen'],
        correctIndex: 0,
        explanation: '„Reisekosten übernehmen“ -> Passiv „werden übernommen“.',
      },
      {
        options: ['begrüßen', 'empfangen', 'treffen'],
        correctIndex: 0,
        explanation: 'Formelle Einladungsformel: „persönlich begrüßen zu dürfen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-geissler-oder-dippold',
    'Geissler oder Dippold',
    'Sehr geehrte Frau Geissler, sehr geehrter Herr Dippold,',
    [
      'wir beziehen uns auf Ihr Schreiben vom vergangenen Montag, in {{1}} Sie eine Anpassung des Lieferplans für unsere Filiale in Nürnberg vorgeschlagen haben.',
      'Grundsätzlich begrüßen wir die Umstellung auf zwei feste Anlieferungstage pro Woche, {{2}} dadurch deutlich weniger Verpackungsmaterial anfällt. Allerdings benötigen wir mittwochs eine frühere Zustellung vor 8:00 Uhr, {{3}} unsere Mitarbeiter die Waren rechtzeitig vor Ladenöffnung einräumen können.',
      'Bitte lassen Sie uns wissen, {{4}} dieser Zeitplan mit Ihrer Logistik vereinbar ist. Für eine telefonische Rücksprache stehen wir Ihnen werktags {{5}} 9:00 und 16:00 Uhr gern zur Verfügung.',
    ],
    'Mit freundlichen Grüßen\nEinkaufsabteilung Süd',
    [
      {
        options: ['dem', 'das', 'der'],
        correctIndex: 0,
        explanation: '„das Schreiben“ + „in“ im Dativ: „in dem“.',
      },
      {
        options: ['da', 'obwohl', 'damit'],
        correctIndex: 0,
        explanation: 'Kausaler Nebensatz: „da dadurch deutlich weniger ... anfällt“.',
      },
      {
        options: ['damit', 'um', 'weil'],
        correctIndex: 0,
        explanation: 'Zweck/Absicht mit Subjektwechsel: „damit unsere Mitarbeiter ...“.',
      },
      {
        options: ['ob', 'dass', 'wann'],
        correctIndex: 0,
        explanation: 'Indirekte Frage: „ob dieser Zeitplan vereinbar ist“.',
      },
      {
        options: ['zwischen', 'von', 'ab'],
        correctIndex: 0,
        explanation: 'Zeitraum mit „und“: „zwischen 9:00 und 16:00 Uhr“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-herr-dr-dobromil',
    'Herr Dr. Dobromil',
    'Sehr geehrter Herr Dr. Dobromil,',
    [
      'mit großem Interesse habe ich Ihren Fachartikel über nachhaltige Stadtentwicklung gelesen, {{1}} in der aktuellen Ausgabe des Architekturjournals erschienen ist.',
      'Im Rahmen meines Masterstudiums untersuche ich derzeit genau die Frage, {{2}} sich historische Industriegebiete behutsam in bezahlbaren Wohnraum umwandeln lassen. Da Ihre Praxisbeispiele aus Wien mir dabei äußerst aufschlussreich erscheinen, würde ich gern ein kurzes Experteninterview {{3}} Ihnen führen.',
      'Es würde mich sehr freuen, {{4}} Sie in den nächsten zwei Wochen zwanzig Minuten Zeit für ein Videogespräch erübrigen könnten. Selbstverständlich stelle ich Ihnen vorab meinen Leitfaden {{5}}.',
    ],
    'Mit freundlichen Grüßen\nJanis Krüger',
    [
      {
        options: ['der', 'den', 'welches'],
        correctIndex: 0,
        explanation: 'Relativpronomen Nominativ Maskulinum („der Fachartikel“): „der“.',
      },
      {
        options: ['wie', 'was', 'wer'],
        correctIndex: 0,
        explanation: 'Indirekte Frage nach Art und Weise: „wie sich ... umwandeln lassen“.',
      },
      {
        options: ['mit', 'bei', 'zu'],
        correctIndex: 0,
        explanation: '„ein Interview mit jemandem führen“.',
      },
      {
        options: ['wenn', 'ob', 'falls'],
        correctIndex: 0,
        explanation: 'Höflicher Wunsch: „Es würde mich freuen, wenn Sie ...“.',
      },
      {
        options: ['zur Verfügung', 'in Betrieb', 'zur Kenntnis'],
        correctIndex: 0,
        explanation: 'Feste Verbindung: „etwas zur Verfügung stellen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-frau-szabo',
    'Frau Szabo',
    'Sehr geehrte Frau Szabo,',
    [
      'wie telefonisch besprochen sende ich Ihnen heute die korrigierte Fassung des Mietvertrags für die Gewerberäume in der Marktstraße 18. Alle Punkte, über {{1}} wir uns gestern geeinigt haben, wurden entsprechend angepasst.',
      'Insbesondere die Regelung zu den Nebenkosten wurde deutlich präzisiert, {{2}} bei der Jahresabrechnung keinerlei Missverständnisse entstehen. Die Übergabe der Schlüssel könnte bereits am kommenden Montag stattfinden, {{3}} die Kaution bis dahin auf unserem Konto eingegangen ist.',
      'Bitte senden Sie mir ein unterschriebenes Exemplar per Post {{4}}. Bei Rückfragen bin ich jederzeit mobil {{5}}.',
    ],
    'Mit freundlichen Grüßen\nHausverwaltung Brandt',
    [
      {
        options: ['die', 'denen', 'welche'],
        correctIndex: 0,
        explanation: '„sich einigen über“ + Akkusativ Plural („die Punkte“): „über die“.',
      },
      {
        options: ['damit', 'obwohl', 'während'],
        correctIndex: 0,
        explanation: 'Finalsatz: „damit ... keinerlei Missverständnisse entstehen“.',
      },
      {
        options: ['sofern', 'trotzdem', 'obgleich'],
        correctIndex: 0,
        explanation: 'Konditionaler Nebensatz: „sofern die Kaution eingegangen ist“.',
      },
      {
        options: ['zurück', 'heraus', 'vorbei'],
        correctIndex: 0,
        explanation: '„zurücksenden“ -> „senden Sie mir ... zurück“.',
      },
      {
        options: ['erreichbar', 'verfügbar', 'ansprechbar'],
        correctIndex: 0,
        explanation: 'Übliche Geschäftsformel: „telefonisch/mobil erreichbar“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-frau-szabo-2',
    'Frau Szabo 2',
    'Sehr geehrte Frau Szabo,',
    [
      'herzlichen Dank für die schnelle Rücksendung der unterzeichneten Vertragsunterlagen. Ich bestätige Ihnen hiermit, {{1}} die erste Mietzahlung fristgerecht bei uns eingegangen ist.',
      'Bezüglich der gewünschten Renovierungsarbeiten im Eingangsbereich habe ich bereits ein Angebot eines lokalen Malerbetriebs eingeholt, {{2}} Kostenvoranschlag deutlich günstiger ausfiel als erwartet. Die Arbeiten sollen noch vor der offiziellen Eröffnung abgeschlossen {{3}}.',
      'Gern können wir uns am Freitag um 14 Uhr vor Ort treffen, {{4}} die genauen Farbtöne auszuwählen. Ich wünsche Ihnen schon jetzt einen erfolgreichen Start in {{5}} neuen Räumen.',
    ],
    'Mit freundlichen Grüßen\nThomas Brandt',
    [
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: 'Aussagebestätigung nach „bestätige“: „dass“.',
      },
      {
        options: ['dessen', 'deren', 'seinen'],
        correctIndex: 0,
        explanation: 'Relativpronomen Genitiv Maskulinum („der Malerbetrieb“): „dessen Kostenvoranschlag“.',
      },
      {
        options: ['werden', 'sein', 'haben'],
        correctIndex: 0,
        explanation: 'Passiv Infinitiv mit Modalverb: „abgeschlossen werden sollen“.',
      },
      {
        options: ['um', 'damit', 'für'],
        correctIndex: 0,
        explanation: 'Infinitivsatz mit „zu“: „um ... auszuwählen“.',
      },
      {
        options: ['Ihren', 'Ihrem', 'Ihre'],
        correctIndex: 0,
        explanation: 'Dativ Plural nach „in“: „in Ihren neuen Räumen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-corinna',
    'Corinna',
    'Liebe Corinna,',
    [
      'vielen Dank für die Einladung zu deinem runden Geburtstag! Ich komme natürlich sehr gern und freue mich schon darauf, nach langer Zeit wieder {{1}} der ganzen alten Clique zusammenzusitzen.',
      'Da ich am Samstagvormittag noch einen Termin in Frankfurt habe, werde ich erst gegen 19 Uhr eintreffen – ich hoffe, das macht dir {{2}} aus. Darf ich für das Buffet meinen berühmten Nudelsalat mitbringen, {{3}} hast du schon genug Beilagen geplant?',
      'Falls dir noch etwas für die Dekoration fehlt, sag mir einfach Bescheid, {{4}} ich es auf dem Weg noch besorgen kann. Ich bin gespannt, {{5}} sich seit dem letzten Treffen bei dir beruflich getan hat.',
    ],
    'Bis Samstag\nDein Stefan',
    [
      {
        options: ['mit', 'bei', 'unter'],
        correctIndex: 0,
        explanation: '„mit jemandem zusammensitzen“.',
      },
      {
        options: ['nichts', 'keine', 'nicht'],
        correctIndex: 0,
        explanation: 'Feste Wendung: „jemandem nichts ausmachen“.',
      },
      {
        options: ['oder', 'sondern', 'aber'],
        correctIndex: 0,
        explanation: 'Alternative Frage: „..., oder hast du ...?“.',
      },
      {
        options: ['damit', 'weil', 'obwohl'],
        correctIndex: 0,
        explanation: 'Finalsatz: „damit ich es noch besorgen kann“.',
      },
      {
        options: ['was', 'wie', 'dass'],
        correctIndex: 0,
        explanation: 'Indirekter Fragesatz: „was sich getan hat“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-justus-oder-juhannas',
    'Justus oder Juhannas',
    'Hallo Justus, hallo Johannes,',
    [
      'habt ihr schon gesehen, {{1}} unsere Hochschule für das kommende Semester ein neues Stipendienprogramm für Auslandspraktika ausgeschrieben hat? Da wir beide im Herbst ein paar Monate im Ausland verbringen wollen, sollten wir uns unbedingt {{2}} bewerben.',
      'Laut Merkblatt muss man bis Ende Mai ein kurzes Motivationsschreiben sowie zwei Empfehlungsschreiben {{3}}. Ich habe bereits Professor Klein gefragt, {{4}} er bereit wäre, ein Gutachten für mich zu verfassen.',
      'Sollen wir uns am Donnerstag nach der Vorlesung in der Mensa treffen, um unsere Unterlagen gemeinsam {{5}}?',
    ],
    'Viele Grüße\nMoritz',
    [
      {
        options: ['dass', 'ob', 'was'],
        correctIndex: 0,
        explanation: 'Inhaltssatz nach „gesehen“: „dass“.',
      },
      {
        options: ['darum', 'dafür', 'daran'],
        correctIndex: 0,
        explanation: 'Feste Präposition: „sich um ein Stipendium bewerben“ -> „darum“.',
      },
      {
        options: ['einreichen', 'abholen', 'ausfüllen'],
        correctIndex: 0,
        explanation: 'Dokumente offiziell abgeben: „einreichen“.',
      },
      {
        options: ['ob', 'dass', 'falls'],
        correctIndex: 0,
        explanation: 'Indirekte Frage nach „gefragt“: „ob“.',
      },
      {
        options: ['durchzugehen', 'durchmachen', 'durchsehen'],
        correctIndex: 0,
        explanation: 'Erweiterter Infinitiv mit „um ... zu“: „gemeinsam durchzugehen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-justus-oder-juhannas-2',
    'Justus oder Juhannas 2',
    'Hallo Justus, hallo Johannes,',
    [
      'gute Neuigkeiten: Die Auswahlkommission hat mir heute Morgen bestätigt, {{1}} alle unsere Unterlagen vollständig eingegangen sind. Offenbar gab es in diesem Jahr etwas weniger Bewerber, {{2}} unsere Chancen gar nicht so schlecht stehen.',
      'Nächste Woche finden die kurzen Auswahlgespräche statt, {{3}} maximal fünfzehn Minuten dauern sollen. Es geht dabei weniger um Fachwissen, {{4}} vor allem um unsere sprachlichen Vorkenntnisse und unsere persönlichen Ziele.',
      'Habt ihr am Wochenende Zeit, die wichtigsten Fragen einmal zusammen {{5}}?',
    ],
    'Beste Grüße\nMoritz',
    [
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: 'Aussagebestätigung: „bestätigt, dass ...“.',
      },
      {
        options: ['sodass', 'obwohl', 'denn'],
        correctIndex: 0,
        explanation: 'Konsekutiver Nebensatz: „sodass unsere Chancen ...“.',
      },
      {
        options: ['die', 'welche', 'denen'],
        correctIndex: 0,
        explanation: 'Relativpronomen Nominativ Plural („die Auswahlgespräche“): „die“.',
      },
      {
        options: ['sondern', 'aber', 'oder'],
        correctIndex: 0,
        explanation: '„weniger um ..., sondern vor allem um ...“.',
      },
      {
        options: ['zu üben', 'üben', 'geübt'],
        correctIndex: 0,
        explanation: '„Zeit haben, etwas zu tun“ -> „zu üben“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-ferdinand-phillip-christopher',
    'Ferdinand, Phillip,\nChristopher',
    'Liebe Freunde,',
    [
      'unsere geplante Radtour entlang der Donau rückt immer näher, {{1}} ich heute noch ein paar organisatorische Fragen klären wollte. Habt ihr eure Fahrräder inzwischen in der Werkstatt überprüfen {{2}}?',
      'Für die zweite Etappe zwischen Passau und Linz müssen wir noch rechtzeitig eine Unterkunft buchen, {{3}} am langen Wochenende viele Pensionen schnell ausgebucht sind. Ich habe drei gemütliche Gasthöfe herausgesucht, {{4}} direkt am Radweg liegen und ein sicheres Abstellzimmer anbieten.',
      'Bitte stimmt bis morgen Abend kurz in unserer Gruppe ab, {{5}} Haus euch am besten gefällt.',
    ],
    'Viele Grüße\nEuer Christopher',
    [
      {
        options: ['weshalb', 'obwohl', 'bevor'],
        correctIndex: 0,
        explanation: 'Kausaler/konsekutiver Anschluss im Nebensatz: „weshalb“.',
      },
      {
        options: ['lassen', 'gelassen', 'wurden'],
        correctIndex: 0,
        explanation: 'Perfekt mit „lassen“ (Ersatzinfinitiv): „habt überprüfen lassen“.',
      },
      {
        options: ['da', 'obgleich', 'sofern'],
        correctIndex: 0,
        explanation: 'Begründung im Nebensatz: „da ... viele Pensionen ausgebucht sind“.',
      },
      {
        options: ['die', 'denen', 'welche'],
        correctIndex: 0,
        explanation: 'Relativpronomen Nominativ Plural („drei Gasthöfe“): „die“.',
      },
      {
        options: ['welches', 'welcher', 'welche'],
        correctIndex: 0,
        explanation: 'Nominativ Neutrum („das Haus“): „welches Haus“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-paola',
    'Liebe Paola',
    'Liebe Paola,',
    [
      'entschuldige bitte, dass ich mich erst heute wieder melde, {{1}} die letzten Wochen waren bei uns einfach unglaublich stressig. Wie du weißt, habe ich vor einem Monat eine neue Stelle in Hamburg {{2}}.',
      'Zum Glück hatte eine ehemalige Studienkollegin noch Kontakt {{3}} einem Vermieter im Stadtteil Eimsbüttel. Obwohl die Wohnung im vierten Stock ohne Aufzug {{4}}, bin ich überglücklich über den kleinen Balkon.',
      'Am Samstag feiern wir endlich unseren Einzug und möchten dich ganz herzlich {{5}} einladen. Sag mir bis Mittwoch Bescheid, ob wir mit dir rechnen können!',
    ],
    'Alles Liebe\nDeine Miriam',
    [
      {
        options: ['denn', 'weil', 'obwohl'],
        correctIndex: 0,
        explanation: 'Hauptsatzwortstellung („waren“ an Pos. 2): „denn“.',
      },
      {
        options: ['angenommen', 'bekommen', 'übernommen'],
        correctIndex: 0,
        explanation: 'Eine Stelle „annehmen“ (Partizip II: angenommen).',
      },
      {
        options: ['zu', 'bei', 'mit'],
        correctIndex: 0,
        explanation: 'Feste Präposition: „Kontakt zu jemandem haben“.',
      },
      {
        options: ['liegt', 'steht', 'befindet'],
        correctIndex: 0,
        explanation: 'Eine Wohnung „liegt“ im vierten Stock.',
      },
      {
        options: ['dazu', 'dafür', 'damit'],
        correctIndex: 0,
        explanation: '„zu etwas einladen“ -> Pronominaladverb „dazu“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-julian',
    'Liebe Julian',
    'Lieber Julian,',
    [
      'ich habe mich riesig über deine Postkarte aus Kopenhagen gefreut! Es klingt fantastisch, {{1}} du während deines Austauschjahres so viele nette Kommilitonen aus aller Welt kennengelernt hast.',
      'Bei uns zu Hause hat sich ebenfalls einiges verändert: Seit April arbeite ich nicht mehr in der Agentur, {{2}} habe eine Festanstellung bei einem nachhaltigen Energieanbieter begonnen. Die Aufgaben sind anspruchsvoll, {{3}} mir das flexible Arbeitszeitmodell sehr entgegenkommt.',
      'Wann kommst du eigentlich über den Sommer wieder nach Deutschland? Ich würde mich freuen, dich bald einmal auf ein langes Gespräch {{4}}.',
      'Bis dahin wünsche ich dir weiterhin viel Erfolg {{5}} deinen Prüfungen!',
    ],
    'Herzliche Grüße\nDein Jonas',
    [
      {
        options: ['dass', 'weil', 'ob'],
        correctIndex: 0,
        explanation: 'Komplementsatz nach „Es klingt fantastisch“: „dass“.',
      },
      {
        options: ['sondern', 'aber', 'oder'],
        correctIndex: 0,
        explanation: 'Berichtigung nach Negation („nicht mehr ...“): „sondern“.',
      },
      {
        options: ['wobei', 'sodass', 'damit'],
        correctIndex: 0,
        explanation: 'Weiterführender Nebensatz mit Einschränkung/Ergänzung: „wobei“.',
      },
      {
        options: ['wiederzusehen', 'wiedersehen', 'gesehen'],
        correctIndex: 0,
        explanation: 'Erweiterter Infinitiv ohne „um“ möglich oder mit „zu“ nach „würde mich freuen, dich ... wiederzusehen“.',
      },
      {
        options: ['bei', 'auf', 'mit'],
        correctIndex: 0,
        explanation: '„viel Erfolg bei den Prüfungen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-lara',
    'Liebe Lara',
    'Liebe Lara,',
    [
      'danke noch einmal für deine hilfreichen Tipps zu meinem Bewerbungsanschreiben! Ich habe deine Änderungsvorschläge direkt eingearbeitet, {{1}} der Text jetzt viel professioneller und überzeugender klingt.',
      'Gestern kam tatsächlich schon die Antwort des Verlags: Ich bin für nächsten Dienstag zu einem persönlichen Gespräch eingeladen {{2}}! Ehrlich gesagt bin ich ein bisschen aufgeregt, {{3}} mir diese Stelle wirklich am Herzen liegt.',
      'Könnten wir am Sonntag vielleicht noch einmal kurz telefonieren, {{4}} wir gemeinsam ein paar typische Fragen durchgehen? Danach lade ich dich auf jeden Fall {{5}} einen großen Eisbecher ein.',
    ],
    'Liebe Grüße\nDeine Alina',
    [
      {
        options: ['sodass', 'damit', 'obwohl'],
        correctIndex: 0,
        explanation: 'Folge der Überarbeitung: „sodass der Text jetzt ... klingt“.',
      },
      {
        options: ['worden', 'geworden', 'werden'],
        correctIndex: 0,
        explanation: 'Vorgangspassiv Perfekt: „bin eingeladen worden“.',
      },
      {
        options: ['weil', 'denn', 'obwohl'],
        correctIndex: 0,
        explanation: 'Begründung im Nebensatz (Verb am Ende): „weil“.',
      },
      {
        options: ['damit', 'um', 'sodass'],
        correctIndex: 0,
        explanation: 'Finalsatz mit Konjugiertem Verb „durchgehen“: „damit“.',
      },
      {
        options: ['auf', 'für', 'über'],
        correctIndex: 0,
        explanation: 'Umgangssprachlich/idiomatisch: „jemanden auf einen Eisbecher / Kaffee einladen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-lieber-david',
    'Lieber David',
    'Lieber David,',
    [
      'tut mir leid, dass ich gestern Nachmittag nicht ans Telefon gehen konnte, {{1}} ich den ganzen Tag in einer Schulung saß. Ich habe deine Nachricht auf der Mailbox erst abends abgehört.',
      'Natürlich leihe ich dir sehr gern meinen Beamer für deine Präsentation am Freitag aus! Du musst mir nur sagen, {{2}} du ihn genau brauchst, damit ich ihn rechtzeitig einpacken kann.',
      'Achte bitte darauf, dass du auch das passende HDMI-Kabel mitnimmst, {{3}} es bei älteren Laptops manchmal Verbindungsprobleme gibt. Wir können uns morgen Abend gegen 18 Uhr vor dem Sportzentrum treffen, {{4}} es dir zeitlich passt. Gib mir doch einfach eine kurze Rückmeldung {{5}}.',
    ],
    'Viele Grüße\nPhilipp',
    [
      {
        options: ['da', 'denn', 'während'],
        correctIndex: 0,
        explanation: 'Kausaler Nebensatz (Verb am Ende „saß“): „da“.',
      },
      {
        options: ['wann', 'ob', 'dass'],
        correctIndex: 0,
        explanation: 'Zeitliche Frage: „wann du ihn genau brauchst“.',
      },
      {
        options: ['weil', 'trotzdem', 'damit'],
        correctIndex: 0,
        explanation: 'Begründung: „weil es ... Verbindungsprobleme gibt“.',
      },
      {
        options: ['falls', 'obwohl', 'bevor'],
        correctIndex: 0,
        explanation: 'Bedingung: „falls es dir zeitlich passt“.',
      },
      {
        options: ['dazu', 'darüber', 'damit'],
        correctIndex: 0,
        explanation: '„eine Rückmeldung dazu geben“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-maria-lieber-timur',
    'Liebe Maria, Lieber Timur',
    'Liebe Maria, lieber Timur,',
    [
      'was für eine wunderbare Überraschung! Ich habe mich unheimlich gefreut, als ich gestern eure Einladung zu eurer Hochzeit im August aus dem Briefkasten {{1}} habe.',
      'Selbstverständlich werde ich diesen besonderen Tag gemeinsam mit euch feiern. Da ich aus München anreise, wollte ich mich rechtzeitig erkundigen, {{2}} ihr ein bestimmtes Hotel empfehlen könnt, in dem auch andere Gäste {{3}} sind.',
      'Außerdem würde ich gern wissen, ob es eine Geschenkeliste gibt {{4}} ob ihr euch eher über einen Zuschuss für eure Hochzeitsreise freut. Ich wünsche euch viel Freude bei den restlichen {{5}}.',
    ],
    'Alles Gute und bis bald\nEure Claudia',
    [
      {
        options: ['geholt', 'bekommen', 'gezogen'],
        correctIndex: 0,
        explanation: 'Post aus dem Briefkasten holen: „geholt habe“.',
      },
      {
        options: ['ob', 'dass', 'welches'],
        correctIndex: 0,
        explanation: 'Indirekte Ja/Nein-Frage nach „sich erkundigen“: „ob“.',
      },
      {
        options: ['untergebracht', 'aufgenommen', 'angemeldet'],
        correctIndex: 0,
        explanation: 'Zustandspassiv für Hotelgäste: „untergebracht sind“.',
      },
      {
        options: ['oder', 'sondern', 'noch'],
        correctIndex: 0,
        explanation: 'Zwei indirekte Fragen als Alternative: „ob ... oder ob ...“.',
      },
      {
        options: ['Vorbereitungen', 'Voraussetzungen', 'Vorstellungen'],
        correctIndex: 0,
        explanation: 'Hochzeitsplanung: „bei den restlichen Vorbereitungen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-vanessa',
    'Liebe Vanessa',
    'Liebe Vanessa,',
    [
      'vielen Dank für die schnelle Zusendung des Entwurfs für unser Stadtteilfest-Plakat! Mir gefällt die Farbgebung richtig gut, {{1}} die Schriftart oben noch etwas größer sein könnte, damit man das Datum schon von Weitem liest.',
      'Ein Punkt ist mir allerdings noch aufgefallen: Unten in der Fußzeile steht noch die alte Adresse des Kulturvereins, {{2}} wir erst im März umgezogen sind. Könntest du die Hausnummer bitte noch auf 42 ändern, {{3}} das Plakat in den Druck geht?',
      'Ansonsten bin ich rundum begeistert von deiner Arbeit. Lass uns morgen kurz telefonieren, {{4}} die Druckerei noch Rückfragen zur Auflösung hat. Danke dir herzlich für deine {{5}}!',
    ],
    'Liebe Grüße\nSvenja',
    [
      {
        options: ['obwohl', 'denn', 'weil'],
        correctIndex: 0,
        explanation: 'Einräumung / Einschränkung: „obwohl die Schriftart noch größer sein könnte“.',
      },
      {
        options: ['obgleich', 'weil', 'da'],
        correctIndex: 0,
        explanation: 'Gegensatz („alte Adresse“ vs. „wir sind umgezogen“): „obgleich“ (= obwohl).',
      },
      {
        options: ['bevor', 'nachdem', 'seitdem'],
        correctIndex: 0,
        explanation: 'Vorzeitige Handlung vor dem Druck: „bevor“.',
      },
      {
        options: ['falls', 'damit', 'sodass'],
        correctIndex: 0,
        explanation: 'Eventualität / Bedingung: „falls die Druckerei Rückfragen hat“.',
      },
      {
        options: ['Mühe', 'Arbeiten', 'Hilfen'],
        correctIndex: 0,
        explanation: 'Höflicher Dank im Singular: „für deine Mühe“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-frau-goronsksa',
    'Frau Goronsksa',
    'Sehr geehrte Frau Goronsksa,',
    [
      'vielen Dank für Ihre Anfrage bezüglich des Fortbildungskurses „Projektmanagement für Führungskräfte“, der vom 14. bis 16. Oktober in unserem Seminarzentrum in Hannover {{1}}.',
      'Gern teilen wir Ihnen mit, {{2}} aktuell noch drei Plätze frei sind. Im Kurspreis von 490 Euro sind nicht nur sämtliche Seminarunterlagen, {{3}} auch die tägliche Verpflegung während der Pausen enthalten.',
      'Falls Ihr Arbeitgeber die Rechnung direkt begleichen möchte, geben Sie bei der Online-Anmeldung bitte die entsprechende Rechnungsanschrift {{4}}. Bei einer Stornierung bis zwei Wochen vor Kursbeginn fallen für Sie {{5}} Gebühren an.',
    ],
    'Mit freundlichen Grüßen\nAkademie für Weiterbildung',
    [
      {
        options: ['stattfindet', 'angeboten', 'durchführt'],
        correctIndex: 0,
        explanation: 'Eine Veranstaltung findet statt: „stattfindet“.',
      },
      {
        options: ['dass', 'ob', 'wenn'],
        correctIndex: 0,
        explanation: 'Inhaltssatz nach „mitteilen“: „dass“.',
      },
      {
        options: ['sondern', 'aber', 'sowie'],
        correctIndex: 0,
        explanation: 'Zweiteiliger Konjunktor: „nicht nur ..., sondern auch ...“.',
      },
      {
        options: ['an', 'auf', 'ein'],
        correctIndex: 0,
        explanation: 'Trennbares Verb: „eine Adresse angeben“ -> „geben Sie ... an“.',
      },
      {
        options: ['keinerlei', 'nichts', 'ohne'],
        correctIndex: 0,
        explanation: 'Betonte Verneinung vor Plural-Substantiv: „keinerlei Gebühren“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-karin',
    'Liebe Karin',
    'Liebe Karin,',
    [
      'ich wollte mich noch einmal von Herzen für den schönen Nachmittag bei dir im Garten bedanken! Dein selbst gebackener Pflaumenkuchen war so lecker, {{1}} ich mir glatt das Rezept aufschreiben muss.',
      'Auf der Rückfahrt bin ich zum Glück in keinen Stau geraten, {{2}} ich schon kurz nach acht wieder zu Hause war. Meine Katzen haben mich natürlich sofort begrüßt, als wäre ich wochenlang {{3}} gewesen.',
      'Hast du eigentlich schon Pläne für die Herbstferien? Wenn du Lust hast, könnten wir endlich wieder einmal gemeinsam ein Wochenende an der Ostsee {{4}} – ein paar Tage frische Meeresluft würden uns beiden sicher gut {{5}}.',
    ],
    'Alles Liebe\nDeine Beate',
    [
      {
        options: ['dass', 'sodass', 'weil'],
        correctIndex: 0,
        explanation: 'Konsekutive Struktur „so lecker, dass ich ...“.',
      },
      {
        options: ['sodass', 'weil', 'damit'],
        correctIndex: 0,
        explanation: 'Folge: „sodass ich schon kurz nach acht wieder zu Hause war“.',
      },
      {
        options: ['verreist', 'verlassen', 'weggefahren'],
        correctIndex: 0,
        explanation: 'Zustandspassiv/-perfekt mit „sein“: „verreist gewesen“.',
      },
      {
        options: ['verbringen', 'verleben', 'bleiben'],
        correctIndex: 0,
        explanation: 'Zeit verbringen: „ein Wochenende verbringen“.',
      },
      {
        options: ['tun', 'machen', 'gehen'],
        correctIndex: 0,
        explanation: 'Feste Wendung: „jemandem guttun / gut tun“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-jutta',
    'Liebe Jutta',
    'Liebe Jutta,',
    [
      'stell dir vor, unsere Stadtbibliothek hat ab nächstem Monat komplett neue Öffnungszeiten und bietet jetzt auch am Sonntagvormittag ein Lesecafé {{1}}. Das finde ich großartig, {{2}} man unter der Woche nach der Arbeit oft kaum noch Zeit zum Stöbern hat.',
      'Gestern habe ich mir dort zwei spannende Romane ausgeliehen, {{3}} mir eine Kollegin wärmstens empfohlen hat. Einer davon handelt von einer Familie in den zwanziger Jahren, {{4}} Leben sich durch eine unerwartete Erbschaft völlig verändert.',
      'Wenn ich mit dem Buch fertig bin, leihe ich es dir natürlich gern aus, {{5}} du auch etwas für deinen Urlaub zum Lesen hast.',
    ],
    'Viele Grüße\nSusanne',
    [
      {
        options: ['an', 'auf', 'mit'],
        correctIndex: 0,
        explanation: 'Trennbares Verb: „anbieten“ -> „bietet ... an“.',
      },
      {
        options: ['da', 'obwohl', 'während'],
        correctIndex: 0,
        explanation: 'Begründung: „da man unter der Woche kaum Zeit hat“.',
      },
      {
        options: ['die', 'denen', 'welche'],
        correctIndex: 0,
        explanation: 'Relativpronomen Akkusativ Plural („zwei Romane“): „die“.',
      },
      {
        options: ['deren', 'dessen', 'ihrer'],
        correctIndex: 0,
        explanation: 'Relativpronomen Genitiv Femininum („eine Familie“): „deren Leben“.',
      },
      {
        options: ['damit', 'um', 'weil'],
        correctIndex: 0,
        explanation: 'Finalsatz mit Subjektwechsel: „damit du auch etwas ... hast“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-meike',
    'Liebe Meike',
    'Liebe Meike,',
    [
      'herzlichen Glückwunsch zum bestandenen Führerschein! Ich habe überhaupt nicht daran gezweifelt, {{1}} du die praktische Prüfung gleich beim ersten Versuch meisterst.',
      'Gerade in unserer ländlichen Gegend bist du jetzt endlich nicht mehr auf die wenigen Busverbindungen angewiesen, {{2}} kannst spontan zu Freunden oder zum Sport fahren. Wenn du dich anfangs auf der Autobahn noch etwas unsicher {{3}}, können wir am Wochenende gern gemeinsam eine kleine Übungsrunde drehen.',
      'Schreib mir doch kurz, {{4}} du am Samstagvormittag Zeit hast. Ich bringe auch gleich einen kleinen Glücksbringer für dein Auto {{5}}!',
    ],
    'Bis bald\nDeine Lena',
    [
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: '„daran zweifeln, dass ...“.',
      },
      {
        options: ['sondern', 'aber', 'denn'],
        correctIndex: 0,
        explanation: '„nicht mehr auf Busse angewiesen, sondern kannst ...“.',
      },
      {
        options: ['fühlst', 'merkst', 'glaubst'],
        correctIndex: 0,
        explanation: 'Reflexives Verb: „sich unsicher fühlen“.',
      },
      {
        options: ['ob', 'wann', 'dass'],
        correctIndex: 0,
        explanation: 'Indirekte Ja/Nein-Frage: „ob du am Samstagvormittag Zeit hast“.',
      },
      {
        options: ['mit', 'bei', 'hin'],
        correctIndex: 0,
        explanation: 'Trennbares Verb „mitbringen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-leon',
    'Liebe Leon',
    'Lieber Leon,',
    [
      'danke für deine rasche Nachricht wegen unseres gemeinsamen Kochabends nächste Woche! Ich freue mich schon sehr darauf, wieder einmal {{1}} alle anderen aus der WG in Ruhe zu kochen.',
      'Mir passt der Freitagabend deutlich besser als der Donnerstag, {{2}} ich am Freitag bereits um 15 Uhr Feierabend habe und noch in aller Ruhe auf dem Wochenmarkt einkaufen kann. Was hältst du davon, {{3}} wir diesmal selbst gemachte Pasta mit frischem Basilikumpesto zubereiten?',
      'Bring doch bitte deinen großen Topf mit, {{4}} unserer für fünf Portionen definitiv zu klein ist. Ich besorge unterdessen die Zutaten {{5}} das Dessert.',
    ],
    'Viele Grüße\nNils',
    [
      {
        options: ['für', 'mit', 'zu'],
        correctIndex: 0,
        explanation: 'Präposition mit Akkusativ („alle anderen“): „für alle anderen“.',
      },
      {
        options: ['weil', 'denn', 'obwohl'],
        correctIndex: 0,
        explanation: 'Nebensatz mit Verb am Ende („habe“): „weil“.',
      },
      {
        options: ['wenn', 'ob', 'dass'],
        correctIndex: 0,
        explanation: 'Vorschlag: „Was hältst du davon, wenn wir ...?“.',
      },
      {
        options: ['da', 'damit', 'obwohl'],
        correctIndex: 0,
        explanation: 'Begründung im Nebensatz: „da unserer ... zu klein ist“.',
      },
      {
        options: ['für', 'zu', 'auf'],
        correctIndex: 0,
        explanation: '„die Zutaten für das Dessert“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-clara',
    'Liebe Clara',
    'Liebe Clara,',
    [
      'wie geht es dir denn in deinem neuen Job bei der Werbeagentur? Du hattest mir beim letzten Telefonat erzählt, {{1}} du gleich in der ersten Woche ein spannendes Projekt für ein junges Start-up übernehmen solltest.',
      'Bei mir läuft das Praktikum im Architekturbüro ebenfalls sehr gut, {{2}} die Arbeitszeiten manchmal ziemlich lang sind. Zum Ausgleich gehe ich dreimal pro Woche joggen, {{3}} mir hilft, den Kopf nach dem Zeichnen wieder frei zu bekommen.',
      'Übrigens findet im Mai eine große Designmesse in Köln statt, für {{4}} ich zwei kostenlose Eintrittskarten gewonnen habe. Hättest du Lust, mich dorthin zu {{5}}?',
    ],
    'Herzliche Grüße\nMaja',
    [
      {
        options: ['dass', 'ob', 'wann'],
        correctIndex: 0,
        explanation: 'Indirekte Wiedergabe einer Aussage: „dass“.',
      },
      {
        options: ['obwohl', 'trotzdem', 'deshalb'],
        correctIndex: 0,
        explanation: 'Konzessiver Nebensatz: „obwohl die Arbeitszeiten lang sind“.',
      },
      {
        options: ['was', 'das', 'welches'],
        correctIndex: 0,
        explanation: 'Bezug auf einen ganzen Satz („dreimal pro Woche joggen gehen“): „was mir hilft“.',
      },
      {
        options: ['die', 'der', 'welche'],
        correctIndex: 0,
        explanation: '„für“ + Akkusativ Femininum („die Designmesse“): „für die“.',
      },
      {
        options: ['begleiten', 'besuchen', 'mitkommen'],
        correctIndex: 0,
        explanation: 'Jemanden wohin begleiten: „zu begleiten“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-lieber-thomas',
    'Lieber Thomas',
    'Lieber Thomas,',
    [
      'vielen Dank für die schnelle Reparatur unseres Druckers gestern Nachmittag! Ohne deine fachkundige Hilfe hätten wir die wichtigen Präsentationsmappen sicher nicht mehr rechtzeitig {{1}} können.',
      'Der Chef hat heute Morgen ausdrücklich gelobt, {{2}} reibungslos das gesamte Team in dieser hektischen Phase zusammengearbeitet hat. Als kleines Dankeschön möchten wir dich am Freitagmittag zum Essen in unser neues Bistro {{3}}.',
      'Sag mir doch kurz Bescheid, um {{4}} Uhr du eine Pause einlegen kannst, {{5}} wir einen Tisch im ruhigen Innenhof reservieren können.',
    ],
    'Beste Grüße\nAnja',
    [
      {
        options: ['ausdrucken', 'ausgedruckt', 'druckte'],
        correctIndex: 0,
        explanation: 'Nach Modalverb im Konjunktiv Plusquamperfekt: „hätten ... ausdrucken können“.',
      },
      {
        options: ['wie', 'dass', 'ob'],
        correctIndex: 0,
        explanation: 'Betonung der Art und Weise: „wie reibungslos ...“.',
      },
      {
        options: ['einladen', 'bitten', 'rufen'],
        correctIndex: 0,
        explanation: '„jemanden zum Essen einladen“.',
      },
      {
        options: ['wie viel', 'welche', 'wann'],
        correctIndex: 0,
        explanation: 'Feste Frageformel: „um wie viel Uhr“.',
      },
      {
        options: ['damit', 'um', 'weil'],
        correctIndex: 0,
        explanation: 'Finalsatz mit Subjektwechsel: „damit wir ... reservieren können“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-dr-moosberger',
    'Dr. Moosberger',
    'Sehr geehrter Herr Dr. Moosberger,',
    [
      'hiermit möchte ich mich fristgerecht für den diesjährigen Forschungspreis für Umwelttechnik bewerben, {{1}} Ausschreibung ich über das Informationsportal meiner Universität entdeckt habe.',
      'In meiner beigelegten Dissertation untersuche ich ein neuartiges Verfahren, {{2}} sich Mikroplastik bereits in kommunalen Kläranlagen zuverlässig herausfiltern lässt. Erste Feldversuche zeigen, {{3}} die Filterleistung im Vergleich zu bisherigen Systemen um mehr als dreißig Prozent steigt.',
      'Alle erforderlichen Gutachten sowie die Publikationsliste habe ich diesem Schreiben als PDF {{4}}. Für eventuelle Rückfragen stehe ich Ihnen jederzeit gern {{5}} Verfügung.',
    ],
    'Mit freundlichen Grüßen\nDr. Miriam Keller',
    [
      {
        options: ['dessen', 'deren', 'seine'],
        correctIndex: 0,
        explanation: '„der Forschungspreis“ (Maskulinum Genitiv): „dessen Ausschreibung“.',
      },
      {
        options: ['mit dem', 'durch das', 'mit der'],
        correctIndex: 0,
        explanation: '„ein Verfahren“ (Neutrum) + „mit“ im Dativ: „mit dem“.',
      },
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: 'Feststellung nach „zeigen“: „dass“.',
      },
      {
        options: ['beigefügt', 'hinzugefügt', 'angehängt'],
        correctIndex: 0,
        explanation: 'Formeller Briefstil: „einem Schreiben beifügen“ -> „beigefügt“.',
      },
      {
        options: ['zur', 'in', 'auf'],
        correctIndex: 0,
        explanation: 'Feste Wendung: „zur Verfügung stehen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-lina-florian',
    'Lina & Florian',
    'Liebe Lina, lieber Florian,',
    [
      'ihr habt mir erzählt, {{1}} ihr euren Sommerurlaub dieses Jahr erstmals mit dem Zug in Norditalien verbringen möchtet. Da ich diese Strecke erst vor wenigen Wochen selbst gefahren bin, wollte ich euch noch ein paar praktische Tipps {{2}}.',
      'Besonders empfehlenswert ist die frühe Verbindung über Innsbruck, {{3}} ihr unterwegs atemberaubende Blicke auf die Alpen habt und ohne Umsteigen direkt bis Verona durchfahren könnt. Bucht die Sitzplätze am besten schon jetzt, {{4}} die Züge im Juli schnell ausgebucht sind.',
      'Wenn ihr noch Empfehlungen für günstige Restaurants in Verona braucht, meldet euch einfach kurz {{5}} mir!',
    ],
    'Gute Reise und liebe Grüße\nStefan',
    [
      {
        options: ['dass', 'ob', 'wann'],
        correctIndex: 0,
        explanation: 'Indirekte Aussage: „dass ihr ... verbringen möchtet“.',
      },
      {
        options: ['mitgeben', 'mitnehmen', 'abgeben'],
        correctIndex: 0,
        explanation: 'Jemandem Tipps oder Ratschläge „mitgeben“.',
      },
      {
        options: ['da', 'obwohl', 'sofern'],
        correctIndex: 0,
        explanation: 'Begründung im Nebensatz: „da ihr unterwegs ... habt“.',
      },
      {
        options: ['weil', 'damit', 'obwohl'],
        correctIndex: 0,
        explanation: 'Begründung: „weil die Züge schnell ausgebucht sind“.',
      },
      {
        options: ['bei', 'zu', 'mit'],
        correctIndex: 0,
        explanation: '„sich bei jemandem melden“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-agnieszka',
    'Liebe Agnieszka',
    'Liebe Agnieszka,',
    [
      'ich freue mich riesig, {{1}} wir endlich wieder einen gemeinsamen Termin für unser Sprachtandem gefunden haben! Seit deinem Umzug nach Leipzig haben wir uns ja schon fast drei Monate nicht mehr persönlich {{2}}.',
      'Am Mittwoch nach der Arbeit treffe ich dich wie besprochen um 17:30 Uhr im Café am Marktplatz. Ich bringe den Artikel über digitale Bildung mit, {{3}} wir beim letzten Mal schon sprechen wollten.',
      'Falls sich deine Bahn verspäten {{4}}, schreib mir einfach schnell eine kurze Nachricht, {{5}} ich mir schon mal einen Tee bestellen kann. Bis übermorgen!',
    ],
    'Herzliche Grüße\nDeine Laura',
    [
      {
        options: ['dass', 'weil', 'ob'],
        correctIndex: 0,
        explanation: '„sich freuen, dass ...“.',
      },
      {
        options: ['gesehen', 'getroffen', 'besucht'],
        correctIndex: 0,
        explanation: '„sich persönlich gesehen haben“ (oder „getroffen“; „gesehen“ ist Standard mit „uns“).',
      },
      {
        options: ['über den', 'über das', 'über die'],
        correctIndex: 0,
        explanation: '„sprechen über“ + Akkusativ Maskulinum („der Artikel“): „über den“.',
      },
      {
        options: ['sollte', 'wird', 'muss'],
        correctIndex: 0,
        explanation: 'Eventualität im Bedingungssatz: „Falls sich ... verspäten sollte“.',
      },
      {
        options: ['damit', 'um', 'weil'],
        correctIndex: 0,
        explanation: 'Finalsatz mit Subjektwechsel: „damit ich mir ... bestellen kann“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-jens',
    'Jens',
    'Lieber Jens,',
    [
      'wie gestern im Büro kurz besprochen, schicke ich dir hiermit die vorläufige Tagesordnung für unser Projektmeeting am kommenden Montag. Bitte sieh dir besonders Punkt drei genau an, {{1}} wir die Zeitplanung mit der IT-Abteilung noch einmal abstimmen müssen.',
      'Falls du noch weitere Themen ergänzen möchtest, trage sie bitte bis Freitagmittag in das gemeinsame Dokument {{2}}. Je früher alle Beiträge vorliegen, {{3}} strukturierter können wir die Sitzung durchführen.',
      'Herr Wagner hat übrigens mitgeteilt, {{4}} er wegen eines Kundentermins erst zehn Minuten später dazukommt. Vielen Dank im Voraus {{5}} deine Unterstützung!',
    ],
    'Beste Grüße\nSandra',
    [
      {
        options: ['da', 'obwohl', 'sodass'],
        correctIndex: 0,
        explanation: 'Begründung im Nebensatz: „da wir die Zeitplanung abstimmen müssen“.',
      },
      {
        options: ['ein', 'auf', 'an'],
        correctIndex: 0,
        explanation: 'Trennbares Verb: „etwas in ein Dokument eintragen“ -> „trage ... ein“.',
      },
      {
        options: ['desto', 'als', 'so'],
        correctIndex: 0,
        explanation: 'Proportionalsatz: „Je früher ..., desto strukturierter ...“.',
      },
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: 'Indirekte Mitteilung: „dass er zehn Minuten später dazukommt“.',
      },
      {
        options: ['für', 'über', 'auf'],
        correctIndex: 0,
        explanation: '„Vielen Dank für deine Unterstützung“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-frau-melchior',
    'Frau Melchior',
    'Sehr geehrte Frau Melchior,',
    [
      'vielen Dank für die Übersendung Ihres Angebots über die Neugestaltung unserer Firmenwebsite. Ihre Entwürfe haben uns in der Geschäftsleitung sowohl optisch {{1}} auch technisch ausgesprochen gut gefallen.',
      'Bevor wir den Vertrag endgültig unterzeichnen, möchten wir jedoch gern klären, {{2}} eine Schulung unserer Mitarbeiter zur eigenständigen Pflege der Texte im Pauschalpreis inbegriffen ist. Zudem legen wir großen Wert darauf, dass die Seite auf mobilen Geräten ebenso schnell geladen {{3}} wie auf Desktop-Computern.',
      'Über einen kurzen Terminvorschlag für ein abschließendes Gespräch in der nächsten Woche {{4}} wir uns sehr freuen. Bis dahin verbleiben wir {{5}} freundlichen Grüßen.',
    ],
    'Ihr Team der Berger Logistik GmbH',
    [
      {
        options: ['als', 'wie', 'sondern'],
        correctIndex: 0,
        explanation: 'Zweiteilige Verbindung: „sowohl ... als auch ...“.',
      },
      {
        options: ['ob', 'dass', 'wann'],
        correctIndex: 0,
        explanation: 'Indirekte Frage nach „klären“: „ob“.',
      },
      {
        options: ['wird', 'werden', 'ist'],
        correctIndex: 0,
        explanation: 'Vorgangspassiv Präsens Singular („die Seite“): „geladen wird“.',
      },
      {
        options: ['würden', 'werden', 'möchten'],
        correctIndex: 0,
        explanation: 'Höflicher Konjunktiv II Plural: „würden wir uns sehr freuen“.',
      },
      {
        options: ['mit', 'in', 'bei'],
        correctIndex: 0,
        explanation: 'Feste Briefschlussformel: „verbleiben wir mit freundlichen Grüßen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-herr-wensel',
    'Herr Wensel',
    'Sehr geehrter Herr Wensel,',
    [
      'ich schreibe Ihnen im Namen der Hausgemeinschaft in der Gartenstraße 14, {{1}} uns in den vergangenen Wochen wiederholt aufgefallen ist, dass die Beleuchtung im Treppenhaus im dritten Obergeschoss defekt ist.',
      'Da die Tage im Herbst nun deutlich kürzer werden, stellt die dunkle Treppe insbesondere für ältere Bewohnerinnen und Bewohner ein erhebliches Unfallrisiko {{2}}. Bereits vor zehn Tagen hatte ich telefonisch auf Ihren Anrufbeantworter gesprochen, leider jedoch bisher keine Rückmeldung {{3}}.',
      'Wir bitten Sie daher höflich, einen Elektriker zu beauftragen, {{4}} der Schaden noch in dieser Woche behoben werden kann. Vielen Dank {{5}} Ihre rasche Erledigung.',
    ],
    'Mit freundlichen Grüßen\nPeter Hartmann',
    [
      {
        options: ['weil', 'obwohl', 'damit'],
        correctIndex: 0,
        explanation: 'Begründung im Nebensatz: „weil uns aufgefallen ist ...“.',
      },
      {
        options: ['dar', 'an', 'vor'],
        correctIndex: 0,
        explanation: 'Trennbares Verb „darstellen“: „stellt ein Unfallrisiko dar“.',
      },
      {
        options: ['erhalten', 'gegeben', 'gemacht'],
        correctIndex: 0,
        explanation: '„eine Rückmeldung erhalten“.',
      },
      {
        options: ['damit', 'um', 'sodass'],
        correctIndex: 0,
        explanation: 'Zweck/Absicht mit Subjektwechsel: „damit der Schaden behoben werden kann“.',
      },
      {
        options: ['für', 'über', 'auf'],
        correctIndex: 0,
        explanation: '„Vielen Dank für Ihre rasche Erledigung“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-anna',
    'Liebe Anna',
    'Liebe Anna,',
    [
      'ich hoffe, bei dir ist alles bestens! Stell dir vor, ich habe gestern beim Aufräumen meines Dachbodens ein altes Fotoalbum gefunden, {{1}} Bilder von unserer gemeinsamen Klassenfahrt nach Wien vor zehn Jahren enthält.',
      'Als ich mir die Aufnahmen angesehen habe, musste ich unwillkürlich lachen – weißt du noch, {{2}} wir damals im strömenden Regen durch den Prater gelaufen sind, weil wir unsere Schirme im Hotel vergessen hatten?',
      'Wenn du am Sonntag noch nichts vorhast, komm doch einfach nachmittags auf Kaffee und Kuchen vorbei, {{3}} wir gemeinsam in Erinnerungen schwelgen können. Du darfst natürlich auch deinen Freund mitbringen, {{4}} er Zeit und Lust hat. Ich würde mich sehr {{5}} freuen!',
    ],
    'Alles Liebe\nDeine Sophie',
    [
      {
        options: ['das', 'die', 'welcher'],
        correctIndex: 0,
        explanation: 'Relativpronomen Nominativ Neutrum („das Fotoalbum“): „das“.',
      },
      {
        options: ['wie', 'dass', 'ob'],
        correctIndex: 0,
        explanation: 'Erinnerung an Art und Ablauf: „weißt du noch, wie wir ...?“.',
      },
      {
        options: ['damit', 'um', 'sodass'],
        correctIndex: 0,
        explanation: 'Finalsatz: „damit wir gemeinsam schwelgen können“.',
      },
      {
        options: ['sofern', 'obwohl', 'während'],
        correctIndex: 0,
        explanation: 'Bedingung: „sofern (= falls) er Zeit hat“.',
      },
      {
        options: ['darüber', 'dafür', 'daran'],
        correctIndex: 0,
        explanation: '„sich über etwas freuen“ -> „darüber“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebe-sandra',
    'Liebe Sandra',
    'Liebe Sandra,',
    [
      'danke für deine Nachricht! Natürlich helfe ich dir am kommenden Samstag gern beim Streichen deines Wohnzimmers, {{1}} ich vormittags zuerst noch schnell meine Eltern vom Bahnhof abholen muss.',
      'Spätestens um elf Uhr stehe ich dann aber mit Arbeitskleidung und einer großen Thermoskanne Kaffee vor deiner Tür. Hast du schon alle Farben und Abdeckfolien besorgt, {{2}} soll ich auf dem Weg noch etwas aus dem Baumarkt mitbringen?',
      'Übrigens hat sich auch Lukas gemeldet und gemeint, {{3}} er uns am Nachmittag beim Möbelrücken unterstützen könnte. So schaffen wir das Zimmer sicher an einem einzigen Tag, {{4}} wir den Sonntag komplett entspannt genießen können. Ich freue mich schon {{5}} unser gemeinsames Projekt!',
    ],
    'Bis Samstag\nDein Daniel',
    [
      {
        options: ['auch wenn', 'sodass', 'damit'],
        correctIndex: 0,
        explanation: 'Einräumung/Bedingung: „auch wenn ich ... abholen muss“.',
      },
      {
        options: ['oder', 'sondern', 'aber'],
        correctIndex: 0,
        explanation: 'Entscheidungsalternative: „..., oder soll ich ...?“.',
      },
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: 'Wiedergabe einer Aussage nach „gemeint“: „dass“.',
      },
      {
        options: ['sodass', 'obwohl', 'bevor'],
        correctIndex: 0,
        explanation: 'Folge: „sodass wir den Sonntag genießen können“.',
      },
      {
        options: ['auf', 'über', 'für'],
        correctIndex: 0,
        explanation: 'Vorfreude auf etwas Künftiges: „sich auf etwas freuen“.',
      },
    ]
  ),
  makeB2Sb1(
    'b2-sb1-liebes-julian-moadal',
    'Liebes Julian - المعدل',
    'Lieber Julian,',
    [
      'es tut mir wirklich leid, dass ich auf deine letzte E-Mail erst so spät antworte, {{1}} mein Computer leider eine Woche lang in der Reparatur war. Alle meine Entwürfe waren plötzlich blockiert, {{2}} ich mich kaum um meine privaten Nachrichten kümmern konnte.',
      'Umso mehr freue ich mich über deinen Vorschlag, im Herbst eine gemeinsame Sprachreise nach Spanien zu unternehmen. Ich habe bereits zwei Schulen in Valencia verglichen, {{3}} Intensivkurse am Vormittag mit kulturellen Ausflügen am Nachmittag kombinieren.',
      'Meiner Meinung nach wäre Oktober ideal, {{4}} die Temperaturen dort dann angenehm mild sind und die Strände nicht mehr so überfüllt sind. Schreib mir bald, {{5}} Termin dir am besten passt!',
    ],
    'Herzliche Grüße\nDein Timo',
    [
      {
        options: ['weil', 'denn', 'obwohl'],
        correctIndex: 0,
        explanation: 'Nebensatz mit Verb am Ende („war“): „weil“.',
      },
      {
        options: ['weshalb', 'obgleich', 'während'],
        correctIndex: 0,
        explanation: 'Folge im Nebensatz: „weshalb ich mich kaum kümmern konnte“.',
      },
      {
        options: ['die', 'denen', 'welche'],
        correctIndex: 0,
        explanation: 'Relativpronomen Nominativ Plural („zwei Schulen“): „die“.',
      },
      {
        options: ['da', 'damit', 'sodass'],
        correctIndex: 0,
        explanation: 'Begründung im Nebensatz: „da die Temperaturen ... mild sind“.',
      },
      {
        options: ['welcher', 'welche', 'welches'],
        correctIndex: 0,
        explanation: 'Nominativ Maskulinum („der Termin“): „welcher Termin“.',
      },
    ]
  ),
];
