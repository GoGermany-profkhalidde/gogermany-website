import type {
  LiveExamQuestion,
  LiveLesenPart,
  LiveSprachbausteinePart,
} from '../types/liveAiGenerator';
import type {
  TelcLesenSet,
  TelcSprachbausteineSet,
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

const L10 = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'] as const;
const L15 = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o'] as const;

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

function buildL1(
  theme: string,
  headings: readonly [string, string, string, string, string, string, string, string, string, string],
  texts: readonly [
    title: string,
    body: string,
    correctKey: string,
    distractors: [string, string, string],
    expDe: string,
    expAr: string,
  ][]
): TelcLesenSet {
  const referenceList = L10.map((key, idx) => ({ key, text: headings[idx] }));
  const map = new Map<string, string>(referenceList.map((r) => [r.key, r.text]));
  return {
    theme,
    partTitleDe: 'Lesen · Teil 1 (Globalverstehen · 5 Texte & 10 Überschriften)',
    instructionsDe:
      'Lies die 5 Texte und die 10 Überschriften (a–j). Entscheide für jeden Text, welche Überschrift am besten passt. Jede Überschrift darf nur einmal verwendet werden.',
    instructionsAr:
      'اقرأ النصوص الخمسة والعناوين العشرة (a–j)، ثم اختر العنوان الأنسب لكل نص. كل عنوان يُستخدم مرة واحدة فقط.',
    referenceList,
    texts: texts.map(([title, body], idx) => ({
      id: `t-${idx + 1}`,
      label: `Text ${idx + 1}`,
      title,
      body,
    })),
    questions: texts.map(([, , correctKey, distractors, expDe, expAr], idx) => ({
      id: `q-${idx + 1}`,
      number: idx + 1,
      targetTextLabel: `Text ${idx + 1}`,
      prompt: `Welche Überschrift (a–j) passt am besten zu Text ${idx + 1}?`,
      options: [correctKey, ...distractors].map((k) => ({ key: k, label: map.get(k) ?? k })),
      correctKey,
      explanationDe: expDe,
      explanationAr: expAr,
    })),
  };
}

function buildL3(
  theme: string,
  ads: readonly [key: string, title: string, body: string][],
  situations: readonly [
    situation: string,
    correctKey: string,
    distractors: [string, string, string],
    expDe: string,
    expAr: string,
  ][]
): TelcLesenSet {
  const texts = ads.map(([key, title, body]) => ({
    id: `ad-${key}`,
    label: `Anzeige ${key}`,
    title,
    body,
  }));
  const map = new Map<string, string>(ads.map(([key, title]) => [key, `Anzeige ${key}: ${title}`]));
  map.set('x', 'Keine Anzeige passt (x)');
  return {
    theme,
    partTitleDe: 'Lesen · Teil 3 (Selektives Verstehen · 10 Situationen & 12 Anzeigen A–L)',
    instructionsDe:
      'Lies die 10 Situationen und die 12 Anzeigen (A–L). Ordne jeder Situation die passende Anzeige zu. Wenn keine Anzeige passt, wähle „x“.',
    instructionsAr:
      'اقرأ المواقف العشرة والإعلانات الـ 12 (A–L)، واختر الإعلان المناسب لكل موقف أو اختر «x» إذا لم يناسب أي إعلان.',
    texts,
    questions: situations.map(([situation, correctKey, distractors, expDe, expAr], idx) => ({
      id: `q-${idx + 1}`,
      number: idx + 1,
      targetTextLabel: `Situation ${idx + 1}`,
      prompt: situation,
      options: [correctKey, ...distractors].map((k) => ({ key: k, label: map.get(k) ?? k })),
      correctKey,
      explanationDe: expDe,
      explanationAr: expAr,
    })),
  };
}

function buildSb1(
  theme: string,
  textTitle: string,
  clozeText: string,
  items: readonly McTuple[]
): TelcSprachbausteineSet {
  return {
    theme,
    textTitle,
    clozeText,
    questions: items.map((t, idx) => mcQ(idx + 1, t, `Lücke [${idx + 1}]`)),
  };
}

function buildSb2(
  theme: string,
  textTitle: string,
  clozeText: string,
  words: readonly [
    string, string, string, string, string,
    string, string, string, string, string,
    string, string, string, string, string,
  ],
  gaps: readonly [
    correctKey: string,
    distractors: [string, string, string],
    expDe: string,
    expAr: string,
  ][]
): TelcSprachbausteineSet {
  const wordBank = L15.map((key, idx) => ({ key, word: words[idx] }));
  const map = new Map<string, string>(wordBank.map((w) => [w.key, w.word]));
  return {
    theme,
    textTitle,
    clozeText,
    wordBank,
    questions: gaps.map(([correctKey, distractors, expDe, expAr], idx) => ({
      id: `q-${idx + 1}`,
      number: idx + 1,
      targetTextLabel: `Lücke [${idx + 1}]`,
      prompt: `Welches Wort aus dem Wortkasten (a–o) passt in Lücke [${idx + 1}]?`,
      options: [correctKey, ...distractors].map((k) => ({ key: k, label: map.get(k) ?? k })),
      correctKey,
      explanationDe: expDe,
      explanationAr: expAr,
    })),
  };
}

/* ============================================================================
 * 6 ADDITIONAL COMPLETE TELC B1 & B2 SETS: LESEN TEIL 1, 2, 3
 * ============================================================================ */

export const MID_LESEN_EXTRA_SETS: Record<LiveLesenPart, readonly TelcLesenSet[]> = {
  teil1: [
    buildL1(
      'Reisen, Urlaub & Tourismus',
      [
        'Nachtzüge erleben dank neuer Strecken eine Renaissance in Europa',
        'Warum Urlaub in der Nebensaison Geld spart und Stress vermeidet',
        'Immer mehr Familien entdecken Campingplätze mit moderner Ausstattung',
        'Reiseversicherungen: Worauf Urlauber vor der Buchung achten sollten',
        'Nachhaltige Hotels setzen verstärkt auf regionale Küche und Ökostrom',
        'Alle Flughäfen streichen ab sofort die Gepäckkontrollen',
        'Hotels in Deutschland dürfen keine Einzelzimmer mehr vermieten',
        'Jugendherbergen öffnen künftig nur noch für Profisportler',
        'Kreuzfahrtschiffe fahren bald ausschließlich auf Autobahnen',
        'Reisepässe sind europaweit ab morgen nicht mehr gültig',
      ],
      [
        ['Im Schlafwagen über die Alpen', 'Immer mehr Reisende steigen abends in München oder Wien in den Nachtzug und wachen morgens direkt in Rom, Paris oder Zürich auf. Neue Komfortabteile sorgen für hohe Nachfrage.', 'a', ['b', 'e', 'f'], 'Text 1 beschreibt das Comeback der Nachtzüge in Europa.', 'النص 1 يتحدث عن عودة الإقبال على القطارات الليلية في أوروبا.'],
        ['Entspannt reisen außerhalb der Schulferien', 'Wer im Mai oder September verreist, zahlt oft bis zu 40 Prozent weniger für Unterkünfte und erlebt Sehenswürdigkeiten ohne lange Warteschlangen.', 'b', ['c', 'd', 'g'], 'Text 2 nennt finanzielle und zeitliche Vorteile der Nebensaison.', 'النص 2 يوضح فوائد السفر خارج مواسم الذروة لتوفير المال وتجنب الازدحام.'],
        ['Natururlaub ohne Verzicht auf Komfort', 'Moderne Campingparks bieten heute feste Holz-Bungalows, saubere Familienbäder und Kinderprogramme – deshalb buchen auch viele ehemalige Hotelgäste einen Stellplatz.', 'c', ['a', 'e', 'h'], 'Text 3 zeigt den Trend zu komfortabel ausgestatteten Campingplätzen.', 'النص 3 يعرض إقبال العائلات على التخييم الحديث المجهز.'],
        ['Gut abgesichert bei Krankheit vor Abreise', 'Verbraucherschützer empfehlen, das Kleingedruckte einer Reiserücktrittsversicherung genau zu prüfen. Wichtig sind geringe Selbstbeteiligung und klare Regeln bei plötzlicher Erkrankung.', 'd', ['b', 'c', 'j'], 'Text 4 gibt Tipps zur Prüfung von Reiseversicherungen vor der Buchung.', 'النص 4 يقدّم نصائح مهمة حول تأمين السفر قبل الحجز.'],
        ['Grüne Standards in der Hotellerie', 'Zertifizierte Bio-Hotels beziehen Gemüse von benachbarten Bauernhöfen, nutzen Solarenergie auf dem Dach und verzichten auf Einwegplastik im Badezimmer.', 'e', ['c', 'a', 'i'], 'Text 5 stellt nachhaltige Konzepte moderner Hotels vor.', 'النص 5 يستعرض توجه الفنادق المستدامة نحو الطاقة النظيفة والمنتجات الإقليمية.'],
      ]
    ),
    buildL1(
      'Medien, Internet & Datenschutz',
      [
        'Sichere Passwörter und Zwei-Faktor-Schutz stoppen Online-Betrüger',
        'Bibliotheken verzeichnen starken Zuwachs bei digitalen E-Book-Ausleihen',
        'Warum bewusste Handy-Pausen das Wohlbefinden spürbar verbessern',
        'Elternabende helfen Familien bei klaren Bildschirmregeln für Kinder',
        'Podcasts etablieren sich als beliebtes Lernmedium für unterwegs',
        'Das Internet wird sonntags landesweit vollständig abgeschaltet',
        'Bücher aus Papier dürfen künftig nicht mehr gedruckt werden',
        'Smartphones verlieren automatisch alle Kontakte nach zwei Wochen',
        'Soziale Netzwerke zahlen jedem Nutzer ein monatliches Festgehalt',
        'E-Mails dürfen ab sofort nur noch drei Wörter lang sein',
      ],
      [
        ['Schutz vor geknackten Konten', 'IT-Experten raten davon ab, dasselbe Passwort für mehrere Dienste zu nutzen. Ein Passwortmanager und ein zusätzlicher Bestätigungscode per App verhindern die meisten Kontodiebstähle.', 'a', ['c', 'd', 'f'], 'Text 1 erklärt wirksamen Kontoschutz durch sichere Passwörter und 2FA.', 'النص 1 يشرح حماية الحسابات بكلمات مرور قوية والتحقق الثنائي.'],
        ['Lesestoff rund um die Uhr aufs Tablet', 'Mit einem normalen Büchereiausweis laden immer mehr Leserinnen Romane, Zeitschriften und Hörbücher direkt über die „Onleihe“ herunter – auch spät abends oder im Urlaub.', 'b', ['e', 'a', 'g'], 'Text 2 berichtet über steigende digitale Ausleihen in Bibliotheken.', 'النص 2 يتحدث عن تزايد استعارة الكتب الإلكترونية في المكتبات العامة.'],
        ['Weniger Scrollen, mehr Ruhe im Kopf', 'In einer Studie legten Teilnehmende ihr Smartphone abends eine Stunde vor dem Schlafen weg. Schon nach zwei Wochen berichteten sie von ruhigerem Schlaf und weniger Nervosität.', 'c', ['d', 'b', 'h'], 'Text 3 zeigt positive Effekte bewusster Smartphone-Pausen.', 'النص 3 يبيّن أثر الاستراحات الواعية من الهاتف على النوم والراحة النفسية.'],
        ['Gemeinsame Vereinbarungen statt täglichem Streit', 'Medienpädagogen unterstützen Schulen dabei, Eltern praktische Tipps zu geben: Feste medienfreie Zeiten beim Essen und gemeinsame Spiele-Checks schaffen Vertrauen in der Familie.', 'd', ['c', 'e', 'i'], 'Text 4 beschreibt Elternabende zu gesunden Medienregeln für Kinder.', 'النص 4 يتناول جلسات توعية للأهل لوضع قواعد واضحة لاستخدام الشاشات.'],
        ['Wissen und Sprachen beim Pendeln hören', 'Ob Geschichte, Naturwissenschaften oder Deutsch für den Beruf – kurze Audio-Folgen lassen sich im Bus oder beim Joggen nebenbei anhören und helfen vielen beim täglichen Lernen.', 'e', ['b', 'a', 'j'], 'Text 5 hebt Podcasts als flexibles Lernmedium für unterwegs hervor.', 'النص 5 يوضح دور البودكاست كوسيلة تعلم مرنة أثناء التنقل.'],
      ]
    ),
    buildL1(
      'Ernährung, Kochen & Konsum',
      [
        'Wochenmärkte punkten mit frischer Ernte direkt von regionalen Höfen',
        'Apps gegen Lebensmittelverschwendung retten abends überschüssige Speisen',
        'Gemeinsames Vorkochen am Sonntag spart Geld und Zeit unter der Woche',
        'Nährwert-Ampel auf Verpackungen erleichtert den schnellen Produktvergleich',
        'Unverpackt-Läden ermöglichen Einkauf genau nach eigenem Bedarf',
        'Supermärkte verbieten den Verkauf von frischem Obst im Winter',
        'Restaurants dürfen künftig nur noch kalte Suppen servieren',
        'Bäckereien backen ab Mai ausschließlich ohne Mehl und Wasser',
        'Jeder Haushalt muss gesetzlich fünf Kühlschränke besitzen',
        'Kaffee wird ab sofort nur noch in Apotheken verkauft',
      ],
      [
        ['Kurze Wege vom Feld in den Einkaufskorb', 'Auf städtischen Wochenmärkten verkaufen Landwirte Obst, Käse und Brot oft noch am Tag der Ernte. Viele Kunden schätzen die persönliche Beratung zur Zubereitung.', 'a', ['e', 'b', 'f'], 'Text 1 hebt Frische und Regionalität auf Wochenmärkten hervor.', 'النص 1 يبرز طزاجة المنتجات المحلية في الأسواق الأسبوعية.'],
        ['Überraschungstüten statt Mülltonne', 'Über spezielle Smartphone-Apps geben Bäckereien und Cafés kurz vor Ladenschluss nicht verkaufte Backwaren und Salate zum halben Preis an Abholer weiter.', 'b', ['c', 'e', 'g'], 'Text 2 beschreibt Apps zur Rettung überschüssiger Lebensmittel.', 'النص 2 يشرح دور التطبيقات في إنقاذ الأطعمة الفائضة قبل إغلاق المتاجر.'],
        ['Meal-Prep gegen den Mittagsstress', 'Wer sonntags größere Portionen Gemüsecurry oder Linsensuppe zubereitet und in Glasdosen füllt, isst im Büro gesünder und gibt monatlich deutlich weniger für Fast Food aus.', 'c', ['b', 'd', 'h'], 'Text 3 erklärt Vorteile des gezielten Vorkochens am Wochenende.', 'النص 3 يوضح فوائد التحضير المسبق للوجبات يوم الأحد لتوفير المال والوقت.'],
        ['Farbige Buchstaben von A bis E im Supermarktregal', 'Der sogenannte Nutri-Score bewertet Zucker-, Fett- und Ballaststoffgehalt auf einen Blick. So erkennen Einkaufende schneller, welches Müsli die ausgewogenere Wahl ist.', 'd', ['a', 'c', 'i'], 'Text 4 informiert über die Nährwert-Ampel auf Lebensmittelverpackungen.', 'النص 4 يعرّف بمؤشر القيمة الغذائية اللوني لتسهيل مقارنة المنتجات.'],
        ['Eigene Gläser mitbringen und genau abwiegen', 'In plastikfreien Geschäften füllen Kunden Nudeln, Nüsse oder Gewürze selbst in mitgebrachte Behälter. Besonders Alleinlebende kaufen so nur so viel, wie sie wirklich verbrauchen.', 'e', ['a', 'b', 'j'], 'Text 5 beschreibt das Prinzip von Unverpackt-Läden.', 'النص 5 يشرح فكرة المتاجر الخالية من التغليف والشراء حسب الحاجة.'],
      ]
    ),
    buildL1(
      'Familie, Kinder & Generationen',
      [
        'Flexible Arbeitszeiten erleichtern Eltern die Vereinbarkeit von Beruf und Familie',
        'Großeltern-Patenschaften unterstützen junge Familien ohne Verwandte vor Ort',
        'Vorlesen im Kindergarten fördert frühzeitig Wortschatz und Fantasie',
        'Bezahlbare Ferienprogramme entlasten berufstätige Eltern im Sommer',
        'Jugendliche engagieren sich in Kursen als Smartphone-Helfer für Senioren',
        'Grundschulen schaffen die Sommerferien komplett ab',
        'Kindergärten dürfen künftig keine Bilderbücher mehr verwenden',
        'Familien mit Kindern zahlen doppelte Eintrittspreise in Museen',
        'Elternzeit wird gesetzlich auf genau zwei Stunden begrenzt',
        'Seniorenheime verbieten sämtliche Besuche von Enkelkindern',
      ],
      [
        ['Gleitzeit hilft am Familienmorgen', 'Wenn Betriebe den Arbeitsbeginn zwischen 7 und 10 Uhr freigeben, können Mütter und Väter ihre Kinder stressfrei in die Kita bringen und Arzttermine besser koordinieren.', 'a', ['d', 'b', 'i'], 'Text 1 zeigt, wie flexible Arbeitszeiten Eltern im Alltag helfen.', 'النص 1 يوضح كيف تسهل أوقات العمل المرنة التوفيق بين العمل والأسرة.'],
        ['Wahl-Omas und Wahl-Opas im Stadtteil', 'Viele junge Eltern ziehen beruflich weit weg von ihren eigenen Eltern. Über gemeinnützige Vereine finden sie rüstige Seniorinnen, die einmal pro Woche Zeit mit den Kindern verbringen.', 'b', ['e', 'a', 'j'], 'Text 2 stellt Generationen-Patenschaften für junge Familien vor.', 'النص 2 يعرّف بمبادرات الأجداد المتطوعين لدعم العائلات الشابة.'],
        ['Geschichten öffnen Türen zur Sprache', 'Studien zeigen: Kinder, denen täglich 15 Minuten vorgelesen wird, lernen deutlich leichter lesen und können später komplexe Texte in der Schule besser verstehen.', 'c', ['d', 'e', 'g'], 'Text 3 betont den sprachfördernden Nutzen des frühen Vorlesens.', 'النص 3 يؤكد دور القراءة المبكرة للأطفال في تنمية المفردات والخيال.'],
        ['Sechs Wochen Sommerferien gut überbrücken', 'Da die Schulferien länger dauern als der Jahresurlaub der meisten Eltern, bieten Städte und Sportvereine günstige Wochencamps mit Ausflügen und warmem Mittagessen an.', 'd', ['a', 'c', 'f'], 'Text 4 berichtet über kommunale Ferienbetreuung zur Entlastung von Eltern.', 'النص 4 يتناول برامج العطلة الصيفية الميسّرة لتخفيف العبء عن الأهل العاملين.'],
        ['Jung hilft Alt in der digitalen Welt', 'In Nachbarschaftstreffs erklären Schülerinnen älteren Menschen geduldig, wie man Fahrkarten per App bucht, Fotos verschickt oder sichere Videotelefonate führt.', 'e', ['b', 'c', 'h'], 'Text 5 schildert Jugend-Projekte zur digitalen Hilfe für Senioren.', 'النص 5 يتحدث عن تطوع الشباب لتعليم كبار السن استخدام الهواتف الذكية.'],
      ]
    ),
    buildL1(
      'Sport, Freizeit & Ehrenamt',
      [
        'Freiwillige Feuerwehr und Sportvereine suchen dringend neue Ehrenamtliche',
        'Kostenlose Outdoor-Fitnessparks machen Krafttraining für alle zugänglich',
        'Wandern entwickelt sich zum beliebten Wochenendtrend bei jungen Erwachsenen',
        'Vereinsmitgliedschaft stärkt Integration und soziale Kontakte in neuen Städten',
        'Laufgruppen motivieren Anfänger besser als einsames Training allein',
        'Sportvereine verbieten das gemeinsame Training in Mannschaften',
        'Alle öffentlichen Wanderwege werden kostenpflichtig gesperrt',
        'Ehrenamtliche Helfer müssen künftig hohe Strafgebühren zahlen',
        'Joggen ist in Stadtparks nur noch zwischen Mitternacht und 3 Uhr erlaubt',
        'Schwimmbäder lassen Wasser im Sommer komplett ab',
      ],
      [
        ['Nachwuchs für das Engagement im Viertel gesucht', 'Ohne freiwillige Trainer, Jugendleiter und Einsatzkräfte stünden viele Angebote still. Kommunen werben deshalb mit kostenlosen Fortbildungen und der Ehrenamtskarte um neue Helfer.', 'a', ['d', 'e', 'h'], 'Text 1 beschreibt die Suche nach ehrenamtlichen Helfern in Vereinen und Feuerwehr.', 'النص 1 يوضح حاجة النوادي وفرق الإطفاء التطوعية لمتطوعين جدد.'],
        ['Trainieren unter freiem Himmel ohne Monatsabo', 'Immer mehr Städte stellen robuste Klimmzugstangen und Trainingsgeräte in Parks auf. Vom Schüler bis zur Rentnerin nutzen viele die kostenlosen Stationen nach Feierabend.', 'b', ['c', 'e', 'i'], 'Text 2 stellt kostenlose öffentliche Outdoor-Fitnessparks vor.', 'النص 2 يعرّف بملاعب اللياقة الخارجية المجانية في الحدائق.'],
        ['Raus aus dem Büro, rein in die Natur', 'Wandern gilt längst nicht mehr als Hobby für Ältere: Über Social-Media-Gruppen verabreden sich junge Berufstätige am Sonntag zu Touren in Mittelgebirge und Wälder.', 'c', ['b', 'd', 'g'], 'Text 3 zeigt die wachsende Beliebtheit des Wanderns bei jungen Erwachsenen.', 'النص 3 يرصد تصاعد شعبية رياضة المشي الجبلي بين الشباب.'],
        ['Schnell ankommen durch gemeinsames Hobby', 'Wer neu in eine Stadt zieht, knüpft im Fußball-, Chor- oder Tischtennisverein oft am schnellsten Freundschaften und verbessert ganz nebenbei seine Deutschkenntnisse.', 'd', ['a', 'e', 'f'], 'Text 4 betont die integrative Kraft von Vereinen in neuen Städten.', 'النص 4 يبرز دور النوادي في الاندماج وبناء الصداقات في المدن الجديدة.'],
        ['Gemeinsam über den inneren Schweinehund', 'Allein bei Nieselregen die Laufschuhe anzuziehen fällt schwer. Feste wöchentliche Lauftreffs sorgen dafür, dass Einsteiger regelmäßig dranbleiben und ihr Tempo gesund steigern.', 'e', ['b', 'c', 'j'], 'Text 5 erklärt, warum Laufgruppen Anfänger wirksam motivieren.', 'النص 5 يشرح كيف تحفز مجموعات الجري الجماعية المبتدئين على الاستمرار.'],
      ]
    ),
    buildL1(
      'Kultur, Musik & Weiterbildung',
      [
        'Museen bieten einmal im Monat freien Eintritt für alle Besucher an',
        'Volkshochschulen erweitern ihr Abendprogramm um digitale Berufskurse',
        'Warum das Erlernen eines Instruments auch im Erwachsenenalter das Gehirn fit hält',
        'Open-Air-Kinos verwandeln im Sommer alte Innenhöfe in beliebte Treffpunkte',
        'Sprachtandems verbinden Muttersprachler zum kostenlosen Konversationstraining',
        'Alle Konzertsäle werden ab Herbst zu Lagerhallen umgebaut',
        'Museen verbieten den Besuch für Personen unter 40 Jahren',
        'Volkshochschulen schließen sämtliche Abend- und Wochenendkurse',
        'Musikunterricht darf gesetzlich nur noch ohne Instrumente stattfinden',
        'Kinos zeigen künftig ausschließlich Filme ohne Ton',
      ],
      [
        ['Kultur für jeden Geldbeutel am ersten Sonntag', 'In zahlreichen deutschen Großstädten öffnen staatliche Kunst- und Geschichtsmuseen am ersten Sonntag des Monats kostenlos ihre Türen – mit starkem Zuspruch von Familien und Studierenden.', 'a', ['d', 'b', 'g'], 'Text 1 berichtet über eintrittsfreie Museumstage für alle.', 'النص 1 يتناول الأيام المجانية في المتاحف مرة كل شهر للجميع.'],
        ['Weiterlernen nach Feierabend zum fairen Preis', 'Neben Sprach- und Kochkursen buchen Teilnehmende an Volkshochschulen inzwischen besonders häufig Excel-, Grafikdesign- und Bewerbungskurse für den beruflichen Aufstieg.', 'b', ['e', 'a', 'h'], 'Text 2 beschreibt das ausgebaute berufliche Kursangebot der Volkshochschulen.', 'النص 2 يوضح توسّع برامج المدارس الشعبية المسائية في الدورات المهنية الرقمية.'],
        ['Nie zu spät für Gitarre oder Klavier', 'Neurowissenschaftler belegen, dass Musizieren Koordination, Gedächtnis und Gehör gleichzeitig trainiert – auch wenn man erst mit 35 oder 50 Jahren damit beginnt.', 'c', ['b', 'e', 'i'], 'Text 3 zeigt kognitive Vorteile des Musizierens im Erwachsenenalter.', 'النص 3 يبيّن فوائد تعلم آلة موسيقية لتنشيط الدماغ لدى البالغين.'],
        ['Filmklassiker unter dem Sternenhimmel', 'Zwischen Juni und August stellen Kulturvereine große Leinwände in Burgruinen und Parks auf. Mit Picknickdecke und Kopfhörern genießen Hunderte den lauen Sommerabend.', 'd', ['a', 'c', 'j'], 'Text 4 schildert die Atmosphäre sommerlicher Open-Air-Kinos.', 'النص 4 يصف إقبال الجمهور على دور السينما الصيفية في الهواء الطلق.'],
        ['Eine Stunde Deutsch, eine Stunde Arabisch oder Spanisch', 'In Tandem-Börsen treffen sich Lernende im Café oder per Video, um abwechselnd in der Sprache des anderen zu sprechen. So entstehen authentische Gespräche ohne Prüfungsdruck.', 'e', ['b', 'c', 'f'], 'Text 5 erklärt das Prinzip kostenloser Sprachtandems.', 'النص 5 يشرح فكرة التبادل اللغوي المجاني (Sprachtandem) للتدرب على المحادثة.'],
      ]
    ),
  ],

  teil2: [
    {
      theme: 'Reisen, Urlaub & Tourismus',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen · Sachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den Reisebericht aufmerksam und wähle für jede Aufgabe (1–5) die richtige Antwort (a, b oder c).',
      instructionsAr: 'اقرأ التقرير السياحي بتركيز واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال.',
      texts: [
        {
          id: 't2-reisen',
          label: 'Sachtext',
          title: 'Sanfter Tourismus in den Alpen: Wie Bergdörfer Besucherströme klug lenken',
          body: 'Viele bekannte Ferienorte in den Alpen leiden an schönen Wochenenden unter verstopften Zufahrtsstraßen und überfüllten Wanderparkplätzen. Gleichzeitig sind Hotels, Bäckereien und Bergbahnen wirtschaftlich stark auf Gäste angewiesen. Um diesen Konflikt zu lösen, setzen immer mehr Regionen auf das Konzept des „sanften Tourismus“.\n\nIn einem Verbund von zwölf Bergdörfern erhalten Übernachtungsgäste seit zwei Jahren automatisch eine kostenlose Mobilitätskarte. Damit nutzen sie sämtliche Regionalbusse und lokale Züge ohne Aufpreis, während die Parkgebühren für Tagesausflügler im Ortszentrum deutlich angehoben wurden. Zudem zeigen digitale Anzeigetafeln bereits im Tal an, welche Wanderrouten gerade stark ausgelastet sind, und schlagen ruhigere Alternativen vor.\n\nDie erste Bilanz fällt ermutigend aus: Der Pkw-Verkehr in den Ortszentren ging um rund 25 Prozent zurück, und die Zufriedenheit der Einheimischen stieg spürbar. Touristiker betonen allerdings, dass der Umstieg nur gelingt, wenn Busse auch früh morgens und am frühen Abend zuverlässig im Halbstundentakt fahren.',
        },
      ],
      questions: [
        mcQ(1, ['Welcher Konflikt wird im ersten Absatz beschrieben?', 'Überfüllte Straßen stehen im Gegensatz zur wirtschaftlichen Abhängigkeit vom Tourismus.', 'Hotels wollen künftig keine Wanderer mehr aufnehmen.', 'Alle Bergbahnen wurden dauerhaft geschlossen.', 'a', 'Die Orte brauchen Gäste wirtschaftlich, leiden aber unter Staus und vollen Parkplätzen.', 'تعاني القرى الجبلية من الزحام المروري لكنها تعتمد اقتصادياً على السياح.']),
        mcQ(2, ['Welche Leistung ist in der Mobilitätskarte für Übernachtungsgäste enthalten?', 'Kostenlose Nutzung aller Regionalbusse und lokalen Züge.', 'Kostenloses Parken direkt im Ortszentrum.', 'Gratis-Übernachtungen in zwölf Bergdörfern.', 'a', 'Übernachtungsgäste fahren kostenlos mit Regionalbussen und lokalen Zügen.', 'تتيح البطاقة استخدام الحافلات والقطارات المحلية مجاناً للنزلاء.']),
        mcQ(3, ['Wozu dienen die digitalen Anzeigetafeln im Tal?', 'Sie informieren über freie Hotelzimmerpreise.', 'Sie zeigen stark besuchte Routen an und empfehlen ruhigere Alternativen.', 'Sie sperren alle Wanderwege bei Sonnenschein.', 'b', 'Sie lenken Besucherströme auf weniger ausgelastete Routen.', 'تعرض المسارات المزدحمة وتقترح بدائل أكثر هدوءاً.']),
        mcQ(4, ['Welchen Erfolg brachte das Konzept laut dritter Absatz?', 'Der Autoverkehr in den Zentren sank um rund ein Viertel.', 'Die Zahl der Übernachtungen halbierte sich.', 'Tagesausflügler dürfen die Region nicht mehr betreten.', 'a', 'Der Pkw-Verkehr ging um rund 25 Prozent zurück.', 'انخفضت حركة السيارات في مراكز القرى بنحو 25%.']),
        mcQ(5, ['Welche Bedingung nennen Touristiker für den dauerhaften Erfolg?', 'Einen zuverlässigen Halbstundentakt der Busse auch morgens und abends.', 'Die vollständige Abschaffung von Wanderkarten.', 'Höhere Ticketpreise für Einheimische.', 'a', 'Busse müssen zuverlässig im Halbstundentakt auch zu Randzeiten fahren.', 'لا بد من عمل الحافلات بانتظام كل نصف ساعة صباحاً ومساءً.']),
      ],
    },
    {
      theme: 'Medien, Internet & Datenschutz',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen · Sachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den Artikel über Online-Bewertungen und löse die 5 Aufgaben (a, b oder c).',
      instructionsAr: 'اقرأ المقال حول التقييمات الإلكترونية وأجب عن الأسئلة الخمسة.',
      texts: [
        {
          id: 't2-medien',
          label: 'Sachtext',
          title: 'Fünf Sterne oder Fälschung? Wie man seriöse Kundenbewertungen erkennt',
          body: 'Ob ein neues Restaurant, eine Sprachschule oder ein Paar Laufschuhe: Rund drei Viertel aller Internetnutzer lesen vor einer Entscheidung Online-Bewertungen anderer Kunden. Doch Verbraucherschützer warnen, dass nicht jeder begeisterte Kommentar von echten Käufern stammt. Manche Anbieter kaufen gezielt positive Texte oder lassen kritische Beiträge der Konkurrenz verfassen.\n\nMit etwas Aufmerksamkeit lassen sich verdächtige Muster jedoch gut erkennen. Auffällig ist es etwa, wenn ein Produkt innerhalb weniger Tage Dutzende nahezu identische Fünf-Sterne-Texte erhält, die kaum konkrete Details zur Nutzung nennen. Seriöse Bewertungen beschreiben dagegen meist Vor- und Nachteile sachlich – zum Beispiel Verarbeitung, Lieferzeit oder Passform.\n\nExperten raten außerdem dazu, nicht allein auf die Gesamtnote zu schauen, sondern gezielt Drei- und Vier-Sterne-Bewertungen zu lesen. Sie fallen erfahrungsgemäß am differenziertesten aus und helfen oft am besten bei einer realistischen Kaufentscheidung.',
        },
      ],
      questions: [
        mcQ(1, ['Wie groß ist der Anteil der Internetnutzer, die vor Entscheidungen Bewertungen lesen?', 'Ungefähr 75 Prozent.', 'Knapp 10 Prozent.', 'Ausschließlich professionelle Händler.', 'a', '„Rund drei Viertel“ entspricht etwa 75 Prozent.', 'نحو ثلاثة أرباع (75%) مستخدمي الإنترنت يقرؤون التقييمات.']),
        mcQ(2, ['Welches Problem nennen Verbraucherschützer im ersten Absatz?', 'Gefälschte positive oder gezielt negative Bewertungen verzerren das Bild.', 'Kunden dürfen im Internet keine Sterne mehr vergeben.', 'Online-Shops löschen alle Produkte nach einer Woche.', 'a', 'Manche Anbieter kaufen Lob oder lassen Konkurrenz schlecht bewerten.', 'بعض الجهات تشتري تقييمات إيجابية مزيفة أو تكتب انتقادات للمنافسين.']),
        mcQ(3, ['Woran erkennt man laut Text häufig gefälschte Bewertungen?', 'An vielen sehr ähnlichen Fünf-Sterne-Texten ohne konkrete Nutzungsdetails in kurzer Zeit.', 'An ausführlichen Berichten über Lieferzeit und Verarbeitung.', 'An Bewertungen mit drei oder vier Sternen.', 'a', 'Viele fast identische Fünf-Sterne-Beiträge ohne Details in wenigen Tagen sind verdächtig.', 'كثرة التقييمات المتشابهة بـ 5 نجوم خلال أيام قليلة دون تفاصيل عملية.']),
        mcQ(4, ['Was zeichnet seriöse Kundenkommentare meistens aus?', 'Sie nennen sowohl Stärken als auch mögliche Schwächen konkret.', 'Sie bestehen immer aus nur einem einzigen Wort.', 'Sie erwähnen niemals den Preis oder die Qualität.', 'a', 'Seriöse Beiträge beschreiben Vor- und Nachteile sachlich.', 'التقييمات الموثوقة تذكر المزايا والعيوب بموضوعية وتفصيل.']),
        mcQ(5, ['Welche Bewertungen empfehlen Experten besonders zu lesen?', 'Drei- und Vier-Sterne-Bewertungen, da sie oft am ausgewogensten sind.', 'Nur die allerneueste Ein-Stern-Bewertung.', 'Gar keine Textkommentare, sondern nur die Gesamtzahl.', 'a', 'Im letzten Absatz werden Drei- und Vier-Sterne-Bewertungen als besonders differenziert empfohlen.', 'ينصح الخبراء بقراءة تقييمات 3 و 4 نجوم لأنها الأكثر توازناً.']),
      ],
    },
    {
      theme: 'Ernährung, Kochen & Konsum',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen · Sachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den Verbraucherartikel zum Mindesthaltbarkeitsdatum und löse die 5 Aufgaben.',
      instructionsAr: 'اقرأ المقال حول تاريخ الصلاحية الأدنى (MHD) واختر الإجابة الصحيحة.',
      texts: [
        {
          id: 't2-ernaehrung',
          label: 'Sachtext',
          title: 'Oft länger gut: Warum das Mindesthaltbarkeitsdatum kein Wegwerfdatum ist',
          body: 'In deutschen Haushalten landen jedes Jahr Millionen Tonnen noch genießbarer Lebensmittel im Müll. Ein häufiger Grund ist ein verbreitetes Missverständnis rund um das Mindesthaltbarkeitsdatum (MHD). Viele Verbraucher glauben fälschlicherweise, ein Joghurt oder eine Packung Nudeln sei am Tag nach dem aufgedruckten Datum automatisch verdorben.\n\nTatsächlich garantiert der Hersteller mit dem MHD lediglich, dass das Produkt bei richtiger Lagerung bis zu diesem Zeitpunkt seinen typischen Geschmack, Geruch und seine Konsistenz behält. Bei trockenen Lebensmitteln wie Reis, Mehl oder Konserven bleiben die Waren oft Monate länger problemlos genießbar. Verlassen sollte man sich dabei auf die eigenen Sinne: anschauen, riechen und eine kleine Menge probieren.\n\nAnders verhält es sich beim „Verbrauchsdatum“ („zu verbrauchen bis“), das auf empfindlichen Lebensmitteln wie frischem Hackfleisch oder rohem Fisch steht. Dieses Datum sollte aus gesundheitlichen Gründen tatsächlich strikt eingehalten werden, da sich sonst gefährliche Keime vermehren können.',
        },
      ],
      questions: [
        mcQ(1, ['Welches verbreitete Missverständnis führt zu viel Lebensmittelabfall?', 'Viele halten das MHD fälschlicherweise für ein striktes Wegwerfdatum.', 'Supermärkte drucken überhaupt keine Daten mehr auf Verpackungen.', 'Kühlschränke funktionieren im Sommer nicht.', 'a', 'Viele glauben irrig, Produkte seien nach dem MHD sofort verdorben.', 'يعتقد كثيرون خطأً أن المنتج يفسد فوراً بعد تاريخ MHD.']),
        mcQ(2, ['Was garantiert das Mindesthaltbarkeitsdatum (MHD) eigentlich?', 'Typischen Geschmack, Geruch und Konsistenz bei richtiger Lagerung bis zum Datum.', 'Dass das Produkt genau um Mitternacht ungenießbar wird.', 'Einen kostenlosen Umtausch nach einem Jahr.', 'a', 'Das MHD sichert volle sensorische Qualität bis zum genannten Tag zu.', 'يضمن احتفاظ المنتج بطعمه ورائحته وقوامه المثالي حتى ذلك التاريخ.']),
        mcQ(3, ['Wie sollten Verbraucher Produkte nach Ablauf des MHD prüfen?', 'Durch Anschauen, Riechen und vorsichtiges Probieren.', 'Durch sofortiges Wegwerfen ohne Öffnen.', 'Durch Einfrieren für mindestens drei Tage.', 'a', 'Der Text nennt die Sinnesprüfung: anschauen, riechen, probieren.', 'عبر فحصه بالحواس: النظر، الشم، وتذوق كمية صغيرة.']),
        mcQ(4, ['Auf welchen Lebensmitteln steht statt des MHD ein strenges „Verbrauchsdatum“?', 'Auf empfindlichen Waren wie frischem Hackfleisch oder rohem Fisch.', 'Auf getrockneten Nudeln, Reis und Salz.', 'Auf Mineralwasser in Glasflaschen.', 'a', 'Empfindliche tierische Produkte wie Hackfleisch und roher Fisch tragen ein Verbrauchsdatum.', 'المنتجات الحساسة مثل اللحم المفروم الطازج والسمك النيء.']),
        mcQ(5, ['Warum muss das „Verbrauchsdatum“ unbedingt beachtet werden?', 'Weil sich danach gesundheitsgefährdende Keime vermehren können.', 'Weil sonst die Verpackung nicht mehr recycelt werden kann.', 'Weil der Geschmack nur leicht süßer wird.', 'a', 'Aus gesundheitlichen Gründen wegen möglicher Keimbildung.', 'لأن الجراثيم الخطرة قد تتكاثر بعده مما يضر بالصحة.']),
      ],
    },
    {
      theme: 'Familie, Kinder & Generationen',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen · Sachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den Artikel über zweisprachige Erziehung und löse die 5 Aufgaben.',
      instructionsAr: 'اقرأ المقال عن التربية ثنائية اللغة واختر الإجابة الصحيحة.',
      texts: [
        {
          id: 't2-familie',
          label: 'Sachtext',
          title: 'Mit zwei Sprachen aufwachsen: Was Sprachforscher mehrsprachigen Familien raten',
          body: 'In immer mehr Familien in Deutschland wachsen Kinder gleichzeitig mit zwei oder mehr Sprachen auf – etwa Arabisch, Türkisch oder Französisch zu Hause und Deutsch in der Kita. Früher befürchteten manche Eltern, eine zweite Sprache könne Kinder überfordern oder das Deutschlernen verzögern. Die moderne Sprachwissenschaft hat diese Sorge eindeutig widerlegt.\n\nIm Gegenteil: Eine starke Familiensprache bildet ein stabiles Fundament, auf dem Kinder auch die Schulsprache Deutsch leichter und differenzierter erwerben. Wenn Eltern in jener Sprache mit ihren Kindern sprechen, in der sie Gefühle, Humor und Geschichten am natürlichsten ausdrücken können, profitieren Wortschatz und Denkvermögen enorm.\n\nWichtig für den Erfolg sei vor allem regelmäßiger, lebendiger Kontakt mit beiden Sprachen – etwa durch gemeinsame Lieder, Vorlesen und Gespräche beim Abendessen. Dass kleine Kinder anfangs Wörter beider Sprachen in einem Satz mischen, sei völlig normal und verschwinde mit zunehmendem Sprachbewusstsein ganz von selbst.',
        },
      ],
      questions: [
        mcQ(1, ['Welche frühere Sorge hat die moderne Sprachwissenschaft widerlegt?', 'Dass Mehrsprachigkeit Kinder überfordert oder das Deutschlernen hemmt.', 'Dass Kinder im Kindergarten keine Lieder lernen können.', 'Dass Erwachsene keine Fremdsprachen mehr lernen können.', 'a', 'Im ersten Absatz wird diese frühere Befürchtung klar widerlegt.', 'دحض العلم الحديث القلق السابق من أن تعدد اللغات يعيق تعلم الألمانية.']),
        mcQ(2, ['Welche Wirkung hat eine gut geförderte Familiensprache auf das Deutschlernen?', 'Sie bildet ein stabiles Fundament, das auch den Erwerb des Deutschen unterstützt.', 'Sie verhindert den Aufbau eines deutschen Wortschatzes.', 'Sie ist nur für Kinder über zwölf Jahre relevant.', 'a', 'Eine starke Familiensprache erleichtert den differenzierten Erwerb der Schulsprache.', 'اللغة الأم القوية تشكل أساساً متيناً يسهل اكتساب اللغة الألمانية بدقة.']),
        mcQ(3, ['In welcher Sprache sollten Eltern laut Forschern bevorzugt mit ihrem Kind sprechen?', 'In der Sprache, in der sie Gefühle und Geschichten am natürlichsten ausdrücken.', 'Ausschließlich in der Sprache, die sie selbst am unsichersten beherrschen.', 'Jeden Tag in einer anderen zufälligen Sprache.', 'a', 'Authentische Ausdrucksfähigkeit in der eigenen starken Sprache fördert das Kind am besten.', 'باللغة التي يعبرون فيها عن المشاعر والقصص بأكبر قدر من الطبيعية والطلاقة.']),
        mcQ(4, ['Welche Alltagsaktivitäten nennt der Text als besonders förderlich?', 'Vorlesen, gemeinsame Lieder und Gespräche beim Abendessen.', 'Strenge Grammatiktests für Dreijährige.', 'Fernsehen ohne gemeinsame Gespräche.', 'a', 'Regelmäßiger lebendiger Kontakt durch Lieder, Vorlesen und Gespräche.', 'القراءة والأغاني المشتركة والمحادثات اليومية على مائدة العشاء.']),
        mcQ(5, ['Wie bewerten Forscher es, wenn Kleinkinder Wörter aus beiden Sprachen mischen?', 'Als völlig normalen Zwischenschritt, der sich später von selbst legt.', 'Als ernstes Anzeichen für eine Sprachstörung.', 'Als Grund, die Familiensprache sofort aufzugeben.', 'a', 'Mischen im Kleinkindalter ist normal und verschwindet von selbst.', 'ظاهرة طبيعية تماماً في البداية وتختفي تلقائياً مع نمو الوعي اللغوي.']),
      ],
    },
    {
      theme: 'Sport, Freizeit & Ehrenamt',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen · Sachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den Bericht über das Freiwillige Soziale Jahr und löse die 5 Aufgaben.',
      instructionsAr: 'اقرأ التقرير حول العام التطوعي الاجتماعي (FSJ) واختر الإجابة الصحيحة.',
      texts: [
        {
          id: 't2-ehrenamt',
          label: 'Sachtext',
          title: 'Ein Jahr für andere – und für sich selbst: Was das Freiwillige Soziale Jahr bringt',
          body: 'Nach dem Schulabschluss stehen viele Jugendliche vor einer schwierigen Entscheidung: direkt studieren, eine Ausbildung beginnen oder erst einmal praktische Erfahrungen sammeln? Rund 50.000 junge Menschen entscheiden sich jedes Jahr in Deutschland für ein Freiwilliges Soziales Jahr (FSJ) – beispielsweise in Krankenhäusern, Kindergärten, Sportvereinen oder Einrichtungen für Menschen mit Behinderung.\n\nDie Freiwilligen arbeiten Vollzeit im Team mit, erhalten ein monatliches Taschengeld, sind sozialversichert und besuchen regelmäßig gemeinsame Bildungsseminare. Dort tauschen sie sich über ihre Erfahrungen aus und reflektieren ihre beruflichen Wünsche. Ein großer Vorteil besteht darin, dass das FSJ bei vielen Hochschulen als praktischer Teil der Fachhochschulreife oder als Pluspunkt bei der Bewerbung anerkannt wird.\n\nEhemalige Teilnehmende berichten häufig, dass sie in diesen zwölf Monaten deutlich selbstständiger geworden sind. Selbst wenn jemand feststellt, dass ein bestimmter sozialer Beruf doch nicht zu ihm passt, verhindert diese Erkenntnis einen späteren teuren Studien- oder Ausbildungsabbruch.',
        },
      ],
      questions: [
        mcQ(1, ['Wo können junge Menschen laut Text ein Freiwilliges Soziales Jahr absolvieren?', 'Unter anderem in Kliniken, Kindergärten und Sportvereinen.', 'Ausschließlich in Banken und Versicherungen.', 'Nur außerhalb Europas.', 'a', 'Krankenhäuser, Kindergärten, Sportvereine und Behinderteneinrichtungen werden genannt.', 'في المستشفيات ورياض الأطفال والنوادي الرياضية ومراكز رعاية ذوي الإعاقة.']),
        mcQ(2, ['Welche Rahmenbedingungen gelten während des FSJ?', 'Vollzeit-Mitarbeit mit Taschengeld, Sozialversicherung und Bildungsseminaren.', 'Unbezahlte Arbeit ohne Versicherung und ohne Seminare.', 'Nur zwei Stunden Einsatz pro Monat.', 'a', 'Alle drei Leistungen werden im zweiten Absatz ausdrücklich genannt.', 'عمل بدوام كامل مع مصروف شهري وتأمين اجتماعي وندوات تدريبية.']),
        mcQ(3, ['Welchen formellen Nutzen kann das FSJ für die weitere Laufbahn haben?', 'Es wird häufig als Praxisnachweis oder Vorteil bei Hochschulbewerbungen anerkannt.', 'Es ersetzt eine komplette dreijährige Ausbildung.', 'Es garantiert automatisch einen gut bezahlten Arbeitsvertrag.', 'a', 'Viele Hochschulen erkennen es als Praxisanteil oder Pluspunkt an.', 'يُعترف به كخبرة عملية أو ميزة إضافية عند التقديم للجامعات.']),
        mcQ(4, ['Wie bewertet der Text die Erkenntnis, dass ein getesteter Beruf doch nicht passt?', 'Als wertvoll, weil sie einen späteren Abbruch von Studium oder Ausbildung verhindert.', 'Als verlorenes Jahr ohne jeden Nutzen.', 'Als Grund, das FSJ sofort abzubrechen.', 'a', 'Es bewahrt vor späteren kostspieligen Abbrüchen.', 'معرفة مفيدة تمنع لاحقاً التوقف عن دراسة أو تدريب غير مناسب.']),
        mcQ(5, ['Welche persönliche Veränderung beschreiben viele ehemalige Teilnehmende?', 'Sie sind spürbar selbstständiger geworden.', 'Sie wollen künftig nie wieder im Team arbeiten.', 'Sie haben das Interesse an Weiterbildung verloren.', 'a', 'Im dritten Absatz wird deutlich höhere Selbstständigkeit hervorgehoben.', 'أصبحوا أكثر استقلالية واعتماداً على النفس.']),
      ],
    },
    {
      theme: 'Kultur, Musik & Weiterbildung',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen · Sachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den Artikel über moderne Stadtbibliotheken und löse die 5 Aufgaben.',
      instructionsAr: 'اقرأ المقال عن المكتبات الحديثة في المدن واختر الإجابة الصحيحة.',
      texts: [
        {
          id: 't2-kultur',
          label: 'Sachtext',
          title: 'Mehr als Bücherregale: Wie Stadtbibliotheken zu offenen Lernorten werden',
          body: 'Wer das Wort „Bibliothek“ hört, denkt vielleicht noch an strenge Ruhegebote und endlose Regale voller gedruckter Nachschlagewerke. In vielen deutschen Städten hat sich dieses Bild in den letzten zehn Jahren grundlegend gewandelt. Moderne Stadtbibliotheken verstehen sich heute als sogenannte „Dritte Orte“ – offene Wohnzimmer der Stadt ohne Konsumzwang.\n\nNeben ruhigen Arbeitsplätzen für Studierende und Sprachlernende gibt es Gruppenräume mit schnellem WLAN, 3D-Drucker, Nähmaschinen zum Ausleihen sowie eine „Bibliothek der Dinge“, in der man vom Beamer bis zum Werkzeugkoffer Alltagsgegenstände leihen kann. Besonders gut angenommen werden wöchentliche Sprachcafés, in denen Zugewanderte und Einheimische bei einer Tasse Tee kostenlos Deutsch sprechen.\n\nGerade in Zeiten steigender Lebenshaltungskosten betonen Kulturpolitiker den hohen gesellschaftlichen Wert dieser Einrichtungen: Jeder Mensch – unabhängig vom Einkommen – findet hier Zugang zu Bildung, digitaler Technik und sozialer Begegnung.',
        },
      ],
      questions: [
        mcQ(1, ['Was bedeutet im Text der Begriff „Dritter Ort“ für moderne Bibliotheken?', 'Ein offener, konsumfreier Aufenthalts- und Lernort für alle Bürger.', 'Ein kostenpflichtiges Einkaufszentrum mit Cafés.', 'Ein geschlossenes Archiv nur für Professoren.', 'a', 'Sie fungieren als offene Wohnzimmer der Stadt ohne Konsumzwang.', 'مكان عام مفتوح للجميع للتعلم واللقاء دون إلزام بالشراء أو الدفع.']),
        mcQ(2, ['Was kann man in der „Bibliothek der Dinge“ ausleihen?', 'Nützliche Alltagsgegenstände wie Beamer oder Werkzeugkoffer.', 'Ausschließlich alte Lexika vor 1950.', 'Eigentumswohnungen für Studierende.', 'a', 'Im zweiten Absatz werden Beamer, Nähmaschinen und Werkzeugkoffer genannt.', 'أدوات يومية مفيدة مثل أجهزة العرض وحقائب العدة وماكينات الخياطة.']),
        mcQ(3, ['Welches Angebot unterstützt besonders Menschen, die Deutsch lernen?', 'Kostenlose wöchentliche Sprachcafés mit Einheimischen.', 'Verpflichtende schriftliche Prüfungen am Eingang.', 'Der Verkauf teurer Lehrbücher.', 'a', 'In den wöchentlichen Sprachcafés üben Zugewanderte kostenlos im Gespräch.', 'مقاهي اللغة الأسبوعية المجانية للتدرب على المحادثة مع السكان المحليين.']),
        mcQ(4, ['Warum schätzen Kulturpolitiker Bibliotheken heute besonders?', 'Weil sie Bildung, Technik und Begegnung unabhängig vom Einkommen ermöglichen.', 'Weil sie alle Buchhandlungen ersetzen sollen.', 'Weil sie hohe Gewinne für die Stadtkasse erzielen.', 'a', 'Der letzte Satz betont einkommensunabhängigen Zugang zu Bildung und Teilhabe.', 'لأنها تتيح التعليم والتقنية والتواصل للجميع بغض النظر عن الدخل.']),
        mcQ(5, ['Gibt es in modernen Stadtbibliotheken noch ruhige Lernplätze?', 'Ja, ruhige Arbeitsplätze existieren weiterhin neben den neuen Gruppenräumen.', 'Nein, ruhige Plätze wurden überall abgeschafft.', 'Nur noch zwischen 6 und 7 Uhr morgens.', 'a', 'Im zweiten Absatz steht: „Neben ruhigen Arbeitsplätzen … gibt es Gruppenräume“.', 'نعم، لا تزال أماكن الدراسة الهادئة موجودة إلى جانب غرف العمل الجماعي.']),
      ],
    },
  ],

  teil3: [
    buildL3(
      'Reisen, Urlaub & Tourismus',
      [
        ['A', 'Nachtzug Europa Spezial', 'Bequem im Liegewagen von München nach Venedig oder Rom ab 49 €. Fahrradmitnahme zubuchbar.'],
        ['B', 'Reiserücktrittschutz „SicherReisen“', 'Jahresschutz für Familien weltweit ohne Selbstbeteiligung – 69 €/Jahr, online abschließbar.'],
        ['C', 'Campingpark Seeperle', 'Familienfreundliche Holz-Bungalows direkt am Bodensee, Spielplatz & Brötchenservice. Hunde willkommen!'],
        ['D', 'Geführte Alpenwanderung (Einsteiger)', '3 Tage leichte Touren im Allgäu inkl. 2 Hüttenübernachtungen und Halbpension. Ab 18 Jahren.'],
        ['E', 'Stadtführung Berlin auf Arabisch & Deutsch', 'Historisches Zentrum, Reichstag & Museumsinsel in 3 Stunden. Täglich 10:30 Uhr ab Brandenburger Tor.'],
        ['F', 'Sprachreise Wien (2 Wochen)', 'Intensivkurs Deutsch B1/B2 vormittags + Kulturprogramm nachmittags, Gastfamilie buchbar.'],
        ['G', 'Koffer-Reparatur Express', 'Rollen, Reißverschlüsse und Griffe für alle Marken innerhalb von 24 Stunden instand gesetzt.'],
        ['H', 'Mietwagen Mallorca ohne Kaution', 'Kleinwagen inkl. Vollkasko und unbegrenzten Kilometern ab Flughafen Palma – ab 28 €/Tag.'],
        ['I', 'Jugendherberge Nordsee-Insel', 'Günstige Mehrbettzimmer für Schulklassen und junge Reisende (bis 26 Jahre) direkt am Strand.'],
        ['J', 'Fotoworkshop „Reisefotografie“', 'Samstags-Praxiskurs in der Altstadt: Licht, Porträts und Smartphone-Tipps für beeindruckende Urlaubsfotos.'],
        ['K', 'Gepäckaufbewahrung Hauptbahnhof', 'Schließfächer in drei Größen 24 Stunden zugänglich, ab 4 € pro Tag – Kartenzahlung möglich.'],
        ['L', 'Bio-Bauernhof Schwarzwald', 'Ferienwohnung für bis zu 5 Personen, Tiere füttern für Kinder, hofeigener Käse & Brötchen.'],
      ],
      [
        ['Familie Al-Khatib sucht Urlaub am See mit ihrem Hund in einem gemütlichen Bungalow.', 'C', ['L', 'I', 'x'], 'Anzeige C bietet Holz-Bungalows am Bodensee und erlaubt Hunde.', 'الإعلان C يوفر أكواخاً خشبية على البحيرة ويسمح باصطحاب الكلاب.'],
        ['Samira reist fünfmal im Jahr mit Mann und Kind und sucht eine weltweite Jahres-Reiseversicherung ohne Selbstbeteiligung.', 'B', ['A', 'H', 'x'], 'Anzeige B bietet weltweiten Familienschutz ohne Selbstbeteiligung fürs ganze Jahr.', 'الإعلان B تأمين سفر عائلي سنوي عالمي دون نسبة تحمل.'],
        ['Omar hat in München sechs Stunden Aufenthalt am Bahnhof und möchte seinen großen Koffer sicher abstellen.', 'K', ['G', 'A', 'x'], 'Anzeige K bietet 24h-Schließfächer am Hauptbahnhof.', 'الإعلان K خزائن أمتعة على مدار الساعة في المحطة الرئيسية.'],
        ['Lina möchte in den Ferien eine leichte mehrtägige Wanderung mit Übernachtung in den Bergen machen.', 'D', ['L', 'C', 'x'], 'Anzeige D ist eine 3-tägige Einsteiger-Alpenwanderung mit Hüttenübernachtung.', 'الإعلان D رحلة مشي جبلية للمبتدئين لثلاثة أيام مع مبيت في الأكواخ.'],
        ['Herr Mansour bekommt Besuch aus Marokko und sucht eine Berlin-Tour, bei der auch Arabisch gesprochen wird.', 'E', ['F', 'J', 'x'], 'Anzeige E bietet Stadtführungen in Berlin auf Arabisch und Deutsch.', 'الإعلان E جولة سياحية في برلين باللغتين العربية والألمانية.'],
        ['Kurz vor dem Abflug ist an Julias Rollkoffer der Reißverschluss gerissen; sie braucht schnelle Reparatur.', 'G', ['K', 'B', 'x'], 'Anzeige G repariert Reißverschlüsse an Koffern binnen 24 Stunden.', 'الإعلان G يصلح سحابات الحقائب خلال 24 ساعة.'],
        ['Tarik möchte günstig mit dem Nachtzug nach Italien fahren und sein Fahrrad mitnehmen.', 'A', ['H', 'I', 'x'], 'Anzeige A bietet Nachtzüge nach Venedig/Rom mit Fahrradmitnahme.', 'الإعلان A قطار ليلي إلى إيطاليا مع إمكانية اصطحاب الدراجة.'],
        ['Eine Familie sucht ein kostenloses Luxus-Kreuzfahrtschiff für drei Monate durch die Antarktis.', 'x', ['A', 'C', 'H'], 'Keines der Angebote betrifft eine kostenlose Antarktis-Kreuzfahrt → x.', 'لا يوجد أي إعلان عن رحلة بحرية مجانية إلى القطب الجنوبي ← x.'],
        ['Nadia möchte im Sommer zwei Wochen in Wien Urlaub machen und dabei vormittags ihr B2-Deutsch verbessern.', 'F', ['E', 'I', 'x'], 'Anzeige F kombiniert zweiwöchigen B1/B2-Kurs in Wien mit Kulturprogramm.', 'الإعلان F يجمع بين دورة لغة ألمانية في فيينا وبرنامج ثقافي.'],
        ['Jonas möchte lernen, wie er im Urlaub mit seinem Smartphone deutlich bessere Fotos macht.', 'J', ['E', 'D', 'x'], 'Anzeige J ist ein Reisefotografie-Workshop inkl. Smartphone-Tipps.', 'الإعلان J ورشة تصوير للسفر تشمل نصائح للهاتف الذكي.'],
      ]
    ),
    buildL3(
      'Medien, Internet & Datenschutz',
      [
        ['A', 'Smartphone-Hilfe für Einsteiger (VHS)', 'Geduldiger Nachmittagskurs: WhatsApp, Fahrkarten-App, Fotos sichern. Kleine Gruppe, 25 €.'],
        ['B', 'PC- & Laptop-Doktor Vor-Ort', 'Virenentfernung, langsame Rechner beschleunigen & Datensicherung – Hausbesuch im Stadtgebiet.'],
        ['C', 'Onleihe Stadtbibliothek', 'Über 40.000 E-Books, Hörbücher und aktuelle Tageszeitungen digital ausleihen – Jahresausweis nur 18 €.'],
        ['D', 'Workshop „Sicher im Netz“ (Eltern)', 'Wie schütze ich Kinder vor Abo-Fallen und Cybermobbing? Kostenloser Info-Abend am Donnerstag, 19 Uhr.'],
        ['E', 'Refurbished Laptops „TechZweit“', 'Generalüberholte Business-Notebooks mit 24 Monaten Garantie – ab 249 €, ideal für Studium & Homeoffice.'],
        ['F', 'Podcast selbst starten (Wochenendkurs)', 'Aufnahmetechnik, Schnitt mit kostenloser Software und Veröffentlichung. Samstag & Sonntag, 85 €.'],
        ['G', 'Datenschutz-Check für kleine Firmen', 'Rechtssichere Website, Impressum & DSGVO-Verzeichnis für Selbstständige und Handwerksbetriebe.'],
        ['H', 'Glasfaser-Infomobil am Marktplatz', 'Beratung zu schnellen Internetanschlüssen und kostenlosem Anbieterwechsel, Fr 10–17 Uhr.'],
        ['I', 'Handy-Display-Reparatur in 1 Stunde', 'Original-Ersatzteile für alle gängigen Modelle, Akku-Tausch ohne Datenverlust. Innenstadt.'],
        ['J', 'Medien-Fasten-Gruppe', '4-Wochen-Challenge für weniger Bildschirmzeit am Abend mit wöchentlichem Erfahrungsaustausch.'],
        ['K', 'Online-Kurs Excel & Office für den Beruf', 'Live-Abendunterricht Di & Do 18:30–20:00 Uhr mit anerkanntem Teilnahmezertifikat.'],
        ['L', 'Foto-Digitalisierung „Alte Schätze“', 'Wir scannen Ihre alten Papierfotos, Dias und VHS-Videokassetten dauerhaft auf USB-Stick.'],
      ],
      [
        ['Frau Weber (69) hat ein neues Smartphone bekommen und möchte in Ruhe lernen, wie man Bahn-Apps nutzt.', 'A', ['D', 'I', 'x'], 'Anzeige A ist ein geduldiger VHS-Kurs für Smartphone-Einsteiger.', 'الإعلان A دورة مبسطة للمبتدئين حول الهاتف وتطبيقات التذاكر.'],
        ['Karims Smartphone-Bildschirm ist gesprungen; er braucht heute noch eine schnelle Reparatur ohne Datenverlust.', 'I', ['B', 'E', 'x'], 'Anzeige I repariert Displays innerhalb einer Stunde ohne Datenverlust.', 'الإعلان I يصلح شاشة الهاتف خلال ساعة دون فقدان البيانات.'],
        ['Amina studiert und sucht einen günstigen, aber zuverlässigen gebrauchten Laptop mit Garantie.', 'E', ['B', 'I', 'x'], 'Anzeige E verkauft generalüberholte Notebooks mit 24 Monaten Garantie ab 249 €.', 'الإعلان E يبيع حواسيب محمولة مجددة بضمان سنتين.'],
        ['Familie Hoffmann möchte kostenlos erfahren, wie sie ihre zehnjährige Tochter vor Internet-Abofallen schützt.', 'D', ['A', 'G', 'x'], 'Anzeige D ist ein kostenloser Eltern-Infoabend zum Schutz vor Abo-Fallen.', 'الإعلان D أمسية مجانية للأهل لحماية الأطفال على الإنترنت.'],
        ['Bilal möchte abends von zu Hause aus Excel lernen und ein Zertifikat für seine Bewerbung erhalten.', 'K', ['F', 'C', 'x'], 'Anzeige K bietet Live-Abendunterricht in Excel mit Zertifikat.', 'الإعلان K دورة إكسل مسائية أونلاين مع شهادة معتمدة.'],
        ['Herr Schneider hat Kisten voller alter Familien-Videokassetten und möchte sie auf einem USB-Stick retten.', 'L', ['B', 'C', 'x'], 'Anzeige L digitalisiert alte Fotos und VHS-Kassetten auf USB-Stick.', 'الإعلان L يحوّل أشرطة الفيديو والصور القديمة إلى فلاش USB.'],
        ['Sara liest viel und möchte für kleines Geld legal E-Books und Zeitungen auf ihrem Tablet lesen.', 'C', ['J', 'A', 'x'], 'Anzeige C (Onleihe) bietet E-Books und Zeitungen für 18 € im Jahr.', 'الإعلان C يتيح استعارة آلاف الكتب الإلكترونية والصحف باشتراك سنوي رمزي.'],
        ['Ein Fotograf sucht ein kostenloses Flugticket nach Japan zur Besichtigung einer Kamerafabrik.', 'x', ['L', 'F', 'E'], 'Keine Anzeige bietet kostenlose Flüge nach Japan an → x.', 'لا يوجد إعلان يعرض تذاكر طيران مجانية لليابان ← x.'],
        ['Lukas möchte am Wochenende lernen, wie man eigene Podcast-Folgen aufnimmt und schneidet.', 'F', ['K', 'H', 'x'], 'Anzeige F ist ein Wochenendkurs zum Starten und Schneiden eines Podcasts.', 'الإعلان F دورة نهاية أسبوع لتسجيل ومونتاج البودكاست.'],
        ['Eine selbstständige Kosmetikerin möchte prüfen lassen, ob ihre Firmen-Website alle DSGVO-Regeln erfüllt.', 'G', ['B', 'D', 'x'], 'Anzeige G bietet einen DSGVO- und Impressum-Check für Selbstständige.', 'الإعلان G يقدم فحص حماية البيانات (DSGVO) لمواقع أصحاب الأعمال الحرة.'],
      ]
    ),
    buildL3(
      'Ernährung, Kochen & Konsum',
      [
        ['A', 'Kochkurs „Schnelle Feierabendküche“', 'Gesunde Gerichte in 25 Minuten zubereiten. Mittwoch 18–21 Uhr, inkl. Rezeptheft und Zutaten, 39 €.'],
        ['B', 'Wochenmarkt am Domplatz', 'Jeden Mi & Sa 7–13 Uhr: Frisches Gemüse, Hofkäse, Blumen und Backwaren direkt aus der Region.'],
        ['C', 'Food-Saver App „RestlosGut“', 'Hol dir abends ab 19 Uhr frische Bäckerei- und Restaurant-Überraschungstüten zum halben Preis.'],
        ['D', 'Unverpackt-Laden „Korn & Glas“', 'Nudeln, Linsen, Gewürze und Waschmittel lose abfüllen – bitte eigene Behälter mitbringen!'],
        ['E', 'Ernährungsberatung bei Allergien', 'Individuelle Beratung bei Laktose-, Gluten- oder Nussunverträglichkeit. Krankenkassen-Zuschuss möglich.'],
        ['F', 'Orientalische Gewürzwelt & Teestube', 'Frischer Safran, Kardamom, Minztee und arabische Süßigkeiten – Beratung und Verkostung täglich.'],
        ['G', 'Messer-Schleifservice mobil', 'Stumpfe Küchenmesser und Scheren? Jeden Freitag auf dem Marktplatz – sofort wieder scharf ab 5 €.'],
        ['H', 'Brotbackkurs im Holzofen', 'Samstag 10–15 Uhr: Sauerteig ansetzen, kneten und zwei frische Vollkornbrote mit nach Hause nehmen.'],
        ['I', 'Fairtrade-Kaffeerösterei „Bohnenwerk“', 'Führung durch die kleine Rösterei inkl. Verkostung verschiedener Espresso-Sorten, jeden Sonntag 14 Uhr.'],
        ['J', 'Kühlschrank-Reparatur „KaltFix“', 'Defekte Haushaltsgeräte reparieren statt neu kaufen – faire Anfahrtspauschale, alle Marken.'],
        ['K', 'Kinder-Kochclub (8–12 Jahre)', 'Spielerisch schneiden, rühren und gemeinsam essen. Samstags 11–13 Uhr im Jugendhaus, 10 €.'],
        ['L', 'Catering „Grüner Genuss“', 'Vegetarische und vegane Buffets für Firmenfeiern, Hochzeiten und Tagungen ab 20 Personen.'],
      ],
      [
        ['Mona arbeitet lange und möchte abends lernen, wie sie in weniger als einer halben Stunde gesund kocht.', 'A', ['H', 'K', 'x'], 'Anzeige A bietet einen Abendkurs für gesunde 25-Minuten-Gerichte.', 'الإعلان A دورة طبخ مسائية لوجبات صحية خلال 25 دقيقة.'],
        ['Youssef hat eine Glutenunverträglichkeit und sucht professionelle Beratung mit Kassen-Zuschuss.', 'E', ['A', 'D', 'x'], 'Anzeige E berät bei Glutenunverträglichkeit mit möglichem Kassenzuschuss.', 'الإعلان E استشارة غذائية لحساسية الغلوتين بدعم محتمل من التأمين.'],
        ['Frau Klein möchte Gewürze und Linsen ganz ohne Plastikverpackung in eigenen Gläsern kaufen.', 'D', ['B', 'F', 'x'], 'Anzeige D ist ein Unverpackt-Laden zum Abfüllen in eigene Behälter.', 'الإعلان D متجر بدون تغليف بلاستيكي لتعبئة البهارات والعدس في أوانٍ خاصة.'],
        ['Amine möchte für eine Firmenfeier mit 35 Gästen ein vegetarisches Buffet bestellen.', 'L', ['A', 'C', 'x'], 'Anzeige L liefert vegetarische Buffets ab 20 Personen.', 'الإعلان L خدمة بوفيه نباتي لحفلات الشركات ابتداءً من 20 شخصاً.'],
        ['Herr Bergers Waschmaschine und Kühlschrank sind defekt; er möchte sie günstig reparieren lassen.', 'J', ['G', 'D', 'x'], 'Anzeige J repariert defekte Haushaltsgeräte aller Marken.', 'الإعلان J يصلح الأجهزة المنزلية المعطلة بدلاً من شراء جديد.'],
        ['Nadine sucht für ihren zehnjährigen Sohn eine samstägliche Freizeitaktivität rund ums Kochen.', 'K', ['A', 'H', 'x'], 'Anzeige K ist ein Kinder-Kochclub samstags für 8- bis 12-Jährige.', 'الإعلان K نادي طبخ للأطفال يوم السبت للفئة 8–12 سنة.'],
        ['Karim möchte abends günstig frische Brötchen retten und dabei Lebensmittelverschwendung vermeiden.', 'C', ['B', 'H', 'x'], 'Anzeige C bietet ab 19 Uhr Bäckerei-Überraschungstüten zum halben Preis.', 'الإعلان C تطبيق لإنقاذ المخبوزات مساءً بنصف السعر.'],
        ['Eine Familie sucht einen kostenlosen Lieferdienst für frischen Kaviar jeden Morgen um 5 Uhr.', 'x', ['L', 'B', 'F'], 'Keines der Angebote passt zu einem kostenlosen Kaviar-Lieferdienst → x.', 'لا يوجد أي إعلان يتطابق مع هذا الطلب ← x.'],
        ['Lukas möchte an einem Samstag lernen, wie man eigenes Sauerteigbrot backt.', 'H', ['A', 'I', 'x'], 'Anzeige H ist ein Samstags-Brotbackkurs für Sauerteig- und Vollkornbrot.', 'الإعلان H دورة خبز يوم السبت لتعلم تحضير خبز العجين المخمّر.'],
        ['Salma sucht ein schönes Geburtstagsgeschenk für einen Kaffeeliebhaber am Sonntagnachmittag.', 'I', ['F', 'C', 'x'], 'Anzeige I bietet sonntags um 14 Uhr Rösterei-Führungen inkl. Verkostung.', 'الإعلان I جولة في محمصة قهوة مع تذوق يوم الأحد الساعة 14.'],
      ]
    ),
    buildL3(
      'Familie, Kinder & Generationen',
      [
        ['A', 'Babysitter-Vermittlung „KinderZeit“', 'Geprüfte Studierende mit Erste-Hilfe-Kurs für Abendbetreuung. Vermittlung unkompliziert online.'],
        ['B', 'Wahl-Großeltern Verein „Hand in Hand“', 'Ehrenamtliche Seniorinnen und Senioren schenken jungen Familien einmal pro Woche Zeit & Unterstützung.'],
        ['C', 'Familienberatung Stadtzentrum', 'Kostenlose, vertrauliche Gespräche bei Erziehungsfragen, Schulstress oder Trennung. Auch abends Termine.'],
        ['D', 'Kinderflohmarkt Stadthalle', 'Sonntag 10–15 Uhr: Gebrauchte Kinderkleidung, Kinderwagen, Fahrräder & Spielzeug. Eintritt frei!'],
        ['E', 'Sommer-Feriencamp „Abenteuer Wald“', 'Für Kinder 7–11 Jahre, Mo–Fr 8:30–16:30 Uhr inkl. warmem Mittagessen. Ermäßigung für Geschwister.'],
        ['F', 'Vorlesestunde Stadtbibliothek', 'Jeden Mittwoch 16 Uhr: Bilderbuchkino und Geschichten für Kinder von 4 bis 7 Jahren – kostenlos!'],
        ['G', 'Hausaufgabenhilfe & Deutschförderung', 'Täglich nach der Schule (14–16 Uhr) im Nachbarschaftshaus für Grundschulkinder, 15 €/Monat.'],
        ['H', 'Eltern-Kind-Schwimmen', 'Wassergewöhnung für Babys und Kleinkinder (6–24 Monate) mit einem Elternteil, donnerstags vormittags.'],
        ['I', 'Senioren-Mittagstisch „Treffpunkt Mitte“', 'Täglich frisches 2-Gänge-Menü für nur 5,50 € in netter Gesellschaft. Barrierefreier Zugang.'],
        ['J', 'Schulranzen-Tauschbörse', 'Gut erhaltene Schulranzen und Sportbeutel kostenlos für Erstklässler aus Familien mit kleinem Budget.'],
        ['K', 'Familienpass der Stadt', 'Für nur 12 €/Jahr gibt es 50 % Rabatt in Schwimmbädern, Zoo, Museen und vielen Sportkursen.'],
        ['L', 'Pflegeberatung für Angehörige', 'Kostenlose Hilfe bei Anträgen für Pflegegrad, Hilfsmittel und Entlastungsleistungen im Alltag.'],
      ],
      [
        ['Familie Benali hat drei Kinder und möchte das ganze Jahr über günstiger in den Zoo und ins Schwimmbad gehen.', 'K', ['D', 'E', 'x'], 'Anzeige K (Familienpass) bietet 50 % Rabatt für Zoo, Bäder und Museen.', 'الإعلان K بطاقة العائلة التي تمنح خصماً بنسبة 50% للمسابح وحديقة الحيوان.'],
        ['Frau Lindner pflegt ihren kranken Vater zu Hause und braucht Hilfe beim Antrag auf einen Pflegegrad.', 'L', ['C', 'I', 'x'], 'Anzeige L bietet kostenlose Pflegeberatung für Angehörige inklusive Pflegegrad-Anträgen.', 'الإعلان L استشارة مجانية لمساعدة الأهالي في طلبات درجة الرعاية.'],
        ['Eltern einer neunjährigen Tochter arbeiten im August Vollzeit und suchen ein bezahlbares Tagescamp.', 'E', ['G', 'A', 'x'], 'Anzeige E bietet eine Ganztags-Ferienwoche für 7- bis 11-Jährige inkl. Essen.', 'الإعلان E مخيم صيفي نهاري كامل مع وجبة غداء للأطفال بعمر 7–11 سنة.'],
        ['Hanna und ihr Mann sind neu in der Stadt, haben keine Verwandten hier und wünschen sich eine „Wahl-Oma“.', 'B', ['A', 'C', 'x'], 'Anzeige B vermittelt ehrenamtliche Wahl-Großeltern an junge Familien.', 'الإعلان B يربط العائلات الشابة بأجداد متطوعين في الحي.'],
        ['Tarik sucht am Sonntag günstig ein gebrauchtes Kinderfahrrad und Winterjacken für seine Kinder.', 'D', ['J', 'K', 'x'], 'Anzeige D ist der Kinderflohmarkt am Sonntag mit Kleidung und Kinderfahrrädern.', 'الإعلان D سوق مستعمل للأطفال يوم الأحد للملابس والدراجات.'],
        ['Eine Mutter sucht für ihr einjähriges Baby einen Kurs im Schwimmbad am Vormittag.', 'H', ['F', 'E', 'x'], 'Anzeige H bietet donnerstags vormittags Eltern-Kind-Schwimmen (6–24 Monate).', 'الإعلان H دورة سباحة للأهل والرضع صباح الخميس.'],
        ['Herr Al-Mansoor (79) lebt allein und möchte mittags günstig und nicht allein warm essen.', 'I', ['B', 'L', 'x'], 'Anzeige I bietet einen günstigen Senioren-Mittagstisch in netter Gesellschaft.', 'الإعلان I مائدة غداء يومية بأسعار رمزية لكبار السن في أجواء ودية.'],
        ['Familie Weber sucht eine private Universität mit kostenlosem Internat auf dem Mond.', 'x', ['E', 'G', 'K'], 'Keines der Angebote passt zu dieser fiktiven Anfrage → x.', 'لا يوجد أي إعلان يناسب هذا الطلب ← x.'],
        ['Nour sucht für ihren fünfjährigen Sohn eine kostenlose Vorlese-Aktivität am Nachmittag.', 'F', ['G', 'H', 'x'], 'Anzeige F bietet mittwochs um 16 Uhr kostenlose Vorlesestunden für 4- bis 7-Jährige.', 'الإعلان F جلسة قراءة قصص مجانية كل أربعاء للأطفال 4–7 سنوات.'],
        ['Amira und ihr Partner wollen am Samstagabend ins Theater und suchen eine geprüfte Kinderbetreuung für den Abend.', 'A', ['B', 'E', 'x'], 'Anzeige A vermittelt geprüfte Babysitter für die Abendbetreuung.', 'الإعلان A خدمة جليسات أطفال موثوقات للرعاية المسائية.'],
      ]
    ),
    buildL3(
      'Sport, Freizeit & Ehrenamt',
      [
        ['A', 'Lauftreff „ParkRunner“ (Anfänger)', 'Jeden Dienstag 18:30 Uhr im Stadtpark – gemütliches Tempo, kostenlos, keine Anmeldung nötig!'],
        ['B', 'Freiwillige Feuerwehr sucht Nachwuchs', 'Spannende Ausbildung, starkes Team und echte Hilfe für die Stadt. Info-Abend Freitag 19 Uhr.'],
        ['C', 'Bouldern & Klettern Schnupperkurs', '2 Stunden Klettern mit Trainer inkl. Leihschuhen für Einsteiger jeden Samstagvormittag, 24 €.'],
        ['D', 'Internationaler Fußballverein FC Vielfalt', 'Training Mo & Do 19 Uhr auf dem Sportplatz Süd. Neue Spielerinnen und Spieler herzlich willkommen!'],
        ['E', 'Tierheim Ehrenamt „Gassi-Geher“', 'Hunde ausführen an der frischen Luft nach kurzer Einweisung. Flexible Zeiten ab 18 Jahren.'],
        ['F', 'Schachclub „Königsbauer“', 'Spielabend jeden Mittwoch ab 18 Uhr im Bürgerhaus – Anfänger und Turnierspieler gleichermaßen willkommen.'],
        ['G', 'Wandergruppe „Junge Gipfel“ (20–35 J.)', 'Monatliche Tagestouren per Regionalzug in die Berge, gemeinsame Planung über Gruppenchat. Kostenfrei.'],
        ['H', 'Tafel-Ausgabe sucht Helfer', 'Lebensmittel sortieren und an Bedürftige verteilen, dienstags oder donnerstags vormittags (3 Stunden).'],
        ['I', 'Fahrrad-Werkstatt Selbsthilfe', 'Werkzeug, Montageständer und Tipps kostenlos nutzen – jeden Donnerstag 16–19 Uhr im Kulturzentrum.'],
        ['J', 'Kajak-Verleih am Fluss', 'Einer- und Zweierkajaks inkl. Schwimmweste stundenweise mieten, Sa & So 10–19 Uhr.'],
        ['K', 'Erste-Hilfe-Ausbilder gesucht (DRK)', 'Ehrenamtliche Kursleiter erhalten kostenlose Schulung und eine faire Aufwandsentschädigung.'],
        ['L', 'Tischtennis-Treff im Park', 'Vier wetterfeste Platten direkt am See, Schläger können im Kiosk gegen 2 € Pfand geliehen werden.'],
      ],
      [
        ['Salma ist neu in der Stadt, joggt bisher nur selten und sucht eine kostenlose Anfängergruppe nach der Arbeit.', 'A', ['G', 'D', 'x'], 'Anzeige A ist ein kostenloser Anfänger-Lauftreff dienstags um 18:30 Uhr.', 'الإعلان A مجموعة جري مجانية للمبتدئين مساء الثلاثاء.'],
        ['Jonas (25) liebt Natur und sucht junge Leute, die gemeinsam per Zug Tagestouren wandern.', 'G', ['A', 'C', 'x'], 'Anzeige G ist eine kostenlose Wandergruppe für 20- bis 35-Jährige per Regionalzug.', 'الإعلان G مجموعة مشي جبلي للشباب 20–35 سنة عبر القطار الإقليمي.'],
        ['Frau Keller hat donnerstags vormittags drei Stunden frei und möchte Bedürftigen ehrenamtlich helfen.', 'H', ['B', 'E', 'x'], 'Anzeige H sucht vormittags Helfer für die Tafel-Lebensmittelausgabe.', 'الإعلان H يطلب متطوعين صباحاً لتوزيع المواد الغذائية للمحتاجين.'],
        ['Amine möchte am Samstag mit einem Freund zwei Stunden lang auf dem Fluss paddeln.', 'J', ['C', 'L', 'x'], 'Anzeige J vermietet am Wochenende Einer- und Zweierkajaks stundenweise.', 'الإعلان J يؤجر قوارب كاياك بالساعة يومي السبت والأحد.'],
        ['Elena mag Tiere sehr, darf in ihrer Mietwohnung aber keinen Hund halten und möchte ehrenamtlich spazieren gehen.', 'E', ['H', 'G', 'x'], 'Anzeige E sucht ehrenamtliche Gassi-Geher im Tierheim.', 'الإعلان E يطلب متطوعين لتمشية كلاب المأوى في الهواء الطلق.'],
        ['Karim möchte selbst die Kette seines Fahrrads wechseln, hat aber kein passendes Werkzeug zu Hause.', 'I', ['L', 'C', 'x'], 'Anzeige I ist eine kostenlose Selbsthilfe-Fahrradwerkstatt mit Werkzeug.', 'الإعلان I ورشة دراجات مجانية للاستخدام الذاتي مزودة بكل الأدوات.'],
        ['Lina möchte am Samstagvormittag einmal unter Anleitung Klettern ausprobieren und besitzt keine Kletterschuhe.', 'C', ['G', 'J', 'x'], 'Anzeige C bietet samstags einen Schnupperkurs inklusive Leihschuhen.', 'الإعلان C دورة تجريبية للتسلق يوم السبت تشمل استعارة الأحذية.'],
        ['Herr Wolf sucht ein kostenloses Formel-1-Rennauto für private Ausflüge am Sonntag.', 'x', ['I', 'J', 'D'], 'Keine Anzeige vermietet kostenlose Rennautos → x.', 'لا يوجد إعلان يعرض سيارات سباق مجانية ← x.'],
        ['Omar spielt leidenschaftlich Schach und sucht abends nette Spielpartner im Verein.', 'F', ['D', 'L', 'x'], 'Anzeige F lädt mittwochs ab 18 Uhr zum offenen Schachabend ein.', 'الإعلان F نادي شطرنج يرحب بالمبتدئين والمحترفين مساء الأربعاء.'],
        ['Nadia möchte sich gesellschaftlich engagieren und hat Interesse an einer technischen Ausbildung zur Feuerwehrfrau.', 'B', ['K', 'H', 'x'], 'Anzeige B wirbt für die Freiwillige Feuerwehr mit spannender Ausbildung.', 'الإعلان B يدعو للانضمام لفرقة الإطفاء التطوعية مع تدريب شامل.'],
      ]
    ),
    buildL3(
      'Kultur, Musik & Weiterbildung',
      [
        ['A', 'Museumssonntag – Eintritt frei', 'Jeden ersten Sonntag im Monat öffnen 18 städtische Museen kostenlos inkl. Familienführungen.'],
        ['B', 'Gitarrenkurs für Erwachsene (Anfänger)', 'Akustikgitarre von Grund auf lernen, montags 19–20 Uhr. Leihinstrument für 10 €/Monat möglich.'],
        ['C', 'Open-Air-Kino im Schlossgarten', 'Juli & August: Jeden Abend um 21:30 Uhr aktuelle Filme & Klassiker (mittwochs mit engl. Untertiteln).'],
        ['D', 'Sprachtandem-Börse der Uni', 'Finde kostenlose Gesprächspartner für Deutsch, Arabisch, Französisch, Spanisch & mehr – auch für Externe!'],
        ['E', 'VHS-Abendkurs Grafikdesign (Canva & Co.)', 'Plakate, Social Media und Präsentationen professionell gestalten. 6 Abende, 79 € inkl. Zertifikat.'],
        ['F', 'Kammerchor „Klangbrücke“', 'Proben donnerstags 19:30 Uhr. Chorerfahrung hilfreich, aber kein Vorsingen nötig!'],
        ['G', 'Bücher-Tauschschrank am Marktplatz', 'Rund um die Uhr kostenlos Romane, Sachbücher und Kinderbücher mitnehmen oder eigene hineinlegen.'],
        ['H', 'Theater-Abo für junge Leute (bis 28 J.)', '4 Vorstellungen Ihrer Wahl im Schauspielhaus für insgesamt nur 36 € – freie Terminwahl!'],
        ['I', 'Aquarellmalen am Wochenende', 'Kreativer Malworkshop für Einsteiger im Atelier Nord. Farben und Papier sind im Preis (45 €) enthalten.'],
        ['J', 'Lesung & Diskussion: Moderne Literatur', 'Freitag 19 Uhr in der Buchhandlung Wortreich: Autorin stellt ihren neuen Roman vor. Eintritt 8 €.'],
        ['K', 'Bewerbungstraining & Präsentation (IHK)', 'Selbstbewusst vor Gruppen sprechen und im Vorstellungsgespräch überzeugen. Samstag 9–16 Uhr.'],
        ['L', 'Musikschule Kinder-Früherziehung', 'Rhythmus, Singen und erste Instrumente für Kinder von 4 bis 6 Jahren, dienstags nachmittags.'],
      ],
      [
        ['Youssef lernt Deutsch auf B2-Niveau und sucht jemanden zum kostenlosen wöchentlichen Sprachaustausch (Deutsch/Arabisch).', 'D', ['E', 'K', 'x'], 'Anzeige D ist eine kostenlose Sprachtandem-Börse auch für Nicht-Studierende.', 'الإعلان D منصة مجانية للتبادل اللغوي (ألماني/عربي) متاحة للجميع.'],
        ['Sara (24) liebt Theater und möchte günstig mehrere Vorstellungen an frei wählbaren Terminen besuchen.', 'H', ['A', 'C', 'x'], 'Anzeige H bietet jungen Leuten bis 28 Jahre 4 Theaterbesuche für 36 €.', 'الإعلان H اشتراك مسرح مخفض للشباب حتى سن 28 سنة لأربعة عروض.'],
        ['Herr Lindner wollte schon immer Gitarre lernen, hat aber noch kein eigenes Instrument.', 'B', ['F', 'L', 'x'], 'Anzeige B bietet Anfängerkurse für Erwachsene inklusive Leihgitarre.', 'الإعلان B دورة غيتار للبالغين المبتدئين مع إمكانية استئجار الآلة.'],
        ['Familie Haddad möchte am ersten Sonntag des Monats kostenlos mit den Kindern ein Museum besuchen.', 'A', ['G', 'C', 'x'], 'Anzeige A bietet am ersten Sonntag freien Eintritt und Familienführungen.', 'الإعلان A دخول مجاني للمتاحف في أول أحد من كل شهر مع جولات عائلية.'],
        ['Nadine möchte am Wochenende Malen ausprobieren, ohne vorher teure Farben kaufen zu müssen.', 'I', ['E', 'B', 'x'], 'Anzeige I ist ein Wochenend-Aquarellkurs, bei dem alle Materialien enthalten sind.', 'الإعلان I ورشة رسم مائي في نهاية الأسبوع شاملة الألوان والأوراق.'],
        ['Amine muss bald im Beruf häufiger Präsentationen halten und möchte an einem Samstag sichereres Auftreten trainieren.', 'K', ['E', 'D', 'x'], 'Anzeige K trainiert samstags selbstbewusstes Präsentieren vor Gruppen.', 'الإعلان K تدريب يوم السبت على تقديم العروض بثقة أمام الجمهور.'],
        ['Lina hat viele gelesene Romane zu Hause und möchte sie kostenlos gegen andere Bücher tauschen.', 'G', ['J', 'A', 'x'], 'Anzeige G ist der kostenlose öffentliche Büchertauschschrank.', 'الإعلان G خزانة تبادل كتب مجانية متاحة طوال اليوم.'],
        ['Ein Musiker sucht eine kostenlose Weltreise im Privatjet zu allen Opernhäusern der Welt.', 'x', ['H', 'F', 'B'], 'Keine Anzeige bietet kostenlose Privatjet-Reisen an → x.', 'لا يوجد إعلان يعرض رحلة مجانية بطائرة خاصة ← x.'],
        ['Tarik möchte im August abends unter freiem Himmel einen Film mit englischen Untertiteln sehen.', 'C', ['H', 'J', 'x'], 'Anzeige C zeigt im Open-Air-Kino mittwochs Filme mit englischen Untertiteln.', 'الإعلان C سينما صيفية في الهواء الطلق تعرض أفلاماً بترجمة إنجليزية كل أربعاء.'],
        ['Mona möchte abends lernen, ansprechende Grafiken und Flyer für ihren Verein zu gestalten.', 'E', ['I', 'K', 'x'], 'Anzeige E ist ein VHS-Abendkurs für Grafikdesign und Plakate.', 'الإعلان E دورة مسائية لتصميم الغرافيك والملصقات بشهادة معتمدة.'],
      ]
    ),
  ],
};

/* ============================================================================
 * 6 ADDITIONAL COMPLETE TELC B1 & B2 SETS: SPRACHBAUSTEINE TEIL 1 & TEIL 2
 * ============================================================================ */

export const MID_SPRACHBAUSTEINE_EXTRA_SETS: Record<LiveSprachbausteinePart, readonly TelcSprachbausteineSet[]> = {
  teil1: [
    buildSb1(
      'Reisen, Urlaub & Tourismus',
      'E-Mail an einen Freund: Sommerurlaub in den Bergen',
      `Lieber Jonas,

ich hoffe, es geht dir gut! Stell dir vor, ich [1] gestern endlich unseren gemeinsamen Urlaub im Allgäu gebucht. Wir fahren vom 12. bis zum 19. Juli und wohnen in einer kleinen Pension, [2] direkt an einem Bergsee liegt.

Besonders praktisch finde ich, dass wir [3] dem Regionalzug bis fast vor die Haustür fahren können. [4] wir kein Auto mieten müssen, sparen wir viel Geld und können die Landschaft ganz entspannt genießen. Der Vermieter hat mir geschrieben, [5] wir vor Ort kostenlos alle Busse nutzen dürfen.

Hast du eigentlich noch gute Wanderschuhe, [6] wir auch längere Touren machen können? Wenn das Wetter schön [7], möchte ich unbedingt einmal auf den Nebelhorn-Gipfel wandern. Falls es zwischendurch regnet, könnten wir stattdessen das Heimatmuseum [8] oder gemütlich in die Therme gehen.

Lass uns nächste Woche kurz telefonieren, [9] die genaue Packliste abzusprechen. Ich freue mich schon riesig [10] unsere gemeinsame Woche!

Viele Grüße
Karim`,
      [
        ['Ergänze Lücke [1]: ich [1] gestern endlich unseren Urlaub gebucht.', 'habe', 'bin', 'wurde', 'a', '„buchen“ bildet das Perfekt mit „haben“ → habe gebucht.', 'الفعل buchen يأخذ الفعل المساعد habe في الماضي التام.'],
        ['Ergänze Lücke [2]: einer kleinen Pension, [2] direkt an einem See liegt.', 'die', 'der', 'das', 'a', 'Relativpronomen Nominativ feminin („die Pension“) → die.', 'اسم الموصول للمؤنث في حالة الرفع هو die.'],
        ['Ergänze Lücke [3]: dass wir [3] dem Regionalzug fahren können.', 'mit', 'zu', 'über', 'a', 'Verkehrsmittel stehen mit der Präposition „mit + Dativ“ → mit dem Zug.', 'مع وسائل المواصلات نستخدم حرف الجر mit.'],
        ['Ergänze Lücke [4]: [4] wir kein Auto mieten müssen, sparen wir viel Geld.', 'Da', 'Obwohl', 'Trotzdem', 'a', 'Kausaler Nebensatz am Satzanfang → Da (= weil).', 'لتقديم السبب في بداية الجملة نستخدم Da.'],
        ['Ergänze Lücke [5]: Der Vermieter hat geschrieben, [5] wir Busse kostenlos nutzen dürfen.', 'dass', 'ob', 'wann', 'a', 'Aussagesatz als Nebensatz nach „schreiben“ → dass.', 'بعد الفعل schreiben لجملة خبرية نستخدم dass.'],
        ['Ergänze Lücke [6]: Wanderschuhe, [6] wir auch längere Touren machen können?', 'damit', 'um', 'denn', 'a', 'Finalsatz mit eigenem Subjekt und Verb am Ende → damit.', 'جملة غاية بفاعل مستقل تتطلب damit.'],
        ['Ergänze Lücke [7]: Wenn das Wetter schön [7], möchte ich wandern.', 'ist', 'wäre sein', 'gewesen', 'a', 'Realer Bedingungssatz im Präsens → Wenn das Wetter schön ist.', 'جملة شرط واقعية في المضارع تتطلب ist.'],
        ['Ergänze Lücke [8]: ... könnten wir das Heimatmuseum [8].', 'besuchen', 'besucht', 'zu besuchen', 'a', 'Nach Modalverb „könnten“ folgt der reine Infinitiv → besuchen.', 'بعد الفعل الناقص könnten يأتي المصدر المجرد besuchen.'],
        ['Ergänze Lücke [9]: ... telefonieren, [9] die Packliste abzusprechen.', 'um', 'damit', 'weil', 'a', 'Finaler Infinitivsatz bei gleichem Subjekt → um … zu …', 'عند اتحاد الفاعل مع المصدر نستخدم um ... zu.'],
        ['Ergänze Lücke [10]: Ich freue mich riesig [10] unsere Woche!', 'auf', 'über', 'an', 'a', 'Zukünftiges Ereignis → sich freuen auf + Akkusativ.', 'لحدث مستقبلي نستخدم sich freuen auf.'],
      ]
    ),
    buildSb1(
      'Medien, Internet & Datenschutz',
      'Leserbrief: Bewusster Umgang mit dem Smartphone',
      `Sehr geehrte Redaktion,

mit großem Interesse habe ich Ihren Artikel über die steigende Smartphone-Nutzung gelesen, in [1] Sie auf die Folgen ständiger Erreichbarkeit hinweisen. Aus eigener Erfahrung kann ich bestätigen, [2] viele Menschen heute kaum noch zehn Minuten ohne einen Blick aufs Display verbringen.

Bis vor einem Jahr ging es [3] genauso: Sobald eine neue Nachricht eintraf, unterbrach ich meine Arbeit oder sogar ein Gespräch mit Freunden. Eines Tages stellte ich jedoch fest, [4] viel wertvolle Zeit ich dadurch verlor. Deshalb habe ich beschlossen, alle unwichtigen Benachrichtigungen dauerhaft [5].

Seitdem lege ich mein Handy abends ab 21 Uhr in ein anderes Zimmer, [6] ich vor dem Einschlafen lieber ein Buch lese. [7] mir diese Umstellung anfangs schwerfiel, schlafe ich inzwischen deutlich ruhiger und fühle mich morgens viel [8].

Ich bin überzeugt, dass digitale Geräte hilfreiche Werkzeuge sind, [9] wir sie bewusst steuern statt uns von ihnen steuern zu lassen. Vielen Dank für Ihren sehr [10] Beitrag!

Mit freundlichen Grüßen
Elena Wagner`,
      [
        ['Ergänze Lücke [1]: Ihren Artikel, in [1] Sie auf die Folgen hinweisen.', 'dem', 'den', 'der', 'a', '„der Artikel“ (maskulin) + „in“ (Wo? Dativ) → in dem.', 'كلمة Artikel مذكر وبعد in في الداتيف يصبح اسم الموصول dem.'],
        ['Ergänze Lücke [2]: ... bestätigen, [2] viele Menschen kaum ohne Display auskommen.', 'dass', 'ob', 'weil', 'a', 'Inhaltssatz nach „bestätigen“ → dass.', 'بعد الفعل bestätigen نستخدم dass.'],
        ['Ergänze Lücke [3]: Bis vor einem Jahr ging es [3] genauso.', 'mir', 'mich', 'ich', 'a', 'Feste Wendung „es geht jemandem gut/genauso“ + Dativ → mir.', 'التعبير es geht mir يتطلب الداتيف.'],
        ['Ergänze Lücke [4]: ... stellte ich fest, [4] viel Zeit ich verlor.', 'wie', 'was', 'ob', 'a', 'Gradfrage vor „viel“ → wie viel.', 'للسؤال عن المقدار نستخدم wie viel.'],
        ['Ergänze Lücke [5]: ... beschlossen, alle Benachrichtigungen dauerhaft [5].', 'auszuschalten', 'zu ausschalten', 'ausgeschaltet', 'a', 'Trennbares Verb „ausschalten“ im Infinitiv mit „zu“ → auszuschalten.', 'الفعل المنفصل ausschalten مع zu يصبح auszuschalten.'],
        ['Ergänze Lücke [6]: ... in ein anderes Zimmer, [6] ich lieber ein Buch lese.', 'während', 'trotzdem', 'deshalb', 'a', 'Gleichzeitigkeit/Kontrast mit Verbendstellung → während.', 'للتعبير عن التزامن أو المقابلة مع فعل في النهاية نستخدم während.'],
        ['Ergänze Lücke [7]: [7] mir diese Umstellung anfangs schwerfiel, schlafe ich ruhiger.', 'Obwohl', 'Weil', 'Sodass', 'a', 'Konzessiver Nebensatz (Gegensatz) → Obwohl.', 'جملة التناقض تتطلب Obwohl.'],
        ['Ergänze Lücke [8]: ... fühle mich morgens viel [8].', 'erholter', 'erholt', 'am erholtesten', 'a', 'Nach „viel“ steht der Komparativ → viel erholter.', 'بعد viel نستخدم صيغة المقارنة erholter.'],
        ['Ergänze Lücke [9]: ... hilfreiche Werkzeuge sind, [9] wir sie bewusst steuern.', 'wenn', 'als', 'ob', 'a', 'Bedingung in der Gegenwart → wenn.', 'جملة الشرط في المضارع تتطلب wenn.'],
        ['Ergänze Lücke [10]: Vielen Dank für Ihren sehr [10] Beitrag!', 'lesenswerten', 'lesenswerter', 'lesenswerte', 'a', '„für“ + Akkusativ maskulin („der Beitrag“) nach Possessivartikel → lesenswerten.', 'بعد für في النصب المذكر تأخذ الصفة النهاية -en.'],
      ]
    ),
    buildSb1(
      'Ernährung, Kochen & Konsum',
      'Einladung zu einem internationalen Kochabend',
      `Liebe Kursteilnehmerinnen und Kursteilnehmer,

unser B2-Kurs geht nächste Woche zu Ende, und wir möchten diesen gemeinsamen Erfolg gern [1] einem internationalen Kochabend feiern! Die Idee entstand gestern nach dem Unterricht, [2] wir über Lieblingsgerichte aus unseren Heimatländern gesprochen haben.

Unsere Kursleiterin Frau Berger hat uns freundlicherweise die große Lehrküche im Erdgeschoss reserviert, [3] ausreichend Platz für alle sechzehn Personen ist. Der Abend findet am Freitag ab 17:30 Uhr [4]. Jeder bringt bitte die Zutaten [5] ein kleines Gericht aus seiner Heimat mit; Getränke und Geschirr werden von der Schule [6].

[7] wir keine doppelten Gerichte kochen, hängt ab morgen eine Liste an der Tafel, in die ihr euch eintragen [8]. Bitte schreibt auch kurz dazu, ob euer Gericht vegetarisch ist, [9] alle problemlos mitessen können.

Wir freuen uns auf einen gemütlichen Abend und viele [10] Rezepte!

Herzliche Grüße
Euer Kursteam`,
      [
        ['Ergänze Lücke [1]: ... diesen Erfolg gern [1] einem Kochabend feiern.', 'mit', 'an', 'bei', 'a', 'Etwas „mit“ einer Feier / einem Abend feiern → mit.', 'نستخدم حرف الجر mit (الاحتفال بأمسية طبخ).'],
        ['Ergänze Lücke [2]: ... gestern nach dem Unterricht, [2] wir über Gerichte sprachen.', 'als', 'wenn', 'ob', 'a', 'Einmaliges Ereignis in der Vergangenheit → als.', 'لحدث وقع مرة واحدة في الماضي نستخدم als.'],
        ['Ergänze Lücke [3]: ... die große Lehrküche, [3] ausreichend Platz ist.', 'wo', 'was', 'wer', 'a', 'Lokales Relativadverb für einen Ort („die Küche“) → wo.', 'اسم الموصول المكاني للمطبخ هو wo.'],
        ['Ergänze Lücke [4]: Der Abend findet am Freitag ab 17:30 Uhr [4].', 'statt', 'auf', 'an', 'a', 'Trennbares Verb „stattfinden“ → findet … statt.', 'البادئة المنفصلة للفعل stattfinden هي statt.'],
        ['Ergänze Lücke [5]: Jeder bringt die Zutaten [5] ein kleines Gericht mit.', 'für', 'über', 'auf', 'a', 'Zweckbestimmung: Zutaten für ein Gericht.', 'حرف الجر المناسب للغرض هو für.'],
        ['Ergänze Lücke [6]: Getränke und Geschirr werden von der Schule [6].', 'gestellt', 'stellen', 'stellte', 'a', 'Vorgangspassiv Präsens: werden + Partizip II → gestellt.', 'المبني للمجهول يتطلب التصريف الثالث gestellt.'],
        ['Ergänze Lücke [7]: [7] wir keine doppelten Gerichte kochen, hängt eine Liste aus.', 'Damit', 'Um', 'Weil', 'a', 'Finalsatz mit Subjekt und Verb am Ende → Damit.', 'جملة غاية بفاعل وفعل في النهاية تتطلب Damit.'],
        ['Ergänze Lücke [8]: ... in die ihr euch eintragen [8].', 'könnt', 'kann', 'können', 'a', '2. Person Plural („ihr“) von „können“ → könnt.', 'مع الضمير ihr يُصرّف الفعل können إلى könnt.'],
        ['Ergänze Lücke [9]: ... ob es vegetarisch ist, [9] alle mitessen können.', 'sodass', 'obwohl', 'aber', 'a', 'Konsekutivsatz (Folge) mit Verbendstellung → sodass.', 'للدلالة على النتيجة نستخدم sodass.'],
        ['Ergänze Lücke [10]: ... und viele [10] Rezepte!', 'neue', 'neuen', 'neuer', 'a', 'Akkusativ Plural ohne Artikel nach „viele“ → viele neue Rezepte.', 'في الجمع النكرة بعد viele تأخذ الصفة النهاية -e.'],
      ]
    ),
    buildSb1(
      'Familie, Kinder & Generationen',
      'E-Mail an die Schule: Entschuldigung und Bitte um Hausaufgaben',
      `Sehr geehrter Herr Dr. Neumann,

leider muss ich Ihnen mitteilen, [1] mein Sohn Amir heute wegen einer leichten Grippe nicht am Unterricht teilnehmen kann. Gestern Abend bekam er plötzlich Fieber, [2] wir heute Morgen sofort unsere Kinderärztin aufgesucht haben.

Die Ärztin hat Amir für drei Tage krankgeschrieben und ihm empfohlen, viel Ruhe [3]. Das ärztliche Attest [4] ich Ihnen selbstverständlich mit, sobald er am Montag wieder gesund in die Schule kommt.

Wäre es Ihnen vielleicht möglich, mir kurz per E-Mail mitzuteilen, [5] Themen die Klasse bis Freitag im Fach Mathematik behandelt? Dann [6] Amir am Wochenende die wichtigsten Aufgaben in Ruhe nachholen, [7] er den Anschluss nicht verliert. Falls Arbeitsblätter verteilt [8], könnte seine Mitschülerin Lena sie nachmittags kurz bei uns vorbeibringen.

Ich bedanke mich herzlich [9] Ihr Verständnis und wünsche Ihnen eine [10] Woche.

Mit freundlichen Grüßen
Nadia Berrada`,
      [
        ['Ergänze Lücke [1]: ... mitteilen, [1] mein Sohn heute nicht kommen kann.', 'dass', 'ob', 'weil', 'a', 'Nach „mitteilen“ folgt ein Nebensatz mit „dass“.', 'بعد الفعل mitteilen نستخدم dass.'],
        ['Ergänze Lücke [2]: ... bekam er Fieber, [2] wir die Ärztin aufgesucht haben.', 'weshalb', 'obwohl', 'damit', 'a', 'Konsekutives Relativadverb (= deswegen) mit Verbendstellung → weshalb.', 'لربط السبب بالنتيجة في جملة فرعية نستخدم weshalb.'],
        ['Ergänze Lücke [3]: ... ihm empfohlen, viel Ruhe [3].', 'zu halten', 'halten', 'gehalten', 'a', 'Nach „empfehlen“ steht „zu + Infinitiv“ → zu halten.', 'بعد empfehlen نستخدم المصدر مع zu.'],
        ['Ergänze Lücke [4]: Das Attest [4] ich Ihnen selbstverständlich mit.', 'gebe', 'bin', 'werde sein', 'a', 'Trennbares Verb „mitgeben“ (1. Person Singular) → gebe … mit.', 'الفعل mitgeben مع ich يُصرّف إلى gebe.'],
        ['Ergänze Lücke [5]: ... mitzuteilen, [5] Themen die Klasse behandelt?', 'welche', 'was', 'wer', 'a', 'Fragepronomen vor dem Nomen „Themen“ (Plural) → welche Themen.', 'أداة الاستفهام قبل الاسم الجمع هي welche.'],
        ['Ergänze Lücke [6]: Dann [6] Amir die Aufgaben am Wochenende nachholen.', 'kann', 'können', 'kannst', 'a', '3. Person Singular („Amir“) → kann.', 'مع المفرد الغائب نستخدم kann.'],
        ['Ergänze Lücke [7]: ... nachholen, [7] er den Anschluss nicht verliert.', 'damit', 'um', 'weil', 'a', 'Finalsatz mit eigenem Subjekt → damit.', 'جملة غاية بفاعل مستقل تتطلب damit.'],
        ['Ergänze Lücke [8]: Falls Arbeitsblätter verteilt [8], ...', 'werden', 'wird', 'haben', 'a', 'Vorgangspassiv Präsens Plural („Arbeitsblätter“) → verteilt werden.', 'المبني للمجهول في الجمع يتطلب werden.'],
        ['Ergänze Lücke [9]: Ich bedanke mich herzlich [9] Ihr Verständnis.', 'für', 'über', 'auf', 'a', 'Feste Verbindung: sich bedanken für + Akkusativ.', 'الفعل sich bedanken يأخذ حرف الجر für.'],
        ['Ergänze Lücke [10]: ... und wünsche Ihnen eine [10] Woche.', 'angenehme', 'angenehmen', 'angenehmer', 'a', 'Akkusativ feminin nach „eine“ → eine angenehme Woche.', 'في النصب المؤنث بعد eine تأخذ الصفة النهاية -e.'],
      ]
    ),
    buildSb1(
      'Sport, Freizeit & Ehrenamt',
      'Anfrage an einen Sportverein: Probetraining & Mitgliedschaft',
      `Sehr geehrte Damen und Herren,

ich bin vor zwei Monaten beruflich nach Stuttgart gezogen und habe auf Ihrer Website gesehen, [1] Ihr Verein eine Freizeitgruppe für Volleyball anbietet. Da ich in meiner Heimatstadt jahrelang regelmäßig gespielt [2], möchte ich dieses Hobby hier unbedingt weiterführen.

Auf Ihrer Homepage steht, dass das Training immer dienstags ab 19 Uhr [3] der Sporthalle Nord stattfindet. Ich würde gern wissen, [4] derzeit noch neue Mitglieder aufgenommen werden und ob ich nächste Woche unverbindlich zu einem Probetraining vorbeikommen [5].

Außerdem interessiere ich mich [6] die Höhe des monatlichen Mitgliedsbeitrags. Da ich aktuell eine Berufsausbildung mache, möchte ich mich erkundigen, ob es für Auszubildende [7] ermäßigten Tarif gibt.

Falls ich mich vorab online anmelden [8], schicken Sie mir bitte kurz den entsprechenden Link zu. Über eine baldige Antwort [9] ich mich sehr freuen. Vielen Dank im Voraus für [10] Mühe!

Mit freundlichen Grüßen
Tarik Mansour`,
      [
        ['Ergänze Lücke [1]: ... gesehen, [1] Ihr Verein eine Volleyballgruppe anbietet.', 'dass', 'ob', 'als', 'a', 'Inhaltssatz nach „sehen“ → dass.', 'بعد الفعل sehen لجملة خبرية نستخدم dass.'],
        ['Ergänze Lücke [2]: ... jahrelang regelmäßig gespielt [2], ...', 'habe', 'bin', 'hatte gewesen', 'a', 'Perfekt von „spielen“ in der 1. Person Singular → habe.', 'الفعل spielen يأخذ habe في الماضي التام.'],
        ['Ergänze Lücke [3]: ... ab 19 Uhr [3] der Sporthalle Nord stattfindet.', 'in', 'auf', 'an', 'a', 'Ortsangabe im Innenraum (Wo? Dativ) → in der Sporthalle.', 'داخل القاعة الرياضية نستخدم in + Dativ.'],
        ['Ergänze Lücke [4]: Ich würde gern wissen, [4] noch neue Mitglieder aufgenommen werden.', 'ob', 'dass', 'weil', 'a', 'Indirekte Ja/Nein-Frage → ob.', 'للسؤال غير المباشر بمعنى (هل) نستخدم ob.'],
        ['Ergänze Lücke [5]: ... ob ich zu einem Probetraining vorbeikommen [5].', 'darf', 'dürfen', 'gedurft', 'a', '1. Person Singular im Nebensatz → darf.', 'مع ich يُصرّف الفعل dürfen إلى darf.'],
        ['Ergänze Lücke [6]: Außerdem interessiere ich mich [6] die Höhe des Beitrags.', 'für', 'über', 'an', 'a', 'Feste Verbindung: sich interessieren für + Akkusativ.', 'الفعل sich interessieren يرتبط بحرف الجر für.'],
        ['Ergänze Lücke [7]: ... ob es für Auszubildende [7] ermäßigten Tarif gibt.', 'einen', 'ein', 'einem', 'a', '„es gibt“ + Akkusativ maskulin („der Tarif“) → einen.', 'بعد es gibt يأتي الاسم في النصب، ومع المذكر يصبح einen.'],
        ['Ergänze Lücke [8]: Falls ich mich vorab anmelden [8], ...', 'muss', 'müssen', 'musst', 'a', '1. Person Singular („ich“) → muss.', 'مع الضمير ich يُصرّف müssen إلى muss.'],
        ['Ergänze Lücke [9]: Über eine baldige Antwort [9] ich mich sehr freuen.', 'würde', 'werde sein', 'hätte', 'a', 'Höfliche Schlussformel im Konjunktiv II → würde … freuen.', 'الصيغة المهذبة المعتادة هي würde mich freuen.'],
        ['Ergänze Lücke [10]: Vielen Dank für [10] Mühe!', 'Ihre', 'Ihrem', 'Ihrer', 'a', '„für“ + Akkusativ feminin („die Mühe“) → Ihre.', 'بعد für في النصب المؤنث نستخدم Ihre.'],
      ]
    ),
    buildSb1(
      'Kultur, Musik & Weiterbildung',
      'Bericht für die Kurszeitung: Besuch im Deutschen Museum',
      `Liebe Leserinnen und Leser,

am vergangenen Samstag hat unsere gesamte Deutschklasse einen gemeinsamen Ausflug [1] das Deutsche Museum in München unternommen. Schon vor dem Eingang waren wir beeindruckt, [2] groß das historische Gebäude auf der Isarinsel ist.

Zuerst nahmen wir an einer Führung teil, bei [3] uns eine sehr sympathische Museumsführerin die Geschichte der Luftfahrt und moderner Energiequellen erklärte. [4] manche technischen Fachbegriffe zunächst etwas schwierig waren, konnten wir dank der anschaulichen Modelle fast alles verstehen.

Besonders spannend fand ich die neue Ausstellung zur Robotik, in der Besucher selbst kleine Experimente [5] dürfen. Nach drei Stunden legten wir im Museumscafé eine Pause ein, [6] uns über unsere Lieblingsexponate auszutauschen.

Wer sich für Technik und Naturwissenschaften interessiert, [7] dieses Museum unbedingt einmal besuchen. Da ein einziger Nachmittag kaum [8], um alle Abteilungen zu sehen, planen einige aus unserem Kurs bereits [9] zweiten Besuch im nächsten Monat. Wir bedanken uns herzlich bei unserer Lehrerin, die diesen tollen Tag organisiert [10]!`,
      [
        ['Ergänze Lücke [1]: ... einen Ausflug [1] das Deutsche Museum unternommen.', 'in', 'im', 'bei', 'a', 'Richtung (Wohin?) + Akkusativ neutral („das Museum“) → in das Museum.', 'مع الاتجاه (إلى أين؟) للمحايد نستخدم in das.'],
        ['Ergänze Lücke [2]: ... beeindruckt, [2] groß das Gebäude ist.', 'wie', 'was', 'dass', 'a', 'Gradangabe vor einem Adjektiv („groß“) → wie groß.', 'قبل الصفة للتعجب من الدرجة نستخدم wie.'],
        ['Ergänze Lücke [3]: ... einer Führung, bei [3] uns eine Führerin alles erklärte.', 'der', 'die', 'dem', 'a', '„bei“ + Dativ feminin („die Führung“) → bei der.', 'حرف الجر bei يتطلب الداتيف ومع المؤنث يكون اسم الموصول der.'],
        ['Ergänze Lücke [4]: [4] manche Fachbegriffe schwierig waren, verstanden wir fast alles.', 'Obwohl', 'Weil', 'Deshalb', 'a', 'Konzessiver Nebensatz (Gegensatz) → Obwohl.', 'للتعبير عن التناقض نستخدم Obwohl.'],
        ['Ergänze Lücke [5]: ... in der Besucher kleine Experimente [5] dürfen.', 'ausprobieren', 'ausprobiert', 'auszuprobieren', 'a', 'Nach Modalverb „dürfen“ folgt der reine Infinitiv → ausprobieren.', 'بعد الفعل الناقص dürfen يأتي المصدر المجرد.'],
        ['Ergänze Lücke [6]: ... eine Pause ein, [6] uns auszutauschen.', 'um', 'damit', 'weil', 'a', 'Finaler Infinitivsatz mit „zu“ bei gleichem Subjekt → um … zu …', 'عند اتحاد الفاعل نستخدم um ... zu.'],
        ['Ergänze Lücke [7]: Wer sich für Technik interessiert, [7] dieses Museum besuchen.', 'sollte', 'sollten', 'sollst', 'a', 'Das Subjekt „wer“ steht immer in der 3. Person Singular → sollte.', 'الفاعل wer يُصرّف دائماً مع المفرد الغائب: sollte.'],
        ['Ergänze Lücke [8]: Da ein Nachmittag kaum [8], um alles zu sehen, ...', 'ausreicht', 'ausreichen', 'ausgereicht', 'a', '3. Person Singular Präsens im Nebensatz („ein Nachmittag“) → ausreicht.', 'مع المفرد الغائب في جملة فرعية يُصرّف الفعل إلى ausreicht.'],
        ['Ergänze Lücke [9]: ... planen bereits [9] zweiten Besuch.', 'einen', 'ein', 'einem', 'a', '„planen“ + Akkusativ maskulin („der Besuch“) → einen.', 'المفعول به المذكر بعد planen يأخذ einen.'],
        ['Ergänze Lücke [10]: ... die diesen tollen Tag organisiert [10]!', 'hat', 'ist', 'wurde', 'a', 'Perfekt von „organisieren“ in der 3. Person Singular → hat.', 'الماضي التام من organisieren يأخذ hat.'],
      ]
    ),
  ],

  teil2: [
    buildSb2(
      'Reisen, Urlaub & Tourismus',
      'Formelle Beschwerde: Mängel im gebuchten Hotel',
      `Sehr geehrte Damen und Herren,

über Ihr Reiseportal habe ich vom 3. bis zum 10. August eine Woche im Hotel „Seeblick“ [1]. Leider entsprach mein Aufenthalt in mehreren Punkten nicht der Beschreibung in Ihrem [2].

Obwohl ich ausdrücklich ein ruhiges Zimmer mit Balkon gebucht und einen entsprechenden Aufpreis [3] hatte, erhielt ich ein Zimmer direkt über der lärmenden Lieferzufahrt. Zudem fiel die Klimaanlage bereits am zweiten Tag [4], sodass die Temperaturen nachts kaum erträglich waren.

Auf meine mehrfache freundliche Beschwerde an der Rezeption wurde mir zwar ein Zimmerwechsel [5], jedoch geschah bis zu meiner Abreise nichts. Darüber [6] war das angekündigte Schwimmbad wegen Renovierungsarbeiten die gesamte Woche über [7].

Da mir durch diese erheblichen Mängel ein großer Teil meiner verdienten Erholung [8] ging, fordere ich eine angemessene [9] des Reisepreises um 30 Prozent. Entsprechende Fotos sende ich Ihnen im Anhang und bitte um Ihre Rückmeldung bis zum [10] des Monats.

Mit freundlichen Grüßen
Salma El Idrissi`,
      [
        'gebucht', 'Katalog', 'bezahlt', 'aus', 'zugesagt',
        'hinaus', 'geschlossen', 'verloren', 'Erstattung', 'Ende',
        'abgelehnt', 'trotzdem', 'geöffnet', 'Grund', 'zufällig',
      ],
      [
        ['a', ['k', 'e', 'g'], 'Eine Reise / ein Hotel „buchen“ → gebucht.', 'الفعل المناسب لحجز فندق هو gebucht.'],
        ['b', ['n', 'j', 'i'], 'Reisebeschreibung im „Katalog“.', 'الكلمة المناسبة لوصف الرحلة هي Katalog.'],
        ['c', ['k', 'a', 'h'], 'Einen Aufpreis „bezahlt“ haben.', 'الفعل المناسب لدفع مبلغ إضافي هو bezahlt.'],
        ['d', ['l', 'f', 'o'], 'Trennbares Verb „ausfallen“ (= defekt werden) → fiel … aus.', 'البادئة المنفصلة للفعل ausfallen (تعطّل) هي aus.'],
        ['e', ['k', 'c', 'a'], 'Passiv: Ein Zimmerwechsel wurde „zugesagt“ (= versprochen).', 'الفعل المناسب للوعد بتغيير الغرفة هو zugesagt.'],
        ['f', ['l', 'o', 'n'], 'Fester Textverknüpfer: Darüber hinaus (= außerdem).', 'التعبير الرابط بمعنى (علاوة على ذلك) هو Darüber hinaus.'],
        ['g', ['m', 'a', 'k'], 'Wegen Renovierung war das Bad „geschlossen“.', 'بسبب التجديد كان المسبح مغلقاً: geschlossen.'],
        ['h', ['m', 'g', 'o'], 'Feste Wendung: etwas geht „verloren“.', 'التعبير الثابت هو verloren gehen (يضيع/يُفقد).'],
        ['i', ['n', 'b', 'j'], 'Bei Reisemängeln fordert man eine anteilige „Erstattung“.', 'الاسم المناسب لاسترداد جزء من السعر هو Erstattung.'],
        ['j', ['n', 'b', 'o'], 'Fristsetzung: bis zum „Ende“ des Monats.', 'تحديد المهلة: حتى نهاية الشهر (Ende des Monats).'],
      ]
    ),
    buildSb2(
      'Medien, Internet & Datenschutz',
      'Kundenservice-Anfrage: Störung des Internetanschlusses',
      `Sehr geehrte Damen und Herren,

seit vergangenen Montag ist mein Internet- und Telefonanschluss (Kundennummer 78421) vollständig [1]. Trotz mehrfachen Neustarts des Routers leuchtet die Störungslampe dauerhaft rot, sodass ich derzeit weder privat noch im Homeoffice arbeiten [2].

Bereits am Dienstag habe ich den Vorfall über Ihre Hotline [3]. Dabei wurde mir versichert, dass sich ein Techniker innerhalb von 48 Stunden mit mir in Verbindung [4]. Bisher habe ich jedoch weder einen Anruf noch eine SMS [5].

Da ich beruflich dringend auf eine stabile Leitung [6] bin, bitte ich Sie, den Fehler umgehend zu [7]. Sollte der Ausfall länger als eine Woche andauern, mache ich von meinem gesetzlichen [8] auf eine anteilige Gutschrift Gebrauch.

Sie erreichen mich tagsüber jederzeit unter meiner Mobilnummer, um kurzfristig einen Technikertermin zu [9]. Vielen Dank für eine rasche [10]!

Mit freundlichen Grüßen
Youssef Benali`,
      [
        'unterbrochen', 'kann', 'gemeldet', 'setze', 'erhalten',
        'angewiesen', 'beheben', 'Recht', 'vereinbaren', 'Klärung',
        'verbessert', 'kündigen', 'verweigert', 'selten', 'Verlust',
      ],
      [
        ['a', ['k', 'm', 'e'], 'Ein Anschluss ist „unterbrochen“ (= ausgefallen).', 'الصفة المناسبة لانقطاع الاتصال هي unterbrochen.'],
        ['b', ['d', 'g', 'l'], '1. Person Singular nach „sodass“: arbeiten „kann“.', 'مع ich في نهاية الجملة الفرعية نستخدم kann.'],
        ['c', ['m', 'k', 'a'], 'Eine Störung bei der Hotline „gemeldet“ haben.', 'الفعل المناسب للإبلاغ عن عطل هو gemeldet.'],
        ['d', ['b', 'g', 'i'], 'Feste Wendung im Konjunktiv I: sich in Verbindung „setze“.', 'التعبير الرسمي للتواصل هو sich in Verbindung setzen.'],
        ['e', ['m', 'c', 'k'], 'Perfekt: weder Anruf noch SMS „erhalten“.', 'التصريف الثالث المناسب لـ (استلمتُ) هو erhalten.'],
        ['f', ['n', 'a', 'k'], 'Feste Wendung: auf etwas „angewiesen“ sein.', 'التعبير الثابت هو auf etwas angewiesen sein.'],
        ['g', ['l', 'i', 'm'], 'Feste Kollokation: einen Fehler „beheben“.', 'الفعل الصحيح لإصلاح خطأ تقني هو beheben.'],
        ['h', ['o', 'j', 'n'], 'Feste Wendung: von seinem „Recht“ Gebrauch machen.', 'التعبير القانوني الثابت هو von seinem Recht Gebrauch machen.'],
        ['i', ['l', 'g', 'd'], 'Feste Kollokation: einen Termin „vereinbaren“.', 'الفعل الصحيح لتحديد موعد هو vereinbaren.'],
        ['j', ['o', 'h', 'n'], 'Formelle Schlussbitte: Vielen Dank für eine rasche „Klärung“.', 'الكلمة الرسمية لحل سريع للمشكلة هي Klärung.'],
      ]
    ),
    buildSb2(
      'Ernährung, Kochen & Konsum',
      'Vorschlag an die Geschäftsleitung: Gesünderes Kantinenangebot',
      `Sehr geehrte Frau Direktorin,

im Namen mehrerer Kolleginnen und Kollegen aus dem Pflegeteam möchte ich mich heute mit einer konstruktiven [1] an Sie wenden. Wir schätzen es sehr, dass unsere Klinik eine eigene Kantine mit warmem Mittagessen [2].

In den letzten Monaten ist uns jedoch aufgefallen, dass die Speisekarte sehr fleischlastig ausfällt und für Vegetarier oder Menschen mit Allergien kaum [3] bietet. Gerade während anstrengender Schichten wünschen sich viele Mitarbeitende leichte, vitaminreiche [4] wie frische Salate, Suppen oder Vollkornbeilagen.

Aus Gesprächen mit dem Küchenteam wissen wir, dass die Köche durchaus bereit [5], täglich mindestens ein vollwertiges vegetarisches Hauptgericht [6]. Zudem ließe sich durch kleinere Portionen zum fairen Preis die Menge an Essensresten spürbar [7].

Wir würden uns sehr freuen, wenn Sie eine kurze anonyme Umfrage unter der Belegschaft [8] könnten, um die genauen Wünsche zu [9]. Gern stehen wir Ihnen für ein persönliches Gespräch zur [10].

Mit freundlichen Grüßen
Nadia Berrada`,
      [
        'Anregung', 'betreibt', 'Abwechslung', 'Alternativen', 'wären',
        'anzubieten', 'verringern', 'durchführen', 'ermitteln', 'Verfügung',
        'Kündigung', 'verbietet', 'erhöhen', 'vergessen', 'Zufall',
      ],
      [
        ['a', ['k', 'c', 'o'], 'Höflicher Ausdruck für einen Verbesserungsvorschlag: konstruktive „Anregung“.', 'الاسم المهذب لاقتراح بنّاء هو Anregung.'],
        ['b', ['l', 'e', 'g'], 'Eine Kantine „betreibt“ (= führt/unterhält).', 'الفعل المناسب لتشغيل مطعم الشركة هو betreibt.'],
        ['c', ['o', 'k', 'a'], 'Kaum „Abwechslung“ (= Vielfalt) bieten.', 'الاسم المناسب للتنوع في قائمة الطعام هو Abwechslung.'],
        ['d', ['o', 'k', 'c'], 'Leichte, vitaminreiche „Alternativen“.', 'الاسم المناسب للبدائل الصحية هو Alternativen.'],
        ['e', ['b', 'l', 'm'], 'Konjunktiv II Plural („die Köche“): bereit „wären“.', 'صيغة Konjunktiv II للجمع من sein هي wären.'],
        ['f', ['n', 'g', 'h'], 'Trennbares Verb „anbieten“ + „zu“ → anzubieten.', 'الفعل المنفصل anbieten مع zu يصبح anzubieten.'],
        ['g', ['m', 'n', 'h'], 'Essensreste spürbar „verringern“ (= reduzieren).', 'الفعل المناسب لتقليل بقايا الطعام هو verringern.'],
        ['h', ['n', 'i', 'g'], 'Feste Kollokation: eine Umfrage „durchführen“.', 'الفعل الصحيح لإجراء استبيان هو durchführen.'],
        ['i', ['n', 'm', 'g'], 'Wünsche genau „ermitteln“ (= herausfinden).', 'الفعل الرسمي لمعرفة وتحديد الرغبات هو ermitteln.'],
        ['j', ['o', 'k', 'a'], 'Standardformel: zur „Verfügung“ stehen.', 'التعبير الثابت هو zur Verfügung stehen.'],
      ]
    ),
    buildSb2(
      'Familie, Kinder & Generationen',
      'Antrag an die Kita-Leitung: Änderung der Betreuungszeiten',
      `Sehr geehrte Frau Sommer,

unsere Tochter Lina besucht seit September vergangenen Jahres mit großer Freude die Sonnengruppe in Ihrer [1]. Wir sind mit der liebevollen pädagogischen Begleitung außerordentlich [2].

Aus beruflichen Gründen hat sich mein Arbeitsplan ab dem 1. Mai leider kurzfristig [3], sodass ich dreimal pro Woche bis 16:30 Uhr im Betrieb bleiben muss. Da mein Mann ebenfalls im Schichtdienst [4], reicht unser bisheriger Platz bis 14:00 Uhr künftig nicht mehr [5].

Hiermit möchte ich daher höflich beantragen, Linas Betreuungszeit ab Mai auf das Ganztagsmodell bis 17:00 Uhr [6]. Mir ist bewusst, dass Ganztagsplätze stark [7] sind; dennoch hoffe ich sehr, dass eine entsprechende Umstellung [8] ist.

Alle erforderlichen Arbeitgeberbescheinigungen habe ich diesem Schreiben bereits [9]. Über eine baldige schriftliche Rückmeldung wären wir Ihnen sehr [10].

Mit freundlichen Grüßen
Omar Benali`,
      [
        'Einrichtung', 'zufrieden', 'geändert', 'tätig', 'aus',
        'umzustellen', 'nachgefragt', 'möglich', 'beigefügt', 'dankbar',
        'abgelehnt', 'selten', 'verboten', 'vergessen', 'Zufall',
      ],
      [
        ['a', ['o', 'b', 'h'], 'Formeller Oberbegriff für eine Kita: Ihre „Einrichtung“.', 'المصطلح الرسمي لروضة الأطفال أو المؤسسة هو Einrichtung.'],
        ['b', ['l', 'm', 'h'], 'Außerordentlich „zufrieden“ sein.', 'الصفة المناسبة للرضا التام هي zufrieden.'],
        ['c', ['k', 'n', 'i'], 'Der Arbeitsplan hat sich „geändert“.', 'التصريف الثالث المناسب لتغيّر جدول العمل هو geändert.'],
        ['d', ['b', 'h', 'l'], 'Gehobener Ausdruck für „arbeiten“: im Schichtdienst „tätig“ (ist).', 'الصفة المهنية لـ (يعمل في) هي tätig.'],
        ['e', ['l', 'o', 'm'], 'Trennbares Verb „ausreichen“ → reicht … nicht mehr „aus“.', 'البادئة المنفصلة للفعل ausreichen (يكفي) هي aus.'],
        ['f', ['n', 'k', 'i'], 'Trennbares Verb „umstellen“ + „zu“ → umzustellen.', 'الفعل المنفصل umstellen مع zu يصبح umzustellen.'],
        ['g', ['l', 'm', 'k'], 'Plätze sind stark „nachgefragt“ (= sehr begehrt).', 'الصفة المناسبة لشدة الطلب هي nachgefragt.'],
        ['h', ['m', 'l', 'b'], 'Prädikatives Adjektiv: eine Umstellung ist „möglich“.', 'الصفة المناسبة لـ (ممكن) هي möglich.'],
        ['i', ['n', 'k', 'c'], 'Unterlagen einem Schreiben „beigefügt“ haben.', 'الفعل الرسمي لإرفاق مستندات مع رسالة هو beigefügt.'],
        ['j', ['b', 'h', 'l'], 'Formelle Dankesformel: wären wir Ihnen sehr „dankbar“.', 'الصيغة الختامية للامتنان هي dankbar.'],
      ]
    ),
    buildSb2(
      'Sport, Freizeit & Ehrenamt',
      'Bewerbung als ehrenamtlicher Jugendtrainer',
      `Sehr geehrter Herr Vorsitzender,

auf dem Aushang in unserer Nachbarschaft habe ich mit großem Interesse gelesen, dass Ihr Sportverein engagierte Ehrenamtliche für die Jugendabteilung [1]. Da mich Fußball seit meiner Kindheit begeistert, möchte ich mich gern aktiv in Ihrem Verein [2].

In den vergangenen drei Jahren habe ich bereits eine Schülermannschaft betreut und dabei wertvolle [3] im Umgang mit Kindern und Jugendlichen gesammelt. Neben der sportlichen Technik lege ich besonderen [4] auf Fairness, Teamgeist und gegenseitigen Respekt.

Zeitlich bin ich dienstags und donnerstags ab 17:30 Uhr sowie an den Wochenenden sehr [5]. Ein erweitertes polizeiliches Führungszeugnis sowie einen aktuellen Erste-Hilfe-Nachweis kann ich selbstverständlich umgehend [6].

Zudem wäre ich gern bereit, über den Landesverband die offizielle Trainer-Lizenz zu [7], sofern der Verein die Kursgebühren anteilig [8]. Ich würde mich sehr freuen, das Trainerteam bei einem persönlichen Treffen [9]. Vielen Dank im Voraus für Ihre [10]!

Mit freundlichen Grüßen
Amine Tahiri`,
      [
        'sucht', 'einbringen', 'Erfahrungen', 'Wert', 'flexibel',
        'vorlegen', 'erwerben', 'übernimmt', 'kennenzulernen', 'Antwort',
        'verbietet', 'ablehnt', 'Verlust', 'selten', 'kündigen',
      ],
      [
        ['a', ['k', 'l', 'h'], 'Der Verein „sucht“ engagierte Ehrenamtliche.', 'الفعل المناسب لبحث النادي عن متطوعين هو sucht.'],
        ['b', ['o', 'f', 'g'], 'Feste Wendung: sich aktiv „einbringen“.', 'الفعل الاصطلاحي للمساهمة الفعالة هو sich einbringen.'],
        ['c', ['m', 'd', 'j'], 'Feste Kollokation: wertvolle „Erfahrungen“ sammeln.', 'الاسم المرتبط بـ sammeln هو Erfahrungen (خبرات).'],
        ['d', ['m', 'j', 'c'], 'Feste Wendung: besonderen „Wert“ auf etwas legen.', 'التعبير الثابت هو Wert auf etwas legen (يولي أهمية خاصة).'],
        ['e', ['n', 'm', 'a'], 'Zeitlich sehr „flexibel“ sein.', 'الصفة المناسبة للمرونة في الوقت هي flexibel.'],
        ['f', ['o', 'g', 'b'], 'Amtliche Nachweise „vorlegen“ (= einreichen/zeigen).', 'الفعل الرسمي لتقديم الشهادات الرسمية هو vorlegen.'],
        ['g', ['o', 'f', 'b'], 'Feste Kollokation: eine Lizenz „erwerben“.', 'الفعل الصحيح للحصول على رخصة تدريب هو erwerben.'],
        ['h', ['l', 'k', 'a'], 'Kosten anteilig „übernimmt“ (= bezahlt).', 'الفعل المناسب لتحمل جزء من الرسوم هو übernimmt.'],
        ['i', ['o', 'f', 'g'], 'Trennbares Verb „kennenlernen“ + „zu“ → kennenzulernen.', 'الفعل المنفصل kennenlernen مع zu يصبح kennenzulernen.'],
        ['j', ['m', 'd', 'c'], 'Schlussformel: Vielen Dank für Ihre „Antwort“.', 'الكلمة الختامية المناسبة هي Antwort (الرد).'],
      ]
    ),
    buildSb2(
      'Kultur, Musik & Weiterbildung',
      'Bitte um Information: Vorbereitungskurs Musik- & Kulturmanagement',
      `Sehr geehrte Damen und Herren,

durch eine Empfehlung meiner Kollegin bin ich auf Ihr berufsbegleitendes Seminar für Kulturmanagement [1] geworden. Da ich ehrenamtlich Konzerte und Lesungen in einem lokalen Kulturverein mitorganisiere, möchte ich meine Kenntnisse in diesem Bereich gezielt [2].

Auf Ihrer Website habe ich gesehen, dass der nächste Durchgang Mitte Oktober [3]. Allerdings fehlen mir noch einige wichtige Angaben zur genauen [4] der einzelnen Module. Könnten Sie mir bitte mitteilen, ob die Präsenztermine ausschließlich an Wochenenden [5] und ob auch eine hybride Teilnahme per Video möglich ist?

Darüber hinaus interessiere ich mich für die [6] einer staatlichen Bildungsprämie. Da ich für einen gemeinnützigen Verein tätig bin, würde ich gern erfahren, ob in diesem Fall ein ermäßigter Beitrag [7].

Ich wäre Ihnen sehr dankbar, wenn Sie mir das vollständige Programmheft sowie die Anmeldebedingungen per E-Mail [8] könnten. Falls noch ein persönliches Beratungsgespräch [9] ist, stehe ich Ihnen nächste Woche gern zur [10].

Mit freundlichen Grüßen
Laura Hoffmann`,
      [
        'aufmerksam', 'erweitern', 'beginnt', 'Gestaltung', 'liegen',
        'Möglichkeit', 'gilt', 'zusenden', 'vorgesehen', 'Verfügung',
        'vergessen', 'endet', 'verboten', 'Verlust', 'kündigen',
      ],
      [
        ['a', ['k', 'i', 'm'], 'Feste Wendung: auf etwas „aufmerksam“ werden.', 'التعبير الصحيح هو auf etwas aufmerksam werden.'],
        ['b', ['o', 'h', 'e'], 'Kenntnisse gezielt „erweitern“ (= ausbauen).', 'الفعل المناسب لتوسيع المعارف والمهارات هو erweitern.'],
        ['c', ['l', 'g', 'e'], 'Der nächste Durchgang „beginnt“ Mitte Oktober.', 'الفعل المناسب لبداية الدورة هو beginnt.'],
        ['d', ['n', 'f', 'j'], 'Genauere Angaben zur „Gestaltung“ (= Aufbau/Planung) der Module.', 'الاسم المناسب لتنظيم وتصميم الوحدات هو Gestaltung.'],
        ['e', ['o', 'b', 'c'], 'Termine „liegen“ an Wochenenden.', 'الفعل المناسب لوقوع المواعيد في عطلة نهاية الأسبوع هو liegen.'],
        ['f', ['n', 'd', 'j'], 'Die „Möglichkeit“ einer Bildungsprämie.', 'الاسم المناسب لإمكانية الحصول على منحة هو Möglichkeit.'],
        ['g', ['l', 'c', 'm'], 'Ein ermäßigter Beitrag „gilt“ (= ist gültig).', 'الفعل المناسب لسريان رسوم مخفضة هو gilt.'],
        ['h', ['o', 'b', 'k'], 'Programmheft per E-Mail „zusenden“.', 'الفعل الرسمي لإرسال كتيب البرنامج بالبريد هو zusenden.'],
        ['i', ['m', 'k', 'l'], 'Ein Beratungsgespräch ist „vorgesehen“ (= geplant).', 'التصريف الثالث المناسب لـ (مقرر/مخطط له) هو vorgesehen.'],
        ['j', ['n', 'd', 'f'], 'Standardformel: zur „Verfügung“ stehen.', 'التعبير الرسمي الثابت هو zur Verfügung stehen.'],
      ]
    ),
  ],
};
