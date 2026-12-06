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

const mc = (
  n: number,
  prompt: string,
  a: string,
  b: string,
  c: string,
  correctKey: 'a' | 'b' | 'c',
  explanationDe: string,
  explanationAr: string,
  targetTextLabel?: string
): LiveExamQuestion => ({
  id: `ga-mc-${n}`,
  number: n,
  prompt,
  targetTextLabel,
  options: [
    { key: 'a', label: a },
    { key: 'b', label: b },
    { key: 'c', label: c },
  ],
  correctKey,
  explanationDe,
  explanationAr,
});

const rf = (
  n: number,
  prompt: string,
  correct: 'richtig' | 'falsch',
  explanationDe: string,
  explanationAr: string
): LiveExamQuestion => ({
  id: `ga-rf-${n}`,
  number: n,
  prompt,
  options: [
    { key: 'richtig', label: 'Richtig' },
    { key: 'falsch', label: 'Falsch' },
  ],
  correctKey: correct,
  explanationDe,
  explanationAr,
});

function buildKeyedMatchingLesen(params: {
  theme: string;
  partTitleDe: string;
  instructionsDe: string;
  instructionsAr: string;
  referenceList: { key: string; text: string }[];
  texts: { id: string; label: string; title: string; body: string }[];
  answers: [number, string, string, string, string][];
}): TelcLesenSet {
  const byKey = new Map<string, string>(params.referenceList.map((r) => [r.key, r.text]));
  const allKeys = params.referenceList.map((r) => r.key);
  const questions: LiveExamQuestion[] = params.answers.map(([n, label, correctKey, de, ar], idx) => {
    const distractors = allKeys.filter((k) => k !== correctKey).slice(idx % 4, (idx % 4) + 3);
    const optionKeys = [correctKey, ...distractors];
    return {
      id: `ga-match-${n}`,
      number: n,
      prompt: `Welcher Eintrag passt in ${label}?`,
      targetTextLabel: label,
      options: optionKeys.map((k) => ({ key: k, label: byKey.get(k) ?? k })),
      correctKey,
      explanationDe: de,
      explanationAr: ar,
    };
  });
  return {
    theme: params.theme,
    partTitleDe: params.partTitleDe,
    instructionsDe: params.instructionsDe,
    instructionsAr: params.instructionsAr,
    referenceList: params.referenceList,
    texts: params.texts,
    questions,
  };
}

function buildWbSet(
  theme: string,
  textTitle: string,
  clozeText: string,
  wordBank: { key: string; word: string }[],
  answers: [number, string, string, string][]
): TelcSprachbausteineSet {
  const byKey = new Map<string, string>(wordBank.map((w) => [w.key, w.word]));
  const keys = wordBank.map((w) => w.key);
  const questions: LiveExamQuestion[] = answers.map(([n, correctKey, de, ar], idx) => {
    const distractors = keys.filter((k) => k !== correctKey).slice(idx % 3, (idx % 3) + 3);
    return {
      id: `ga-sb2-${n}`,
      number: n,
      prompt: `Wählen Sie den passenden akademischen Ausdruck für Lücke [${n}].`,
      options: [correctKey, ...distractors].map((k) => ({ key: k, label: byKey.get(k) ?? k })),
      correctKey,
      explanationDe: de,
      explanationAr: ar,
    };
  });
  return { theme, textTitle, clozeText, wordBank, questions };
}

/* ============================================================================
 * GOETHE C1 & C2 — 4 THEMATIC SETS PER PART
 * ============================================================================ */

export const GOETHE_ADV_LESEN: Record<LiveLesenPart, readonly TelcLesenSet[]> = {
  teil1: [
    buildKeyedMatchingLesen({
      theme: 'C1 Summary-Cloze: Algorithmen in der Medizin',
      partTitleDe: 'Lesen Teil 1 · Summary-Cloze (Zusammenfassung ergänzen)',
      instructionsDe: 'Lesen Sie zuerst den wissenschaftlichen Kurzbeitrag und ergänzen Sie anschließend die Lücken [1]–[6] in der Zusammenfassung mithilfe der Auswahlliste (a–i).',
      instructionsAr: 'اقرأ المقال العلمي أولاً ثم أكمل الفراغات [1]–[6] في الملخص باستخدام القائمة (a–i) وفق نظام Goethe C1.',
      referenceList: [
        { key: 'a', text: 'radiologischen Bilddaten' },
        { key: 'b', text: 'unterstützendes Diagnosewerkzeug' },
        { key: 'c', text: 'Nachvollziehbarkeit der Entscheidungen' },
        { key: 'd', text: 'verzerrter Trainingsdaten' },
        { key: 'e', text: 'verbindliche Prüfstandards' },
        { key: 'f', text: 'abschließende klinische Verantwortung' },
        { key: 'g', text: 'vollständige Ersetzung des Personals' },
        { key: 'h', text: 'verminderte Rechenleistung' },
        { key: 'i', text: 'freiwillige Patientenbefragung' },
      ],
      texts: [
        {
          id: 'ga1-1-src',
          label: 'Originaltext',
          title: 'Präzision mit Vorbehalt: KI in der Klinik',
          body: 'In großen Universitätskliniken werten lernfähige Systeme heute Tausende CT- und MRT-Aufnahmen in Sekunden aus und markieren auffällige Gewebeveränderungen oft zuverlässiger als erschöpfte Schichtärzte. Dennoch betonen Medizinethiker, dass Algorithmen lediglich als Assistenz fungieren dürfen. Denn häufig bleibt unklar, auf welcher Grundlage ein neuronales Netz ein bestimmtes Muster einstuft. Hinzu kommt das Risiko einseitiger Datensätze: Wurde ein Modell überwiegend mit Daten europäischer Patienten trainiert, sinkt seine Treffsicherheit bei anderen Bevölkerungsgruppen. Fachgesellschaften fordern daher strenge Zertifizierungsverfahren, während die letzte Entscheidung stets bei Ärztinnen und Ärzten liegen muss.',
        },
        {
          id: 'ga1-1-sum',
          label: 'Zusammenfassung (Lückentext)',
          title: 'Summary-Cloze [1]–[6]',
          body: 'Moderne KI-Verfahren helfen Kliniken vor allem bei der raschen Analyse von [1]. Fachleute betrachten solche Programme jedoch ausdrücklich nur als [2]. Kritisch diskutiert wird zum einen die mangelnde [3], zum anderen die Gefahr fehlerhafter Ergebnisse infolge [4]. Um die Patientensicherheit zu gewährleisten, verlangen Experten [5], betonen aber zugleich, dass die [6] weiterhin bei menschlichen Medizinern verbleiben muss.',
        },
      ],
      answers: [
        [1, 'Lücke [1]', 'a', 'CT- und MRT-Aufnahmen entsprechen „radiologischen Bilddaten“.', 'صور CT وMRT تقابل البيانات الشعاعية (a).'],
        [2, 'Lücke [2]', 'b', '„lediglich als Assistenz“ → unterstützendes Diagnosewerkzeug.', 'أداة مساعدة للتشخيص فقط (b).'],
        [3, 'Lücke [3]', 'c', 'Unklare Entscheidungsgrundlage = mangelnde Nachvollziehbarkeit.', 'عدم وضوح أساس القرار يقابل غياب الشفافية (c).'],
        [4, 'Lücke [4]', 'd', 'Einseitige Datensätze entsprechen „verzerrter Trainingsdaten“.', 'البيانات الأحادية تقابل بيانات التدريب المتحيزة (d).'],
        [5, 'Lücke [5]', 'e', 'Strenge Zertifizierungsverfahren = verbindliche Prüfstandards.', 'إجراءات الاعتماد الصارمة تقابل معايير الفحص الملزمة (e).'],
        [6, 'Lücke [6]', 'f', 'Die letzte Entscheidung bei Ärzten = abschließende klinische Verantwortung.', 'القرار النهائي لدى الأطباء يقابل المسؤولية السريرية النهائية (f).'],
      ],
    }),
    buildKeyedMatchingLesen({
      theme: 'C1 Summary-Cloze: Mehrsprachigkeit und Kognition',
      partTitleDe: 'Lesen Teil 1 · Summary-Cloze (Zusammenfassung ergänzen)',
      instructionsDe: 'Ergänzen Sie die Zusammenfassung [1]–[6] anhand des Ausgangstextes mit den passenden Begriffen aus der Liste (a–i).',
      instructionsAr: 'أكمل الملخص [1]–[6] استناداً إلى النص الأصلي.',
      referenceList: [
        { key: 'a', text: 'dauerhaften Sprachwechsel' },
        { key: 'b', text: 'exekutiven Kontrollfunktionen' },
        { key: 'c', text: 'sozioökonomischer Faktoren' },
        { key: 'd', text: 'kognitiven Alterungsprozess' },
        { key: 'e', text: 'aktive Alltagsnutzung' },
        { key: 'f', text: 'differenzierte Betrachtungsweise' },
        { key: 'g', text: 'genetische Veranlagung' },
        { key: 'h', text: 'einzelne Vokabeltests' },
        { key: 'i', text: 'abnehmende Lernmotivation' },
      ],
      texts: [
        {
          id: 'ga1-2-src',
          label: 'Originaltext',
          title: 'Was zwei Sprachen im Gehirn bewirken',
          body: 'Wer im Alltag beständig zwischen zwei Sprachen wechselt, trainiert das Gehirn wie einen Muskel: Das bewusste Ausblenden der jeweils nicht benötigten Sprache stärkt Aufmerksamkeit und geistige Flexibilität. Neuere Meta-Analysen relativieren allerdings pauschale Erfolgsmeldungen. Oft überlagern Bildungsniveau und Lebensbedingungen den reinen Spracheffekt. Dennoch deuten Langzeitstudien darauf hin, dass ein Leben mit mehreren Sprachen den geistigen Abbau im höheren Alter verzögern kann — vorausgesetzt, beide Sprachen werden regelmäßig gesprochen und nicht nur passiv verstanden.',
        },
        {
          id: 'ga1-2-sum',
          label: 'Zusammenfassung (Lückentext)',
          title: 'Summary-Cloze [1]–[6]',
          body: 'Durch den [1] im Alltag werden insbesondere die [2] des Gehirns geschult. Jüngere Übersichtsstudien mahnen jedoch zur Vorsicht, da der Einfluss [3] schwer vom reinen Mehrsprachigkeitseffekt zu trennen ist. Hinweise auf einen verzögerten [4] gelten vor allem dann, wenn eine [5] beider Sprachen stattfindet. Insgesamt plädiert die Forschung für eine [6].',
        },
      ],
      answers: [
        [1, 'Lücke [1]', 'a', '„beständig zwischen zwei Sprachen wechselt“ → dauerhaften Sprachwechsel.', 'التبديل المستمر بين لغتين (a).'],
        [2, 'Lücke [2]', 'b', 'Aufmerksamkeit und geistige Flexibilität gehören zu den exekutiven Kontrollfunktionen.', 'الانتباه والمرونة العقلية من الوظائف التنفيذية (b).'],
        [3, 'Lücke [3]', 'c', 'Bildungsniveau und Lebensbedingungen = sozioökonomische Faktoren.', 'مستوى التعليم وظروف المعيشة عوامل اجتماعية واقتصادية (c).'],
        [4, 'Lücke [4]', 'd', 'Geistiger Abbau im Alter = kognitiver Alterungsprozess.', 'التراجع الذهني مع العمر (d).'],
        [5, 'Lücke [5]', 'e', 'Regelmäßig gesprochen (nicht nur passiv) = aktive Alltagsnutzung.', 'الاستخدام اليومي النشط للغتين (e).'],
        [6, 'Lücke [6]', 'f', 'Relativierung pauschaler Aussagen = differenzierte Betrachtungsweise.', 'نظرة متوازنة ومفصلة (f).'],
      ],
    }),
    buildKeyedMatchingLesen({
      theme: 'C1 Summary-Cloze: Schwammstädte im Klimawandel',
      partTitleDe: 'Lesen Teil 1 · Summary-Cloze (Zusammenfassung ergänzen)',
      instructionsDe: 'Wählen Sie für jede Lücke [1]–[6] die inhaltlich korrekte Formulierung aus der Liste (a–i).',
      instructionsAr: 'اختر العبارة المطابقة لمعنى النص لكل فراغ [1]–[6].',
      referenceList: [
        { key: 'a', text: 'versiegelten Verkehrsflächen' },
        { key: 'b', text: 'natürliche Versickerungszonen' },
        { key: 'c', text: 'Verdunstungskühlung bei Hitze' },
        { key: 'd', text: 'kommunale Investitionsmittel' },
        { key: 'e', text: 'ganzheitlicher Stadtplanung' },
        { key: 'f', text: 'Überlastung der Abwasserkanäle' },
        { key: 'g', text: 'industrieller Wasserverbrauch' },
        { key: 'h', text: 'rückläufiger Niederschlagsmengen' },
        { key: 'i', text: 'privater Poolanlagen' },
      ],
      texts: [
        {
          id: 'ga1-3-src',
          label: 'Originaltext',
          title: 'Städte, die Wasser speichern können',
          body: 'Jahrzehntelang wurden Straßen und Plätze in Mitteleuropa fast vollständig asphaltiert, damit Regen rasch in die Kanalisation abfließt. Bei modernen Starkregenereignissen stößt dieses System jedoch an seine Grenzen und führt zu Überschwemmungen. Das Konzept der „Schwammstadt“ kehrt diese Logik um: Mulden, Dachbegrünungen und durchlässige Pflaster lassen Niederschläge vor Ort in den Boden eindringen. Das gespeicherte Wasser hilft in trockenen Sommern Bäumen zu überleben und kühlt die Umgebung durch Verdunstung. Weil Umbauten bestehender Viertel kostspielig sind, erfordert die Umsetzung langfristige öffentliche Budgets und eine enge Abstimmung zwischen Verkehrs-, Grün- und Wasserämtern.',
        },
        {
          id: 'ga1-3-sum',
          label: 'Zusammenfassung (Lückentext)',
          title: 'Summary-Cloze [1]–[6]',
          body: 'Durch den hohen Anteil an [1] kommt es bei extremen Regenfällen häufig zu einer [2]. Schwammstädte setzen stattdessen auf [3], um Niederschlag lokal zu binden. In Hitzeperioden profitieren Bewohner zusätzlich von der [4]. Da die Umgestaltung teuer ist, setzt der Wandel sowohl verlässliche [5] als auch ein hohes Maß an [6] voraus.',
        },
      ],
      answers: [
        [1, 'Lücke [1]', 'a', 'Asphaltierte Straßen und Plätze = versiegelte Verkehrsflächen.', 'المساحات الإسفلتية المغطاة (a).'],
        [2, 'Lücke [2]', 'f', 'Kanalisation stößt an Grenzen = Überlastung der Abwasserkanäle.', 'ضغط زائد على شبكات الصرف (f).'],
        [3, 'Lücke [3]', 'b', 'Mulden & durchlässige Pflaster = natürliche Versickerungszonen.', 'مناطق تصريف وتسرب طبيعية (b).'],
        [4, 'Lücke [4]', 'c', 'Kühlt durch Verdunstung = Verdunstungskühlung bei Hitze.', 'التبريد عبر التبخر وقت الحر (c).'],
        [5, 'Lücke [5]', 'd', 'Langfristige öffentliche Budgets = kommunale Investitionsmittel.', 'ميزانيات وموارد استثمارية بلدية (d).'],
        [6, 'Lücke [6]', 'e', 'Enge Abstimmung aller Ämter = ganzheitliche Stadtplanung.', 'تخطيط حضري متكامل (e).'],
      ],
    }),
    buildKeyedMatchingLesen({
      theme: 'C1 Summary-Cloze: Lesekompetenz im digitalen Zeitalter',
      partTitleDe: 'Lesen Teil 1 · Summary-Cloze (Zusammenfassung ergänzen)',
      instructionsDe: 'Ergänzen Sie die Lücken [1]–[6] in der Zusammenfassung anhand des Fachtextes.',
      instructionsAr: 'أكمل فراغات الملخص [1]–[6] بالاعتماد على النص الأكاديمي.',
      referenceList: [
        { key: 'a', text: 'oberflächliches Querlesen' },
        { key: 'b', text: 'gedruckten Langtexten' },
        { key: 'c', text: 'kritische Quellenbewertung' },
        { key: 'd', text: 'ständige Ablenkungsreize' },
        { key: 'e', text: 'bewusste Lesephasen' },
        { key: 'f', text: 'komplexe Argumentationsketten' },
        { key: 'g', text: 'schnellere Tippgeschwindigkeit' },
        { key: 'h', text: 'sinkende Buchpreise' },
        { key: 'i', text: 'automatische Übersetzungen' },
      ],
      texts: [
        {
          id: 'ga1-4-src',
          label: 'Originaltext',
          title: 'Tiefes Lesen zwischen Bildschirm und Papier',
          body: 'Leseforscher beobachten, dass der tägliche Umgang mit kurzen Online-Meldungen unser Leseverhalten nachhaltig prägt: Viele Nutzer überfliegen Texte auf der Suche nach Schlüsselwörtern, statt sich auf mehrseitige Gedankengänge einzulassen. Vergleichende Experimente zeigen, dass anspruchsvolle Sachtexte auf Papier oft präziser erinnert werden als am Bildschirm — auch weil Push-Benachrichtigungen und Hyperlinks die Aufmerksamkeit zerstreuen. Dennoch wäre eine Abkehr vom digitalen Lesen verfehlt: Im Netz ist vor allem die Fähigkeit gefragt, die Glaubwürdigkeit von Informationen rasch zu prüfen. Pädagogen empfehlen daher gezielte, störungsfreie Lesezeiten für längere Werke.',
        },
        {
          id: 'ga1-4-sum',
          label: 'Zusammenfassung (Lückentext)',
          title: 'Summary-Cloze [1]–[6]',
          body: 'Die Gewohnheit kurzer Online-Nachrichten fördert ein [1], wodurch das Erfassen für [2] schwieriger wird. Bei der Aufnahme von [3] erzielen Leser häufig bessere Ergebnisse, da am Bildschirm [4] die Konzentration stören. Dennoch bleibt beim digitalen Lesen insbesondere die [5] unverzichtbar, ergänzt durch [6] ohne digitale Unterbrechung.',
        },
      ],
      answers: [
        [1, 'Lücke [1]', 'a', 'Texte überfliegen = oberflächliches Querlesen.', 'القراءة السطحية السريعة (a).'],
        [2, 'Lücke [2]', 'f', 'Mehrseitige Gedankengänge = komplexe Argumentationsketten.', 'سلاسل الحجج المعقدة (f).'],
        [3, 'Lücke [3]', 'b', 'Anspruchsvolle Sachtexte auf Papier = gedruckte Langtexte.', 'النصوص الطويلة المطبوعة (b).'],
        [4, 'Lücke [4]', 'd', 'Push-Benachrichtigungen und Hyperlinks = ständige Ablenkungsreize.', 'مشتتات الانتباه المستمرة (d).'],
        [5, 'Lücke [5]', 'c', 'Glaubwürdigkeit prüfen = kritische Quellenbewertung.', 'التقييم النقدي للمصادر (c).'],
        [6, 'Lücke [6]', 'e', 'Störungsfreie Lesezeiten = bewusste Lesephasen.', 'فترات قراءة مركّزة وواعية (e).'],
      ],
    }),
  ],
  teil2: [
    {
      theme: 'C1/C2 Reportage: Kreislaufwirtschaft in der Bauindustrie',
      partTitleDe: 'Lesen Teil 2 · Anspruchsvolle Reportage (Multiple Choice a / b / c)',
      instructionsDe: 'Lesen Sie die Reportage sorgfältig und wählen Sie bei jeder Aufgabe die zutreffende Aussage (a, b oder c).',
      instructionsAr: 'اقرأ التحقيق الصحفي بعمق واختر الإجابة الدقيقة (a أو b أو c).',
      texts: [
        {
          id: 'ga2-1',
          label: 'Reportage',
          title: 'Häuser als Rohstofflager: Bauen ohne Abrissmüll',
          body: 'Der Bausektor verursacht in Europa mehr als ein Drittel des gesamten Abfallaufkommens und einen erheblichen Anteil der weltweiten CO2-Emissionen — vor allem durch die energieintensive Zementproduktion. Eine neue Generation von Architektinnen verfolgt deshalb das Prinzip des „Urban Mining“: Bestehende Gebäude gelten nicht mehr als künftiger Bauschutt, sondern als dokumentierte Materiallager. Mithilfe digitaler Gebäudepässe wird bereits beim Bau erfasst, welche Stahlträger, Holzmodule oder Fenster sich Jahrzehnte später schadensfrei demontieren und wiederverwenden lassen. Noch bremsen allerdings haftungsrechtliche Hürden den Durchbruch, weil gebrauchte Bauteile in Normen oft strenger geprüft werden müssen als fabrikneue Ware. Pionierprojekte in Zürich, Wien und Berlin belegen dennoch, dass zirkuläres Bauen architektonisch anspruchsvoll und langfristig wirtschaftlich sein kann.',
        },
      ],
      questions: [
        mc(1, 'Worauf beruht die hohe Klimabelastung der Baubranche maßgeblich?', 'Auf dem hohen Energiebedarf bei der Zementherstellung und großen Abfallmengen.', 'Ausschließlich auf dem Transport von Holzbauteilen.', 'Auf der fehlenden Wärmedämmung in Neubauten.', 'a', 'Zementproduktion und über ein Drittel des Abfallaufkommens werden genannt.', 'إنتاج الإسمنت المستهلك للطاقة وحجم النفايات الكبير.'),
        mc(2, 'Was bezeichnet der Begriff „Urban Mining“ im Artikel?', 'Die systematische Wiederverwendung von Baumaterialien aus bestehenden Gebäuden.', 'Den Abbau von Mineralien unterhalb von Innenstädten.', 'Die digitale Vermessung historischer Baudenkmäler.', 'a', 'Bestehende Gebäude dienen als Materiallager zur Demontage und Wiederverwendung.', 'إعادة استخدام مواد البناء من المباني القائمة.'),
        mc(3, 'Welches Hindernis verzögert derzeit die breite Umsetzung?', 'Strenge Normen und haftungsrechtliche Fragen bei gebrauchten Bauteilen.', 'Mangelndes Interesse von Architekturbüros.', 'Die Unmöglichkeit, Holz und Stahl zu trennen.', 'a', 'Haftungsrechtliche Hürden und strengere Prüfungen gebrauchter Bauteile.', 'العقبات القانونية ومعايير الفحص الصارمة للمواد المستعملة.'),
        mc(4, 'Wozu dienen digitale Gebäudepässe?', 'Sie halten genau fest, welche Materialien später wiederverwendet werden können.', 'Sie ersetzen die Baugenehmigung durch die Stadtverwaltung.', 'Sie berechnen ausschließlich die Heizkosten der Mieter.', 'a', 'Sie dokumentieren demontierbare und wiederverwendbare Bauteile.', 'توثّق المواد القابلة للفك وإعادة الاستخدام مستقبلاً.'),
        mc(5, 'Welche Haltung nimmt der Text gegenüber dem zirkulären Bauen ein?', 'Differenziert optimistisch trotz bestehender rechtlicher Hürden.', 'Grundsätzlich ablehnend wegen zu hoher Kosten.', 'Rein historisch ohne Bezug zur Gegenwart.', 'a', 'Pionierprojekte zeigen Potenzial, auch wenn Hürden noch bremsen.', 'موقف متفائل ومتوازن رغم الإشارة للعقبات القانونية.'),
      ],
    },
    {
      theme: 'C1/C2 Kommentar: Wissenschaftskommunikation in Krisenzeiten',
      partTitleDe: 'Lesen Teil 2 · Wissenschaftlicher Kommentar (Multiple Choice)',
      instructionsDe: 'Lesen Sie den Kommentar und bestimmen Sie die jeweils zutreffende Aussage.',
      instructionsAr: 'اقرأ التعليق التحليلي وحدد الإجابة الصحيحة.',
      texts: [
        {
          id: 'ga2-2',
          label: 'Kommentar',
          title: 'Warum Zweifel zur Forschung gehören',
          body: 'In öffentlichen Debatten wird von Wissenschaftlerinnen häufig das erwartet, was Forschung ihrem Wesen nach nur selten liefern kann: sofortige, endgültige Gewissheit. Wenn neue Daten eine frühere Einschätzung korrigieren, deuten Kritiker dies rasch als Schwäche oder Widerspruch. Tatsächlich bildet gerade die ständige Überprüfung vorläufiger Thesen das Fundament wissenschaftlicher Verlässlichkeit. Wer hingegen Unsicherheiten verschweigt, um Politik oder Publikum zu beruhigen, riskiert langfristig den Verlust öffentlichen Vertrauens. Gelungene Wissenschaftskommunikation erklärt deshalb nicht bloß Ergebnisse, sondern macht transparent, wie Erkenntnis entsteht — einschließlich ihrer offenen Fragen.',
        },
      ],
      questions: [
        mc(1, 'Worin sieht der Kommentar ein zentrales Missverständnis der Öffentlichkeit?', 'In der Erwartung, Forschung müsse sofort endgültige Wahrheiten liefern.', 'In der Annahme, Forschung sei grundsätzlich zu teuer.', 'Im Desinteresse der Medien an neuen Studien.', 'a', 'Öffentlichkeit erwartet sofortige, endgültige Gewissheit.', 'توقّع الجمهور حصول العلم على يقين نهائي فوري.'),
        mc(2, 'Wie bewertet der Autor die Korrektur früherer wissenschaftlicher Einschätzungen?', 'Als Beleg für die Funktionsfähigkeit und Verlässlichkeit der Forschung.', 'Als vermeidbaren Fehler ungenauer Studien.', 'Als Folge politischer Einflussnahme.', 'a', 'Ständige Überprüfung bildet das Fundament wissenschaftlicher Verlässlichkeit.', 'دليل على موثوقية المنهج العلمي وتصحيحه الذاتي.'),
        mc(3, 'Welche Gefahr entsteht laut Text, wenn Forschende Unsicherheiten verschweigen?', 'Das Vertrauen der Bevölkerung kann dauerhaft beschädigt werden.', 'Neue Fördergelder werden sofort gestrichen.', 'Medien berichten gar nicht mehr über das Thema.', 'a', 'Man riskiert langfristig den Verlust öffentlichen Vertrauens.', 'تهديد ثقة المجتمع على المدى الطويل.'),
        mc(4, 'Was kennzeichnet laut Kommentar gute Wissenschaftskommunikation?', 'Sie vermittelt neben Resultaten auch den Weg und die Grenzen der Erkenntnis.', 'Sie verzichtet vollständig auf Fachbegriffe und Daten.', 'Sie überlässt Erklärungen allein der Politik.', 'a', 'Sie macht transparent, wie Erkenntnis entsteht — inkl. offener Fragen.', 'توضح آلية الوصول للنتائج والأسئلة المفتوحة بشفافية.'),
      ],
    },
    {
      theme: 'C1/C2 Reportage: Zukunft der Innenstädte',
      partTitleDe: 'Lesen Teil 2 · Gesellschaftsreportage (Multiple Choice)',
      instructionsDe: 'Lesen Sie die Reportage und wählen Sie die korrekte Antwort (a, b oder c).',
      instructionsAr: 'اقرأ التقرير واختر الإجابة الصحيحة.',
      texts: [
        {
          id: 'ga2-3',
          label: 'Reportage',
          title: 'Jenseits des Schaufensters: Neue Nutzung für leere Kaufhäuser',
          body: 'Der Strukturwandel im Einzelhandel hinterlässt in vielen deutschen Fußgängerzonen riesige leer stehende Warenhäuser. Wo früher auf sechs Etagen Kleidung und Haushaltswaren verkauft wurden, entstehen heute überraschende Mischkonzepte: Stadtbibliotheken teilen sich das Gebäude mit medizinischen Versorgungszentren, Start-up-Werkstätten, Musikschulen und Wohnungen im Obergeschoss. Stadtsoziologen begrüßen diese Abkehr von der reinen Konsumzone. Eine lebendige Mitte entstehe erst dort, wo Menschen arbeiten, wohnen, lernen und sich begegnen — nicht nur dort, wo sie einkaufen. Voraussetzung für solche Umbauten sind allerdings flexible Bauvorschriften und langfristige Partnerschaften zwischen Kommunen und Eigentümern.',
        },
      ],
      questions: [
        mc(1, 'Welcher Trend prägt den Umbau vieler ehemaliger Kaufhäuser?', 'Eine vielfältige Kombination aus Kultur, Dienstleistung, Arbeit und Wohnen.', 'Der vollständige Abriss zugunsten großer Parkhäuser.', 'Die Umwandlung in exklusive Luxus-Boutiquen.', 'a', 'Mischkonzepte aus Bibliothek, Praxis, Werkstätten und Wohnungen.', 'مفاهيم متعددة الاستخدامات تجمع السكن والثقافة والخدمات.'),
        mc(2, 'Wie schätzen Stadtsoziologen diese Entwicklung ein?', 'Positiv, weil Innenstädte dadurch wieder zu echten Lebensräumen werden.', 'Skeptisch, weil der Einzelhandel völlig verschwindet.', 'Gleichgültig, da nur Vororte relevant sind.', 'a', 'Sie begrüßen die Abkehr von der reinen Konsumzone.', 'إيجابياً لأنها تعيد الحياة المتنوعة لوسط المدن.'),
        mc(3, 'Was wird als notwendige Bedingung für den Erfolg genannt?', 'Anpassungsfähige Bauregeln und verlässliche Kooperationen.', 'Niedrigere Öffnungszeiten für Geschäfte.', 'Ein Verbot des Online-Handels.', 'a', 'Flexible Bauvorschriften und Partnerschaften zwischen Kommunen und Eigentümern.', 'لوائح بناء مرنة وشراكات طويلة الأمد.'),
        mc(4, 'Was kritisiert der Text indirekt an der früheren Nutzung der Innenstädte?', 'Ihre einseitige Ausrichtung auf das reine Einkaufen.', 'Ihre zu große Wohnfläche.', 'Ihre zu geringe Anzahl an Schulen.', 'a', 'Lebendigkeit entsteht nicht allein durch Konsum.', 'اقتصارها السابق على التسوق والاستهلاك فقط.'),
      ],
    },
    {
      theme: 'C1/C2 Essay: Wert der Muße in der Leistungsgesellschaft',
      partTitleDe: 'Lesen Teil 2 · Kultur-Essay (Multiple Choice)',
      instructionsDe: 'Lesen Sie den Essay-Auszug und lösen Sie die Aufgaben 1–4.',
      instructionsAr: 'اقرأ مقتطف المقال الفكري وأجب عن الأسئلة 1–4.',
      texts: [
        {
          id: 'ga2-4',
          label: 'Essay',
          title: 'Lob des zweckfreien Denkens',
          body: 'Selbst die Freizeit unterliegt heute zunehmend der Logik der Selbstoptimierung: Joggingrunden werden vermessen, Urlaube minutiös durchgeplant und Hobbys auf ihren Nutzen für den Lebenslauf geprüft. Philosophen und Kreativitätsforscher warnen vor diesem lückenlosen Effizienzdenken. Gerade Phasen scheinbarer Untätigkeit — ein zielloser Spaziergang oder das bloße Nachdenken ohne Zeitdruck — ermöglichen es dem Gehirn, entfernte Ideen neu zu verknüpfen. Muße ist demnach kein luxuriöser Gegenpol zur Arbeit, sondern eine stille Quelle für Originalität und seelische Widerstandskraft.',
        },
      ],
      questions: [
        mc(1, 'Welches Phänomen beschreibt der Autor zu Beginn des Essays?', 'Dass auch Freizeit zunehmend nach Leistung und Nutzen bewertet wird.', 'Dass Menschen heute deutlich weniger Sport treiben als früher.', 'Dass niemand mehr in den Urlaub fährt.', 'a', 'Freizeit unterliegt der Logik der Selbstoptimierung.', 'خضوع وقت الفراغ نفسه لمنطق الإنتاجية وتحسين الذات.'),
        mc(2, 'Welchen Nutzen haben laut Forschung Phasen ohne festes Ziel?', 'Sie fördern unerwartete geistige Verknüpfungen und Kreativität.', 'Sie senken die Konzentrationsfähigkeit dauerhaft.', 'Sie ersetzen fachliche Ausbildung vollständig.', 'a', 'Das Gehirn verknüpft entfernte Ideen neu.', 'تسمح للدماغ بربط الأفكار المتباعدة وتوليد الإبداع.'),
        mc(3, 'Wie definiert der Text „Muße“ abschließend?', 'Als wichtige Voraussetzung für Originalität und psychische Stabilität.', 'Als bloße Faulheit ohne gesellschaftlichen Wert.', 'Als reine Erholung nach körperlicher Schwerstarbeit.', 'a', 'Stille Quelle für Originalität und seelische Widerstandskraft.', 'مصدر هادئ للأصالة والمرونة النفسية.'),
        mc(4, 'Welcher Titel fasst die Kernaussage ebenfalls treffend zusammen?', 'Warum kreative Impulse Freiräume brauchen.', 'Effiziente Zeitplanung im Urlaub.', 'Warum Hobbys dem Beruf schaden.', 'a', 'Kernpunkt ist die produktive Kraft zweckfreier Freiräume.', 'لماذا يحتاج الإبداع إلى مساحات خالية من الضغوط.'),
      ],
    },
  ],
  teil3: [
    buildKeyedMatchingLesen({
      theme: 'C1/C2 Textkohäsion: Energiewende & Speichertechnologie',
      partTitleDe: 'Lesen Teil 3 · Satz- & Absatzkohäsion (Lücken a–h zuordnen)',
      instructionsDe: 'Im folgenden Fachtext wurden fünf Sätze entfernt. Ordnen Sie den Lücken [1]–[5] den jeweils passenden Satz aus der Liste (a–h) zu. Drei Sätze passen nicht.',
      instructionsAr: 'أُزيلت خمس جمل من النص الأكاديمي التالي. اختر لكل فراغ [1]–[5] الجملة المناسبة من القائمة (a–h).',
      referenceList: [
        { key: 'a', text: 'Gerade in windstillen Winterwochen drohen dadurch erhebliche Versorgungsengpässe.' },
        { key: 'b', text: 'Deshalb rücken großskalige Batteriespeicher und Wasserstoffkraftwerke ins Zentrum der Forschung.' },
        { key: 'c', text: 'Allerdings liegen die Umwandlungsverluste bei grünem Wasserstoff bislang noch deutlich höher.' },
        { key: 'd', text: 'Hinzu kommt der beschleunigte Ausbau intelligenter Stromnetze, die Nachfrage flexibel steuern.' },
        { key: 'e', text: 'Nur das Zusammenspiel mehrerer Speicherformen garantiert langfristig eine stabile Stromversorgung.' },
        { key: 'f', text: 'Aus diesem Grund wurden sämtliche Windkraftanlagen im Norden wieder abgebaut.' },
        { key: 'g', text: 'Private Haushalte verbrauchen nachts grundsätzlich doppelt so viel Strom wie Industrieanlagen.' },
        { key: 'h', text: 'Bereits im neunzehnten Jahrhundert spielte Solarenergie die dominierende Rolle.' },
      ],
      texts: [
        {
          id: 'ga3-1',
          label: 'Fachtext mit Lücken',
          title: 'Strom für dunkle Tage',
          body: 'Der Ausbau von Wind- und Solarenergie schreitet in Europa rasch voran, doch ihre Erzeugung schwankt stark mit dem Wetter. [1] Wer die Klimaziele erreichen will, muss überschüssigen Sommerstrom zuverlässig über Tage und Monate hinweg nutzbar machen. [2] Lithium-Ionen- und Natrium-Batterien eignen sich hervorragend für kurzfristige Schwankungen im Stundenbereich, stoßen bei saisonaler Speicherung jedoch an wirtschaftliche Grenzen. [3] Dennoch bleibt er für die Stahl- und Chemieindustrie sowie als Langzeitreserve nahezu unverzichtbar. [4] Wärmepumpen und Elektroautos laden künftig bevorzugt dann, wenn besonders viel günstiger Windstrom im Netz ist. [5]',
        },
      ],
      answers: [
        [1, 'Lücke [1]', 'a', '„dadurch“ verweist direkt auf die wetterbedingten Schwankungen.', 'تتصل منطقياً بالتقلبات المناخية وتحدي الأسابيع بلا رياح.'],
        [2, 'Lücke [2]', 'b', '„Deshalb“ knüpft an die Notwendigkeit zuverlässiger Speicherung an.', 'نتيجة منطقية للحاجة لتخزين الكهرباء.'],
        [3, 'Lücke [3]', 'c', 'Kontrast zwischen Batterien und Wasserstoff; der Folgesatz „Dennoch bleibt er ...“ bezieht sich auf Wasserstoff.', 'تتحدث عن خسائر التحويل في الهيدروجين، والضمير er بعدها يعود عليه.'],
        [4, 'Lücke [4]', 'd', 'Leitet zu intelligenten Netzen über, die im Folgesatz durch Wärmepumpen/E-Autos konkretisiert werden.', 'تمهد للشبكات الذكية المذكورة في الجملة التالية.'],
        [5, 'Lücke [5]', 'e', 'Stimmiger Schlusssatz, der alle genannten Bausteine bündelt.', 'جملة ختامية تجمع كل العناصر المذكورة.'],
      ],
    }),
    buildKeyedMatchingLesen({
      theme: 'C1/C2 Textkohäsion: Sprache und künstliche Übersetzung',
      partTitleDe: 'Lesen Teil 3 · Satz- & Absatzkohäsion (Lücken a–h zuordnen)',
      instructionsDe: 'Ordnen Sie den Lücken [1]–[5] den passenden Satz aus der Auswahlliste (a–h) zu.',
      instructionsAr: 'اختر الجملة المناسبة لسياق النص في كل فراغ [1]–[5].',
      referenceList: [
        { key: 'a', text: 'In Sekundenschnelle liefern neuronale Systeme heute überraschend flüssige Entwürfe.' },
        { key: 'b', text: 'Sobald jedoch Ironie, kulturelle Anspielungen oder juristische Feinheiten ins Spiel kommen, zeigen sich klare Grenzen.' },
        { key: 'c', text: 'Professionelle Übersetzerinnen übernehmen daher zunehmend die Rolle sprachlicher Prüfer und Kulturvermittler.' },
        { key: 'd', text: 'Zugleich stellt sich im Fremdsprachenunterricht die Frage, wozu man überhaupt noch selbst eine Sprache lernt.' },
        { key: 'e', text: 'Denn echtes Vertrauen entsteht zwischen Menschen noch immer im unmittelbaren, unvermittelten Gespräch.' },
        { key: 'f', text: 'Seit fünf Jahren werden weltweit überhaupt keine gedruckten Wörterbücher mehr genutzt.' },
        { key: 'g', text: 'Deshalb beschlossen alle Universitäten, sämtliche Sprachstudiengänge abzuschaffen.' },
        { key: 'h', text: 'Maschinelle Systeme können ausschließlich lateinische Texte verarbeiten.' },
      ],
      texts: [
        {
          id: 'ga3-2',
          label: 'Fachtext mit Lücken',
          title: 'Übersetzen im Zeitalter neuronaler Netze',
          body: 'Kaum ein Arbeitsfeld hat sich durch moderne Sprachmodelle so sichtbar gewandelt wie die Übersetzungsbranche. [1] Für einfache Gebrauchsanweisungen oder interne E-Mails genügen diese Resultate oft schon nach kurzer Durchsicht. [2] Ein einziges falsch gewähltes Modalverb kann in einem Vertrag erhebliche Rechtsfolgen auslösen. [3] Sie verfeinern Tonfall, Kontext und Zielgruppenbezug. [4] Sprachpädagogen verweisen dabei auf mehr als bloße Informationsübermittlung. [5]',
        },
      ],
      answers: [
        [1, 'Lücke [1]', 'a', 'Führt „diese Resultate“ im Folgesatz ein.', 'تقدم مصطلح المسودات السريعة الذي تعود عليه الجملة التالية.'],
        [2, 'Lücke [2]', 'b', 'Kontrast „jedoch“ leitet zum Beispiel mit juristischen Verträgen über.', 'تبدأ الاستدراك حول الدقة القانونية والثقافية.'],
        [3, 'Lücke [3]', 'c', '„Sie“ im Folgesatz bezieht sich direkt auf „Professionelle Übersetzerinnen“.', 'الضمير Sie في الجملة التالية يعود على المترجمين المحترفين.'],
        [4, 'Lücke [4]', 'd', 'Eröffnet den Perspektivwechsel zum Fremdsprachenunterricht.', 'تفتح النقاش حول تعليم اللغات الأجنبية.'],
        [5, 'Lücke [5]', 'e', 'Begründet mit „Denn“ die Aussage der Sprachpädagogen.', 'تعلّل أهمية التعلم الحقيقي وبناء الثقة المباشرة.'],
      ],
    }),
    buildKeyedMatchingLesen({
      theme: 'C1/C2 Textkohäsion: Demografischer Wandel & Pflege',
      partTitleDe: 'Lesen Teil 3 · Satz- & Absatzkohäsion (Lücken a–h zuordnen)',
      instructionsDe: 'Setzen Sie die fünf passenden Sätze aus (a–h) in die Lücken [1]–[5] ein.',
      instructionsAr: 'أدرج الجمل الخمس المناسبة من (a–h) في الفراغات [1]–[5].',
      referenceList: [
        { key: 'a', text: 'Gleichzeitig treten in den kommenden Jahren geburtenstarke Jahrgänge in den Ruhestand.' },
        { key: 'b', text: 'In vielen Krankenhäusern bleiben daher schon heute ganze Stationen zeitweise unterbesetzt.' },
        { key: 'c', text: 'Neben fairen Löhnen und verlässlichen Dienstplänen spielt die gezielte Zuwanderung eine Schlüsselrolle.' },
        { key: 'd', text: 'Entscheidend für langfristigen Erfolg ist dabei nicht nur die Anwerbung, sondern eine wertschätzende Integration vor Ort.' },
        { key: 'e', text: 'Digitale Dokumentationshilfen können zusätzlich Zeit für die direkte Zuwendung am Patienten schaffen.' },
        { key: 'f', text: 'Infolgedessen benötigen Krankenhäuser ab nächstem Jahr kein Pflegepersonal mehr.' },
        { key: 'g', text: 'Der demografische Wandel betrifft ausschließlich kleine Inselstaaten.' },
        { key: 'h', text: 'Aus diesem Grund wurde das Rentenalter auf vierzig Jahre gesenkt.' },
      ],
      texts: [
        {
          id: 'ga3-3',
          label: 'Fachtext mit Lücken',
          title: 'Wege aus dem Fachkräftemangel im Gesundheitswesen',
          body: 'Dank medizinischer Fortschritte steigt die Lebenserwartung in Deutschland, Österreich und der Schweiz kontinuierlich an. [1] Diese doppelte Entwicklung vergrößert die Lücke zwischen steigendem Pflegebedarf und verfügbarem Personal. [2] Gesundheitsökonomen sind sich einig, dass Einzelmaßnahmen allein nicht ausreichen. [3] Qualifizierte Pflegekräfte aus dem Ausland müssen jedoch oft monatelang auf die Anerkennung ihrer Abschlüsse warten. [4] Sprachförderung im Betrieb und bezahlbarer Wohnraum helfen, neue Teams dauerhaft zu binden. [5]',
        },
      ],
      answers: [
        [1, 'Lücke [1]', 'a', 'Ergibt zusammen mit Satz 1 „Diese doppelte Entwicklung“.', 'تشكّل مع الجملة الأولى التطور المزدوج المذكور لاحقاً.'],
        [2, 'Lücke [2]', 'b', 'Konkrete Folge („daher“) der Personal-Lücke.', 'نتيجة مباشرة لنقص الكوادر.'],
        [3, 'Lücke [3]', 'c', 'Leitet zur gezielten Zuwanderung im nächsten Satz über.', 'تمهد للحديث عن استقطاب الكوادر من الخارج.'],
        [4, 'Lücke [4]', 'd', 'Bezieht sich auf die Integration, die im nächsten Satz konkretisiert wird.', 'تركّز على الاندماج الذي تفصّله الجملة التالية.'],
        [5, 'Lücke [5]', 'e', 'Schließt mit ergänzender Entlastung durch digitale Dokumentation ab.', 'تختتم النص بدور التوثيق الرقمي في توفير الوقت.'],
      ],
    }),
    buildKeyedMatchingLesen({
      theme: 'C1/C2 Textkohäsion: Musik und Gedächtnis',
      partTitleDe: 'Lesen Teil 3 · Satz- & Absatzkohäsion (Lücken a–h zuordnen)',
      instructionsDe: 'Ordnen Sie die fehlenden Sätze aus (a–h) den Lücken [1]–[5] korrekt zu.',
      instructionsAr: 'طابق الجمل المفقودة مع الفراغات [1]–[5].',
      referenceList: [
        { key: 'a', text: 'Schon wenige Takte eines vertrauten Liedes rufen oft lebhafte Erinnerungen an längst vergangene Lebensabschnitte wach.' },
        { key: 'b', text: 'Hirnscans zeigen, dass musikalische Eindrücke eng mit emotionalen Zentren verknüpft gespeichert werden.' },
        { key: 'c', text: 'Dieses Phänomen nutzen Therapeutinnen inzwischen gezielt in der Begleitung von Menschen mit Demenz.' },
        { key: 'd', text: 'Selbst wenn die Alltagssprache bereits stark eingeschränkt ist, singen viele Betroffene bekannte Strophen mühelos mit.' },
        { key: 'e', text: 'Musik dient somit weit mehr als bloßer Unterhaltung — sie bildet eine stabile Brücke zur eigenen Biografie.' },
        { key: 'f', text: 'Aus diesem Grund hören Kinder heute grundsätzlich keine Melodien mehr.' },
        { key: 'g', text: 'Gleichwohl konnte die Forschung bislang keinerlei Verbindung zwischen Musik und Emotionen nachweisen.' },
        { key: 'h', text: 'Sämtliche Konzertsäle wurden daher in ruhige Bibliotheken umgebaut.' },
      ],
      texts: [
        {
          id: 'ga3-4',
          label: 'Fachtext mit Lücken',
          title: 'Klangspuren im Gedächtnis',
          body: 'Kaum ein Sinneseindruck berührt Menschen so unmittelbar wie Musik. [1] Neuropsychologen haben untersucht, warum Melodien deutlich länger haften bleiben als bloße Zahlen oder Fakten. [2] Weil Klang, Rhythmus und Gefühl parallel verarbeitet werden, entstehen besonders widerstandsfähige Gedächtnisnetzwerke. [3] In zahlreichen Pflegeeinrichtungen gehören gemeinsame Singstunden deshalb fest zum Wochenprogramm. [4] Angehörige berichten häufig von spürbarer Aufhellung und neuen Gesprächsimpulsen danach. [5]',
        },
      ],
      answers: [
        [1, 'Lücke [1]', 'a', 'Konkretisiert unmittelbar die Wirkung von Musik auf Erinnerungen.', 'توضّح الأثر المباشر للموسيقى على استحضار الذكريات.'],
        [2, 'Lücke [2]', 'b', 'Beantwortet die Frage der Neuropsychologen im vorherigen Satz.', 'تجيب عن سبب بقاء الألحان في الذاكرة.'],
        [3, 'Lücke [3]', 'c', 'Leitet zur therapeutischen Anwendung in Pflegeeinrichtungen über.', 'تنتقل إلى التطبيق العلاجي مع مرضى الخرف.'],
        [4, 'Lücke [4]', 'd', 'Veranschaulicht das Ergebnis der gemeinsamen Singstunden.', 'تعرض مثالاً ملموساً لتفاعل المرضى مع الغناء.'],
        [5, 'Lücke [5]', 'e', 'Passendes zusammenfassendes Fazit („somit“).', 'خاتمة شاملة تلخص قيمة الموسيقى للذاكرة.'],
      ],
    }),
  ],
};

export const GOETHE_ADV_SB: Record<LiveSprachbausteinePart, readonly TelcSprachbausteineSet[]> = {
  teil1: [
    {
      theme: 'C1/C2 Grammatik & Stil: Wissenschaftliches Schreiben',
      textTitle: 'Die Rolle offener Forschungsdaten',
      clozeText:
        'In der internationalen Wissenschaft gewinnt „Open Science“ zunehmend [1] Bedeutung. [2] Forschungsdaten öffentlich zugänglich gemacht werden, lassen sich Ergebnisse leichter überprüfen. Kritiker befürchten [3], dass sensible Daten missbraucht werden [4]. Gleichwohl überwiegt unter Fachleuten die Ansicht, die Transparenz [5] die Qualität langfristig. Insbesondere die noch zu [6] Methoden erfordern klare ethische Richtlinien. [7] ausreichender Finanzierung scheitern jedoch manche Plattformen nach wenigen Jahren. Es gilt [8], verlässliche Strukturen zu schaffen, [9] langfristiger Bestand gesichert ist. Nur so kann Wissenschaft ihrem gesellschaftlichen Auftrag gerecht [10].',
      questions: [
        mc(1, 'Lücke [1]', 'an', 'in', 'mit', 'a', 'Feste Verbindung: an Bedeutung gewinnen.', 'التعبير الثابت an Bedeutung gewinnen.'),
        mc(2, 'Lücke [2]', 'Indem', 'Obwohl', 'Trotzdem', 'a', 'Modalsatz (Mittel/Weg) → Indem.', 'أداة الوسيلة Indem.'),
        mc(3, 'Lücke [3]', 'indessen', 'deshalb', 'folglich', 'a', 'Gehobener Gegensatz: indessen (= jedoch).', 'استدراك راقٍ indessen.'),
        mc(4, 'Lücke [4]', 'könnten', 'konnten', 'gekonnt', 'a', 'Konjunktiv II für eine Befürchtung → könnten.', 'صيغة الاحتمال könnten.'),
        mc(5, 'Lücke [5]', 'stärke', 'stärktet', 'gestärkt', 'a', 'Indirekte Rede im Konjunktiv I → stärke.', 'كلام منقول Konjunktiv I: stärke.'),
        mc(6, 'Lücke [6]', 'etablierenden', 'etablierten', 'etablieren', 'a', 'Gerundiv (zu + Partizip I) → die zu etablierenden Methoden.', 'تركيب Gerundiv: zu etablierenden.'),
        mc(7, 'Lücke [7]', 'Mangels', 'Gemäß', 'Zugunsten', 'a', 'Genitivpräposition „mangels“ (= weil etwas fehlt).', 'حرف الجر Mangels بمعنى بسبب نقص.'),
        mc(8, 'Lücke [8]', 'nunmehr', 'irgendwann', 'weder', 'a', 'Gehobenes Adverb: es gilt nunmehr ...', 'ظرف راقٍ nunmehr (الآن).'),
        mc(9, 'Lücke [9]', 'deren', 'dessen', 'denen', 'a', 'Genitiv-Relativpronomen Plural („Strukturen“) → deren.', 'اسم موصول جمع للمضاف إليه deren.'),
        mc(10, 'Lücke [10]', 'werden', 'sein', 'haben', 'a', 'Feste Wendung: einem Auftrag gerecht werden.', 'التعبير الثابت gerecht werden.'),
      ],
    },
    {
      theme: 'C1/C2 Grammatik & Stil: Globale Lieferketten',
      textTitle: 'Resilienz statt bloßer Kosteneffizienz',
      clozeText:
        'Jahrzehntelang wurden internationale Lieferketten primär [1] maximale Kostensenkung ausgerichtet. [2] globale Krisen wiederholt Engpässe auslösten, überdenken viele Unternehmen diese Strategie. Ein vollständiger Rückzug aus dem Welthandel [3] indes weder realistisch noch wünschenswert. Vielmehr kommt es [4] an, Bezugsquellen breiter zu streuen. [5] die Kosten kurzfristig steigen, erhöht eine höhere Lagerhaltung die Planungssicherheit. Unternehmen, [6] Lieferanten in mehreren Regionen sitzen, bewältigen Störungen deutlich rascher. Die Reform bedarf einer sorgfältigen [7]. [8] klarer europäischer Vorgaben wächst zudem der Druck, soziale Standards einzuhalten. Hätte man früher umgesteuert, [9] manche Produktionsausfälle vermeidbar gewesen. Dieser Wandel lässt sich nicht mehr [10].',
      questions: [
        mc(1, 'Lücke [1]', 'auf', 'an', 'bei', 'a', 'Feste Verbindung: ausrichten auf + Akkusativ.', 'الفعل ausrichten يأخذ auf.'),
        mc(2, 'Lücke [2]', 'Nachdem', 'Falls', 'Ob', 'a', 'Vorzeitigkeit in der Vergangenheit → Nachdem.', 'زمن سابق للحدث Nachdem.'),
        mc(3, 'Lücke [3]', 'wäre', 'wurde', 'habe', 'a', 'Konjunktiv II für eine Einschätzung → wäre.', 'تقدير افتراضي wäre.'),
        mc(4, 'Lücke [4]', 'darauf', 'dafür', 'damit', 'a', 'Feste Verbindung: es kommt darauf an, ...', 'التعبير الثابت es kommt darauf an.'),
        mc(5, 'Lücke [5]', 'Obgleich', 'Sofern', 'Sodass', 'a', 'Gehobene konzessive Konjunktion → Obgleich.', 'أداة التناقض الراقية Obgleich.'),
        mc(6, 'Lücke [6]', 'deren', 'dessen', 'die', 'a', 'Genitiv-Relativpronomen Plural („Unternehmen“) → deren.', 'اسم موصول جمع للمضاف إليه deren.'),
        mc(7, 'Lücke [7]', 'Abwägung', 'abwägen', 'abgewogen', 'a', '„bedürfen“ regiert den Genitiv (einer Abwägung).', 'الفعل bedürfen يتطلب Genitiv.'),
        mc(8, 'Lücke [8]', 'Infolge', 'Trotz', 'Anstelle', 'a', 'Kausale Genitivpräposition „infolge“ (= aufgrund).', 'حرف الجر السببي Infolge.'),
        mc(9, 'Lücke [9]', 'wären', 'seien', 'hatten', 'a', 'Konjunktiv II Vergangenheit Plural → wären gewesen.', 'ماضٍ غير واقعي للجمع wären.'),
        mc(10, 'Lücke [10]', 'aufhalten', 'aufgehalten', 'aufzuhalten', 'a', 'Passiversatz „sich lassen + Infinitiv ohne zu“.', 'بعد sich lassen يأتي المصدر بدون zu.'),
      ],
    },
    {
      theme: 'C1/C2 Grammatik & Stil: Stadtarchitektur & Klimaanpassung',
      textTitle: 'Bauen für das nächste Jahrhundert',
      clozeText:
        'Angesichts steigender Sommertemperaturen sehen sich Kommunen [1] gezwungen, den öffentlichen Raum neu zu denken. [2] der schlichte Einsatz von Klimaanlagen das Problem lediglich nach außen verlagert, bieten schattige Plätze nachhaltige Abhilfe. Besonders wirksam erweisen sich neu [3] Baumbestände entlang dicht bebauter Straßenzüge. Die Stadtplanerin betonte, man [4] Frischluftschneisen unbedingt freihalten. [5] knapper Kassen lassen sich Pilotprojekte oft mithilfe von Förderprogrammen finanzieren. Dabei spielt es eine große Rolle, [6] frühzeitig die Anwohner einbezogen werden. Alles, [7] ohne Bürgerbeteiligung beschlossen wird, stößt erfahrungsgemäß auf Widerstand. [8] ein klares Konzept vorliegt, profitieren Gesundheit und Lebensqualität gleichermaßen. Die Maßnahme tritt [9] Beginn des kommenden Haushaltsjahres in Kraft und zieht langfristige Vorteile [10] sich.',
      questions: [
        mc(1, 'Lücke [1]', 'dazu', 'dabei', 'davon', 'a', 'Feste Verbindung: sich dazu gezwungen sehen.', 'التركيب sich dazu gezwungen sehen.'),
        mc(2, 'Lücke [2]', 'Während', 'Weil', 'Damit', 'a', 'Gegenüberstellung (Adversativsatz) → Während.', 'للمقابلة والمقارنة Während.'),
        mc(3, 'Lücke [3]', 'angepflanzte', 'anpflanzende', 'angepflanzt', 'a', 'Abgeschlossenes Passivattribut → Partizip II.', 'صفة مبنية للمجهول angepflanzte.'),
        mc(4, 'Lücke [4]', 'müsse', 'musste', 'müssen', 'a', 'Konjunktiv I in der indirekten Rede → müsse.', 'كلام منقول müsse.'),
        mc(5, 'Lücke [5]', 'Ungeachtet', 'Zwecks', 'Mithilfe', 'a', 'Gehobene Konzessivpräposition „ungeachtet“ (= trotz).', 'حرف الجر Ungeachtet بمعنى بالرغم من.'),
        mc(6, 'Lücke [6]', 'wie', 'dass', 'obwohl', 'a', 'Gradfrage: wie frühzeitig ...', 'للسؤال عن مدى التبكير wie.'),
        mc(7, 'Lücke [7]', 'was', 'das', 'welches', 'a', 'Nach „alles“ steht immer das Relativpronomen „was“.', 'بعد alles نستخدم was دائماً.'),
        mc(8, 'Lücke [8]', 'Sofern', 'Obwohl', 'Indes', 'a', 'Gehobener Konditionalsatz → Sofern.', 'أداة الشرط الراقية Sofern.'),
        mc(9, 'Lücke [9]', 'mit', 'aus', 'über', 'a', 'Feste Wendung: mit Beginn ... in Kraft treten.', 'التعبير الثابت mit Beginn.'),
        mc(10, 'Lücke [10]', 'nach', 'vor', 'auf', 'a', 'Feste Verbindung: etwas nach sich ziehen.', 'التعبير الاصطلاحي nach sich ziehen.'),
      ],
    },
    {
      theme: 'C1/C2 Grammatik & Stil: Demokratische Diskurskultur',
      textTitle: 'Zuhören als politische Tugend',
      clozeText:
        'Eine offene Gesellschaft lebt [1], dass unterschiedliche Positionen fair ausgehandelt werden. [2] sich Debatten in sozialen Netzwerken häufig zuspitzen, wächst das Bedürfnis nach sachlichen Foren. Es hat zuweilen den Anschein, als [3] laute Polemik mehr Aufmerksamkeit als fundierte Argumente. [4] zeigen Bürgerdialoge vor Ort, wie konstruktiv Menschen miteinander ringen können. Je vielfältiger die Perspektiven sind, [5] tragfähiger fallen gemeinsame Lösungen aus. Entscheidend ist, Kritik nicht persönlich zu nehmen, [6] sie als Beitrag zur Klärung zu begreifen. Der vorliegende Bericht stellt die bisherigen Annahmen grundsätzlich in [7]. [8] der Studie fördert respektvoller Austausch das Vertrauen in demokratische Institutionen. Es liegt [9] jedem Einzelnen, im Alltag Maß und Respekt zu wahren — [10] beginnt lebendige Demokratie im Kleinen.',
      questions: [
        mc(1, 'Lücke [1]', 'davon', 'dafür', 'darin', 'a', 'Feste Verbindung: leben von → lebt davon, dass ...', 'الفعل leben von يأخذ davon.'),
        mc(2, 'Lücke [2]', 'Wenngleich', 'Sodass', 'Indem', 'a', 'Gehobene konzessive Konjunktion → Wenngleich.', 'أداة التناقض Wenngleich.'),
        mc(3, 'Lücke [3]', 'erziele', 'erzielt', 'erzielte', 'a', 'Verkürzter Vergleichssatz mit „als“ + Konjunktiv I → erziele.', 'تشبيه غير واقعي مع Konjunktiv I.'),
        mc(4, 'Lücke [4]', 'Gleichwohl', 'Deshalb', 'Folglich', 'a', 'Gehobenes Konzessivadverb (= trotzdem) → Gleichwohl.', 'ظرف استدراك راقٍ Gleichwohl.'),
        mc(5, 'Lücke [5]', 'desto', 'als', 'wie', 'a', 'Zweiteiliger Konnektor: je ..., desto ...', 'التركيب المزدوج je ... desto.'),
        mc(6, 'Lücke [6]', 'sondern', 'aber', 'oder', 'a', 'Korrektur nach Verneinung („nicht ..., sondern ...“).', 'بعد النفي نستخدم sondern.'),
        mc(7, 'Lücke [7]', 'Frage', 'Antwort', 'Zweifelung', 'a', 'Funktionsverbgefüge: etwas in Frage stellen.', 'التعبير الاصطلاحي in Frage stellen.'),
        mc(8, 'Lücke [8]', 'Gemäß', 'Mangels', 'Ungeachtet', 'a', 'Quellenangabe: Gemäß der Studie (= laut).', 'حرف الجر Gemäß بمعنى وفقاً لـ.'),
        mc(9, 'Lücke [9]', 'an', 'auf', 'über', 'a', 'Feste Verbindung: es liegt an + Dativ.', 'التعبير es liegt an.'),
        mc(10, 'Lücke [10]', 'denn', 'weil', 'ob', 'a', 'Hauptsatz-Begründung mit Verb an Position 2 → denn.', 'تأتي الجملة بعدها رئيسية لذا نستخدم denn.'),
      ],
    },
  ],
  teil2: [
    buildWbSet(
      'C1/C2 Wortschatz: Hochschulbildung & Forschung',
      'Interdisziplinäres Arbeiten',
      'Komplexe Gegenwartsfragen wie Klimaschutz oder Digitalisierung lassen sich kaum noch innerhalb einer einzelnen [1] lösen. Universitäten fördern daher gezielt den [2] zwischen Natur-, Technik- und Geisteswissenschaften. In gemeinsamen Forschungsverbünden bringen Teams unterschiedliche [3] ein und hinterfragen gewohnte [4]. Zwar erfordert diese Zusammenarbeit anfangs mehr [5] bei der Begriffsklärung, doch führt sie häufig zu besonders tragfähigen [6].',
      [
        { key: 'a', word: 'Disziplin' },
        { key: 'b', word: 'Austausch' },
        { key: 'c', word: 'Methoden' },
        { key: 'd', word: 'Denkmuster' },
        { key: 'e', word: 'Aufwand' },
        { key: 'f', word: 'Erkenntnissen' },
        { key: 'g', word: 'Fehltritte' },
        { key: 'h', word: 'Einnahmen' },
        { key: 'i', word: 'Wetterlagen' },
      ],
      [
        [1, 'a', 'Wissenschaftliches Fachgebiet = „Disziplin“.', 'تخصص علمي واحد (Disziplin).'],
        [2, 'b', 'Den „Austausch“ zwischen Fächern fördern.', 'التبادل العلمي بين التخصصات (Austausch).'],
        [3, 'c', 'Unterschiedliche „Methoden“ einbringen.', 'مناهج بحث مختلفة (Methoden).'],
        [4, 'd', 'Gewohnte „Denkmuster“ hinterfragen.', 'مراجعة أنماط التفكير المعتادة (Denkmuster).'],
        [5, 'e', 'Mehr „Aufwand“ erfordern.', 'يتطلب جهداً إضافياً (Aufwand).'],
        [6, 'f', 'Zu tragfähigen „Erkenntnissen“ führen.', 'يؤدي إلى نتائج معرفية راسخة (Erkenntnissen).'],
      ]
    ),
    buildWbSet(
      'C1/C2 Wortschatz: Medienethik & KI',
      'Glaubwürdigkeit im digitalen Raum',
      'Synthetisch erzeugte Bilder und Stimmen stellen Redaktionen vor neuartige [1]. Wenn Fälschungen kaum noch mit bloßem Auge erkennbar sind, gewinnt die sorgfältige [2] von Quellen enorm an Gewicht. Medienhäuser entwickeln technische [3], um authentische Aufnahmen eindeutig zu kennzeichnen. Zugleich braucht es eine breite gesellschaftliche [4] über digitale Verantwortung. Nur durch Transparenz lässt sich das öffentliche [5] in unabhängigen Journalismus dauerhaft [6].',
      [
        { key: 'a', word: 'Herausforderungen' },
        { key: 'b', word: 'Verifizierung' },
        { key: 'c', word: 'Verfahren' },
        { key: 'd', word: 'Debatte' },
        { key: 'e', word: 'Vertrauen' },
        { key: 'f', word: 'bewahren' },
        { key: 'g', word: 'Verpackungen' },
        { key: 'h', word: 'Fahrpläne' },
        { key: 'i', word: 'Vorwürfe' },
      ],
      [
        [1, 'a', 'Vor neuartige „Herausforderungen“ stellen.', 'تحديات جديدة (Herausforderungen).'],
        [2, 'b', 'Sorgfältige „Verifizierung“ (= Überprüfung) von Quellen.', 'التحقق الدقيق من المصادر (Verifizierung).'],
        [3, 'c', 'Technische „Verfahren“ entwickeln.', 'إجراءات وتقنيات (Verfahren).'],
        [4, 'd', 'Eine gesellschaftliche „Debatte“ führen.', 'نقاش مجتمعي واسع (Debatte).'],
        [5, 'e', 'Das öffentliche „Vertrauen“ in Journalismus.', 'الثقة العامة (Vertrauen).'],
        [6, 'f', 'Vertrauen dauerhaft „bewahren“.', 'الحفاظ على الثقة (bewahren).'],
      ]
    ),
    buildWbSet(
      'C1/C2 Wortschatz: Nachhaltige Mobilität',
      'Verkehrswende im ländlichen Raum',
      'Während Metropolen über eng getaktete U-Bahn-Netze verfügen, stehen ländliche Regionen vor einem ganz anderen [1]. Dort bleibt das eigene Auto oft unverzichtbar, weil klassische Buslinien wegen geringer Auslastung kaum [2] sind. Innovative Modellprojekte erproben deshalb flexible Rufbusse, die per App gebucht werden und feste [3] mit den Dörfern verbinden. Entscheidend für die [4] bei den Bürgern sind verlässliche Anschlüsse und transparente Tarife. So lässt sich die [5] im ländlichen Raum stärken, ohne ganze Regionen wirtschaftlich [6].',
      [
        { key: 'a', word: 'Dilemma' },
        { key: 'b', word: 'rentabel' },
        { key: 'c', word: 'Bahnhöfe' },
        { key: 'd', word: 'Akzeptanz' },
        { key: 'e', word: 'Lebensqualität' },
        { key: 'f', word: 'abzuhängen' },
        { key: 'g', word: 'bequem' },
        { key: 'h', word: 'Rezepte' },
        { key: 'i', word: 'Zufälle' },
      ],
      [
        [1, 'a', 'Vor einem anderen „Dilemma“ stehen.', 'معضلة مختلفة تماماً (Dilemma).'],
        [2, 'b', 'Wirtschaftlich kaum „rentabel“.', 'غير مجدية اقتصادياً (rentabel).'],
        [3, 'c', 'Feste „Bahnhöfe“ anbinden.', 'ربط القرى بمحطات القطار (Bahnhöfe).'],
        [4, 'd', 'Entscheidend für die „Akzeptanz“ bei Bürgern.', 'القبول المجتمعي (Akzeptanz).'],
        [5, 'e', 'Die „Lebensqualität“ stärken.', 'تعزيز جودة الحياة (Lebensqualität).'],
        [6, 'f', 'Regionen nicht wirtschaftlich „abzuhängen“.', 'دون عزل المناطق أو تخلفها اقتصادياً (abzuhängen).'],
      ]
    ),
    buildWbSet(
      'C1/C2 Wortschatz: Arbeitspsychologie',
      'Psychologische Sicherheit im Team',
      'Empirische Studien belegen, dass leistungsstarke Teams nicht allein durch fachliche Exzellenz, sondern vor allem durch psychologische [1] entstehen. Gemeint ist eine Arbeitskultur, in der Mitarbeitende Fehler offen ansprechen dürfen, ohne persönliche [2] befürchten zu müssen. Führungskräfte tragen eine maßgebliche [3], indem sie konstruktives Feedback vorleben und abweichende [4] ausdrücklich einladen. Wo Angst das Klima bestimmt, bleiben wertvolle [5] ungenutzt — Offenheit hingegen fördert Innovation und langfristige [6].',
      [
        { key: 'a', word: 'Sicherheit' },
        { key: 'b', word: 'Nachteile' },
        { key: 'c', word: 'Verantwortung' },
        { key: 'd', word: 'Perspektiven' },
        { key: 'e', word: 'Potenziale' },
        { key: 'f', word: 'Bindung' },
        { key: 'g', word: 'Rechnungen' },
        { key: 'h', word: 'Verspätungen' },
        { key: 'i', word: 'Wetterberichte' },
      ],
      [
        [1, 'a', 'Fachbegriff: psychologische „Sicherheit“.', 'الأمان النفسي في الفريق (Sicherheit).'],
        [2, 'b', 'Ohne persönliche „Nachteile“ zu befürchten.', 'دون الخوف من عواقب شخصية (Nachteile).'],
        [3, 'c', 'Maßgebliche „Verantwortung“ tragen.', 'يتحمل القادة مسؤولية جوهرية (Verantwortung).'],
        [4, 'd', 'Abweichende „Perspektiven“ einladen.', 'الترحيب بوجهات النظر المختلفة (Perspektiven).'],
        [5, 'e', 'Wertvolle „Potenziale“ bleiben ungenutzt.', 'إمكانات ثمينة غير مستغلة (Potenziale).'],
        [6, 'f', 'Langfristige „Bindung“ an das Unternehmen.', 'الولاء والاستقرار طويل الأمد (Bindung).'],
      ]
    ),
  ],
};

export const GOETHE_ADV_HOEREN: Record<LiveHoerenPart, readonly TelcHoerenSet[]> = {
  teil1: [
    {
      theme: 'C1/C2 Podcasts: Bildungsgerechtigkeit & Digitalisierung',
      audioContextDe: 'Goethe C1/C2 Hören Teil 1 · Aussagen von Fachleuten zu Bildungsfragen.',
      transcript: [
        { speaker: 'Bildungsforscherin', text: 'Tablets allein machen noch keinen besseren Unterricht. Entscheidend ist, ob Lehrkräfte fortgebildet werden und genügend Zeit erhalten, didaktische Konzepte zu entwickeln. Sonst bleibt Technik bloß eine teure digitale Tafel.' },
        { speaker: 'Schulleiter', text: 'In benachteiligten Vierteln hat uns die Ausleihe von Endgeräten enorm geholfen, weil endlich alle Kinder zu Hause recherchieren können. Gleichzeitig achten wir streng darauf, dass Handschrift und analoges Lesen ihren festen Platz behalten.' },
      ],
      questions: [
        mc(1, 'Was kritisiert die Bildungsforscherin an einer reinen Geräteausstattung?', 'Ohne pädagogische Fortbildung bringt Technik allein kaum Lernfortschritt.', 'Tablets sind für Schüler grundsätzlich zu kompliziert.', 'Schulen sollten vollständig auf digitale Medien verzichten.', 'a', 'Lehrkräftefortbildung und didaktische Konzepte sind entscheidend.', 'التقنية وحدها لا تكفي بدون تأهيل المعلمين ومناهج واضحة.'),
        mc(2, 'Welchen Nutzen hebt der Schulleiter besonders hervor?', 'Mehr Chancengleichheit durch die Ausleihe von Geräten für zu Hause.', 'Weniger Arbeitszeit für Lehrkräfte.', 'Das Ende gedruckter Schulbücher.', 'a', 'Alle Kinder können nun auch zu Hause recherchieren.', 'تحقيق تكافؤ الفرص بإعارة الأجهزة للطلاب.'),
        mc(3, 'Worauf legt der Schulleiter zusätzlich Wert?', 'Auf den Erhalt von Handschrift und analogem Lesen.', 'Auf die Abschaffung von Hausaufgaben.', 'Auf reinen Fernunterricht.', 'a', 'Handschrift und analoges Lesen behalten ihren festen Platz.', 'الحفاظ على الكتابة اليدوية والقراءة الورقية.'),
      ],
    },
    {
      theme: 'C1/C2 Radio-Feature: Sprachwandel in der Gegenwart',
      audioContextDe: 'Goethe C1/C2 Hören Teil 1 · Einschätzungen aus der Linguistik.',
      transcript: [
        { speaker: 'Sprachwissenschaftler', text: 'Dass Anglizismen oder neue Jugendwörter in den Wortschatz einfließen, ist kein Zeichen von Sprachverfall, sondern Ausdruck einer lebendigen Gesellschaft. Schon im 18. Jahrhundert prägten französische Lehnwörter das Deutsche — viele nehmen wir heute gar nicht mehr als fremd wahr.' },
      ],
      questions: [
        mc(1, 'Wie bewertet der Linguist neue Lehnwörter im Deutschen?', 'Als normalen Ausdruck gesellschaftlicher Dynamik.', 'Als ernste Bedrohung für die Grammatik.', 'Als vorübergehende Mode ohne historische Parallele.', 'a', 'Kein Sprachverfall, sondern Ausdruck einer lebendigen Gesellschaft.', 'تعبير طبيعي عن حيوية اللغة والمجتمع.'),
        mc(2, 'Welches historische Beispiel nennt der Sprecher?', 'Französische Lehnwörter seit dem 18. Jahrhundert.', 'Lateinische Inschriften der Antike.', 'Skandinavische Seefahrtsbegriffe.', 'a', 'Französische Lehnwörter im 18. Jahrhundert.', 'الكلمات الفرنسية المستعارة في القرن الثامن عشر.'),
      ],
    },
    {
      theme: 'C1/C2 Podcast: Stadtökologie & Artenvielfalt',
      audioContextDe: 'Goethe C1/C2 Hören Teil 1 · Kurzvortrag einer Ökologin.',
      transcript: [
        { speaker: 'Ökologin', text: 'Überraschenderweise beherbergen manche Großstädte heute mehr Wildbienenarten als intensiv bewirtschaftete Agrarflächen. Gründe dafür sind kleinteilige Gärten, blühende Balkone und der Verzicht auf Pestizide in öffentlichen Parks.' },
      ],
      questions: [
        mc(1, 'Welches überraschende Ergebnis nennt die Ökologin?', 'In Städten leben oft mehr Wildbienenarten als in der intensiven Landwirtschaft.', 'Parks bieten Insekten keinerlei Lebensraum.', 'Wildbienen benötigen ausschließlich große Wälder.', 'a', 'Städte beherbergen teils mehr Arten als Agrarflächen.', 'تضم بعض المدن أنواع نحل بري أكثر من الأراضي الزراعية المكثفة.'),
        mc(2, 'Welche Ursache wird dafür genannt?', 'Vielfältige Kleinstrukturen und pestizidfreie Parkanlagen.', 'Höhere Temperaturen durch den Straßenverkehr.', 'Das Füttern durch Stadtbewohner.', 'a', 'Gärten, Balkone und Verzicht auf Pestizide.', 'تنوع الحدائق والشرفات وعدم استخدام المبيدات في المتنزهات.'),
      ],
    },
    {
      theme: 'C1/C2 Kommentar: Ehrenamt in der Feuerwehr',
      audioContextDe: 'Goethe C1/C2 Hören Teil 1 · Gesellschaftsreportage.',
      transcript: [
        { speaker: 'Kommandant', text: 'Über 90 Prozent der Feuerwehrleute in Deutschland engagieren sich freiwillig. Damit dieses System stabil bleibt, müssen Arbeitgeber Einsätze tagsüber unkompliziert freistellen und Kommunen moderne Ausrüstung garantieren.' },
      ],
      questions: [
        mc(1, 'Worauf stützt sich der Brandschutz in Deutschland überwiegend?', 'Auf freiwillige, ehrenamtliche Einsatzkräfte.', 'Ausschließlich auf Berufsfeuerwehren in allen Dörfern.', 'Auf private Sicherheitsunternehmen.', 'a', 'Über 90 Prozent engagieren sich freiwillig.', 'أكثر من 90% من رجال الإطفاء متطوعون.'),
        mc(2, 'Was fordert der Kommandant für die Zukunft?', 'Unbürokratische Freistellung durch Arbeitgeber und gute Ausstattung.', 'Eine Pflichtmitgliedschaft für alle Erwachsenen.', 'Weniger Übungsabende.', 'a', 'Freistellung tagsüber und moderne Ausrüstung.', 'تفريغ الموظفين وقت الطوارئ وتوفير معدات حديثة.'),
      ],
    },
  ],
  teil2: [
    {
      theme: 'C1/C2 Interview: Arbeitswelt & Fachkräftezuwanderung',
      audioContextDe: 'Goethe C1/C2 Hören Teil 2 · Experteninterview (MC a/b/c).',
      transcript: [
        { speaker: 'Moderatorin', text: 'Herr Prof. Richter, reichen vereinfachte Visaregeln allein aus, um internationale Fachkräfte zu gewinnen?' },
        { speaker: 'Prof. Richter', text: 'Keineswegs. Schnelle digitale Verfahren sind nur die Eintrittskarte. Entscheidend ist, ob Fachkräfte und ihre Familien hier eine Willkommenskultur erleben: bezahlbarer Wohnraum, rasche Berufsanerkennung, Kitaplätze und Betriebe, die beim fachsprachlichen Einstieg aktiv begleiten. Wenn Bürokratie Monate verschlingt, entscheiden sich hochqualifizierte Bewerber schlicht für andere Zielländer.' },
      ],
      questions: [
        mc(1, 'Wie schätzt Prof. Richter vereinfachte Visaregeln ein?', 'Sie sind notwendig, aber allein nicht ausreichend.', 'Sie lösen den Fachkräftemangel sofort vollständig.', 'Sie sind für Unternehmen völlig unerheblich.', 'a', 'Schnelle Verfahren sind „nur die Eintrittskarte“.', 'تسهيل التأشيرة ضروري لكنه وحده لا يكفي.'),
        mc(2, 'Was entscheidet laut dem Experten über den langfristigen Verbleib?', 'Gute Rahmenbedingungen für Familien, rasche Anerkennung und Sprachbegleitung.', 'Ausschließlich das Einstiegsgehalt.', 'Die Größe der jeweiligen Stadt.', 'a', 'Wohnraum, Berufsanerkennung, Kitaplätze und fachsprachliche Begleitung.', 'السكن والاعتراف السريع بالشهادات ودعم اللغة والعائلة.'),
        mc(3, 'Welche Folge haben lange bürokratische Wartezeiten?', 'Qualifizierte Kräfte wandern in andere Länder ab.', 'Sie warten unbegrenzt auf ihren Bescheid.', 'Sie gründen sofort eigene Unternehmen.', 'a', 'Bewerber entscheiden sich für andere Zielländer.', 'يتجه الكفاءات إلى دول أخرى.'),
      ],
    },
    {
      theme: 'C1/C2 Interview: Architektur & bezahlbares Wohnen',
      audioContextDe: 'Goethe C1/C2 Hören Teil 2 · Fachgespräch.',
      transcript: [
        { speaker: 'Journalist', text: 'Warum steigen die Baukosten trotz serieller Vorfertigung?' },
        { speaker: 'Architektin', text: 'Hohe Grundstückspreise und unterschiedliche Bauvorschriften in jedem Bundesland bremsen standardisiertes Bauen aus. Wenn wir serielle Holzmodule bundesweit einheitlich zulassen und kommunalen Boden langfristig in Erbbaurecht vergeben, sinken sowohl Bauzeit als auch Mieten merklich.' },
      ],
      questions: [
        mc(1, 'Was erschwert laut Architektin das kostengünstige serielle Bauen?', 'Hohe Bodenpreise und uneinheitliche Ländervorschriften.', 'Fehlendes Holz in Mitteleuropa.', 'Ablehnung durch die Mieter.', 'a', 'Grundstückspreise und unterschiedliche Bauvorschriften je Bundesland.', 'ارتفاع أسعار الأراضي واختلاف لوائح البناء بين الولايات.'),
        mc(2, 'Welche Lösung schlägt sie vor?', 'Einheitliche Zulassungen für Holzmodule und kommunales Erbbaurecht.', 'Den Bau kleinerer Fenster.', 'Den Verzicht auf Wärmeschutz.', 'a', 'Bundesweit einheitliche Zulassung und Erbbaurecht.', 'اعتماد موحد للوحدات الخشبية وحق الانتفاع البلدي للأراضي.'),
      ],
    },
    {
      theme: 'C1/C2 Interview: Museen und digitale Zugänglichkeit',
      audioContextDe: 'Goethe C1/C2 Hören Teil 2 · Kulturgespräch.',
      transcript: [
        { speaker: 'Kuratorin', text: 'Anfangs fürchteten einige Kollegen, hochauflösende Online-Archive würden Besucher vom echten Museumsbesuch abhalten. Das Gegenteil trat ein: Wer ein Gemälde online bis in die Pinselstriche erkundet hat, entwickelt oft erst recht Lust, das Original im Saal zu erleben.' },
      ],
      questions: [
        mc(1, 'Welche Befürchtung gab es vor der Digitalisierung der Sammlungen?', 'Sinkende Besucherzahlen vor Ort.', 'Schäden an den Kunstwerken durch Scanner.', 'Fehlendes Interesse aus dem Ausland.', 'a', 'Dass Online-Archive vom echten Besuch abhalten könnten.', 'الخوف من تراجع عدد زوار المتحف فعلياً.'),
        mc(2, 'Welche tatsächliche Wirkung wurde beobachtet?', 'Digitale Einblicke wecken häufig zusätzliches Interesse am Original.', 'Die Besucherzahlen halbierten sich.', 'Nur Kunsthistoriker nutzten das Archiv.', 'a', 'Online-Erkundung macht Lust auf das Original im Saal.', 'تزيد الجولات الرقمية الرغبة في رؤية العمل الأصلي.'),
      ],
    },
    {
      theme: 'C1/C2 Interview: Präventive Medizin & Bewegung',
      audioContextDe: 'Goethe C1/C2 Hören Teil 2 · Gesundheitsinterview.',
      transcript: [
        { speaker: 'Sportmediziner', text: 'Schon 150 Minuten zügiges Gehen pro Woche senken das Risiko für Herz-Kreislauf-Erkrankungen dramatisch. Trotzdem fließen im Gesundheitssystem über 95 Prozent der Mittel in die Behandlung bestehender Krankheiten und nur ein Bruchteil in Vorbeugung.' },
      ],
      questions: [
        mc(1, 'Was kritisiert der Sportmediziner am aktuellen Gesundheitssystem?', 'Das starke Ungleichgewicht zugunsten von Therapie statt Prävention.', 'Dass Krankenhäuser zu wenige Sportgeräte besitzen.', 'Dass Bewegung erst ab 60 Jahren wirksam sei.', 'a', 'Über 95 % fließen in Behandlung, nur ein Bruchteil in Vorbeugung.', 'توجيه أكثر من 95% من الموارد للعلاج بدل الوقاية.'),
        mc(2, 'Welche Alltagsbewegung hält er bereits für hochwirksam?', 'Zweieinhalb Stunden zügiges Gehen pro Woche.', 'Tägliches Marathon-Training.', 'Ausschließlich Krafttraining im Studio.', 'a', '150 Minuten (= 2,5 Stunden) zügiges Gehen pro Woche.', '150 دقيقة من المشي السريع أسبوعياً.'),
      ],
    },
  ],
  teil3: [
    {
      theme: 'C1/C2 Vortrag & Podium: KI-Regulierung in Europa',
      audioContextDe: 'Goethe C1/C2 Hören Teil 3 · Podiumsdiskussion (Richtig / Falsch).',
      transcript: [
        { speaker: 'Rechtswissenschaftlerin', text: 'Klare Leitplanken für Hochrisiko-Anwendungen — etwa bei Kreditvergabe oder Personalauswahl — schaffen Rechtssicherheit und stärken das Vertrauen der Verbraucher.' },
        { speaker: 'Start-up-Gründer', text: 'Grundsätzlich stimme ich zu, aber kleine Forschungs-Teams dürfen nicht an tausend Seiten Dokumentationspflichten ersticken, während US-Konzerne einfach skalieren.' },
        { speaker: 'Rechtswissenschaftlerin', text: 'Genau deshalb sieht das Gesetz abgestufte Regeln und geschützte Testräume für kleine Anbieter vor.' },
      ],
      questions: [
        rf(1, 'Die Rechtswissenschaftlerin sieht strenge Regeln vor allem bei sensiblen Entscheidungen als sinnvoll an.', 'richtig', 'Sie nennt Kreditvergabe und Personalauswahl als Hochrisiko-Bereiche.', 'ترى ضرورة الضوابط في المجالات الحساسة كالقروض والتوظيف.'),
        rf(2, 'Der Gründer lehnt jede Form von Regulierung kategorisch ab.', 'falsch', 'Er stimmt grundsätzlich zu, warnt aber vor Überlastung kleiner Teams.', 'يوافق مبدئياً لكنه يحذر من إرهاق الشركات الناشئة بالبيروقراطية.'),
        rf(3, 'Für kleinere Unternehmen sind laut Gesetz Erleichterungen und Testräume vorgesehen.', 'richtig', 'Abgestufte Regeln und geschützte Testräume werden genannt.', 'يتضمن القانون قواعد متدرجة ومساحات اختبار للشركات الصغيرة.'),
      ],
    },
    {
      theme: 'C1/C2 Podium: Zukunft des gedruckten Buches',
      audioContextDe: 'Goethe C1/C2 Hören Teil 3 · Verlagsdebatte.',
      transcript: [
        { speaker: 'Verlegerin', text: 'Der Totgesagte lebt bemerkenswert gut: Gerade junge Leserinnen entdecken über Buch-Communities wieder das haptische Buch als Geschenk und Sammlerstück.' },
        { speaker: 'Bibliothekar', text: 'Für Fachliteratur sind digitale Ausgaben wegen der Suchfunktion unersetzlich, aber für belletristische Werke dominiert nach wie vor Papier.' },
      ],
      questions: [
        rf(1, 'Junge Menschen kaufen laut Verlegerin kaum noch gedruckte Bücher.', 'falsch', 'Gerade junge Leserinnen entdecken gedruckte Bücher neu.', 'يكتشف القراء الشباب الكتب المطبوعة مجدداً.'),
        rf(2, 'Der Bibliothekar schätzt digitale Fachbücher besonders wegen der schnellen Suche.', 'richtig', 'Wegen der Suchfunktion sind digitale Fachausgaben unersetzlich.', 'يفضّل النسخ الرقمية للكتب العلمية لسهولة البحث.'),
      ],
    },
    {
      theme: 'C1/C2 Podium: Viertagewoche in der Industrie',
      audioContextDe: 'Goethe C1/C2 Hören Teil 3 · Tarifdebatte.',
      transcript: [
        { speaker: 'Gewerkschafterin', text: 'Kürzere Arbeitszeiten bei Lohnausgleich erhöhen die Attraktivität technischer Berufe und reduzieren erschöpfungsbedingte Ausfälle.' },
        { speaker: 'Arbeitgebervertreter', text: 'Bei akutem Fachkräftemangel können wir das gesamte Arbeitsvolumen nicht einfach senken — flexible Lebensarbeitszeitkonten erscheinen uns wesentlich realistischer.' },
      ],
      questions: [
        rf(1, 'Die Gewerkschafterin erwartet durch kürzere Arbeitszeiten weniger Erschöpfung.', 'richtig', 'Sie nennt weniger erschöpfungsbedingte Ausfälle.', 'تتوقع تراجع حالات الإرهاق والغياب.'),
        rf(2, 'Der Arbeitgebervertreter hält flexible Lebensarbeitszeitkonten für praktikabler.', 'richtig', 'Er bevorzugt flexible Lebensarbeitszeitkonten.', 'يفضّل حسابات ساعات العمل المرنة.'),
      ],
    },
    {
      theme: 'C1/C2 Podium: Nachhaltige Ernährung an Hochschulmensen',
      audioContextDe: 'Goethe C1/C2 Hören Teil 3 · Hochschuldebatte.',
      transcript: [
        { speaker: 'Mensa-Leiter', text: 'Seit wir täglich drei kreative pflanzliche Gerichte zum günstigsten Preis anbieten, entscheiden sich über 70 Prozent der Studierenden freiwillig dafür — ganz ohne Verbote.' },
        { speaker: 'Studentenvertreterin', text: 'Das zeigt, dass Qualität und Preis viel mehr bewegen als erhobene Zeigefinger.' },
      ],
      questions: [
        rf(1, 'Die Mensa hat Fleischgerichte vollständig verboten.', 'falsch', 'Die Studierenden wählen freiwillig, „ganz ohne Verbote“.', 'بدون أي منع، بل عبر تقديم خيارات نباتية جذابة ورخيصة.'),
        rf(2, 'Beide Sprechenden betonen die Wirkung von Anreizen statt Zwang.', 'richtig', 'Qualität und Preis überzeugen mehr als Verbote.', 'يتفقان على أن الجودة والسعر أنجح من المنع.'),
      ],
    },
  ],
};

export const GOETHE_ADV_SCHREIBEN: Record<'C1' | 'C2', readonly TelcSchreibenSet[]> = {
  C1: [
    {
      theme: 'Goethe C1 Schreiben: Strukturierte Stellungnahme (KI & Arbeitsmarkt)',
      taskType: 'Goethe-Zertifikat C1 · Strukturierte Stellungnahme (Diskussionsbeitrag)',
      title: 'Automatisierung und Zukunft der Arbeit',
      situationDe: 'In einem hochschulpolitischen Online-Magazin wird diskutiert, wie Automatisierung und KI den Arbeitsmarkt verändern. Verfassen Sie eine strukturierte Stellungnahme (mind. 200 Wörter), in der Sie Chancen und Risiken analysieren, die Rolle lebenslanger Weiterbildung erörtern und eigene Handlungsempfehlungen formulieren.',
      situationAr: 'اكتب موقفاً أكاديمياً منظماً (200 كلمة على الأقل) حول تأثير الأتمتة والذكاء الاصطناعي على سوق العمل مع تحليل الفرص والمخاطر ودور التعليم المستمر.',
      instructionsDe: 'Achten Sie auf C1-Nominalstil, präzise Konnektoren, sachliche Differenzierung und klare Gliederung.',
      register: 'formell',
      minWords: 200,
      contentPoints: [
        'Aktuelle Relevanz der Automatisierung einordnen & eigene These formulieren',
        'Produktivitätsgewinne & Entlastung von Routinearbeiten beleuchten',
        'Risiken (Qualifikationslücken, soziale Ungleichheit) kritisch abwägen',
        'Konkrete Empfehlungen für Hochschulen, Unternehmen und Politik ableiten',
      ],
      redemittel: [
        { category: 'Einleitung & These', phrases: ['Kaum eine Entwicklung prägt den gegenwärtigen Wandel so tiefgreifend wie ...', 'Meines Erachtens greifen sowohl blinde Euphorie als auch pauschale Abwehr zu kurz.'] },
        { category: 'Abwägung & Fazit', phrases: ['Dem erheblichen Effizienzgewinn steht jedoch das Risiko gegenüber, dass ...', 'Zusammenfassend lässt sich festhalten, dass ...'] },
      ],
      modelSolution: `Kaum eine Entwicklung prägt den gegenwärtigen Wandel der Arbeitswelt so tiefgreifend wie der rasche Einsatz lernfähiger Automatisierungssysteme. Während Befürworter enorme Produktivitätsgewinne erwarten, warnen Kritiker vor dem Wegfall ganzer Berufsbilder. Meines Erachtens greifen beide Extreme zu kurz: Entscheidend ist, wie wir den Übergang gesellschaftlich gestalten.\n\nEin unbestreitbarer Vorteil besteht darin, dass digitale Werkzeuge Beschäftigte von zeitraubenden Routinetätigkeiten entlasten — etwa in der Verwaltung, Logistik oder medizinischen Dokumentation. Gerade angesichts des demografischen Fachkräftemangels eröffnet dies dringend benötigte Freiräume für kreative, beratende und zwischenmenschliche Aufgaben.\n\nDem steht jedoch die reale Gefahr gegenüber, dass Beschäftigte mit geringerer formaler Qualifikation abgehängt werden, sofern Betriebe ausschließlich auf kurzfristige Kostensenkung setzen. Eine sozial ausgewogene Transformation erfordert daher verbindliche Weiterbildungsbudgets, praxisnahe Umschulungsprogramme sowie eine stärkere Verankerung digitaler Urteilskraft in Schulen und Hochschulen.\n\nZusammenfassend lässt sich festhalten, dass Automatisierung nicht zwangsläufig zu Arbeitslosigkeit führt, wohl aber zu tiefgreifenden Tätigkeitsverschiebungen. Nur wenn Politik, Wirtschaft und Bildungseinrichtungen gemeinsam in lebenslanges Lernen investieren, wird technologischer Fortschritt zu gesellschaftlichem Wohlstand.`,
      modelSolutionNotesDe: 'Goethe-C1-Kriterien: Klarer Argumentationsbogen, gehobener Nominalstil („angesichts des Fachkräftemangels“), hohe lexikalische Präzision.',
    },
    {
      theme: 'Goethe C1 Schreiben: Stellungnahme (Studiengebühren & Chancengleichheit)',
      taskType: 'Goethe-Zertifikat C1 · Strukturierte Stellungnahme',
      title: 'Gebührenfreie Hochschulbildung als Zukunftsmodell?',
      situationDe: 'Diskutieren Sie in einer fundierten Stellungnahme, ob öffentliche Universitäten in Deutschland dauerhaft gebührenfrei bleiben sollten oder ob einkommensabhängige Beiträge die Lehrqualität verbessern könnten.',
      situationAr: 'ناقش بأسلوب أكاديمي ما إذا كان ينبغي بقاء التعليم الجامعي مجانياً أم فرض رسوم مرتبطة بالدخل لتحسين الجودة.',
      instructionsDe: 'Schreiben Sie mindestens 200 Wörter mit klarer These, Gegenargumenten und Fazit.',
      register: 'formell',
      minWords: 200,
      contentPoints: [
        'Bedeutung des freien Hochschulzugangs für soziale Durchlässigkeit',
        'Finanzierungsbedarf von Laboren, Betreuung und Digitalisierung',
        'Abwägung alternativer Modelle (nachgelagerte Gebühren vs. Steuerfinanzierung)',
        'Begründete eigene Position',
      ],
      redemittel: [
        { category: 'Argumentation', phrases: ['Befürworter von Studienbeiträgen führen regelmäßig an, dass ...', 'Empirische Erfahrungen deuten hingegen darauf hin, ...'] },
      ],
      modelSolution: `Die Frage nach der Finanzierung öffentlicher Hochschulen berührt das Herzstück sozialer Chancengleichheit. Obgleich unterfinanzierte Hörsäle und veraltete Labore zweifellos raschen Handlungsbedarf signalisieren, halte ich die Wiedereinführung allgemeiner Studiengebühren für den falschen Weg.\n\nBefürworter einkommensabhängiger Beiträge argumentieren zwar nachvollziehbar, dass zusätzliche Mittel unmittelbar der Betreuungsrelation und modernen Forschungsausstattung zugutekämen. Empirische Beobachtungen aus Ländern mit hohen Gebühren belegen indessen, dass bereits die Aussicht auf Verschuldung insbesondere junge Menschen aus Nicht-Akademikerfamilien von einem Studium abschreckt.\n\nLangfristig profitiert die gesamte Volkswirtschaft von hochqualifizierten Absolventinnen und Absolventen, die später über höhere Einkommensteuern ein Vielfaches ihrer Ausbildungskosten zurückführen. Statt neue Zugangsbarrieren zu errichten, sollte die öffentliche Grundfinanzierung verlässlich aufgestockt und die Studienförderung (BAföG) an die realen Lebenshaltungskosten angepasst werden. Bildung ist kein privates Konsumgut, sondern eine unverzichtbare Investition in die Zukunftsfähigkeit der Gesellschaft.`,
      modelSolutionNotesDe: 'Goethe-C1-Kriterien: Starke Kohärenz, differenzierte Einbindung von Gegenargumenten, präzise Fachlexik.',
    },
    {
      theme: 'Goethe C1 Schreiben: Stellungnahme (Tourismus & Klimaverantwortung)',
      taskType: 'Goethe-Zertifikat C1 · Strukturierte Stellungnahme',
      title: 'Reisefreiheit und ökologische Grenzen',
      situationDe: 'Verfassen Sie eine C1-Stellungnahme zur Frage, wie individuelles Reisebedürfnis und Klimaschutz künftig besser in Einklang gebracht werden können.',
      situationAr: 'اكتب موقفاً متوازناً حول التوفيق بين حرية السفر وحماية المناخ.',
      instructionsDe: 'Beleuchten Sie wirtschaftliche, kulturelle und ökologische Aspekte (mind. 200 Wörter).',
      register: 'formell',
      minWords: 200,
      contentPoints: [
        'Kulturelle und wirtschaftliche Bedeutung des Reisens',
        'Klimafolgen von Kurzstreckenflügen und Massentourismus',
        'Wirksame Steuerungsmaßnahmen (Bahnausbau, faire Preise, sanfter Tourismus)',
        'Eigenes Fazit',
      ],
      redemittel: [{ category: 'C1-Konnektoren', phrases: ['Einerseits erweitert Reisen den kulturellen Horizont, andererseits ...', 'Statt pauschaler Verbote bieten sich ... an.'] }],
      modelSolution: `Reisen gilt vielen Menschen als Ausdruck persönlicher Freiheit und fördert nachweislich das gegenseitige Verständnis zwischen Kulturen. Zugleich steht der internationale Tourismus — insbesondere durch wachsende Flugzahlen und überlastete Zielregionen — zunehmend in der ökologischen Kritik. Ein nachhaltiger Umgang verlangt daher keine Aufgabe der Reisefreude, sondern einen bewussten Strukturwandel.\n\nZunächst ließen sich zahlreiche innereuropäische Kurzstreckenflüge problemlos auf die Schiene verlagern, sofern grenzüberschreitende Bahnverbindungen zuverlässiger, schneller und preislich wettbewerbsfähig gestaltet werden. Darüber hinaus können Zielorte durch Besucherlenkung und saisonale Entzerrung verhindern, dass Naturräume und historische Innenstädte unter Overtourism leiden.\n\nAuch wir als Reisende tragen Verantwortung: Weniger, dafür längere Aufenthalte sowie die Bevorzugung regionaler Unterkünfte schonen Klima und lokale Gemeinschaften gleichermaßen. Zusammenfassend ist nachhaltiges Reisen kein Verzicht auf Lebensqualität, sondern deren Voraussetzung für kommende Generationen.`,
      modelSolutionNotesDe: 'Goethe-C1-Kriterien: Ausgewogene Perspektiven, klarer Aufbau, stilistisch flüssiges C1-Deutsch.',
    },
    {
      theme: 'Goethe C1 Schreiben: Stellungnahme (Bürgerbeteiligung in Städten)',
      taskType: 'Goethe-Zertifikat C1 · Strukturierte Stellungnahme',
      title: 'Mehr Mitbestimmung bei kommunalen Großprojekten',
      situationDe: 'Sollten Bürgerinnen und Bürger bei großen Bau- und Verkehrsprojekten früher und verbindlicher mitentscheiden dürfen? Nehmen Sie strukturiert Stellung.',
      situationAr: 'هل ينبغي إشراك المواطنين مبكراً وبشكل ملزم في مشاريع البناء والنقل الكبرى؟ اكتب موقفاً منظماً.',
      instructionsDe: 'Wägen Sie Legitimation und Verfahrensdauer ab (mind. 200 Wörter).',
      register: 'formell',
      minWords: 200,
      contentPoints: [
        'Gründe für wachsenden Wunsch nach Mitbestimmung',
        'Vorteile frühzeitiger Einbindung (Akzeptanz, lokales Wissen)',
        'Mögliche Nachteile (Verzögerungen, Überrepräsentation lauter Minderheiten)',
        'Vorschlag für gelungene Beteiligungsformate (z. B. geloste Bürgerräte)',
      ],
      redemittel: [{ category: 'Abwägung', phrases: ['Je früher Betroffene einbezogen werden, desto ...', 'Allerdings darf Beteiligung nicht dazu führen, dass ...'] }],
      modelSolution: `Kommunale Großprojekte — von neuen Straßenbahnlinien bis zu ganzen Wohnquartieren — lösen häufig heftige Kontroversen aus. Eine frühzeitige Bürgerbeteiligung erscheint mir daher grundsätzlich sinnvoll, vorausgesetzt, sie wird professionell und repräsentativ organisiert.\n\nJe früher Anwohnerinnen und Anwohner in Planungen eingebunden werden, desto eher fließen wertvolle Alltagserfahrungen in die Entwürfe ein und desto seltener kommt es später zu kostspieligen Gerichtsverfahren. Allerdings darf Mitbestimmung nicht dazu führen, dass gut organisierte Einzelinteressen notwendige Infrastrukturprojekte über Jahre blockieren. Herkömmliche Informationsabende erreichen zudem oft nur einen kleinen, ohnehin aktiven Teil der Bevölkerung.\n\nAls zukunftsweisendes Instrument bieten sich deshalb per Losverfahren zusammengesetzte Bürgerräte an, die gesellschaftliche Vielfalt abbilden und wissenschaftlich begleitet werden. So verbinden Kommunen demokratische Legitimation mit verlässlicher Handlungsfähigkeit.`,
      modelSolutionNotesDe: 'Goethe-C1-Kriterien: Klare Struktur, differenzierte Problemanalyse, konstruktiver Lösungsvorschlag.',
    },
  ],
  C2: [
    {
      theme: 'Goethe C2 Schreiben: Akademische Erörterung (Wissenschaft & Öffentlichkeit)',
      taskType: 'Goethe-Zertifikat C2 · Erörterung / Kritischer Kommentar',
      title: 'Zwischen Expertise und Populismus: Autorität von Wissen heute',
      situationDe: 'Verfassen Sie eine anspruchsvolle Erörterung (mind. 250 Wörter) über die Frage, warum wissenschaftliche Fakten in digitalen Debatten zunehmend relativiert werden und wie Bildung sowie Medien dieser Entwicklung begegnen können.',
      situationAr: 'اكتب مقالة تحليلية معمقة (C2) حول أسباب التشكيك في الحقائق العلمية في النقاشات الرقمية وكيفية تعزيز الوعي النقدي.',
      instructionsDe: 'Verwenden Sie präzise akademische Diktion, Konjunktiv I/II, komplexe Syntaktik und stringente Argumentation.',
      register: 'formell',
      minWords: 240,
      contentPoints: [
        'Problemaufriss: Widerspruch zwischen Informationsfülle und Orientierungsverlust',
        'Ursachenanalyse (Algorithmen, Vertrauensverlust, Komplexitätsreduktion)',
        'Rolle von Qualitätsjournalismus, Wissenschaftskommunikation & schulischer Quellenkritik',
        'Pointierte Schlussfolgerung',
      ],
      redemittel: [
        { category: 'C2-Diktion', phrases: ['Es zählt zu den Paradoxien unserer Gegenwart, dass ...', 'Gleichwohl wäre es verkürzt, die Ursache allein ... zuzuschreiben.', 'Mithin steht nichts Geringeres auf dem Spiel als ...'] },
      ],
      modelSolution: `Es zählt zu den auffälligsten Paradoxien unserer Gegenwart, dass ungehinderter Zugang zu nahezu dem gesamten Menschheitswissen keineswegs automatisch zu einer besser informierten Öffentlichkeit führt. Im Gegenteil: Wissenschaftliche Befunde sehen sich in digitalen Diskursräumen immer häufiger einem grundsätzlichen Misstrauen ausgesetzt, das gefühlte Wahrheiten neben empirische Evidenz stellt.\n\nGleichwohl wäre es analytisch verkürzt, diese Entwicklung allein technischen Algorithmen zuzuschreiben. Zwar begünstigen Empfehlungssysteme zugespitzte Empörung gegenüber nüchterner Differenzierung; ebenso bedeutsam ist jedoch die wachsende Komplexität globaler Krisen. Wo wissenschaftliche Erkenntnis naturgemäß vorläufig bleibt und Wahrscheinlichkeiten statt absoluter Gewissheiten formuliert, wächst die Versuchung vereinfachender Gegenerzählungen.\n\nEine wirksame Gegenstrategie muss daher auf mehreren Ebenen ansetzen. Erstens bedarf es einer Wissenschaftskommunikation, die nicht bevormundend auftritt, sondern Methoden und Unsicherheiten transparent offenlegt. Zweitens kommt dem unabhängigen Qualitätsjournalismus die unverzichtbare Aufgabe zu, Studien einzuordnen, statt jede Einzelmeldung unkritisch zu verstärken. Drittens sollte schulische Bildung frühzeitig vermitteln, wie verlässliche Quellen von interessengeleiteter Desinformation unterschieden werden. Mithin steht nichts Geringeres auf dem Spiel als die gemeinsame Tatsachenbasis, ohne die eine demokratische Verständigung dauerhaft unmöglich wird.`,
      modelSolutionNotesDe: 'Goethe-C2-Maßstab: Durchgängig souveräne akademische Registerbeherrschung, präzise Konnektoren („mithin“, „gleichwohl“), gedankliche Tiefe.',
    },
    {
      theme: 'Goethe C2 Schreiben: Erörterung (Sprache, Identität & Globalisierung)',
      taskType: 'Goethe-Zertifikat C2 · Erörterung / Essay',
      title: 'Lingua franca Englisch vs. Wissenschaftssprache Deutsch',
      situationDe: 'Erörtern Sie differenziert die Folgen der zunehmenden Dominanz des Englischen in Forschung und Hochschullehre im deutschsprachigen Raum.',
      situationAr: 'ناقش بعمق تداعيات هيمنة اللغة الإنجليزية في البحث العلمي والجامعات بالمنطقة الناطقة بالألمانية.',
      instructionsDe: 'Berücksichtigen Sie internationale Anschlussfähigkeit sowie gesellschaftliche Teilhabe (mind. 240 Wörter).',
      register: 'formell',
      minWords: 240,
      contentPoints: [
        'Vorteile einer gemeinsamen internationalen Forschungssprache',
        'Gefahr des Verlusts fachsprachlicher Differenzierung in Nationalsprachen',
        'Kluft zwischen Wissenschaft und breiter Öffentlichkeit',
        'Plädoyer für reflektierte Mehrsprachigkeit',
      ],
      redemittel: [{ category: 'C2-Stil', phrases: ['Unbestritten erleichtert ...', 'Dem drohenden Domänenverlust ließe sich begegnen, indem ...'] }],
      modelSolution: `Unbestritten erleichtert Englisch als globale Wissenschaftssprache den weltweiten Austausch von Daten, Konzepten und Forschungsteams in historisch beispiellosem Ausmaß. Ohne diese gemeinsame Verständigungsgrundlage wären internationale Verbundprojekte — etwa in der Klimaforschung oder Medizin — kaum denkbar. Dennoch verdient der schleichende Rückzug des Deutschen aus zahlreichen akademischen Disziplinen eine kritische Betrachtung.\n\nWo ein Fachgebiet dauerhaft keine eigenständige Terminologie in der Landessprache mehr fortentwickelt, droht ein sogenannter Domänenverlust. Besonders in den Geistes-, Rechts- und Sozialwissenschaften prägt die jeweilige Sprache jedoch nicht bloß die Darstellung, sondern auch die gedankliche Nuancierung eines Gegenstands. Hinzu tritt eine demokratische Dimension: Wenn Forschungsergebnisse kaum noch auf Deutsch vermittelt werden, vertieft sich die Kluft zwischen universitärem Diskurs und der allgemeinen Öffentlichkeit, die diesen Forschungsbetrieb letztlich finanziert.\n\nDas Ziel kann folglich weder sprachlicher Protektionismus noch blinde Einsprachigkeit sein. Tragfähig erscheint vielmehr eine gelebte akademische Mehrsprachigkeit: internationale Publikationen auf Englisch, flankiert von fundierter Lehre, Fachbegriffspflege und öffentlicher Wissenschaftskommunikation auf Deutsch.`,
      modelSolutionNotesDe: 'Goethe-C2-Maßstab: Ausgeprägte Begriffspräzision („Domänenverlust“), elegante Synthese am Schluss.',
    },
    {
      theme: 'Goethe C2 Schreiben: Kommentar (Datenökonomie & Privatsphäre)',
      taskType: 'Goethe-Zertifikat C2 · Kritischer Kommentar',
      title: 'Der Preis der Bequemlichkeit: Datenschutz als Freiheitsrecht',
      situationDe: 'Verfassen Sie einen pointierten C2-Kommentar zur Frage, weshalb viele Bürger Datenschutz im Alltag als lästige Hürde empfinden, obwohl er eine Grundlage persönlicher Freiheit darstellt.',
      situationAr: 'اكتب تعليقاً تحليلياً (C2) حول المفارقة بين الراحة الرقمية وحماية الخصوصية كحق للحرية.',
      instructionsDe: 'Verbinden Sie stilistische Eleganz mit klarer Argumentationsstruktur (mind. 240 Wörter).',
      register: 'formell',
      minWords: 240,
      contentPoints: [
        'Alltagsbeobachtung (Cookie-Banner, „Nichts zu verbergen“-Argument)',
        'Kritik an der Gleichsetzung von Datenschutz mit Geheimniskrämerei',
        'Kollektive Risiken von Datenprofilen und Diskriminierung',
        'Forderung nach verbraucherfreundlichen Standardeinstellungen („Privacy by Design“)',
      ],
      redemittel: [{ category: 'C2-Kommentar', phrases: ['Der vielzitierte Satz „Ich habe nichts zu verbergen“ verkennt ...', 'Statt die Verantwortung einseitig dem Individuum aufzubürden, ...'] }],
      modelSolution: `Kaum ein Klick erfolgt im digitalen Alltag so gedankenlos wie die Zustimmung zu endlosen Datenschutzerklärungen. Wer rasch eine Information sucht, tauscht persönliche Bewegungs- und Konsumspuren bereitwillig gegen sofortige Bequemlichkeit. Der vielzitierte Satz „Ich habe nichts zu verbergen“ verkennt dabei grundlegend, was Privatsphäre in einer freien Gesellschaft leistet.\n\nDatenschutz schützt keineswegs primär unlauteres Verhalten, sondern jenen unbeobachteten Raum, in dem Menschen Meinungen prüfen, irren und sich frei entfalten können. Sobald lückenlose Verhaltensprofile darüber mitentscheiden, welche Kreditkonditionen, Versicherungsprämien oder politischen Botschaften jemand zu Gesicht bekommt, schlägt Bequemlichkeit unmerklich in Fremdbestimmung um.\n\nGleichwohl ist es unredlich, die Verantwortung allein den überforderten Nutzerinnen und Nutzern aufzubürden. Wirksamer Schutz entsteht nicht durch immer längere Einwilligungsfenster, sondern durch datensparsame Voreinstellungen ab Werk und konsequente Durchsetzung bestehender Gesetze. Erst wenn der Schutz persönlicher Daten zum selbstverständlichen Standard wird, lässt sich digitale Innovation mit echter Freiheit versöhnen.`,
      modelSolutionNotesDe: 'Goethe-C2-Maßstab: Pointierte Thesenführung, rhetorische Souveränität, hohe Kohärenz.',
    },
    {
      theme: 'Goethe C2 Schreiben: Erörterung (Kulturelle Förderung in Sparzeiten)',
      taskType: 'Goethe-Zertifikat C2 · Erörterung',
      title: 'Luxus oder Lebenselixier? Öffentliche Kulturförderung',
      situationDe: 'Erörtern Sie angesichts angespannter kommunaler Haushalte, ob Theater, Museen und Bibliotheken weiterhin umfangreich öffentlich finanziert werden sollten.',
      situationAr: 'ناقش بعمق مسألة استمرار التمويل العام للمسارح والمتاحف والمكتبات في أوقات التقشف المالي.',
      instructionsDe: 'Wägen Sie fiskalische Zwänge gegen gesellschaftlichen Nutzen ab (mind. 240 Wörter).',
      register: 'formell',
      minWords: 240,
      contentPoints: [
        'Haushaltsdruck in Kommunen und Konkurrenz zu Sozial-/Bildungsausgaben',
        'Kultur als Ort demokratischer Begegnung und kritischer Reflexion',
        'Gefahr sozialer Selektion bei rein marktfinanzierter Kultur',
        'Plädoyer für Reformen und Öffnung kultureller Institutionen statt Kahlschlag',
      ],
      redemittel: [{ category: 'C2-Argumentation', phrases: ['In Zeiten knapper Kassen gerät ... rasch unter Rechtfertigungsdruck.', 'Wer Kultur allein an kurzfristiger Rentabilität misst, ...'] }],
      modelSolution: `In Zeiten angespannter kommunaler Haushalte geraten Ausgaben für Theater, Orchester und Museen regelmäßig unter Rechtfertigungsdruck. Angesichts dringender Investitionen in Schulen, Pflege und Klimaanpassung erscheint manchem die Frage berechtigt, ob sich die öffentliche Hand eine kostspielige Kulturlandschaft noch in vollem Umfang leisten kann.\n\nWer Kultur jedoch allein an ihrer betriebswirtschaftlichen Rentabilität misst, verkennt ihre gesellschaftliche Tragweite. Kulturelle Einrichtungen schaffen gemeinsame Erfahrungsräume jenseits von Herkunft und Einkommen; sie schärfen die Urteilskraft und ermöglichen jene Empathie, auf die pluralistische Demokratien angewiesen sind. Würde Kunst ausschließlich dem Markt überlassen, verblieben lediglich rasch verwertbare Großveranstaltungen, während experimentelle Formate und kostengünstige Angebote für Kinder oder einkommensschwache Haushalte verschwänden.\n\nDies bedeutet keineswegs, bestehende Strukturen unkritisch fortzuschreiben. Öffentliche Kulturhäuser sollten sich stärker öffnen, Kooperationen mit Schulen ausbauen und ihre Mittel transparent einsetzen. Kurzfristige Streichungen mögen zwar eine Haushaltslücke schließen, reißen jedoch langfristig weit tiefere soziale Lücken in das Gefüge einer Stadt.`,
      modelSolutionNotesDe: 'Goethe-C2-Maßstab: Nuancierte Abwägung, ausdrucksstarke Bildsprache im Schluss („Haushaltslücke vs. soziale Lücke“).',
    },
  ],
};

export const GOETHE_ADV_SPRECHEN: readonly TelcSprechenSet[] = [
  {
    theme: 'C1/C2 Fachvortrag & Diskussion: Arbeitszeitmodelle der Zukunft',
    title: 'Goethe C1/C2 Sprechen · Strukturierter Vortrag & Kritische Diskussion',
    topicSummaryDe: 'Freier, klar gegliederter Vortrag (ca. 5 Min.) über moderne Arbeitsmodelle mit anschließender kontroverser Diskussion und Stellungnahme.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Strukturierter Fachvortrag',
        taskDescriptionDe: 'Analysieren Sie die Vor- und Nachteile flexibler Arbeitszeitmodelle (Vertrauensarbeitszeit, Vier-Tage-Woche, Jobsharing) für Beschäftigte und Unternehmen.',
        taskDescriptionAr: 'قدّم عرضاً تحليلياً (C1/C2) لنماذج ساعات العمل المرنة مع تقييم آثارها الاقتصادية والاجتماعية.',
        guidingQuestions: ['Welche strukturellen Veränderungen treiben neue Arbeitsmodelle an?', 'Wo liegen versteckte Risiken wie Entgrenzung?'],
        redemittel: [
          { de: 'Im Folgenden möchte ich das Thema aus ökonomischer und sozialer Sicht beleuchten.', ar: 'فيما يلي سأتناول الموضوع من المنظور الاقتصادي والاجتماعي.' },
          { de: 'Besonders aufschlussreich ist dabei der Zielkonflikt zwischen ... und ...', ar: 'من اللافت هنا تعارض الأهداف بين ... و...' },
        ],
        sampleDialogue: [
          { speaker: 'Kandidat', text: 'Flexible Arbeitszeiten versprechen mehr Autonomie, bergen jedoch ohne klare Grenzen die Gefahr permanenter Erreichbarkeit.' },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Kritische Diskussion & Verteidigung der Position',
        taskDescriptionDe: 'Reagieren Sie souverän auf Gegenargumente Ihres Gesprächspartners zur Wettbewerbsfähigkeit kleiner Betriebe.',
        taskDescriptionAr: 'دافع عن موقفك وردّ بموضوعية على الحجج المضادة حول تنافسية الشركات الصغيرة.',
        guidingQuestions: ['Wie lassen sich flexible Modelle im Schichtbetrieb umsetzen?'],
        redemittel: [{ de: 'Ihr Einwand trifft einen wichtigen Punkt, dennoch ließe sich erwidern, dass ...', ar: 'اعتراضك يلامس نقطة مهمة، غير أنه يمكن الرد بأن ...' }],
        sampleDialogue: [
          { speaker: 'Partnerin', text: 'Ein Handwerksbetrieb kann kaum plötzlich auf vier Tage reduzieren.' },
          { speaker: 'Kandidat', text: 'Absolut — deshalb plädiere ich für branchenspezifische Modelle wie versetzte Teams statt starrer Einheitslösungen.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Pointierte Synthese',
        taskDescriptionDe: 'Fassen Sie die zentralen Bedingungen für eine gelungene Reform zusammen.',
        taskDescriptionAr: 'لخّص الشروط الجوهرية لنجاح هذا التحول.',
        guidingQuestions: ['Welche Rolle spielen Tarifpartner und Gesetzgeber?'],
        redemittel: [{ de: 'Auf einen Nenner gebracht kommt es entscheidend darauf an, ...', ar: 'باختصار، العامل الحاسم يتمثل في ...' }],
        sampleDialogue: [{ speaker: 'Kandidat', text: 'Auf einen Nenner gebracht braucht es verbindliche Ruhezeiten kombiniert mit betrieblicher Flexibilität.' }],
      },
    ],
  },
  {
    theme: 'C1/C2 Fachvortrag & Diskussion: Künstliche Intelligenz in Kunst & Literatur',
    title: 'Goethe C1/C2 Sprechen · Urheberrecht & menschliche Kreativität',
    topicSummaryDe: 'Vortrag über generative KI im Kulturbereich sowie Debatte über Urheberrecht und künstlerischen Wert.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Vortrag — Werkzeug oder Konkurrenz?',
        taskDescriptionDe: 'Untersuchen Sie, ob generative KI künstlerisches Schaffen bereichert oder menschliche Urheber gefährdet.',
        taskDescriptionAr: 'ناقش ما إذا كان الذكاء الاصطناعي التوليدي أداة إبداعية أم تهديداً لحقوق المؤلفين.',
        guidingQuestions: ['Was macht ein Kunstwerk authentisch?', 'Wie sollten Urheber vergütet werden?'],
        redemittel: [{ de: 'Die Debatte berührt die grundlegende Frage, was Kreativität eigentlich ausmacht.', ar: 'يمسّ النقاش سؤالاً جوهرياً حول ماهية الإبداع.' }],
        sampleDialogue: [{ speaker: 'Kandidatin', text: 'Ähnlich wie die Fotografie einst die Malerei nicht abschaffte, sondern veränderte, zwingt KI zu klaren Kennzeichnungs- und Lizenzregeln.' }],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Kontroverse Debatte',
        taskDescriptionDe: 'Diskutieren Sie verpflichtende Kennzeichnung und Trainingsdaten-Lizenzen.',
        taskDescriptionAr: 'ناقشا إلزامية الإشارة للمحتوى المولّد بالذكاء الاصطناعي وتراخيص بيانات التدريب.',
        guidingQuestions: ['Wer trägt die Verantwortung für KI-generierte Werke?'],
        redemittel: [{ de: 'Dem ließe sich entgegenhalten, dass ...', ar: 'يمكن الاعتراض على ذلك بأن ...' }],
        sampleDialogue: [
          { speaker: 'Partner', text: 'Strenge Lizenzen könnten junge Künstler beim Experimentieren behindern.' },
          { speaker: 'Kandidatin', text: 'Zwischen privatem Experiment und kommerzieller Massenverwertung lässt sich rechtlich sauber unterscheiden.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Schlussbewertung',
        taskDescriptionDe: 'Formulieren Sie eine prägnante Zukunftsprognose.',
        taskDescriptionAr: 'صُغ رؤية ختامية مركّزة.',
        guidingQuestions: ['Warum bleibt menschliche Erfahrung unersetzbar?'],
        redemittel: [{ de: 'Entscheidend bleibt letztlich die menschliche Perspektive.', ar: 'تبقى التجربة الإنسانية هي الحاسمة في النهاية.' }],
        sampleDialogue: [{ speaker: 'Kandidatin', text: 'Kunst lebt von gelebter Erfahrung — Technik erweitert Mittel, ersetzt aber keinen Sinn.' }],
      },
    ],
  },
  {
    theme: 'C1/C2 Fachvortrag & Diskussion: Globaler Klimaschutz & Generationengerechtigkeit',
    title: 'Goethe C1/C2 Sprechen · Umweltpolitik & soziale Balance',
    topicSummaryDe: 'Akademischer Vortrag über Klimaanreize vs. Ordnungsrecht und Diskussion über sozialen Ausgleich.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Vortrag — Anreize oder Verbote?',
        taskDescriptionDe: 'Vergleichen Sie CO2-Bepreisung, Subventionen für grüne Technik und gesetzliche Grenzwerte.',
        taskDescriptionAr: 'قارن بين تسعير الكربون والحوافز والقيود القانونية.',
        guidingQuestions: ['Wie verhindert man soziale Härten für Haushalte mit kleinem Einkommen?'],
        redemittel: [{ de: 'Ohne soziale Flankierung droht jede ökologische Reform an Akzeptanz zu verlieren.', ar: 'دون توازن اجتماعي تفقد الإصلاحات البيئية قبولها الشعبي.' }],
        sampleDialogue: [{ speaker: 'Kandidat', text: 'Ein Klimageld, das Einnahmen direkt an Haushalte zurückgibt, verbindet Lenkungswirkung mit sozialer Fairness.' }],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Diskussion',
        taskDescriptionDe: 'Setzen Sie sich mit dem Einwand auseinander, nationale Maßnahmen bewirkten global zu wenig.',
        taskDescriptionAr: 'ناقش الاعتراض القائل إن الإجراءات الوطنية وحدها غير كافية عالمياً.',
        guidingQuestions: ['Welche Rolle spielt technologische Vorbildwirkung?'],
        redemittel: [{ de: 'Gerade technologische Standards entfalten häufig eine internationale Signalwirkung.', ar: 'المعايير التقنية غالباً ما تُحدث أثراً عالمياً مشجعاً.' }],
        sampleDialogue: [{ speaker: 'Kandidat', text: 'Wenn Europa bezahlbare grüne Technologien serienreif macht, sinken deren Kosten weltweit.' }],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Fazit',
        taskDescriptionDe: 'Bündeln Sie Ihr Ergebnis in einem klaren Schlusssatz.',
        taskDescriptionAr: 'لخّص النتيجة بجملة واضحة.',
        guidingQuestions: ['Was ist die wichtigste Voraussetzung?'],
        redemittel: [{ de: 'Planungssicherheit und sozialer Ausgleich bilden die beiden Tragpfeiler.', ar: 'وضوح التخطيط والعدالة الاجتماعية هما الركيزتان.' }],
        sampleDialogue: [{ speaker: 'Kandidat', text: 'Nur ein sozial abgefedertes und verlässliches Gesamtkonzept gewinnt dauerhafte Mehrheiten.' }],
      },
    ],
  },
  {
    theme: 'C1/C2 Fachvortrag & Diskussion: Leistungsdruck an Schulen & Universitäten',
    title: 'Goethe C1/C2 Sprechen · Bildung zwischen Leistung und Gesundheit',
    topicSummaryDe: 'Vortrag über Notensysteme und alternative Prüfungsformen + kritische Diskussion.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Vortrag — Messen Noten die richtigen Fähigkeiten?',
        taskDescriptionDe: 'Erörtern Sie Funktionen und Grenzen klassischer Ziffernnoten gegenüber Projektbewertungen und Lernentwicklungsberichten.',
        taskDescriptionAr: 'ناقش وظائف وحدود الدرجات التقليدية مقارنة بتقييم المشاريع وتقارير التطور.',
        guidingQuestions: ['Wie lässt sich Fairness bei alternativen Prüfungen sichern?'],
        redemittel: [{ de: 'Ziffernnoten suggerieren eine Objektivität, die sie im Detail oft kaum einlösen.', ar: 'توحي الدرجات الرقمية بموضوعية لا تتحقق دائماً في التفاصيل.' }],
        sampleDialogue: [{ speaker: 'Kandidatin', text: 'Kombinationen aus schriftlichem Feedback und projektbezogenen Leistungen fördern nachhaltiges Verstehen deutlich besser als reines Auswendiglernen.' }],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Diskussion',
        taskDescriptionDe: 'Debattieren Sie über Vergleichbarkeit bei Studienplatzvergabe und Arbeitsaufwand für Lehrende.',
        taskDescriptionAr: 'ناقشا قابلية المقارنة للقبول الجامعي وعبء التقييم على المعلمين.',
        guidingQuestions: ['Braucht man für den Übergang zur Uni dennoch einheitliche Maßstäbe?'],
        redemittel: [{ de: 'Ein ausgewogener Mittelweg bestünde darin, ...', ar: 'يتمثل الحل الوسط المتوازن في ...' }],
        sampleDialogue: [{ speaker: 'Kandidatin', text: 'In höheren Jahrgängen können transparente Bewertungsraster Vergleichbarkeit und individuelles Feedback verbinden.' }],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Zusammenfassung',
        taskDescriptionDe: 'Schließen Sie mit einer präzisen Empfehlung an Bildungspolitiker.',
        taskDescriptionAr: 'اختم بتوصية واضحة لصناع السياسات التعليمية.',
        guidingQuestions: ['Woran misst sich gute Bildung wirklich?'],
        redemittel: [{ de: 'Gute Bildung stärkt Mündigkeit statt bloßer Prüfungsroutine.', ar: 'التعليم الجيد يعزز الاستقلالية الفكرية لا مجرد روتين الامتحانات.' }],
        sampleDialogue: [{ speaker: 'Kandidatin', text: 'Weniger Stoffmenge, dafür tiefere Projektarbeit und echte Rückmeldung stärken Leistung und Gesundheit zugleich.' }],
      },
    ],
  },
];
