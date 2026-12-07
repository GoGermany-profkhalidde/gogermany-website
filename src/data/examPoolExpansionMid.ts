import type {
  LiveExamProvider,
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

interface MidScenarioSeed {
  id: string;
  domain: string;
  theme: string;
  city: string;
  country: 'Deutschland' | 'Österreich' | 'Schweiz';
  institution: string;
  shortTitle: string;
  shortHeading: string;
  shortBody: string;
  articleTitle: string;
  articleLead: string;
  articleDetail1: string;
  articleDetail2: string;
  articleContrast: string;
  articleConclusion: string;
  mcQ1: [string, string, string, string];
  mcQ2: [string, string, string, string];
  mcQ3: [string, string, string, string];
  mcQ4: [string, string, string, string];
  mcQ5: [string, string, string, string];
  adTitle: string;
  adBody: string;
  adSituation: string;
  xSituation: string;
  listeningSpeaker1: string;
  listeningSpeaker2: string;
  dialogue: readonly [string, string, string, string];
  writingPromptDe: string;
  writingPromptAr: string;
  writingModelB1: string;
  writingModelB2: string;
  speakingPresentation: string;
  speakingDiscussion: string;
  speakingPlan: string;
  picturePrompt: string;
}

const MID_EXPANSION_SCENARIOS: readonly MidScenarioSeed[] = [
  {
    id: 'em01',
    domain: 'Ausbildung in Deutschland',
    theme: 'Duale Ausbildung & Berufsschule in Deutschland',
    city: 'Stuttgart',
    country: 'Deutschland',
    institution: 'IHK Ausbildungsberatung Süd',
    shortTitle: 'Praxis & Theorie im dualen System',
    shortHeading: 'Duale Ausbildung verbindet Berufsschule und Praxis im Betrieb',
    shortBody: 'In Deutschland absolvieren über 1,2 Millionen junge Menschen eine duale Ausbildung. Sie arbeiten drei bis vier Tage pro Woche direkt im Betrieb und besuchen an den übrigen Tagen die Berufsschule. Vom ersten Monat an erhalten Auszubildende eine feste monatliche Vergütung sowie bezahlten Urlaub.',
    articleTitle: 'Wege in die duale Ausbildung: Chancen für internationale Bewerber',
    articleLead: 'Immer mehr mittelständische Betriebe in Baden-Württemberg suchen gezielt internationale Auszubildende für technische, kaufmännische und medizinische Berufe.',
    articleDetail1: 'Entscheidend für eine erfolgreiche Bewerbung sind neben einem B1- oder B2-Sprachzertifikat vor allem Praktikumserfahrungen und ein nachvollziehbares Motivationsschreiben.',
    articleDetail2: 'Viele Ausbildungsbetriebe bieten inzwischen eigene Sprachpaten an, die im ersten Lehrjahr beim Fachwortschatz und beim Berichtsheft helfen.',
    articleContrast: 'Anders als oft angenommen müssen Bewerber aus Nicht-EU-Staaten kein Studium abgeschlossen haben; ein anerkannter Schulabschluss genügt in den meisten Berufen.',
    articleConclusion: 'Wer sich frühzeitig um die Zeugnisanerkennung kümmert und sich realistisch auf das Vorstellungsgespräch vorbereitet, hat sehr gute Übernahmechancen.',
    mcQ1: ['Was zeichnet die duale Ausbildung laut Text besonders aus?', 'Die Kombination aus praktischer Arbeit im Betrieb und Berufsschule', 'Ein reines Vollzeitstudium ohne Praxiseinsatz', 'Eine unbezahlte Probephase über drei Jahre'],
    mcQ2: ['Wie unterstützen viele Betriebe neue internationale Auszubildende?', 'Mit Sprachpaten für Fachwortschatz und Berichtsheft', 'Durch den Verzicht auf die Berufsschule', 'Mit kostenlosen Flugtickets für die gesamte Familie'],
    mcQ3: ['Welche Voraussetzung wird im Text ausdrücklich richtiggestellt?', 'Ein Hochschulstudium ist für eine duale Ausbildung nicht nötig', 'Man benötigt zwingend das Niveau C2 vor dem Start', 'Bewerber dürfen höchstens 18 Jahre alt sein'],
    mcQ4: ['Was verbessert laut Artikel die Chancen bei der Bewerbung?', 'Praktika, Sprachzertifikat und ein klares Motivationsschreiben', 'Möglichst kurze Bewerbungen ohne Lebenslauf', 'Ausschließliche Bewerbungen bei Großkonzernen'],
    mcQ5: ['Welche Perspektive nennt der Text am Ende?', 'Hohe Chancen auf eine feste Übernahme nach dem Abschluss', 'Automatischer Wechsel ins Ausland nach einem Jahr', 'Verpflichtende Selbstständigkeit direkt nach der Prüfung'],
    adTitle: 'IHK Azubi-Börse: Freie Ausbildungsplätze',
    adBody: 'Über 400 geprüfte Ausbildungsbetriebe in Technik, Handel und Gastronomie. Kostenlose Beratung zu Vertrag, Vergütung und Berufsschule.',
    adSituation: 'Samir hat sein B2-Zertifikat bestanden und sucht eine kostenlose Übersicht über freie duale Ausbildungsplätze in technischen Berufen.',
    xSituation: 'Ein Doktorand sucht ein Stipendium für eine dreijährige Forschungsexpedition in die Antarktis.',
    listeningSpeaker1: 'Frau Lindner (IHK-Beraterin)',
    listeningSpeaker2: 'Youssef (Bewerber)',
    dialogue: [
      'Guten Tag Herr Benali! Schön, dass Sie heute zur Ausbildungsberatung gekommen sind. Für welchen Bereich interessieren Sie sich besonders?',
      'Guten Tag Frau Lindner! Ich interessiere mich sehr für eine Ausbildung als Mechatroniker oder Elektroniker und habe letzte Woche mein B2-Zertifikat erhalten.',
      'Das ist eine ausgezeichnete Grundlage. Wichtig ist, dass Sie neben Ihrem Lebenslauf auch die Übersetzung Ihres Schulzeugnisses beilegen und direkt die Ausbildungsvergütung im Vertrag prüfen.',
      'Vielen Dank! Außerdem möchte ich gern fragen, ob die Betriebe am Anfang Hilfe bei der Wohnungssuche anbieten — ich ziehe extra für die Ausbildung nach Stuttgart.',
    ],
    writingPromptDe: 'Sie möchten eine duale Ausbildung in Deutschland beginnen und haben eine interessante Anzeige eines Betriebs gesehen. Schreiben Sie eine formelle E-Mail mit Bitte um Informationen zu Ausbildungsbeginn, Berufsschule, Sprachförderung und Praktikumsmöglichkeit.',
    writingPromptAr: 'تريد بدء تكوين مهني مزدوج في ألمانيا ورأيت إعلاناً لشركة مناسبة. اكتب بريداً رسمياً تطلب فيه معلومات حول بداية التكوين والمدرسة المهنية ودعم اللغة وإمكانية التدريب.',
    writingModelB1: 'Sehr geehrte Damen und Herren,\nmit großem Interesse habe ich Ihre Anzeige für die duale Ausbildung gelesen. Ich habe bereits das Deutsch-Zertifikat B1 und möchte mich gern für das kommende Ausbildungsjahr bewerben.\nKönnten Sie mir bitte mitteilen, wann genau die Ausbildung beginnt und an welchen Tagen die Berufsschule stattfindet? Außerdem würde ich gern wissen, ob Sie ein kurzes Orientierungspraktikum vor dem Start anbieten.\nÜber eine kurze Rückmeldung freue ich mich sehr.\nMit freundlichen Grüßen\nYoussef Benali',
    writingModelB2: 'Sehr geehrte Damen und Herren,\nmit großem Interesse habe ich Ihre Stellenausschreibung für eine duale Ausbildung in Ihrem Unternehmen gelesen. Da ich mich gezielt auf einen beruflichen Einstieg in Deutschland vorbereite und mein Sprachniveau B2 bereits erfolgreich abgeschlossen habe, möchte ich mich vorab zu einigen wichtigen Rahmenbedingungen erkundigen.\nZunächst würde mich interessieren, zu welchem Termin das neue Ausbildungsjahr startet und ob betriebsinterne Sprachförderung beim Fachwortschatz angeboten wird. Darüber hinaus wäre ich sehr dankbar für eine Information, ob ein zweiwöchiges Probearbeiten möglich ist, damit wir uns persönlich kennenlernen können.\nVielen Dank im Voraus für Ihre Mühe. Auf Ihre Rückmeldung freue ich mich sehr.\nMit freundlichen Grüßen\nYoussef Benali',
    speakingPresentation: 'Duale Ausbildung in Deutschland: Vorteile gegenüber einem reinen Theorie-Studium',
    speakingDiscussion: 'Sollten Betriebe internationale Auszubildende stärker bei Sprache und Wohnungssuche unterstützen?',
    speakingPlan: 'Planen Sie gemeinsam einen Informationsabend für neue Auszubildende an Ihrer Schule.',
    picturePrompt: 'Ein Auszubildender und sein Ausbilder prüfen gemeinsam an einer modernen Werkbank einen technischen Schaltplan.',
  },
  {
    id: 'em02',
    domain: 'Pflege & Krankenhaus',
    theme: 'Pflegeausbildung, Schichtdienst & Krankenhausalltag',
    city: 'München',
    country: 'Deutschland',
    institution: 'Klinikum St. Marien Pflegeschule',
    shortTitle: 'Generalistische Pflegeausbildung im Klinikum',
    shortHeading: 'Neue Pflegeausbildung eröffnet vielseitige Einsatzbereiche im Krankenhaus',
    shortBody: 'Seit der Reform umfasst die generalistische Ausbildung zur Pflegefachkraft Einsätze im Krankenhaus, im Pflegeheim sowie in der ambulanten Versorgung. Durch gezielte Praxisanleitung auf den Stationen lernen Auszubildende frühzeitig die sichere Pflegedokumentation und einfühlsame Patientenkommunikation.',
    articleTitle: 'Arbeiten im Krankenhaus: Zwischen Teamgeist, Schichtdienst und Verantwortung',
    articleLead: 'Pflegefachkräfte tragen täglich enorme Verantwortung für das Wohlbefinden von Patientinnen und Patienten auf allen Stationen.',
    articleDetail1: 'Eine strukturierte Übergabe zwischen Früh-, Spät- und Nachtschicht verhindert Informationsverluste bei Medikamenten und Vitalwerten.',
    articleDetail2: 'Moderne Kliniken setzen zunehmend digitale Patientenakten ein, um den Dokumentationsaufwand zu senken und mehr Zeit direkt am Bett zu gewinnen.',
    articleContrast: 'Dennoch warnen Stationsleitungen davor, Technik als Ersatz für menschliche Zuwendung zu betrachten — persönliche Gespräche bleiben unverzichtbar.',
    articleConclusion: 'Faire Dienstpläne, verlässliche freie Wochenenden und klare Fortbildungswege gelten heute als wichtigste Faktoren für langfristige Zufriedenheit im Pflegeberuf.',
    mcQ1: ['Was verhindert laut Artikel Fehler beim Schichtwechsel?', 'Eine strukturierte und klare Übergabe zwischen den Schichten', 'Der Verzicht auf Nachtschichten in allen Krankenhäusern', 'Die mündliche Weitergabe ohne Dokumentation'],
    mcQ2: ['Welches Ziel verfolgen digitale Patientenakten in Kliniken?', 'Weniger Schreibaufwand und mehr Zeit für die Patienten', 'Den vollständigen Ersatz von Pflegekräften durch Roboter', 'Die Abschaffung von Teamgesprächen'],
    mcQ3: ['Worauf weisen Stationsleitungen kritisch hin?', 'Technik kann persönliche Zuwendung und Gespräche nicht ersetzen', 'Digitale Systeme sind grundsätzlich verboten', 'Patienten wünschen keinen persönlichen Kontakt mehr'],
    mcQ4: ['Was macht den Pflegeberuf langfristig attraktiver?', 'Verlässliche Dienstpläne und gute Weiterbildungsmöglichkeiten', 'Längere Arbeitszeiten ohne Pausen', 'Häufiger Wechsel der Station jede Woche'],
    mcQ5: ['Welcher Bereich gehört zur generalistischen Pflegeausbildung?', 'Krankenhaus, Pflegeheim und ambulante Pflege', 'Ausschließlich die Verwaltung im Büro', 'Nur die Laborforschung ohne Patientenkontakt'],
    adTitle: 'Klinikum Süd: Pflegefachkraft & Anerkennung',
    adBody: 'Bezahlte Anpassungslehrgänge und Ausbildung zur Pflegefachkraft. Personalwohnheim direkt am Klinikcampus und kostenlose B2-Fachsprachkurse.',
    adSituation: 'Salma hat in ihrem Heimatland Pflege studiert und sucht ein Krankenhaus mit bezahltem Anerkennungskurs und Wohnheimplatz.',
    xSituation: 'Ein Hobbygärtner sucht seltene Orchideensamen aus Südamerika für sein privates Gewächshaus.',
    listeningSpeaker1: 'Stationsleiterin Frau Sommer',
    listeningSpeaker2: 'Pflege-Azubi Nadia',
    dialogue: [
      'Guten Morgen Nadia! Wie war deine erste Woche auf der Inneren Station? Kommst du mit der digitalen Pflegedokumentation schon gut zurecht?',
      'Guten Morgen Frau Sommer! Am Anfang waren die vielen Fachbegriffe ungewohnt, aber meine Praxisanleiterin hat mir jeden Schritt ruhig erklärt.',
      'Das freut mich sehr. Denk bitte daran, bei der Übergabe um 14 Uhr immer zuerst die Vitalwerte und eventuelle Schmerzangaben der Patienten zu nennen.',
      'Verstanden, das notiere ich mir direkt. Außerdem finde ich es toll, dass der Dienstplan für den nächsten Monat schon zwei Wochen vorher feststeht.',
    ],
    writingPromptDe: 'Sie arbeiten als Auszubildende/r in einer Klinik und möchten wegen einer wichtigen Prüfung Ihren Schichtdienst tauschen. Schreiben Sie eine höfliche, sachliche E-Mail an die Stationsleitung (Situation erklären, konkreten Tauschvorschlag mit einer Kollegin nennen, um Genehmigung bitten).',
    writingPromptAr: 'تعمل متدرباً في مستشفى وتريد تبديل مناوبتك بسبب امتحان مهم. اكتب بريداً رسمياً مهذباً لإدارة القسم (اشرح الموقف، اقترح التبديل مع زميل، واطلب الموافقة).',
    writingModelB1: 'Sehr geehrte Frau Sommer,\nich schreibe Ihnen wegen meines Dienstplans am kommenden Freitag. An diesem Tag habe ich um 9 Uhr eine wichtige mündliche Sprachprüfung.\nIch habe bereits mit meiner Kollegin Lena gesprochen: Sie würde am Freitag meine Frühschicht übernehmen, und ich arbeite dafür am Sonntag für sie.\nWären Sie mit diesem Schichttausch einverstanden? Vielen Dank für Ihre Unterstützung.\nMit freundlichen Grüßen\nNadia Berrada',
    writingModelB2: 'Sehr geehrte Frau Sommer,\nhiermit möchte ich höflich um die Genehmigung eines Schichttauschs für kommenden Freitag, den 16. Mai, bitten. An diesem Vormittag findet mein verbindlicher Prüfungstermin für das Zertifikat Deutsch B2 Pflege statt, der leider nicht verschoben werden kann.\nUm den reibungslosen Ablauf auf unserer Station sicherzustellen, habe ich mich bereits mit meiner Kollegin Lena Hoffmann abgestimmt. Sie ist bereit, meine Frühschicht am Freitag zu übernehmen, während ich im Gegenzug ihre Spätschicht am Sonntag übernehme.\nÜber eine kurze Bestätigung wäre ich Ihnen sehr dankbar.\nMit freundlichen Grüßen\nNadia Berrada',
    speakingPresentation: 'Pflegeberufe in Deutschland: Herausforderungen im Schichtdienst und gesellschaftliche Wertschätzung',
    speakingDiscussion: 'Wie können Krankenhäuser die Arbeitsbedingungen für Pflegekräfte spürbar verbessern?',
    speakingPlan: 'Planen Sie gemeinsam einen Gesundheitstag für Mitarbeiterinnen und Mitarbeiter im Krankenhaus.',
    picturePrompt: 'Zwei Pflegekräfte besprechen auf einer hellen Krankenhausstation gemeinsam den Tagesplan auf einem Tablet.',
  },
  {
    id: 'em03',
    domain: 'Bewerbung & Arbeitsvertrag',
    theme: 'Vorstellungsgespräch, Probezeit & Arbeitsvertrag',
    city: 'Frankfurt am Main',
    country: 'Deutschland',
    institution: 'Arbeitnehmerkammer & Karriereberatung',
    shortTitle: 'Worauf man im Arbeitsvertrag achten sollte',
    shortHeading: 'Wichtige Klauseln im Arbeitsvertrag vor der Unterschrift genau prüfen',
    shortBody: 'Ein schriftlicher Arbeitsvertrag regelt Arbeitszeit, Bruttogehalt, Urlaubstage, Probezeit und Kündigungsfristen. In Deutschland beträgt die Probezeit in der Regel höchstens sechs Monate. Fachleute raten dazu, den Vertrag in Ruhe zu Hause durchzulesen und unklare Punkte vor der Unterschrift sachlich anzusprechen.',
    articleTitle: 'Erfolgreich im Vorstellungsgespräch: Vorbereitung schlägt Nervosität',
    articleLead: 'Wer nach einer schriftlichen Bewerbung zum Gespräch eingeladen wird, hat die erste wichtige Hürde bereits gemeistert.',
    articleDetail1: 'Personalverantwortliche schätzen Bewerber, die sich über die Produkte und Werte des Unternehmens informiert haben und konkrete Rückfragen stellen.',
    articleDetail2: 'Bei Fragen nach eigenen Schwächen sollte man keine Floskeln nennen, sondern ein realistisches Beispiel wählen und zeigen, wie man aktiv daran arbeitet.',
    articleContrast: 'Unzulässig sind im Gespräch hingegen private Fragen etwa nach Familienplanung, Religion oder Parteizugehörigkeit — hier besteht keine Auskunftspflicht.',
    articleConclusion: 'Nach dem Gespräch lohnt sich eine kurze, freundliche Dankes-E-Mail, die das eigene Interesse nochmals unterstreicht.',
    mcQ1: ['Was kommt laut Artikel bei Personalverantwortlichen besonders gut an?', 'Gute Recherche über die Firma und durchdachte eigene Rückfragen', 'Auswendig gelernte Standardantworten ohne Bezug zum Betrieb', 'Möglichst frühes Beenden des Gesprächs'],
    mcQ2: ['Wie sollte man auf die Frage nach eigenen Schwächen reagieren?', 'Ehrlich ein konkretes Beispiel nennen und eigene Lernfortschritte zeigen', 'Behaupten, man habe überhaupt keine Schwächen', 'Die Frage verweigern und sofort aufstehen'],
    mcQ3: ['Welche Fragen sind im Vorstellungsgespräch rechtlich unzulässig?', 'Fragen nach Religion, Parteizugehörigkeit oder Familienplanung', 'Fragen nach Berufserfahrung und Sprachkenntnissen', 'Fragen nach dem frühestmöglichen Eintrittstermin'],
    mcQ4: ['Wie lange dauert die Probezeit in Deutschland höchstens?', 'In der Regel maximal sechs Monate', 'Immer genau drei Jahre', 'Höchstens drei Arbeitstage'],
    mcQ5: ['Welcher Schritt wird nach dem Gespräch empfohlen?', 'Eine kurze höfliche Dankes-E-Mail senden', 'Täglich fünfmal telefonisch nachfragen', 'Den Arbeitsvertrag ungelesen zurücksenden'],
    adTitle: 'Kostenloser Bewerbungs- & Vertrags-Check',
    adBody: 'Prüfung von Lebenslauf, Anschreiben und Arbeitsvertrag (Urlaub, Überstunden, Probezeit) durch erfahrene Berufsberater. Online oder vor Ort.',
    adSituation: 'Karim hat seinen ersten deutschen Arbeitsvertrag erhalten und möchte vor der Unterschrift prüfen lassen, ob Urlaubs- und Überstundenregelungen fair sind.',
    xSituation: 'Eine Familie möchte einen gebrauchten Wohnwagen für drei Monate in Norwegen mieten.',
    listeningSpeaker1: 'Personalchef Herr Berger',
    listeningSpeaker2: 'Bewerberin Amina',
    dialogue: [
      'Vielen Dank für das angenehme Gespräch, Frau El Idrissi. Haben Sie noch Fragen zu der Stelle oder zu den Abläufen in unserem Team?',
      'Ja, sehr gern: Wie läuft die Einarbeitung in den ersten drei Monaten ab, und gibt es feste Ansprechpartner im Team?',
      'Jede neue Mitarbeiterin bekommt eine Patin an die Seite. Ihre wöchentliche Arbeitszeit beträgt 38,5 Stunden bei 30 Urlaubstagen im Jahr und sechs Monaten Probezeit.',
      'Das klingt sehr transparent und fair. Bis wann darf ich ungefähr mit einer Rückmeldung rechnen?',
    ],
    writingPromptDe: 'Sie haben nach einem erfolgreichen Vorstellungsgespräch ein Vertragsangebot erhalten, haben aber noch zwei Rückfragen (genaues Startdatum und Regelung zu Überstunden/Homeoffice). Schreiben Sie eine professionelle E-Mail an die Personalabteilung.',
    writingPromptAr: 'حصلت على عرض عمل بعد مقابلة ناجحة، ولكن لديك سؤالان حول تاريخ البدء الدقيق وتنظيم الساعات الإضافية أو العمل عن بُعد. اكتب بريداً احترافياً لقسم الموارد البشرية.',
    writingModelB1: 'Sehr geehrter Herr Berger,\nvielen Dank für das freundliche Gespräch und den Vertragsentwurf, über den ich mich sehr gefreut habe.\nBevor ich den Vertrag unterschreibe, habe ich noch zwei kurze Fragen: Könnten wir das Startdatum auf den 1. Juli legen, weil meine Kündigungsfrist bis Ende Juni läuft? Außerdem würde mich interessieren, wie Überstunden in Ihrem Unternehmen ausgeglichen werden.\nVielen Dank im Voraus für Ihre Antwort.\nMit freundlichen Grüßen\nAmina El Idrissi',
    writingModelB2: 'Sehr geehrter Herr Berger,\nherzlichen Dank für das angenehme Gespräch und das mir entgegengebrachte Vertrauen. Ich habe den zugesandten Vertragsentwurf sorgfältig durchgelesen und freue mich sehr auf eine mögliche Zusammenarbeit.\nVor der Unterzeichnung möchte ich jedoch noch zwei Punkte kurz abklären: Zum einen würde ich gern fragen, ob ein Arbeitsbeginn am 1. Juli möglich wäre, um eine geordnete Übergabe an meinem aktuellen Arbeitsplatz zu gewährleisten. Zum anderen wäre ich für eine kurze Erläuterung dankbar, ob Überstunden durch Freizeit ausgeglichen werden und an wie vielen Tagen pro Woche mobiles Arbeiten vorgesehen ist.\nÜber eine kurze Rückmeldung freue ich mich sehr.\nMit freundlichen Grüßen\nAmina El Idrissi',
    speakingPresentation: 'Ein faires Arbeitsverhältnis: Was ist wichtiger — hohes Gehalt oder gutes Betriebsklima?',
    speakingDiscussion: 'Sollte mobiles Arbeiten (Homeoffice) als festes Recht im Arbeitsvertrag verankert werden?',
    speakingPlan: 'Sie organisieren einen Workshop „Erfolgreich bewerben in Deutschland“ für Sprachschüler. Planen Sie Programm und Rollen.',
    picturePrompt: 'Eine Bewerberin und zwei Personalverantwortliche führen in einem hellen Besprechungsraum ein freundliches Vorstellungsgespräch.',
  },
  {
    id: 'em04',
    domain: 'Wohnen & Mietrecht',
    theme: 'Mietvertrag, Nebenkostenabrechnung & Kaution',
    city: 'Berlin',
    country: 'Deutschland',
    institution: 'Mieterverein & Wohnungsberatung',
    shortTitle: 'Rechte und Pflichten bei der Mietkaution',
    shortHeading: 'Gesetzliche Grenzen schützen Mieter bei Kaution und Nebenkosten',
    shortBody: 'In Deutschland darf die Mietkaution höchstens drei Nettokaltmieten betragen und kann gesetzlich in drei gleichen Monatsraten gezahlt werden. Der Vermieter ist verpflichtet, das Geld getrennt von seinem eigenen Vermögen anzulegen und nach ordnungsgemäßer Wohnungsübergabe zurückzuzahlen.',
    articleTitle: 'Wohnen zur Miete: Warum ein Übergabeprotokoll Ärger erspart',
    articleLead: 'Auf dem angespannten Wohnungsmarkt in Großstädten unterschreiben viele Wohnungssuchende Mietverträge unter Zeitdruck.',
    articleDetail1: 'Beim Einzug sollte unbedingt ein schriftliches Übergabeprotokoll angefertigt werden, in dem Zählerstände für Strom, Wasser und Heizung sowie bestehende Mängel festgehalten werden.',
    articleDetail2: 'Bei der jährlichen Nebenkostenabrechnung haben Mieter das Recht, die Originalbelege einzusehen und innerhalb von zwölf Monaten schriftlich Einspruch einzulegen.',
    articleContrast: 'Eigenmächtig die Miete zu kürzen, ohne den Vermieter vorher schriftlich über einen Mangel informiert zu haben, kann dagegen rechtliche Nachteile nach sich ziehen.',
    articleConclusion: 'Eine sachliche Kommunikation und frühzeitige Beratung durch einen Mieterverein lösen die meisten Konflikte ohne Gerichtsverfahren.',
    mcQ1: ['Warum ist ein Übergabeprotokoll beim Einzug so wichtig?', 'Es dokumentiert Zählerstände und vorhandene Schäden rechtssicher', 'Es ersetzt den eigentlichen Mietvertrag vollständig', 'Es befreit Mieter dauerhaft von der Nebenkostenabrechnung'],
    mcQ2: ['Wie hoch darf die Mietkaution gesetzlich maximal sein?', 'Höchstens drei Nettokaltmieten (zahlbar in drei Raten)', 'Mindestens sechs Warmmieten in bar', 'Beliebig hoch je nach Stadtteil'],
    mcQ3: ['Welches Recht haben Mieter bei der Nebenkostenabrechnung?', 'Sie dürfen Originalbelege prüfen und bis zu 12 Monate widersprechen', 'Sie müssen die Abrechnung niemals bezahlen', 'Sie können die Heizkosten selbst festlegen'],
    mcQ4: ['Wovor warnt der Artikel bei Mängeln in der Wohnung?', 'Die Miete ohne vorherige schriftliche Mängelanzeige einfach zu kürzen', 'Dem Vermieter eine freundliche E-Mail zu schreiben', 'Fotos von einem Wasserschaden zu machen'],
    mcQ5: ['Wie lassen sich Mietkonflikte meist am besten lösen?', 'Durch sachliche Gespräche und frühzeitige Beratung beim Mieterverein', 'Durch sofortigen Auszug ohne Kündigung', 'Indem man Post der Hausverwaltung ignoriert'],
    adTitle: 'Mieterberatung: Nebenkosten & Mietvertrag prüfen',
    adBody: 'Fachjuristen prüfen Ihre Betriebskostenabrechnung, Kaution und Mängelanzeigen (z. B. defekte Heizung oder Schimmel). Schnelle Erstberatung.',
    adSituation: 'In Mehdis Wohnung funktioniert die Heizung seit einer Woche nicht und die Nebenkostenabrechnung wirkt zu hoch; er sucht rechtliche Mieterberatung.',
    xSituation: 'Ein Musikproduzent möchte ein professionelles Tonstudio mit Konzertflügel für eine CD-Aufnahme mieten.',
    listeningSpeaker1: 'Hausverwaltung Herr Richter',
    listeningSpeaker2: 'Mieterin Farah',
    dialogue: [
      'Hausverwaltung Richter, guten Tag! Was kann ich für Sie tun?',
      'Guten Tag Herr Richter, hier ist Farah aus der Schillerstraße 18. Seit gestern Abend bleibt die Heizung im Wohnzimmer komplett kalt, obwohl das Thermostat auf fünf steht.',
      'Danke, dass Sie sofort anrufen. Ich beauftrage noch heute unseren Heizungstechniker — passt Ihnen morgen zwischen 9 und 11 Uhr?',
      'Ja, um 9 Uhr bin ich zu Hause. Ich schicke Ihnen zur Dokumentation auch noch eine kurze E-Mail.',
    ],
    writingPromptDe: 'Beschwerde-E-Mail an die Hausverwaltung: In Ihrer Mietwohnung funktioniert seit fünf Tagen die Heizung nicht richtig und ein Fenster schließt nicht dicht. Schildern Sie die Mängel sachlich, nennen Sie mögliche Handwerkertermine und setzen Sie eine freundliche, klare Frist.',
    writingPromptAr: 'بريد شكوى لإدارة المبنى: التدفئة في شقتك لا تعمل جيداً منذ خمسة أيام وهناك نافذة لا تُغلق بإحكام. صف العيوب بموضوعية واقترح مواعيد للفني وحدد مهلة واضحة ومهذبة.',
    writingModelB1: 'Sehr geehrte Damen und Herren,\nich wohne in der Schillerstraße 18 im 3. Stock links. Leider gibt es in meiner Wohnung seit fünf Tagen ein Problem: Die Heizung im Wohnzimmer wird nicht warm, und das Schlafzimmerfenster schließt nicht mehr richtig.\nDa es nachts sehr kalt ist, bitte ich Sie, schnell einen Handwerker zu schicken. Ich bin am Dienstag und Donnerstag ab 15 Uhr zu Hause.\nVielen Dank für Ihre schnelle Hilfe.\nMit freundlichen Grüßen\nFarah Mansouri',
    writingModelB2: 'Sehr geehrte Damen und Herren,\nhiermit möchte ich Ihnen als Mieterin der Wohnung im 3. OG links (Schillerstraße 18) zwei dringende Mängel melden. Seit dem vergangenen Montag bleibt der Heizkörper im Wohnzimmer trotz vollständiger Einstellung kalt; zudem schließt das Fenster im Schlafzimmer nicht mehr dicht, wodurch spürbare Zugluft entsteht.\nAngesichts der niedrigen Außentemperaturen bitte ich Sie herzlich, zeitnah einen Fachbetrieb mit der Reparatur zu beauftragen und mir bis Ende dieser Woche einen konkreten Termin mitzuteilen. Für den Zugang zur Wohnung stehe ich dienstags und donnerstags ab 15:00 Uhr gern zur Verfügung.\nVielen Dank im Voraus für eine rasche Erledigung.\nMit freundlichen Grüßen\nFarah Mansouri',
    speakingPresentation: 'Wohnen in der Großstadt oder auf dem Land: Vor- und Nachteile für junge Berufstätige',
    speakingDiscussion: 'Sollte der Staat strengere Mietpreisbremsen einführen, um bezahlbaren Wohnraum zu sichern?',
    speakingPlan: 'Sie ziehen mit einem Freund in eine gemeinsame WG. Planen Sie Möbelkauf, Putzplan und Kostenaufteilung.',
    picturePrompt: 'Ein junges Paar begutachtet gemeinsam mit einer Maklerin eine helle, leere Wohnung mit Übergabeprotokoll.',
  },
  {
    id: 'em05',
    domain: 'Umwelt & Digitalisierung',
    theme: 'Klimaschutz, Recycling & digitale Verwaltung',
    city: 'Wien',
    country: 'Österreich',
    institution: 'Umwelt- und Digitalagentur D-A-CH',
    shortTitle: 'Weniger Papier durch digitale Behördengänge',
    shortHeading: 'Digitale Bürgerdienste sparen Zeit, Papier und unnötige Wege',
    shortBody: 'Immer mehr Städte im deutschsprachigen Raum ermöglichen es, Meldebescheinigungen, Wohngeldanträge oder Terminbuchungen vollständig online zu erledigen. Das spart nicht nur Millionen Blatt Papier, sondern entlastet auch berufstätige Bürgerinnen und Bürger, die keinen Urlaubstag mehr für den Behördengang opfern müssen.',
    articleTitle: 'Nachhaltigkeit im Alltag: Wie digitale Technik beim Energiesparen hilft',
    articleLead: 'Digitalisierung und Klimaschutz werden oft als Gegensätze diskutiert, doch klug eingesetzt ergänzen sich beide Bereiche wirkungsvoll.',
    articleDetail1: 'Intelligente Thermostate und Stromzähler zeigen Haushalten in Echtzeit, welche Geräte unnötig viel Energie verbrauchen, und senken den Heizbedarf um bis zu 15 Prozent.',
    articleDetail2: 'Gleichzeitig wachsen Reparatur-Initiativen und digitale Tauschplattformen, auf denen defekte Smartphones oder Haushaltsgeräte repariert statt weggeworfen werden.',
    articleContrast: 'Umweltexperten betonen jedoch, dass Rechenzentren selbst viel Strom benötigen — entscheidend ist daher die Umstellung auf erneuerbare Energien.',
    articleConclusion: 'Nachhaltige Digitalisierung gelingt vor allem dann, wenn Geräte länger genutzt und digitale Dienste bewusst sparsam eingesetzt werden.',
    mcQ1: ['Wie helfen intelligente Thermostate im Haushalt?', 'Sie machen Verbrauch sichtbar und sparen bis zu 15 % Heizenergie', 'Sie verdoppeln die Laufzeit alter Heizungen ohne Strom', 'Sie schalten den Strom nachts komplett ab'],
    mcQ2: ['Welche Bewegung wird im Text als positiver Gegentrend genannt?', 'Reparatur-Initiativen und digitale Tauschplattformen', 'Der monatliche Neukauf von Smartphones', 'Der Verzicht auf öffentliche Verkehrsmittel'],
    mcQ3: ['Welches Problem der Digitalisierung nennen Umweltexperten?', 'Den hohen Stromverbrauch großer Rechenzentren', 'Zu wenig Werbung im Internet', 'Mangelndes Interesse junger Menschen an Apps'],
    mcQ4: ['Welchen Vorteil bieten digitale Behördengänge?', 'Sie sparen Papier, Wege und Urlaubstage', 'Man muss alle Anträge dreifach ausdrucken', 'Sie funktionieren nur in den Sommerferien'],
    mcQ5: ['Was ist das Fazit des Artikels?', 'Geräte länger nutzen und erneuerbare Energien ausbauen', 'Alle Computer aus Büros entfernen', 'Ausschließlich neue Geräte mit Kurzlaufzeit kaufen'],
    adTitle: 'Repair-Café & Smart-Energy Workshop',
    adBody: 'Defekte Laptops, Kaffeemaschinen oder Handys gemeinsam mit Technikern kostenlos reparieren. Zusätzlich kostenlose Tipps zum Stromsparen.',
    adSituation: 'Tarik möchte seinen kaputten Laptop reparieren lassen, statt ein neues Gerät zu kaufen, und sucht ein kostenloses Repair-Angebot.',
    xSituation: 'Ein Sammler sucht antike Porzellanvasen aus dem 18. Jahrhundert für eine Auktion.',
    listeningSpeaker1: 'Moderatorin',
    listeningSpeaker2: 'Umweltberater Dr. Hofer',
    dialogue: [
      'Herr Dr. Hofer, viele Bürger fragen sich: Lohnt sich Mülltrennung und Stromsparen im eigenen Haushalt wirklich für den Klimaschutz?',
      'Absolut! Allein das richtige Stoßlüften statt dauerhaft gekippter Fenster und der Austausch alter Glühbirnen sparen einer Familie mehrere hundert Euro im Jahr.',
      'Und wie stehen Sie zu digitalen Apps, die den eigenen CO2-Fußabdruck messen?',
      'Solche Apps sind ein guter Einstieg, solange man das eigene Smartphone mindestens vier bis fünf Jahre nutzt, denn die Herstellung neuer Geräte verbraucht enorme Rohstoffe.',
    ],
    writingPromptDe: 'Forumsbeitrag / Stellungnahme: Immer mehr Behörden und Geschäfte verzichten komplett auf Papier und arbeiten nur noch digital. Schreiben Sie Ihre Meinung: Welche Vorteile sehen Sie, welche Schwierigkeiten entstehen (z. B. für ältere Menschen) und welchen Mittelweg schlagen Sie vor?',
    writingPromptAr: 'مشاركة منتدى / إبداء رأي: تتخلى الكثير من الدوائر والمتاجر عن الورق وتعمل رقمياً فقط. اكتب رأيك: ما المزايا؟ ما الصعوبات (مثلاً لكبار السن)؟ وما الحل الوسط الذي تقترحه؟',
    writingModelB1: 'Hallo zusammen,\nich finde das Thema „Papierlose Verwaltung“ sehr spannend. Ein großer Vorteil ist, dass man viele Anträge bequem von zu Hause erledigen kann und viel Papier spart.\nAndererseits haben ältere Menschen oder Personen ohne Computer oft Probleme mit Online-Portalen. Deshalb sollte es meiner Meinung nach immer noch einen persönlichen Schalter geben, damit niemand ausgeschlossen wird.\nViele Grüße\nTarik',
    writingModelB2: 'Sehr geehrte Leserinnen und Leser,\nmit großem Interesse verfolge ich die aktuelle Debatte über die vollständige Digitalisierung von Behörden und Alltagsdiensten. Zweifellos bietet der Verzicht auf Papier erhebliche Vorteile: Anträge lassen sich rund um die Uhr einreichen, Bearbeitungszeiten verkürzen sich und die Umwelt wird deutlich entlastet.\nGleichzeitig darf man nicht übersehen, dass eine rein digitale Infrastruktur ältere Bürgerinnen und Bürger sowie Menschen ohne sichere IT-Kenntnisse ausgrenzen kann. Hinzu kommen berechtigte Fragen nach Datenschutz und Ausfallsicherheit.\nMeines Erachtens liegt die überzeugendste Lösung in einem zweigleisigen Modell: Digitale Angebote sollten als schneller Standard ausgebaut werden, während persönliche Beratungsstellen als barrierefreie Alternative erhalten bleiben.\nMit freundlichen Grüßen\nTarik El Amrani',
    speakingPresentation: 'Smartphones & Umweltschutz: Reparieren statt wegwerfen',
    speakingDiscussion: 'Sollte es für Elektronikgeräte eine gesetzliche Pflicht zur leichten Reparierbarkeit geben?',
    speakingPlan: 'Planen Sie gemeinsam eine Umweltschutz-Aktion (z. B. Müllsammeltag & Tauschbörse) in Ihrer Stadt.',
    picturePrompt: 'Freiwillige reparieren in einem hellen Repair-Café gemeinsam Fahrräder und Kleingeräte.',
  },
  {
    id: 'em06',
    domain: 'Gesundheit & Ernährung',
    theme: 'Gesunde Ernährung, Bewegung & Stressabbau im Beruf',
    city: 'Zürich',
    country: 'Schweiz',
    institution: 'Gesundheitsnetzwerk Ernährung & Bewegung',
    shortTitle: 'Ausgewogene Pausenverpflegung im Arbeitsalltag',
    shortHeading: 'Frische Mittagsmahlzeiten steigern Konzentration und Wohlbefinden',
    shortBody: 'Wer im stressigen Berufs- oder Studienalltag mittags nur zuckerreiche Snacks isst, spürt am Nachmittag rasch Müdigkeit und Konzentrationsverlust. Ernährungswissenschaftler empfehlen Vollkornprodukte, frisches Gemüse, ausreichend Wasser und eine bewusste Pause von mindestens zwanzig Minuten abseits des Bildschirms.',
    articleTitle: 'Gesund bleiben trotz Vollzeitjob: Kleine Routinen mit großer Wirkung',
    articleLead: 'Viele Berufstätige nehmen sich vor, gesünder zu leben, scheitern aber oft an zu strengen Diäten oder unrealistischen Sportplänen.',
    articleDetail1: 'Studien zeigen, dass bereits 30 Minuten zügiges Gehen pro Tag — etwa auf dem Arbeitsweg — das Risiko für Herz-Kreislauf-Erkrankungen deutlich senkt.',
    articleDetail2: 'Auch beim Essen zählt Kontinuität statt Perfektion: Wer dreimal pro Woche selbst frisch kocht und verarbeitete Fertiggerichte reduziert, verbessert seine Energie nachhaltig.',
    articleContrast: 'Extreme Verbote hingegen führen häufig zu Heißhunger und Stress, sodass gute Vorsätze nach wenigen Wochen aufgegeben werden.',
    articleConclusion: 'Immer mehr Arbeitgeber unterstützen deshalb Betriebssport, ergonomische Arbeitsplätze und gesunde Kantinenangebote.',
    mcQ1: ['Warum scheitern laut Artikel viele Vorsätze für ein gesünderes Leben?', 'Weil Diäten und Sportpläne oft zu streng und unrealistisch sind', 'Weil Sport im Freien grundsätzlich wirkungslos ist', 'Weil es in Supermärkten kein Gemüse gibt'],
    mcQ2: ['Welche tägliche Bewegung bringt bereits deutliche gesundheitliche Vorteile?', '30 Minuten zügiges Gehen im Alltag', 'Mindestens vier Stunden Krafttraining jeden Abend', 'Ausschließlich Wettkampfsport am Wochenende'],
    mcQ3: ['Was empfehlen Experten für die Mittagspause im Beruf?', 'Vollwertiges Essen, Wasser und 20 Minuten Pause ohne Bildschirm', 'Schnelle Süßigkeiten direkt vor dem Computer', 'Die Mittagspause komplett ausfallen zu lassen'],
    mcQ4: ['Welche Folge haben extreme Essensverbote häufig?', 'Heißhunger, Stress und schnelles Aufgeben', 'Sofortige dauerhafte Entspannung', 'Bessere Konzentration nach zwei Tagen'],
    mcQ5: ['Wie reagieren immer mehr Arbeitgeber auf dieses Thema?', 'Mit Betriebssport, Ergonomie und gesünderer Kantine', 'Durch längere Bildschirmzeiten ohne Pausen', 'Mit dem Verbot von selbst mitgebrachtem Essen'],
    adTitle: 'Kochkurs „Schnell & Gesund im Berufsalltag“',
    adBody: 'Praxiskurs an 4 Abenden: einfache, günstige Rezepte zum Vorkochen (Meal Prep) für Arbeit und Uni. Viele Krankenkassen erstatten bis zu 80 %.',
    adSituation: 'Nadia arbeitet im Schichtdienst und sucht einen abendlichen Kochkurs für gesunde, schnelle Gerichte, der von der Krankenkasse bezuschusst wird.',
    xSituation: 'Ein Profi-Bergsteiger sucht eine geführte Expedition auf einen Achttausender im Himalaya.',
    listeningSpeaker1: 'Ernährungsberaterin Frau Keller',
    listeningSpeaker2: 'Kursteilnehmer Bilal',
    dialogue: [
      'Hallo Bilal, was fällt Ihnen im Alltag beim Thema gesunde Ernährung momentan am schwersten?',
      'Ganz ehrlich: Wenn ich spät von der Arbeit nach Hause komme, bin ich zu müde zum Kochen und bestelle oft Fast Food.',
      'Das kennen fast alle Berufstätigen! Mein Tipp ist einfaches Vorkochen am Sonntag: Eine große Portion Linsensuppe oder Ofengemüse reicht für zwei Abende.',
      'Das klingt wirklich machbar — und es spart nebenbei auch noch deutlich Geld im Monat!',
    ],
    writingPromptDe: 'Ihr Betrieb plant eine Umfrage zur Verbesserung von Gesundheit und Ernährung am Arbeitsplatz. Schreiben Sie eine E-Mail an den Betriebsrat mit 3 konkreten Vorschlägen (Kantine/Obstkorb, bewegte Pause, ergonomische Stühle) und begründen Sie Ihren Nutzen.',
    writingPromptAr: 'تجري شركتك استطلاعاً لتحسين الصحة والتغذية في مكان العمل. اكتب بريداً لمجلس الموظفين بثلاثة مقترحات عملية (المقصف/الفواكه، استراحة حركية، كراسي مريحة) مع تعليل فائدتها.',
    writingModelB1: 'Sehr geehrter Betriebsrat,\nich finde es super, dass Sie unsere Ideen für mehr Gesundheit am Arbeitsplatz sammeln.\nIch habe drei Vorschläge: Erstens wäre ein frischer Obstkorb in der Küche toll. Zweitens könnten wir nachmittags eine kurze 10-Minuten-Bewegungspause machen. Drittens brauchen viele Kollegen bessere Bürostühle für den Rücken.\nIch bin sicher, dass wir dadurch alle motivierter und gesünder arbeiten.\nMit freundlichen Grüßen\nBilal Rami',
    writingModelB2: 'Sehr geehrte Damen und Herren des Betriebsrats,\nmit großer Freude habe ich gelesen, dass unser Unternehmen neue Maßnahmen zur betrieblichen Gesundheitsförderung plant. Gern möchte ich hierzu drei praxisnahe Vorschläge einbringen.\nErstens würde ein vielfältigeres, frisches Angebot in der Kantine sowie ein wöchentlicher Obstkorb helfen, ungesunde Zwischenmahlzeiten zu vermeiden. Zweitens schlage ich freiwillige, zehnminütige Bewegungspausen am Nachmittag vor, um Verspannungen durch langes Sitzen vorzubeugen. Drittens wäre eine schrittweise Ausstattung mit ergonomischen, höhenverstellbaren Schreibtischen eine sinnvolle Investition, die nachweislich Krankheitstage reduziert.\nVielen Dank für die Möglichkeit zur Mitgestaltung.\nMit freundlichen Grüßen\nBilal Rami',
    speakingPresentation: 'Gesunde Ernährung trotz Zeitmangel: Wie gelingt gutes Essen im Arbeits- und Studienalltag?',
    speakingDiscussion: 'Sollten stark gezuckerte Getränke und Fertigprodukte höher besteuert werden?',
    speakingPlan: 'Planen Sie gemeinsam einen internationalen Kochabend mit gesunden Gerichten aus verschiedenen Ländern.',
    picturePrompt: 'Kollegen genießen gemeinsam in einer hellen Betriebskantine frische Salate und Vollkornbrote.',
  },
  {
    id: 'em07',
    domain: 'Krankenkasse & Vorsorge',
    theme: 'Gesetzliche Krankenkasse, Bonusprogramm & Vorsorge',
    city: 'Hamburg',
    country: 'Deutschland',
    institution: 'Gesundheitskasse Nord',
    shortTitle: 'Leistungen der gesetzlichen Krankenversicherung',
    shortHeading: 'Krankenkassen belohnen regelmäßige Vorsorge und Präventionskurse',
    shortBody: 'In Deutschland gilt eine allgemeine Krankenversicherungspflicht. Gesetzliche Krankenkassen übernehmen nicht nur Arztbesuche und Krankenhausbehandlungen, sondern bezuschussen oft auch zertifizierte Kurse für Rückentraining, Stressbewältigung oder Nichtraucherprogramme über attraktive Bonusprogramme.',
    articleTitle: 'Das deutsche Gesundheitssystem verstehen: Hausarzt, Facharzt und Krankmeldung',
    articleLead: 'Für Neuankömmlinge in Deutschland wirken Begriffe wie elektronische Arbeitsunfähigkeitsbescheinigung (eAU) oder Zuzahlung zunächst kompliziert.',
    articleDetail1: 'In den meisten Fällen ist die Hausarztpraxis die erste Anlaufstelle; bei Bedarf stellt sie eine Überweisung an einen Facharzt aus.',
    articleDetail2: 'Seit der Einführung der elektronischen Krankmeldung ruft der Arbeitgeber die Bescheinigung direkt digital bei der Krankenkasse ab — der Arbeitnehmer muss sich dennoch unverzüglich morgens krankmelden.',
    articleContrast: 'Für echte Lebensgefahr gilt europaweit die Notrufnummer 112, während bei nicht lebensbedrohlichen Beschwerden am Wochenende der ärztliche Bereitschaftsdienst unter 116 117 hilft.',
    articleConclusion: 'Wer die Unterschiede zwischen Hausarzt, Bereitschaftsdienst und Notaufnahme kennt, erhält im Krankheitsfall schneller die passende Hilfe.',
    mcQ1: ['Wer ist bei normalen Beschwerden meist die erste Anlaufstelle?', 'Die Hausarztpraxis vor Ort', 'Immer sofort die Krankenhaus-Notaufnahme', 'Die Stadtverwaltung'],
    mcQ2: ['Was gilt trotz elektronischer Krankmeldung (eAU) für Arbeitnehmer?', 'Man muss den Arbeitgeber trotzdem sofort morgens informieren', 'Man braucht dem Chef gar nichts mehr mitzuteilen', 'Man muss drei Papierbriefe per Post schicken'],
    mcQ3: ['Welche Nummer hilft am Wochenende bei nicht lebensbedrohlichen Beschwerden?', 'Der ärztliche Bereitschaftsdienst unter 116 117', 'Die Auskunft der Deutschen Bahn', 'Die Servicenummer des Supermarkts'],
    mcQ4: ['Welche Zusatzleistungen fördern viele Krankenkassen finanziell?', 'Zertifizierte Präventionskurse für Rücken und Stressabbau', 'Private Urlaubsflüge ans Meer', 'Den Kauf neuer Spielkonsolen'],
    mcQ5: ['Wofür ist die Notrufnummer 112 ausschließlich vorgesehen?', 'Für akute, lebensbedrohliche medizinische Notfälle', 'Für normale Rezeptverlängerungen', 'Für die Vereinbarung von Impfterminen in zwei Monaten'],
    adTitle: 'Gesundheitskasse Nord · Info-Sprechstunde',
    adBody: 'Kostenlose Beratung auf Deutsch, Arabisch und Französisch zu Familienversicherung, Bonusprogramm und eAU. Termin online oder telefonisch.',
    adSituation: 'Omar fängt bald seine Ausbildung an und sucht eine kostenlose Beratung zur Anmeldung bei einer gesetzlichen Krankenkasse.',
    xSituation: 'Eine Opernsängerin sucht einen Maßschneider für historische Bühnenkostüme.',
    listeningSpeaker1: 'Kundenberaterin Frau Brandt',
    listeningSpeaker2: 'Azubi Omar',
    dialogue: [
      'Herzlich willkommen bei der Gesundheitskasse Nord! Sie starten im September Ihre Ausbildung — möchten Sie sich als Mitglied anmelden?',
      'Ja, genau! Mein Ausbildungsbetrieb braucht eine Mitgliedsbescheinigung, und ich habe gehört, es gibt ein Bonusprogramm für Sportvereine.',
      'Richtig, sobald Sie uns Ihren Ausbildungsvertrag schicken, melden wir Ihren Beginn elektronisch direkt an Ihren Arbeitgeber. Über die App können Sie Sport- und Vorsorgenachweise hochladen.',
      'Super, das ist viel einfacher als ich dachte! Vielen Dank für die klare Erklärung.',
    ],
    writingPromptDe: 'Sie beginnen nächsten Monat eine neue Arbeitsstelle bzw. Ausbildung und benötigen eine Mitgliedsbescheinigung Ihrer Krankenkasse sowie Auskunft zum Zuschuss für einen Rückenkurs. Schreiben Sie eine formelle E-Mail an Ihre Krankenkasse.',
    writingPromptAr: 'تبدأ عملاً أو تكويناً جديداً الشهر القادم وتحتاج شهادة عضوية من التأمين الصحي ومعلومات عن دعم دورة تمارين الظهر. اكتب بريداً رسمياً لشركة التأمين الصحي.',
    writingModelB1: 'Sehr geehrte Damen und Herren,\nab dem 1. September beginne ich eine neue Ausbildung in Hamburg. Mein Arbeitgeber benötigt dafür bitte eine aktuelle Mitgliedsbescheinigung.\nAußerdem möchte ich fragen, ob Sie einen zertifizierten Rückenkurs im Fitnessstudio finanziell unterstützen. Über eine kurze Antwort freue ich mich.\nMit freundlichen Grüßen\nOmar Haddad',
    writingModelB2: 'Sehr geehrte Damen und Herren,\nda ich zum 1. September ein neues Ausbildungsverhältnis bei der Firma NordTech GmbH antrete, bitte ich Sie freundlich um die Übermittlung meiner elektronischen Mitgliedsbescheinigung an meinen zukünftigen Arbeitgeber sowie um eine Kopie für meine Unterlagen.\nDarüber hinaus interessiere ich mich für Ihr Präventionsangebot: Könnten Sie mir bitte mitteilen, welchen prozentualen Zuschuss ich für einen zertifizierten Rückenkurs erhalte und welche Nachweise hierfür erforderlich sind?\nVielen Dank im Voraus für Ihre Unterstützung.\nMit freundlichen Grüßen\nOmar Haddad',
    speakingPresentation: 'Vorsorge statt Nachsorge: Warum regelmäßige Gesundheitschecks wichtig sind',
    speakingDiscussion: 'Sollten Krankenkassen Menschen, die regelmäßig Sport treiben, niedrigere Beiträge anbieten?',
    speakingPlan: 'Planen Sie gemeinsam einen kurzen Info-Flyer über das deutsche Gesundheitssystem für neue Kursteilnehmer.',
    picturePrompt: 'Eine Beraterin erklärt einem jungen Mann an einem modernen Beratungstisch die Leistungen einer Krankenkasse.',
  },
  {
    id: 'em08',
    domain: 'Weiterbildung & Anerkennung',
    theme: 'Berufsanerkennung, Fachsprachkurs & lebenslanges Lernen',
    city: 'Köln',
    country: 'Deutschland',
    institution: 'IQ Netzwerk Berufsanerkennung',
    shortTitle: 'Schritte zur Anerkennung ausländischer Abschlüsse',
    shortHeading: 'Kostenlose Beratungsstellen begleiten Fachkräfte durch das Anerkennungsverfahren',
    shortBody: 'Wer im Ausland einen Berufs- oder Hochschulabschluss erworben hat, kann dessen Gleichwertigkeit in Deutschland offiziell prüfen lassen. Beratungsstellen des IQ-Netzwerks helfen kostenlos beim Zusammenstellen der beglaubigten Übersetzungen und informieren über finanzielle Fördermöglichkeiten für Anpassungskurse.',
    articleTitle: 'Lebenslanges Lernen: Warum Weiterbildung heute unverzichtbar ist',
    articleLead: 'In fast allen Branchen verändern neue Software, gesetzliche Vorschriften und internationale Standards den Berufsalltag in immer kürzerem Rhythmus.',
    articleDetail1: 'Berufsbegleitende Online-Kurse und modulare Zertifikate ermöglichen es Fachkräften, neue Kompetenzen ohne Unterbrechung der Erwerbstätigkeit zu erwerben.',
    articleDetail2: 'Die Agentur für Arbeit sowie viele Bundesländer fördern anerkannte Weiterbildungen über Bildungsgutscheine, sodass die Kursgebühren oft vollständig übernommen werden.',
    articleContrast: 'Dennoch beklagen viele Arbeitnehmer Zeitmangel: Ohne eine feste Freistellung durch den Arbeitgeber bleibt Lernen neben Familie und Vollzeitjob anstrengend.',
    articleConclusion: 'Unternehmen, die bezahlte Lernzeit anbieten, profitieren von motivierten Teams und geringerer Fluktuation.',
    mcQ1: ['Wie können Berufstätige Weiterbildung oft finanzieren?', 'Über Bildungsgutscheine und Förderprogramme der Bundesländer', 'Ausschließlich durch private Kredite mit hohen Zinsen', 'Weiterbildungen sind in Deutschland generell kostenfrei ohne Antrag'],
    mcQ2: ['Welches Hindernis nennen viele Arbeitnehmer laut Artikel?', 'Zeitmangel neben Vollzeitjob und familiären Pflichten', 'Zu wenige verfügbare Online-Kurse', 'Fehlendes Interesse der Betriebe an qualifiziertem Personal'],
    mcQ3: ['Wobei hilft das IQ-Netzwerk Fachkräften aus dem Ausland?', 'Bei Unterlagen, Übersetzungen und Wegen zur Berufsanerkennung', 'Beim Verkauf privater Gebrauchtwagen', 'Bei der Vermietung von Ferienwohnungen'],
    mcQ4: ['Welchen Vorteil haben Unternehmen, die bezahlte Lernzeit ermöglichen?', 'Höhere Motivation und weniger Personalwechsel im Team', 'Deutlich kürzere Öffnungszeiten', 'Verzicht auf jegliche Qualitätskontrollen'],
    mcQ5: ['Warum wird lebenslanges Lernen immer wichtiger?', 'Weil Technik, Software und Standards sich laufend weiterentwickeln', 'Weil Berufsabschlüsse nach zwei Jahren verfallen', 'Weil Schulen keine Abschlüsse mehr vergeben'],
    adTitle: 'IQ-Beratungsstelle: Anerkennung & Fachsprachkurs',
    adBody: 'Individuelle Prüfung Ihrer Diplome, Infos zum Anerkennungszuschuss und Vermittlung in berufsbezogene B2/C1-Kurse (DeuFöV).',
    adSituation: 'Hajar ist gelernte Buchhalterin aus Marokko und möchte ihren Abschluss in Deutschland anerkennen lassen sowie einen berufsbezogenen B2-Kurs finden.',
    xSituation: 'Ein Freizeitkapitän möchte einen Segelschein für das offene Mittelmeer erwerben.',
    listeningSpeaker1: 'Anerkennungsberater Herr Vogel',
    listeningSpeaker2: 'Fachkraft Hajar',
    dialogue: [
      'Guten Tag Frau Hajar! Sie haben Ihre Zeugnisse und die Arbeitsbescheinigungen mitgebracht — sehr gut vorbereitet!',
      'Danke Herr Vogel! Wie lange dauert das Anerkennungsverfahren ungefähr, nachdem ich alle beglaubigten Übersetzungen eingereicht habe?',
      'In der Regel erhalten Sie innerhalb von drei Monaten Ihren Bescheid. Parallel dazu empfehle ich Ihnen einen berufsbezogenen B2-Sprachkurs, der über die Agentur für Arbeit gefördert wird.',
      'Perfekt, das passt wunderbar zu meinem Zeitplan. Können Sie mir das Antragsformular direkt mitgeben?',
    ],
    writingPromptDe: 'Sie möchten einen berufsbezogenen B2-Kurs (oder eine Weiterbildung) besuchen und bitten Ihren Arbeitgeber um Zustimmung zu flexiblen Arbeitszeiten an zwei Abenden pro Woche. Erläutern Sie Ziel, Nutzen für die Firma und konkreten Zeitplan.',
    writingPromptAr: 'تريد الالتحاق بدورة لغة مهنية B2 (أو تكوين مستمر) وتطلب من صاحب العمل الموافقة على مرونة ساعات العمل مساء يومين في الأسبوع. اشرح الهدف والفائدة للشركة والجدول الزمني.',
    writingModelB1: 'Sehr geehrte Frau Klein,\nich möchte ab Oktober einen berufsbezogenen Deutschkurs auf dem Niveau B2 besuchen. Der Kurs findet dienstags und donnerstags von 17:30 bis 20:00 Uhr statt.\nDafür müsste ich an diesen beiden Tagen schon um 16:30 Uhr gehen und würde die Stunden morgens früher anfangen. Der Kurs hilft mir, Kunden und Kollegen noch besser zu beraten.\nWäre diese Lösung für Sie in Ordnung?\nMit freundlichen Grüßen\nHajar Idrissi',
    writingModelB2: 'Sehr geehrte Frau Klein,\num meine fachsprachliche Sicherheit im Kundenkontakt und bei der schriftlichen Dokumentation weiter auszubauen, plane ich ab dem 1. Oktober die Teilnahme an einem berufsbezogenen B2-Lehrgang. Der Unterricht findet jeweils dienstags und donnerstags ab 17:30 Uhr statt.\nIch möchte Sie daher höflich fragen, ob ich an diesen beiden Tagen bereits um 16:30 Uhr Feierabend machen und die fehlende Zeit durch einen früheren Arbeitsbeginn ab 7:30 Uhr vollständig ausgleichen dürfte. Ich bin überzeugt, dass diese Weiterbildung direkt der Qualität unserer Teamarbeit zugutekommt.\nÜber ein kurzes persönliches Gespräch hierzu würde ich mich sehr freuen.\nMit freundlichen Grüßen\nHajar Idrissi',
    speakingPresentation: 'Lebenslanges Lernen: Online-Kurse versus Präsenzunterricht in der Erwachsenenbildung',
    speakingDiscussion: 'Sollte jeder Arbeitnehmer Anspruch auf fünf bezahlte Weiterbildungstage pro Jahr haben?',
    speakingPlan: 'Planen Sie gemeinsam eine Lerngruppe zur Vorbereitung auf eine berufsbezogene Sprachprüfung.',
    picturePrompt: 'Erwachsene Kursteilnehmer arbeiten in einem modernen Seminarraum gemeinsam an Laptops und Fachunterlagen.',
  },
  {
    id: 'em09',
    domain: 'ÖPNV & Mobilität',
    theme: 'Deutschlandticket, Pendeln & nachhaltige Mobilität',
    city: 'Düsseldorf',
    country: 'Deutschland',
    institution: 'Verkehrsverbund Rhein-Ruhr',
    shortTitle: 'Mit einem Abo durch ganz Deutschland pendeln',
    shortHeading: 'Einheitliches Nahverkehrsticket erleichtert Berufspendlern den Umstieg',
    shortBody: 'Seit der Einführung des bundesweiten Nahverkehrstickets können Berufspendler alle Busse, Straßenbahnen, U-Bahnen und Regionalzüge mit einem einzigen digitalen Abonnement nutzen. Besonders attraktiv wird das Modell als Jobticket, wenn Arbeitgeber zusätzlich einen Zuschuss zahlen.',
    articleTitle: 'Täglich zur Arbeit: Auto, Fahrrad oder Regionalbahn?',
    articleLead: 'Millionen Menschen legen jeden Morgen weite Wege zwischen Wohnort und Arbeitsplatz zurück — oft begleitet von Staus oder Zugverspätungen.',
    articleDetail1: 'In dicht besiedelten Ballungsräumen bietet die Kombination aus Fahrrad und S-Bahn häufig die verlässlichste Fahrzeit, da Parkplatzsuche entfällt.',
    articleDetail2: 'Auf dem Land hingegen bleiben viele Berufstätige mangels dichter Busverbindungen weiterhin auf ein eigenes Auto oder Fahrgemeinschaften angewiesen.',
    articleContrast: 'Kritiker fordern daher, nicht nur Ticketpreise zu senken, sondern vor allem massiv in pünktliche Schienennetze und sichere Radwege zu investieren.',
    articleConclusion: 'Die Verkehrswende gelingt nur, wenn öffentliche Verkehrsmittel im Alltag zuverlässig, sauber und einfach buchbar sind.',
    mcQ1: ['Wodurch wird das Nahverkehrsticket für Arbeitnehmer noch günstiger?', 'Durch einen zusätzlichen Arbeitgeberzuschuss als Jobticket', 'Wenn man jede Fahrt einzeln am Automaten zahlt', 'Nur bei Fahrten im Fernverkehr mit dem ICE'],
    mcQ2: ['Warum nutzen viele Menschen auf dem Land weiter das Auto?', 'Weil dort oft noch dichte Bus- und Bahnverbindungen fehlen', 'Weil Fahrräder dort gesetzlich verboten sind', 'Weil es auf dem Land keine Arbeitsplätze gibt'],
    mcQ3: ['Was fordern Kritiker neben günstigen Ticketpreisen?', 'Hohe Investitionen in Pünktlichkeit, Schienen und Radwege', 'Die Abschaffung von Regionalzügen am Wochenende', 'Höhere Parkgebühren ausschließlich für Fahrräder'],
    mcQ4: ['Welchen Vorteil hat die Kombination Fahrrad + S-Bahn in Großstädten?', 'Planbare Fahrzeit ohne lästige Parkplatzsuche', 'Kostenlose Mitnahme eines eigenen PKW', 'Garantierte Ankunft in unter fünf Minuten'],
    mcQ5: ['Wann gelingt laut Artikel die Verkehrswende?', 'Wenn Busse und Bahnen zuverlässig, sauber und einfach nutzbar sind', 'Wenn alle Pendler auf das Homeoffice verzichten', 'Wenn nur noch nachts Züge fahren'],
    adTitle: 'Jobticket & E-Bike-Leasing für Pendler',
    adBody: 'Vergleichen Sie Arbeitgeber-Jobtickets, Park-&-Ride-Angebote und steuerbegünstigtes Dienstrad-Leasing in NRW. Kostenlose Pendler-App.',
    adSituation: 'Lukas pendelt täglich 20 Kilometer in die Innenstadt und sucht Informationen zu Arbeitgeber-Jobticket und Dienstrad-Leasing.',
    xSituation: 'Eine Konditorei sucht einen Großhändler für belgische Kuvertüre in 50-Kilo-Säcken.',
    listeningSpeaker1: 'Pendlerin Sara',
    listeningSpeaker2: 'Kollege Jonas',
    dialogue: [
      'Sag mal Jonas, fährst du jetzt wirklich jeden Tag mit dem Zug statt mit dem Auto ins Büro?',
      'Ja, seit unser Chef das Jobticket bezuschusst! Ich lese morgens im Zug 25 Minuten lang in Ruhe statt im Autobahnstau zu stehen.',
      'Und was machst du, wenn die Regionalbahn mal Verspätung hat?',
      'Dank der Echtzeit-App sehe ich Störungen schon vor der Haustür und kann im Notfall rechtzeitig auf die S-Bahn ausweichen.',
    ],
    writingPromptDe: 'Beschwerde an den Verkehrsbetrieb: Auf Ihrer täglichen Bus- und Bahnlinie fallen seit zwei Wochen regelmäßig Morgenverbindungen ohne rechtzeitige Anzeige aus. Schildern Sie die Auswirkungen auf Ihren Arbeitsweg und bitten Sie um klare Maßnahmen sowie Entschädigung/Info.',
    writingPromptAr: 'شكوى لشركة النقل: تتعطل رحلات الصباح بانتظام منذ أسبوعين على خط الحافلة أو القطار اليومي دون إشعار مسبق. اشرح تأثير ذلك على طريق عملك واطلب حلولاً ومعلومات واضحة.',
    writingModelB1: 'Sehr geehrte Damen und Herren,\nich bin seit einem Jahr Abonnent Ihres Verkehrsverbunds und fahre täglich mit der Linie RE4 zur Arbeit. Leider sind in den letzten zwei Wochen fünf Morgenzüge ausgefallen, ohne dass es rechtzeitig angezeigt wurde.\nDeshalb kam ich zweimal zu spät im Betrieb an. Ich bitte Sie, die Fahrgastinformation in der App zu verbessern und mir mitzuteilen, ob es eine Erstattung gibt.\nMit freundlichen Grüßen\nJonas Weber',
    writingModelB2: 'Sehr geehrte Damen und Herren,\nals langjähriger Abonnent Ihres Deutschlandtickets bin ich täglich auf eine verlässliche Verbindung der Linie RE4 um 7:12 Uhr angewiesen. Leider musste ich in den vergangenen zwei Wochen bereits fünf kurzfristige Zugausfälle erleben, die weder an den Bahnsteiganzeigen noch in Ihrer App rechtzeitig gemeldet wurden.\nDa dies wiederholt zu erheblichen Verspätungen an meinem Arbeitsplatz geführt hat, bitte ich Sie eindringlich um eine Stellungnahme zu den Ursachen sowie zu konkreten Maßnahmen für eine stabilere Pünktlichkeit. Zugleich bitte ich um Auskunft über bestehende Fahrgastrechte und mögliche Erstattungen.\nMit freundlichen Grüßen\nJonas Weber',
    speakingPresentation: 'Autofreie Innenstädte: Mehr Lebensqualität oder Nachteil für Handel und Pendler?',
    speakingDiscussion: 'Sollte der öffentliche Nahverkehr in Großstädten langfristig kostenlos angeboten werden?',
    speakingPlan: 'Sie organisieren für Ihr Team einen gemeinsamen Betriebsausflug ohne Auto. Planen Sie Anreise, Route und Kosten.',
    picturePrompt: 'Berufspendler steigen an einem modernen, sonnigen Bahnhof mit Fahrrädern in einen Regionalzug ein.',
  },
  {
    id: 'em10',
    domain: 'Verbraucher & Online-Verträge',
    theme: 'Online-Shopping, Widerrufsrecht & Verbraucherschutz',
    city: 'Basel',
    country: 'Schweiz',
    institution: 'Verbraucherzentrale D-A-CH',
    shortTitle: '14 Tage Widerrufsrecht beim Online-Kauf',
    shortHeading: 'Klare Rückgaberegeln schützen Käufer bei Online-Bestellungen',
    shortBody: 'Wer im Internet Kleidung, Elektronik oder Möbel bestellt, kann den Vertrag in der EU in der Regel innerhalb von 14 Tagen ohne Angabe von Gründen widerrufen. Verbraucherzentralen empfehlen dennoch, vor jeder Bestellung das Impressum des Shops, Versandkosten und Rücksendebedingungen sorgfältig zu prüfen.',
    articleTitle: 'Sicher online einkaufen: So erkennen Sie seriöse Shops und Abo-Fallen',
    articleLead: 'Online-Shopping spart im Alltag viel Zeit, doch gefälschte Bewertungen und versteckte Abonnements verunsichern viele Verbraucher.',
    articleDetail1: 'Seriöse Händler geben eine vollständige Geschäftsadresse, transparente Endpreise inklusive Mehrwertsteuer und sichere Zahlungsarten wie Rechnung oder Käuferschutz an.',
    articleDetail2: 'Bei Handy- und Fitnessstudio-Verträgen hat die jüngste Reform automatische Vertragsverlängerungen deutlich verbraucherfreundlicher gemacht: Nach der Mindestlaufzeit sind sie nun monatlich kündbar.',
    articleContrast: 'Vorsicht ist dagegen bei extrem niedrigen Lockangeboten geboten, die ausschließlich Vorkasse per Überweisung akzeptieren — hier droht Totalverlust.',
    articleConclusion: 'Wer Belege digital speichert und Kündigungsfristen im Kalender notiert, behält stets die volle Kontrolle über seine laufenden Verträge.',
    mcQ1: ['Woran erkennt man laut Artikel einen seriösen Online-Shop?', 'Vollständiges Impressum, transparente Endpreise und sichere Zahlungsarten', 'Extrem niedrige Preise ausschließlich gegen Vorkasse', 'Fehlende Kontaktdaten und nur positive Kurzkommentare'],
    mcQ2: ['Was hat sich bei vielen Laufzeitverträgen (z. B. Handy, Fitnessstudio) verbessert?', 'Nach der Mindestlaufzeit gilt eine monatliche Kündbarkeit', 'Verträge verlängern sich automatisch um fünf Jahre', 'Kündigungen sind nur noch persönlich vor Ort erlaubt'],
    mcQ3: ['Wie lange gilt in der EU standardmäßig das Widerrufsrecht im Online-Handel?', 'In der Regel 14 Tage ohne Angabe von Gründen', 'Höchstens 24 Stunden nach Klick', 'Nur bei einem Einkaufswert über 500 Euro'],
    mcQ4: ['Wovor warnt der Artikel ausdrücklich?', 'Vor extrem billigen Shops, die nur Vorkasse per Überweisung erlauben', 'Vor dem Speichern von Rechnungen', 'Vor dem Vergleich mehrerer Anbieter'],
    mcQ5: ['Welchen praktischen Tipp gibt der Text zum Schluss?', 'Belege speichern und Kündigungsfristen im Kalender vermerken', 'Alle Verträge immer mündlich abschließen', 'Passwörter auf dem Bildschirm notieren'],
    adTitle: 'Verbraucherberatung: Online-Kauf & Verträge',
    adBody: 'Hilfe bei falscher Lieferung, defekter Ware, Abo-Fallen und Kündigungsschreiben. Musterbriefe kostenlos zum Download.',
    adSituation: 'Amine hat online einen beschädigten Laptop erhalten und der Händler verweigert die Rücknahme; er sucht Musterbriefe und Verbraucherhilfe.',
    xSituation: 'Ein Astronomie-Verein sucht ein gebrauchtes Großteleskop für eine Sternwarte in den Alpen.',
    listeningSpeaker1: 'Verbraucherberaterin Frau König',
    listeningSpeaker2: 'Kunde Amine',
    dialogue: [
      'Guten Tag! Sie haben Probleme mit einer Online-Bestellung — was genau ist passiert?',
      'Ich habe vor acht Tagen Kopfhörer bestellt, aber das Paket kam beschädigt an und der Verkäufer will nur einen Gutschein statt mein Geld zurückgeben.',
      'Keine Sorge: Innerhalb der 14-tägigen Widerrufsfrist und bei beschädigter Ware haben Sie Anspruch auf Rückerstattung oder einwandfreie Ersatzlieferung.',
      'Vielen Dank! Ich schicke dem Händler noch heute ein schriftliches Widerrufsschreiben mit Fotos des Schadens.',
    ],
    writingPromptDe: 'Reklamations-E-Mail an einen Online-Shop: Sie haben vor einer Woche ein Tablet für Ihren Deutschkurs bestellt, doch das Gerät kam mit beschädigtem Display an und das Ladekabel fehlt. Schildern Sie den Schaden, fordern Sie Ersatz oder Rückerstattung und setzen Sie eine Frist von 10 Tagen.',
    writingPromptAr: 'بريد تظلم لمتجر إلكتروني: طلبت جهازاً لوحياً لدورتك اللغوية قبل أسبوع، لكنه وصل بشاشة متضررة وبدون شاحن. صف المشكلة واطلب بديلاً أو استرداد المبلغ وحدد مهلة 10 أيام.',
    writingModelB1: 'Sehr geehrte Damen und Herren,\nam 4. Mai habe ich in Ihrem Online-Shop ein Tablet bestellt (Bestellnummer 84921). Leider kam das Paket gestern beschädigt an: Das Display hat einen Riss und das Ladekabel fehlt komplett.\nIch bitte Sie deshalb um ein neues, fehlerfreies Gerät oder um die Rückerstattung des Kaufpreises innerhalb von 10 Tagen. Fotos des Schadens habe ich angehängt.\nMit freundlichen Grüßen\nAmine Tahiri',
    writingModelB2: 'Sehr geehrte Damen und Herren,\nam 4. Mai habe ich über Ihren Online-Shop ein Lerntablet (Bestellnummer 84921, Rechnungsbetrag 249,00 Euro) erworben. Bei der gestrigen Lieferung musste ich jedoch erhebliche Mängel feststellen: Der Bildschirm weist einen deutlichen Riss auf, und zudem fehlt das im Lieferumfang angegebene Ladekabel vollständig.\nDa ich das Gerät dringend für meinen Unterricht benötige, mache ich hiermit von meinem Gewährleistungsrecht Gebrauch und bitte Sie um eine kostenfreie Ersatzlieferung oder die vollständige Erstattung des Kaufpreises innerhalb von zehn Tagen, spätestens bis zum 22. Mai. Entsprechende Fotos sowie eine Kopie der Rechnung liegen dieser E-Mail bei.\nMit freundlichen Grüßen\nAmine Tahiri',
    speakingPresentation: 'Online-Handel versus lokale Geschäfte: Wie verändert das Internet unsere Innenstädte?',
    speakingDiscussion: 'Sollten kostenlose Rücksendungen im Online-Handel aus Umweltschutzgründen abgeschafft werden?',
    speakingPlan: 'Sie möchten für Ihre Lerngruppe gemeinsam neue Kursbücher und Wörterbücher bestellen. Planen Sie Auswahl, Rabatt und Bezahlung.',
    picturePrompt: 'Ein Kunde prüft zu Hause sorgfältig eine Online-Bestellung und vergleicht die Ware mit dem Lieferschein.',
  },
];

const PURE_DISTRACTOR_HEADINGS_B1B2 = [
  'Historisches Segelschiff eröffnet Museum im Nordseehafen',
  'Neue Regelung für Winterreifen im Hochgebirge ab November',
  'Unbekannte Vogelart erstmals im Stadtwald beobachtet',
  'Opernhaus präsentiert Sommerprogramm unter freiem Himmel',
  'Archäologen entdecken römische Münzen beim Straßenbau',
  'Sternwarte lädt zur langen Nacht der Planeten ein',
  'Traditionelle Bäckerei feiert 125-jähriges Firmenjubiläum',
  'Botanischer Garten eröffnet neues Tropenhaus im Frühling',
] as const;

const FILLER_ADS_B1B2: readonly [string, string][] = [
  ['Klavier- & Gitarrenunterricht für Anfänger', 'Einzelunterricht abends und samstags, Leihinstrumente im ersten Monat kostenlos.'],
  ['Stadtführung „Historische Altstadt“', 'Jeden Sonntag um 11 Uhr ab Rathausplatz, Dauer 90 Minuten, 12 Euro pro Person.'],
  ['Umzugs-Sprinter günstig am Wochenende', 'Transporter inkl. 200 Frei-Kilometern und Sackkarre ab 49 Euro pro Tag.'],
  ['Hundeschule „Pfote & Partner“', 'Welpengruppe und Alltagstraining am Stadtpark, unverbindliche Schnupperstunde.'],
];

const L1_KEYS_10 = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'] as const;
const L1_KEYS_7 = ['a', 'b', 'c', 'd', 'e', 'f', 'g'] as const;
const AD_KEYS_12 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'] as const;

function buildMidLesenSet(
  provider: LiveExamProvider,
  level: 'B1' | 'B2',
  part: LiveLesenPart,
  s: MidScenarioSeed,
  idx: number
): TelcLesenSet {
  const n = MID_EXPANSION_SCENARIOS.length;
  const pick5 = [0, 1, 2, 3, 4].map((offset) => MID_EXPANSION_SCENARIOS[(idx + offset) % n]);
  const provLabel = provider === 'telc' ? 'telc' : provider === 'goethe' ? 'Goethe' : 'ÖSD';
  const theme = `${s.domain}: ${s.theme} (${provLabel} ${level} · Paket ${idx + 1})`;

  if (part === 'teil1') {
    if (provider === 'goethe') {
      return {
        theme,
        partTitleDe: `Goethe-Zertifikat ${level} Lesen Teil 1 · Blogbeitrag & Meinungsreportage`,
        instructionsDe: 'Lesen Sie den Blogbeitrag aus dem Alltag in Deutschland und entscheiden Sie für jede Aufgabe die richtige Antwort (a, b oder c).',
        instructionsAr: 'اقرأ المقال/المدونة بعناية واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال.',
        texts: [
          {
            id: `${s.id}-g1`,
            label: `Blogbeitrag · ${s.domain}`,
            title: s.articleTitle,
            body: `${s.articleLead}\n\n${s.articleDetail1} ${s.articleDetail2}\n\n${s.articleContrast}\n\n${s.articleConclusion}`,
          },
        ],
        questions: [s.mcQ1, s.mcQ2, s.mcQ3, s.mcQ4, s.mcQ5].map(([prompt, right, w1, w2], qIdx) => ({
          id: `q-${qIdx + 1}`,
          number: qIdx + 1,
          prompt,
          options: [
            { key: 'a', label: right },
            { key: 'b', label: w1 },
            { key: 'c', label: w2 },
          ],
          correctKey: 'a',
          explanationDe: `Richtig: „${right}“ entspricht exakt der Aussage im Beitrag.`,
          explanationAr: `صحيح: الإجابة «${right}» تتطابق مع ما ورد في المقال.`,
        })),
      };
    }

    const isOesd = provider === 'oesd';
    const keys = isOesd ? L1_KEYS_7 : L1_KEYS_10;
    const distractorCount = isOesd ? 2 : 5;
    const distractors = Array.from({ length: distractorCount }, (_, dIdx) =>
      PURE_DISTRACTOR_HEADINGS_B1B2[(idx + dIdx) % PURE_DISTRACTOR_HEADINGS_B1B2.length]
    );
    const refList = [
      ...pick5.map((item, i) => ({ key: keys[i], text: item.shortHeading })),
      ...distractors.map((txt, i) => ({ key: keys[5 + i], text: txt })),
    ];

    return {
      theme,
      partTitleDe: isOesd
        ? `ÖSD ${level} Lesen Teil 1 · Globalverstehen (5 Kurztexte & 7 Überschriften a–g)`
        : `Lesen · Teil 1 (Globalverstehen · 5 Kurztexte & 10 Überschriften a–j)`,
      instructionsDe: isOesd
        ? 'Lesen Sie die 5 Kurztexte und ordnen Sie jedem Text die passende Überschrift (a–g) zu.'
        : 'Lies die 5 Texte und die 10 Überschriften (a–j). Entscheide für jeden Text, welche Überschrift am besten passt.',
      instructionsAr: isOesd
        ? 'اقرأ النصوص الخمسة واختر لكل نص العنوان المناسب (a–g).'
        : 'اقرأ النصوص الخمسة والعناوين العشرة (a–j) ثم اختر العنوان الأنسب لكل نص.',
      referenceList: refList,
      texts: pick5.map((item, i) => ({
        id: `t-${i + 1}`,
        label: `Text ${i + 1}`,
        title: item.shortTitle,
        body: item.shortBody,
      })),
      questions: pick5.map((item, i) => {
        const correctKey = refList[i].key;
        const alt1 = refList[(i + 1) % 5];
        const dist1 = refList[5];
        const dist2 = refList[Math.min(refList.length - 1, 6)];
        return {
          id: `q-${i + 1}`,
          number: i + 1,
          targetTextLabel: `Text ${i + 1}`,
          prompt: `Welche Überschrift (a–${keys[keys.length - 1]}) passt am besten zu Text ${i + 1}?`,
          options: [
            { key: correctKey, label: refList[i].text },
            { key: alt1.key, label: alt1.text },
            { key: dist1.key, label: dist1.text },
            { key: dist2.key, label: dist2.text },
          ],
          correctKey,
          explanationDe: `Text ${i + 1} behandelt gezielt: ${item.shortHeading}.`,
          explanationAr: `النص ${i + 1} يركز مباشرة على موضوع «${item.domain}».`,
        };
      }),
    };
  }

  if (part === 'teil2') {
    if (provider === 'oesd') {
      // ÖSD B1/B2 Lesen Teil 2 strictly preserves Richtig / Falsch / Nicht im Text (r / f / n)
      const rfn = (
        num: number,
        prompt: string,
        correctKey: 'r' | 'f' | 'n',
        explanationDe: string,
        explanationAr: string
      ): LiveExamQuestion => ({
        id: `q-${num}`,
        number: num,
        prompt,
        options: [
          { key: 'r', label: 'Richtig' },
          { key: 'f', label: 'Falsch' },
          { key: 'n', label: 'Nicht im Text' },
        ],
        correctKey,
        explanationDe,
        explanationAr,
      });

      return {
        theme,
        partTitleDe: `ÖSD ${level} Lesen Teil 2 · Detailverstehen (Richtig / Falsch / Nicht im Text)`,
        instructionsDe: 'Lesen Sie den Haupttext und entscheiden Sie für jede Aussage: Richtig (R), Falsch (F) oder Nicht im Text (N)?',
        instructionsAr: 'اقرأ النص الرئيسي وحدد لكل عبارة: صحيح (R) أم خطأ (F) أم غير مذكور في النص (N).',
        texts: [
          {
            id: `${s.id}-oesd-l2`,
            label: `Haupttext · ${s.country} (${s.city})`,
            title: s.articleTitle,
            body: `${s.articleLead}\n\n${s.articleDetail1} ${s.articleDetail2}\n\n${s.articleContrast} ${s.articleConclusion}`,
          },
        ],
        questions: [
          rfn(1, s.mcQ1[1], 'r', 'Richtig: Diese zentrale Aussage wird im Artikel ausdrücklich bestätigt.', 'صحيح (R): هذه العبارة مؤكدة بوضوح في النص.'),
          rfn(2, s.mcQ2[2], 'f', `Falsch: Der Artikel beschreibt genau das Gegenteil — ${s.mcQ2[1]}.`, 'خطأ (F): النص يذكر العكس تماماً.'),
          rfn(3, `Die Einrichtung „${s.institution}“ plant nächstes Jahr eine neue Zweigstelle in Tokio.`, 'n', 'Nicht im Text: Zu einer Zweigstelle im Ausland enthält der Artikel keine Angabe.', 'غير مذكور في النص (N): لم يرد أي ذكر لفرع جديد في الخارج.'),
          rfn(4, s.mcQ4[1], 'r', 'Richtig: Dieser wichtige Zusammenhang wird im Beitrag hervorgehoben.', 'صحيح (R): هذا المعلومة مذكورة في المقال.'),
          rfn(5, s.mcQ5[2], 'f', `Falsch: Laut Fazit gilt stattdessen — ${s.mcQ5[1]}.`, 'خطأ (F): الخلاصة في النص تنفي ذلك.'),
        ],
      };
    }

    return {
      theme,
      partTitleDe:
        provider === 'goethe'
          ? `Goethe-Zertifikat ${level} Lesen Teil 2 · Presseartikel (Detailverstehen)`
          : `Lesen · Teil 2 (Detailverstehen · Sachtext & 5 Aufgaben a/b/c)`,
      instructionsDe: 'Lies den Artikel sorgfältig und wähle zu jeder der 5 Fragen die richtige Lösung (a, b oder c).',
      instructionsAr: 'اقرأ المقال بتمعن واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال من الأسئلة الخمسة.',
      texts: [
        {
          id: `${s.id}-art`,
          label: `Sachtext · ${s.domain}`,
          title: s.articleTitle,
          body: `${s.articleLead}\n\n${s.articleDetail1} ${s.articleDetail2}\n\n${s.articleContrast}\n\n${s.articleConclusion}`,
        },
      ],
      questions: [s.mcQ1, s.mcQ2, s.mcQ3, s.mcQ4, s.mcQ5].map(([prompt, right, w1, w2], qIdx) => ({
        id: `q-${qIdx + 1}`,
        number: qIdx + 1,
        prompt,
        options: [
          { key: 'a', label: right },
          { key: 'b', label: w1 },
          { key: 'c', label: w2 },
        ],
        correctKey: 'a',
        explanationDe: `Richtig: Im Artikel wird ausdrücklich bestätigt — ${right}.`,
        explanationAr: `صحيح: يؤكد المقال أن الإجابة الصحيحة هي: «${right}».`,
      })),
    };
  }

  // Teil 3
  if (provider === 'telc') {
    // Official telc B1/B2 Lesen Teil 3: 12 Anzeigen A–L + 10 Situationen (9 matched + 1 x)
    const matched9 = Array.from({ length: 9 }, (_, i) => MID_EXPANSION_SCENARIOS[(idx + i) % n]);
    const fillers3 = [0, 1, 2].map((fIdx) => FILLER_ADS_B1B2[(idx + fIdx) % FILLER_ADS_B1B2.length]);
    const all12Ads = [
      ...matched9.map((item) => ({ title: item.adTitle, body: item.adBody })),
      ...fillers3.map(([title, body]) => ({ title, body })),
    ];

    const texts = all12Ads.map((ad, i) => ({
      id: `ad-${AD_KEYS_12[i]}`,
      label: `Anzeige ${AD_KEYS_12[i]}`,
      title: ad.title,
      body: ad.body,
    }));

    const questions: LiveExamQuestion[] = [
      ...matched9.map((item, i) => {
        const key = AD_KEYS_12[i];
        const alt1 = AD_KEYS_12[(i + 1) % 12];
        const alt2 = AD_KEYS_12[(i + 4) % 12];
        return {
          id: `q-${i + 1}`,
          number: i + 1,
          targetTextLabel: `Situation ${i + 1}`,
          prompt: item.adSituation,
          options: [
            { key, label: `Anzeige ${key}: ${all12Ads[i].title}` },
            { key: alt1, label: `Anzeige ${alt1}: ${all12Ads[(i + 1) % 12].title}` },
            { key: alt2, label: `Anzeige ${alt2}: ${all12Ads[(i + 4) % 12].title}` },
            { key: 'x', label: 'Keine Anzeige passt (x)' },
          ],
          correctKey: key,
          explanationDe: `Anzeige ${key} (${all12Ads[i].title}) erfüllt alle Anforderungen dieser Situation.`,
          explanationAr: `الإعلان ${key} (${all12Ads[i].title}) يطابق جميع متطلبات هذا الموقف.`,
        };
      }),
      {
        id: 'q-10',
        number: 10,
        targetTextLabel: 'Situation 10',
        prompt: s.xSituation,
        options: [
          { key: 'J', label: `Anzeige J: ${all12Ads[9].title}` },
          { key: 'K', label: `Anzeige K: ${all12Ads[10].title}` },
          { key: 'L', label: `Anzeige L: ${all12Ads[11].title}` },
          { key: 'x', label: 'Keine Anzeige passt (x)' },
        ],
        correctKey: 'x',
        explanationDe: 'Keine der 12 Anzeigen bietet dieses spezielle Angebot an → x.',
        explanationAr: 'لا يوجد أي إعلان مناسب من بين الإعلانات الـ 12، لذا الإجابة x.',
      },
    ];

    return {
      theme,
      partTitleDe: 'Lesen · Teil 3 (Selektives Verstehen · 10 Situationen & 12 Anzeigen A–L)',
      instructionsDe: 'Lies die 10 Situationen und die 12 Anzeigen (A–L). Ordne jeder Situation die passende Anzeige zu. Wenn keine Anzeige passt, wähle „x“.',
      instructionsAr: 'اقرأ المواقف العشرة والإعلانات الـ 12 (A–L)، ثم اختر الإعلان المناسب لكل موقف أو اختر «x» إذا لم يناسب أي إعلان.',
      texts,
      questions,
    };
  }

  // Goethe / ÖSD B1/B2 Lesen Teil 3 (5 Anzeigen A–E + x)
  const refList = pick5.map((item, i) => ({
    key: AD_KEYS_12[i],
    text: `${item.adTitle} (${item.city}): ${item.adBody}`,
  }));

  return {
    theme,
    partTitleDe:
      provider === 'goethe'
        ? `Goethe-Zertifikat ${level} Lesen Teil 3 · Anzeigen & Angebote zuordnen (A–E oder x)`
        : `ÖSD ${level} Lesen Teil 3 · Selektives Verstehen (Anzeigen A–E oder x)`,
    instructionsDe: 'Ordnen Sie jeder Situation das passende Angebot (A–E) zu. Passt kein Angebot, wählen Sie „x“.',
    instructionsAr: 'طابق كل موقف مع العرض المناسب (A–E)، أو اختر «x» إذا لم يوجد عرض مناسب.',
    referenceList: refList,
    texts: [
      {
        id: `${s.id}-l3-box`,
        label: `${provLabel} ${level} Marktplatz`,
        title: `Praxisangebote: ${s.domain} & Alltag`,
        body: 'Vergleichen Sie die fünf Angebote A–E sorgfältig. Eine Situation bleibt bewusst ohne passendes Angebot (x).',
      },
    ],
    questions: [
      ...pick5.slice(0, 4).map((item, i) => {
        const key = AD_KEYS_12[i];
        const a1 = AD_KEYS_12[(i + 1) % 5];
        const a2 = AD_KEYS_12[(i + 2) % 5];
        return {
          id: `q-${i + 1}`,
          number: i + 1,
          targetTextLabel: `Situation ${i + 1}`,
          prompt: item.adSituation,
          options: [
            { key, label: `Anzeige ${key}` },
            { key: a1, label: `Anzeige ${a1}` },
            { key: a2, label: `Anzeige ${a2}` },
            { key: 'x', label: 'Keine Anzeige passt (x)' },
          ],
          correctKey: key,
          explanationDe: `Anzeige ${key} (${item.adTitle}) passt exakt zur gesuchten Leistung.`,
          explanationAr: `الإعلان ${key} (${item.adTitle}) يطابق الموقف بدقة.`,
        };
      }),
      {
        id: 'q-5',
        number: 5,
        targetTextLabel: 'Situation 5',
        prompt: s.xSituation,
        options: [
          { key: 'C', label: 'Anzeige C' },
          { key: 'D', label: 'Anzeige D' },
          { key: 'E', label: 'Anzeige E' },
          { key: 'x', label: 'Keine Anzeige passt (x)' },
        ],
        correctKey: 'x',
        explanationDe: 'Keines der Angebote A–E passt zu diesem Wunsch → x.',
        explanationAr: 'لا يوجد إعلان مناسب من بين العروض، لذا الإجابة x.',
      },
    ],
  };
}

function buildMidSbSet(
  provider: LiveExamProvider,
  level: 'B1' | 'B2',
  part: LiveSprachbausteinePart,
  s: MidScenarioSeed,
  idx: number
): TelcSprachbausteineSet {
  const provLabel = provider === 'telc' ? 'telc' : provider === 'goethe' ? 'Goethe' : 'ÖSD';
  const theme = `${s.domain}: ${s.theme} (${provLabel} ${level} · SB ${idx + 1})`;

  if (part === 'teil1') {
    const gapSpecs: [string, string, string, string, string][] = [
      ['über', 'an', 'bei', 'Feste Verbindung: sich informieren über + Akkusativ.', 'التركيب الثابت sich informieren über + Akkusativ.'],
      ['Obwohl', 'Deshalb', 'Trotzdem', 'Nebensatz mit Verbendstellung für einen Gegensatz → Obwohl.', 'جملة فرعية للتناقض مع الفعل في النهاية → Obwohl.'],
      ['können', 'könnte', 'konntet', 'Modalverb im Plural (viele Menschen) → können.', 'فعل مساعد في الجمع → können.'],
      ['dass', 'ob', 'was', 'Aussage-Nebensatz nach „es ist wichtig“ → dass.', 'جملة مكملة بعد es ist wichtig → dass.'],
      ['werden', 'wird', 'haben', 'Vorgangspassiv im Plural → informiert werden.', 'مبني للمجهول في الجمع → werden.'],
      ['Mithilfe', 'Ohne', 'Entgegen', 'Instrumentale Genitivpräposition: Mithilfe klarer Beratung.', 'حرف جر للمضاف إليه بمعنى (بمساعدة) → Mithilfe.'],
      ['sich auf', 'auf sich', 'sich bei', 'Feste Verbindung: sich vorbereiten auf + Akkusativ.', 'التركيب الثابت sich vorbereiten auf.'],
      ['indem', 'sodass', 'während', 'Modalsatz (Wie erreicht man das?) → indem.', 'توضح الطريقة والوسيلة → indem.'],
      ['würden', 'werde', 'hatten', 'Höflicher Konjunktiv II Plural → würden sich freuen.', 'صيغة Konjunktiv II للتأدب في الجمع → würden.'],
      ['was', 'das', 'welches', 'Nach dem Indefinitpronomen „alles“ steht immer „was“.', 'بعد alles نستخدم اسم الموصول was دائماً.'],
    ];

    return {
      theme,
      textTitle: `Brief / Fachbeitrag (${level}): ${s.domain} in ${s.city}`,
      clozeText: `Liebe Leserinnen und Leser,\nin ${s.city} informieren sich derzeit immer mehr Menschen [1] das Thema „${s.domain}“. [2] der Einstieg am Anfang oft viele Fragen aufwirft, [3] Fachleute bei „${s.institution}“ schnell weiterhelfen. Besonders wichtig ist, [4] alle Beteiligten transparent informiert [5]. [6] klarer Checklisten lassen sich typische Fehler vermeiden. Wer [7] Termine und Fristen gut vorbereitet, gewinnt Sicherheit, [8] er Unterlagen frühzeitig ordnet. Über Ihre eigenen Erfahrungen [9] wir uns sehr freuen — teilen Sie uns alles mit, [10] Ihnen im Alltag geholfen hat!`,
      questions: gapSpecs.map(([right, w1, w2, expDe, expAr], i) => ({
        id: `q-${i + 1}`,
        number: i + 1,
        targetTextLabel: `Lücke [${i + 1}]`,
        prompt: `Wähle die grammatikalisch richtige Lösung für Lücke [${i + 1}]:`,
        options: [
          { key: 'a', label: right },
          { key: 'b', label: w1 },
          { key: 'c', label: w2 },
        ],
        correctKey: 'a',
        explanationDe: expDe,
        explanationAr: expAr,
      })),
    };
  }

  // Teil 2: 10 gaps + 15-word Wortkasten (a–o)
  const wordBank = [
    { key: 'a', word: 'Erfahrungen' },
    { key: 'b', word: 'Beratung' },
    { key: 'c', word: 'Bedingungen' },
    { key: 'd', word: 'Unterlagen' },
    { key: 'e', word: 'Möglichkeiten' },
    { key: 'f', word: 'Fristen' },
    { key: 'g', word: 'Zukunft' },
    { key: 'h', word: 'Alltag' },
    { key: 'i', word: 'Verantwortung' },
    { key: 'j', word: 'Lösungen' },
    { key: 'k', word: 'Regenschirm' },
    { key: 'l', word: 'Koffer' },
    { key: 'm', word: 'Wetterbericht' },
    { key: 'n', word: 'Eisdiele' },
    { key: 'o', word: 'Briefmarke' },
  ];
  const answerOrder = ['b', 'c', 'd', 'f', 'a', 'e', 'i', 'j', 'h', 'g'] as const;
  const byKey = new Map<string, string>(wordBank.map((w) => [w.key, w.word]));
  const allKeys = wordBank.map((w) => w.key);

  return {
    theme,
    textTitle: `Wortschatz & Kontext (${level}): ${s.shortTitle}`,
    clozeText: `Rund um das Thema „${s.domain}“ bietet „${s.institution}“ in ${s.city} eine praxisnahe [1] an. Zunächst werden die wichtigsten rechtlichen und organisatorischen [2] verständlich erklärt. Anschließend prüfen die Fachkräfte gemeinsam alle erforderlichen [3] und weisen auf verbindliche [4] hin. Viele Teilnehmende berichten von sehr positiven [5] und entdecken neue berufliche [6]. Wer eigenständig [7] übernimmt, findet deutlich schneller tragfähige [8] für einen entspannten [9] und eine erfolgreiche [10] im deutschsprachigen Raum.`,
    wordBank,
    questions: answerOrder.map((correctKey, i) => {
      const distractors = allKeys.filter((k) => k !== correctKey).slice((i * 2) % 10, ((i * 2) % 10) + 3);
      return {
        id: `q-${i + 1}`,
        number: i + 1,
        targetTextLabel: `Lücke [${i + 1}]`,
        prompt: `Welches Wort aus dem Wortkasten (a–o) passt in Lücke [${i + 1}]?`,
        options: [correctKey, ...distractors].map((k) => ({ key: k, label: byKey.get(k) ?? k })),
        correctKey,
        explanationDe: `In Lücke [${i + 1}] passt inhaltlich und grammatisch „${byKey.get(correctKey)}“.`,
        explanationAr: `الكلمة الأنسب للفراغ [${i + 1}] هي «${byKey.get(correctKey)}».`,
      };
    }),
  };
}

function buildMidHoerenSet(
  provider: LiveExamProvider,
  level: 'B1' | 'B2',
  part: LiveHoerenPart,
  s: MidScenarioSeed,
  idx: number
): TelcHoerenSet {
  const provLabel = provider === 'telc' ? 'telc' : provider === 'goethe' ? 'Goethe' : 'ÖSD';
  const partLabel =
    part === 'teil1'
      ? 'Globalverstehen · Kurzmeldungen & Praxisberichte'
      : part === 'teil2'
        ? 'Detailverstehen · Radio-Interview & Fachgespräch'
        : 'Selektives Verstehen · Beratung & Durchsagen';

  return {
    theme: `${s.domain}: ${s.theme} (${provLabel} ${level} · Hören ${idx + 1})`,
    audioContextDe: `${provLabel} ${level} · ${partLabel} (${s.institution}, ${s.city})`,
    transcript: [
      { speaker: s.listeningSpeaker1, text: s.dialogue[0] },
      { speaker: s.listeningSpeaker2, text: s.dialogue[1] },
      { speaker: s.listeningSpeaker1, text: s.dialogue[2] },
      { speaker: s.listeningSpeaker2, text: s.dialogue[3] },
    ],
    questions: [
      {
        id: 'q-1',
        number: 1,
        prompt: `Im Gespräch geht es schwerpunktmäßig um „${s.domain}“.`,
        options: [
          { key: 'richtig', label: 'Richtig (+)' },
          { key: 'falsch', label: 'Falsch (-)' },
        ],
        correctKey: 'richtig',
        explanationDe: `Richtig: Beide Gesprächspartner besprechen konkrete Fragen zu „${s.domain}“.`,
        explanationAr: `صحيح: الحوار يركز على أسئلة عملية حول «${s.domain}».`,
      },
      {
        id: 'q-2',
        number: 2,
        prompt: s.mcQ1[0],
        options: [
          { key: 'a', label: s.mcQ1[1] },
          { key: 'b', label: s.mcQ1[2] },
          { key: 'c', label: s.mcQ1[3] },
        ],
        correctKey: 'a',
        explanationDe: `Richtig: ${s.mcQ1[1]}.`,
        explanationAr: `صحيح: ${s.mcQ1[1]}.`,
      },
      {
        id: 'q-3',
        number: 3,
        prompt: `Die Gesprächspartner lehnen jede Beratung oder Vorbereitung grundsätzlich ab.`,
        options: [
          { key: 'richtig', label: 'Richtig (+)' },
          { key: 'falsch', label: 'Falsch (-)' },
        ],
        correctKey: 'falsch',
        explanationDe: 'Falsch: Im Gegenteil — gezielte Vorbereitung und Beratung werden ausdrücklich gelobt.',
        explanationAr: 'خطأ: على العكس تماماً، الحوار يؤكد أهمية الاستعداد والاستشارة.',
      },
      {
        id: 'q-4',
        number: 4,
        prompt: `Das Gespräch findet im Zusammenhang mit „${s.institution}“ statt.`,
        options: [
          { key: 'richtig', label: 'Richtig (+)' },
          { key: 'falsch', label: 'Falsch (-)' },
        ],
        correctKey: 'richtig',
        explanationDe: `Richtig: Der Kontext ist „${s.institution}“ (${s.city}).`,
        explanationAr: `صحيح: سياق الحوار مرتبط بـ «${s.institution}».`,
      },
      {
        id: 'q-5',
        number: 5,
        prompt: s.mcQ4[0],
        options: [
          { key: 'a', label: s.mcQ4[1] },
          { key: 'b', label: s.mcQ4[2] },
          { key: 'c', label: s.mcQ4[3] },
        ],
        correctKey: 'a',
        explanationDe: `Richtig: ${s.mcQ4[1]}.`,
        explanationAr: `صحيح: ${s.mcQ4[1]}.`,
      },
    ],
  };
}

function buildMidSchreibenSet(
  provider: LiveExamProvider,
  level: 'B1' | 'B2',
  s: MidScenarioSeed,
  idx: number
): TelcSchreibenSet {
  const provLabel = provider === 'telc' ? 'telc' : provider === 'goethe' ? 'Goethe' : 'ÖSD';
  const taskType =
    provider === 'goethe'
      ? `Goethe ${level} Schreiben · Forumsbeitrag & formelle E-Mail (${s.domain})`
      : provider === 'oesd'
        ? `ÖSD ${level} Schreiben · Formelle E-Mail / Stellungnahme (${s.domain})`
        : `telc ${level} Schreiben · Formelle E-Mail / Beschwerde / Bitte um Information`;

  return {
    theme: `${s.domain}: ${s.theme} (${provLabel} ${level} · Schreiben ${idx + 1})`,
    taskType,
    title: `${s.domain} – ${s.shortTitle}`,
    situationDe: s.writingPromptDe,
    situationAr: s.writingPromptAr,
    instructionsDe: `Schreibe einen klar gegliederten, höflichen Text (mind. ${level === 'B1' ? 100 : 150} Wörter) mit Betreff, Anrede, allen Inhaltspunkten und passender Grußformel.`,
    register: 'formell',
    minWords: level === 'B1' ? 100 : 150,
    contentPoints: [
      'Anlass des Schreibens klar im ersten Absatz benennen',
      'Konkrete Situation und eigene Argumente/Fragen präzise darstellen',
      'Einen konstruktiven Vorschlag oder eine klare Bitte formulieren',
      'Höfliche Schlussformel, passende Konnektoren (weil, obwohl, deshalb) und korrekte Anrede verwenden',
    ],
    redemittel: [
      {
        category: 'Einleitung & Anlass',
        phrases: [
          'Mit großem Interesse habe ich Ihr Angebot / Ihre Anzeige gelesen.',
          'Hiermit möchte ich mich bezüglich ... an Sie wenden.',
          'Anlass meines Schreibens ist ...',
        ],
      },
      {
        category: 'Bitte & Lösungsvorschlag',
        phrases: [
          'Könnten Sie mir bitte mitteilen, ob ...?',
          'Ich schlage vor, dass wir ... vereinbaren.',
          'Über eine zeitnahe Rückmeldung wäre ich Ihnen sehr dankbar.',
        ],
      },
    ],
    modelSolution: level === 'B1' ? s.writingModelB1 : s.writingModelB2,
    modelSolutionNotesDe: `Bewertungskriterien (${provLabel} ${level}): Aufgabenbewältigung (alle Leitpunkte), kommunikative Gestaltung (Textaufbau & Konnektoren), formale Richtigkeit und treffender Fachwortschatz zum Thema „${s.domain}“.`,
  };
}

function buildMidSprechenSet(
  provider: LiveExamProvider,
  level: 'B1' | 'B2',
  s: MidScenarioSeed,
  idx: number
): TelcSprechenSet {
  const provLabel = provider === 'telc' ? 'telc' : provider === 'goethe' ? 'Goethe' : 'ÖSD';
  const isOesd = provider === 'oesd';

  return {
    theme: `${s.domain}: ${s.theme} (${provLabel} ${level} · Sprechen ${idx + 1})`,
    title: `${provLabel} ${level} Sprechen · ${s.domain}`,
    topicSummaryDe: `Präsentation, Diskussion${isOesd ? ' mit Bildbeschreibung' : ''} und gemeinsames Planen rund um „${s.domain}“.`,
    parts: [
      {
        partNumber: 1,
        title: `Teil 1 · Präsentation / Vortrag (${s.domain})`,
        taskDescriptionDe: `Halten Sie einen kurzen, strukturierten Kurzvortrag zum Thema: „${s.speakingPresentation}“ (Einleitung, eigene Erfahrung, Pro/Kontra, Fazit).`,
        taskDescriptionAr: `قدّم عرضاً شفهياً منظماً حول «${s.domain}» (مقدمة، تجربة شخصية، إيجابيات وسلبيات، خلاصة).`,
        guidingQuestions: [
          'Warum ist dieses Thema heute im Alltag oder Beruf besonders wichtig?',
          'Welche eigenen Erfahrungen haben Sie dazu gesammelt?',
          'Welche Vorteile und welche Herausforderungen sehen Sie?',
        ],
        redemittel: [
          { de: 'Heute möchte ich kurz über das Thema ... sprechen.', ar: 'أود اليوم أن أتحدث باختصار عن موضوع ...' },
          { de: 'Ein entscheidender Vorteil ist meiner Erfahrung nach, dass ...', ar: 'من المزايا الحاسمة حسب تجربتي أن ...' },
        ],
        sampleDialogue: [
          { speaker: 'Kandidat/in', text: `In meinem Kurzvortrag geht es um „${s.speakingPresentation}“. Aus eigener Erfahrung weiß ich, wie wichtig klare Information und gute Vorbereitung in diesem Bereich sind.` },
          { speaker: 'Prüfer/in', text: 'Vielen Dank! Welchen Tipp würden Sie jemandem geben, der gerade erst anfängt?' },
        ],
      },
      {
        partNumber: 2,
        title: isOesd
          ? `Teil 2 · Bildbeschreibung & Diskussion (${s.domain})`
          : `Teil 2 · Diskussion & Meinungsaustausch (${s.domain})`,
        taskDescriptionDe: isOesd
          ? `Beschreiben Sie zuerst das Bild („${s.picturePrompt}“) und diskutieren Sie anschließend mit Ihrem Partner über die Frage: „${s.speakingDiscussion}“`
          : `Tauschen Sie mit Ihrem Gesprächspartner Argumente aus und nehmen Sie begründet Stellung zur Frage: „${s.speakingDiscussion}“`,
        taskDescriptionAr: isOesd
          ? 'صف الصورة أولاً ثم ناقش السؤال المطروح مع شريكك بالحجج والأمثلة.'
          : 'تبادل الآراء والحجج مع شريكك حول السؤال المطروح وادعم موقفك بأمثلة.',
        guidingQuestions: [
          s.speakingDiscussion,
          'Welche Argumente sprechen dafür, welche dagegen?',
          'Wie ist die Situation im Vergleich zu Ihrem Heimatland?',
        ],
        redemittel: [
          { de: 'Meiner Ansicht nach überwiegen die Vorteile, weil ...', ar: 'في رأيي، المزايا ترجح الكفة لأن ...' },
          { de: 'Da stimme ich dir teilweise zu, allerdings sollte man bedenken, dass ...', ar: 'أوافقك جزئياً، ولكن ينبغي أن نأخذ في الاعتبار أن ...' },
        ],
        sampleDialogue: [
          { speaker: 'Kandidat A', text: `Wenn es um ${s.domain} geht, halte ich klare Regeln und faire Beratung für unverzichtbar.` },
          { speaker: 'Kandidat B', text: 'Das sehe ich ähnlich. Gleichzeitig muss man darauf achten, dass die Lösungen auch im Alltag bezahlbar bleiben.' },
        ],
      },
      {
        partNumber: 3,
        title: `Teil 3 · Gemeinsam etwas planen (${s.domain})`,
        taskDescriptionDe: s.speakingPlan,
        taskDescriptionAr: 'خططا معاً لتنظيم هذا النشاط العملي واتفقا على الموعد والمكان وتوزيع المهام.',
        guidingQuestions: [
          'Wann und wo soll die Aktion / Veranstaltung stattfinden?',
          'Wer übernimmt welche organisatorische Aufgabe?',
          'Wie informieren Sie alle Interessierten?',
        ],
        redemittel: [
          { de: 'Ich schlage vor, dass wir zuerst ... festlegen.', ar: 'أقترح أن نحدد أولاً ...' },
          { de: 'Abgemacht! Ich kümmere mich um ... und du übernimmst ...', ar: 'اتفقنا! سأتولى أنا ... وأنت تتولى ...' },
        ],
        sampleDialogue: [
          { speaker: 'Kandidat A', text: `Sollen wir den Termin auf nächsten Samstagvormittag in ${s.city} legen?` },
          { speaker: 'Kandidat B', text: 'Gute Idee! Ich erstelle die Einladung und du bereitest die wichtigsten Infoblätter vor.' },
        ],
      },
    ],
  };
}

export function getMidExpansionLesenSets(
  provider: LiveExamProvider,
  level: 'B1' | 'B2',
  part: LiveLesenPart
): TelcLesenSet[] {
  return MID_EXPANSION_SCENARIOS.map((s, idx) => buildMidLesenSet(provider, level, part, s, idx));
}

export function getMidExpansionSbSets(
  provider: LiveExamProvider,
  level: 'B1' | 'B2',
  part: LiveSprachbausteinePart
): TelcSprachbausteineSet[] {
  return MID_EXPANSION_SCENARIOS.map((s, idx) => buildMidSbSet(provider, level, part, s, idx));
}

export function getMidExpansionHoerenSets(
  provider: LiveExamProvider,
  level: 'B1' | 'B2',
  part: LiveHoerenPart
): TelcHoerenSet[] {
  return MID_EXPANSION_SCENARIOS.map((s, idx) => buildMidHoerenSet(provider, level, part, s, idx));
}

export function getMidExpansionSchreibenSets(
  provider: LiveExamProvider,
  level: 'B1' | 'B2'
): TelcSchreibenSet[] {
  return MID_EXPANSION_SCENARIOS.map((s, idx) => buildMidSchreibenSet(provider, level, s, idx));
}

export function getMidExpansionSprechenSets(
  provider: LiveExamProvider,
  level: 'B1' | 'B2'
): TelcSprechenSet[] {
  return MID_EXPANSION_SCENARIOS.map((s, idx) => buildMidSprechenSet(provider, level, s, idx));
}
