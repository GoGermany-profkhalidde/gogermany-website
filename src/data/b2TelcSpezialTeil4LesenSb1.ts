import type {
  B2TelcSpezialLesen1Set,
  B2TelcSpezialLesen2Set,
  B2TelcSpezialLesen3Set,
  B2TelcSpezialSb1Set,
} from '../types/b2TelcSpezial';

const LESEN1_INST_DE =
  'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt. Jede Überschrift darf nur einmal verwendet werden.';
const LESEN1_INST_AR =
  'اقرأ العناوين العشرة (a–j) أولاً، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص. يُستخدم كل عنوان مرة واحدة فقط.';

const LESEN2_INST_DE =
  'Lesen Sie den folgenden Text aufmerksam. Entscheiden Sie danach bei den Aufgaben 6–10, welche Lösung (a, b oder c) dem Text entspricht.';
const LESEN2_INST_AR =
  'اقرأ النص التالي بتمعن، ثم قرر في الأسئلة 6–10 أي إجابة (a أو b أو c) تطابق محتوى النص.';

const LESEN3_INST_DE =
  'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Wenn keine Anzeige passt, wählen Sie „x“.';
const LESEN3_INST_AR =
  'اقرأ أولاً المواقف العشرة (11–20) ثم الإعلانات الاثني عشر (a–l). أي إعلان يناسب كل موقف؟ يمكن استخدام كل إعلان مرة واحدة فقط، وإذا لم يناسب أي إعلان اختر «x».';

const SB1_INST_DE =
  'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.';
const SB1_INST_AR =
  'اقرأ النص التالي وقرر أي كلمة (a أو b أو c) تناسب كل فراغ من 21 إلى 30.';

// ============================================================================
// LESEN TEIL 1 — TEIL 4 (Sets 19–21)
// ============================================================================
export const B2_TELC_SPEZIAL_TEIL4_LESEN1_SETS: B2TelcSpezialLesen1Set[] = [
  {
    id: 'b2sp-t4-l1-set19',
    part: 'lesen-1',
    setNumber: 19,
    collectionLabel: 'B2 telc Spezial – Teil 4',
    titleDe: 'Set 19 · Stadtgrün, Bauen & Zusammenleben',
    titleAr: 'المجموعة 19 · المساحات الخضراء والبناء والتعايش الحضري',
    themeTag: 'Stadt & Wohnen',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INST_DE,
    instructionAr: LESEN1_INST_AR,
    headings: {
      a: 'Begrünte Hausdächer kühlen Viertel im Hochsommer spürbar ab',
      b: 'Neubauten in deutschen Städten werden ab sofort komplett verboten',
      c: 'Gemeinschaftsküchen im Erdgeschoss bringen einsame Nachbarn zusammen',
      d: 'Holzmodule verkürzen die Bauzeit neuer Kindergärten deutlich',
      e: 'Parkhäuser verwandeln sich abends in ruhige Lernräume für Jugendliche',
      f: 'Historische Altstädte sollen künftig vollständig abgerissen werden',
      g: 'Regenwasserspeicher unter Schulhöfen bewässern umliegende Parks',
      h: 'Mietverträge gelten nur noch für maximal sechs Monate',
      i: 'Aufzüge in Wohnhäusern werden aus Stromspargründen abgeschaltet',
      j: 'Balkone dürfen in Großstädten nicht mehr bepflanzt werden',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Dunkle Teerdächer heizen sich im Juli oft auf über sechzig Grad auf und strahlen diese Wärme bis spät in die Nacht an umliegende Wohnungen ab. Kommunen fördern deshalb gezielt flache Kies- und Pflanzendächer mit robusten Moosen und Gräsern.',
          'Messungen zeigen, dass begrünte Dächer nicht nur die Dachgeschosswohnungen merklich kühler halten, sondern auch bei Starkregen einen Großteil des Wassers wie ein Schwamm zurückhalten.',
        ],
        solution: 'a',
        explanationDe: 'Text 1 schildert die kühlende Wirkung begrünter Hausdächer im Sommer.',
        explanationAr: 'يشرح النص 1 كيف تبرد الأسطح الخضراء الأحياء السكنية في ذروة الصيف.',
      },
      {
        id: 2,
        paragraphs: [
          'Moderne Wohnbaugenossenschaften planen zunehmend große Gemeinschaftsräume mit professioneller Küche direkt im Erdgeschoss neuer Mehrparteienhäuser. Dort kochen Berufstätige, Familien und ältere Alleinstehende regelmäßig gemeinsam zu Abend.',
          'So entstehen ganz ungezwungen tragfähige Kontakte im Haus, die im Krankheitsfall oder bei der Kinderbetreuung schnelle gegenseitige Hilfe ermöglichen.',
        ],
        solution: 'c',
        explanationDe: 'Text 2 beschreibt, wie Gemeinschaftsküchen Nachbarn miteinander verbinden.',
        explanationAr: 'يوضح النص 2 كيف تجمع المطابخ المشتركة في الطابق الأرضي الجيران وتقوي التواصل.',
      },
      {
        id: 3,
        paragraphs: [
          'Fehlende Betreuungsplätze zwingen viele Städte dazu, neue Kitas schneller als früher fertigzustellen. Vorgefertigte Wand- und Deckenelemente aus heimischem Fichtenholz werden inzwischen millimetergenau in Werkhallen produziert und vor Ort binnen weniger Tage montiert.',
          'Neben der enormen Zeitersparnis schätzen Erzieherinnen das angenehme Raumklima und die leise Akustik der massiven Holzwände.',
        ],
        solution: 'd',
        explanationDe: 'Text 3 erklärt, wie vorgefertigte Holzmodule den Bau von Kindergärten beschleunigen.',
        explanationAr: 'يبين النص 3 كيف تختصر الوحدات الخشبية الجاهزة مدة بناء رياض الأطفال بشكل كبير.',
      },
      {
        id: 4,
        paragraphs: [
          'Zwischen kahlen Betonwänden entstehen derzeit überraschende Lernorte: Zwei westdeutsche Städte nutzen ungenutzte Nebenflächen sanierter Parkhäuser, um dort schallgedämmte, helle Arbeitsplätze mit Steckdosen und WLAN einzurichten.',
          'Gerade Schülerinnen und Schüler aus engen Wohnungen schätzen die ruhige Atmosphäre am späten Nachmittag zur Prüfungsvorbereitung.',
        ],
        solution: 'e',
        explanationDe: 'Text 4 zeigt, wie ehemalige Parkhausflächen zu ruhigen Lernräumen umgebaut werden.',
        explanationAr: 'يتحدث النص 4 عن تحويل مساحات في مواقف السيارات إلى غرف دراسة هادئة للشباب.',
      },
      {
        id: 5,
        paragraphs: [
          'Unter neu gestalteten Schulhöfen verbergen sich in mehreren Modellkommunen gigantische unterirdische Zisternen. Bei sommerlichen Gewittern sammeln sie zehntausende Liter Regenwasser, statt die städtische Kanalisation zu überlasten.',
          'In den darauffolgenden trockenen Wochen versorgen Pumpen damit automatisch die benachbarten Parkbäume und Beete, ohne kostbares Trinkwasser zu verbrauchen.',
        ],
        solution: 'g',
        explanationDe: 'Text 5 behandelt unterirdische Regenwasserspeicher unter Schulhöfen zur Parkbewässerung.',
        explanationAr: 'يعرض النص 5 خزانات مياه الأمطار تحت ساحات المدارس لري الحدائق المجاورة.',
      },
    ],
  },
  {
    id: 'b2sp-t4-l1-set20',
    part: 'lesen-1',
    setNumber: 20,
    collectionLabel: 'B2 telc Spezial – Teil 4',
    titleDe: 'Set 20 · Berufswelt, Handwerk & neue Ideen',
    titleAr: 'المجموعة 20 · عالم العمل والحرف اليدوية والأفكار المبتكرة',
    themeTag: 'Beruf & Innovation',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INST_DE,
    instructionAr: LESEN1_INST_AR,
    headings: {
      a: 'Mobile Fahrradmechaniker reparieren Pendler-Räder direkt vor dem Büro',
      b: 'Büros schaffen ab sofort alle Schreibtische für Mitarbeiter ab',
      c: 'Kurze Schnupperwochen helfen Abiturienten bei der Berufswahl im Handwerk',
      d: 'Gastronomiebetriebe setzen auf Vier-Tage-Woche gegen Personalnot',
      e: 'Unternehmen verbieten ihren Teams sämtliche Pausen am Vormittag',
      f: 'Übersetzungs-Tandems unterstützen ausländische Fachkräfte im Klinikalltag',
      g: 'Secondhand-Berufskleidung spart großen Firmen Tonnen an Textilabfall',
      h: 'Handwerksbetriebe stellen künftig keine Auszubildenden mehr ein',
      i: 'Alle Berufsschulen wechseln dauerhaft auf reinen Nachtunterricht',
      j: 'Pendler dürfen ihre Fahrräder nicht mehr in Innenstädten abstellen',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Ein platter Reifen am frühen Morgen wirft für viele Berufspendler den gesamten Zeitplan durcheinander. In immer mehr Metropolen fahren daher umgebaute Lastenräder mit kompletter Werkstattausrüstung direkt auf Firmenparkplätze.',
          'Während die Beschäftigten im Büro arbeiten, werden Bremszüge eingestellt, Ketten geölt und Schläuche gewechselt – pünktlich zum Feierabend ist das Rad wieder einsatzbereit.',
        ],
        solution: 'a',
        explanationDe: 'Text 1 beschreibt mobile Fahrradmechaniker, die Räder direkt am Arbeitsplatz reparieren.',
        explanationAr: 'يتحدث النص 1 عن فنيي الدراجات المتنقلين الذين يصلحون دراجات الموظفين أمام مقرات عملهم.',
      },
      {
        id: 2,
        paragraphs: [
          'Viele Jugendliche kennen klassische Ausbildungsberufe wie Hörakustik, Zahntechnik oder Feinwerkmechanik kaum aus eigener Anschauung. Regionale Kammern laden Schulklassen deshalb in den Ferien zu kompakten fünftägigen Praxiscamps ein.',
          'Dort dürfen die Jugendlichen jeden Tag einen anderen Betrieb ausprobieren und mit echten Werkzeugen eigene kleine Werkstücke anfertigen.',
        ],
        solution: 'c',
        explanationDe: 'Text 2 zeigt, wie kurze Praxiscamps Jugendlichen Handwerksberufe näherbringen.',
        explanationAr: 'يشرح النص 2 كيف تساعد أسابيع التجربة العملية الخريجين في اختيار مهن حرفية.',
      },
      {
        id: 3,
        paragraphs: [
          'Lange Abendschichten und unregelmäßige Wochenenden schreckten jahrelang viele Köche und Servicekräfte ab. Eine wachsende Zahl familiengeführter Restaurants testet nun erfolgreich ein Modell mit vier längeren Arbeitstagen und drei zusammenhängenden freien Tagen.',
          'Die Betreiber berichten von deutlich weniger Krankmeldungen und wesentlich mehr Bewerbungen qualifizierter Fachkräfte.',
        ],
        solution: 'd',
        explanationDe: 'Text 3 schildert, wie Restaurants mit der Vier-Tage-Woche Personal gewinnen.',
        explanationAr: 'يبين النص 3 كيف تلجأ المطاعم لنظام أربعة أيام عمل أسبوعياً لمواجهة نقص الموظفين.',
      },
      {
        id: 4,
        paragraphs: [
          'Wenn frisch eingereiste Ärztinnen und Pflegekräfte ihren Dienst auf einer deutschen Krankenhausstation antreten, sind regionale Redewendungen und rasche Übergabegespräche anfangs oft herausfordernd. Mehrere Kliniken koppeln neue Mitarbeitende daher drei Monate lang mit erfahrenen Sprachpaten aus demselben Team.',
          'Bei kurzen täglichen Rückblicken klären beide fachliche Formulierungen sowie ungeschriebene Abläufe des Stationsalltags auf Augenhöhe.',
        ],
        solution: 'f',
        explanationDe: 'Text 4 behandelt Tandems aus Sprachpaten und neuen internationalen Klinik-Fachkräften.',
        explanationAr: 'يوضح النص 4 دور ثنائيات الدعم اللغوي في مساعدة الكوادر الصحية الأجنبية بالمستشفيات.',
      },
      {
        id: 5,
        paragraphs: [
          'Robuste Arbeitshosen, Sicherheitsjacken und Laborkittel wanderten bei Mitarbeiterwechseln früher häufig nach wenigen Monaten in den Restmüll. Spezialisierte Textildienstleister prüfen, reinigen und reparieren hochwertige Arbeitskleidung heute professionell für einen zweiten Lebenszyklus.',
          'Große Industrie- und Logistikunternehmen senken damit spürbar ihre Einkaufskosten und vermeiden enorme Mengen an vermeidbarem Stoffabfall.',
        ],
        solution: 'g',
        explanationDe: 'Text 5 beschreibt aufbereitete Secondhand-Berufskleidung zur Abfallvermeidung.',
        explanationAr: 'يعرض النص 5 كيف توفر ملابس العمل المعاد تأهيلها أطناناً من نفايات النسيج للشركات.',
      },
    ],
  },
  {
    id: 'b2sp-t4-l1-set21',
    part: 'lesen-1',
    setNumber: 21,
    collectionLabel: 'B2 telc Spezial – Teil 4',
    titleDe: 'Set 21 · Wissenschaft, Natur & Gesundheit',
    titleAr: 'المجموعة 21 · العلوم والطبيعة والصحة الوقائية',
    themeTag: 'Natur & Medizin',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INST_DE,
    instructionAr: LESEN1_INST_AR,
    headings: {
      a: 'Kleine Waldstücke im Klinikpark fördern schnellere Genesung von Patienten',
      b: 'Forscher entwickeln biologisch abbaubare Verpackungsfolie aus Algen',
      c: 'Mediziner raten Erwachsenen von jeglicher Bewegung im Freien ab',
      d: 'Schlafende Bienen brauchen im Winter künstliche Heizungen im Stock',
      e: 'Schulprojekte verwandeln kahle Wiesen in blühende Heimat für Wildbienen',
      f: 'Wetterballons messen Windströmungen künftig ganz ohne Sensoren',
      g: 'Stimmtraining schützt Lehrkräfte wirksam vor chronischer Heiserkeit',
      h: 'Meeresbiologen entdecken neue Korallenriffe in eiskalten Tiefen',
      i: 'Krankenhäuser schließen alle Parkanlagen für ihre Besucher',
      j: 'Plastikflaschen sollen ab Sommer wieder ohne Pfand verkauft werden',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Aussicht auf grüne Baumkronen statt auf graue Parkplätze wirkt messbar beruhigend auf Blutdruck und Stresshormone. Mehrere Rehabilitationskliniken gestalten ihre Außenanlagen deshalb gezielt als naturnahe Therapiegärten mit schattigen Spazierwegen und duftenden Kräutern.',
          'Pflegekräfte beobachten, dass Patientinnen und Patienten nach Operationen rascher wieder Vertrauen in ihre Beweglichkeit gewinnen, wenn leichte Übungen im geschützten Klinikgrün stattfinden.',
        ],
        solution: 'a',
        explanationDe: 'Text 1 zeigt, wie grüne Klinikparks die Erholung von Patienten positiv unterstützen.',
        explanationAr: 'يوضح النص 1 كيف تساعد الحدائق الخضراء في المستشفيات على تعافي المرضى بشكل أسرع.',
      },
      {
        id: 2,
        paragraphs: [
          'Dünne Einwegfolien für Obstschalen und Versandbeutel verursachen weltweit gigantische Müllberge. Ein norddeutsches Forschungsteam nutzt nun nachwachsende Braunalgen aus der Ostsee, um daraus reißfeste, durchsichtige Folien herzustellen.',
          'Nach dem Gebrauch zersetzt sich das pflanzliche Material im normalen Hauskompost binnen weniger Wochen vollständig und hinterlässt keinerlei Mikroplastik.',
        ],
        solution: 'b',
        explanationDe: 'Text 2 beschreibt kompostierbare Verpackungsfolien aus Meeresalgen.',
        explanationAr: 'يتناول النص 2 تطوير أغلفة تغليف قابلة للتحلل الحيوي مصنوعة من الطحالب البحرية.',
      },
      {
        id: 3,
        paragraphs: [
          'Kurz gemähte Rasenflächen auf Schulgeländen sehen zwar ordentlich aus, bieten heimischen Insekten jedoch kaum Nahrung. Über zweihundert Schulen beteiligen sich daher an einer Initiative, die ungenutzte Randstreifen mit regionalen Wildblumen einsät.',
          'Im Biologieunterricht beobachten die Kinder anschließend das ganze Jahr über, wie Hummeln, Schmetterlinge und seltene Wildbienen zurückkehren.',
        ],
        solution: 'e',
        explanationDe: 'Text 3 schildert Schulprojekte, die blühende Lebensräume für Wildbienen anlegen.',
        explanationAr: 'يعرض النص 3 مشاريع مدرسية تحول المساحات الجرداء إلى مروج مزهرة للنحل البري.',
      },
      {
        id: 4,
        paragraphs: [
          'Stundenlanges Sprechen vor unruhigen Schulklassen belastet die Stimmbänder erheblich – viele Pädagoginnen und Pädagogen klagen im Laufe ihrer Berufsjahre über anhaltende Heiserkeit. Bundesländer bieten inzwischen präventive Stimm-Workshops mit Logopäden an.',
          'Mit gezielten Atemtechniken, lockerer Körperhaltung und klaren Sprechpausen bleibt die Stimme auch an langen Unterrichtstagen kräftig und entspannt.',
        ],
        solution: 'g',
        explanationDe: 'Text 4 erklärt, wie Stimmtraining Lehrkräfte vor dauerhafter Heiserkeit bewahrt.',
        explanationAr: 'يبين النص 4 كيف تحمي تدريبات الصوت المعلمين من بحة الصوت المزمنة.',
      },
      {
        id: 5,
        paragraphs: [
          'Lange gingen Ozeanforscher davon aus, dass farbenfrohe Korallen ausschließlich in warmen, sonnendurchfluteten Tropenmeeren überleben können. Mithilfe ferngesteuerter Tauchkameras stieß eine Expedition im Nordatlantik jedoch in über vierhundert Metern Tiefe auf weitläufige Kaltwasserriffe.',
          'Die langsam wachsenden Riffe bilden in der dunklen Tiefe wertvolle Kinderstuben für zahlreiche Tiefseefische und Krebse.',
        ],
        solution: 'h',
        explanationDe: 'Text 5 berichtet über die Entdeckung von Korallenriffen in kalten Meerestiefen.',
        explanationAr: 'يروي النص 5 اكتشاف علماء الأحياء البحرية لشعاب مرجانية في الأعماق الباردة.',
      },
    ],
  },
];

// ============================================================================
// LESEN TEIL 2 — TEIL 4 (Sets 19–21)
// ============================================================================
export const B2_TELC_SPEZIAL_TEIL4_LESEN2_SETS: B2TelcSpezialLesen2Set[] = [
  {
    id: 'b2sp-t4-l2-set19',
    part: 'lesen-2',
    setNumber: 19,
    collectionLabel: 'B2 telc Spezial – Teil 4',
    titleDe: 'Set 19 · Reparatur-Bonus für Elektrogeräte',
    titleAr: 'المجموعة 19 · منحة إصلاح الأجهزة الكهربائية بدلاً من التخلص منها',
    themeTag: 'Umwelt & Konsum',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INST_DE,
    instructionAr: LESEN2_INST_AR,
    articleTitle: 'Reparieren statt Wegwerfen: Warum staatliche Zuschüsse Werkstätten beleben',
    articleSubtitle:
      'Immer mehr Bundesländer erstatten Bürgerinnen und Bürgern einen Teil der Reparaturkosten für Waschmaschinen, Laptops und Kaffeemaschinen.',
    paragraphs: [
      'Wenn eine fünf Jahre alte Waschmaschine plötzlich streikt oder der Akku eines Notebooks schwächelt, greifen viele Verbraucher aus Gewohnheit rasch zu einem Neugerät. Der Grund liegt oft auf der Hand: Eine fachmännische Reparatur schien im Vergleich zu billigen Sonderangeboten bislang kaum lohnend.',
      'Um diese Entwicklung umzukehren, haben mehrere Bundesländer einen sogenannten Reparatur-Bonus eingeführt. Wer sein defektes Haushalts- oder Elektronikgerät in einem registrierten Fachbetrieb instand setzen lässt, erhält nach Einreichen der Rechnung die Hälfte der Kosten – meist bis zu zweihundert Euro pro Jahr – unbürokratisch zurück.',
      'Die Resonanz übertraf vielerorts alle Erwartungen. Kleine Elektro- und Radio-Werkstätten, die über Jahre hinweg um ihre wirtschaftliche Existenz kämpften, verzeichnen wieder volle Auftragsbücher. Einige Betriebe stellen sogar erstmals seit einem Jahrzehnt wieder Auszubildende für die Fehlersuche an moderner Elektronik ein.',
      'Gleichzeitig deckt das Förderprogramm jedoch auch bestehende Hürden auf. Bei manchen besonders günstigen Geräten sind Gehäuse fest verklebt oder wichtige Ersatzteile nicht mehr lieferbar, sodass selbst erfahrene Techniker kapitulieren müssen. Umweltverbände fordern daher europaweit strengere Vorgaben für eine reparaturfreundliche Bauweise ab Werk.',
      'Trotz dieser Baustellen ziehen die Initiatoren eine klare positive Bilanz: Jede gelungene Reparatur verlängert die Lebensdauer wertvoller Rohstoffe wie Kupfer und seltener Metalle, stärkt das lokale Handwerk und verändert langsam das Bewusstsein – weg von der schnellen Wegwerfmentalität hin zu nachhaltiger Qualität.',
    ],
    questions: [
      {
        number: 6,
        question: 'Warum entschieden sich Verbraucher früher häufig gegen die Reparatur eines defekten Geräts?',
        options: {
          a: 'Weil Reparaturen gegenüber günstigen Neugeräten oft finanziell unattraktiv wirkten.',
          b: 'Weil private Reparaturen in Deutschland gesetzlich verboten waren.',
          c: 'Weil alte Geräte generell nicht länger als zwei Jahre funktionieren dürfen.',
        },
        solution: 'a',
        evidenceParagraph: 1,
        explanationDe: 'Absatz [1] erklärt, dass Reparaturen im Vergleich zu billigen Sonderangeboten kaum lohnend schienen.',
        explanationAr: 'توضح الفقرة [1] أن تكلفة الإصلاح كانت تبدو غير مجدية مقارنة بأسعار الأجهزة الجديدة الرخيصة.',
      },
      {
        number: 7,
        question: 'Wie funktioniert der neue Reparatur-Bonus laut Absatz [2]?',
        options: {
          a: 'Der Staat kauft den Bürgern automatisch ein neues sparsames Gerät.',
          b: 'Nach dem Einreichen der Werkstattrechnung wird ein Teil der Reparaturkosten erstattet.',
          c: 'Nur Werkstätten erhalten kostenlose Ersatzteile direkt vom Hersteller.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe: 'Absatz [2] beschreibt die Erstattung der Hälfte der Kosten nach Einreichen der Rechnung.',
        explanationAr: 'تشرح الفقرة [2] استرداد نصف تكلفة الإصلاح بعد تقديم فاتورة الورشة المسجلة.',
      },
      {
        number: 8,
        question: 'Welche Auswirkung hat der Bonus auf kleine Elektro-Werkstätten?',
        options: {
          a: 'Sie müssen wegen Überlastung dauerhaft schließen.',
          b: 'Sie erhalten wieder viele Aufträge und bilden teilweise erneut junge Techniker aus.',
          c: 'Sie dürfen künftig nur noch alte Radios annehmen.',
        },
        solution: 'b',
        evidenceParagraph: 3,
        explanationDe: 'Absatz [3] nennt volle Auftragsbücher und die erneute Einstellung von Auszubildenden.',
        explanationAr: 'تذكر الفقرة [3] امتلاء دفاتر الطلبات وعودة بعض الورش لتدريب متدربين جدد.',
      },
      {
        number: 9,
        question: 'Welches Hindernis erschwert Reparaturen laut Absatz [4] weiterhin?',
        options: {
          a: 'Fest verklebte Gehäuse und fehlende Ersatzteile bei manchen Billiggeräten.',
          b: 'Ein genereller Mangel an Stromanschlüssen in den Fachbetrieben.',
          c: 'Dass die Anträge nur per Post in einer fremden Sprache gestellt werden können.',
        },
        solution: 'a',
        evidenceParagraph: 4,
        explanationDe: 'Absatz [4] nennt verklebte Gehäuse und nicht lieferbare Ersatzteile als zentrale Hürde.',
        explanationAr: 'تشير الفقرة [4] إلى الهياكل الملصقة بإحكام ونقص قطع الغيار في بعض الأجهزة الرخيصة.',
      },
      {
        number: 10,
        question: 'Welchen dreifachen Nutzen ziehen die Initiatoren am Ende als Fazit?',
        options: {
          a: 'Weniger Importe, höhere Steuern und längere Ladenöffnungszeiten.',
          b: 'Schonung wertvoller Rohstoffe, Stärkung lokaler Handwerker und nachhaltigeres Bewusstsein.',
          c: 'Billigere Werbeanzeigen, kürzere Lieferzeiten und kleinere Verpackungen.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe: 'Absatz [5] nennt Rohstoffschonung, Stärkung des lokalen Handwerks und nachhaltiges Bewusstsein.',
        explanationAr: 'تلخص الفقرة [5] الفوائد الثلاث: حفظ الموارد ودعم الحرف المحلية وترسيخ الوعي بالاستدامة.',
      },
    ],
  },
  {
    id: 'b2sp-t4-l2-set20',
    part: 'lesen-2',
    setNumber: 20,
    collectionLabel: 'B2 telc Spezial – Teil 4',
    titleDe: 'Set 20 · Nachtzüge erleben ein Comeback',
    titleAr: 'المجموعة 20 · عودة قوية لقطارات النوم الليلية في أوروبا',
    themeTag: 'Reisen & Bahn',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INST_DE,
    instructionAr: LESEN2_INST_AR,
    articleTitle: 'Abends einsteigen, morgens ankommen: Warum Europa wieder auf Nachtzüge setzt',
    articleSubtitle:
      'Zwischen Berlin, Wien, Zürich und Brüssel rollen wieder mehr Schlafwagen – doch der Ausbau erfordert Geduld und Abstimmung.',
    paragraphs: [
      'Vor zehn Jahren schien das Kapitel Nachtzug in Westeuropa beinahe abgeschlossen. Billigflüge dominierten den Städteverkehr, und mehrere große Bahngesellschaften stellten ihre Schlafwagenverbindungen wegen hoher Betriebskosten schrittweise ein.',
      'Heute hat sich das Blatt spürbar gewendet. Wegen der wachsenden Klimadebatte suchen Geschäftsreisende und Urlauber verstärkt nach einer entspannten Alternative zum Kurzstreckenflug. Abends in Berlin in den Zug zu steigen und am nächsten Morgen ausgeschlafen mitten in Wien oder Zürich auszusteigen, spart zudem eine teure Hotelübernachtung.',
      'Die neue Generation von Nachtzügen unterscheidet sich deutlich von den älteren Abteilen der Neunzigerjahre. Neben klassischen Liegewagen für Familien bieten moderne Garnituren kompakte Einzelkabinen – sogenannte Mini-Cabins –, in denen Alleinreisende ihre Privatsphäre bewahren, ohne den hohen Preis eines großen Schlafabteils zahlen zu müssen.',
      'Dennoch verläuft die Expansion keineswegs reibungslos. Nachtzüge überqueren meist mehrere Landesgrenzen, wodurch unterschiedliche Stromsysteme, Signalsprachen und Lokführer-Lizenzen koordiniert werden müssen. Hinzu kommen nächtliche Baustellen auf viel befahrenen Strecken, die immer wieder zu Umleitungen oder Verspätungen führen.',
      'Verkehrsexperten sind dennoch optimistisch: Durch gemeinsame Fahrzeugbestellungen europäischer Bahnen sinken allmählich die Kosten pro Wagen, und die hohe Auslastung in den Sommermonaten beweist, dass das Bedürfnis nach entschleunigtem Reisen längst kein kurzfristiger Trend mehr ist.',
    ],
    questions: [
      {
        number: 6,
        question: 'Warum wurden vor rund zehn Jahren viele Nachtzuglinien eingestellt?',
        options: {
          a: 'Wegen strenger Nachtfahrverbote in allen europäischen Hauptstädten.',
          b: 'Wegen starker Konkurrenz durch Billigflüge und hoher Betriebskosten.',
          c: 'Weil es weltweit keine Hersteller für Lokomotiven mehr gab.',
        },
        solution: 'b',
        evidenceParagraph: 1,
        explanationDe: 'Absatz [1] nennt dominierende Billigflüge und hohe Betriebskosten als Ursachen.',
        explanationAr: 'تذكر الفقرة [1] هيمنة الرحلات الجوية الرخيصة وارتفاع تكاليف التشغيل كسبب لتقليصها سابقاً.',
      },
      {
        number: 7,
        question: 'Welchen praktischen Vorteil außer dem Klimaschutz nennt Absatz [2] für Nachtzüge?',
        options: {
          a: 'Man spart sich eine teure Hotelübernachtung und kommt zentral am Ziel an.',
          b: 'Die Fahrkarten sind immer kostenlos für BahnCard-Inhaber.',
          c: 'Man darf unbegrenzt große Möbelstücke mitnehmen.',
        },
        solution: 'a',
        evidenceParagraph: 2,
        explanationDe: 'Absatz [2] hebt hervor, dass man zentral ankommt und eine Hotelübernachtung spart.',
        explanationAr: 'توضح الفقرة [2] أن السفر الليلي يوفر تكلفة فندق ويصل بالمسافر إلى قلب المدينة صباحاً.',
      },
      {
        number: 8,
        question: 'Für welche Zielgruppe wurden die neuen „Mini-Cabins“ besonders entwickelt?',
        options: {
          a: 'Für große Reisegruppen mit über zwanzig Personen.',
          b: 'Für Alleinreisende, die Privatsphäre zu einem bezahlbaren Preis wünschen.',
          c: 'Ausschließlich für das Zugpersonal auf langen Strecken.',
        },
        solution: 'b',
        evidenceParagraph: 3,
        explanationDe: 'Absatz [3] erklärt, dass Mini-Cabins Alleinreisenden Privatsphäre ohne den Preis eines großen Schlafabteils bieten.',
        explanationAr: 'تذكر الفقرة [3] أن الكابينات الصغيرة مصممة للمسافرين بمفردهم لضمان الخصوصية بسعر مناسب.',
      },
      {
        number: 9,
        question: 'Was erschwert den grenzüberschreitenden Betrieb von Nachtzügen laut Absatz [4]?',
        options: {
          a: 'Fehlendes Interesse der Reisenden an europäischen Metropolen.',
          b: 'Unterschiedliche technische Systeme der Länder sowie nächtliche Streckenbaustellen.',
          c: 'Zu große Bahnhöfe mit zu wenigen Bahnsteigen.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe: 'Absatz [4] nennt unterschiedliche Strom- und Signalsysteme, Lizenzen und nächtliche Baustellen.',
        explanationAr: 'تشير الفقرة [4] إلى اختلاف الأنظمة التقنية بين الدول وأعمال الصيانة الليلية على السكك.',
      },
      {
        number: 10,
        question: 'Worauf stützen Verkehrsexperten ihren Optimismus am Ende des Textes?',
        options: {
          a: 'Auf gemeinsame Fahrzeugbestellungen und eine anhaltend hohe Nachfrage.',
          b: 'Auf ein geplantes vollständiges Verbot aller Flugzeuge innerhalb Europas.',
          c: 'Auf die vollständige Abschaffung von Fahrplänen im Fernverkehr.',
        },
        solution: 'a',
        evidenceParagraph: 5,
        explanationDe: 'Absatz [5] nennt gemeinsame Bestellungen zur Kostensenkung und eine hohe Auslastung.',
        explanationAr: 'يعتمد التفاؤل في الفقرة [5] على الطلبات المشتركة لخفض التكاليف واستمرار الإقبال المرتفع.',
      },
    ],
  },
  {
    id: 'b2sp-t4-l2-set21',
    part: 'lesen-2',
    setNumber: 21,
    collectionLabel: 'B2 telc Spezial – Teil 4',
    titleDe: 'Set 21 · Handschrift im digitalen Zeitalter',
    titleAr: 'المجموعة 21 · أهمية الكتابة باليد في العصر الرقمي',
    themeTag: 'Lernen & Bildung',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INST_DE,
    instructionAr: LESEN2_INST_AR,
    articleTitle: 'Stift statt Tastatur: Warum Schreiben mit der Hand dem Gedächtnis hilft',
    articleSubtitle:
      'Obwohl Laptops in Hörsälen und Schulen allgegenwärtig sind, entdecken Lernforscher den besonderen Wert handschriftlicher Notizen neu.',
    paragraphs: [
      'In fast jedem Universitäts-Hörsaal hört man heute vor allem das rhythmische Klappern hunderter Tastaturen. Wer schnell tippen kann, schafft es mühelos, ganze Sätze einer Vorlesung nahezu wortwörtlich mitzuschreiben und digital zu archivieren.',
      'Lernpsychologische Experimente liefern jedoch ein überraschendes Ergebnis: Studierende, die mit Stift und Papier mitschrieben, verstanden komplexe Zusammenhänge in späteren Tests häufig gründlicher als Kommilitonen mit Laptop. Da die Hand langsamer schreibt als die Tastatur, zwingt sie das Gehirn bereits während des Zuhörens dazu, Wichtiges auszuwählen und in eigenen Worten zusammenzufassen.',
      'Zusätzlich zeigen Hirnscans, dass das Formen einzelner Buchstaben deutlich mehr motorische und sensorische Areale miteinander vernetzt als der immer gleiche Tastendruck auf einer flachen Oberfläche. Genau diese feinen Bewegungen dienen später als hilfreiche Erinnerungsanker für neue Fachbegriffe oder Fremdsprachenvokabeln.',
      'Pädagogen plädieren deshalb keineswegs für ein Verbot digitaler Geräte im Unterricht, sondern für eine kluge Kombination beider Welten. Beim ersten Verstehen schwieriger Texte, beim Skizzieren von Mindmaps oder beim Üben neuer Grammatikstrukturen bleibt der Stift unschlagbar; für Recherche, Überarbeitung und gemeinsame Projekte spielen Tablets und Laptops ihre Stärken aus.',
      'Auch für Sprachlernende ergibt sich daraus ein einfacher Alltagstipp: Wer neue Ausdrücke nicht nur am Bildschirm antippt, sondern regelmäßig in eigenen Beispielsätzen von Hand notiert, verankert Wortschatz und Rechtschreibung spürbar nachhaltiger im Langzeitgedächtnis.',
    ],
    questions: [
      {
        number: 6,
        question: 'Warum verstehen Studierende mit handschriftlichen Notizen komplexe Inhalte oft besser?',
        options: {
          a: 'Weil sie langsamer schreiben und die Informationen deshalb aktiv in eigenen Worten verdichten müssen.',
          b: 'Weil Papierhefte mehr Seiten fassen als digitale Dokumente.',
          c: 'Weil Dozenten bei handschriftlichen Notizen automatisch langsamer sprechen.',
        },
        solution: 'a',
        evidenceParagraph: 2,
        explanationDe: 'Absatz [2] erklärt, dass langsameres Schreiben zur aktiven Auswahl und Zusammenfassung in eigenen Worten zwingt.',
        explanationAr: 'توضح الفقرة [2] أن بطء الكتابة اليدوية يجبر الدماغ على التلخيص وصياغة المعنى بكلمات خاصة.',
      },
      {
        number: 7,
        question: 'Was zeigen bildgebende Untersuchungen des Gehirns laut Absatz [3]?',
        options: {
          a: 'Tippen und Handschrift aktivieren exakt dieselben Hirnareale.',
          b: 'Das Formen von Buchstaben verknüpft mehr motorische und sensorische Bereiche als Tippen.',
          c: 'Handschrift überlastet das Kurzzeitgedächtnis bei Fremdsprachen.',
        },
        solution: 'b',
        evidenceParagraph: 3,
        explanationDe: 'Absatz [3] betont die stärkere Vernetzung motorischer und sensorischer Areale beim Schreiben mit der Hand.',
        explanationAr: 'تبين الفقرة [3] أن رسم الحروف باليد يربط مناطق حركية وحسية أكثر في الدماغ مقارنة بالطباعة.',
      },
      {
        number: 8,
        question: 'Welche Haltung vertreten Pädagogen laut Absatz [4] gegenüber digitalen Geräten?',
        options: {
          a: 'Sie fordern ein vollständiges Verbot von Laptops in Schulen und Universitäten.',
          b: 'Sie empfehlen eine sinnvolle Verbindung von Handschrift und digitalen Werkzeugen je nach Aufgabe.',
          c: 'Sie möchten künftig alle Prüfungen ausschließlich mündlich abnehmen.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe: 'Absatz [4] plädiert ausdrücklich für eine kluge Kombination beider Welten.',
        explanationAr: 'تؤيد الفقرة [4] الجمع الذكي بين الكتابة اليدوية والأجهزة الرقمية حسب نوع المهمة.',
      },
      {
        number: 9,
        question: 'Wofür eignen sich Laptops und Tablets laut Absatz [4] besonders gut?',
        options: {
          a: 'Für Recherche, Überarbeitung und gemeinsame Projekte.',
          b: 'Ausschließlich zum Zeichnen handschriftlicher Mindmaps.',
          c: 'Um Vorlesungen ohne Zuhören automatisch zu bestehen.',
        },
        solution: 'a',
        evidenceParagraph: 4,
        explanationDe: 'Absatz [4] nennt Recherche, Überarbeitung und gemeinsame Projekte als Stärken digitaler Geräte.',
        explanationAr: 'تذكر الفقرة [4] أن الأجهزة الرقمية تتفوق في البحث والمراجعة والمشاريع المشتركة.',
      },
      {
        number: 10,
        question: 'Welchen konkreten Tipp gibt der letzte Absatz speziell für Sprachlernende?',
        options: {
          a: 'Neue Wörter nur noch laut anzuhören und gar nichts aufzuschreiben.',
          b: 'Neue Ausdrücke regelmäßig von Hand in eigenen Beispielsätzen zu notieren.',
          c: 'Jede Vokabel hundertmal digital zu kopieren.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe: 'Absatz [5] empfiehlt, neue Ausdrücke regelmäßig in eigenen Beispielsätzen von Hand zu notieren.',
        explanationAr: 'تنصح الفقرة [5] بكتابة التعابير الجديدة يدوياً داخل جمل أمثلة خاصة لترسيخها في الذاكرة.',
      },
    ],
  },
];

// ============================================================================
// LESEN TEIL 3 — TEIL 4 (Sets 13–14)
// ============================================================================
export const B2_TELC_SPEZIAL_TEIL4_LESEN3_SETS: B2TelcSpezialLesen3Set[] = [
  {
    id: 'b2sp-t4-l3-set13',
    part: 'lesen-3',
    setNumber: 13,
    collectionLabel: 'B2 telc Spezial – Teil 4',
    titleDe: 'Set 13 · Weiterbildung, Beruf & Anerkennung',
    titleAr: 'المجموعة 13 · التطوير المهني ومعادلة الشهادات والعمل',
    themeTag: 'Beruf & Beratung',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN3_INST_DE,
    instructionAr: LESEN3_INST_AR,
    notices: [
      {
        key: 'a',
        title: 'Anerkennungsberatung für ausländische Abschlüsse',
        text: 'Kostenfreie Einzeltermine zur Prüfung von Hochschul- und Berufszeugnissen aus dem Ausland sowie Hilfe bei der Beantragung beglaubigter Übersetzungen.',
      },
      {
        key: 'b',
        title: 'Bewerbungsfoto-Studio „KlarBlick“ – Express-Service',
        text: 'Professionelle Porträts für Lebenslauf und Online-Profile inkl. digitaler Dateien zum sofortigen Mitnehmen. Termine auch samstags.',
      },
      {
        key: 'c',
        title: 'Abendkurs: Excel & Tabellenkalkulation für den Büroalltag',
        text: 'Praxisorientierter 6-Wochen-Kurs immer dienstags und donnerstags 18–20 Uhr. Formeln, Diagramme und Pivot-Tabellen für Einsteiger.',
      },
      {
        key: 'd',
        title: 'Gründungszentrum: Vom Businessplan zur eigenen Firma',
        text: 'Kostenlose Erstberatung zu Gewerbeanmeldung, Steuern, Förderkrediten und Rechtsformen für künftige Selbstständige.',
      },
      {
        key: 'e',
        title: 'Berufssprachkurs Deutsch B2/C1 für Pflegekräfte',
        text: 'Spezialisierter Fachsprachkurs zu Patientenkommunikation, Pflegedokumentation und Dienstübergaben. Gefördert über das BAMF.',
      },
      {
        key: 'f',
        title: 'Bewerbungsmappen-Check in der Stadtbibliothek',
        text: 'Erfahrene Personalberater prüfen Anschreiben und Lebenslauf kostenlos auf Formulierungen und Aufbau. Jeden ersten Freitag im Monat.',
      },
      {
        key: 'g',
        title: 'Messe „Ausbildung & Duales Studium“ im Kongresshaus',
        text: 'Über 90 regionale Betriebe stellen freie Lehrstellen für Herbst vor. Direkte Kurzgespräche mit Ausbildern möglich, Eintritt frei.',
      },
      {
        key: 'h',
        title: 'Workshop: Souverän im Vorstellungsgespräch',
        text: 'Samstags-Training mit simulierten Interviews, Stimm-Feedback und Antworten auf knifflige Personalfragen. Kleine Gruppe mit max. 8 Personen.',
      },
      {
        key: 'i',
        title: 'Arbeitsrechts-Sprechstunde der Gewerkschaft',
        text: 'Informationen zu Arbeitsverträgen, Probezeit, Urlaubsanspruch und Kündigungsfristen. Für Mitglieder kostenfrei, Voranmeldung erbeten.',
      },
      {
        key: 'j',
        title: 'Praktikumsbörse im Handwerk (Sommerferien)',
        text: 'Schüler ab 15 Jahren können fünf Tage lang in Tischlereien, Elektrobetrieben oder Bäckereien mitarbeiten und erste Berufsluft schnuppern.',
      },
      {
        key: 'k',
        title: 'Wiedereinstieg nach der Elternzeit – Coaching für Eltern',
        text: 'Unterstützung bei Teilzeitmodellen, Kinderbetreuungsplanung und selbstbewusster Gehaltsverhandlung nach familiärer Berufspause.',
      },
      {
        key: 'l',
        title: 'Gabelstapler-Führerschein in 2 Tagen',
        text: 'Anerkannte Ausbildung in Theorie und Fahrpraxis für Lager und Logistik. Zertifikat direkt am zweiten Tag, Schulung auf Deutsch.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Ihre Schwester hat im Ausland ein Ingenieurstudium abgeschlossen und möchte wissen, wie ihr Diplom in Deutschland anerkannt wird.',
        solution: 'a',
        explanationDe: 'Anzeige a bietet kostenfreie Beratung zur Anerkennung ausländischer Hochschulabschlüsse.',
        explanationAr: 'الإعلان a يقدم استشارة مجانية حول معادلة الشهادات الجامعية والمهنية الأجنبية.',
      },
      {
        number: 12,
        situation:
          'Ein Freund möchte nach Feierabend lernen, wie man professionelle Tabellen und Diagramme am Computer erstellt.',
        solution: 'c',
        explanationDe: 'Anzeige c bietet einen abendlichen Excel-Kurs (18–20 Uhr) zu Formeln und Diagrammen.',
        explanationAr: 'الإعلان c يعرض دورة مسائية في برنامج إكسل لإنشاء الجداول والرسوم البيانية.',
      },
      {
        number: 13,
        situation:
          'Sie planen, ein kleines Café zu eröffnen, und brauchen Informationen zu Gewerbeanmeldung und Förderkrediten.',
        solution: 'd',
        explanationDe: 'Anzeige d berät künftige Selbstständige zu Businessplan, Gewerbeanmeldung und Förderkrediten.',
        explanationAr: 'الإعلان d مخصص لاستشارات تأسيس المشاريع وتسجيل النشاط التجاري والقروض المدعومة.',
      },
      {
        number: 14,
        situation:
          'Ihre Kollegin sucht einen speziellen Deutschkurs, um im Krankenhaus sicherer Patientenberichte schreiben zu können.',
        solution: 'e',
        explanationDe: 'Anzeige e ist ein Berufssprachkurs B2/C1 für Pflegekräfte inkl. Pflegedokumentation.',
        explanationAr: 'الإعلان e يوفر دورة لغة ألمانية مهنية مخصصة للتمريض وتوثيق حالات المرضى.',
      },
      {
        number: 15,
        situation:
          'Sie haben Ihren Lebenslauf bereits fertiggestellt und möchten ihn kostenlos von einem Profi gegenlesen lassen.',
        solution: 'f',
        explanationDe: 'Anzeige f bietet einen kostenlosen Bewerbungsmappen-Check für Anschreiben und Lebenslauf.',
        explanationAr: 'الإعلان f يتيح فحص السيرة الذاتية ورسالة التقديم مجاناً من قِبل مختصين.',
      },
      {
        number: 16,
        situation:
          'Sie sind nervös vor einem wichtigen Job-Interview und möchten typische Fragen vorher im Rollenspiel üben.',
        solution: 'h',
        explanationDe: 'Anzeige h trainiert Vorstellungsgespräche mit simulierten Interviews und Feedback.',
        explanationAr: 'الإعلان h يقدم ورشة تدريبية لمحاكاة مقابلات العمل والرد على الأسئلة الصعبة.',
      },
      {
        number: 17,
        situation:
          'Ihr Nachbar möchte nach drei Jahren Familienpause wieder in Teilzeit arbeiten und sucht Unterstützung für die Rückkehr.',
        solution: 'k',
        explanationDe: 'Anzeige k richtet sich gezielt an Eltern beim Wiedereinstieg nach der Elternzeit.',
        explanationAr: 'الإعلان k موجه للأهل الراغبين في العودة إلى العمل بنظام جزئي بعد إجازة الأبوة/الأمومة.',
      },
      {
        number: 18,
        situation:
          'Ein Bekannter sucht eine Stelle im Logistikzentrum und benötigt kurzfristig die offizielle Fahrerlaubnis für Flurförderzeuge im Lager.',
        solution: 'l',
        explanationDe: 'Anzeige l vermittelt den anerkannten Gabelstapler-Führerschein in zwei Tagen.',
        explanationAr: 'الإعلان l يوفر رخصة قيادة الرافعة الشوكية المعتمدة للمستودعات خلال يومين.',
      },
      {
        number: 19,
        situation:
          'Sie möchten ein dreimonatiges unbezahltes Praktikum bei einer Fluggesellschaft im Ausland buchen.',
        solution: 'x',
        explanationDe: 'Keine Anzeige vermittelt Auslandspraktika bei Fluggesellschaften → x.',
        explanationAr: 'لا يوجد أي إعلان يتعلق بالتدريب لدى شركات طيران في الخارج، لذا الخيار x.',
      },
      {
        number: 20,
        situation:
          'Ihr 16-jähriger Sohn möchte in den Sommerferien einige Tage in einer Tischlerei mitarbeiten, um den Beruf kennenzulernen.',
        solution: 'j',
        explanationDe: 'Anzeige j bietet Schülerpraktika ab 15 Jahren in den Sommerferien u. a. in Tischlereien.',
        explanationAr: 'الإعلان j يوفر فرص تدريب صيفي للتلاميذ من سن 15 عاماً في ورش النجارة وغيرها.',
      },
    ],
  },
  {
    id: 'b2sp-t4-l3-set14',
    part: 'lesen-3',
    setNumber: 14,
    collectionLabel: 'B2 telc Spezial – Teil 4',
    titleDe: 'Set 14 · Freizeit, Familie & Wochenendtipps',
    titleAr: 'المجموعة 14 · أوقات الفراغ والعائلة وأنشطة عطلة نهاية الأسبوع',
    themeTag: 'Freizeit & Kultur',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN3_INST_DE,
    instructionAr: LESEN3_INST_AR,
    notices: [
      {
        key: 'a',
        title: 'Geführte Nachtwächter-Tour durch die Altstadt',
        text: 'Spannende Geschichten und historische Anekdoten bei Laternenlicht. Jeden Freitag und Samstag um 20 Uhr ab Rathausplatz, Dauer 90 Minuten.',
      },
      {
        key: 'b',
        title: 'Familien-Kanufahrt auf der Lahn (Anfänger geeignet)',
        text: 'Ruhige Flussstrecke ohne Stromschnellen, inkl. Schwimmwesten, wasserdichter Tonnen und kurzer Einweisung. Boote für 2 bis 4 Personen.',
      },
      {
        key: 'c',
        title: 'Offenes Sprachcafé Deutsch–Arabisch–Englisch',
        text: 'Entspannte Gespräche bei Tee und Gebäck jeden Mittwochnachmittag von 16 bis 18 Uhr im Kulturhaus Nord. Keine Anmeldung nötig, kostenlos.',
      },
      {
        key: 'd',
        title: 'Kinder-Kochkurs: Gesunde Snacks selbst gemacht',
        text: 'Für Kinder von 7 bis 11 Jahren: Gemeinsam Vollkorn-Wraps, Obstspieße und Gemüsedips zubereiten. Samstagvormittag 10–12:30 Uhr.',
      },
      {
        key: 'e',
        title: 'Sternwarte: Himmelsbeobachtung durch das große Teleskop',
        text: 'Bei klarem Himmel blicken Besucher ab 21 Uhr auf Mondkrater und Planeten. Bei Regen findet stattdessen ein spannender Bildervortrag statt.',
      },
      {
        key: 'f',
        title: 'Fahrrad-Flohmarkt am Messeplatz',
        text: 'Gebrauchte Kinder-, City- und Trekkingräder privat kaufen oder verkaufen. Kostenloser Sicherheits-Check durch den Fahrradclub vor Ort.',
      },
      {
        key: 'g',
        title: 'Töpferwerkstatt für Erwachsene (Wochenend-Workshop)',
        text: 'Eigene Schalen und Tassen aus Ton formen und glasieren. Material und Brennen im Preis enthalten, Vorkenntnisse nicht erforderlich.',
      },
      {
        key: 'h',
        title: 'Kräuterwanderung im Naturpark Taunus',
        text: 'Biologin zeigt essbare Wildkräuter am Wegesrand und erklärt Rezepte für Tees und Salate. Leichte 5-km-Strecke am Sonntagvormittag.',
      },
      {
        key: 'i',
        title: 'Freilichtmuseum: Handwerk wie vor 150 Jahren',
        text: 'Schmied, Bäcker und Weber führen historische Techniken live vor. Großer Spielplatz und Picknickwiese für Familien, ganztägig geöffnet.',
      },
      {
        key: 'j',
        title: 'Ehrenamtliche Hausaufgabenhilfe gesucht',
        text: 'Das Jugendzentrum sucht geduldige Freiwillige für zwei Stunden dienstags oder donnerstags zur Unterstützung von Grundschulkindern.',
      },
      {
        key: 'k',
        title: 'Schwimmkurs für erwachsene Anfänger (Kleingruppe)',
        text: 'Ohne Zeitdruck im flachen, warmen Lehrschwimmbecken sicher Brustschwimmen lernen. Immer montags 19:30 Uhr, maximal 6 Teilnehmende.',
      },
      {
        key: 'l',
        title: 'Kammermusik-Matinee im Schlossgarten',
        text: 'Streicherquartett spielt Werke von Mozart und Schubert unter freiem Himmel. Sonntag 11 Uhr, Klappstühle stehen bereit, Eintritt frei.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Besuch aus dem Ausland ist da und Sie möchten abends gemeinsam die Geschichte Ihrer Stadt auf unterhaltsame Weise entdecken.',
        solution: 'a',
        explanationDe: 'Anzeige a bietet abendliche Nachtwächter-Touren mit historischen Geschichten um 20 Uhr.',
        explanationAr: 'الإعلان a يقدم جولة مسائية شيقة بالمدينة القديمة مع حكايات تاريخية الساعة الثامنة مساءً.',
      },
      {
        number: 12,
        situation:
          'Sie möchten mit Ihren beiden Kindern eine sichere Bootstour auf einem ruhigen Fluss unternehmen, obwohl niemand Erfahrung im Paddeln hat.',
        solution: 'b',
        explanationDe: 'Anzeige b bietet anfängerfreundliche Familien-Kanufahrten auf ruhiger Strecke inkl. Einweisung.',
        explanationAr: 'الإعلان b مناسب للعائلات والمبتدئين لرحلة قوارب هادئة مع تدريب قصير وسترات نجاة.',
      },
      {
        number: 13,
        situation:
          'Eine Bekannte möchte ohne Anmeldung und gratis regelmäßig in lockerer Runde Deutsch sprechen üben.',
        solution: 'c',
        explanationDe: 'Anzeige c lädt kostenlos und ohne Anmeldung zum offenen Sprachcafé ein.',
        explanationAr: 'الإعلان c يدعو إلى مقهى لغوي مفتوح لممارسة الألمانية مجاناً ودون تسجيل مسبق.',
      },
      {
        number: 14,
        situation:
          'Ihr neunjähriger Neffe steht gern in der Küche und möchte am Samstagmorgen lernen, einfache gesunde Kleinigkeiten zuzubereiten.',
        solution: 'd',
        explanationDe: 'Anzeige d ist ein Kinder-Kochkurs (7–11 Jahre) für gesunde Snacks am Samstagvormittag.',
        explanationAr: 'الإعلان d دورة طبخ للأطفال من 7 إلى 11 عاماً لتحضير وجبات صحية صباح السبت.',
      },
      {
        number: 15,
        situation:
          'Sie suchen ein gebrauchtes Fahrrad für Ihre Tochter und möchten sicher sein, dass Bremsen und Licht direkt geprüft werden.',
        solution: 'f',
        explanationDe: 'Anzeige f verbindet den Fahrrad-Flohmarkt mit einem kostenlosen Sicherheits-Check vor Ort.',
        explanationAr: 'الإعلان f سوق دراجات مستعملة يتضمن فحص أمان مجاني للدراجات في الموقع.',
      },
      {
        number: 16,
        situation:
          'Sie möchten am Wochenende etwas Kreatives mit den Händen machen und eigene Keramik-Tassen herstellen.',
        solution: 'g',
        explanationDe: 'Anzeige g bietet einen Wochenend-Töpferkurs für eigene Schalen und Tassen aus Ton.',
        explanationAr: 'الإعلان g ورشة فخار في عطلة نهاية الأسبوع لصناعة أكواب وأطباق يدوية من الطين.',
      },
      {
        number: 17,
        situation:
          'Ein Freund hat bisher nie schwimmen gelernt und sucht einen ruhigen Kurs speziell für Erwachsene am Abend.',
        solution: 'k',
        explanationDe: 'Anzeige k ist ein abendlicher Schwimmkurs für erwachsene Anfänger in kleiner Gruppe.',
        explanationAr: 'الإعلان k دورة سباحة مسائية مخصصة للبالغين المبتدئين ضمن مجموعة صغيرة.',
      },
      {
        number: 18,
        situation:
          'Sie möchten am Sonntagvormittag kostenlos klassische Musik im Freien genießen.',
        solution: 'l',
        explanationDe: 'Anzeige l bietet am Sonntag um 11 Uhr kostenlose Kammermusik unter freiem Himmel.',
        explanationAr: 'الإعلان l حفل موسيقى كلاسيكية مجاني في الهواء الطلق صباح الأحد.',
      },
      {
        number: 19,
        situation:
          'Sie suchen eine dreitägige geführte Skireise in die Schweiz inklusive Skipass und Hotel.',
        solution: 'x',
        explanationDe: 'Keine der Anzeigen bietet eine Skireise in die Schweiz → x.',
        explanationAr: 'لا يوجد أي إعلان عن رحلة تزلج إلى سويسرا، لذا الإجابة x.',
      },
      {
        number: 20,
        situation:
          'Ihr Bruder interessiert sich für Astronomie und möchte Planeten einmal durch ein echtes Teleskop beobachten.',
        solution: 'e',
        explanationDe: 'Anzeige e bietet Himmelsbeobachtungen von Mond und Planeten durch das große Teleskop der Sternwarte.',
        explanationAr: 'الإعلان e يتيح مراقبة القمر والكواكب عبر التلسكوب الكبير في المرصد الفلكي.',
      },
    ],
  },
];

// ============================================================================
// SPRACHBAUSTEINE TEIL 1 — TEIL 4 (Sets 13–14)
// ============================================================================
export const B2_TELC_SPEZIAL_TEIL4_SB1_SETS: B2TelcSpezialSb1Set[] = [
  {
    id: 'b2sp-t4-sb1-set13',
    part: 'sprachbausteine-1',
    setNumber: 13,
    collectionLabel: 'B2 telc Spezial – Teil 4',
    titleDe: 'Set 13 · Reklamation nach einer Sprachreise',
    titleAr: 'المجموعة 13 · رسالة شكوى بعد رحلة لتعلم اللغة',
    themeTag: 'Reise & Beschwerde',
    durationMinutes: 12,
    maxPoints: 15,
    instructionDe: SB1_INST_DE,
    instructionAr: SB1_INST_AR,
    textTitle: 'Beschwerde über Unterkunft und Kursgröße',
    paragraphs: [
      'Sehr geehrte Damen und Herren, im vergangenen Monat habe ich über Ihr Reisebüro einen zweiwöchigen Sprachkurs in München gebucht, [21] ich mich lange sehr gefreut hatte.',
      'Leider muss ich Ihnen heute mitteilen, [22] mehrere Leistungen vor Ort nicht den Vereinbarungen in Ihrem Prospekt entsprachen. Zunächst war mir eine kleine Lerngruppe mit höchstens acht Teilnehmenden zugesichert worden; tatsächlich saßen wir jedoch zu siebzehnt in einem sehr engen Raum, [23] kaum Zeit für individuelle Sprechübungen blieb.',
      'Darüber hinaus befand sich meine Gastfamilie nicht wie versprochen zehn Minuten von der Schule entfernt, [24] am äußersten Stadtrand. [25] der langen Fahrzeiten verlor ich jeden Tag fast zwei Stunden im Berufsverkehr.',
      'Obwohl ich mich bereits am zweiten Kurstag bei der örtlichen Kursleitung [26] diese Mängel beschwert habe, wurde leider keine Lösung gefunden. [27] dieser erheblichen Einschränkungen erwarte ich eine angemessene Teilrückerstattung der Kursgebühren.',
      'Ich bitte Sie, meinen Antrag zu prüfen [28] mir bis zum fünfzehnten des nächsten Monats schriftlich Bescheid zu geben. Für Ihre Rückmeldung bedanke ich mich [29] Voraus und verbleibe [30] freundlichen Grüßen, Rami Saleh.',
    ],
    gaps: [
      {
        gapNumber: 21,
        options: { a: 'auf den', b: 'über dem', c: 'mit dem' },
        solution: 'a',
        explanationDe: '„sich freuen auf + Akkusativ“ (Zukunft / Erwartung) + maskulines Nomen „der Sprachkurs“ → „auf den“.',
        explanationAr: 'الفعل sich freuen auf يأخذ حالة النصب للمذكر Sprachkurs فنستخدم auf den.',
      },
      {
        gapNumber: 22,
        options: { a: 'ob', b: 'dass', c: 'weil' },
        solution: 'b',
        explanationDe: 'Inhaltssatz nach „mitteilen“: „dass mehrere Leistungen nicht entsprachen“.',
        explanationAr: 'بعد الفعل mitteilen نربط الجملة الخبرية بالأداة dass.',
      },
      {
        gapNumber: 23,
        options: { a: 'sodass', b: 'trotzdem', c: 'obwohl' },
        solution: 'a',
        explanationDe: 'Konsekutiver Nebensatz (Folge): „sodass kaum Zeit blieb“.',
        explanationAr: 'الأداة sodass تعبر عن النتيجة المباشرة لضيق القاعة وكثرة العدد.',
      },
      {
        gapNumber: 24,
        options: { a: 'aber', b: 'sondern', c: 'denn' },
        solution: 'b',
        explanationDe: 'Korrektur nach Verneinung „nicht …“: „nicht zehn Minuten entfernt, sondern am Stadtrand“.',
        explanationAr: 'بعد النفي nicht نستخدم sondern للتصحيح بمعنى «بل».',
      },
      {
        gapNumber: 25,
        options: { a: 'Wegen', b: 'Trotz', c: 'Während' },
        solution: 'a',
        explanationDe: 'Kausale Präposition mit Genitiv: „Wegen der langen Fahrzeiten“.',
        explanationAr: 'حرف الجر Wegen يعبر عن السبب ويأخذ حالة المضاف إليه Genitiv.',
      },
      {
        gapNumber: 26,
        options: { a: 'über', b: 'für', c: 'an' },
        solution: 'a',
        explanationDe: '„sich beschweren über + Akkusativ“ (über diese Mängel).',
        explanationAr: 'الفعل sich beschweren يأخذ حرف الجر über عند ذكر سبب الشكوى.',
      },
      {
        gapNumber: 27,
        options: { a: 'Aufgrund', b: 'Anstatt', c: 'Ohne' },
        solution: 'a',
        explanationDe: 'Kausale Präposition mit Genitiv: „Aufgrund dieser erheblichen Einschränkungen“.',
        explanationAr: 'الأداة Aufgrund تعني «بسبب / بناءً على» وتأخذ حالة Genitiv.',
      },
      {
        gapNumber: 28,
        options: { a: 'und', b: 'oder', c: 'doch' },
        solution: 'a',
        explanationDe: 'Beide Bitten sollen erfüllt werden: prüfen und Bescheid geben → „und“.',
        explanationAr: 'نستخدم und لعطف الطلبين معاً: فحص الطلب والرد كتابياً.',
      },
      {
        gapNumber: 29,
        options: { a: 'im', b: 'am', c: 'zum' },
        solution: 'a',
        explanationDe: 'Feste Wendung: „im Voraus“ (in dem Voraus).',
        explanationAr: 'العبارة الثابتة تعني «مسبقاً» وتُكتب دائماً im Voraus.',
      },
      {
        gapNumber: 30,
        options: { a: 'bei', b: 'mit', c: 'zu' },
        solution: 'b',
        explanationDe: 'Formelle Grußformel: „mit freundlichen Grüßen“.',
        explanationAr: 'صيغة الختام الرسمية الثابتة هي mit freundlichen Grüßen.',
      },
    ],
  },
  {
    id: 'b2sp-t4-sb1-set14',
    part: 'sprachbausteine-1',
    setNumber: 14,
    collectionLabel: 'B2 telc Spezial – Teil 4',
    titleDe: 'Set 14 · Anfrage an ein Weiterbildungsinstitut',
    titleAr: 'المجموعة 14 · رسالة استفسار إلى معهد للتطوير المهني',
    themeTag: 'Weiterbildung & Anfrage',
    durationMinutes: 12,
    maxPoints: 15,
    instructionDe: SB1_INST_DE,
    instructionAr: SB1_INST_AR,
    textTitle: 'Fragen zum berufsbegleitenden Buchhaltungskurs',
    paragraphs: [
      'Sehr geehrte Frau Keller, auf Empfehlung eines Kollegen bin ich auf Ihren berufsbegleitenden Lehrgang „Digitale Buchhaltung“ aufmerksam geworden, [21] im Oktober in Ihrem Bildungszentrum beginnt.',
      'Da ich derzeit in Vollzeit im kaufmännischen Bereich arbeite, interessiert mich besonders, [22] die Unterrichtsabende auch online besucht werden können, falls ich einmal dienstlich verreisen muss. Außerdem würde ich gern wissen, [23] Software im Kurs eingesetzt wird.',
      'Auf Ihrer Webseite habe ich gelesen, [24] bei regelmäßiger Teilnahme ein anerkanntes Zertifikat ausgestellt wird. Könnten Sie mir bitte mitteilen, [25] am Ende des Kurses eine schriftliche Prüfung abgelegt werden muss?',
      'Des Weiteren möchte ich mich erkundigen, ob eine finanzielle Förderung über den Bildungsscheck möglich ist [26] welche Unterlagen ich [27] bei der Anmeldung einreichen sollte.',
      'Sollten noch freie Plätze vorhanden [28], würde ich mich sehr freuen, [29] Sie mir das vollständige Kursprogramm per E-Mail zusenden könnten. Vielen Dank für Ihre Mühe [30] freundliche Grüße, Layla Mansour.',
    ],
    gaps: [
      {
        gapNumber: 21,
        options: { a: 'der', b: 'die', c: 'das' },
        solution: 'a',
        explanationDe: 'Relativpronomen Nominativ Maskulinum zu „der Lehrgang“: „der“.',
        explanationAr: 'ضمير الوصل يعود على Lehrgang المذكر في حالة الفاعل فنختار der.',
      },
      {
        gapNumber: 22,
        options: { a: 'dass', b: 'ob', c: 'wann' },
        solution: 'b',
        explanationDe: 'Indirekte Ja/Nein-Frage: „interessiert mich, ob die Abende auch online besucht werden können“.',
        explanationAr: 'في السؤال غير المباشر الذي يحتمل نعم أو لا نستخدم ob.',
      },
      {
        gapNumber: 23,
        options: { a: 'welcher', b: 'welche', c: 'welches' },
        solution: 'b',
        explanationDe: '„die Software“ ist feminin → Nominativ Femininum: „welche Software“.',
        explanationAr: 'الاسم Software مؤنث في الألمانية لذلك نستخدم welche.',
      },
      {
        gapNumber: 24,
        options: { a: 'dass', b: 'ob', c: 'als' },
        solution: 'a',
        explanationDe: 'Aussagesatz nach „habe ich gelesen“: „dass ein Zertifikat ausgestellt wird“.',
        explanationAr: 'بعد الفعل gelesen لتأكيد معلومة مقرؤة نستخدم dass.',
      },
      {
        gapNumber: 25,
        options: { a: 'ob', b: 'weil', c: 'damit' },
        solution: 'a',
        explanationDe: 'Indirekte Entscheidungsfrage nach „mitteilen“: „ob eine Prüfung abgelegt werden muss“.',
        explanationAr: 'نستخدم ob للاستفسار غير المباشر عمّا إذا كان هناك امتحان كتابي.',
      },
      {
        gapNumber: 26,
        options: { a: 'und', b: 'aber', c: 'sondern' },
        solution: 'a',
        explanationDe: 'Zwei ergänzende Fragen werden mit „und“ verbunden.',
        explanationAr: 'نستخدم und للربط بين السؤالين المتكاملين.',
      },
      {
        gapNumber: 27,
        options: { a: 'dafür', b: 'darüber', c: 'damit' },
        solution: 'a',
        explanationDe: 'Pronominaladverb für Zweck/Förderung: „dafür“ (für die Förderung).',
        explanationAr: 'الظرف dafür يعود على المنحة التعليمية بمعنى «من أجل ذلك».',
      },
      {
        gapNumber: 28,
        options: { a: 'sind', b: 'sein', c: 'gewesen' },
        solution: 'b',
        explanationDe: 'Nach dem Modalverb „Sollten“ folgt der Infinitiv „sein“ am Nebensatzende.',
        explanationAr: 'بعد الفعل الناقص Sollten يأتي الفعل في صيغة المصدر sein.',
      },
      {
        gapNumber: 29,
        options: { a: 'wenn', b: 'als', c: 'denn' },
        solution: 'a',
        explanationDe: 'Höfliche Bedingung mit Konjunktiv II: „würde ich mich freuen, wenn Sie … könnten“.',
        explanationAr: 'تُستخدم wenn في الجملة الشرطية المهذبة مع würde ich mich freuen.',
      },
      {
        gapNumber: 30,
        options: { a: 'und', b: 'sowie', c: 'oder' },
        solution: 'a',
        explanationDe: 'Übliche Abschlussverbindung: „Vielen Dank für Ihre Mühe und freundliche Grüße“.',
        explanationAr: 'الصيغة الطبيعية والمعتادة في ختام الرسائل هي und freundliche Grüße.',
      },
    ],
  },
];
