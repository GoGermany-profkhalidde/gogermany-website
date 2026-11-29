import { TelcSimExamSet } from '../../types/telcSimulator';

export const TELC_B2_MODEL_TEST_1: TelcSimExamSet = {
  id: 'telc-b2-modelltest-1',
  title: 'telc Deutsch B2 – Modelltest 1 (Komplett)',
  subtitle:
    'Komplette Original-Prüfung: Leseverstehen (Teile 1–3 inkl. Info-Texte A–L), Sprachbausteine (Teile 1–2) & Schriftlicher Ausdruck (45 Punkte) inkl. Musterlösungen',
  level: 'B2',
  durationMinutes: 90,
  isBuiltIn: true,
  lv1: {
    instruction:
      'Lesen Sie zuerst die zehn Überschriften. Lesen Sie dann die fünf Texte und entscheiden Sie, welcher Text (1–5) am besten zu welcher Überschrift (A–J) passt. Sie dürfen jede Überschrift nur einmal verwenden.',
    headings: [
      { letter: 'A', text: 'Spitzensportler verdienen heute zu viel Geld' },
      { letter: 'B', text: 'Regelmäßige Bewegung schützt nicht nur vor Herzkrankheiten' },
      { letter: 'C', text: 'Nachwuchsforscher entwickeln innovative Lösungen für den Alltag' },
      { letter: 'D', text: 'Warum immer mehr Restaurants auf Roboter im Service setzen' },
      { letter: 'E', text: 'Sportvereine klagen über sinkende Mitgliederzahlen bei Jugendlichen' },
      { letter: 'F', text: 'Studien zeigen: Körperliche Aktivität stärkt auch das Gedächtnis' },
      { letter: 'G', text: 'Schülerwettbewerb weckt Begeisterung für Naturwissenschaften' },
      { letter: 'H', text: 'Gastronomie sucht dringend Aushilfen für die Sommersaison' },
      { letter: 'I', text: 'Ausdauersport kann bei falschem Training der Gesundheit schaden' },
      { letter: 'J', text: 'Junge Kellner berichten über bessere Arbeitsbedingungen in Cafés' },
    ],
    texts: [
      {
        id: 1,
        text: 'Dass Joggen, Radfahren oder Schwimmen gut für das Herz-Kreislauf-System sind, ist längst bekannt. Doch neuere neurologische Untersuchungen belegen, dass Ausdauertraining weit mehr bewirkt: Schon dreimal wöchentlich 30 Minuten zügige Bewegung fördern die Durchblutung im Gehirn und regen die Bildung neuer Nervenzellen an. Besonders bei älteren Menschen sowie bei Studierenden in Prüfungsphasen lässt sich dadurch die Konzentrationsfähigkeit messbar steigern.',
        correctHeading: 'F',
        explanation:
          'Es geht um neurologische Studien und bessere Durchblutung/Konzentration im Gehirn – das entspricht präzise Überschrift F.',
      },
      {
        id: 2,
        text: 'Jedes Jahr präsentieren tausende Schülerinnen, Schüler und Auszubildende ihre eigenen Projekte vor einer Fachjury. Ob umweltfreundliche Verpackungen aus Algen, intelligente Bewässerungssysteme für Balkonpflanzen oder Software zur Erkennung von Pflanzenkrankheiten – die Ideen der jungen Tüftler überraschen oft selbst erfahrene Ingenieure. Ziel des Wettbewerbs ist es, Talente frühzeitig zu fördern und ihnen den Weg in Forschung und Technik zu ebnen.',
        correctHeading: 'C',
        explanation:
          'Junge Teilnehmer entwickeln alltagstaugliche Erfindungen wie Algen-Verpackungen und Bewässerungssysteme – genau Überschrift C.',
      },
      {
        id: 3,
        text: 'Viele Freizeitsportler starten im Frühjahr voller Ehrgeiz in die Laufsaison, ohne auf die Signale ihres Körpers zu achten. Sportmediziner warnen jedoch davor, das Trainingspensum zu schnell zu steigern. Wer ohne ausreichende Regenerationspausen trainiert, riskiert nicht nur schmerzhafte Überlastungen der Sehnen und Gelenke, sondern schwächt vorübergehend sogar sein Immunsystem.',
        correctHeading: 'I',
        explanation:
          'Zu schnelles Training ohne Regenerationspausen schadet Sehnen, Gelenken und dem Immunsystem – exakt Überschrift I.',
      },
      {
        id: 4,
        text: 'Während sich viele junge Menschen für Informatik oder Wirtschaft interessieren, fehlt es zahlreichen technischen Betrieben an Nachwuchs. Um das zu ändern, öffnen Labore und Hochschulen im Rahmen landesweiter Projekttage ihre Türen. Jugendliche dürfen dort selbst Experimente durchführen, mit Forschenden diskutieren und erleben, wie spannend Chemie und Physik außerhalb des Schulbuchs sein können.',
        correctHeading: 'G',
        explanation:
          'Projekttage und eigene Experimente sollen bei Jugendlichen Begeisterung für Chemie und Physik wecken – passend zu Überschrift G.',
      },
      {
        id: 5,
        text: 'Mit Beginn der warmen Monate füllen sich die Straßencafés und Biergärten wieder bis auf den letzten Platz. Für viele Wirte wird der Besucherandrang allerdings zum Problem, da im Servicebereich weiterhin zahlreiches Personal fehlt. Deshalb bieten immer mehr Betriebe flexible Schichtmodelle und übertarifliche Stundenlöhne an, um Studierende und Saisonkräfte für die Arbeit am Gast zu gewinnen.',
        correctHeading: 'H',
        explanation:
          'Cafés und Biergärten suchen wegen Personalmangels dringend Studierende und Saisonkräfte für den Sommer – genau Überschrift H.',
      },
    ],
  },
  lv2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welche Lösung (a, b oder c) jeweils richtig ist.',
    title: 'Arbeiten im Wandel: Wie künstliche Intelligenz den Büroalltag verändert',
    subtitle: 'Digitalisierung, neue Anforderungen und Datenschutz in deutschen Unternehmen',
    paragraphs: [
      'In vielen deutschen Unternehmen gehört künstliche Intelligenz inzwischen zum Arbeitsalltag wie früher das Faxgerät oder die erste E-Mail-Software. Ob beim Sortieren von Kundenanfragen, beim Übersetzen internationaler Verträge oder bei der Auswertung großer Datenmengen – digitale Assistenten übernehmen zunehmend zeitaufwendige Routineaufgaben. Befürchtungen, dass dadurch massenhaft Büroarbeitsplätze verschwinden würden, haben sich bisher jedoch nicht bestätigt. Arbeitsmarktforscher beobachten vielmehr eine Verschiebung der Tätigkeiten: Während einfache Verwaltungsschritte automatisiert werden, wächst der Bedarf an Fachkräften, die Ergebnisse kritisch prüfen, kreative Lösungen entwickeln und direkt mit Kunden kommunizieren können.',
      'Gleichzeitig stehen viele mittelständische Betriebe vor einer großen Herausforderung. Oft fehlt den Mitarbeitenden noch das nötige Wissen, um neue Software sicher und effizient anzuwenden. Werden Beschäftigte ohne ausreichende Schulung mit komplexen Programmen konfrontiert, führt dies nicht zu höherer Produktivität, sondern zu Überforderung und Fehlern. Erfolgreiche Firmen investieren daher nicht nur in moderne Technik, sondern vor allem in regelmäßige Weiterbildungen. Experten betonen zudem, dass klare Regeln zum Datenschutz unverzichtbar sind, damit vertrauliche Firmendaten nicht unkontrolliert in öffentliche Systeme gelangen.',
    ],
    questions: [
      {
        id: 6,
        numberLabel: '6',
        question: 'Was hat sich laut Arbeitsmarktforschern durch künstliche Intelligenz verändert?',
        options: {
          a: 'Die Gesamtzahl der Büroarbeitsplätze ist stark gesunken.',
          b: 'Bestimmte Aufgabenbereiche und Anforderungen an Mitarbeiter haben sich verlagert.',
          c: 'Kundenkontakte werden inzwischen vollständig von Programmen übernommen.',
        },
        correctOption: 'b',
        explanation:
          'Im Text heißt es: „Arbeitsmarktforscher beobachten vielmehr eine Verschiebung der Tätigkeiten“ statt eines massenhaften Wegfalls von Arbeitsplätzen.',
      },
      {
        id: 7,
        numberLabel: '7',
        question: 'Welche Fähigkeiten werden laut Text für Beschäftigte immer wichtiger?',
        options: {
          a: 'Das schnelle Bedienen von Faxgeräten und klassischer Bürosoftware.',
          b: 'Die selbstständige Programmierung eigener Datenbanken.',
          c: 'Kritisches Denken, Kreativität und persönliche Kommunikation.',
        },
        correctOption: 'c',
        explanation:
          'Laut Text wächst der Bedarf an Fachkräften, „die Ergebnisse kritisch prüfen, kreative Lösungen entwickeln und direkt mit Kunden kommunizieren können“.',
      },
      {
        id: 8,
        numberLabel: '8',
        question: 'Welches Problem tritt in vielen mittelständischen Unternehmen auf?',
        options: {
          a: 'Die Mitarbeiter erhalten oft zu wenig Training für die neuen Programme.',
          b: 'Moderne Software ist für kleinere Firmen grundsätzlich unbezahlbar.',
          c: 'Die Beschäftigten lehnen technische Neuerungen komplett ab.',
        },
        correctOption: 'a',
        explanation:
          'Im zweiten Abschnitt wird erklärt, dass Mitarbeitenden oft noch das nötige Wissen fehlt und sie ohne ausreichende Schulung mit komplexen Programmen konfrontiert werden.',
      },
      {
        id: 9,
        numberLabel: '9',
        question: 'Wozu führt der Einsatz neuer Software ohne passende Einarbeitung?',
        options: {
          a: 'Zu sofortigen Kosteneinsparungen im Betrieb.',
          b: 'Zu Stress und fehlerhaften Arbeitsergebnissen.',
          c: 'Zu kürzeren Arbeitszeiten für das gesamte Team.',
        },
        correctOption: 'b',
        explanation:
          'Der Text sagt ausdrücklich: „führt dies nicht zu höherer Produktivität, sondern zu Überforderung und Fehlern“.',
      },
      {
        id: 10,
        numberLabel: '10',
        question: 'Warum sind laut Experten klare Vorschriften beim Einsatz von KI nötig?',
        options: {
          a: 'Damit alle Mitarbeiter dieselben Passwörter verwenden.',
          b: 'Um sensible Unternehmensinformationen vor Missbrauch zu schützen.',
          c: 'Damit öffentliche Behörden leichter auf Firmendaten zugreifen können.',
        },
        correctOption: 'b',
        explanation:
          'Experten betonen klare Datenschutzregeln, „damit vertrauliche Firmendaten nicht unkontrolliert in öffentliche Systeme gelangen“.',
      },
    ],
  },
  lv3: {
    instruction:
      'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Info-Texte (A–L). Welcher Info-Text passt zu welcher Situation? Sie können jeden Info-Text nur einmal verwenden. Manchmal gibt es keine Lösung. Markieren Sie dann X.',
    ads: [
      {
        letter: 'A',
        title: 'Rad-Doktor Mobil',
        content:
          'Platten Reifen oder kaputte Bremsen? Unsere mobile Fahrradwerkstatt kommt direkt zu Ihnen nach Hause oder ins Büro und repariert Ihr Rad vor Ort. Termine unter 0172-884412.',
      },
      {
        letter: 'B',
        title: 'Ferienjob im Sommercamp',
        content:
          'Wir suchen engagierte Studierende (ab 18 J.) für die Betreuung von Kindergruppen im Juli und August. Faire Bezahlung und Verpflegung inklusive!',
      },
      {
        letter: 'C',
        title: 'Familien-Entdeckertour im Stadtwald',
        content:
          'Jeden Samstag um 10 Uhr führt Förster Weber Eltern und Kinder auf spannenden Pfaden durch den Wald. Tierspuren lesen und Pflanzen bestimmen! Anmeldung erforderlich.',
      },
      {
        letter: 'D',
        title: 'Zentrum für Beruf & Zukunft',
        content:
          'Sie haben im Ausland studiert oder eine Ausbildung absolviert? Wir beraten Sie kostenfrei und individuell zu allen Schritten der offiziellen Zeugnisanerkennung.',
      },
      {
        letter: 'E',
        title: 'Sicher im Wasser – auch im Erwachsenenalter',
        content:
          'In unserem Sommer-Intensivkurs im Hallenbad Nord lernen erwachsene Anfänger ohne Zeitdruck die Grundlagen des Brust- und Rückenschwimmens.',
      },
      {
        letter: 'F',
        title: 'Backstube Abendakademie',
        content:
          'Duftendes Sauerteigbrot selbst gemacht! Immer donnerstags von 18:30 bis 21:30 Uhr zeigen wir Ihnen Schritt für Schritt, wie perfekte Krustenbrote gelingen.',
      },
      {
        letter: 'G',
        title: 'Bäckerei Müller sucht Verkäufer (m/w/d)',
        content:
          'Teilzeit für unsere Filiale am Hauptbahnhof. Erfahrung im Verkauf erwünscht, aber nicht Bedingung.',
      },
      {
        letter: 'H',
        title: 'Nachbarschaftshilfe Sonnenschein',
        content:
          'Viele Seniorinnen und Senioren schaffen den Wocheneinkauf nicht mehr allein. Wir suchen freiwillige Helferinnen und Helfer für Einkäufe und kleine Besorgungen.',
      },
      {
        letter: 'I',
        title: 'Fernbus-Spezial',
        content:
          'Täglich günstige Direktverbindungen von Frankfurt nach Berlin und Hamburg. Jetzt online buchen und 20 % Frühbucherrabatt sichern!',
      },
      {
        letter: 'J',
        title: 'Wohnungsauflösung wegen Umzug',
        content:
          'Gut erhaltener Kleiderschrank, Esstisch mit vier Stühlen und Bücherregal gegen Selbstabholung gratis abzugeben. Abholung am Samstag ab 14 Uhr.',
      },
      {
        letter: 'K',
        title: 'Stadtmuseum Kulturpunkt',
        content:
          'Entdecken Sie unsere Ausstellung zur Stadtgeschichte! Jeden Sonntag um 15 Uhr bieten wir einen Rundgang in leicht verständlicher Sprache für alle Interessierten an.',
      },
      {
        letter: 'L',
        title: 'Waldkindergarten Wiesengrund',
        content:
          'Wir haben ab September noch zwei Plätze für Kinder ab drei Jahren frei. Infoabend für Eltern am nächsten Mittwoch.',
      },
    ],
    situations: [
      {
        id: 11,
        numberLabel: '11',
        situation:
          'Ein Freund möchte am Wochenende gemeinsam mit seinen Kindern an einem geführten Waldspaziergang teilnehmen.',
        correctAd: 'C',
        explanation:
          'Info-Text C bietet jeden Samstag (Wochenende) eine geführte Familien-Entdeckertour für Eltern und Kinder im Stadtwald mit Förster Weber.',
      },
      {
        id: 12,
        numberLabel: '12',
        situation:
          'Ihre Nachbarin sucht einen Abendkurs, in dem sie lernen kann, wie man eigenes Brot backt.',
        correctAd: 'F',
        explanation:
          'Info-Text F („Backstube Abendakademie“) ist ein Abendkurs am Donnerstag (18:30–21:30 Uhr) zum eigenen Brotbacken.',
      },
      {
        id: 13,
        numberLabel: '13',
        situation:
          'Sie möchten Ihr altes Fahrrad reparieren lassen, können es aber nicht selbst in eine Werkstatt bringen.',
        correctAd: 'A',
        explanation:
          'Info-Text A („Rad-Doktor Mobil“) ist eine mobile Fahrradwerkstatt, die direkt nach Hause oder ins Büro kommt und vor Ort repariert.',
      },
      {
        id: 14,
        numberLabel: '14',
        situation:
          'Eine Bekannte sucht eine ehrenamtliche Tätigkeit, bei der sie älteren Menschen beim Einkaufen hilft.',
        correctAd: 'H',
        explanation:
          'Info-Text H („Nachbarschaftshilfe Sonnenschein“) sucht freiwillige Helferinnen und Helfer für Einkäufe von Seniorinnen und Senioren.',
      },
      {
        id: 15,
        numberLabel: '15',
        situation:
          'Sie planen eine Reise nach München und suchen eine günstige Mitfahrgelegenheit für Freitagabend.',
        correctAd: 'X',
        explanation:
          'Keine Anzeige passt: Text I bietet nur Fernbusse nach Berlin und Hamburg an, aber keine Mitfahrgelegenheit nach München. Daher ist X richtig.',
      },
      {
        id: 16,
        numberLabel: '16',
        situation:
          'Ein Kollege möchte sich beruflich verändern und sucht eine kostenlose Beratung zur Anerkennung seines ausländischen Abschlusses.',
        correctAd: 'D',
        explanation:
          'Info-Text D („Zentrum für Beruf & Zukunft“) berät kostenfrei und individuell zur offiziellen Zeugnisanerkennung ausländischer Abschlüsse.',
      },
      {
        id: 17,
        numberLabel: '17',
        situation:
          'Sie suchen für Ihre Wohnung gebrauchte Möbel, die kostenlos abgeholt werden können.',
        correctAd: 'J',
        explanation:
          'Info-Text J bietet wegen Wohnungsauflösung gut erhaltene gebrauchte Möbel gratis gegen Selbstabholung an.',
      },
      {
        id: 18,
        numberLabel: '18',
        situation:
          'Eine Studentin sucht für die Semesterferien eine bezahlte Tätigkeit im Bereich Kinderbetreuung.',
        correctAd: 'B',
        explanation:
          'Info-Text B sucht Studierende für einen bezahlten Ferienjob in der Kinderbetreuung im Juli und August.',
      },
      {
        id: 19,
        numberLabel: '19',
        situation:
          'Sie möchten am Sonntag ein Museum besuchen, das auch Führungen in einfacher Sprache anbietet.',
        correctAd: 'K',
        explanation:
          'Info-Text K („Stadtmuseum Kulturpunkt“) bietet jeden Sonntag um 15 Uhr einen Rundgang in leicht verständlicher Sprache an.',
      },
      {
        id: 20,
        numberLabel: '20',
        situation:
          'Ein Bekannter möchte im Sommer an einem Schwimmkurs speziell für Erwachsene teilnehmen.',
        correctAd: 'E',
        explanation:
          'Info-Text E bietet einen Sommer-Intensivkurs im Hallenbad Nord speziell für erwachsene Schwimmanfänger.',
      },
    ],
  },
  sb1: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke passt.',
    title: 'Bewerbung um eine Ausbildung zur Pflegefachkraft',
    textTemplate: `Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihre Anzeige in der Tageszeitung gelesen, {{1}} der Sie eine Ausbildung zur Pflegefachkraft anbieten. Da ich bereits seit einem Jahr ein Freiwilliges Soziales Jahr in einem Seniorenheim absolviere, bin ich mir sicher, {{2}} dieser Beruf genau meinen Fähigkeiten entspricht.

Zu meinen täglichen Aufgaben gehört es, die Bewohner bei der Körperpflege zu unterstützen {{3}} gemeinsam mit ihnen Freizeitaktivitäten zu gestalten. Besonders viel Freude bereitet mir der persönliche Kontakt zu älteren Menschen. {{4}} die Arbeit manchmal körperlich anstrengend ist, gehe ich jeden Tag sehr gern in die Einrichtung.

In meinem Heimatland habe ich bereits das Abitur abgelegt und {{5}} vergangenen Monat erfolgreich die B2-Prüfung in Deutsch bestanden. Ich bin zuverlässig, teamfähig und bereit, {{6}} Schichtdienst zu arbeiten.

Über eine Einladung zu einem persönlichen Vorstellungsgespräch würde ich mich sehr {{7}}. Sollten Sie vorab noch Fragen haben, stehe ich Ihnen selbstverständlich jederzeit telefonisch {{8}} Verfügung.

Anbei sende ich Ihnen meinen Lebenslauf {{9}} meine Zeugnisse in Kopie. Ich hoffe, {{10}} von Ihnen zu hören.

Mit freundlichen Grüßen
Youssef El Amrani`,
    gaps: [
      {
        id: 1,
        numberLabel: '21',
        options: { a: 'in', b: 'an', c: 'auf' },
        correctOption: 'a',
        explanation:
          'Es heißt „in einer Anzeige“ → Relativsatz mit Präposition: „in der Sie eine Ausbildung anbieten“.',
      },
      {
        id: 2,
        numberLabel: '22',
        options: { a: 'ob', b: 'dass', c: 'weil' },
        correctOption: 'b',
        explanation:
          'Nach „ich bin mir sicher, …“ folgt eine sichere Aussage mit der Konjunktion „dass“ (nicht „ob“).',
      },
      {
        id: 3,
        numberLabel: '23',
        options: { a: 'sondern', b: 'sowie', c: 'trotzdem' },
        correctOption: 'b',
        explanation:
          '„sowie“ verbindet hier zwei gleichwertige Aufgaben im formellen Bewerbungsstil (= und auch).',
      },
      {
        id: 4,
        numberLabel: '24',
        options: { a: 'Obwohl', b: 'Trotz', c: 'Während' },
        correctOption: 'a',
        explanation:
          'Konzessiver Nebensatz mit Verb am Ende („anstrengend ist“) erfordert „Obwohl“ („Trotz“ steht vor einem Nomen im Genitiv).',
      },
      {
        id: 5,
        numberLabel: '25',
        options: { a: 'im', b: 'am', c: 'zum' },
        correctOption: 'a',
        explanation:
          'Bei Monatsangaben steht die temporale Präposition „in + Dativ“ → „im vergangenen Monat“.',
      },
      {
        id: 6,
        numberLabel: '26',
        options: { a: 'für', b: 'im', c: 'bei' },
        correctOption: 'b',
        explanation:
          'Die feste berufliche Wendung lautet „im Schichtdienst arbeiten“.',
      },
      {
        id: 7,
        numberLabel: '27',
        options: { a: 'gefreut', b: 'freuen', c: 'freute' },
        correctOption: 'b',
        explanation:
          'Mit „würde“ steht am Satzende der Infinitiv: „würde ich mich sehr freuen“.',
      },
      {
        id: 8,
        numberLabel: '28',
        options: { a: 'in', b: 'zur', c: 'mit' },
        correctOption: 'b',
        explanation:
          'Feste Funktionsverbverbindung: „jemandem zur Verfügung stehen“.',
      },
      {
        id: 9,
        numberLabel: '29',
        options: { a: 'oder', b: 'sondern', c: 'sowie' },
        correctOption: 'c',
        explanation:
          'Aufzählung von Bewerbungsunterlagen im formellen Stil: „meinen Lebenslauf sowie meine Zeugnisse“.',
      },
      {
        id: 10,
        numberLabel: '30',
        options: { a: 'bald', b: 'schon', c: 'erst' },
        correctOption: 'a',
        explanation:
          'Standard-Schlussformel in Bewerbungen: „Ich hoffe, bald von Ihnen zu hören.“',
      },
    ],
  },
  sb2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Kasten (a–o) in die Lücken 31–40 passt. Sie können jedes Wort nur einmal verwenden. Fünf Wörter bleiben übrig.',
    title: 'Betreff: Anfrage bezüglich eines Deutsch-Intensivkurses',
    textTemplate: `Sehr geehrte Damen und Herren,

auf Ihrer Internetseite habe ich gelesen, dass Ihre Sprachschule ab dem kommenden Monat wieder Intensivkurse zur Vorbereitung auf die telc-B2-Prüfung anbietet. Da ich im Herbst eine Ausbildung in Deutschland beginnen möchte, wäre dieser Kurs für mich eine ideale {{1}}, meine Sprachkenntnisse gezielt zu verbessern.

Bevor ich mich verbindlich anmelde, benötige ich jedoch noch genauere {{2}} über den Ablauf des Unterrichts. Könnten Sie mir bitte mitteilen, wie hoch die monatliche {{3}} für den Kurs ist und ob die Lehrbücher bereits im Preis enthalten sind? Außerdem würde ich gern wissen, welche {{4}} ich für die Anmeldung einreichen muss.

Da ich bereits gute {{5}} auf dem Niveau B1 besitze, möchte ich fragen, ob vor Kursbeginn ein Einstufungstest stattfindet. Ein großer {{6}} Ihres Kurses besteht für mich darin, dass der Unterricht am Vormittag stattfindet und ich am Nachmittag noch genügend Zeit zum Lernen habe.

Ich wäre Ihnen sehr dankbar, wenn Sie mir möglichst bald antworten könnten, damit ich meine weitere Planung rechtzeitig treffen und eine endgültige {{7}} fällen kann. Falls es möglich ist, würde ich auch gern einen persönlichen {{8}} in Ihrem Sekretariat vereinbaren, um alle Details zu besprechen.

Vielen Dank im Voraus für Ihre Mühe und Ihr freundliches {{9}}. Aus diesem {{10}} freue ich mich auf eine baldige Rückmeldung.

Mit freundlichen Grüßen
Salma Bennani`,
    wordBank: [
      { letter: 'a', word: 'Angebot' },
      { letter: 'b', word: 'Auskunft' },
      { letter: 'c', word: 'Beschwerde' },
      { letter: 'd', word: 'Dauer' },
      { letter: 'e', word: 'Entscheidung' },
      { letter: 'f', word: 'Erfahrung' },
      { letter: 'g', word: 'Gebühr' },
      { letter: 'h', word: 'Gelegenheit' },
      { letter: 'i', word: 'Grund' },
      { letter: 'j', word: 'Kenntnisse' },
      { letter: 'k', word: 'Kosten' },
      { letter: 'l', word: 'Möglichkeit' },
      { letter: 'm', word: 'Termin' },
      { letter: 'n', word: 'Unterlagen' },
      { letter: 'o', word: 'Vorteil' },
    ],
    gaps: [
      {
        id: 1,
        numberLabel: '31',
        correctLetter: 'h',
        explanation:
          '„eine ideale Gelegenheit, … zu verbessern“ ist die idiomatische B2-Wendung für eine günstige Chance.',
      },
      {
        id: 2,
        numberLabel: '32',
        correctLetter: 'b',
        explanation:
          'Singular feminin nach „genauere … über den Ablauf“: „genauere Auskunft“.',
      },
      {
        id: 3,
        numberLabel: '33',
        correctLetter: 'g',
        explanation:
          'Wegen des femininen Artikels „die monatliche … ist“ (Singular) passt nur „Gebühr“ (nicht Plural „Kosten“).',
      },
      {
        id: 4,
        numberLabel: '34',
        correctLetter: 'n',
        explanation:
          'Feste Wendung im Verwaltungs- und Kurskontext: „Unterlagen für die Anmeldung einreichen“.',
      },
      {
        id: 5,
        numberLabel: '35',
        correctLetter: 'j',
        explanation:
          'Plural „gute … auf dem Niveau B1 besitzen“ → „gute Kenntnisse“.',
      },
      {
        id: 6,
        numberLabel: '36',
        correctLetter: 'o',
        explanation:
          'Maskulin Singular „Ein großer … besteht darin, dass …“ → „Vorteil“.',
      },
      {
        id: 7,
        numberLabel: '37',
        correctLetter: 'e',
        explanation:
          'Feste Funktionsverbverbindung: „eine endgültige Entscheidung fällen“.',
      },
      {
        id: 8,
        numberLabel: '38',
        correctLetter: 'm',
        explanation:
          'Feste Verbindung: „einen persönlichen Termin vereinbaren“.',
      },
      {
        id: 9,
        numberLabel: '39',
        correctLetter: 'a',
        explanation:
          'Neutrum Singular „Ihr freundliches …“ → „Angebot“.',
      },
      {
        id: 10,
        numberLabel: '40',
        correctLetter: 'i',
        explanation:
          'Feste Verweisformel: „Aus diesem Grund …“.',
      },
    ],
  },
  sa: {
    instruction:
      'Wählen Sie EINE der beiden Aufgaben (Thema 1: Beschwerde ODER Thema 2: Bitte um Information) und verfassen Sie einen formellen Brief bzw. eine formelle E-Mail (mindestens 150 Wörter). Gehen Sie auf alle vier Leitpunkte ein. Nach dem Absenden können Sie Ihren Text direkt mit einer offiziellen Musterlösung vergleichen.',
    durationMinutes: 30,
    maxPoints: 45,
    topics: [
      {
        id: 'A',
        category: 'Beschwerde (Thema 1)',
        title: 'Beschwerde über einen Sprachkurs',
        situation:
          'Sie haben vor vier Wochen einen kostenpflichtigen B2-Prüfungsvorbereitungskurs bei der Sprachschule „DialogPlus“ begonnen. Leider entspricht der Kurs in wichtigen Punkten nicht den Versprechungen in der Kursbroschüre.',
        sourceText:
          'Broschüre von „DialogPlus“: „Maximal 10 Teilnehmer pro Gruppe · Täglich 4 Unterrichtsstunden mit erfahrenen Prüfern · Kostenlose Modelltests und individuelle Schreibkorrektur · Moderne, ruhige Unterrichtsräume.“ — Realität: In Ihrer Gruppe sind 21 Personen, zweimal fiel der Unterricht ohne Ersatz aus und Ihre eingereichten Briefe wurden bisher nicht korrigiert.',
        bulletPoints: [
          'Erklären Sie, warum Sie schreiben, und schildern Sie die konkreten Mängel im Vergleich zur Broschüre.',
          'Beschreiben Sie, warum diese Situation für Ihre bevorstehende telc-B2-Prüfung problematisch ist.',
          'Nennen Sie klare Erwartungen bzw. Lösungsvorschläge (z. B. Gruppenwechsel, Nachholtermine oder Teilrückerstattung).',
          'Setzen Sie eine angemessene Frist für eine Antwort und nennen Sie mögliche Konsequenzen.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution: `Betreff: Beschwerde über den B2-Prüfungsvorbereitungskurs (Kursnummer B2-04)

Sehr geehrte Damen und Herren,

ich nehme seit vier Wochen an Ihrem B2-Prüfungsvorbereitungskurs teil, den ich aufgrund Ihrer ansprechenden Kursbroschüre gebucht und vollständig im Voraus bezahlt habe. Leider muss ich mich heute schriftlich bei Ihnen beschweren, da der Unterricht in mehreren wesentlichen Punkten nicht den vereinbarten Leistungen entspricht.

In Ihrer Werbung versprachen Sie kleine Lerngruppen mit maximal zehn Teilnehmenden sowie individuelle Schreibkorrekturen. Tatsächlich sitzen jedoch 21 Personen in einem zu kleinen Raum, sodass kaum Gelegenheit zum freien Sprechen bleibt. Darüber hinaus fiel der Unterricht bereits zweimal kurzfristig ohne Ersatztermin aus, und meine eingereichten Übungsbriefe wurden seit über zwei Wochen nicht korrigiert.

Da ich meine offizielle telc-B2-Prüfung bereits in sechs Wochen ablegen möchte, bin ich dringend auf eine intensive und verlässliche Vorbereitung angewiesen. Unter den derzeitigen Bedingungen sehe ich meinen Prüfungserfolg ernsthaft gefährdet.

Ich bitte Sie daher um einen sofortigen Wechsel in eine kleinere Gruppe sowie um verbindliche Nachholtermine für die ausgefallenen Stunden. Sollte dies nicht möglich sein, erwarte ich eine angemessene Rückerstattung von 30 Prozent der Kursgebühr.

Bitte senden Sie mir bis zum kommenden Freitag eine schriftliche Stellungnahme. Sollte ich bis dahin keine zufriedenstellende Rückmeldung erhalten, behalte ich mir vor, vom Vertrag zurückzutreten und mich an die Verbraucherzentrale zu wenden.

Mit freundlichen Grüßen
Youssef El Amrani`,
      },
      {
        id: 'B',
        category: 'Bitte um Information (Thema 2)',
        title: 'Bitte um Information zu einem Praktikumsplatz',
        situation:
          'Sie haben auf der Website eines mittelständischen Unternehmens in Deutschland gelesen, dass dort dreimonatige Fachpraktika für internationale Bewerberinnen und Bewerber mit guten Deutschkenntnissen (B2) angeboten werden.',
        sourceText:
          'Ausschreibung „ZukunftWerk GmbH“: „Fachpraktika in Verwaltung, Logistik und Kundenservice · Dauer: 3 Monate · Flexible Starttermine · Vergütung & Unterstützung bei der Wohnungssuche nach Absprache.“',
        bulletPoints: [
          'Stellen Sie sich kurz vor und erklären Sie Ihr Interesse an einem Praktikum in diesem Unternehmen.',
          'Fragen Sie nach den konkreten Aufgabenbereichen sowie nach möglichen Startterminen im Herbst.',
          'Erkundigen Sie sich nach der Praktikumsvergütung und der Unterstützung bei der Unterkunftssuche.',
          'Fragen Sie, welche Bewerbungsunterlagen benötigt werden, und bitten Sie um eine baldige Antwort.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution: `Betreff: Anfrage bezüglich eines dreimonatigen Fachpraktikums im Bereich Verwaltung

Sehr geehrte Damen und Herren,

mit großem Interesse habe ich auf Ihrer Internetseite gelesen, dass Ihr Unternehmen regelmäßig dreimonatige Fachpraktika für internationale Bewerberinnen und Bewerber anbietet. Da ich im vergangenen Jahr mein Studium der Wirtschaftswissenschaften abgeschlossen habe und derzeit meine Deutschkenntnisse auf dem Niveau B2 perfektioniere, möchte ich mich gerne näher über diese Möglichkeit informieren.

Besonders der Bereich Verwaltung und Kundenservice entspricht genau meinen beruflichen Zielen, da ich bereits erste Erfahrungen in der Büroorganisation sammeln konnte. Bevor ich meine vollständige Bewerbung einreiche, hätte ich jedoch noch einige Fragen.

Zunächst würde ich gerne erfahren, welche konkreten Aufgaben Praktikantinnen und Praktikanten in Ihrem Team übernehmen und ob ein Praktikumsbeginn ab Oktober dieses Jahres möglich wäre. Darüber hinaus interessiert mich, ob für das Praktikum eine monatliche Vergütung gezahlt wird und in welcher Form Sie ausländische Praktikanten bei der Suche nach einem möblierten Zimmer unterstützen.

Abschließend möchte ich Sie bitten mir mitzuteilen, welche Unterlagen ich für eine Bewerbung einreichen sollte und bis zu welchem Datum meine Unterlagen bei Ihnen eingehen müssen.

Vielen Dank im Voraus für Ihre Mühe. Über eine baldige Rückmeldung würde ich mich sehr freuen.

Mit freundlichen Grüßen
Salma Bennani`,
      },
    ],
    criteriaChecklist: [
      {
        id: 'b2m1_c1',
        label: 'Aufgabenbewältigung (alle 4 Leitpunkte)',
        description: 'Alle vier Leitpunkte wurden vollständig, logisch und nachvollziehbar behandelt.',
      },
      {
        id: 'b2m1_c2',
        label: 'Kommunikative Gestaltung & formeller Stil',
        description: 'Betreff, formelle Anrede („Sehr geehrte Damen und Herren,“), sinnvolle Absätze und passender Schluss.',
      },
      {
        id: 'b2m1_c3',
        label: 'Formale Richtigkeit (Grammatik & Orthografie)',
        description: 'Sichere Verbstellung in Haupt- und Nebensätzen, korrekte Kasusendungen und Umlaute (ä, ö, ü, ß).',
      },
      {
        id: 'b2m1_c4',
        label: 'Wortschatz & B2-Konnektoren',
        description: 'Abwechslungsreicher formeller Wortschatz (z. B. „darüber hinaus“, „infolgedessen“, „jedoch“).',
      },
      {
        id: 'b2m1_c5',
        label: 'Textlänge (mindestens 150 Wörter)',
        description: 'Der Text erreicht mindestens 150 Wörter und deckt alle Aspekte ausführlich ab.',
      },
    ],
  },
};
