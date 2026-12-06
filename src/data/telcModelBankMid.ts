import type {
  LiveExamQuestion,
  LiveHoerenPart,
  LiveLesenPart,
  LiveSprachbausteinePart,
} from '../types/liveAiGenerator';
import type {
  TelcHoerenSet,
  TelcLesenSet,
  TelcSchreibenSet,
  TelcSprachbausteineSet,
  TelcSprechenSet,
} from './telcModelBankBasic';

type McTuple = [
  prompt: string,
  optA: string,
  optB: string,
  optC: string,
  correctKey: 'a' | 'b' | 'c',
  explanationDe: string,
  explanationAr: string,
];

function mcQ(num: number, tuple: McTuple, targetTextLabel?: string): LiveExamQuestion {
  const [prompt, optA, optB, optC, correctKey, explanationDe, explanationAr] = tuple;
  return {
    id: `q-${num}`,
    number: num,
    prompt,
    targetTextLabel,
    options: [
      { key: 'a', label: optA },
      { key: 'b', label: optB },
      { key: 'c', label: optC },
    ],
    correctKey,
    explanationDe,
    explanationAr,
  };
}

function rfQ(
  num: number,
  prompt: string,
  correctKey: 'richtig' | 'falsch',
  explanationDe: string,
  explanationAr: string
): LiveExamQuestion {
  return {
    id: `q-${num}`,
    number: num,
    prompt,
    options: [
      { key: 'richtig', label: 'Richtig (+)' },
      { key: 'falsch', label: 'Falsch (-)' },
    ],
    correctKey,
    explanationDe,
    explanationAr,
  };
}

interface Teil1Raw {
  theme: string;
  headings: [string, string, string, string, string, string, string, string, string, string];
  texts: [
    [title: string, body: string, correctKey: string, distractors: [string, string, string], expDe: string, expAr: string],
    [title: string, body: string, correctKey: string, distractors: [string, string, string], expDe: string, expAr: string],
    [title: string, body: string, correctKey: string, distractors: [string, string, string], expDe: string, expAr: string],
    [title: string, body: string, correctKey: string, distractors: [string, string, string], expDe: string, expAr: string],
    [title: string, body: string, correctKey: string, distractors: [string, string, string], expDe: string, expAr: string],
  ];
}

const LETTERS_10 = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'] as const;

function buildTeil1Set(raw: Teil1Raw): TelcLesenSet {
  const referenceList = LETTERS_10.map((key, idx) => ({
    key,
    text: raw.headings[idx],
  }));
  const headingMap = new Map<string, string>(referenceList.map((item) => [item.key, item.text]));

  const texts = raw.texts.map(([title, body], idx) => ({
    id: `t-${idx + 1}`,
    label: `Text ${idx + 1}`,
    title,
    body,
  }));

  const questions: LiveExamQuestion[] = raw.texts.map(([, , correctKey, distractors, expDe, expAr], idx) => {
    const keys = [correctKey, ...distractors];
    return {
      id: `q-${idx + 1}`,
      number: idx + 1,
      targetTextLabel: `Text ${idx + 1}`,
      prompt: `Welche Überschrift (a–j) passt am besten zu Text ${idx + 1}?`,
      options: keys.map((k) => ({
        key: k,
        label: headingMap.get(k) ?? k,
      })),
      correctKey,
      explanationDe: expDe,
      explanationAr: expAr,
    };
  });

  return {
    theme: raw.theme,
    partTitleDe: 'Lesen · Teil 1 (Globalverstehen · 5 Texte & 10 Überschriften)',
    instructionsDe:
      'Lies die 5 Texte und die 10 Überschriften (a–j). Entscheide für jeden Text, welche Überschrift am besten passt. Jede Überschrift darf nur einmal verwendet werden.',
    instructionsAr:
      'اقرأ النصوص الخمسة والعناوين العشرة (a–j)، ثم اختر العنوان الأنسب لكل نص. كل عنوان يُستخدم مرة واحدة فقط.',
    referenceList,
    texts,
    questions,
  };
}

interface Teil3Raw {
  theme: string;
  ads: readonly [key: string, title: string, body: string][];
  situations: readonly [
    situation: string,
    correctKey: string,
    distractors: [string, string, string],
    expDe: string,
    expAr: string,
  ][];
}

function buildTeil3Set(raw: Teil3Raw): TelcLesenSet {
  const texts = raw.ads.map(([key, title, body]) => ({
    id: `ad-${key}`,
    label: `Anzeige ${key}`,
    title,
    body,
  }));
  const adTitleMap = new Map(raw.ads.map(([key, title]) => [key, `Anzeige ${key}: ${title}`]));
  adTitleMap.set('x', 'Keine Anzeige passt (x)');

  const questions: LiveExamQuestion[] = raw.situations.map(
    ([situation, correctKey, distractors, expDe, expAr], idx) => {
      const keys = [correctKey, ...distractors];
      return {
        id: `q-${idx + 1}`,
        number: idx + 1,
        targetTextLabel: `Situation ${idx + 1}`,
        prompt: situation,
        options: keys.map((k) => ({
          key: k,
          label: adTitleMap.get(k) ?? k,
        })),
        correctKey,
        explanationDe: expDe,
        explanationAr: expAr,
      };
    }
  );

  return {
    theme: raw.theme,
    partTitleDe: 'Lesen · Teil 3 (Selektives Verstehen · 10 Situationen & 12 Anzeigen A–L)',
    instructionsDe:
      'Lies die 10 Situationen und die 12 Anzeigen (A–L). Ordne jeder Situation die passende Anzeige zu. Wenn keine Anzeige passt, wähle „x“.',
    instructionsAr:
      'اقرأ المواقف العشرة والإعلانات الـ 12 (A–L)، واختر الإعلان المناسب لكل موقف أو اختر «x» إذا لم يناسب أي إعلان.',
    texts,
    questions,
  };
}

function buildSb1Set(
  theme: string,
  textTitle: string,
  clozeText: string,
  items: readonly McTuple[]
): TelcSprachbausteineSet {
  return {
    theme,
    textTitle,
    clozeText,
    questions: items.map((tuple, idx) => mcQ(idx + 1, tuple, `Lücke [${idx + 1}]`)),
  };
}

const LETTERS_15 = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o'] as const;

interface Sb2Raw {
  theme: string;
  textTitle: string;
  clozeText: string;
  words: readonly [
    string, string, string, string, string,
    string, string, string, string, string,
    string, string, string, string, string,
  ];
  gaps: readonly [
    correctKey: string,
    distractors: [string, string, string],
    expDe: string,
    expAr: string,
  ][];
}

function buildSb2Set(raw: Sb2Raw): TelcSprachbausteineSet {
  const wordBank = LETTERS_15.map((key, idx) => ({
    key,
    word: raw.words[idx],
  }));
  const wordMap = new Map<string, string>(wordBank.map((w) => [w.key, w.word]));

  const questions: LiveExamQuestion[] = raw.gaps.map(([correctKey, distractors, expDe, expAr], idx) => {
    const keys = [correctKey, ...distractors];
    return {
      id: `q-${idx + 1}`,
      number: idx + 1,
      targetTextLabel: `Lücke [${idx + 1}]`,
      prompt: `Welches Wort aus dem Wortkasten (a–o) passt in Lücke [${idx + 1}]?`,
      options: keys.map((k) => ({
        key: k,
        label: wordMap.get(k) ?? k,
      })),
      correctKey,
      explanationDe: expDe,
      explanationAr: expAr,
    };
  });

  return {
    theme: raw.theme,
    textTitle: raw.textTitle,
    clozeText: raw.clozeText,
    wordBank,
    questions,
  };
}

/* ============================================================================
 * 1. LESEN TEIL 1, TEIL 2, TEIL 3 (B1 & B2 · 4 THEMATIC SETS EACH)
 * ============================================================================ */

export const MID_LESEN_SETS: Record<LiveLesenPart, readonly TelcLesenSet[]> = {
  teil1: [
    buildTeil1Set({
      theme: 'Gesundheit & Pflege',
      headings: [
        'Digitalisierte Dienstpläne entlasten Pflegekräfte im Krankenhaus',
        'Warum regelmäßige Bewegung im Freien das Immunsystem stärkt',
        'Krankenkassen bezuschussen zertifizierte Entspannungskurse',
        'Hausärzte bieten zunehmend abendliche Videosprechstunden an',
        'Studie: Zu wenig Schlaf senkt die Konzentration am Arbeitsplatz',
        'Neue Zahnklinik öffnet sonntags für Notfälle',
        'Apotheken testen kostenlose Medikamenten-Lieferdrohnen',
        'Krankenhausküchen streichen alle warmen Abendessen',
        'Pflegeausbildung künftig ohne praktischen Einsatz im Betrieb',
        'Fitnessstudios verbieten Training für Personen über 60',
      ],
      texts: [
        [
          'Planung per App auf der Station',
          'Immer mehr Kliniken ersetzen Papierlisten durch digitale Schichtplaner. Pflegefachkräfte können Wunschschichten rechtzeitig per Smartphone eintragen, wodurch kurzfristige Ausfälle schneller ausgeglichen werden und das Team besser planen kann.',
          'a',
          ['b', 'd', 'i'],
          'Text 1 beschreibt, wie digitale Dienstpläne die Arbeitsorganisation in der Pflege erleichtern.',
          'النص 1 يشرح كيف تخفف جداول المناوبات الرقمية العبء عن طاقم التمريض.',
        ],
        [
          'Aktive Pausen bei jedem Wetter',
          'Mediziner empfehlen mindestens 30 Minuten zügiges Gehen an der frischen Luft pro Tag. Schon nach wenigen Wochen verbessert sich die Durchblutung und die Anfälligkeit für Erkältungen sinkt deutlich.',
          'b',
          ['e', 'j', 'c'],
          'Text 2 erklärt den positiven Effekt täglicher Bewegung im Freien auf die Abwehrkräfte.',
          'النص 2 يوضح أثر الحركة اليومية في الهواء الطلق على تقوية المناعة.',
        ],
        [
          'Stressabbau wird finanziell gefördert',
          'Wer an einem anerkannten Yoga- oder Autogenen-Training-Kurs teilnimmt, erhält von vielen gesetzlichen Krankenkassen bis zu 80 Prozent der Kursgebühren zurückerstattet, sofern mindestens 80 Prozent der Termine besucht wurden.',
          'c',
          ['a', 'f', 'h'],
          'Text 3 informiert über finanzielle Zuschüsse der Krankenkassen für Präventions- und Entspannungskurse.',
          'النص 3 يوضح أن شركات التأمين الصحي تدعم تكاليف دورات الاسترخاء المعتمدة.',
        ],
        [
          'Arztgespräch bequem von zu Hause',
          'Besonders Berufstätige profitieren von neuen Online-Terminen zwischen 18 und 20 Uhr. Für Routinefragen, Folgebescheinigungen oder Befundbesprechungen erspart die digitale Sprechstunde lange Wartezeiten in der Praxis.',
          'd',
          ['g', 'a', 'f'],
          'Text 4 handelt von abendlichen Videosprechstunden bei Hausärzten.',
          'النص 4 يتحدث عن الاستشارات الطبية المسائية عبر الفيديو لدى أطباء الأسرة.',
        ],
        [
          'Müdigkeit kostet Leistungsfähigkeit',
          'Eine Untersuchung an 1.200 Berufstätigen belegt: Wer über mehrere Wochen weniger als sechs Stunden pro Nacht schläft, macht doppelt so viele Flüchtigkeitsfehler und reagiert langsamer auf unerwartete Aufgaben.',
          'e',
          ['b', 'c', 'h'],
          'Text 5 fasst Studienergebnisse zum Zusammenhang zwischen Schlafmangel und Konzentration zusammen.',
          'النص 5 يلخص نتائج دراسة حول تأثير قلة النوم على التركيز في العمل.',
        ],
      ],
    }),
    buildTeil1Set({
      theme: 'Ausbildung & Beruf',
      headings: [
        'Duale Ausbildung verbindet Berufsschule und bezahlte Praxis im Betrieb',
        'Immer mehr Handwerksbetriebe suchen gezielt internationale Auszubildende',
        'Anerkennung ausländischer Berufsabschlüsse wird digital beschleunigt',
        'Berufsbegleitende Sprachkurse erleichtern den Einstieg im Unternehmen',
        'Praktika helfen Jugendlichen bei der realistischen Berufswahl',
        'Universitäten schaffen alle Bachelor-Studiengänge ab',
        'Bewerbungsgespräche finden gesetzlich nur noch schriftlich statt',
        'Auszubildende erhalten ab sofort keinen bezahlten Urlaub mehr',
        'Alle Betriebe schließen samstags bereits um 8 Uhr morgens',
        'Berufsschulen unterrichten künftig ausschließlich in den Sommerferien',
      ],
      texts: [
        [
          'Theorie und Praxis Hand in Hand',
          'In Deutschland lernen Auszubildende drei bis vier Tage pro Woche direkt im Unternehmen und besuchen an ein bis zwei Tagen die Berufsschule. Von Beginn an erhalten sie eine monatliche Ausbildungsvergütung.',
          'a',
          ['e', 'd', 'f'],
          'Text 1 beschreibt das Grundprinzip der dualen Ausbildung.',
          'النص 1 يشرح مبدأ التدريب المهني المزدوج (Ausbildung) بين الشركة والمدرسة المهنية.',
        ],
        [
          'Nachwuchs für Elektro, Bau und Pflege',
          'Da viele Stellen unbesetzt bleiben, werben mittelständische Firmen aktiv um Bewerberinnen und Bewerber aus dem Ausland und unterstützen oft bei der Wohnungssuche sowie bei Behördengängen.',
          'b',
          ['c', 'a', 'g'],
          'Text 2 zeigt, dass Betriebe gezielt internationale Auszubildende rekrutieren.',
          'النص 2 يوضح أن الشركات الحرفية تستقطب متدربين دوليين وتساعدهم في السكن والإجراءات.',
        ],
        [
          'Schnellere Verfahren über Online-Portale',
          'Fachkräfte mit ausländischem Diplom können ihre Dokumente in mehreren Bundesländern inzwischen digital einreichen. Einheitliche Checklisten verkürzen die Bearbeitungszeit spürbar.',
          'c',
          ['b', 'd', 'h'],
          'Text 3 informiert über die digitale Beschleunigung der Berufsanerkennung.',
          'النص 3 يتحدث عن تسريع إجراءات معادلة الشهادات الأجنبية عبر البوابات الرقمية.',
        ],
        [
          'Fachdeutsch direkt nach der Schicht',
          'Mehrere Ausbildungsbetriebe organisieren zweimal pro Woche berufsspezifischen Deutschunterricht. Dort üben die Teilnehmenden typische Kundengespräche, Protokolle und Sicherheitsregeln.',
          'd',
          ['a', 'e', 'j'],
          'Text 4 beschreibt betriebliche Sprachkurse zur besseren Integration am Arbeitsplatz.',
          'النص 4 يتحدث عن دورات اللغة الألمانية المهنية المرافقة للعمل.',
        ],
        [
          'Zwei Wochen Einblick vor dem Vertrag',
          'Viele Schulabgänger unterschätzen den Arbeitsalltag eines Berufs. Ein kurzes Schnupperpraktikum zeigt schnell, ob Tätigkeiten, Arbeitszeiten und Teamkultur zu den eigenen Stärken passen.',
          'e',
          ['a', 'b', 'i'],
          'Text 5 betont den Nutzen von Praktika für eine fundierte Berufswahl.',
          'النص 5 يبرز أهمية التدريب العملي القصير (Praktikum) لاختيار المهنة المناسبة.',
        ],
      ],
    }),
    buildTeil1Set({
      theme: 'Wohnen & Alltag',
      headings: [
        'Nachbarschafts-Apps fördern Tausch und gegenseitige Hilfe im Stadtteil',
        'Richtiges Stoßlüften verhindert Schimmel in Mietwohnungen',
        'Immer mehr junge Berufstätige entscheiden sich für Wohngemeinschaften',
        'Klare Mülltrennung senkt die Nebenkosten im Mehrfamilienhaus',
        'Warum eine vollständige Bewerbungsmappe bei der Wohnungssuche zählt',
        'Mietverträge dürfen künftig nur noch mündlich abgeschlossen werden',
        'Städte verbieten Balkonpflanzen in allen Neubauten',
        'Stromzähler werden ab nächstem Jahr weltweit abgeschafft',
        'Umzugsfirmen arbeiten ab sofort komplett kostenlos',
        'Wohnungen unter 100 Quadratmetern sind nicht mehr vermietbar',
      ],
      texts: [
        [
          'Bohrmaschine ausleihen per Klick',
          'Über lokale Plattformen vernetzen sich Bewohner eines Viertels: Wer selten genutztes Werkzeug verleiht, Pakete annimmt oder Babysitter sucht, spart Geld und lernt seine Nachbarschaft kennen.',
          'a',
          ['c', 'e', 'f'],
          'Text 1 zeigt, wie Nachbarschafts-Plattformen den Austausch im Viertel stärken.',
          'النص 1 يوضح كيف تعزز تطبيقات الجيرة التعاون وتبادل الأدوات في الحي.',
        ],
        [
          'Frische Luft statt dauerhaft gekippter Fenster',
          'Energieberater raten dazu, Fenster dreimal täglich für fünf Minuten weit zu öffnen und die Heizung kurz herunterzudrehen. So entweicht Feuchtigkeit effektiv, ohne dass die Wände auskühlen.',
          'b',
          ['d', 'a', 'g'],
          'Text 2 erklärt, wie kurzes Stoßlüften Feuchtigkeit und Schimmel vorbeugt.',
          'النص 2 يشرح كيف تمنع التهوية القصيرة المتكررة تشكّل العفن في الشقق.',
        ],
        [
          'Gemeinsam wohnen spart Miete und schützt vor Einsamkeit',
          'Nicht nur Studierende, sondern auch Berufseinsteiger ziehen häufig in WGs. Neben geteilten Miet- und Stromkosten schätzen viele den unkomplizierten Austausch beim gemeinsamen Abendessen.',
          'c',
          ['a', 'e', 'j'],
          'Text 3 beschreibt den Trend zu Berufstätigen-WGs.',
          'النص 3 يتحدث عن إقبال الموظفين الشباب على السكن المشترك (WG) لتوفير الإيجار.',
        ],
        [
          'Gelber Sack, Papier und Biomüll richtig sortieren',
          'Wenn Restmülltonnen regelmäßig falsch befüllt werden, drohen Sonderleerungen, die über die Betriebskosten auf alle Mietparteien umgelegt werden. Sorgfältiges Trennen entlastet Umwelt und Geldbeutel.',
          'd',
          ['b', 'c', 'h'],
          'Text 4 erklärt den direkten Zusammenhang zwischen Mülltrennung und niedrigeren Nebenkosten.',
          'النص 4 يربط بين فرز النفايات بشكل صحيح وخفض المصاريف الإضافية للشقة.',
        ],
        [
          'Gut vorbereitet zur Wohnungsbesichtigung',
          'In gefragten Großstädten erhalten Vermieter oft über hundert Anfragen pro Inserat. Wer Einkommensnachweise, Schufa-Auskunft und ein kurzes Anschreiben griffbereit mitbringt, erhöht seine Chancen enorm.',
          'e',
          ['c', 'a', 'i'],
          'Text 5 erläutert, welche Unterlagen bei der Wohnungssuche überzeugen.',
          'النص 5 يوضح أهمية ملف التقديم الكامل عند البحث عن شقة في المدن الكبرى.',
        ],
      ],
    }),
    buildTeil1Set({
      theme: 'Umwelt & Verkehr',
      headings: [
        'Deutschlandticket bewegt mehr Pendler zum Umstieg auf Bus und Bahn',
        'Städte bauen sichere Radschnellwege zwischen Vororten und Zentrum',
        'Carsharing reduziert den Parkplatzdruck in dicht besiedelten Vierteln',
        'Reparatur-Cafés verlängern die Lebensdauer von Elektrogeräten',
        'Solarmodule auf dem eigenen Balkon senken die jährliche Stromrechnung',
        'Fernzüge fahren künftig ausschließlich nachts ohne Zwischenhalt',
        'Fahrradhelme werden im gesamten Straßenverkehr verboten',
        'Alle deutschen Autobahnen werden bis Montag zu Fußgängerzonen',
        'Trinkwasser darf nur noch in Glasflaschen verkauft werden',
        'Öffentliche Busse fahren ab Mai ganz ohne Fahrplan',
      ],
      texts: [
        [
          'Ein Abo für den Nahverkehr im ganzen Land',
          'Seit der Einführung des bundesweiten Nahverkehrstickets nutzen deutlich mehr Berufspendler Regionalzüge und Stadtbusse. Besonders geschätzt wird, dass komplizierte Tarifzonen entfallen.',
          'a',
          ['b', 'c', 'f'],
          'Text 1 berichtet über die steigende Nutzung des Nahverkehrs durch das Deutschlandticket.',
          'النص 1 يتحدث عن تشجيع تذكرة Deutschlandticket للموظفين على استخدام الحافلات والقطارات.',
        ],
        [
          'Ohne Ampelstopp direkt in die Innenstadt',
          'Immer mehr Kommunen investieren in breite, beleuchtete Fahrradtrassen, die Vororte mit den Arbeitszentren verbinden. Dadurch legen Pendler auch Strecken bis 15 Kilometer bequem mit dem E-Bike zurück.',
          'b',
          ['a', 'c', 'g'],
          'Text 2 beschreibt den Ausbau von Radschnellwegen für Pendler.',
          'النص 2 يتحدث عن بناء مسارات سريعة وآمنة للدراجات بين الضواحي ووسط المدينة.',
        ],
        [
          'Ein geteiltes Auto ersetzt bis zu zehn Privatwagen',
          'Wer nur am Wochenende oder für größere Einkäufe ein Fahrzeug benötigt, bucht per App ein Auto in der Nachbarschaft. Verkehrsforscher beobachten, dass dadurch spürbar mehr Parkraum frei wird.',
          'c',
          ['a', 'd', 'h'],
          'Text 3 zeigt, wie Carsharing Parkplätze in Städten entlastet.',
          'النص 3 يوضح كيف تخفف خدمة مشاركة السيارات (Carsharing) أزمة المواقف.',
        ],
        [
          'Reparieren statt wegwerfen',
          'In ehrenamtlichen Werkstätten helfen Fachleute Bürgerinnen und Bürgern dabei, defekte Toaster, Kaffeemaschinen oder Lampen gemeinsam instand zu setzen. Das spart Rohstoffe und vermeidet Elektroschrott.',
          'd',
          ['e', 'c', 'i'],
          'Text 4 stellt Reparatur-Cafés vor, die Geräte vor dem Müll retten.',
          'النص 4 يعرّف بمقاهي الإصلاح التطوعية التي تطيل عمر الأجهزة الكهربائية.',
        ],
        [
          'Eigener Strom direkt vom Geländer',
          'Kleine Stecker-Solargeräte lassen sich inzwischen unkompliziert am Balkon montieren und an eine normale Steckdose anschließen. An sonnigen Tagen decken sie einen Großteil des Grundbedarfs für Kühlschrank und Router.',
          'e',
          ['d', 'b', 'j'],
          'Text 5 beschreibt Nutzen und einfache Installation von Balkonkraftwerken.',
          'النص 5 يتحدث عن الألواح الشمسية الصغيرة للشرفات ودورها في خفض فاتورة الكهرباء.',
        ],
      ],
    }),
  ],

  teil2: [
    {
      theme: 'Gesundheit & Pflege',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen · Sachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den Zeitungsartikel aufmerksam und wähle für jede Aufgabe (1–5) die richtige Lösung (a, b oder c).',
      instructionsAr: 'اقرأ المقال الصحفي بتركيز ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال من الأسئلة الخمسة.',
      texts: [
        {
          id: 't2-gesundheit',
          label: 'Sachtext',
          title: 'Wie das „Grüne Rezept“ und Bewegungspausen den Alltag gesünder machen',
          body: 'Viele Menschen in Deutschland verbringen acht Stunden oder mehr täglich im Sitzen – am Schreibtisch, im Auto oder abends vor dem Bildschirm. Sportmediziner warnen seit Jahren, dass dieser Bewegungsmangel das Risiko für Rückenschmerzen, Herz-Kreislauf-Erkrankungen und Schlafstörungen deutlich erhöht. Um gegenzusteuern, setzen immer mehr Hausärztinnen und Hausärzte auf das sogenannte „Rezept für Bewegung“. Dabei handelt es sich nicht um ein Medikament, sondern um eine verbindliche schriftliche Empfehlung für geprüfte Sportgruppen in lokalen Vereinen.\n\nDie Erfahrung zeigt: Wenn Bewegung ausdrücklich ärztlich empfohlen wird, melden sich deutlich mehr Patientinnen und Patienten tatsächlich an und bleiben langfristig dabei. Parallel dazu führen viele Arbeitgeber aktive Kurzpausen ein. In einer mittelständischen Klinik in Freiburg treffen sich Pflegekräfte und Verwaltungsangestellte zweimal wöchentlich für zwanzig Minuten im Innenhof zu Dehnübungen. Laut Personalrat sanken die kurzfristigen Krankmeldungen innerhalb eines Jahres um zwölf Prozent.\n\nTrotz dieser positiven Ergebnisse betonen Fachleute, dass punktuelle Angebote allein nicht ausreichen. Entscheidend sei eine Kombination aus alltagsnaher Bewegung – etwa Treppensteigen statt Aufzug – und realistischen Arbeitszeiten, damit Beschäftigte nach Feierabend überhaupt Energie für Erholung haben.',
        },
      ],
      questions: [
        mcQ(1, [
          'Was ist laut Text eine Folge von zu langem Sitzen im Alltag?',
          'Das Risiko für Rücken- und Herz-Kreislauf-Beschwerden steigt.',
          'Die meisten Menschen arbeiten abends länger im Büro.',
          'Sportvereine verlieren jedes Jahr zahlreiche Mitglieder.',
          'a',
          'Im ersten Absatz werden Rückenschmerzen, Herz-Kreislauf-Erkrankungen und Schlafstörungen als Folgen genannt.',
          'تذكر الفقرة الأولى أن الجلوس الطويل يرفع خطر آلام الظهر وأمراض القلب واضطرابات النوم.',
        ]),
        mcQ(2, [
          'Was genau verbirgt sich hinter dem „Rezept für Bewegung“?',
          'Eine kostenlose Jahresmitgliedschaft in jedem Fitnessstudio.',
          'Eine schriftliche ärztliche Empfehlung für geprüfte Sportkurse im Verein.',
          'Ein spezielles Schmerzmittel für Büroangestellte.',
          'b',
          'Der Text erklärt, dass es eine schriftliche Empfehlung für geprüfte Sportgruppen in lokalen Vereinen ist.',
          'النص يوضح أنه توصية طبية مكتوبة للانضمام إلى مجموعات رياضية معتمدة في النوادي المحلية.',
        ]),
        mcQ(3, [
          'Warum wirkt das ärztlich empfohlene Rezept laut Erfahrung besonders gut?',
          'Weil Patientinnen und Patienten dadurch eher beginnen und dauerhaft dabeibleiben.',
          'Weil Krankenkassen sonst keine Arztbesuche mehr bezahlen.',
          'Weil die Kurse ausschließlich während der Arbeitszeit stattfinden.',
          'a',
          'Der zweite Absatz betont, dass sich mehr Menschen anmelden und langfristig teilnehmen.',
          'الفقرة الثانية تذكر أن التوصية الطبية تجعل المرضى يسجلون فعلياً ويستمرون على المدى الطويل.',
        ]),
        mcQ(4, [
          'Welches Ergebnis beobachtete die Klinik in Freiburg nach der Einführung aktiver Pausen?',
          'Die Beschäftigten mussten zwanzig Minuten länger arbeiten.',
          'Es gab zwölf Prozent weniger kurzfristige Krankmeldungen.',
          'Alle Verwaltungsangestellten wechselten in die Pflege.',
          'b',
          'Laut Personalrat gingen die kurzfristigen Krankmeldungen innerhalb eines Jahres um 12 Prozent zurück.',
          'بحسب مجلس العاملين، انخفضت الإجازات المرضية القصيرة بنسبة 12% خلال عام واحد.',
        ]),
        mcQ(5, [
          'Welche Einschränkung nennen Fachleute am Ende des Artikels?',
          'Bewegungsangebote nützen nur, wenn auch Alltag und Arbeitszeiten Erholung zulassen.',
          'Dehnübungen im Innenhof sind für Pflegekräfte gesundheitsschädlich.',
          'Treppensteigen kann ein Vereinstraining vollständig ersetzen.',
          'a',
          'Am Ende wird betont, dass punktuelle Angebote allein nicht genügen und realistische Arbeitszeiten nötig sind.',
          'يؤكد الخبراء في النهاية أن العروض المتفرقة لا تكفي وحدها دون أوقات عمل واقعية وحركة يومية.',
        ]),
      ],
    },
    {
      theme: 'Ausbildung & Beruf',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen · Sachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den Bericht über moderne Berufsausbildung und wähle die richtige Antwort (a, b oder c).',
      instructionsAr: 'اقرأ التقرير حول التدريب المهني الحديث واختر الإجابة الصحيحة (a أو b أو c).',
      texts: [
        {
          id: 't2-ausbildung',
          label: 'Sachtext',
          title: 'Mentoring-Programme: Wie Betriebe neue Auszubildende erfolgreich begleiten',
          body: 'Der Start in eine Berufsausbildung bedeutet für viele junge Menschen einen großen Umbruch: neue Fachbegriffe, frühe Arbeitszeiten und ungewohnte Verantwortung im Team. Besonders in den ersten sechs Monaten brechen manche Auszubildende ihren Vertrag ab, weil sie sich überfordert fühlen oder Missverständnisse nicht rechtzeitig angesprochen werden.\n\nUm dem entgegenzuwirken, führen immer mehr Betriebe feste Mentoring-Programme ein. Dabei wird jedem neuen Azubi eine erfahrene Mitarbeiterin oder ein älterer Auszubildender zur Seite gestellt. In kurzen wöchentlichen Gesprächen werden nicht nur fachliche Fragen geklärt, sondern auch praktische Tipps zum Alltag im Unternehmen gegeben – etwa zur Prüfungsvorbereitung oder zur Kommunikation mit Kundinnen und Kunden.\n\nBei einem mittelständischen Maschinenbauunternehmen in Augsburg hat sich die Abbruchquote seit Einführung der Patenschaften mehr als halbiert. Die Geschäftsleitung betont jedoch, dass Mentorinnen und Mentoren selbst ausreichend Zeit für diese Aufgabe benötigen. Nur wenn das Unternehmen die Gesprächszeiten offiziell als Arbeitszeit anerkennt, entsteht echtes Vertrauen.',
        },
      ],
      questions: [
        mcQ(1, [
          'Warum kommt es in den ersten sechs Ausbildungsmonaten häufiger zu Abbrüchen?',
          'Weil Auszubildende kein Gehalt während der Probezeit erhalten.',
          'Weil Überforderung und ungeklärte Missverständnisse auftreten können.',
          'Weil die Berufsschule erst im zweiten Lehrjahr beginnt.',
          'b',
          'Im ersten Absatz werden Überforderung und nicht angesprochene Missverständnisse als Gründe genannt.',
          'تذكر الفقرة الأولى أن الشعور بالضغط وسوء الفهم غير المعالج من أسباب التوقف المبكر.',
        ]),
        mcQ(2, [
          'Wer übernimmt im Mentoring-Programm die Begleitung der neuen Auszubildenden?',
          'Externe Beraterinnen der Arbeitsagentur.',
          'Erfahrene Mitarbeitende oder ältere Auszubildende im Betrieb.',
          'Ausschließlich die Geschäftsführung.',
          'b',
          'Im zweiten Absatz steht, dass eine erfahrene Mitarbeiterin oder ein älterer Azubi zur Seite gestellt wird.',
          'توضح الفقرة الثانية أن موظفاً ذا خبرة أو متدرباً أقدم يتولى مرافقة المتدرب الجديد.',
        ]),
        mcQ(3, [
          'Worüber sprechen Mentoren und Auszubildende in den wöchentlichen Treffen?',
          'Über Fachfragen sowie praktische Tipps für Betrieb und Prüfungen.',
          'Nur über private Freizeitpläne am Wochenende.',
          'Über Gehaltsverhandlungen mit der Personalabteilung.',
          'a',
          'Es werden sowohl fachliche Fragen als auch Alltagstipps (Prüfungsvorbereitung, Kundenkommunikation) besprochen.',
          'يناقشون الأسئلة المهنية بالإضافة إلى نصائح عملية للعمل والاستعداد للامتحانات.',
        ]),
        mcQ(4, [
          'Welchen Effekt hatte das Programm beim Unternehmen in Augsburg?',
          'Die Zahl der Ausbildungsabbrüche sank um mehr als die Hälfte.',
          'Die Ausbildungsdauer verkürzte sich auf ein Jahr.',
          'Es bewarben sich keine neuen Auszubildenden mehr.',
          'a',
          'Der dritte Absatz nennt ausdrücklich, dass sich die Abbruchquote mehr als halbiert hat.',
          'انخفضت نسبة الانسحاب من التدريب بأكثر من النصف في شركة أوغسبورغ.',
        ]),
        mcQ(5, [
          'Welche Voraussetzung nennt die Geschäftsleitung für erfolgreiches Mentoring?',
          'Mentoren sollten die Gespräche nach Feierabend ehrenamtlich führen.',
          'Die Gesprächszeiten müssen offiziell als Arbeitszeit anerkannt werden.',
          'Alle Gespräche müssen schriftlich benotet werden.',
          'b',
          'Der letzte Satz betont, dass die Zeit für Gespräche als reguläre Arbeitszeit gelten muss.',
          'تؤكد الإدارة أن نجاح الإرشاد يتطلب احتساب وقت الجلسات رسمياً ضمن ساعات العمل.',
        ]),
      ],
    },
    {
      theme: 'Wohnen & Alltag',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen · Sachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den Artikel über Mehrgenerationenhäuser und löse die 5 Aufgaben.',
      instructionsAr: 'اقرأ المقال عن السكن متعدد الأجيال وأجب عن الأسئلة الخمسة.',
      texts: [
        {
          id: 't2-wohnen',
          label: 'Sachtext',
          title: 'Wohnen für Hilfe: Wenn Studierende und Seniorinnen ein Dach teilen',
          body: 'In vielen deutschen Universitätsstädten sind bezahlbare Zimmer knapp, während gleichzeitig zahlreiche ältere Menschen allein in großen Häusern oder Wohnungen leben. Das Projekt „Wohnen für Hilfe“, das inzwischen in über dreißig Städten angeboten wird, bringt beide Gruppen zusammen. Die Grundregel ist einfach: Für jeden Quadratmeter Wohnfläche, den ein Studierender nutzt, leistet er pro Monat eine Stunde praktische Hilfe im Haushalt.\n\nDabei kann es sich um Einkäufe, Gartenarbeit, gemeinsame Spaziergänge oder Unterstützung am Computer handeln. Pflegeleistungen im medizinischen Sinn sind allerdings ausdrücklich ausgeschlossen. Neben der günstigen Miete – gezahlt werden meist nur die anteiligen Nebenkosten – schätzen beide Seiten vor allem die Gesellschaft.\n\nDamit das Zusammenleben harmonisch bleibt, führen Beratungsstellen vorab ausführliche Kennenlerngespräche und halten klare Absprachen schriftlich fest. Denn unterschiedliche Tagesrhythmen oder Vorstellungen von Ordnung lassen sich am besten vermeiden, wenn Erwartungen von Anfang an offen benannt werden.',
        },
      ],
      questions: [
        mcQ(1, [
          'Welches Problem versucht das Projekt „Wohnen für Hilfe“ zu lösen?',
          'Es verbindet Wohnungsmangel bei Studierenden mit freiem Wohnraum bei Älteren.',
          'Es baut neue Hochhäuser in kleinen Dörfern.',
          'Es ersetzt alle Studentenwohnheime durch Hotels.',
          'a',
          'Der erste Absatz beschreibt knappe Zimmer für Studierende und großen Wohnraum bei älteren Menschen.',
          'المشروع يربط بين نقص السكن للطلاب وتوفر مساحات سكنية كبيرة لدى كبار السن.',
        ]),
        mcQ(2, [
          'Wie berechnet sich der Umfang der vereinbarten Hilfe pro Monat?',
          'Jeder Studierende arbeitet fest 40 Stunden pro Woche.',
          'Pro Quadratmeter Wohnfläche wird eine Stunde Hilfe im Monat geleistet.',
          'Die Stundenzahl richtet sich nach den Prüfungsnoten.',
          'b',
          'Die Grundregel lautet: ein Quadratmeter entspricht einer Hilfestunde pro Monat.',
          'القاعدة الأساسية هي ساعة مساعدة واحدة شهرياً مقابل كل متر مربع من مساحة الغرفة.',
        ]),
        mcQ(3, [
          'Welche Tätigkeiten gehören NICHT zum Angebot des Projekts?',
          'Einkaufen und Hilfe am Computer.',
          'Gartenarbeit und gemeinsame Spaziergänge.',
          'Medizinische Pflegeleistungen.',
          'c',
          'Im zweiten Absatz heißt es ausdrücklich, dass Pflegeleistungen im medizinischen Sinn ausgeschlossen sind.',
          'تنص الفقرة الثانية صراحة على استبعاد خدمات الرعاية الطبية التمريضية.',
        ]),
        mcQ(4, [
          'Welche Kosten übernehmen die Studierenden in der Regel?',
          'Meistens nur ihren Anteil an den Nebenkosten.',
          'Die komplette Grundsteuer des gesamten Hauses.',
          'Gar keine Kosten, auch keine Strom- oder Heizkosten.',
          'a',
          'Laut Text werden meistens nur die anteiligen Nebenkosten bezahlt.',
          'يدفع الطلاب غالباً حصتهم فقط من المصاريف الإضافية (Nebenkosten).',
        ]),
        mcQ(5, [
          'Wie sorgen Beratungsstellen dafür, dass das Zusammenleben gut funktioniert?',
          'Sie überprüfen die Wohnung jede Woche unangekündigt.',
          'Sie organisieren Kennenlerngespräche und schriftliche Vereinbarungen.',
          'Sie verbieten Besuche von Freunden vollständig.',
          'b',
          'Im letzten Absatz werden ausführliche Kennenlerngespräche und schriftliche Absprachen genannt.',
          'تنظم مراكز الاستشارة جلسات تعارف مسبقة وتدوّن الاتفاقات بوضوح لمنع الخلافات.',
        ]),
      ],
    },
    {
      theme: 'Umwelt & Verkehr',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen · Sachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den Artikel über klimafreundliche Städte und löse die 5 Aufgaben.',
      instructionsAr: 'اقرأ المقال حول المدن الصديقة للمناخ وأجب عن الأسئلة الخمسة.',
      texts: [
        {
          id: 't2-umwelt',
          label: 'Sachtext',
          title: 'Schwammstädte: Wie mehr Grün und entsiegelte Flächen vor Hitze schützen',
          body: 'Lange Hitzewellen im Sommer und plötzlicher Starkregen stellen viele europäische Großstädte vor neue Herausforderungen. Wo Straßen, Parkplätze und Hinterhöfe fast vollständig asphaltiert sind, staut sich tagsüber die Hitze, und bei starken Gewittern kann das Regenwasser nicht schnell genug abfließen.\n\nStadtplaner setzen deshalb verstärkt auf das Konzept der „Schwammstadt“. Ähnlich wie ein Schwamm sollen begrünte Dächer, offene Wasserflächen, schattenspendende Bäume und durchlässige Pflastersteine Regenwasser vor Ort speichern. An heißen Tagen verdunstet diese Feuchtigkeit langsam und kühlt die Umgebungsluft spürbar ab.\n\nIn einem Pilotviertel in Leipzig wurden vor drei Jahren 400 Quadratmeter Beton entfernt und durch kleine Bauminseln sowie Regenbeete ersetzt. Messungen zeigten im darauffolgenden Sommer bis zu vier Grad niedrigere Temperaturen auf Straßenniveau. Zwar erfordern Umbau und Pflege anfangs zusätzliche kommunale Mittel, doch langfristig vermeiden Städte damit kostspielige Überschwemmungsschäden.',
        },
      ],
      questions: [
        mcQ(1, [
          'Warum verschärfen stark asphaltierte Flächen die Folgen von Extremwetter?',
          'Sie speichern Hitze und verhindern das schnelle Abfließen von Starkregen.',
          'Sie senken die Temperatur im Winter zu stark ab.',
          'Sie verhindern den Bau von Fahrradwegen.',
          'a',
          'Im ersten Absatz wird erklärt, dass sich auf Asphalt Hitze staut und Regenwasser nicht abfließen kann.',
          'الأسفلت يخزن الحرارة نهاراً ويمنع تصريف مياه الأمطار الغزيرة بسرعة.',
        ]),
        mcQ(2, [
          'Wie funktioniert das Prinzip einer „Schwammstadt“?',
          'Regenwasser wird durch begrünte Flächen gespeichert und kühlt bei Hitze durch Verdunstung.',
          'Alle Straßen werden unterirdisch mit Klimaanlagen gekühlt.',
          'Regenwasser wird sofort vollständig in Flüsse gepumpt.',
          'a',
          'Der zweite Absatz beschreibt Speicherung durch Grünflächen/Dächer und Kühlung durch Verdunstung.',
          'تقوم الفكرة على امتصاص مياه الأمطار في المساحات الخضراء وتبريد الهواء عند تبخرها.',
        ]),
        mcQ(3, [
          'Was wurde im Leipziger Pilotviertel konkret verändert?',
          'Es wurden 400 Quadratmeter Beton durch Bauminseln und Regenbeete ersetzt.',
          'Es wurde ein großes unterirdisches Parkhaus gebaut.',
          'Alle Wohnhäuser erhielten weiße Metalldächer.',
          'a',
          'Im dritten Absatz steht, dass 400 Quadratmeter Beton entfernt und durch Bauminseln und Regenbeete ersetzt wurden.',
          'أُزيلت 400 متر مربع من الخرسانة واستُبدلت بجزر أشجار وأحواض لتجميع الأمطار.',
        ]),
        mcQ(4, [
          'Welchen messbaren Erfolg brachten die Maßnahmen in Leipzig?',
          'Der Autoverkehr verringerte sich um die Hälfte.',
          'Die Lufttemperatur auf Straßenniveau war im Sommer bis zu vier Grad niedriger.',
          'Die Mietpreise fielen um vier Prozent.',
          'b',
          'Messungen ergaben bis zu vier Grad niedrigere Temperaturen im darauffolgenden Sommer.',
          'أظهرت القياسات انخفاض الحرارة في الشارع بما يصل إلى 4 درجات مئوية صيفاً.',
        ]),
        mcQ(5, [
          'Wie bewertet der Text die finanziellen Kosten solcher Umbauten?',
          'Sie sind anfangs hoch, sparen langfristig aber Geld durch weniger Überschwemmungsschäden.',
          'Sie werden komplett ohne kommunale Mittel umgesetzt.',
          'Sie lohnen sich wirtschaftlich nur in Küstenstädten.',
          'a',
          'Der Schlusssatz wägt anfängliche Kosten gegen vermiedene teure Überschwemmungsschäden ab.',
          'رغم التكلفة الأولية للتحويل والصيانة، توفر المدن على المدى الطويل تكاليف أضرار الفيضانات.',
        ]),
      ],
    },
  ],

  teil3: [
    buildTeil3Set({
      theme: 'Gesundheit & Pflege',
      ads: [
        ['A', 'Rückenschule Abendkurs', 'Sanftes Muskeltraining für Berufstätige, dienstags 19:00–20:00 Uhr. Zertifiziert – bis zu 80 % Kassen-Zuschuss.'],
        ['B', 'Pflege-Sprachkurs B2 Online', 'Fachdeutsch für Pflegekräfte: Übergaben, Dokumentation, Patientengespräche. Live-Abendtermine Mo & Mi.'],
        ['C', 'Zahnarztpraxis am Markt', 'Schmerzfreie Prophylaxe & Notdienst auch samstags 9–14 Uhr. Mehrsprachiges Team (DE/EN/AR).'],
        ['D', 'Ernährungsberatung Familien', 'Praxisnahe Tipps für gesundes Kochen mit Kindern. Einzelberatung vormittags, erste Stunde kostenlos.'],
        ['E', 'Schwimmkurs für Anfänger (Erwachsene)', 'Kleingruppen max. 6 Personen, sonntags im Hallenbad Nord. Keine Vorkenntnisse nötig.'],
        ['F', 'Apotheke Sonnenblick 24h-Lieferservice', 'Rezepte per App senden – kostenlose Lieferung im Stadtgebiet noch am selben Tag.'],
        ['G', 'Yoga für Schwangere', 'Atem- und Entspannungsübungen unter Hebammenleitung, donnerstags 17:30 Uhr im Studio Mitte.'],
        ['H', 'Erste-Hilfe-Kurs am Samstag', 'Offizieller Nachweis für Führerschein und Betrieb (9 UE). 09:00–17:00 Uhr, Zertifikat direkt zum Mitnehmen.'],
        ['I', 'Senioren-Bewegungstreff im Park', 'Kostenlose Gymnastik im Freien, montags und donnerstags um 10 Uhr – einfach vorbeikommen!'],
        ['J', 'Schlaf-Coaching Kompakt', 'Online-Workshop bei Einschlafproblemen und Schichtdienst. 4 Abende inkl. Übungsbuch, 69 €.'],
        ['K', 'Sanitätshaus Vital', 'Orthopädische Einlagen, Bandagen und Rollatoren – individuelle Anpassung ohne Wartezeit.'],
        ['L', 'Blutspende-Aktion Stadthalle', 'Freitag 13–19 Uhr. Alle Spender erhalten einen kostenlosen Gesundheitscheck und einen Imbiss.'],
      ],
      situations: [
        ['Herr Al-Mansoor arbeitet im Schichtdienst und kann abends oft stundenlang nicht einschlafen. Er sucht einen Online-Kurs.', 'J', ['A', 'B', 'x'], 'Anzeige J bietet Schlaf-Coaching speziell für Schichtdienst online an.', 'الإعلان J يقدم ورشة أونلاين لمشاكل النوم والعاملين بنظام المناوبات.'],
        ['Frau Lindner braucht bis Montag für ihren Führerschein einen offiziellen Erste-Hilfe-Nachweis.', 'H', ['L', 'C', 'x'], 'Anzeige H bietet am Samstag den offiziellen Erste-Hilfe-Kurs mit direktem Zertifikat.', 'الإعلان H يقدم دورة إسعافات أولية يوم السبت مع شهادة فورية.'],
        ['Samir arbeitet in einer Klinik und möchte abends online Fachdeutsch für Pflegeberichte üben.', 'B', ['A', 'J', 'x'], 'Anzeige B ist ein Online-Abendkurs für Fachdeutsch in der Pflege.', 'الإعلان B مخصص لتعلم الألمانية المهنية للتمريض أونلاين مساءً.'],
        ['Frau Weber sitzt den ganzen Tag im Büro, hat Rückenschmerzen und sucht abends einen Kurs mit Kassenzuschuss.', 'A', ['I', 'E', 'x'], 'Anzeige A bietet abends eine zertifizierte Rückenschule mit Kassen-Zuschuss.', 'الإعلان A يقدم تمارين للظهر مساءً بدعم من التأمين الصحي.'],
        ['Karim kann noch nicht schwimmen und möchte am Wochenende in einer kleinen Gruppe anfangen.', 'E', ['I', 'A', 'x'], 'Anzeige E bietet sonntags Schwimmkurse für erwachsene Anfänger in Kleingruppen.', 'الإعلان E يقدم دورة سباحة للبالغين المبتدئين يوم الأحد.'],
        ['Herr Bergmann (74) sucht kostenlose Bewegung an der frischen Luft ohne vorherige Anmeldung.', 'I', ['A', 'K', 'x'], 'Anzeige I ist ein kostenloser Senioren-Bewegungstreff im Park ohne Anmeldung.', 'الإعلان I يوفر رياضة مجانية لكبار السن في الحديقة دون تسجيل مسبق.'],
        ['Familie Haddad sucht eine Kinderärztin, die am Sonntagabend Hausbesuche macht.', 'x', ['C', 'D', 'F'], 'Keine Anzeige bietet sonntagabendliche Hausbesuche einer Kinderärztin an → x.', 'لا يوجد إعلان يقدم زيارات منزلية لطبيبة أطفال مساء الأحد ← x.'],
        ['Nadia ist im sechsten Monat schwanger und möchte sich unter fachlicher Leitung entspannen.', 'G', ['D', 'J', 'x'], 'Anzeige G bietet Yoga für Schwangere unter Hebammenleitung.', 'الإعلان G يقدم يوغا للحوامل بإشراف قابلة متخصصة.'],
        ['Tarik hat am Samstag plötzlich starke Zahnschmerzen und sucht eine Praxis mit arabischsprachigem Personal.', 'C', ['F', 'L', 'x'], 'Anzeige C hat samstags Notdienst und ein Team, das auch Arabisch spricht.', 'الإعلان C لديه طوارئ أسنان يوم السبت وفريق يتحدث العربية.'],
        ['Frau Klein liegt mit Fieber im Bett und möchte ihr Rezept noch heute nach Hause geliefert bekommen.', 'F', ['K', 'C', 'x'], 'Anzeige F liefert Medikamente nach App-Rezept noch am selben Tag kostenlos.', 'الإعلان F يوصل الأدوية في نفس اليوم مجاناً عبر التطبيق.'],
      ],
    }),
    buildTeil3Set({
      theme: 'Ausbildung & Beruf',
      ads: [
        ['A', 'Bewerbungsfoto Express', 'Professionelle Porträts für Lebenslauf & LinkedIn in 20 Minuten – inkl. digitaler Retusche, 39 €.'],
        ['B', 'IHK-Infoabend Duale Ausbildung', 'Kostenlose Beratung für Schulabgänger & internationale Bewerber. Donnerstag 18 Uhr, Anmeldung online.'],
        ['C', 'Pflegefachkraft-Ausbildung ab Oktober', 'Klinikum Süd sucht Auszubildende (ab B2). 1.340 € im 1. Jahr, Wohnheimzimmer verfügbar!'],
        ['D', 'IT-Bootcamp Webentwicklung (Vollzeit)', '12 Wochen praxisnahes Programmieren, Bildungsgutschein der Arbeitsagentur wird akzeptiert.'],
        ['E', 'Anerkennungsberatung Beruf & Studium', 'Kostenlose Prüfung ausländischer Zeugnisse jeden Dienstag & Freitag. Bitte Übersetzungen mitbringen.'],
        ['F', 'Minijob Bäckerei-Verkauf (morgens)', 'Freundliche Aushilfe Sa & So 7–12 Uhr gesucht. 538 €/Monat, gute Deutschkenntnisse (B1).'],
        ['G', 'Bewerbungstraining & Vorstellungsgespräch', 'Einzelcoaching für Jobsuchende: Anschreiben-Check und simuliertes Interview auf Deutsch. Online buchbar.'],
        ['H', 'Ausbildung Mechatroniker (m/w/d)', 'TechnikWerk GmbH bietet 3,5-jährige Ausbildung inkl. Prüfungsvorbereitung und Deutschlandticket.'],
        ['I', 'Coworking Space „Stadtwerk“', 'Flexibler Schreibtisch, Highspeed-WLAN & Meetingräume ab 15 €/Tag – ideal für Freelancer.'],
        ['J', 'Beglaubigte Übersetzungen Blitzservice', 'Urkunden, Diplome & Zeugnisse (AR/FR/EN → DE) in 48 Stunden durch vereidigte Übersetzer.'],
        ['K', 'Führerschein Klasse B Intensivkurs', 'Theorie in 7 Tagen, Fahrstunden auf Automatik oder Schaltwagen. Ratenzahlung möglich.'],
        ['L', 'Sommerpraktikum Gastronomie & Hotel', '4 Wochen bezahltes Orientierungspraktikum im 4-Sterne-Hotel Alpenblick inkl. Verpflegung.'],
      ],
      situations: [
        ['Youssef hat ein Ingenieurdiplom aus Marokko und möchte wissen, wie es in Deutschland anerkannt wird.', 'E', ['B', 'J', 'x'], 'Anzeige E bietet kostenlose Anerkennungsberatung für ausländische Abschlüsse.', 'الإعلان E يقدم استشارة مجانية لمعادلة الشهادات الأجنبية.'],
        ['Salma sucht eine Ausbildungsstelle in der Pflege mit Wohnmöglichkeit und mindestens 1.300 € Vergütung.', 'C', ['H', 'L', 'x'], 'Anzeige C bietet eine Pflegeausbildung mit 1.340 € und Wohnheimzimmer.', 'الإعلان C يعرض تكويناً في التمريض براتب 1340 يورو وغرفة سكن.'],
        ['Amine möchte seine arabischen Zeugnisse sehr schnell amtlich ins Deutsche übersetzen lassen.', 'J', ['E', 'G', 'x'], 'Anzeige J liefert beglaubigte Übersetzungen (u. a. Arabisch → Deutsch) in 48 Stunden.', 'الإعلان J يوفر ترجمة محلفة من العربية للألمانية خلال 48 ساعة.'],
        ['Lina hat nächste Woche ein wichtiges Vorstellungsgespräch und möchte das Interview online üben.', 'G', ['A', 'B', 'x'], 'Anzeige G bietet Online-Einzelcoaching inkl. simuliertem Vorstellungsgespräch.', 'الإعلان G يقدم تدريباً فردياً أونلاين لمحاكاة مقابلة العمل.'],
        ['Mehdi sucht einen Nebenjob am Wochenende, weil er unter der Woche einen Deutschkurs besucht.', 'F', ['L', 'D', 'x'], 'Anzeige F sucht eine Aushilfe am Samstag und Sonntag morgens.', 'الإعلان F يطلب موظفاً بدوام جزئي يومي السبت والأحد صباحاً.'],
        ['Sara möchte einen kostenlosen juristischen Anwalt für ein Arbeitsgerichtsverfahren finden.', 'x', ['E', 'G', 'B'], 'Keine Anzeige bietet kostenlose Rechtsvertretung vor dem Arbeitsgericht → x.', 'لا يوجد إعلان يقدم محامياً مجانياً لقضايا محكمة العمل ← x.'],
        ['Jonas arbeitet selbstständig und sucht für drei Tage einen ruhigen Arbeitsplatz mit Konferenzraum.', 'I', ['D', 'A', 'x'], 'Anzeige I vermietet flexible Arbeitsplätze und Meetingräume tageweise.', 'الإعلان I يوفر مكاتب عمل مرنة وغرف اجتماعات بنظام اليومي.'],
        ['Nour interessiert sich für Technik und sucht eine Ausbildung, bei der auch das Deutschlandticket bezahlt wird.', 'H', ['C', 'D', 'x'], 'Anzeige H bietet eine Mechatroniker-Ausbildung inkl. Deutschlandticket.', 'الإعلان H يعرض تدريباً مهنياً في الميكاترونيك يشمل تذكرة Deutschlandticket.'],
        ['Karima hat einen Bildungsgutschein der Arbeitsagentur und möchte Vollzeit programmieren lernen.', 'D', ['H', 'I', 'x'], 'Anzeige D ist ein Vollzeit-IT-Bootcamp mit Annahme von Bildungsgutscheinen.', 'الإعلان D دورة برمجة بدوام كامل تقبل قسيمة التعليم من مكتب العمل.'],
        ['Omar möchte vier Wochen lang bezahlt in den Hotelbetrieb hineinschnuppern, bevor er sich bewirbt.', 'L', ['F', 'B', 'x'], 'Anzeige L bietet ein vierwöchiges bezahltes Orientierungspraktikum im Hotel.', 'الإعلان L يعرض تدريباً استكشافياً مدفوع الأجر لمدة 4 أسابيع في فندق.'],
      ],
    }),
    buildTeil3Set({
      theme: 'Wohnen & Alltag',
      ads: [
        ['A', 'Möbel-Secondhand „Holz & Herz“', 'Gepflegte Schreibtische, Regale und Sofas zu fairen Preisen. Lieferung bis zur Wohnungstür 25 €.'],
        ['B', 'Mieterverein Rechtsberatung', 'Hilfe bei Nebenkostenabrechnung, Mieterhöhung und Kündigung. Beratung für Mitglieder ab 7 €/Monat.'],
        ['C', 'Umzugs-Transporter mieten', 'Sprinter 3,5t inkl. Sackkarre & 100 km frei ab 59 €/Tag. Auch sonntags abholbar!'],
        ['D', 'Schlüsseldienst FairFix 24h', 'Türöffnung zum Festpreis ab 69 € ohne versteckte Nachtzuschläge. In 25 Minuten vor Ort.'],
        ['E', '2-Zimmer-WG sucht Mitbewohner/in', 'Helles 16-m²-Zimmer nahe U-Bahn, 460 € warm inkl. WLAN. Nichtraucher, ab 1. des Monats.'],
        ['F', 'Nachhilfe & Hausaufgabenhilfe', 'Erfahrene Lehramtsstudentin hilft Kindern (Klasse 1–7) in Mathe und Deutsch – direkt bei Ihnen zu Hause.'],
        ['G', 'Waschsalon „Sauber-Blitz“', 'Große 14-kg-Maschinen für Bettdecken & Teppiche. Täglich 6–22 Uhr geöffnet, Kartenzahlung möglich.'],
        ['H', 'Klavierstimmer & Reparatur', 'Meisterbetrieb stimmt Klaviere und Flügel im ganzen Stadtgebiet. Termine nach Vereinbarung.'],
        ['I', 'Fahrradwerkstatt RadFix', 'Platter Reifen oder defekte Bremsen? Sofortreparatur ohne Termin, Mo–Sa 9–18 Uhr.'],
        ['J', 'Energieberatung Verbraucherzentrale', 'Kostenloser Vor-Ort-Check für Heizkosten und Stromspar-Tipps in Mietwohnungen.'],
        ['K', 'Tierpension „Pfötchen-Glück“', 'Liebevolle Betreuung für Hunde und Katzen während Ihres Urlaubs. Kleintiere auf Anfrage.'],
        ['L', 'Bürgerbüro Online-Terminservice', 'Wohnsitz anmelden, Meldebescheinigung beantragen – buchen Sie Ihren Wunschtermin bequem digital.'],
      ],
      situations: [
        ['Bilal ist neu in die Stadt gezogen und muss innerhalb von 14 Tagen seinen Wohnsitz anmelden.', 'L', ['B', 'E', 'x'], 'Anzeige L bietet Online-Termine im Bürgerbüro für die Wohnsitzanmeldung.', 'الإعلان L يتيح حجز موعد إلكتروني لتسجيل عنوان السكن (Anmeldung).'],
        ['Frau Schneider findet ihre Nebenkostenabrechnung viel zu hoch und sucht kompetente Hilfe.', 'B', ['J', 'L', 'x'], 'Anzeige B (Mieterverein) berät speziell zu Nebenkostenabrechnungen.', 'الإعلان B (جمعية المستأجرين) يقدم استشارة حول فواتير المصاريف الإضافية.'],
        ['Hanna zieht am Sonntag mit Freunden um und braucht für einen Tag einen günstigen Transporter.', 'C', ['A', 'D', 'x'], 'Anzeige C vermietet Transporter inklusive Sackkarre auch sonntags.', 'الإعلان C يؤجر شاحنة نقل صغيرة حتى يوم الأحد.'],
        ['Yassin hat sich abends aus seiner Wohnung ausgesperrt und sucht eine seriöse Türöffnung mit Festpreis.', 'D', ['C', 'B', 'x'], 'Anzeige D öffnet Türen rund um die Uhr zum transparenten Festpreis.', 'الإعلان D خدمة فتح أقفال 24 ساعة بسعر ثابت دون رسوم خفية.'],
        ['Familie Kaya fährt zwei Wochen in den Urlaub und sucht eine zuverlässige Betreuung für ihre Katze.', 'K', ['F', 'G', 'x'], 'Anzeige K betreut Hunde und Katzen während des Urlaubs.', 'الإعلان K يقدم رعاية للقطط والكلاب أثناء السفر.'],
        ['Mona sucht eine kostenlose 4-Zimmer-Wohnung im Stadtzentrum zur Sofortmiete.', 'x', ['E', 'A', 'B'], 'Keine Anzeige bietet eine kostenlose 4-Zimmer-Wohnung an → x.', 'لا يوجد إعلان يعرض شقة مجانية من 4 غرف ← x.'],
        ['Denis sucht günstige gebrauchte Möbel für sein erstes Zimmer und möchte sie geliefert bekommen.', 'A', ['C', 'E', 'x'], 'Anzeige A verkauft Secondhand-Möbel inklusive Lieferung für 25 €.', 'الإعلان A يبيع أثاثاً مستعملاً بحالة جيدة مع التوصيل.'],
        ['Leila möchte ihre große Winterbettdecke waschen, die nicht in ihre normale Waschmaschine passt.', 'G', ['A', 'J', 'x'], 'Anzeige G hat 14-kg-Maschinen speziell für Bettdecken.', 'الإعلان G مغسلة مزودة بغسالات كبيرة 14 كغ مناسبة للأغطية الشتوية.'],
        ['Herr Wolf möchte ohne Termin sofort die defekte Bremse seines Fahrrads reparieren lassen.', 'I', ['C', 'H', 'x'], 'Anzeige I bietet Sofortreparatur für Fahrräder ohne Termin.', 'الإعلان I يقدم إصلاحاً فورياً لفرامل الدراجة دون موعد مسبق.'],
        ['Amina möchte ihre hohen Heiz- und Stromkosten senken und sucht eine kostenlose Beratung.', 'J', ['B', 'G', 'x'], 'Anzeige J bietet einen kostenlosen Energie-Check für Mietwohnungen.', 'الإعلان J يقدم استشارة مجانية لتوفير الكهرباء والتدفئة.'],
      ],
    }),
    buildTeil3Set({
      theme: 'Umwelt & Verkehr',
      ads: [
        ['A', 'StadtRad E-Bike-Verleih', 'Elektrofahrräder an 40 Stationen – erste 30 Minuten kostenlos für Inhaber des Deutschlandtickets.'],
        ['B', 'Repair-Café Bürgerhaus', 'Jeden ersten Samstag 14–17 Uhr: Ehrenamtliche helfen kostenlos beim Reparieren von Elektrogeräten & Kleidung.'],
        ['C', 'Carsharing „MobilTeilen“', 'Elektro-Kleinwagen ab 2,90 €/Stunde ohne Grundgebühr. Buchung per App, Parken im Zentrum inklusive.'],
        ['D', 'Balkonkraftwerk Komplettset', '800-Watt-Solarmodul inkl. Halterung und Beratung zur Anmeldung. 399 € inkl. Abholung.'],
        ['E', 'Bio-Gemüsekiste vom Hof', 'Wöchentlich frisches regionales Obst & Gemüse ohne Plastikverpackung direkt vor die Haustür.'],
        ['F', 'Nachtzug-Spezial nach Wien & Zürich', 'Bequem im Schlaf- oder Liegewagen über Nacht reisen – Sparpreis ab 39 €, Fahrradmitnahme möglich.'],
        ['G', 'ADFC Fahrrad-Codierung', 'Schutz vor Diebstahl: Wir gravieren Ihren persönlichen Code am Freitag 15–18 Uhr (15 €).'],
        ['H', 'Kleidertausch-Party im Jugendzentrum', 'Bring bis zu 5 saubere Kleidungsstücke mit und nimm dir kostenlos neue Lieblingsstücke! Eintritt frei.'],
        ['I', 'Fahrschule ÖkoDrive', 'Spritspar-Training (2 Stunden) für Führerscheinbesitzer: Bis zu 20 % weniger Kraftstoff verbrauchen.'],
        ['J', 'Wertstoffhof Süd', 'Kostenlose Abgabe von Altglas, Papier, Elektroschrott und Sperrmüll bis 2 m³. Di–Sa 8–16 Uhr.'],
        ['K', 'Garten-Workshop „Bienenfreundlicher Balkon“', 'Samstag 10–12 Uhr in der Gärtnerei Grün. Welche Blumen Insekten helfen – inkl. Saatgut, 12 €.'],
        ['L', 'Mitfahrbörse „GemeinsamPendeln“', 'Finde Kolleginnen und Kollegen auf deiner täglichen Strecke zur Arbeit und teile die Fahrtkosten.'],
      ],
      situations: [
        ['Timo hat ein Deutschlandticket und möchte für kurze Strecken kostenlos ein E-Bike testen.', 'A', ['C', 'G', 'x'], 'Anzeige A bietet die ersten 30 Minuten E-Bike kostenlos für Deutschlandticket-Inhaber.', 'الإعلان A يتيح 30 دقيقة مجانية للدراجة الكهربائية لحاملي تذكرة Deutschlandticket.'],
        ['Nadine möchte ihren defekten Wasserkocher nicht wegwerfen, sondern gemeinsam mit Experten reparieren.', 'B', ['J', 'D', 'x'], 'Anzeige B (Repair-Café) hilft kostenlos bei der Reparatur von Elektrogeräten.', 'الإعلان B (مقهى الإصلاح) يساعد مجاناً في إصلاح الأجهزة الكهربائية.'],
        ['Herr Krüger fährt täglich 45 Kilometer mit dem Auto zur Arbeit und möchte Fahrtkosten mit anderen teilen.', 'L', ['C', 'I', 'x'], 'Anzeige L ist eine Mitfahrbörse speziell für tägliche Pendelstrecken.', 'الإعلان L منصة مشاركة الطريق للموظفين لتقاسم تكاليف التنقل اليومي.'],
        ['Farah möchte umweltfreundlich über Nacht nach Zürich fahren und ihr Fahrrad mitnehmen.', 'F', ['A', 'C', 'x'], 'Anzeige F bietet Nachtzüge nach Zürich inklusive Fahrradmitnahme.', 'الإعلان F يعرض قطارات ليلية إلى زيورخ مع إمكانية اصطحاب الدراجة.'],
        ['Familie Brandt sucht unverpacktes Bio-Gemüse aus der Region mit wöchentlicher Lieferung.', 'E', ['K', 'H', 'x'], 'Anzeige E liefert wöchentlich regionales Bio-Gemüse ohne Plastik.', 'الإعلان E يوصل خضاراً عضوية إقليمية أسبوعياً دون تغليف بلاستيكي.'],
        ['Malik sucht ein günstiges Flugticket nach Tokio für den nächsten Sonntag.', 'x', ['F', 'C', 'L'], 'Keine Anzeige bietet Flugtickets nach Tokio an → x.', 'لا يوجد إعلان يعرض تذاكر طيران إلى طوكيو ← x.'],
        ['Elena möchte ihren Balkon so bepflanzen, dass Bienen und Hummeln Nahrung finden.', 'K', ['D', 'E', 'x'], 'Anzeige K ist ein Workshop für einen bienenfreundlichen Balkon inkl. Saatgut.', 'الإعلان K ورشة عمل لزراعة شرفة صديقة للنحل تشمل البذور.'],
        ['Sami möchte seinen alten kaputten Fernseher und Kartons am Samstag kostenlos entsorgen.', 'J', ['B', 'H', 'x'], 'Anzeige J nimmt Elektroschrott und Papier samstags kostenlos entgegen.', 'الإعلان J يستقبل الأجهزة التالفة والورق مجاناً يوم السبت.'],
        ['Julia möchte ihren Kleiderschrank auffrischen, ohne Geld auszugeben und ohne neue Mode zu kaufen.', 'H', ['B', 'E', 'x'], 'Anzeige H organisiert eine kostenlose Kleidertausch-Party.', 'الإعلان H ينظم فعالية مجانية لتبادل الملابس.'],
        ['Lukas möchte lernen, wie er mit seinem eigenen Auto deutlich weniger Benzin verbraucht.', 'I', ['C', 'L', 'x'], 'Anzeige I bietet ein zweistündiges Spritspar-Training an.', 'الإعلان I يقدم تدريباً على القيادة الاقتصادية لتوفير الوقود.'],
      ],
    }),
  ],
};

/* ============================================================================
 * 2. SPRACHBAUSTEINE TEIL 1 (10 GAPS a/b/c) & TEIL 2 (10 GAPS + WORTKASTEN a–o)
 * ============================================================================ */

export const MID_SPRACHBAUSTEINE_SETS: Record<LiveSprachbausteinePart, readonly TelcSprachbausteineSet[]> = {
  teil1: [
    buildSb1Set(
      'Gesundheit & Pflege',
      'E-Mail an eine Kollegin: Neuer Dienstplan & Fortbildung',
      `Liebe Samira,

vielen Dank [1] deine schnelle Nachricht! Ich freue mich sehr, [2] wir im nächsten Monat wieder gemeinsam im Frühdienst arbeiten. Letzte Woche [3] ich leider eine starke Erkältung, weshalb ich drei Tage zu Hause bleiben musste. Zum Glück geht es mir inzwischen viel [4].

Gestern hat die Stationsleitung mitgeteilt, dass am 14. Mai eine wichtige Fortbildung zur digitalen Pflegedokumentation stattfindet. [5] die Teilnahme freiwillig ist, möchte ich mich unbedingt anmelden. Die Kollegin, mit [6] ich gestern gesprochen habe, meinte, dass der Kurs sehr praxisnah sei.

Hast du vielleicht Lust, nach der Schicht noch einen Kaffee zu trinken, [7] wir den Urlaubsplan abstimmen können? Wenn du Zeit [8], könnten wir uns direkt um 15 Uhr in der Cafeteria treffen. Bitte sag mir bis Donnerstag [9], ob es bei dir klappt. Ich freue mich [10] ein baldiges Wiedersehen!

Herzliche Grüße
Nadia`,
      [
        ['Ergänze Lücke [1]: vielen Dank [1] deine schnelle Nachricht!', 'für', 'über', 'auf', 'a', 'Feste Verbindung: sich bedanken / vielen Dank für + Akkusativ.', 'التعبير الصحيح هو vielen Dank für (شكراً على).'],
        ['Ergänze Lücke [2]: Ich freue mich sehr, [2] wir ... arbeiten.', 'dass', 'ob', 'weil', 'a', 'Nach „sich freuen“ folgt ein Inhaltssatz mit „dass“.', 'بعد الفعل sich freuen نستخدم أداة الربط dass.'],
        ['Ergänze Lücke [3]: Letzte Woche [3] ich leider eine starke Erkältung.', 'hatte', 'habe', 'war', 'a', 'Bei „haben“ in der Vergangenheit steht standardmäßig das Präteritum „hatte“.', 'مع الفعل haben في الماضي نستخدم Präteritum أي hatte.'],
        ['Ergänze Lücke [4]: Zum Glück geht es mir inzwischen viel [4].', 'besser', 'gut', 'am besten', 'a', 'Nach „viel“ steht der Komparativ: viel besser.', 'بعد viel نستخدم صيغة المقارنة besser.'],
        ['Ergänze Lücke [5]: [5] die Teilnahme freiwillig ist, möchte ich mich anmelden.', 'Obwohl', 'Weil', 'Deshalb', 'a', 'Gegensatz mit Verb am Ende: konzessive Konjunktion „Obwohl“.', 'للتعبير عن التناقض مع فعل في نهاية الجملة نستخدم Obwohl.'],
        ['Ergänze Lücke [6]: Die Kollegin, mit [6] ich gesprochen habe ...', 'der', 'die', 'dem', 'a', '„mit“ + Dativ feminin („die Kollegin“) → mit der.', 'حرف الجر mit يتطلب الداتيف ومع المؤنث يكون اسم الموصول der.'],
        ['Ergänze Lücke [7]: ... [7] wir den Urlaubsplan abstimmen können?', 'damit', 'um', 'sondern', 'a', 'Finalsatz mit Subjekt und konjugiertem Verb am Ende → damit.', 'جملة غاية تحتوي على فاعل وفعل مصرف في النهاية تتطلب damit.'],
        ['Ergänze Lücke [8]: Wenn du Zeit [8], könnten wir uns treffen.', 'hättest', 'hast gehabt', 'wirst', 'a', 'Höflicher Vorschlag im Konjunktiv II: Wenn du Zeit hättest, könnten wir …', 'للاقتراح المهذب نستخدم صيغة Konjunktiv II وهي hättest.'],
        ['Ergänze Lücke [9]: Bitte sag mir bis Donnerstag [9], ob es klappt.', 'Bescheid', 'Antwort', 'Nachricht', 'a', 'Feste Wendung im Deutschen: jemandem Bescheid sagen.', 'التعبير الاصطلاحي الثابت هو Bescheid sagen (يُعلم/يُخبر).'],
        ['Ergänze Lücke [10]: Ich freue mich [10] ein baldiges Wiedersehen!', 'auf', 'über', 'an', 'a', 'Zukünftiges Ereignis → sich freuen auf + Akkusativ.', 'عندما يكون الحدث في المستقبل نستخدم sich freuen auf.'],
      ]
    ),
    buildSb1Set(
      'Ausbildung & Beruf',
      'Bewerbung um ein Praktikum im IT-Support',
      `Sehr geehrte Frau Keller,

mit großem Interesse habe ich Ihre Anzeige gelesen, in [1] Sie einen Praktikanten für den IT-Support suchen. Da ich mich derzeit gezielt [2] eine Ausbildung als Fachinformatiker vorbereite, möchte ich erste praktische Erfahrungen in Ihrem Unternehmen sammeln.

Schon während der Schulzeit habe ich mich intensiv mit Netzwerken beschäftigt und häufig [3] geholfen, Computerprobleme zu lösen. Besonders wichtig ist es [4], auch in stressigen Situationen ruhig und freundlich zu bleiben. Im vergangenen Sommer [5] ich bereits einen vierwöchigen Zertifikatskurs absolviert, in dem wir moderne Betriebssysteme eingerichtet haben.

Ich würde mich sehr freuen, [6] Sie mir die Gelegenheit zu einem persönlichen Gespräch geben. Selbstverständlich bin ich bereit, die erforderlichen Unterlagen vollständig [7]. Mein Praktikum [8] idealerweise Anfang September beginnen und sechs Wochen dauern.

[9] Fragen stehe ich Ihnen jederzeit gern telefonisch oder per E-Mail zur Verfügung. Vielen Dank im Voraus für Ihre Zeit und [10] Mühe.

Mit freundlichen Grüßen
Youssef Benali`,
      [
        ['Ergänze Lücke [1]: Ihre Anzeige, in [1] Sie einen Praktikanten suchen.', 'der', 'die', 'dem', 'a', '„die Anzeige“ (feminin) + „in“ (Wo? → Dativ) → in der.', 'كلمة Anzeige مؤنث وبعد in في حالة الداتيف نستخدم اسم الموصول der.'],
        ['Ergänze Lücke [2]: ... mich gezielt [2] eine Ausbildung vorbereite.', 'auf', 'für', 'über', 'a', 'Feste Verbindung: sich vorbereiten auf + Akkusativ.', 'الفعل sich vorbereiten يرتبط بحرف الجر auf.'],
        ['Ergänze Lücke [3]: ... und häufig [3] geholfen, Probleme zu lösen.', 'anderen', 'andere', 'anderer', 'a', '„helfen“ verlangt den Dativ Plural → anderen.', 'الفعل helfen يتطلب الداتيف، والجمع في الداتيف هو anderen.'],
        ['Ergänze Lücke [4]: Besonders wichtig ist es [4], ruhig zu bleiben.', 'mir', 'mich', 'ich', 'a', '„etwas ist jemandem wichtig“ steht mit Dativ → mir.', 'التركيب ist mir wichtig يتطلب الضمير في حالة الداتيف.'],
        ['Ergänze Lücke [5]: Im vergangenen Sommer [5] ich einen Kurs absolviert.', 'habe', 'bin', 'wurde', 'a', '„absolvieren“ bildet das Perfekt mit „haben“.', 'الفعل absolvieren يُبنى في الماضي التام مع haben.'],
        ['Ergänze Lücke [6]: Ich würde mich freuen, [6] Sie mir die Gelegenheit geben.', 'wenn', 'ob', 'als', 'a', 'Nach „Ich würde mich freuen“ steht im Deutschen ein Bedingungssatz mit „wenn“.', 'بعد Ich würde mich freuen نستخدم أداة الشرط wenn.'],
        ['Ergänze Lücke [7]: ... die Unterlagen vollständig [7].', 'nachzureichen', 'zu nachreichen', 'nachreichen', 'a', 'Trennbares Verb „nachreichen“ im Infinitiv mit „zu“ → nachzureichen.', 'الفعل المنفصل nachreichen توضع zu في وسطه: nachzureichen.'],
        ['Ergänze Lücke [8]: Mein Praktikum [8] idealerweise Anfang September beginnen.', 'könnte', 'muss worden', 'sei', 'a', 'Höflicher Wunsch/Vorschlag im Konjunktiv II → könnte beginnen.', 'للتعبير المهذب عن الاقتراح نستخدم könnte.'],
        ['Ergänze Lücke [9]: [9] Fragen stehe ich Ihnen jederzeit zur Verfügung.', 'Bei', 'Wegen', 'Seit', 'a', 'Formelle Schlussformel: Bei Fragen stehe ich Ihnen zur Verfügung.', 'الصيغة الرسمية الصحيحة هي Bei Fragen (في حال وجود أسئلة).'],
        ['Ergänze Lücke [10]: Vielen Dank für Ihre Zeit und [10] Mühe.', 'Ihre', 'Ihrer', 'Ihren', 'a', '„für“ + Akkusativ feminin („die Mühe“) → Ihre Mühe.', 'حرف الجر für يتطلب النصب ومع المؤنث نستخدم Ihre.'],
      ]
    ),
    buildSb1Set(
      'Wohnen & Alltag',
      'Mitteilung an die Hausverwaltung: Heizung & Treppenhaus',
      `Sehr geehrte Damen und Herren,

ich wohne seit zwei Jahren [1] zweiten Stock Ihres Hauses in der Lindenstraße 18. Leider muss ich Ihnen mitteilen, [2] die Heizung in meinem Wohnzimmer seit Montag nicht mehr richtig warm wird. Obwohl ich das Ventil vollständig aufgedreht [3], bleibt der Heizkörper fast kalt.

Ich habe bereits versucht, die Heizung selbst zu entlüften, [4] das Problem besteht weiterhin. Da die Temperaturen nachts bereits unter fünf Grad sinken, bitte ich Sie, möglichst bald einen Handwerker [5]. Am besten bin ich montags und mittwochs ab 16 Uhr zu erreichen; an den anderen Tagen [6] meine Nachbarin Frau Sommer die Tür öffnen.

Außerdem möchte ich Sie [7] hinweisen, dass die Lampe im Erdgeschoss seit einer Woche defekt ist. Gerade am Abend ist das Treppenhaus dadurch sehr dunkel, [8] für ältere Bewohner gefährlich sein kann.

Über eine kurze Rückmeldung, [9] der Techniker vorbeikommt, wäre ich Ihnen sehr dankbar. Vielen Dank im Voraus für [10] schnelle Hilfe!

Mit freundlichen Grüßen
Tarik Mansour`,
      [
        ['Ergänze Lücke [1]: ich wohne seit zwei Jahren [1] zweiten Stock.', 'im', 'am', 'ins', 'a', 'Ortsangabe (Wo?) mit „Stock“: im (= in dem) zweiten Stock.', 'للدلالة على الطابق نستخدم im zweiten Stock.'],
        ['Ergänze Lücke [2]: ... mitteilen, [2] die Heizung nicht warm wird.', 'dass', 'ob', 'weil', 'a', 'Nach „mitteilen“ folgt ein Nebensatz mit „dass“.', 'بعد الفعل mitteilen نستخدم أداة الربط dass.'],
        ['Ergänze Lücke [3]: Obwohl ich das Ventil aufgedreht [3], ...', 'habe', 'bin', 'hat', 'a', 'Perfekt von „aufdrehen“ in der 1. Person Singular → habe.', 'الماضي التام من aufdrehen مع ich يأخذ habe.'],
        ['Ergänze Lücke [4]: Ich habe es versucht, [4] das Problem besteht weiterhin.', 'aber', 'weil', 'sodass', 'a', 'Hauptsatz mit Gegensatz (Verb an Position 2) → aber.', 'الربط بين جملتين رئيسيتين متناقضتين يتطلب aber.'],
        ['Ergänze Lücke [5]: ... bitte ich Sie, einen Handwerker [5].', 'zu schicken', 'schicken', 'geschickt', 'a', 'Nach „bitten“ folgt eine Infinitivkonstruktion mit „zu“ → zu schicken.', 'بعد الفعل bitten نستخدم المصدر مسبوقاً بـ zu.'],
        ['Ergänze Lücke [6]: ... an den anderen Tagen [6] meine Nachbarin die Tür öffnen.', 'könnte', 'könnten', 'kannst', 'a', '3. Person Singular („meine Nachbarin“) im Konjunktiv II → könnte.', 'مع المفرد الغائب نستخدم صيغة könnte.'],
        ['Ergänze Lücke [7]: Außerdem möchte ich Sie [7] hinweisen, dass ...', 'darauf', 'dafür', 'damit', 'a', 'Feste Verbindung: hinweisen auf → Pronominaladverb „darauf“.', 'الفعل hinweisen يأخذ حرف الجر auf، ومع جملة dass نستخدم darauf.'],
        ['Ergänze Lücke [8]: ... sehr dunkel, [8] für ältere Bewohner gefährlich sein kann.', 'was', 'das', 'welches', 'a', 'Relativpronomen für einen ganzen vorangehenden Satz → was.', 'عند الإشارة لجملة كاملة سابقة نستخدم اسم الموصول was.'],
        ['Ergänze Lücke [9]: ... Rückmeldung, [9] der Techniker vorbeikommt.', 'wann', 'wenn', 'als', 'a', 'Indirekte Frage nach dem Zeitpunkt → wann.', 'للسؤال غير المباشر عن الوقت نستخدم wann.'],
        ['Ergänze Lücke [10]: Vielen Dank für [10] schnelle Hilfe!', 'Ihre', 'Ihrem', 'Ihren', 'a', '„für“ + Akkusativ feminin („die Hilfe“) → Ihre.', 'بعد für في حالة النصب للمؤنث نستخدم Ihre.'],
      ]
    ),
    buildSb1Set(
      'Umwelt & Verkehr',
      'Erfahrungsbericht: Ein Monat ohne eigenes Auto',
      `Liebe Leserinnen und Leser,

vor zwei Monaten habe ich beschlossen, mein Auto vier Wochen lang stehen [1] und alle Wege mit Fahrrad und Bahn zurückzulegen. Am Anfang war ich unsicher, [2] das im Alltag mit Arbeit und Einkäufen wirklich funktioniert. Doch schon nach wenigen Tagen merkte ich, [3] entspannt die Fahrt im Regionalzug sein kann.

Statt im morgendlichen Stau zu stehen, konnte ich während [4] Fahrt Nachrichten lesen oder Vokabeln wiederholen. Für größere Einkäufe lieh ich mir zweimal ein Lastenrad [5] einem Nachbarn aus. Besonders überrascht hat mich, wie viel Geld ich in diesem Monat gespart [6].

Natürlich gab es auch Momente, in [7] mir das Auto fehlte – zum Beispiel bei starkem Regen. Trotzdem [8] ich das Experiment sofort wiederholen. Wer in einer gut angebundenen Stadt lebt, [9] auf ein eigenes Fahrzeug oft problemlos verzichten. Probieren Sie es einfach [10] eine Woche lang aus!

Viele Grüße
Katrin Weber`,
      [
        ['Ergänze Lücke [1]: ... mein Auto vier Wochen lang stehen [1].', 'zu lassen', 'lassen', 'gelassen', 'a', 'Nach „beschließen“ folgt „zu + Infinitiv“ → stehen zu lassen.', 'بعد الفعل beschließen نستخدم zu مع المصدر.'],
        ['Ergänze Lücke [2]: Am Anfang war ich unsicher, [2] das funktioniert.', 'ob', 'dass', 'weil', 'a', 'Unsicherheit / indirekte Ja-Nein-Frage → ob.', 'للتعبير عن عدم اليقين والسؤال غير المباشر نستخدم ob.'],
        ['Ergänze Lücke [3]: ... merkte ich, [3] entspannt die Fahrt sein kann.', 'wie', 'was', 'als', 'a', 'Gradfrage vor einem Adjektiv („entspannt“) → wie entspannt.', 'قبل الصفة للتعبير عن الدرجة (كم هو مريح) نستخدم wie.'],
        ['Ergänze Lücke [4]: ... während [4] Fahrt Nachrichten lesen.', 'der', 'die', 'dem', 'a', '„während“ + Genitiv feminin („die Fahrt“) → während der Fahrt.', 'حرف الجر während يتطلب Genitiv ومع المؤنث يصبح der.'],
        ['Ergänze Lücke [5]: ... lieh ich mir ein Lastenrad [5] einem Nachbarn aus.', 'von', 'zu', 'auf', 'a', 'Feste Verbindung: sich etwas von jemandem ausleihen.', 'الفعل ausleihen يرتبط بحرف الجر von (يستعير من).'],
        ['Ergänze Lücke [6]: ... wie viel Geld ich gespart [6].', 'habe', 'bin', 'hatte gewesen', 'a', 'Perfekt von „sparen“ in der 1. Person Singular → habe.', 'الماضي التام من الفعل sparen يأخذ الفعل المساعد habe.'],
        ['Ergänze Lücke [7]: Momente, in [7] mir das Auto fehlte.', 'denen', 'die', 'dem', 'a', 'Relativpronomen Dativ Plural („die Momente“) → in denen.', 'اسم الموصول في حالة الداتيف للجمع هو denen.'],
        ['Ergänze Lücke [8]: Trotzdem [8] ich das Experiment sofort wiederholen.', 'würde', 'werde sein', 'hätte', 'a', 'Konjunktiv II mit Infinitiv („wiederholen“) → würde wiederholen.', 'للتعبير عن الاستعداد في صيغة الشرط نستخدم würde + المصدر.'],
        ['Ergänze Lücke [9]: Wer in einer Stadt lebt, [9] oft verzichten.', 'kann', 'können', 'kannst', 'a', 'Das Relativpronomen „wer“ steht immer in der 3. Person Singular → kann.', 'الضمير wer يُصرف دائماً مع المفرد الغائب، لذا نستخدم kann.'],
        ['Ergänze Lücke [10]: Probieren Sie es einfach [10] eine Woche lang aus!', 'mal', 'denn', 'doch nicht', 'a', 'Modalpartikel „einfach mal“ macht eine Aufforderung freundlich und ungezwungen.', 'الأداة mal تجعل الدعوة والتشجيع لطيفاً وطبيعياً في الألمانية.'],
      ]
    ),
  ],

  teil2: [
    buildSb2Set({
      theme: 'Gesundheit & Pflege',
      textTitle: 'Formelle Beschwerde: Verzögerung bei der Kostenübernahme',
      clozeText: `Sehr geehrte Damen und Herren,

vor sechs Wochen habe ich bei Ihrer Krankenkasse einen Antrag auf Kostenübernahme für meinen ärztlich verordneten Rückenkurs [1]. Sämtliche erforderlichen Unterlagen, [2] die Bescheinigung meiner Hausärztin sowie die Kursbestätigung, lagen dem Schreiben vollständig bei.

Bislang habe ich jedoch weder eine schriftliche Bewilligung [3] eine Zwischennachricht erhalten. Bei meiner telefonischen [4] am vergangenen Dienstag wurde mir zugesichert, dass mein Vorgang noch in derselben Woche bearbeitet [5]. Da der Kurs bereits in zehn Tagen beginnt, bin ich [6] eine rasche Entscheidung angewiesen.

Ich bitte Sie daher [7], meinen Antrag umgehend zu prüfen und mir das Ergebnis schriftlich [8]. Sollte noch ein Dokument fehlen, werde ich dieses selbstverständlich sofort [9]. Für Ihre baldige Rückmeldung bedanke ich mich im [10].

Mit freundlichen Grüßen
Mona Al-Khatib`,
      words: [
        'eingereicht', 'einschließlich', 'noch', 'Nachfrage', 'werde',
        'auf', 'höflich', 'mitzuteilen', 'nachreichen', 'Voraus',
        'abgelehnt', 'trotzdem', 'wäre', 'gegen', 'zufällig',
      ],
      gaps: [
        ['a', ['k', 'i', 'g'], 'Feste Wendung: einen Antrag einreichen → eingereicht.', 'التعبير الرسمي لتقديم طلب هو einen Antrag einreichen.'],
        ['b', ['l', 'f', 'n'], '„einschließlich“ (= inklusive) zählt die beigefügten Unterlagen auf.', 'كلمة einschließlich تعني (بما في ذلك / شاملاً).'],
        ['c', ['l', 'o', 'f'], 'Zweiteiliger Konnektor: weder … noch …', 'التركيب المزدوج للنفي هو دائماً weder ... noch.'],
        ['d', ['j', 'k', 'b'], 'Nomen für das Nachfragen am Telefon: telefonische Nachfrage.', 'الاسم المناسب للاستفسار الهاتفي هو Nachfrage.'],
        ['e', ['m', 'a', 'i'], 'Indirekte Rede (Konjunktiv I Passiv): bearbeitet werde.', 'في الكلام المنقول المبني للمجهول نستخدم werde.'],
        ['f', ['n', 'b', 'l'], 'Feste Wendung: auf etwas angewiesen sein.', 'التعبير الثابت هو auf etwas angewiesen sein (يعتمد على/يحتاج بشدة إلى).'],
        ['g', ['o', 'k', 'c'], 'Formelles Adverb bei einer Bitte: höflich bitten.', 'الظرف الرسمي المناسب للطلب هو höflich (بأدب/بلطف).'],
        ['h', ['i', 'a', 'e'], '„bitten + zu + Infinitiv“ beim trennbaren Verb mitteilen → mitzuteilen.', 'بعد الفعل bitten نستخدم المصدر مع zu فتصبح mitzuteilen.'],
        ['i', ['h', 'a', 'k'], 'Nach „werde“ (Futur I) steht der reine Infinitiv → nachreichen.', 'بعد الفعل المساعد werde يأتي المصدر بدون zu وهو nachreichen.'],
        ['j', ['d', 'g', 'o'], 'Standard-Schlussformel: im Voraus danken.', 'الصيغة الرسمية القياسية هي im Voraus (مقدماً).'],
      ],
    }),
    buildSb2Set({
      theme: 'Ausbildung & Beruf',
      textTitle: 'Informationsanfrage: Berufsbegleitender Sprachkurs B2/C1',
      clozeText: `Sehr geehrte Damen und Herren,

auf Ihrer Website bin ich auf Ihr Angebot für berufsbegleitende Deutschkurse [1] geworden. Da ich seit vier Monaten als angehende Pflegefachkraft in einer Klinik arbeite, möchte ich meine sprachlichen Kenntnisse gezielt [2].

Besonders wichtig wäre mir, dass der Unterricht erst nach 17 Uhr [3], da ich überwiegend im Frühdienst eingeteilt bin. Könnten Sie mir bitte mitteilen, welche Kurstermine im kommenden Quartal [4] sind und wie viele Teilnehmende maximal in einer Gruppe lernen?

Darüber [5] würde ich gern erfahren, ob die Kursgebühren durch das BAMF [6] werden können. In diesem [7] würde ich die erforderliche Teilnahmeberechtigung umgehend bei meinem Arbeitgeber beantragen.

Falls vor Kursbeginn ein Einstufungstest [8] ist, stehe ich Ihnen nächste Woche dienstags oder donnerstags gern zur [9]. Vielen Dank für Ihre Mühe und Ihre [10] Antwort.

Mit freundlichen Grüßen
Karim El Amrani`,
      words: [
        'aufmerksam', 'vertiefen', 'stattfindet', 'verfügbar', 'hinaus',
        'gefördert', 'Fall', 'erforderlich', 'Verfügung', 'baldige',
        'vergessen', 'kündigen', 'storniert', 'selten', 'Grund',
      ],
      gaps: [
        ['a', ['k', 'd', 'n'], 'Feste Wendung: auf etwas aufmerksam werden.', 'التعبير الاصطلاحي الصحيح هو auf etwas aufmerksam werden (يلفت انتباهه).'],
        ['b', ['l', 'c', 'm'], 'Kenntnisse gezielt „vertiefen“ (= verbessern und erweitern).', 'الفعل المناسب لتعميق المهارات اللغوية هو vertiefen.'],
        ['c', ['m', 'f', 'b'], 'Ein Kurs / Unterricht „findet statt“ (im Nebensatz: stattfindet).', 'الفعل المناسب لموعد انعقاد الدرس هو stattfindet.'],
        ['d', ['n', 'a', 'h'], 'Freie Kurstermine sind „verfügbar“.', 'الصفة المناسبة للمواعيد المتاحة هي verfügbar.'],
        ['e', ['o', 'g', 'i'], 'Fester Textverknüpfer: Darüber hinaus (= außerdem).', 'أداة الربط الرسمية بمعنى (علاوة على ذلك) هي Darüber hinaus.'],
        ['f', ['m', 'k', 'l'], 'Passiv: Kursgebühren werden finanziell „gefördert“.', 'المبني للمجهول المناسب للدعم المالي للدورات هو gefördert.'],
        ['g', ['o', 'i', 'e'], 'Feste Wendung: In diesem Fall …', 'التعبير الصحيح هو In diesem Fall (في هذه الحالة).'],
        ['h', ['d', 'j', 'n'], 'Prädikatives Adjektiv: ein Test ist „erforderlich“ (= notwendig).', 'الصفة المناسبة لـ (ضروري/مطلوب) هي erforderlich.'],
        ['i', ['g', 'o', 'e'], 'Feste Wendung: jemandem zur Verfügung stehen.', 'التعبير الرسمي الثابت هو zur Verfügung stehen (تحت التصرف).'],
        ['j', ['n', 'a', 'h'], 'Formelle Grußformel vor dem Ende: Ihre baldige Antwort.', 'الصفة الرسمية لرد سريع هي baldige.'],
      ],
    }),
    buildSb2Set({
      theme: 'Wohnen & Alltag',
      textTitle: 'Wohnungsbewerbung: Interesse an der 2-Zimmer-Wohnung',
      clozeText: `Sehr geehrter Herr Berger,

mit großem Interesse habe ich Ihr Inserat für die helle 2-Zimmer-Wohnung in der Gartenstraße [1]. Da ich zum 1. Oktober eine unbefristete Stelle als Mechatroniker in Ihrer Stadt [2], suche ich ein ruhiges und langfristiges Zuhause.

Ich bin 27 Jahre alt, Nichtraucher und [3] über ein regelmäßiges monatliches Einkommen. Die geforderte Kaution kann ich selbstverständlich vor Schlüsselübergabe vollständig [4]. Eine positive Schufa-Auskunft [5] meine letzten drei Gehaltsabrechnungen sende ich Ihnen bereits im Anhang.

Mir ist ein respektvolles und [6] Verhältnis zur Hausgemeinschaft sehr wichtig. Da ich handwerklich geschickt bin, kümmere ich mich auch gern sorgfältig [7] kleinere Pflegearbeiten rund um Balkon und Wohnung.

Über eine Einladung zu einem persönlichen [8] würde ich mich außerordentlich freuen. Zeitlich bin ich ab dem kommenden Montag sehr [9] und richte mich gern nach Ihrem Terminvorschlag. Vielen Dank im Voraus für Ihre [10].

Mit freundlichen Grüßen
Amine Tahiri`,
      words: [
        'entdeckt', 'antrete', 'verfüge', 'überweisen', 'sowie',
        'harmonisches', 'um', 'Besichtigungstermin', 'flexibel', 'Rückmeldung',
        'gekündigt', 'verweigere', 'entgegen', 'schwierig', 'Rechnung',
      ],
      gaps: [
        ['a', ['k', 'd', 'c'], 'Ein Inserat „entdecken“ (Perfekt: habe … entdeckt).', 'الفعل المناسب لاكتشاف/رؤية إعلان هو entdeckt.'],
        ['b', ['l', 'c', 'd'], 'Feste Wendung: eine neue Stelle antreten → antrete.', 'التعبير المهني لبدء وظيفة جديدة هو eine Stelle antreten.'],
        ['c', ['l', 'b', 'a'], 'Feste Wendung: über ein Einkommen verfügen → verfüge.', 'الفعل الرسمي لامتلاك دخل منتظم هو verfügen über.'],
        ['d', ['k', 'b', 'l'], 'Geld/Kaution auf ein Konto „überweisen“.', 'الفعل المناسب لتحويل مبلغ التأمين البنكي هو überweisen.'],
        ['e', ['m', 'g', 'i'], 'Aufzählung im formellen Stil: Schufa-Auskunft „sowie“ Gehaltsabrechnungen.', 'أداة الربط الرسمية للتعداد (وكذلك) هي sowie.'],
        ['f', ['n', 'i', 'e'], 'Ein „harmonisches“ Verhältnis zur Hausgemeinschaft.', 'الصفة المناسبة لعلاقة طيبة ومتناغمة مع الجيران هي harmonisches.'],
        ['g', ['m', 'e', 'i'], 'Feste Verbindung: sich kümmern um + Akkusativ.', 'الفعل sich kümmern يرتبط دائماً بحرف الجر um.'],
        ['h', ['o', 'j', 'f'], 'Bei der Wohnungssuche bittet man um einen „Besichtigungstermin“.', 'الاسم المناسب لموعد معاينة الشقة هو Besichtigungstermin.'],
        ['i', ['n', 'f', 'm'], 'Zeitlich „flexibel“ sein (= sich leicht nach Terminen richten können).', 'الصفة المناسبة للمرونة في المواعيد هي flexibel.'],
        ['j', ['o', 'h', 'k'], 'Standardformel: Vielen Dank für Ihre Rückmeldung.', 'التعبير الختامي الشائع هو Rückmeldung (الرد).'],
      ],
    }),
    buildSb2Set({
      theme: 'Umwelt & Verkehr',
      textTitle: 'Stellungnahme: Mehr Fahrradstraßen in unserer Innenstadt',
      clozeText: `Sehr geehrte Damen und Herren im Stadtrat,

als tägliche Berufspendlerin verfolge ich die aktuelle Diskussion über die geplante Fahrradstraße in der Bahnhofsallee mit großer [1]. Aus meiner Sicht ist dieses Vorhaben ein wichtiger Schritt, um den innerstädtischen Verkehr sicherer und [2] zu gestalten.

Derzeit kommt es während der Hauptverkehrszeiten immer wieder zu gefährlichen [3] zwischen Autos und Radfahrenden, weil der vorhandene Radweg deutlich zu schmal ist. Eine klar markierte Fahrradstraße würde nicht nur die Sicherheit erhöhen, [4] auch mehr Bürgerinnen und Bürger zum Umstieg vom Auto motivieren.

Gleichzeitig halte ich es für [5], die Anliegen der lokalen Geschäfte ernst zu nehmen. Deshalb schlage ich vor, feste Lieferzonen für den Vormittag [6] und zusätzliche Abstellplätze direkt vor den Läden zu schaffen. Erfahrungen aus anderen Städten [7], dass ruhigere Einkaufsstraßen langfristig sogar mehr Laufkundschaft anziehen.

Ich hoffe sehr, dass mein Vorschlag in Ihrer nächsten Sitzung [8] findet. Gern nehme ich auch an der öffentlichen Bürgerversammlung im Mai [9]. Vielen Dank für Ihr [10] für eine lebenswerte Stadt!

Mit freundlichen Grüßen
Laura Hoffmann`,
      words: [
        'Zustimmung', 'klimafreundlicher', 'Situationen', 'sondern', 'sinnvoll',
        'einzurichten', 'belegen', 'Berücksichtigung', 'teil', 'Engagement',
        'Ablehnung', 'obwohl', 'verhindern', 'Verbot', 'selten',
      ],
      gaps: [
        ['a', ['k', 'n', 'j'], 'Der restliche Brief unterstützt das Projekt klar → mit großer „Zustimmung“.', 'الرسالة تؤيد المشروع، لذا الكلمة المناسبة هي Zustimmung (موافقة/تأييد).'],
        ['b', ['o', 'e', 'k'], 'Komparativ parallel zu „sicherer“: sicherer und „klimafreundlicher“.', 'موازاةً لـ sicherer نستخدم صيغة المقارنة klimafreundlicher (أكثر صداقة للمناخ).'],
        ['c', ['n', 'h', 'a'], 'Gefährliche „Situationen“ im Straßenverkehr.', 'الاسم المناسب للمواقف الخطرة في المرور هو Situationen.'],
        ['d', ['l', 'o', 'i'], 'Zweiteiliger Konnektor: nicht nur …, sondern auch …', 'التركيب المزدوج هو دائماً nicht nur ... sondern auch.'],
        ['e', ['o', 'b', 'k'], 'Feste Wendung: etwas für sinnvoll halten.', 'التعبير الصحيح هو etwas für sinnvoll halten (يراه منطقياً ومفيداً).'],
        ['f', ['m', 'g', 'i'], 'Trennbares Verb „einrichten“ + „zu“ → einzurichten.', 'الفعل المنفصل einrichten مع zu يصبح einzurichten.'],
        ['g', ['m', 'f', 'a'], 'Erfahrungen/Studien „belegen“ (= zeigen nachweislich), dass …', 'الفعل الرسمي بمعنى (تُثبت/تُبرهن التجارب) هو belegen.'],
        ['h', ['n', 'a', 'j'], 'Funktionsverbgefüge: Berücksichtigung finden (= berücksichtigt werden).', 'التعبير الرسمي Berücksichtigung finden يعني (يؤخذ بعين الاعتبار).'],
        ['i', ['l', 'd', 'o'], 'Trennbares Verb „teilnehmen“ → nehme … teil.', 'البادئة المنفصلة للفعل teilnehmen في نهاية الجملة هي teil.'],
        ['j', ['k', 'n', 'c'], 'Positive Schlussformel: Vielen Dank für Ihr Engagement.', 'الكلمة المناسبة لشكر الجهود هي Engagement (التزام/جهد).'],
      ],
    }),
  ],
};

/* ============================================================================
 * 3. HÖREN TEIL 1, TEIL 2, TEIL 3 (B1 & B2 · 4 THEMATIC SETS EACH)
 * ============================================================================ */

export const MID_HOEREN_SETS: Record<LiveHoerenPart, readonly TelcHoerenSet[]> = {
  teil1: [
    {
      theme: 'Gesundheit & Pflege',
      audioContextDe: 'Fünf kurze Radio-Meldungen aus Gesundheit, Arbeit und Alltag (Globalverstehen).',
      transcript: [
        { speaker: 'Meldung 1', text: 'Das Gesundheitsministerium startet eine Kampagne für mehr Ersthelfer. Wer einen Auffrischungskurs beim Roten Kreuz besucht, erhält im Herbst 50 Prozent Rabatt.' },
        { speaker: 'Meldung 2', text: 'In drei großen Kliniken in Hessen testen Pflegekräfte seit Montag leichte Exoskelette, die beim Heben von Patientinnen und Patienten den Rücken entlasten sollen.' },
        { speaker: 'Meldung 3', text: 'Wegen einer technischen Wartung ist das elektronische Rezept-Portal am Sonntag zwischen 2 und 5 Uhr morgens nicht erreichbar. Papier-Rezepte bleiben davon unberührt.' },
        { speaker: 'Meldung 4', text: 'Die Krankenkassen melden einen Rekord bei digitalen Gesundheitskursen: Besonders Ernährungs- und Rückentrainings werden inzwischen lieber per Video absolviert.' },
        { speaker: 'Meldung 5', text: 'Ab sofort dürfen Apotheken in Baden-Württemberg neben Grippeimpfungen auch kostenlose Blutdruck-Checks ohne vorherigen Termin anbieten.' },
      ],
      questions: [
        rfQ(1, 'Auffrischungskurse in Erster Hilfe sind im Herbst komplett kostenlos.', 'falsch', 'Es gibt 50 Prozent Rabatt, nicht 100 Prozent.', 'الخصم هو 50% فقط وليس مجانياً بالكامل.'),
        rfQ(2, 'In Hessen werden technische Hilfsmittel getestet, um den Rücken von Pflegekräften zu schonen.', 'richtig', 'Exoskelette sollen beim Heben den Rücken entlasten.', 'يتم اختبار هياكل مساعدة لتخفيف الضغط عن ظهر الممرضين.'),
        rfQ(3, 'Am Sonntagmorgen funktionieren Rezepte auf Papier problemlos weiter.', 'richtig', 'Papier-Rezepte sind von der Wartung nicht betroffen.', 'الوصفات الورقية تبقى تعمل بشكل طبيعي أثناء الصيانة.'),
        rfQ(4, 'Immer mehr Menschen nutzen Online-Kurse für Ernährung und Rückentraining.', 'richtig', 'Die Meldung nennt einen Rekord bei digitalen Gesundheitskursen.', 'تزايد الإقبال القياسي على الدورات الصحية الرقمية عبر الفيديو.'),
        rfQ(5, 'Für den Blutdruck-Check in der Apotheke braucht man immer einen Termin.', 'falsch', 'Der Check wird ausdrücklich ohne vorherigen Termin angeboten.', 'فحص ضغط الدم متاح دون الحاجة لموعد مسبق.'),
      ],
    },
    {
      theme: 'Ausbildung & Beruf',
      audioContextDe: 'Fünf kurze Arbeitsmarkt-Nachrichten aus dem Deutschlandfunk (Richtig / Falsch).',
      transcript: [
        { speaker: 'Meldung 1', text: 'Die Handwerkskammern berichten, dass in diesem Jahr besonders viele junge Frauen eine Ausbildung in der Elektrotechnik begonnen haben – ein Plus von 14 Prozent.' },
        { speaker: 'Meldung 2', text: 'Die große Berufsmesse „Zukunft Dual“ zieht wegen Umbauarbeiten von der Messehalle Ost ins Kongresszentrum am Hauptbahnhof um. Der Eintritt bleibt frei.' },
        { speaker: 'Meldung 3', text: 'Ab Januar steigt die gesetzliche Mindestvergütung für Auszubildende im ersten Lehrjahr erneut an, um die höheren Lebenshaltungskosten auszugleichen.' },
        { speaker: 'Meldung 4', text: 'Ein mittelständisches IT-Unternehmen in Nürnberg bietet allen Mitarbeitenden ab sofort die Möglichkeit, vier Wochen pro Jahr aus dem europäischen Ausland zu arbeiten.' },
        { speaker: 'Meldung 5', text: 'Die Arbeitsagentur warnt vor gefälschten Stellenanzeigen in sozialen Netzwerken, die vorab Bearbeitungsgebühren von Bewerbern verlangen.' },
      ],
      questions: [
        rfQ(1, 'In der Elektrotechnik haben mehr junge Frauen als im Vorjahr eine Ausbildung gestartet.', 'richtig', 'Es wird ein Plus von 14 Prozent gemeldet.', 'ارتفع عدد الشابات في تدريب الهندسة الكهربائية بنسبة 14%.'),
        rfQ(2, 'Besucher der Berufsmesse „Zukunft Dual“ müssen dieses Jahr Eintritt bezahlen.', 'falsch', 'Der Ort ändert sich, aber der Eintritt bleibt frei.', 'الموقع تغيّر فقط لكن الدخول يبقى مجانياً.'),
        rfQ(3, 'Die Mindestvergütung im ersten Ausbildungsjahr wird ab Januar erhöht.', 'richtig', 'Sie steigt erneut an, um höhere Lebenshaltungskosten auszugleichen.', 'يرتفع الحد الأدنى لراتب المتدربين في السنة الأولى ابتداءً من يناير.'),
        rfQ(4, 'Das Nürnberger IT-Unternehmen erlaubt mobiles Arbeiten aus dem europäischen Ausland.', 'richtig', 'Mitarbeitende dürfen vier Wochen pro Jahr aus dem europäischen Ausland arbeiten.', 'تسمح الشركة بالعمل عن بُعد من الدول الأوروبية لمدة 4 أسابيع سنوياً.'),
        rfQ(5, 'Seriöse Arbeitgeber verlangen häufig vorab eine Gebühr für Bewerbungen.', 'falsch', 'Die Arbeitsagentur warnt ausdrücklich vor solchen gefälschten Anzeigen.', 'مكتب العمل يحذّر من الإعلانات المزيفة التي تطلب رسوماً مسبقة.'),
      ],
    },
    {
      theme: 'Wohnen & Alltag',
      audioContextDe: 'Fünf kurze Lokalnachrichten zu Wohnen, Verbraucherschutz und Stadtentwicklung.',
      transcript: [
        { speaker: 'Meldung 1', text: 'Die Stadtwerke erweitern das Fernwärmenetz im Westen der Stadt. Während der Bauarbeiten bleibt die Schillerstraße zwei Wochen lang für Autos gesperrt, Fußgänger kommen durch.' },
        { speaker: 'Meldung 2', text: 'Verbraucherschützer raten Mietern, ihre jährliche Nebenkostenabrechnung genau zu prüfen, da fast jede dritte Abrechnung formale Fehler enthält.' },
        { speaker: 'Meldung 3', text: 'Die Stadtbibliothek verlängert ihre Öffnungszeiten ab dem kommenden Monat: Donnerstags können Besucher nun bis 21 Uhr lernen und Medien ausleihen.' },
        { speaker: 'Meldung 4', text: 'Auf dem ehemaligen Fabrikgelände am Fluss entstehen 180 neue Wohnungen, von denen die Hälfte dauerhaft mit günstiger Sozialmiete vermietet werden soll.' },
        { speaker: 'Meldung 5', text: 'Wegen des Feiertags am Donnerstag verschiebt sich die Abholung der Biotonne in allen Stadtteilen um genau einen Tag nach hinten.' },
      ],
      questions: [
        rfQ(1, 'Fußgänger können die Schillerstraße trotz der Bauarbeiten weiterhin passieren.', 'richtig', 'Nur für Autos ist die Straße gesperrt; Fußgänger kommen durch.', 'الشارع مغلق للسيارات فقط أما المشاة فيمكنهم المرور.'),
        rfQ(2, 'Laut Verbraucherschutz sind fast alle Nebenkostenabrechnungen fehlerfrei.', 'falsch', 'Fast jede dritte Abrechnung enthält formale Fehler.', 'قرابة ثلث الفواتير تحتوي على أخطاء شكلية.'),
        rfQ(3, 'Die Stadtbibliothek schließt donnerstags künftig erst um 21 Uhr.', 'richtig', 'Ab dem kommenden Monat ist donnerstags bis 21 Uhr geöffnet.', 'تمدد المكتبة ساعات عملها يوم الخميس حتى الساعة التاسعة مساءً.'),
        rfQ(4, 'Alle 180 neuen Wohnungen am Fluss sind Luxuswohnungen ohne Sozialbindung.', 'falsch', 'Die Hälfte der Wohnungen hat dauerhaft eine günstige Sozialmiete.', 'نصف الشقق الجديدة مخصصة للإيجار الاجتماعي المخفض.'),
        rfQ(5, 'Die Biotonne wird diese Woche wegen des Feiertags einen Tag später geleert.', 'richtig', 'Die Abholung verschiebt sich um genau einen Tag nach hinten.', 'تتأخر عملية جمع النفايات العضوية يوماً واحداً بسبب العطلة.'),
      ],
    },
    {
      theme: 'Umwelt & Verkehr',
      audioContextDe: 'Fünf aktuelle Verkehrsmeldungen und Umwelt-Kurznachrichten im Radio.',
      transcript: [
        { speaker: 'Meldung 1', text: 'Die Deutsche Bahn setzt auf der Strecke München–Stuttgart ab Dezember zusätzliche Doppelstockzüge ein, wodurch täglich 4.000 weitere Sitzplätze entstehen.' },
        { speaker: 'Meldung 2', text: 'In der Innenstadt werden am Samstag fünf neue Schnellladesäulen für Elektroautos in Betrieb genommen. Während des Ladevorgangs entfällt die Parkgebühr für zwei Stunden.' },
        { speaker: 'Meldung 3', text: 'Die regionale Bahnlinie RB12 fällt am Wochenende zwischen Nordbahnhof und Flughafen aus. Ein Schienenersatzverkehr mit Bussen fährt alle zwanzig Minuten.' },
        { speaker: 'Meldung 4', text: 'Immer mehr Supermärkte testen Mehrwegboxen an der Frischetheke für Käse und Salate. Kunden zahlen zwei Euro Pfand und geben die Box beim nächsten Einkauf zurück.' },
        { speaker: 'Meldung 5', text: 'Der geplante Stadtwald-Lauf findet trotz leichtem Regen wie geplant am Sonntagmorgen um 9 Uhr statt; nur bei Gewitter würde der Start verschoben.' },
      ],
      questions: [
        rfQ(1, 'Zwischen München und Stuttgart gibt es ab Dezember mehr Sitzplätze im Zug.', 'richtig', 'Durch zusätzliche Doppelstockzüge entstehen 4.000 weitere Sitzplätze.', 'القطارات الإضافية توفر 4000 مقعد إضافي يومياً.'),
        rfQ(2, 'Autofahrer müssen an den neuen Schnellladesäulen sofort hohe Parkgebühren zahlen.', 'falsch', 'Während des Ladens entfällt die Parkgebühr für zwei Stunden.', 'رسوم الوقوف مجانية لمدة ساعتين أثناء الشحن.'),
        rfQ(3, 'Am Wochenende fahren Ersatzbusse statt der Regionalbahn RB12 zum Flughafen.', 'richtig', 'Ein Schienenersatzverkehr mit Bussen verkehrt im 20-Minuten-Takt.', 'تعمل حافلات بديلة كل 20 دقيقة بدلاً من القطار الإقليمي.'),
        rfQ(4, 'Die neuen Mehrwegboxen im Supermarkt kosten zwei Euro Pfand.', 'richtig', 'Kunden zahlen zwei Euro Pfand und geben die Box später zurück.', 'يدفع الزبون يوروين تأميناً (Pfand) ويسترده عند إرجاع العلبة.'),
        rfQ(5, 'Bei leichtem Regen wird der Stadtwald-Lauf sofort abgesagt.', 'falsch', 'Er findet bei leichtem Regen statt und würde nur bei Gewitter verschoben.', 'السباق يقام رغم المطر الخفيف ولا يؤجل إلا عند العواصف الرعدية.'),
      ],
    },
  ],

  teil2: [
    {
      theme: 'Gesundheit & Pflege',
      audioContextDe: 'Radio-Interview mit Dr. Miriam Lange über gesunde Ernährung im Schichtdienst (Detailverstehen).',
      transcript: [
        { speaker: 'Moderator', text: 'Willkommen im Gesundheitsmagazin! Frau Dr. Lange, warum fällt gesunde Ernährung Menschen im Nacht- oder Schichtdienst besonders schwer?' },
        { speaker: 'Dr. Lange', text: 'Unser Körper folgt einer inneren Uhr. Nachts arbeitet die Verdauung deutlich langsamer. Wer um drei Uhr morgens schweres Fast Food isst, fühlt sich oft müde und schläft nach der Schicht schlechter.' },
        { speaker: 'Moderator', text: 'Was empfehlen Sie stattdessen für die Nachtschicht?' },
        { speaker: 'Dr. Lange', text: 'Am besten eine warme, aber leichte Mahlzeit vor Mitternacht – etwa eine Gemüsesuppe oder Vollkornbrot mit Quark. In den frühen Morgenstunden reichen Nüsse, Naturjoghurt oder ein Stück Obst.' },
        { speaker: 'Moderator', text: 'Und wie sieht es mit Kaffee aus?' },
        { speaker: 'Dr. Lange', text: 'Kaffee am Anfang der Schicht ist völlig in Ordnung. Aber ab vier Stunden vor dem geplanten Schlaf sollte man auf Wasser oder Kräutertee umsteigen, sonst kommt der Körper zu Hause nicht zur Ruhe.' },
      ],
      questions: [
        rfQ(1, 'Die menschliche Verdauung arbeitet nachts genauso schnell wie tagsüber.', 'falsch', 'Dr. Lange sagt, dass die Verdauung nachts deutlich langsamer arbeitet.', 'توضح الطبيبة أن الهضم يعمل ببطء أكبر بكثير خلال الليل.'),
        rfQ(2, 'Schweres Essen um drei Uhr morgens kann den Schlaf nach der Schicht verschlechtern.', 'richtig', 'Es macht müde und führt zu schlechterem Schlaf nach der Schicht.', 'الطعام الدسم فجراً يؤثر سلباً على النوم بعد انتهاء المناوبة.'),
        rfQ(3, 'Dr. Lange rät zu einer leichten warmen Mahlzeit vor Mitternacht.', 'richtig', 'Sie empfiehlt z. B. Gemüsesuppe oder Vollkornbrot vor Mitternacht.', 'تنصح بوجبة دافئة وخفيفة قبل منتصف الليل.'),
        rfQ(4, 'In der Nachtschicht sollte man überhaupt keinen Kaffee trinken.', 'falsch', 'Kaffee zu Beginn der Schicht ist laut Ärztin völlig in Ordnung.', 'شرب القهوة في بداية المناوبة مقبول تماماً.'),
        rfQ(5, 'Etwa vier Stunden vor dem Schlafengehen empfiehlt die Ärztin Wasser oder Kräutertee.', 'richtig', 'So kann der Körper nach Feierabend leichter zur Ruhe kommen.', 'قبل النوم بأربع ساعات يُنصح بالماء أو شاي الأعشاب.'),
      ],
    },
    {
      theme: 'Ausbildung & Beruf',
      audioContextDe: 'Podcast-Gespräch mit Ausbilder Stefan Richter über Bewerbungen aus dem Ausland.',
      transcript: [
        { speaker: 'Moderatorin', text: 'Herr Richter, Ihr Betrieb bildet jedes Jahr mehrere internationale Azubis aus. Worauf achten Sie bei einer Bewerbung zuerst?' },
        { speaker: 'Herr Richter', text: 'Ehrlichkeit und Motivation sind für uns wichtiger als perfekte Schulnoten. Wenn jemand im Anschreiben konkret erklärt, warum er genau diesen Beruf lernen möchte, fällt das sofort positiv auf.' },
        { speaker: 'Moderatorin', text: 'Welches Sprachniveau brauchen die Bewerberinnen und Bewerber?' },
        { speaker: 'Herr Richter', text: 'Für den Start im Betrieb ist ein sicheres B1- bis B2-Niveau ideal. Niemand muss fehlerfrei sprechen – entscheidend ist, dass man nachfragt, wenn man eine Sicherheitsanweisung nicht versteht.' },
        { speaker: 'Moderatorin', text: 'Wie unterstützen Sie neue Auszubildende in den ersten Wochen?' },
        { speaker: 'Herr Richter', text: 'Wir helfen bei der Anmeldung im Bürgerbüro und stellen ein günstiges möbliertes Zimmer für die ersten sechs Monate zur Verfügung. So können sich die jungen Leute ganz auf die Ausbildung konzentrieren.' },
      ],
      questions: [
        rfQ(1, 'Für Herrn Richter zählen perfekte Schulnoten mehr als Motivation.', 'falsch', 'Ehrlichkeit und Motivation sind wichtiger als perfekte Noten.', 'الصدق والحافز أهم لديه من الدرجات المدرسية المثالية.'),
        rfQ(2, 'Konkrete Gründe für die Berufswahl im Anschreiben machen einen guten Eindruck.', 'richtig', 'Wer konkret erklärt, warum er den Beruf lernen will, fällt positiv auf.', 'ذكر أسباب واضحة لاختيار المهنة في رسالة التقديم يترك انطباعاً ممتازاً.'),
        rfQ(3, 'Auszubildende müssen vom ersten Tag an völlig fehlerfreies Deutsch sprechen.', 'falsch', 'Niemand muss fehlerfrei sprechen; wichtig ist das aktive Nachfragen.', 'لا يُشترط التحدث بلا أخطاء، بل المهم السؤال عند عدم الفهم.'),
        rfQ(4, 'Der Betrieb hilft internationalen Azubis auch bei Behördengängen.', 'richtig', 'Es wird u. a. bei der Anmeldung im Bürgerbüro unterstützt.', 'تساعد الشركة المتدربين في إجراءات التسجيل بمكتب السكان.'),
        rfQ(5, 'Die Firma bietet für die ersten sechs Monate ein möbliertes Zimmer an.', 'richtig', 'So können sich die Auszubildenden auf den Start konzentrieren.', 'توفر الشركة غرفة مفروشة بسعر مناسب للأشهر الستة الأولى.'),
      ],
    },
    {
      theme: 'Wohnen & Alltag',
      audioContextDe: 'Interview mit Energieberaterin Claudia Becker über Heizkosten sparen im Winter.',
      transcript: [
        { speaker: 'Reporter', text: 'Frau Becker, viele Haushalte fürchten die nächste Heizkostenabrechnung. Welche einfache Maßnahme bringt sofort am meisten?' },
        { speaker: 'Frau Becker', text: 'Schon ein Grad weniger Raumtemperatur spart rund sechs Prozent Heizenergie. Im Wohnzimmer reichen meist 20 Grad, im Schlafzimmer sogar 17 bis 18 Grad.' },
        { speaker: 'Reporter', text: 'Sollte man die Heizung komplett ausschalten, wenn man morgens zur Arbeit geht?' },
        { speaker: 'Frau Becker', text: 'Nein, das ist ein häufiger Irrtum! Wenn Wände völlig auskühlen, verbraucht das Aufheizen am Abend sehr viel Energie und es droht Schimmel. Besser ist es, die Temperatur leicht abzusenken.' },
        { speaker: 'Reporter', text: 'Und was gilt für Möbel vor dem Heizkörper?' },
        { speaker: 'Frau Becker', text: 'Sofas oder lange Vorhänge direkt vor der Heizung schlucken bis zu 15 Prozent der Wärme. Wer dort 20 Zentimeter Platz lässt, heizt deutlich effizienter.' },
      ],
      questions: [
        rfQ(1, 'Ein Grad weniger Raumtemperatur spart ungefähr sechs Prozent Heizenergie.', 'richtig', 'Das nennt Frau Becker als wirksamste Sofortmaßnahme.', 'خفض الحرارة درجة واحدة يوفر نحو 6% من طاقة التدفئة.'),
        rfQ(2, 'Im Schlafzimmer empfiehlt die Expertin eine Temperatur von 22 Grad.', 'falsch', 'Für das Schlafzimmer empfiehlt sie 17 bis 18 Grad.', 'توصي الخبيرة بـ 17 إلى 18 درجة في غرفة النوم.'),
        rfQ(3, 'Wenn man tagsüber arbeitet, sollte man die Heizung lieber nicht ganz abstellen.', 'richtig', 'Komplettes Auskühlen kostet abends viel Energie und fördert Schimmel.', 'إطفاء التدفئة بالكامل خطأ شائع؛ الأفضل خفضها قليلاً فقط.'),
        rfQ(4, 'Lange Vorhänge direkt vor der Heizung können viel Wärme blockieren.', 'richtig', 'Sie können bis zu 15 Prozent der Wärme schlucken.', 'الستائر الطويلة أمام المدفأة قد تحجب حتى 15% من الحرارة.'),
        rfQ(5, 'Die Beratung empfiehlt, alle Fenster im Winter dauerhaft auf Kipp zu lassen.', 'falsch', 'Davon ist im Interview keine Rede; im Gegenteil, Auskühlen soll vermieden werden.', 'لم تذكر الخبيرة ذلك، بل حذّرت من برودة الجدران.'),
      ],
    },
    {
      theme: 'Umwelt & Verkehr',
      audioContextDe: 'Radio-Gespräch mit Verkehrsplaner Prof. Martin Scholz über autofreie Innenstädte.',
      transcript: [
        { speaker: 'Moderator', text: 'Herr Professor Scholz, manche Händler befürchten Umsatzverluste, wenn Parkplätze in der Innenstadt wegfallen. Stimmt das?' },
        { speaker: 'Prof. Scholz', text: 'Untersuchungen aus über zwanzig europäischen Städten zeigen meist das Gegenteil: Wenn Straßen ruhiger und attraktiver werden, bleiben Passanten länger und kaufen häufiger in kleinen Läden ein.' },
        { speaker: 'Moderator', text: 'Aber was ist mit Menschen, die schlecht zu Fuß sind oder schwer einkaufen?' },
        { speaker: 'Prof. Scholz', text: 'Deshalb heißt autofrei niemals unzugänglich. Lieferfahrzeuge, Taxis, Rettungsdienste und Fahrzeuge von Menschen mit Behinderung behalten selbstverständlich jederzeit Zufahrt.' },
        { speaker: 'Moderator', text: 'Was braucht eine Stadt, bevor sie Autos im Zentrum einschränkt?' },
        { speaker: 'Prof. Scholz', text: 'Unbedingt einen zuverlässigen Nahverkehr im dichten Takt und günstige Park-and-Ride-Plätze am Stadtrand. Ohne gute Alternativen entsteht nur Frust.' },
      ],
      questions: [
        rfQ(1, 'Laut europäischen Studien profitieren kleine Läden oft von ruhigeren Innenstädten.', 'richtig', 'Passanten bleiben länger und kaufen häufiger ein.', 'تشير الدراسات إلى أن المتاجر الصغيرة تستفيد من بقاء المتسوقين لفترة أطول.'),
        rfQ(2, 'In autofreien Zonen dürfen nicht einmal Rettungsdienste oder Taxis einfahren.', 'falsch', 'Rettungsdienste, Lieferverkehr, Taxis und Menschen mit Behinderung behalten Zufahrt.', 'سيارات الإسعاف والتاكسي والتوصيل وذوو الإعاقة يحتفظون بحق الدخول دائماً.'),
        rfQ(3, 'Prof. Scholz hält guten Nahverkehr für eine zwingende Voraussetzung.', 'richtig', 'Ohne zuverlässigen Nahverkehr im dichten Takt entsteht Frust.', 'يرى البروفيسور أن النقل العام الموثوق شرط أساسي.'),
        rfQ(4, 'Park-and-Ride-Plätze sollen direkt in der Fußgängerzone gebaut werden.', 'falsch', 'Sie gehören laut Experte an den Stadtrand.', 'مواقف Park-and-Ride يجب أن تكون على أطراف المدينة.'),
        rfQ(5, 'Das Gespräch handelt von der Abschaffung von Fernzügen.', 'falsch', 'Es geht um verkehrsberuhigte, autofreie Innenstädte.', 'يدور الحوار حول مراكز المدن الخالية من السيارات.'),
      ],
    },
  ],

  teil3: [
    {
      theme: 'Gesundheit & Pflege',
      audioContextDe: 'Fünf Durchsagen und Mailbox-Nachrichten aus Praxis, Klinik und Alltag.',
      transcript: [
        { speaker: 'Durchsage 1 (Arztpraxis)', text: 'Guten Tag, Praxis Dr. Sommer. Bitte denken Sie daran, dass unsere Praxis am kommenden Freitag wegen einer Team-Fortbildung geschlossen bleibt. In dringenden Fällen vertritt uns Dr. Meier in der Hauptstraße 12.' },
        { speaker: 'Nachricht 2 (Physiotherapie)', text: 'Hallo Herr Karimi, hier ist die Physiotherapie Aktiv. Ihr Termin morgen um 14 Uhr verschiebt sich um 30 Minuten nach hinten auf 14:30 Uhr. Bitte bringen Sie ein großes Handtuch mit.' },
        { speaker: 'Durchsage 3 (Krankenhaus)', text: 'Liebe Besucherinnen und Besucher, die reguläre Besuchszeit auf den Stationen endet in 15 Minuten um 20 Uhr. Wir bitten Sie, das Gebäude anschließend zu verlassen.' },
        { speaker: 'Nachricht 4 (Krankenkasse)', text: 'Guten Tag Frau Benali, Ihre neue elektronische Gesundheitskarte wurde heute per Post versandt und sollte innerhalb von drei Werktagen bei Ihnen eintreffen.' },
        { speaker: 'Durchsage 5 (Apotheke)', text: 'Achtung, Kundinnen und Kunden: Der barrierefreie Eingang unserer Apotheke befindet sich während der Fassadenarbeiten auf der Rückseite im Innenhof.' },
      ],
      questions: [
        rfQ(1, 'Die Praxis Dr. Sommer ist am Freitag wegen einer Fortbildung geschlossen.', 'richtig', 'Die Durchsage kündigt die Schließung für Freitag an und nennt die Vertretung.', 'العيادة مغلقة يوم الجمعة بسبب دورة تدريبية للفريق.'),
        rfQ(2, 'Herr Karimi soll morgen schon um 13:30 Uhr zur Physiotherapie kommen.', 'falsch', 'Sein Termin verschiebt sich nach hinten auf 14:30 Uhr.', 'تأجل موعده إلى الساعة 14:30 وليس 13:30.'),
        rfQ(3, 'Im Krankenhaus dürfen Besucher nach 20 Uhr noch eine Stunde bleiben.', 'falsch', 'Die Besuchszeit endet um 20 Uhr und Besucher sollen das Gebäude verlassen.', 'تنتهي الزيارة الساعة 20:00 ويُطلب مغادرة المبنى.'),
        rfQ(4, 'Frau Benali muss ihre neue Gesundheitskarte persönlich abholen.', 'falsch', 'Die Karte wurde bereits per Post verschickt.', 'أُرسلت البطاقة الصحية بالبريد.'),
        rfQ(5, 'Während der Bauarbeiten erreicht man die Apotheke barrierefrei über den Innenhof.', 'richtig', 'Der barrierefreie Eingang liegt vorübergehend auf der Rückseite im Innenhof.', 'المدخل الميسّر موجود مؤقتاً في الفناء الخلفي.'),
      ],
    },
    {
      theme: 'Ausbildung & Beruf',
      audioContextDe: 'Fünf berufliche Durchsagen und Telefonnachrichten (telc Hörverstehen Teil 3).',
      transcript: [
        { speaker: 'Nachricht 1 (Personalabteilung)', text: 'Guten Tag Herr Haddad, hier spricht Frau Lorenz von der Firma NordTec. Wir möchten Sie gern zum Vorstellungsgespräch am Mittwoch um 10 Uhr einladen – bitte melden Sie sich am Empfang im Erdgeschoss.' },
        { speaker: 'Durchsage 2 (Berufsschule)', text: 'Wichtige Information für die Klasse IT-2B: Der Unterricht in Wirtschaftslehre findet heute nicht in Raum 204, sondern im Computerraum 112 im ersten Stock statt.' },
        { speaker: 'Nachricht 3 (Sprachinstitut)', text: 'Hallo Frau Mansour, die Ergebnisse Ihrer telc-B2-Prüfung sind eingetroffen! Sie können Ihr Zertifikat ab morgen zwischen 9 und 16 Uhr gegen Vorlage des Ausweises im Büro abholen.' },
        { speaker: 'Durchsage 4 (Jobmesse)', text: 'Liebe Messegäste, um 14 Uhr startet in Saal B der kostenlose Workshop „Lebenslauf-Check auf Deutsch“. Es sind noch zehn Plätze frei.' },
        { speaker: 'Nachricht 5 (Ausbilder)', text: 'Hallo Jonas, denk bitte daran, morgen für die Sicherheitsunterweisung in der Werkstatt unbedingt deine Arbeitsschuhe mitzubringen – ohne Schutzschuhe darfst du nicht in die Halle.' },
      ],
      questions: [
        rfQ(1, 'Herr Haddad soll sich am Mittwoch um 10 Uhr am Empfang im Erdgeschoss melden.', 'richtig', 'Frau Lorenz lädt ihn für Mittwoch 10 Uhr ein und nennt den Empfang im EG.', 'موعد المقابلة يوم الأربعاء الساعة 10 في الاستقبال بالطابق الأرضي.'),
        rfQ(2, 'Der Unterricht der Klasse IT-2B fällt heute komplett aus.', 'falsch', 'Er wird nur in den Computerraum 112 verlegt.', 'الدرس لم يُلغَ بل انتقل إلى غرفة الحاسوب 112.'),
        rfQ(3, 'Frau Mansour braucht ihren Ausweis, um das Prüfungszertifikat abzuholen.', 'richtig', 'Das Zertifikat wird gegen Vorlage des Ausweises ausgegeben.', 'تحتاج لإبراز الهوية الشخصية عند استلام الشهادة.'),
        rfQ(4, 'Der Workshop „Lebenslauf-Check“ auf der Messe ist bereits ausgebucht.', 'falsch', 'Es sind noch zehn Plätze frei.', 'لا يزال هناك عشرة مقاعد شاغرة في الورشة.'),
        rfQ(5, 'Jonas benötigt morgen in der Werkstatt seine Arbeitsschuhe.', 'richtig', 'Ohne Schutzschuhe ist der Zutritt zur Halle nicht erlaubt.', 'لا يُسمح له بدخول الورشة غداً دون حذاء السلامة المهني.'),
      ],
    },
    {
      theme: 'Wohnen & Alltag',
      audioContextDe: 'Fünf Alltagsdurchsagen von Hausverwaltung, Paketdienst, Bank und Bürgeramt.',
      transcript: [
        { speaker: 'Nachricht 1 (Hausverwaltung)', text: 'Guten Tag, hier ist die Hausverwaltung Berg. Am Dienstag zwischen 9 und 12 Uhr werden in allen Wohnungen die Rauchmelder geprüft. Bitte sorgen Sie dafür, dass jemand öffnet.' },
        { speaker: 'Nachricht 2 (Paketshop)', text: 'Hallo Herr Tahiri, Ihr Paket konnte leider nicht zugestellt werden und liegt ab sofort sieben Tage lang in der Bäckerei Eckert, Hauptstraße 4, zur Abholung bereit.' },
        { speaker: 'Durchsage 3 (Bürgeramt)', text: 'Bitte halten Sie für die Anmeldung Ihres Wohnsitzes Ihren Reisepass und die ausgefüllte Wohnungsgeberbestätigung bereit. Ohne dieses Formular ist keine Bearbeitung möglich.' },
        { speaker: 'Nachricht 4 (Stromversorger)', text: 'Guten Tag, wir erinnern an die jährliche Zählerablesung. Übermitteln Sie Ihren aktuellen Zählerstand einfach bis Sonntag per Foto über unsere App.' },
        { speaker: 'Durchsage 5 (Möbelhaus)', text: 'Liebe Kundinnen und Kunden, unser Liefer-Transporter-Verleih am Ausgang B schließt heute bereits um 18:30 Uhr. Bitte geben Sie gemietete Fahrzeuge pünktlich zurück.' },
      ],
      questions: [
        rfQ(1, 'Am Dienstagvormittag werden die Rauchmelder in den Wohnungen kontrolliert.', 'richtig', 'Die Prüfung findet am Dienstag zwischen 9 und 12 Uhr statt.', 'فحص أجهزة كشف الدخان يوم الثلاثاء بين 9 و 12 صباحاً.'),
        rfQ(2, 'Herr Tahiri kann sein Paket in der Bäckerei Eckert abholen.', 'richtig', 'Das Paket liegt dort sieben Tage lang bereit.', 'الطرد جاهز للاستلام في مخبز Eckert لمدة سبعة أيام.'),
        rfQ(3, 'Für die Wohnsitzanmeldung genügt der Reisepass allein.', 'falsch', 'Man braucht zusätzlich die ausgefüllte Wohnungsgeberbestätigung.', 'يُشترط أيضاً تقديم استمارة تأكيد السكن من المؤجر.'),
        rfQ(4, 'Den Stromzählerstand kann man per Foto über die App melden.', 'richtig', 'Die Übermittlung ist bis Sonntag per Foto in der App möglich.', 'يمكن إرسال قراءة العداد بصورة عبر التطبيق حتى الأحد.'),
        rfQ(5, 'Gemietete Transporter können heute bis 20 Uhr zurückgegeben werden.', 'falsch', 'Der Verleih schließt heute bereits um 18:30 Uhr.', 'مكتب إرجاع شاحنات النقل يغلق اليوم الساعة 18:30.'),
      ],
    },
    {
      theme: 'Umwelt & Verkehr',
      audioContextDe: 'Fünf Durchsagen am Bahnhof, im Zug und im Nahverkehr (telc Teil 3).',
      transcript: [
        { speaker: 'Durchsage 1 (Bahnhof)', text: 'Achtung an Gleis 4: Der ICE 624 nach Frankfurt fährt heute abweichend von Gleis 7 ab. Bitte wechseln Sie über die Unterführung. Die Abfahrt bleibt pünktlich um 11:18 Uhr.' },
        { speaker: 'Durchsage 2 (Regionalzug)', text: 'Sehr geehrte Fahrgäste, wegen einer Baustelle endet dieser Zug heute bereits in Mannheim. Reisende nach Heidelberg nutzen bitte die S-Bahn S1 auf dem gegenüberliegenden Bahnsteig.' },
        { speaker: 'Durchsage 3 (U-Bahn)', text: 'Wichtiger Hinweis: Der Aufzug am Ausgang West ist heute außer Betrieb. Fahrgäste mit Kinderwagen oder Rollstuhl nutzen bitte den barrierefreien Aufzug am Ausgang Ost.' },
        { speaker: 'Durchsage 4 (Fernbus)', text: 'Liebe Fahrgäste nach München, wir machen eine Pause von 25 Minuten an der Raststätte. Bitte seien Sie spätestens um 15:40 Uhr wieder an Ihren Plätzen.' },
        { speaker: 'Durchsage 5 (Flughafen-Shuttle)', text: 'Nächster Halt: Terminal 2 für internationale Abflüge. Bitte achten Sie beim Aussteigen darauf, keine Gepäckstücke in der Gepäckablage zu vergessen.' },
      ],
      questions: [
        rfQ(1, 'Der ICE 624 nach Frankfurt fährt heute von Gleis 7 ab.', 'richtig', 'Er fährt abweichend von Gleis 7 statt Gleis 4 ab.', 'ينطلق القطار اليوم من الرصيف 7 بدلاً من الرصيف 4.'),
        rfQ(2, 'Der Regionalzug fährt heute ohne Umstieg bis nach Heidelberg.', 'falsch', 'Er endet in Mannheim; nach Heidelberg muss man in die S1 umsteigen.', 'ينتهي القطار في مانهايم ويجب التبديل إلى S1 نحو هايدلبرغ.'),
        rfQ(3, 'Am Ausgang Ost der U-Bahn funktioniert der Aufzug.', 'richtig', 'Nur Ausgang West ist außer Betrieb; Ausgang Ost ist nutzbar.', 'المصعد في المخرج الشرقي يعمل بشكل طبيعي.'),
        rfQ(4, 'Die Pause des Fernbusses dauert fast eine ganze Stunde.', 'falsch', 'Die Pause dauert 25 Minuten.', 'الاستراحة مدتها 25 دقيقة فقط.'),
        rfQ(5, 'Internationale Abflüge befinden sich am nächsten Halt, Terminal 2.', 'richtig', 'Die Durchsage nennt Terminal 2 für internationale Abflüge.', 'الرحلات الدولية تنطلق من مبنى الركاب 2.'),
      ],
    },
  ],
};

/* ============================================================================
 * 4. SCHREIBEN (B1: 4 E-MAILS · B2: 4 BESCHWERDEN / ANFRAGEN)
 * ============================================================================ */

export const MID_SCHREIBEN_SETS: Record<'B1' | 'B2', readonly TelcSchreibenSet[]> = {
  B1: [
    {
      theme: 'Wohnen & Alltag',
      taskType: 'Halbformelle E-Mail (telc Deutsch B1)',
      title: 'Einladung zur Einweihungsparty absagen und neuen Termin vorschlagen',
      situationDe: 'Dein Freund Lukas hat dich am Samstag zu seiner Einweihungsparty in der neuen Wohnung eingeladen. Leider kannst du nicht kommen, weil du arbeiten musst.',
      situationAr: 'دعاك صديقك لوكاس لحفلة الانتقال لشقته الجديدة يوم السبت، لكنك لا تستطيع الحضور بسبب العمل.',
      instructionsDe: 'Schreibe eine E-Mail an Lukas (mindestens 100 Wörter) und behandle alle 4 Leitpunkte.',
      register: 'informell',
      minWords: 100,
      contentPoints: [
        'Danke für die Einladung und gratuliere zur neuen Wohnung.',
        'Erkläre höflich, warum du am Samstag leider nicht kommen kannst.',
        'Schlage vor, wann ihr euch stattdessen treffen könnt.',
        'Frage, ob du etwas für die neue Wohnung mitbringen sollst.',
      ],
      redemittel: [
        { category: 'Dank & Glückwunsch', phrases: ['Vielen Dank für deine liebe Einladung!', 'Herzlichen Glückwunsch zu deiner neuen Wohnung!'] },
        { category: 'Absage & Vorschlag', phrases: ['Leider muss ich am Samstag kurzfristig im Spätdienst arbeiten.', 'Hättest du nächste Woche am Sonntag Zeit für einen Kaffee?'] },
      ],
      modelSolution: `Lieber Lukas,

vielen Dank für deine liebe Einladung! Herzlichen Glückwunsch zu deiner neuen Wohnung – ich freue mich riesig für dich, dass der Umzug so gut geklappt hat.

Leider muss ich dir für Samstag absagen, weil meine Kollegin krank geworden ist und ich ihre Schicht übernehmen muss. Das tut mir wirklich sehr leid, denn ich hätte deine Wohnung gern sofort gesehen und mit euch gefeiert.

Hast du vielleicht am nächsten Sonntagnachmittag Zeit? Dann komme ich gern vorbei und wir trinken in Ruhe Kaffee zusammen. Sag mir bitte auch, ob ich noch etwas für deine Wohnung oder einen Kuchen mitbringen soll!

Ich wünsche euch am Samstag eine tolle Feier!

Liebe Grüße
Youssef`,
      modelSolutionNotesDe: 'Alle 4 Leitpunkte klar abgedeckt, freundlicher B1-Stil, saubere Konnektoren (weil, denn, ob).',
    },
    {
      theme: 'Gesundheit & Pflege',
      taskType: 'Formelle E-Mail (telc Deutsch B1)',
      title: 'Termin beim Zahnarzt verschieben',
      situationDe: 'Du hast am Donnerstag um 10:00 Uhr einen Kontrolltermin in der Zahnarztpraxis Dr. Klein, aber du hast genau zu dieser Zeit eine wichtige Prüfung.',
      situationAr: 'لديك موعد عند طبيب الأسنان يوم الخميس الساعة 10، ولكن لديك امتحان مهم في نفس الوقت.',
      instructionsDe: 'Schreibe eine höfliche E-Mail an die Praxis (mindestens 100 Wörter).',
      register: 'formell',
      minWords: 100,
      contentPoints: [
        'Nenne deinen aktuellen Termin und bitte um Verschiebung.',
        'Erkläre kurz den Grund.',
        'Nenne zwei mögliche Ersatztermine am Nachmittag.',
        'Bitte um eine kurze Bestätigung.',
      ],
      redemittel: [
        { category: 'Anliegen', phrases: ['Hiermit möchte ich meinen Termin am … leider verschieben.', 'Da ich zu dieser Zeit eine wichtige Prüfung habe, …'] },
        { category: 'Ersatztermin', phrases: ['Wäre ein Termin am Montag oder Mittwoch ab 16 Uhr möglich?', 'Über eine kurze Bestätigung wäre ich Ihnen sehr dankbar.'] },
      ],
      modelSolution: `Sehr geehrte Damen und Herren,

ich habe am kommenden Donnerstag um 10:00 Uhr einen Kontrolltermin in Ihrer Praxis. Leider muss ich Sie bitten, diesen Termin zu verschieben, da ich an diesem Vormittag kurzfristig eine wichtige Deutschprüfung habe.

Ich entschuldige mich für die Umstände. Wäre es möglich, einen neuen Termin in der nächsten Woche zu vereinbaren? Besonders gut würde es mir am Montag oder am Mittwoch ab 16:00 Uhr passen.

Ich bitte Sie um eine kurze Rückmeldung per E-Mail oder Telefon, welcher Termin für Sie frei ist. Vielen Dank im Voraus für Ihr Verständnis!

Mit freundlichen Grüßen
Salma El Idrissi`,
      modelSolutionNotesDe: 'Höfliche Sie-Form, vollständige Angaben zu aktuellem Termin, Grund und Alternativen.',
    },
    {
      theme: 'Ausbildung & Beruf',
      taskType: 'Formelle E-Mail (telc Deutsch B1)',
      title: 'Anmeldung zu einem Deutschkurs – Fragen an die Sprachschule',
      situationDe: 'Du möchtest nächsten Monat einen B2-Abendkurs an der Sprachschule „DeutschAktiv“ besuchen und brauchst noch Informationen.',
      situationAr: 'تريد التسجيل في دورة مسائية لمستوى B2 في مدرسة لغة وتحتاج لبعض المعلومات.',
      instructionsDe: 'Schreibe eine E-Mail an die Sprachschule (mindestens 100 Wörter).',
      register: 'formell',
      minWords: 100,
      contentPoints: [
        'Erkläre, warum du den Kurs besuchen möchtest.',
        'Frage nach Uhrzeiten und Kursgebühren.',
        'Erkundige dich nach einem Einstufungstest.',
        'Bitte um Zusendung des Anmeldeformulars.',
      ],
      redemittel: [
        { category: 'Interesse', phrases: ['Ich interessiere mich sehr für Ihren B2-Abendkurs.', 'Ich benötige das Zertifikat für meine Ausbildung.'] },
        { category: 'Fragen', phrases: ['Könnten Sie mir bitte mitteilen, wie hoch die Kursgebühren sind?', 'Muss ich vor Beginn einen Einstufungstest machen?'] },
      ],
      modelSolution: `Sehr geehrte Damen und Herren,

ich interessiere mich sehr für Ihren B2-Abendkurs, der im kommenden Monat beginnt. Da ich im Herbst eine Ausbildung in Deutschland anfangen möchte, brauche ich noch das B2-Zertifikat.

Könnten Sie mir bitte einige Informationen schicken? Mich interessiert vor allem, an welchen Tagen und zu welchen Uhrzeiten der Unterricht stattfindet und wie hoch die gesamten Kursgebühren inklusive Lehrbuch sind. Außerdem möchte ich gern wissen, ob ich vorab einen Einstufungstest absolvieren muss.

Falls noch Plätze frei sind, senden Sie mir bitte direkt das Anmeldeformular per E-Mail zu. Vielen Dank im Voraus für Ihre Hilfe!

Mit freundlichen Grüßen
Omar Benali`,
      modelSolutionNotesDe: 'Klare Struktur, indirekte Fragen (ob, wie hoch), angemessenes formelles Register.',
    },
    {
      theme: 'Umwelt & Verkehr',
      taskType: 'Halbformelle E-Mail (telc Deutsch B1)',
      title: 'Gemeinsame Radtour am Wochenende planen',
      situationDe: 'Deine Kollegin Anna möchte mit dir und zwei anderen Kollegen am Sonntag eine Fahrradtour an den See machen.',
      situationAr: 'تريد زميلتك آنا تنظيم رحلة بالدراجة إلى البحيرة يوم الأحد معك ومع زميلين آخرين.',
      instructionsDe: 'Antworte Anna per E-Mail (mindestens 100 Wörter).',
      register: 'informell',
      minWords: 100,
      contentPoints: [
        'Sage zu und zeige deine Freude über die Idee.',
        'Schlage einen Treffpunkt und eine Uhrzeit vor.',
        'Schreibe, was du zu essen und zu trinken mitbringst.',
        'Frage, was ihr macht, falls es regnet.',
      ],
      redemittel: [
        { category: 'Zusage', phrases: ['Was für eine super Idee! Ich bin sehr gern dabei.', 'Ich schlage vor, dass wir uns um 10 Uhr am Bahnhof treffen.'] },
        { category: 'Plan B', phrases: ['Ich bringe Obst, Sandwiches und Wasser mit.', 'Was machen wir eigentlich, falls das Wetter schlecht wird?'] },
      ],
      modelSolution: `Liebe Anna,

was für eine super Idee! Ich bin am Sonntag sehr gern bei der Fahrradtour dabei, weil ich schon lange wieder an den See fahren wollte.

Ich schlage vor, dass wir uns um 10:00 Uhr am Haupteingang des Stadtparks treffen. Von dort führt der Radweg direkt und ohne viel Autoverkehr bis ans Wasser. Für unser Picknick bringe ich gern frisches Obst, belegte Brötchen und zwei Flaschen Apfelschorle mit.

Hast du schon den Wetterbericht gesehen? Falls es am Sonntag stark regnet, könnten wir uns stattdessen zum gemeinsamen Frühstück in einem Café treffen. Schreib mir gern, was die anderen dazu meinen!

Bis bald
Nadia`,
      modelSolutionNotesDe: 'Natürlicher B1-Alltagsstil, alle vier Inhaltspunkte mit Begründungen verknüpft.',
    },
  ],

  B2: [
    {
      theme: 'Ausbildung & Beruf',
      taskType: 'Formelle Beschwerde-E-Mail (telc Deutsch B2)',
      title: 'Beschwerde über einen fehlerhaften Online-Sprachkurs',
      situationDe: 'Du hast bei der „LinguaPro Akademie“ einen teuren B2-Intensivkurs (480 €) gebucht. In der Werbung wurden max. 8 Teilnehmende, tägliche Korrektur von Texten und stabile Technik versprochen. Tatsächlich sind 22 Personen im Kurs, deine Texte wurden seit zwei Wochen nicht korrigiert und die Plattform fällt oft aus.',
      situationAr: 'سجلت في دورة أونلاين لمستوى B2 بمبلغ 480 يورو، لكن عدد الطلاب 22 بدلاً من 8، والمنصة تتعطل ولم تُصحح نصوصك منذ أسبوعين.',
      instructionsDe: 'Schreibe eine formelle Beschwerde an die Kursleitung (mindestens 150 Wörter). Gehe auf alle Punkte ein und fordere eine konkrete Lösung.',
      register: 'formell',
      minWords: 150,
      contentPoints: [
        'Beschreibe genau, warum du diesen Kurs gebucht hast.',
        'Schildere mindestens drei konkrete Mängel im Vergleich zur Werbung.',
        'Erkläre, welche Nachteile dir dadurch für deine Prüfungsvorbereitung entstehen.',
        'Fordere eine klare Lösung (z. B. Gruppenwechsel oder anteilige Rückerstattung) mit Frist.',
      ],
      redemittel: [
        { category: 'Einleitung Beschwerde', phrases: ['Mit großer Enttäuschung muss ich mich heute wegen Ihres B2-Intensivkurses an Sie wenden.', 'Die Realität weicht erheblich von Ihren Werbeversprechen ab.'] },
        { category: 'Forderung & Frist', phrases: ['Ich fordere Sie daher auf, bis zum … für Abhilfe zu sorgen.', 'Sollte dies nicht möglich sein, erwarte ich eine anteilige Rückerstattung der Kursgebühr.'] },
      ],
      modelSolution: `Sehr geehrte Damen und Herren,

vor drei Wochen habe ich bei Ihrer Akademie den B2-Intensivkurs (Kursnummer 402) zum Preis von 480 Euro gebucht, weil ich mich gezielt auf meine bevorstehende telc-B2-Prüfung vorbereiten möchte. Leider muss ich mich heute mit großer Enttäuschung über erhebliche Mängel beschweren.

In Ihrer Anzeige hatten Sie ausdrücklich eine Kleingruppe von maximal acht Teilnehmenden sowie eine tägliche individuelle Textkorrektur versprochen. Tatsächlich befinden sich jedoch 22 Personen im digitalen Klassenzimmer, sodass kaum Gelegenheit zum aktiven Sprechen bleibt. Zudem warte ich seit über zwei Wochen vergeblich auf die Korrektur meiner eingereichten Übungsbriefe. Erschwerend kommt hinzu, dass Ihre Lernplattform in fast jeder Unterrichtseinheit mehrfach abstürzt und dadurch wertvolle Lernzeit verloren geht.

Da mein Prüfungstermin bereits in vier Wochen stattfindet, entsteht mir durch diese Zustände ein erheblicher Nachteil. Ich erwarte daher bis kommenden Freitag einen sofortigen Wechsel in eine echte Kleingruppe sowie verlässliche Textkorrekturen. Sollte dies nicht realisierbar sein, bitte ich um eine anteilige Rückerstattung von 50 Prozent der Kursgebühr.

Über eine rasche schriftliche Stellungnahme wäre ich Ihnen dankbar.

Mit freundlichen Grüßen
Youssef Benali`,
      modelSolutionNotesDe: 'Vorbildliche telc-B2-Beschwerde: sachlich-bestimmt, klare Konnektoren (sodass, zudem, erschwerend kommt hinzu), konkrete Frist und Forderung.',
    },
    {
      theme: 'Gesundheit & Pflege',
      taskType: 'Bitte um Information (telc Deutsch B2)',
      title: 'Anfrage zu einem Weiterbildungsseminar für Pflegekräfte',
      situationDe: 'Du arbeitest in der Pflege und hast eine Anzeige über ein zertifiziertes Seminar „Interkulturelle Kommunikation & Pflegedokumentation“ gelesen. Du möchtest teilnehmen und brauchst genauere Angaben für dich und deinen Arbeitgeber.',
      situationAr: 'تعمل في مجال التمريض وقرأت إعلاناً عن دورة معتمدة للتواصل المهني والتوثيق التمريضي. اكتب رسالة رسمية لطلب تفاصيل دقيقة لك ولصاحب العمل.',
      instructionsDe: 'Schreibe eine formelle Informationsanfrage (mindestens 150 Wörter) und behandle alle Leitpunkte.',
      register: 'formell',
      minWords: 150,
      contentPoints: [
        'Stelle kurz deine berufliche Situation und dein Interesse am Seminar dar.',
        'Frage nach dem genauen Ablauf, den Unterrichtszeiten und der Gruppengröße.',
        'Erkundige dich nach Kosten, Fördermöglichkeiten und offizieller Anerkennung des Zertifikats.',
        'Bitte um Informationsmaterial für deinen Arbeitgeber sowie einen Anmeldetermin.',
      ],
      redemittel: [
        { category: 'Anlass', phrases: ['Mit großem Interesse bin ich auf Ihre Ausschreibung zum Seminar … aufmerksam geworden.', 'Da ich täglich in einem internationalen Pflegeteam arbeite, …'] },
        { category: 'Gezielte Fragen', phrases: ['Besonders wichtig wäre mir zu erfahren, ob …', 'Könnten Sie mir zudem mitteilen, inwieweit die Kosten durch den Arbeitgeber oder staatliche Programme gefördert werden?'] },
      ],
      modelSolution: `Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihre Anzeige für das Weiterbildungsseminar „Interkulturelle Kommunikation & Pflegedokumentation“ gelesen. Da ich seit anderthalb Jahren als Pflegefachkraft in einer Universitätsklinik tätig bin und meine berufliche Kommunikation weiter professionalisieren möchte, spricht mich Ihr Angebot sehr an.

Bevor ich mich verbindlich anmelde, hätte ich jedoch noch einige Fragen. Könnten Sie mir bitte den genauen Seminarablauf sowie die täglichen Unterrichtszeiten zusenden? Da ich im Schichtdienst arbeite, wäre für mich zudem entscheidend zu erfahren, ob einzelne Module auch online nachgeholt werden können und wie groß die Seminargruppen maximal sind.

Darüber hinaus möchte ich mich nach der genauen Höhe der Teilnahmegebühr sowie möglichen Förderprogrammen erkundigen. Mein Arbeitgeber hat bereits grundsätzliches Interesse signalisiert, einen Teil der Kosten zu übernehmen, sofern das Abschlusszertifikat offiziell anerkannt ist.

Ich wäre Ihnen sehr dankbar, wenn Sie mir eine ausführliche Informationsbroschüre sowie das Anmeldeformular per E-Mail zukommen lassen könnten. Vielen Dank im Voraus für Ihre Bemühungen!

Mit freundlichen Grüßen
Nadia Berrada`,
      modelSolutionNotesDe: 'Hohes B2-Register, klare Absatzstruktur, idiomatische Wendungen (sofern, darüber hinaus, zukommen lassen).',
    },
    {
      theme: 'Wohnen & Alltag',
      taskType: 'Formelle Beschwerde / Reklamation (telc Deutsch B2)',
      title: 'Reklamation einer verspäteten und beschädigten Möbellieferung',
      situationDe: 'Du hast vor vier Wochen ein neues Sofa und einen Esstisch beim Möbelhaus „WohnWelt“ bestellt. Die Lieferung kam zwei Wochen zu spät, der Tisch hat tiefe Kratzer und die versprochene kostenlose Montage wurde nicht durchgeführt.',
      situationAr: 'طلبت أريكة وطاولة طعام من متجر أثاث، لكن التوصيل تأخر أسبوعين، الطاولة بها خدوش عميقة، ولم يتم التركيب المجاني الموعود.',
      instructionsDe: 'Schreibe eine sachliche, aber bestimmte Reklamation an den Kundenservice (mindestens 150 Wörter).',
      register: 'formell',
      minWords: 150,
      contentPoints: [
        'Nenne Bestelldatum/Auftragsnummer und schildere deine Erwartungen beim Kauf.',
        'Beschreibe alle drei Probleme präzise.',
        'Erkläre, wie du bereits vergeblich versucht hast, den Service telefonisch zu erreichen.',
        'Setze eine Frist für Austausch/Montage oder Preisnachlass.',
      ],
      redemittel: [
        { category: 'Sachverhalt', phrases: ['Ich beziehe mich auf meine Bestellung vom … (Auftragsnummer …).', 'Leider verlief die Lieferung völlig unzufriedenstellend.'] },
        { category: 'Forderung', phrases: ['Ich bitte Sie, innerhalb von zehn Werktagen einen kostenfreien Austausch zu organisieren.', 'Alternativ erwarte ich einen angemessenen Preisnachlass von 25 Prozent.'] },
      ],
      modelSolution: `Sehr geehrte Damen und Herren,

ich beziehe mich auf meine Bestellung vom 4. März (Auftragsnummer WW-8492), bei der ich ein Sofa sowie einen Massivholz-Esstisch inklusive kostenloser Montage in Ihrem Haus gekauft habe. Leider muss ich mich heute ausdrücklich über die mangelhafte Abwicklung beschweren.

Zunächst erfolgte die Auslieferung erst zwei Wochen nach dem schriftlich zugesicherten Termin, ohne dass ich rechtzeitig informiert wurde. Als die Möbel gestern schließlich eintrafen, musste ich feststellen, dass die Tischplatte mehrere tiefe Kratzer aufweist. Darüber hinaus weigerten sich die Spediteure, den Tisch wie vereinbart aufzubauen, mit der Begründung, sie hätten keinen entsprechenden Auftrag erhalten.

Seit gestern Vormittag habe ich dreimal vergeblich versucht, Ihren telefonischen Kundenservice zu erreichen, wurde jedoch jedes Mal nach zwanzig Minuten aus der Leitung geworfen.

Ich fordere Sie daher auf, innerhalb von zehn Werktagen entweder eine unbeschädigte Tischplatte zu liefern und fachgerecht zu montieren oder mir einen Preisnachlass von 30 Prozent zu gewähren. Fotos der Schäden habe ich beigefügt.

Mit freundlichen Grüßen
Tarik Mansour`,
      modelSolutionNotesDe: 'Präzise Sachverhaltsdarstellung, gehobene Verben (aufweisen, gewähren, zusichern), rechtssichere Fristsetzung.',
    },
    {
      theme: 'Umwelt & Verkehr',
      taskType: 'Bitte um Information & Vorschlag (telc Deutsch B2)',
      title: 'Anfrage an die Stadtverwaltung: Sichere Fahrradabstellplätze am Bahnhof',
      situationDe: 'Du fährst täglich mit dem Fahrrad zum Regionalbahnhof, aber dort gibt es viel zu wenige überdachte Abstellplätze und häufig werden Räder gestohlen. Die Stadt plant neue Mobilitätsprojekte.',
      situationAr: 'تذهب يومياً بالدراجة إلى محطة القطار، لكن المواقف المغطاة قليلة جداً وتكثر السرقات. اكتب للبلدية لطلب معلومات وتقديم مقترحات.',
      instructionsDe: 'Schreibe eine formelle E-Mail an das Mobilitätsamt deiner Stadt (mindestens 150 Wörter).',
      register: 'formell',
      minWords: 150,
      contentPoints: [
        'Schildere deine tägliche Erfahrung als Pendlerin/Pendler am Bahnhof.',
        'Nenne zwei konkrete Probleme (Platzmangel, Diebstahl/Wetter).',
        'Frage nach geplanten Maßnahmen und einem möglichen Zeitplan.',
        'Mache zwei eigene konstruktive Verbesserungsvorschläge.',
      ],
      redemittel: [
        { category: 'Problem schildern', phrases: ['Als täglicher Nutzer des Regionalbahnhofs möchte ich Sie auf ein dringendes Problem aufmerksam machen.', 'Besonders morgens zwischen 7 und 9 Uhr sind sämtliche Stellplätze überfüllt.'] },
        { category: 'Vorschläge', phrases: ['Sehr hilfreich wäre aus meiner Sicht die Einrichtung abschließbarer Fahrradboxen.', 'Darüber hinaus ließe sich die Situation durch bessere Beleuchtung deutlich entschärfen.'] },
      ],
      modelSolution: `Sehr geehrte Damen und Herren,

als täglicher Berufspendler kombiniere ich meinen Arbeitsweg seit zwei Jahren bewusst mit dem Fahrrad und dem Regionalzug. Mit großem Interesse habe ich in der Lokalzeitung gelesen, dass unsere Stadt die Infrastruktur für Radfahrende ausbauen möchte. In diesem Zusammenhang möchte ich Sie auf die schwierige Situation am Hauptbahnhof aufmerksam machen.

Bereits gegen 7:30 Uhr morgens sind sämtliche Fahrradständer auf dem Bahnhofsvorplatz vollständig belegt, sodass viele Pendlerinnen und Pendler ihre Räder an Laternen oder Zäunen anschließen müssen. Zudem sind kaum Stellplätze überdacht, und im vergangenen Jahr wurden nach Angaben der Polizei zahlreiche Fahrräder beschädigt oder gestohlen.

Könnten Sie mir bitte mitteilen, ob am Bahnhof in naher Zukunft ein bewachtes Fahrradparkhaus oder zusätzliche überdachte Stellplätze geplant sind und wann mit einer Umsetzung zu rechnen ist?

Aus Sicht vieler Pendler wären abschließbare Fahrradboxen zum Mieten sowie eine hellere Beleuchtung im Zugangsbereich eine enorme Verbesserung. Über eine kurze Rückmeldung zu Ihren Planungen freue ich mich sehr.

Mit freundlichen Grüßen
Amine Tahiri`,
      modelSolutionNotesDe: 'Ausgewogener, sachlicher B2-Stil, saubere indirekte Fragen und überzeugende Argumentation.',
    },
  ],
};

/* ============================================================================
 * 5. SPRECHEN (B1 & B2 · 4 COMPLETE 3-PART SETS)
 * ============================================================================ */

export const MID_SPRECHEN_SETS: readonly TelcSprechenSet[] = [
  {
    theme: 'Gesundheit & Pflege',
    title: 'telc B1/B2 Mündliche Prüfung · Gesundheit, Beruf & gemeinsame Planung',
    topicSummaryDe: 'Teil 1: Kurze Präsentation · Teil 2: Diskussion (Schichtdienst & Work-Life-Balance) · Teil 3: Gesundheitstag organisieren.',
    parts: [
      {
        partNumber: 1,
        title: 'Präsentation (ca. 1,5 Minuten)',
        taskDescriptionDe: 'Stelle eine Person vor, die dir im Leben besonders wichtig ist, ODER berichte über einen Beruf im Gesundheitswesen, den du spannend findest.',
        taskDescriptionAr: 'قدّم عرضاً قصيراً عن شخص مهم في حياتك أو عن مهنة في المجال الصحي.',
        guidingQuestions: [
          'Warum hast du dieses Thema gewählt?',
          'Welche konkreten Erfahrungen oder Erlebnisse verbindest du damit?',
          'Welche Bedeutung hat das Thema für deine Zukunft?',
        ],
        redemittel: [
          { de: 'Ich möchte heute kurz über … sprechen, weil …', ar: 'أود اليوم التحدث بإيجاز عن ... لأن ...' },
          { de: 'Besonders beeindruckt hat mich dabei, dass …', ar: 'ما أثار إعجابي بشكل خاص هو أن ...' },
          { de: 'Zusammenfassend lässt sich sagen, dass … Vielen Dank!', ar: 'باختصار يمكن القول إن ... شكراً لكم!' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Ich möchte heute kurz über meine ältere Schwester sprechen, die als Kinderkrankenschwester arbeitet. Besonders beeindruckt mich ihre Ruhe auch in stressigen Situationen.' },
          { speaker: 'Teilnehmer B', text: 'Das klingt sehr inspirierend! Möchtest du später selbst im Gesundheitsbereich arbeiten?' },
        ],
      },
      {
        partNumber: 2,
        title: 'Diskussion (ca. 3–4 Minuten)',
        taskDescriptionDe: 'Thema: „Sollten Arbeitgeber verpflichtend bezahlte Bewegungspausen anbieten?“ Tauscht eure Meinungen aus und geht auf Gegenargumente ein.',
        taskDescriptionAr: 'نقاش: هل يجب على أصحاب العمل توفير استراحات حركة مدفوعة الأجر؟ تبادلا الآراء والحجج.',
        guidingQuestions: [
          'Welche Vorteile haben aktive Pausen für Mitarbeitende und Firmen?',
          'Welche Probleme könnten bei kleinen Betrieben entstehen?',
          'Wie ist eure persönliche Erfahrung mit Pausen im Alltag?',
        ],
        redemittel: [
          { de: 'Meiner Ansicht nach überwiegen die Vorteile, weil …', ar: 'برأيي أن المزايا تفوق العيوب لأن ...' },
          { de: 'Da stimme ich dir teilweise zu, allerdings muss man bedenken, dass …', ar: 'أوافقك جزئياً، غير أنه ينبغي مراعاة أن ...' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Meiner Meinung nach sind kurze Bewegungspausen sinnvoll, weil sie Rückenschmerzen vorbeugen und die Konzentration steigern.' },
          { speaker: 'Teilnehmer B', text: 'Das stimmt, aber in kleinen Betrieben mit Kundenkontakt lässt sich das nicht immer fest einplanen. Freiwillige Angebote wären flexibler.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Gemeinsam etwas planen (ca. 4 Minuten)',
        taskDescriptionDe: 'Ihr möchtet an eurer Sprachschule einen „Gesundheitstag“ für alle Kursteilnehmenden organisieren. Plant Programm, Verpflegung, Raum und Werbung.',
        taskDescriptionAr: 'خططا معاً لتنظيم «يوم صحي» في مدرسة اللغة: البرنامج، الطعام الصحي، القاعة والإعلان.',
        guidingQuestions: [
          'Welche Aktivitäten (z. B. Vortrag, Sportkurs) bieten wir an?',
          'Wer kümmert sich um gesunde Snacks und Getränke?',
          'Wann findet der Tag statt und wie informieren wir alle Klassen?',
        ],
        redemittel: [
          { de: 'Wie wäre es, wenn wir einen kurzen Vortrag über gesunde Ernährung organisieren?', ar: 'ما رأيك لو ننظم محاضرة قصيرة عن التغذية الصحية؟' },
          { de: 'Guter Vorschlag! Ich könnte die Plakate gestalten, wenn du den Raum reservierst.', ar: 'اقتراح رائع! يمكنني تصميم الملصقات إذا حجزت أنت القاعة.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Sollen wir am Vormittag mit 20 Minuten Gymnastik im Hof starten und danach ein gesundes Frühstück anbieten?' },
          { speaker: 'Teilnehmer B', text: 'Super Idee! Ich frage die Schulleitung wegen des Raums, und wir machen zusammen eine Einkaufsliste für Obst und Vollkornbrot.' },
        ],
      },
    ],
  },
  {
    theme: 'Ausbildung & Beruf',
    title: 'telc B1/B2 Mündliche Prüfung · Karriere, Homeoffice & Bewerbungstag',
    topicSummaryDe: 'Teil 1: Beruf/Praktikum vorstellen · Teil 2: Diskussion über Homeoffice · Teil 3: Bewerbungs-Workshop planen.',
    parts: [
      {
        partNumber: 1,
        title: 'Präsentation',
        taskDescriptionDe: 'Berichte über eine wichtige Erfahrung aus deiner Schule, deinem Studium oder einem Praktikum.',
        taskDescriptionAr: 'تحدث عن تجربة مهمة في المدرسة أو الجامعة أو التدريب العملي.',
        guidingQuestions: ['Wann und wo hast du diese Erfahrung gemacht?', 'Was hast du dabei gelernt?', 'Würdest du es anderen empfehlen?'],
        redemittel: [
          { de: 'In meiner Präsentation geht es um mein Praktikum bei …', ar: 'يدور عرضي حول تدريبي العملي في ...' },
          { de: 'Ein wichtiger Aspekt war für mich die Teamarbeit.', ar: 'كان العمل الجماعي جانباً مهماً جداً بالنسبة لي.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Vor zwei Jahren habe ich ein dreiwöchiges Praktikum in einer Werkstatt gemacht. Dort habe ich gemerkt, wie wichtig präzise Kommunikation im Team ist.' },
          { speaker: 'Teilnehmer B', text: 'Was war dabei die größte Herausforderung für dich?' },
        ],
      },
      {
        partNumber: 2,
        title: 'Diskussion: Homeoffice vs. Büro',
        taskDescriptionDe: 'Diskutiert Vor- und Nachteile von Homeoffice im Vergleich zur täglichen Arbeit im Büro.',
        taskDescriptionAr: 'ناقشا مزايا وعيوب العمل من المنزل مقارنةً بالعمل اليومي في المكتب.',
        guidingQuestions: ['Spart Homeoffice wirklich Stress und Zeit?', 'Fehlt im Homeoffice der Kontakt zu Kolleginnen und Kollegen?', 'Ist ein Hybrid-Modell die beste Lösung?'],
        redemittel: [
          { de: 'Einerseits spart man viel Pendelzeit, andererseits fehlt der persönliche Austausch.', ar: 'من ناحية نوفر وقت التنقل، ومن ناحية أخرى ينقصنا التواصل الشخصي.' },
          { de: 'Aus meiner Sicht ist ein hybrides Modell der beste Kompromiss.', ar: 'من وجهة نظري، النظام الهجين هو الحل الوسط الأفضل.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Im Homeoffice kann man sehr konzentriert arbeiten und verliert keine zwei Stunden im Stau.' },
          { speaker: 'Teilnehmer B', text: 'Stimmt, aber neue Auszubildende brauchen persönliche Begleitung vor Ort. Zwei Tage Homeoffice pro Woche finde ich ideal.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Gemeinsam planen: Bewerbungs-Abend für Sprachschüler',
        taskDescriptionDe: 'Ihr organisiert einen kostenlosen Info-Abend „Erfolgreich bewerben in Deutschland“ (Themen, Referenten, Termin, Unterlagen).',
        taskDescriptionAr: 'نظّما أمسية معلومات مجانية حول التقديم للعمل في ألمانيا.',
        guidingQuestions: ['Welche Themen sind am wichtigsten (Lebenslauf, Interview)?', 'Wen könnten wir als Gast einladen?', 'Welche Materialien bereiten wir vor?'],
        redemittel: [
          { de: 'Wollen wir zuerst den Lebenslauf besprechen und danach kurze Interviews üben?', ar: 'هل نناقش السيرة الذاتية أولاً ثم نتدرب على المقابلات؟' },
          { de: 'Einverstanden! Ich kümmere mich um Beispiel-Anschreiben.', ar: 'موافق! سأتولى تجهيز نماذج لرسائل التقديم.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Ich schlage vor, wir laden eine ehemalige Absolventin ein, die schon eine Ausbildung gefunden hat.' },
          { speaker: 'Teilnehmer B', text: 'Ausgezeichnet! Dann können alle direkt praxisnahe Fragen stellen.' },
        ],
      },
    ],
  },
  {
    theme: 'Wohnen & Alltag',
    title: 'telc B1/B2 Mündliche Prüfung · Stadt vs. Land & Hausfest',
    topicSummaryDe: 'Teil 1: Traumwohnung oder Heimatstadt · Teil 2: Wohnen in der Großstadt vs. auf dem Land · Teil 3: Nachbarschaftsfest planen.',
    parts: [
      {
        partNumber: 1,
        title: 'Präsentation',
        taskDescriptionDe: 'Stelle eine Stadt oder Region vor, die du gut kennst, und erkläre, was das Leben dort besonders macht.',
        taskDescriptionAr: 'قدّم مدينة أو منطقة تعرفها جيداً واشرح ما يميز الحياة فيها.',
        guidingQuestions: ['Wo liegt der Ort?', 'Was gefällt dir dort besonders gut?', 'Gibt es auch Nachteile?'],
        redemittel: [
          { de: 'Heute möchte ich dir meine Heimatstadt … vorstellen.', ar: 'اليوم أود أن أعرّفك على مدينتي ...' },
          { de: 'Besonders schön sind die lebendigen Märkte und die Nähe zum Meer.', ar: 'ما يميزها الأسواق النابضة بالحياة والقرب من البحر.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Ich komme aus Tanger, einer lebendigen Hafenstadt im Norden Marokkos. Besonders schätze ich die Mischung aus Tradition und modernen Cafés.' },
          { speaker: 'Teilnehmer B', text: 'Wann ist die beste Jahreszeit für einen Besuch dort?' },
        ],
      },
      {
        partNumber: 2,
        title: 'Diskussion: Großstadt oder Land?',
        taskDescriptionDe: 'Diskutiert, ob es für junge Familien besser ist, in der Großstadt oder auf dem Land zu leben.',
        taskDescriptionAr: 'ناقشا أيهما أفضل للعائلات الشابة: السكن في المدينة الكبرى أم في الريف.',
        guidingQuestions: ['Welche Rolle spielen Mieten und Arbeitswege?', 'Wie unterscheiden sich Freizeit- und Schulangebote?', 'Wo würdest du persönlich lieber wohnen?'],
        redemittel: [
          { de: 'Für das Land spricht eindeutig die ruhige Umgebung und günstigere Mieten.', ar: 'ما يرجح كفة الريف هو الهدوء والإيجارات الأرخص.' },
          { de: 'Gegen das Land spricht jedoch oft die Abhängigkeit vom eigenen Auto.', ar: 'غير أن ما يعيب الريف غالباً هو الاعتماد على السيارة الخاصة.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Auf dem Land haben Kinder mehr Platz zum Spielen und die Luft ist besser.' },
          { speaker: 'Teilnehmer B', text: 'Da hast du recht, aber wenn man täglich weit pendeln muss, verliert man viel Familienzeit. Eine Kleinstadt mit Bahnanschluss wäre ideal.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Gemeinsam planen: Internationales Nachbarschaftsfest',
        taskDescriptionDe: 'In eurem Wohnhaus sind viele neue Nachbarn eingezogen. Plant ein internationales Hof-Fest am Samstagnachmittag.',
        taskDescriptionAr: 'خططا لحفل تعارف دولي للجيران في فناء المبنى يوم السبت بعد الظهر.',
        guidingQuestions: ['Wie laden wir alle Nachbarn ein?', 'Was bringt jeder zu essen mit?', 'Woher bekommen wir Tische, Musik und ein Programm für Kinder?'],
        redemittel: [
          { de: 'Wir könnten im Treppenhaus eine Liste aushängen, auf der jeder ein Gericht einträgt.', ar: 'يمكننا تعليق قائمة في الدرج يسجل فيها كل جار طبقاً.' },
          { de: 'Abgemacht! Und wegen der Musik achten wir darauf, ab 22 Uhr leiser zu sein.', ar: 'اتفقنا! وبخصوص الموسيقى نحرص على خفض الصوت بعد العاشرة.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Lass uns ein buntes Buffet machen, zu dem jede Familie eine Spezialität aus ihrer Heimat mitbringt.' },
          { speaker: 'Teilnehmer B', text: 'Tolle Idee! Ich organisiere zwei Klapptische und bunte Servietten.' },
        ],
      },
    ],
  },
  {
    theme: 'Umwelt & Verkehr',
    title: 'telc B1/B2 Mündliche Prüfung · Nachhaltig reisen & Umweltaktion',
    topicSummaryDe: 'Teil 1: Besondere Reise · Teil 2: Diskussion über Kurzstreckenflüge vs. Bahn · Teil 3: Aufräumaktion im Stadtpark planen.',
    parts: [
      {
        partNumber: 1,
        title: 'Präsentation',
        taskDescriptionDe: 'Erzähle von einer Reise oder einem Ausflug, der dir besonders gut in Erinnerung geblieben ist.',
        taskDescriptionAr: 'تحدث عن رحلة أو نزهة بقيت عالقة في ذاكرتك بشكل خاص.',
        guidingQuestions: ['Wohin bist du gereist und mit wem?', 'Welches Verkehrsmittel hast du genutzt?', 'Warum war die Reise so besonders?'],
        redemittel: [
          { de: 'Besonders gern erinnere ich mich an meine Zugreise nach …', ar: 'أتذكر بسرور خاص رحلتي بالقطار إلى ...' },
          { de: 'Dabei habe ich gemerkt, wie entspannt Reisen ohne Auto sein kann.', ar: 'خلالها أدركت كم يمكن أن يكون السفر بدون سيارة مريحاً.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Letzten Sommer bin ich mit Freunden per Regionalzug in die Alpen gefahren. Schon die Fahrt durch die Berge war ein echtes Erlebnis.' },
          { speaker: 'Teilnehmer B', text: 'War die Zugfahrt nicht sehr teuer?' },
        ],
      },
      {
        partNumber: 2,
        title: 'Diskussion: Sollten Kurzstreckenflüge verboten werden?',
        taskDescriptionDe: 'Diskutiert, ob Inlandsflüge unter 500 Kilometern zugunsten der Bahn abgeschafft werden sollten.',
        taskDescriptionAr: 'ناقشا ما إذا كان ينبغي إلغاء الرحلات الجوية القصيرة لصالح القطار.',
        guidingQuestions: ['Wie stark belastet Fliegen das Klima?', 'Ist die Bahn zuverlässig und bezahlbar genug?', 'Welche Anreize wären sinnvoller als Verbote?'],
        redemittel: [
          { de: 'Meiner Überzeugung nach sollte die Bahn günstiger und pünktlicher werden, bevor man Flüge verbietet.', ar: 'بقناعتي يجب أن يصبح القطار أرخص وأكثر التزاماً بالمواعيد قبل منع الرحلات.' },
          { de: 'Das ist ein starkes Argument, denn niemand steigt gern auf verspätete Züge um.', ar: 'هذه حجة قوية، فلا أحد يفضل التحول لقطارات متأخرة.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Für Strecken von drei Stunden Zugfahrt braucht wirklich niemand ein Flugzeug – das schadet dem Klima enorm.' },
          { speaker: 'Teilnehmer B', text: 'Grundsätzlich stimme ich zu, aber Zugtickets müssten dann deutlich günstiger sein als heute.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Gemeinsam planen: „Sauberer Stadtpark“-Aktion',
        taskDescriptionDe: 'Ihr möchtet mit eurer Kursgruppe am Samstagvormittag Müll im Stadtpark sammeln. Plant Material, Treffpunkt, Ablauf und kleinen Abschluss.',
        taskDescriptionAr: 'خططا مع مجموعة الدورة لحملة تنظيف للحديقة العامة صباح السبت.',
        guidingQuestions: ['Woher bekommen wir Handschuhe und Müllsäcke?', 'Wie lange soll die Aktion dauern?', 'Wie belohnen wir die Helferinnen und Helfer danach?'],
        redemittel: [
          { de: 'Bei der Stadtverwaltung bekommen solche Initiativen oft kostenlos Handschuhe und Greifzangen.', ar: 'غالباً ما توفر البلدية القفازات وأكياس القمامة مجاناً لمثل هذه المبادرات.' },
          { de: 'Nach zwei Stunden könnten wir gemeinsam im Park picknicken.', ar: 'بعد ساعتين يمكننا تناول نزهة جماعية في الحديقة.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Ich rufe morgen beim Umweltamt an, damit wir kostenlose Müllsäcke und Handschuhe bekommen.' },
          { speaker: 'Teilnehmer B', text: 'Perfekt! Und ich erstelle eine kurze Nachricht für unsere WhatsApp-Gruppe, damit mindestens 15 Leute mitmachen.' },
        ],
      },
    ],
  },
];
