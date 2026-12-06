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

const LETTERS_10 = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'] as const;
const LETTERS_15 = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o'] as const;

interface AdvTeil1Raw {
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

function buildAdvTeil1(raw: AdvTeil1Raw): TelcLesenSet {
  const referenceList = LETTERS_10.map((key, idx) => ({ key, text: raw.headings[idx] }));
  const map = new Map<string, string>(referenceList.map((r) => [r.key, r.text]));

  return {
    theme: raw.theme,
    partTitleDe: 'Lesen · Teil 1 (Globalverstehen C1/C2 · 5 Fachtexte & 10 Überschriften)',
    instructionsDe:
      'Lies die 5 akademischen Kurztexte und ordne jedem Text die genau passende Überschrift (a–j) zu.',
    instructionsAr:
      'اقرأ النصوص الأكاديمية الخمسة واختر العنوان الأنسب من بين العناوين العشرة (a–j) لكل نص.',
    referenceList,
    texts: raw.texts.map(([title, body], idx) => ({
      id: `t-${idx + 1}`,
      label: `Text ${idx + 1}`,
      title,
      body,
    })),
    questions: raw.texts.map(([, , correctKey, distractors, expDe, expAr], idx) => ({
      id: `q-${idx + 1}`,
      number: idx + 1,
      targetTextLabel: `Text ${idx + 1}`,
      prompt: `Welche Überschrift (a–j) fasst die Kernaussage von Text ${idx + 1} präzise zusammen?`,
      options: [correctKey, ...distractors].map((k) => ({ key: k, label: map.get(k) ?? k })),
      correctKey,
      explanationDe: expDe,
      explanationAr: expAr,
    })),
  };
}

interface AdvTeil3Raw {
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

function buildAdvTeil3(raw: AdvTeil3Raw): TelcLesenSet {
  const texts = raw.ads.map(([key, title, body]) => ({
    id: `ad-${key}`,
    label: `Anzeige ${key}`,
    title,
    body,
  }));
  const map = new Map(raw.ads.map(([key, title]) => [key, `Anzeige ${key}: ${title}`]));
  map.set('x', 'Keine Anzeige passt (x)');

  return {
    theme: raw.theme,
    partTitleDe: 'Lesen · Teil 3 (Selektives Verstehen C1/C2 · 10 Situationen & 12 Ausschreibungen A–L)',
    instructionsDe:
      'Ordne jede der 10 akademischen oder beruflichen Situationen der passenden Ausschreibung (A–L) zu. Wähle „x“, wenn kein Angebot passt.',
    instructionsAr:
      'طابق المواقف الأكاديمية أو المهنية العشرة مع الإعلان المناسب (A–L)، أو اختر «x» إذا لم يناسب أي عرض.',
    texts,
    questions: raw.situations.map(([situation, correctKey, distractors, expDe, expAr], idx) => ({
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

function buildAdvSb1(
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

interface AdvSb2Raw {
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

function buildAdvSb2(raw: AdvSb2Raw): TelcSprachbausteineSet {
  const wordBank = LETTERS_15.map((key, idx) => ({ key, word: raw.words[idx] }));
  const map = new Map<string, string>(wordBank.map((w) => [w.key, w.word]));

  return {
    theme: raw.theme,
    textTitle: raw.textTitle,
    clozeText: raw.clozeText,
    wordBank,
    questions: raw.gaps.map(([correctKey, distractors, expDe, expAr], idx) => ({
      id: `q-${idx + 1}`,
      number: idx + 1,
      targetTextLabel: `Lücke [${idx + 1}]`,
      prompt: `Welcher Ausdruck aus dem Wortkasten (a–o) ergänzt Lücke [${idx + 1}] stilistisch und grammatikalisch präzise?`,
      options: [correctKey, ...distractors].map((k) => ({ key: k, label: map.get(k) ?? k })),
      correctKey,
      explanationDe: expDe,
      explanationAr: expAr,
    })),
  };
}

/* ============================================================================
 * 1. LESEN TEIL 1, TEIL 2, TEIL 3 (C1 & C2 · 4 ACADEMIC SETS EACH)
 * ============================================================================ */

export const ADV_LESEN_SETS: Record<LiveLesenPart, readonly TelcLesenSet[]> = {
  teil1: [
    buildAdvTeil1({
      theme: 'Medien & Digitalisierung',
      headings: [
        'Quellenkritik wird angesichts synthetischer Medien zur Schlüsselkompetenz',
        'Warum algorithmische Empfehlungen die Themenvielfalt einengen können',
        'Öffentliche Verwaltung baut digitale Bürgerportale schrittweise aus',
        'Datenschutz-Audits schaffen Vertrauen bei medizinischen Gesundheitsapps',
        'Dauerhafte Erreichbarkeit beeinträchtigt die kognitive Erholung',
        'Gedruckte Zeitungen werden europaweit ab sofort verboten',
        'Alle Hochschulen ersetzen Seminare vollständig durch virtuelle Avatare',
        'Soziale Netzwerke garantieren vollständige Faktenprüfung in Echtzeit',
        'Smartphones dürfen im öffentlichen Nahverkehr nicht mehr mitgeführt werden',
        'Künstliche Intelligenz macht Programmierkenntnisse völlig überflüssig',
      ],
      texts: [
        [
          'Echtheit im digitalen Zeitalter prüfen',
          'Da täuschend echte Bilder und Tonspuren binnen Sekunden erzeugt werden können, fordern Medienpädagogen verbindliche Module zur Quellenprüfung bereits in der Sekundarstufe. Nur wer Urheber, Kontext und Zweitquellen systematisch vergleicht, bleibt gegen Desinformation gewappnet.',
          'a',
          ['b', 'h', 'd'],
          'Text 1 betont die Notwendigkeit systematischer Quellenkritik angesichts synthetischer Inhalte.',
          'النص 1 يؤكد أهمية النقد المنهجي للمصادر في مواجهة المحتوى المُولّد رقمياً.',
        ],
        [
          'Rückkopplungsschleifen in Newsfeeds',
          'Empfehlungssysteme priorisieren Inhalte, die hohe Verweildauer und starke Emotionen auslösen. Kommunikationswissenschaftler beobachten, dass Nutzerinnen und Nutzer dadurch zunehmend selten mit abweichenden, aber sachlich fundierten Perspektiven konfrontiert werden.',
          'b',
          ['a', 'e', 'g'],
          'Text 2 beschreibt, wie Algorithmen die Perspektivenvielfalt verengen können.',
          'النص 2 يوضح كيف يمكن لخوارزميات التوصية أن تقلص تنوع وجهات النظر.',
        ],
        [
          'Behördengänge ohne Wartemarke',
          'Bund und Kommunen vernetzen ihre Register, sodass Anträge für Elterngeld, Ummeldung oder BAföG künftig vollständig elektronisch über eine zentrale Nutzerkennung eingereicht werden können. Analoge Sprechzeiten bleiben für weniger digitalaffine Bürger dennoch bestehen.',
          'c',
          ['d', 'f', 'a'],
          'Text 3 behandelt den schrittweisen Ausbau digitaler Verwaltungsportale.',
          'النص 3 يتناول التوسع التدريجي في البوابات الرقمية للإدارة العامة.',
        ],
        [
          'Transparenz bei sensiblen Patientendaten',
          'Bevor eine digitale Gesundheitsanwendung erstattungsfähig wird, muss sie strenge Sicherheitsprüfungen unabhängiger Institute durchlaufen. Eine transparente Verschlüsselung erhöht nachweislich die Bereitschaft von Patienten, telemedizinische Tools zu nutzen.',
          'd',
          ['c', 'e', 'j'],
          'Text 4 erläutert, wie unabhängige Datenschutzprüfungen Vertrauen in Gesundheitsapps stärken.',
          'النص 4 يشرح كيف تعزز تدقيقات حماية البيانات الثقة في التطبيقات الصحية.',
        ],
        [
          'Grenzen der permanenten Konnektivität',
          'Arbeitspsychologische Langzeitstudien belegen, dass selbst kurze abendliche Blicke ins dienstliche Postfach den Cortisolspiegel anheben und das gedankliche Abschalten hemmen. Klare Erreichbarkeitsregeln schützen Produktivität und Gesundheit gleichermaßen.',
          'e',
          ['b', 'd', 'i'],
          'Text 5 zeigt die Folgen ständiger Erreichbarkeit für die mentale Erholung.',
          'النص 5 يبيّن تأثير التوفر الرقمي الدائم على التعافي الذهني.',
        ],
      ],
    }),
    buildAdvTeil1({
      theme: 'Wissenschaft & Bildung',
      headings: [
        'Interdisziplinäre Forschungsteams lösen komplexe Zukunftsfragen effektiver',
        'Open-Access-Publikationen erhöhen weltweite Sichtbarkeit neuer Studien',
        'Lebenslanges Lernen gewinnt angesichts des Strukturwandels an Bedeutung',
        'Mentoring fördert Erstakademikerinnen beim Übergang ins Studium',
        'Praxissemester stärken die Brücke zwischen Hochschule und Arbeitsmarkt',
        'Universitäten schaffen das wissenschaftliche Schreiben komplett ab',
        'Alle Forschungsdaten müssen künftig geheim unter Verschluss bleiben',
        'Hochschulbibliotheken schließen alle Lesesäle zugunsten von Cafés',
        'Auslandssemester werden aus sämtlichen Curricula gestrichen',
        'Prüfungen finden künftig ohne jede Bewertungskriterien statt',
      ],
      texts: [
        [
          'Grenzen einzelner Disziplinen überwinden',
          'Weder Klimawandel noch demografischer Wandel lassen sich allein aus der Perspektive eines einzigen Fachs begreifen. Förderprogramme verlangen daher zunehmend Verbundprojekte, in denen Ingenieur-, Sozial- und Naturwissenschaften eng verzahnt forschen.',
          'a',
          ['b', 'e', 'f'],
          'Text 1 hebt den Nutzen fachübergreifender Zusammenarbeit bei komplexen Problemen hervor.',
          'النص 1 يبرز فعالية الفرق البحثية متعددة التخصصات في معالجة القضايا المعقدة.',
        ],
        [
          'Freier Zugang zu öffentlich finanzierter Forschung',
          'Wenn Fachartikel ohne teure Bezahlschranken veröffentlicht werden, können auch kleinere Institute und Forschende aus dem Globalen Süden Ergebnisse rasch aufgreifen, replizieren und weiterentwickeln.',
          'b',
          ['a', 'c', 'g'],
          'Text 2 beschreibt die Vorteile von Open-Access-Veröffentlichungen für die weltweite Forschung.',
          'النص 2 يوضح كيف يرفع النشر المفتوح (Open Access) من انتشار الدراسات عالمياً.',
        ],
        [
          'Weiterbildung als kontinuierlicher Prozess',
          'Die Halbwertszeit beruflichen Fachwissens verkürzt sich in technischen und kaufmännischen Branchen rapide. Hochschulen reagieren mit modularen Zertifikatskursen, die Berufstätige flexibel neben ihrer Stelle belegen können.',
          'c',
          ['e', 'd', 'i'],
          'Text 3 betont die wachsende Rolle des lebenslangen Lernens im Strukturwandel.',
          'النص 3 يؤكد أهمية التعلم مدى الحياة في ظل التحول الهيكلي المستمر.',
        ],
        [
          'Orientierung in den ersten Semestern',
          'Studierende, deren Eltern nicht studiert haben, zögern häufiger vor akademischen Hürden oder Stipendienbewerbungen. Strukturierte Patenschaften mit höheren Semestern senken die Abbruchquote nachweislich und stärken das Selbstvertrauen.',
          'd',
          ['c', 'e', 'h'],
          'Text 4 schildert, wie Mentoring-Programme Erstakademikerinnen beim Studienstart unterstützen.',
          'النص 4 يشرح دور برامج الإرشاد في دعم الطلبة الأوائل في أسرهم عند بدء الدراسة الجامعية.',
        ],
        [
          'Theorie trifft betriebliche Realität',
          'Ein verpflichtendes Praxissemester ermöglicht es Studierenden, methodisches Wissen an realen Projekten zu erproben und wertvolle Kontakte zu knüpfen. Viele Absolventen erhalten bereits vor ihrer Abschlussarbeit ein konkretes Übernahmeangebot.',
          'e',
          ['a', 'c', 'j'],
          'Text 5 beschreibt den Nutzen von Praxissemestern für den Berufseinstieg.',
          'النص 5 يبيّن كيف تعزز فصول التدريب العملي الصلة بين الجامعة وسوق العمل.',
        ],
      ],
    }),
    buildAdvTeil1({
      theme: 'Wirtschaft & Arbeitsmarkt',
      headings: [
        'Demografischer Wandel verschärft den Wettbewerb um qualifizierte Fachkräfte',
        'Mittelständische Unternehmen investieren gezielt in regionale Lieferketten',
        'Transparente Gehaltsstrukturen erhöhen die Bindung von Beschäftigten',
        'Automatisierung verändert Tätigkeitsprofile statt Berufe pauschal zu ersetzen',
        'Genossenschaftliche Modelle gewinnen bei lokalen Energieprojekten an Boden',
        'Alle Industriebetriebe verlagern ihre Produktion vollständig in den Weltraum',
        'Arbeitsverträge dürfen ab sofort nicht mehr schriftlich fixiert werden',
        'Exportunternehmen verzichten künftig komplett auf Qualitätsstandards',
        'Die Vier-Tage-Woche wird weltweit per Gesetz verboten',
        'Handwerksbetriebe stellen keine Fachkräfte mehr ein',
      ],
      texts: [
        [
          'Renteneintritt der geburtenstarken Jahrgänge',
          'In den kommenden zehn Jahren scheiden Millionen erfahrene Beschäftigte aus dem Erwerbsleben aus. Betriebe reagieren nicht nur mit gezielter Zuwanderung, sondern auch mit besseren Bedingungen für ältere Mitarbeitende und familienfreundlichen Arbeitszeiten.',
          'a',
          ['c', 'd', 'j'],
          'Text 1 analysiert die Folgen des demografischen Wandels für den Fachkräftemarkt.',
          'النص 1 يحلل تأثير التحول الديموغرافي على المنافسة على الكفاءات المؤهلة.',
        ],
        [
          'Resilienz statt ausschließlicher Kostenminimierung',
          'Globale Lieferengpässe der vergangenen Jahre haben viele Betriebe zum Umdenken bewegt. Durch zusätzliche Zulieferer in Europa und höhere Sicherheitsbestände sinkt das Risiko kostspieliger Produktionsstillstände.',
          'b',
          ['a', 'e', 'h'],
          'Text 2 zeigt, warum Unternehmen ihre Lieferketten regionaler und krisenfester aufstellen.',
          'النص 2 يوضح سبب استثمار الشركات المتوسطة في سلاسل توريد إقليمية أكثر مرونة.',
        ],
        [
          'Nachvollziehbare Vergütung schafft Vertrauen',
          'Umfragen belegen, dass unklare Beförderungs- und Gehaltskriterien zu den häufigsten Kündigungsgründen zählen. Unternehmen mit offenen Gehaltsbändern und nachvollziehbaren Entwicklungsstufen verzeichnen eine deutlich geringere Fluktuation.',
          'c',
          ['a', 'd', 'g'],
          'Text 3 beschreibt den Zusammenhang zwischen Gehaltstransparenz und Mitarbeiterbindung.',
          'النص 3 يربط بين شفافية الأجور وزيادة ولاء الموظفين للشركة.',
        ],
        [
          'Wandel der Aufgaben statt Massenarbeitslosigkeit',
          'Ökonomen betonen, dass digitale Assistenzsysteme vor allem repetitive Routinetätigkeiten übernehmen. Gleichzeitig wächst die Nachfrage nach komplexer Steuerung, Qualitätskontrolle und persönlicher Beratung erheblich.',
          'd',
          ['a', 'b', 'f'],
          'Text 4 differenziert die Wirkung von Automatisierung auf berufliche Tätigkeitsprofile.',
          'النص 4 يوضح أن الأتمتة تغيّر طبيعة المهام المهنية بدلاً من إلغاء المهن بالكامل.',
        ],
        [
          'Bürgerbeteiligung an der lokalen Wertschöpfung',
          'In zahlreichen Gemeinden schließen sich Bürgerinnen und Bürger zu Energiegenossenschaften zusammen, um Wind- und Solaranlagen gemeinschaftlich zu finanzieren. Die Erträge verbleiben in der Region und stärken die Akzeptanz neuer Anlagen.',
          'e',
          ['b', 'c', 'i'],
          'Text 5 stellt genossenschaftliche Finanzierungsmodelle bei lokalen Energieprojekten vor.',
          'النص 5 يتناول النماذج التعاونية في تمويل مشاريع الطاقة المحلية.',
        ],
      ],
    }),
    buildAdvTeil1({
      theme: 'Umwelt, Klima & Ethik',
      headings: [
        'Kreislaufwirtschaft verlangt langlebiges und reparierbares Produktdesign',
        'Renaturierung von Mooren leistet einen unterschätzten Beitrag zum Klimaschutz',
        'Sozialverträgliche Klimapolitik benötigt gezielten Ausgleich für Haushalte',
        'Städtische Biodiversität profitiert von naturnahen Wiesen statt Zierrasen',
        'Ethische Leitlinien regeln den verantwortungsvollen Einsatz neuer Technologien',
        'Wissenschaftler raten zur vollständigen Trockenlegung aller Feuchtgebiete',
        'Recycling wird als unwirtschaftlich gesetzlich abgeschafft',
        'Klimaforschung hält CO2-Reduktion künftig für völlig irrelevant',
        'Alle Naturparks werden dauerhaft für Besucher geschlossen',
        'Unternehmen dürfen Umweltberichte ab sofort frei erfinden',
      ],
      texts: [
        [
          'Nachhaltigkeit beginnt bereits am Reißbrett',
          'Erst wenn Ersatzteile leicht zugänglich sind und Akkus ohne Spezialkleber gewechselt werden können, lassen sich Rohstoffe wirklich im Kreislauf halten. Recycling allein reicht nicht aus, solange Produkte auf kurze Lebensdauer ausgelegt sind.',
          'a',
          ['d', 'c', 'g'],
          'Text 1 argumentiert, dass echte Kreislaufwirtschaft beim reparierbaren Design beginnt.',
          'النص 1 يؤكد أن الاقتصاد الدائري يبدأ بتصميم منتجات متينة وقابلة للإصلاح.',
        ],
        [
          'Nasse Böden als gewaltige Kohlenstoffspeicher',
          'Intakte Moore speichern pro Hektar ein Vielfaches an Kohlenstoff im Vergleich zu Wäldern. Werden trockengelegte Flächen wiedervernässt, stoppt nicht nur der Treibhausgasausstoß, sondern es kehren auch seltene Pflanzen- und Vogelarten zurück.',
          'b',
          ['d', 'a', 'f'],
          'Text 2 erläutert die zentrale Klimaschutzfunktion renaturierter Moore.',
          'النص 2 يوضح الدور الكبير لإعادة تأهيل المستنقعات في حماية المناخ وتخزين الكربون.',
        ],
        [
          'Akzeptanz durch faire Entlastungsmechanismen',
          'Steigende CO2-Preise treffen Haushalte mit geringem Einkommen überproportional stark, wenn sie auf ältere Heizungen oder Pendelstrecken angewiesen sind. Fachleute empfehlen daher ein direktes Klimageld sowie gezielte Sanierungszuschüsse.',
          'c',
          ['e', 'a', 'h'],
          'Text 3 diskutiert die soziale Ausgestaltung wirksamer Klimaschutzmaßnahmen.',
          'النص 3 يناقش ضرورة التعويض الاجتماعي العادل للأسر عند تطبيق سياسات المناخ.',
        ],
        [
          'Blühende Vielfalt zwischen Wohnblöcken',
          'Wenn Kommunen öffentliche Grünflächen seltener mähen und heimische Wildblumen einsäen, entstehen innerhalb weniger Jahre wertvolle Lebensräume für Wildbienen und Schmetterlinge – bei gleichzeitig geringeren Pflegekosten.',
          'd',
          ['b', 'a', 'i'],
          'Text 4 zeigt, wie naturnahe Wiesen die Artenvielfalt in Städten fördern.',
          'النص 4 يبيّن كيف تعزز المروج الطبيعية التنوع البيولوجي في المدن.',
        ],
        [
          'Verantwortung im technologischen Fortschritt',
          'Von der Gentechnik bis zu autonomen Systemen werfen Innovationen tiefgreifende moralische Fragen auf. Interdisziplinäre Ethikräte entwickeln verbindliche Prüfstandards, damit technischer Nutzen und Grundrechte im Gleichgewicht bleiben.',
          'e',
          ['c', 'a', 'j'],
          'Text 5 behandelt ethische Rahmenbedingungen für verantwortungsvolle Technikgestaltung.',
          'النص 5 يتناول المعايير الأخلاقية الضرورية لتوجيه التقنيات الحديثة بمسؤولية.',
        ],
      ],
    }),
  ],

  teil2: [
    {
      theme: 'Medien & Digitalisierung',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen C1/C2 · Fachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den wissenschaftlichen Essay aufmerksam und entscheide für jede Frage (1–5), welche Aussage (a, b oder c) exakt dem Text entspricht.',
      instructionsAr: 'اقرأ المقال العلمي بتركيز واختر الإجابة الدقيقة (a أو b أو c) لكل سؤال من الأسئلة الخمسة.',
      texts: [
        {
          id: 'adv-t2-medien',
          label: 'Fachtext',
          title: 'Die Ökonomie der Aufmerksamkeit: Wie digitale Plattformen unser Leseverhalten prägen',
          body: 'Während über Jahrhunderte hinweg der Zugang zu gedrucktem Wissen das knappe Gut war, steht im digitalen Informationszeitalter ein anderer Faktor im Zentrum wirtschaftlicher Konkurrenz: die begrenzte menschliche Aufmerksamkeit. Nachrichtenportale, Videodienste und soziale Plattformen wetteifern um jede Sekunde Verweildauer, da Werbeeinnahmen unmittelbar an Nutzungszeiten und Interaktionen gekoppelt sind.\n\nLeseforscherinnen und Kognitionspsychologen beobachten in diesem Zusammenhang eine deutliche Verschiebung der Rezeptionsgewohnheiten. Das sogenannte „Skimming“ – das rasche Überfliegen kurzer Textblöcke auf der Suche nach Schlüsselwörtern – erweist sich zwar bei der schnellen Informationsrecherche als effizient. Gleichzeitig zeigen experimentelle Studien, dass das vertiefte, konzentrierte Lesen längerer Argumentationen („Deep Reading“) nachlässt, wenn Lesende ständig durch Push-Mitteilungen und eingebettete Hyperlinks unterbrochen werden.\n\nGleichwohl warnen seriöse Wissenschaftler vor pauschaler Kulturkritik. Das digitale Lesen sei keineswegs grundsätzlich minderwertig, sondern verlange bewusste Selbstregulation. Wer zwischen schnellem Recherchieren im Netz und ablenkungsfreien Lesephasen unterscheidet, kann beide Kulturtechniken produktiv verbinden. Schulen und Hochschulen stehen daher vor der Aufgabe, nicht nur technische Medienbedienung, sondern gezielt Konzentrations- und Reflexionsstrategien zu vermitteln.',
        },
      ],
      questions: [
        mcQ(1, [
          'Was stellt laut dem ersten Absatz im digitalen Zeitalter das eigentlich knappe Gut dar?',
          'Die begrenzte Aufmerksamkeit der Nutzerinnen und Nutzer.',
          'Die technische Verfügbarkeit von Speicherplatz.',
          'Die Anzahl gedruckter Bücher in Bibliotheken.',
          'a',
          'Der erste Absatz benennt ausdrücklich die begrenzte menschliche Aufmerksamkeit als zentrales knappes Gut.',
          'توضح الفقرة الأولى أن انتباه الإنسان المحدود هو المورد النادر الأساسي في العصر الرقمي.',
        ]),
        mcQ(2, [
          'Wie bewertet der Text das sogenannte „Skimming“?',
          'Als grundsätzlich schädlich für jede Art von Wissensaufnahme.',
          'Als hilfreich für schnelle Recherchen, aber nicht ausreichend für vertieftes Lesen.',
          'Als eine Methode, die nur bei gedruckten Fachbüchern funktioniert.',
          'b',
          'Skimming wird für schnelle Recherche als effizient beschrieben, ersetzt jedoch nicht das vertiefte Lesen.',
          'القراءة السريعة فعالة للبحث السريع لكنها لا تغني عن القراءة العميقة المركزة.',
        ]),
        mcQ(3, [
          'Welche Faktoren beeinträchtigen laut Studien das „Deep Reading“ besonders?',
          'Zu große Schriftarten und fehlende Abbildungen.',
          'Ständige Unterbrechungen durch Push-Mitteilungen und Hyperlinks.',
          'Die Verwendung von gedruckten Wörterbüchern neben dem Bildschirm.',
          'b',
          'Im zweiten Absatz werden Push-Mitteilungen und eingebettete Hyperlinks als Störfaktoren genannt.',
          'الإشعارات المستمرة والروابط المتشعبة تقطع الاستغراق في القراءة العميقة.',
        ]),
        mcQ(4, [
          'Welche Haltung nehmen seriöse Wissenschaftler laut dem dritten Absatz ein?',
          'Sie lehnen digitale Texte vollständig ab und fordern ein Verbot von Bildschirmen.',
          'Sie warnen vor pauschaler Ablehnung und plädieren für bewusste Selbstregulation.',
          'Sie glauben, dass konzentriertes Lesen künftig überflüssig wird.',
          'b',
          'Der Text betont, dass digitales Lesen nicht pauschal minderwertig sei, sondern Selbstregulation erfordere.',
          'يحذر الباحثون من النقد الشمولي ويدعون إلى التنظيم الذاتي الواعي بين القراءة السريعة والعميقة.',
        ]),
        mcQ(5, [
          'Welche zusätzliche Aufgabe sieht der Autor für Schulen und Hochschulen?',
          'Sie sollten neben technischer Bedienung auch Konzentrations- und Reflexionsstrategien fördern.',
          'Sie sollten sämtliche digitalen Endgeräte aus Seminarräumen verbannen.',
          'Sie sollten ausschließlich kurze Social-Media-Texte im Unterricht behandeln.',
          'a',
          'Der Schlusssatz fordert die gezielte Vermittlung von Konzentrations- und Reflexionsstrategien.',
          'يدعو النص المدارس والجامعات لتعليم استراتيجيات التركيز والتفكير النقدي إلى جانب المهارات التقنية.',
        ]),
      ],
    },
    {
      theme: 'Wissenschaft & Bildung',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen C1/C2 · Fachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den hochschulpolitischen Fachartikel und löse die 5 Aufgaben (a, b oder c).',
      instructionsAr: 'اقرأ المقال الأكاديمي حول التعليم العالي واختر الإجابة الصحيحة (a أو b أو c).',
      texts: [
        {
          id: 'adv-t2-bildung',
          label: 'Fachtext',
          title: 'Mehrsprachigkeit im Studium: Ressource statt Hindernis',
          body: 'Lange Zeit wurde sprachliche Vielfalt im akademischen Raum vor allem als organisatorische Herausforderung betrachtet. Internationale Studierende sahen sich mit der Erwartung konfrontiert, wissenschaftliche Konventionen rasch und weitgehend ohne institutionelle Begleitung zu meistern. Neuere Studien der Hochschuldidaktik zeichnen jedoch ein differenzierteres Bild: Mehrsprachigkeit fördert nachweislich die kognitive Flexibilität, Perspektivübernahme und kreative Problemlösefähigkeit in Seminargruppen.\n\nAllerdings entfaltet sich dieses Potenzial nicht automatisch. Wer eine akademische Arbeit in einer Zweit- oder Fremdsprache verfasst, muss fachliche Argumentation und stilistische Präzision gleichzeitig bewältigen – eine doppelte kognitive Last. Erfolgreiche Hochschulen richten daher fachintegrierte Schreibzentren ein, in denen Sprachdozierende und Fachwissenschaftler gemeinsam Feedback zu Gliederung, Zitierweise und präziser Terminologie geben.\n\nEntscheidend für die Chancengerechtigkeit ist zudem eine offene Fehlerkultur in Lehrveranstaltungen. Wenn Dozierende inhaltliche Schärfe höher gewichten als muttersprachliche Akzentfreiheit, beteiligen sich internationale Studierende deutlich aktiver an Diskussionen – zum intellektuellen Gewinn des gesamten Seminars.',
        },
      ],
      questions: [
        mcQ(1, [
          'Wie wurde sprachliche Vielfalt an Hochschulen früher häufig wahrgenommen?',
          'Vor allem als organisatorische Herausforderung.',
          'Als zwingende Voraussetzung für jede Professur.',
          'Als Grund für höhere Studiengebühren.',
          'a',
          'Im ersten Satz heißt es, sprachliche Vielfalt sei lange vor allem als organisatorische Herausforderung gesehen worden.',
          'كانت التعددية اللغوية تُرى سابقاً في الغالب كتحدٍّ تنظيمي.',
        ]),
        mcQ(2, [
          'Welchen positiven Effekt von Mehrsprachigkeit belegt die neuere Hochschuldidaktik?',
          'Sie verkürzt automatisch die Regelstudienzeit um zwei Semester.',
          'Sie stärkt kognitive Flexibilität, Perspektivübernahme und Problemlösefähigkeit.',
          'Sie macht das Zitieren von Fachliteratur überflüssig.',
          'b',
          'Genau diese drei Kompetenzen nennt der erste Absatz als belegte Stärken.',
          'تعزز المرونة المعرفية وتبني وجهات نظر متعددة وحل المشكلات الإبداعي.',
        ]),
        mcQ(3, [
          'Worin besteht laut dem zweiten Absatz die „doppelte kognitive Last“?',
          'In der parallelen Bewältigung fachlicher Argumentation und stilistischer Präzision in einer Fremdsprache.',
          'Im gleichzeitigen Besuch von zwei verschiedenen Universitäten.',
          'In der Finanzierung von Miete und Studienmaterialien.',
          'a',
          'Internationale Studierende müssen Fachinhalt und fremdsprachliche Wissenschaftssprache gleichzeitig meistern.',
          'الجمع بين بناء الحجة العلمية والدقة الأسلوبية في لغة أجنبية في آنٍ واحد.',
        ]),
        mcQ(4, [
          'Was zeichnet erfolgreiche hochschulische Schreibzentren laut Text aus?',
          'Sie übersetzen Abschlussarbeiten gegen Gebühr vollständig ins Deutsche.',
          'Sprachdozierende und Fachwissenschaftler geben dort gemeinsam gezieltes Feedback.',
          'Sie nehmen ausschließlich Studierende im ersten Semester auf.',
          'b',
          'Der Text beschreibt die fachintegrierte Zusammenarbeit von Sprach- und Fachdozierenden.',
          'تتعاون فيها هيئات تدريس اللغة مع أساتذة التخصص لتقديم تغذية راجعة دقيقة.',
        ]),
        mcQ(5, [
          'Wodurch steigt laut dem Schlussabsatz die aktive Beteiligung internationaler Studierender?',
          'Durch strengere Anwesenheitskontrollen in Vorlesungen.',
          'Wenn Dozierende fachliche Qualität höher bewerten als muttersprachliche Akzentfreiheit.',
          'Wenn Seminare nur noch schriftlich per E-Mail stattfinden.',
          'b',
          'Eine offene Fehlerkultur mit Fokus auf inhaltlicher Schärfe statt Akzentfreiheit fördert die Beteiligung.',
          'عندما يقدّر الأساتذة عمق المحتوى العلمي أكثر من خلو النطق من اللكنة.',
        ]),
      ],
    },
    {
      theme: 'Wirtschaft & Arbeitsmarkt',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen C1/C2 · Fachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den wirtschaftswissenschaftlichen Beitrag und wähle die jeweils zutreffende Lösung (a, b oder c).',
      instructionsAr: 'اقرأ المقال الاقتصادي واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال.',
      texts: [
        {
          id: 'adv-t2-wirtschaft',
          label: 'Fachtext',
          title: 'Die Vier-Tage-Woche auf dem Prüfstand: Produktivität zwischen Wunsch und Realität',
          body: 'Kaum ein arbeitsmarktpolitisches Experiment hat in den vergangenen Jahren so viel Aufmerksamkeit erregt wie die Einführung einer Vier-Tage-Woche bei vollem Lohnausgleich. Befürworter verweisen auf Pilotprojekte in Großbritannien und Deutschland, in denen teilnehmende Unternehmen trotz reduzierter Stundenzahl stabile Umsätze, sinkende Krankenstände und eine deutlich höhere Bewerberzahl verzeichneten.\n\nÖkonominnen und Ökonomen mahnen jedoch zur Differenzierung nach Branchen. In wissensintensiven Bürotätigkeiten lässt sich ein Teil der fehlenden Arbeitszeit tatsächlich kompensieren, indem überflüssige Besprechungen gestrichen, Abläufe digitalisiert und ungestörte Fokuszeiten eingerichtet werden. In personalintensiven Bereichen mit festen Präsenzzeiten – etwa in der stationären Pflege, im öffentlichen Nahverkehr oder im Einzelhandel – stößt dieser Effizienzgewinn rasch an physische Grenzen.\n\nDennoch muss das Modell dort nicht pauschal scheitern: Einige Kliniken testen statt einer starren Reduktion innovative Wahlarbeitszeitmodelle, bei denen Beschäftigte zwischen mehr Freizeit oder höherer Vergütung wählen können. So zeigt die Debatte vor allem eines: Zeitsouveränität und verlässliche Dienstpläne entwickeln sich zu einem entscheidenden Wettbewerbsfaktor auf dem Arbeitsmarkt.',
        },
      ],
      questions: [
        mcQ(1, [
          'Welche positiven Effekte zeigten Pilotprojekte zur Vier-Tage-Woche laut erstem Absatz?',
          'Stabile Umsätze, weniger Krankmeldungen und mehr Bewerbungen.',
          'Halbierte Lohnkosten bei doppelter Arbeitszeit.',
          'Die Abschaffung sämtlicher digitaler Werkzeuge.',
          'a',
          'Genau diese drei Resultate nennt der erste Absatz.',
          'أظهرت المشاريع التجريبية استقرار المبيعات وانخفاض الإجازات المرضية وارتفاع عدد المتقدمين.',
        ]),
        mcQ(2, [
          'Wie gelingt die Kompensation der kürzeren Arbeitszeit in Bürotätigkeiten?',
          'Durch unbezahlte Überstunden am Wochenende.',
          'Durch weniger unnötige Meetings, Digitalisierung und klare Fokuszeiten.',
          'Durch den Verzicht auf Kundenkontakt.',
          'b',
          'Der zweite Absatz nennt gestrichene Besprechungen, digitalisierte Abläufe und Fokuszeiten.',
          'من خلال إلغاء الاجتماعات غير الضرورية، الرقمنة، وتخصيص أوقات تركيز دون مقاطعة.',
        ]),
        mcQ(3, [
          'Warum lässt sich das Modell nicht ohne Weiteres auf Pflege oder Nahverkehr übertragen?',
          'Weil dort feste Präsenzzeiten erforderlich sind und Effizienzgewinne begrenzt bleiben.',
          'Weil Beschäftigte in diesen Branchen generell keine Freizeit wünschen.',
          'Weil es dort gesetzlich verboten ist, Dienstpläne zu ändern.',
          'a',
          'Personalintensive Präsenzberufe stoßen bei reiner Arbeitsverdichtung an physische Grenzen.',
          'لأن هذه القطاعات تتطلب حضوراً فعلياً ثابتاً وتصل زيادة الكفاءة فيها لحدود مادية.',
        ]),
        mcQ(4, [
          'Welche Alternative erproben einige Kliniken laut dem dritten Absatz?',
          'Vollständige Automatisierung der Patientenbetreuung.',
          'Wahlarbeitszeitmodelle mit Wahl zwischen mehr Freizeit oder höherem Entgelt.',
          'Strenge Sechs-Tage-Schichten ohne Urlaubsanspruch.',
          'b',
          'Beschäftigte können zwischen zusätzlicher Freizeit und höherer Vergütung wählen.',
          'نماذج اختيارية تتيح للموظف الاختيار بين وقت فراغ إضافي أو أجر أعلى.',
        ]),
        mcQ(5, [
          'Welches Fazit zieht der Text aus der gesamten Debatte?',
          'Zeitsouveränität und planbare Arbeitszeiten werden zu einem zentralen Wettbewerbsfaktor.',
          'Die Vier-Tage-Woche sollte sofort für alle Branchen identisch vorgeschrieben werden.',
          'Das Gehalt spielt für Bewerberinnen keinerlei Rolle mehr.',
          'a',
          'Der Schlusssatz betont Zeitsouveränität und verlässliche Dienstpläne als Wettbewerbsfaktor.',
          'يخلص النص إلى أن السيادة على الوقت وجداول العمل الموثوقة أصبحت ميزة تنافسية حاسمة.',
        ]),
      ],
    },
    {
      theme: 'Umwelt, Klima & Ethik',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen C1/C2 · Fachtext & 5 MC-Fragen)',
      instructionsDe: 'Lies den Fachartikel zur Energie- und Ressourcenwende und löse die 5 Aufgaben.',
      instructionsAr: 'اقرأ المقال التخصصي حول التحول الطاقي والموارد واختر الإجابة الصحيحة.',
      texts: [
        {
          id: 'adv-t2-klima',
          label: 'Fachtext',
          title: 'Grüner Wasserstoff: Hoffnungsträger mit klaren Einsatzgrenzen',
          body: 'In der energiepolitischen Debatte gilt mittels erneuerbarem Strom hergestellter „grüner Wasserstoff“ vielen als universeller Schlüssel zur Dekarbonisierung. Tatsächlich bietet der Energieträger entscheidende Vorzüge: Er lässt sich langfristig speichern und kann dort fossile Rohstoffe ersetzen, wo eine direkte Elektrifizierung technisch kaum möglich ist – etwa in der Stahlproduktion, in der chemischen Grundstoffindustrie oder im Langstrecken-Schiffs- und Flugverkehr.\n\nPhysikerinnen und Energieökonomen weisen jedoch nüchtern auf die erheblichen Umwandlungsverluste hin. Vom Windrad über die Elektrolyse bis zur Rückverstromung geht mehr als die Hälfte der ursprünglich erzeugten Energie verloren. Daher wäre es volkswirtschaftlich unvernünftig, knappen grünen Wasserstoff pauschal im Pkw-Verkehr oder für normale Gebäudeheizungen einzusetzen, wo batterieelektrische Antriebe und Wärmepumpen einen vielfach höheren Wirkungsgrad erreichen.\n\nEine wirksame Klimastrategie folgt folglich dem Prinzip der Effizienzpriorität: Wo direkter Strom nutzbar ist, sollte er vorrangig fließen; grüner Wasserstoff hingegen gehört gezielt in jene industriellen Schlüsselprozesse, für die bislang keine effizientere klimaneutrale Alternative existiert.',
        },
      ],
      questions: [
        mcQ(1, [
          'In welchen Sektoren ist grüner Wasserstoff laut erstem Absatz besonders sinnvoll?',
          'In der Stahl- und Chemieindustrie sowie im Langstrecken-Schiffs- und Flugverkehr.',
          'Ausschließlich in privaten Haushaltsgeräten und Fahrrädern.',
          'In kleinen Bürogebäuden mit geringem Strombedarf.',
          'a',
          'Der erste Absatz nennt ausdrücklich diese schwer elektrifizierbaren Sektoren.',
          'في صناعة الصلب والكيماويات والشحن البحري والطيران بعيد المدى.',
        ]),
        mcQ(2, [
          'Welches physikalische Problem benennt der zweite Absatz?',
          'Wasserstoff lässt sich überhaupt nicht speichern.',
          'Bei Erzeugung und Rückverstromung geht über die Hälfte der Ausgangsenergie verloren.',
          'Windkraftanlagen können keinen Strom für die Elektrolyse liefern.',
          'b',
          'Der Text betont erhebliche Umwandlungsverluste von über 50 Prozent.',
          'يُفقد أكثر من نصف الطاقة الأصلية خلال عمليات التحويل الكهربائي.',
        ]),
        mcQ(3, [
          'Warum raten Ökonomen vom pauschalen Einsatz von Wasserstoff in Pkw und Gebäudeheizungen ab?',
          'Weil Batterien und Wärmepumpen einen wesentlich höheren Wirkungsgrad haben.',
          'Weil es keine Tankstellen oder Rohre in Europa gibt.',
          'Weil Wasserstoff beim Heizen doppelt so viel CO2 ausstößt wie Kohle.',
          'a',
          'Batterieelektrische Antriebe und Wärmepumpen arbeiten deutlich effizienter.',
          'لأن السيارات الكهربائية والمضخات الحرارية تحقق كفاءة أعلى بكثير.',
        ]),
        mcQ(4, [
          'Was bedeutet das im letzten Absatz genannte „Prinzip der Effizienzpriorität“?',
          'Direkten Strom dort zu nutzen, wo es möglich ist, und Wasserstoff für unverzichtbare Industrieprozesse zu reservieren.',
          'Alle Industriebetriebe sofort abzuschalten.',
          'Fossile Brennstoffe unverändert weiterzuverwenden.',
          'a',
          'Der letzte Satz definiert genau diese gestufte Nutzung nach Effizienz.',
          'استخدام الكهرباء المباشرة حيثما أمكن، وتخصيص الهيدروجين للعمليات الصناعية التي لا بديل لها.',
        ]),
        mcQ(5, [
          'Welchen Tonfall hat der Artikel insgesamt?',
          'Sachlich abwägend zwischen Chancen und physikalisch-ökonomischen Grenzen.',
          'Polemisch ablehnend gegen sämtliche erneuerbare Energien.',
          'Rein werbend ohne Nennung von Nachteilen.',
          'a',
          'Der Text verbindet klare Vorteile (Absatz 1) mit physikalischen Grenzen (Absatz 2) zu einer differenzierten Empfehlung.',
          'أسلوب موضوعي متوازن يوازن بين الفرص والحدود الفيزيائية والاقتصادية.',
        ]),
      ],
    },
  ],

  teil3: [
    buildAdvTeil3({
      theme: 'Medien & Digitalisierung',
      ads: [
        ['A', 'Zertifikatskurs Datenethik & KI-Recht', 'Berufsbegleitend (12 Wochen online), Schwerpunkt EU-KI-Verordnung & Compliance. Abschluss mit Hochschulzertifikat.'],
        ['B', 'Open-Source-Symposium Berlin', 'Zweitägige Fachkonferenz für Softwarearchitektur & digitale Souveränität. Kostenlose Studierendentickets verfügbar.'],
        ['C', 'Wissenschaftskommunikation Kompakt', 'Praxisworkshop für Promovierende: Komplexe Studien verständlich für Medien & Podcasts aufbereiten (2 Tage, 190 €).'],
        ['D', 'Cybersicherheit für KMU (IHK)', 'Tagesseminar zu Phishing-Abwehr, Notfallplänen und DSGVO-Dokumentation. Anerkannt als Bildungsurlaub.'],
        ['E', 'UX-Research & Barrierefreiheit', 'Intensivtraining zur Gestaltung barrierefreier Webanwendungen nach WCAG 2.2. Mit Live-Usability-Tests.'],
        ['F', 'Stipendium Digitaljournalismus', '6-monatiges Recherchestipendium (1.800 €/Monat) für Datenjournalismus-Projekte mit gesellschaftlicher Relevanz.'],
        ['G', 'Podcast-Studio zur Stundenmiete', 'Schalldichte Kabine, 4 Broadcast-Mikrofone & Schnittplatz im Zentrum – inkl. kurzer Technikeinweisung, 45 €/h.'],
        ['H', 'Fachtagung Medienpädagogik & Schule', 'Diskussion über Quellenkritik, Deepfakes und Leseförderung im Unterricht. Akkreditierte Lehrerfortbildung.'],
        ['I', 'Cloud-Migration Beratung für Praxen', 'IT-Dienstleister unterstützt Arztpraxen bei verschlüsselter Patientenverwaltung und Telematikinfrastruktur.'],
        ['J', 'Hackathon „Civic Tech für Kommunen“', '48 Stunden offene Daten nutzen, um bürgernahe Apps zu entwickeln. Preisgeld 5.000 €, Teilnahme kostenfrei.'],
        ['K', 'Wissenschaftliches Publizieren (LaTeX)', 'Abendkurs der Universitätsbibliothek: Professioneller Textsatz und Literaturverwaltung für Abschlussarbeiten.'],
        ['L', 'Digital-Detox-Retreat im Schwarzwald', 'Vier bildschirmfreie Tage mit Achtsamkeit, Wandern und Vorträgen zur gesunden Mediennutzung.'],
      ],
      situations: [
        ['Dr. Weber promoviert in Biologie und möchte lernen, seine Forschung allgemeinverständlich für Radio und Presse darzustellen.', 'C', ['H', 'K', 'x'], 'Anzeige C richtet sich speziell an Promovierende zur verständlichen Wissenschaftskommunikation.', 'الإعلان C ورشة لطلبة الدكتوراه لتبسيط الأبحاث لوسائل الإعلام والبودكاست.'],
        ['Eine mittelständische Rechtsanwaltskanzlei möchte ihre Mitarbeitenden an einem Tag im Bildungsurlaub gegen Phishing schulen.', 'D', ['A', 'I', 'x'], 'Anzeige D bietet ein als Bildungsurlaub anerkanntes Tagesseminar zu Cybersicherheit und Phishing.', 'الإعلان D ندوة يوم واحد معترف بها كإجازة تعليمية حول الأمن السيبراني.'],
        ['Amira studiert Informatik und sucht eine kostenfreie Konferenz zum Thema Open-Source-Software.', 'B', ['J', 'E', 'x'], 'Anzeige B bietet kostenlose Studierendentickets für das Open-Source-Symposium.', 'الإعلان B يوفر تذاكر مجانية للطلاب لمؤتمر البرمجيات مفتوحة المصدر.'],
        ['Ein Jurist sucht ein berufsbegleitendes Online-Programm mit Hochschulzertifikat zur EU-KI-Verordnung.', 'A', ['D', 'F', 'x'], 'Anzeige A behandelt berufsbegleitend online KI-Recht und die EU-KI-Verordnung mit Zertifikat.', 'الإعلان A دورة أونلاين بشهادة جامعية حول أخلاقيات البيانات وقانون الذكاء الاصطناعي الأوروبي.'],
        ['Lukas möchte für sein Semesterprojekt einen professionellen Interview-Podcast aufnehmen und braucht kurzfristig ein Studio.', 'G', ['C', 'F', 'x'], 'Anzeige G vermietet ein voll ausgestattetes Podcast-Studio stundenweise.', 'الإعلان G يؤجر استوديو بودكاست مجهز بالكامل بنظام الساعة.'],
        ['Eine Webdesignerin möchte sich intensiv zu digitaler Barrierefreiheit nach aktuellem Standard weiterbilden.', 'E', ['B', 'K', 'x'], 'Anzeige E schult barrierefreie Webanwendungen nach WCAG 2.2 mit Usability-Tests.', 'الإعلان E تدريب مكثف لتصميم مواقع ميسّرة وفق معيار WCAG 2.2.'],
        ['Herr Al-Sayed sucht einen Hersteller, der ihm eine eigene Smartphone-Fabrik in Süddeutschland schlüsselfertig baut.', 'x', ['I', 'D', 'B'], 'Keine Ausschreibung bietet den Bau einer Smartphone-Fabrik an → x.', 'لا يوجد أي إعلان يعرض بناء مصنع هواتف ذكية ← x.'],
        ['Eine Geschichtslehrerin sucht eine akkreditierte Fortbildung zum Umgang mit Deepfakes und Quellenkritik im Unterricht.', 'H', ['C', 'A', 'x'], 'Anzeige H ist eine akkreditierte Lehrerfortbildung zu Deepfakes und Quellenkritik.', 'الإعلان H تدريب معتمد للمعلمين حول التزييف العميق ونقد المصادر.'],
        ['Ein Team aus Studierenden möchte an einem Wochenende kostenlos eine App aus offenen Stadtdaten programmieren.', 'J', ['B', 'E', 'x'], 'Anzeige J ist der kostenfreie 48-Stunden-Hackathon für kommunale Open-Data-Apps.', 'الإعلان J هاكاثون مجاني لمدة 48 ساعة لتطوير تطبيقات من البيانات المفتوحة.'],
        ['Eine freie Journalistin sucht finanzielle Förderung für eine halbjährige Datenrecherche.', 'F', ['C', 'G', 'x'], 'Anzeige F vergibt ein 6-monatiges Recherchestipendium für Datenjournalismus.', 'الإعلان F منحة بحثية لمدة 6 أشهر للصحافة القائمة على البيانات.'],
      ],
    }),
    buildAdvTeil3({
      theme: 'Wissenschaft & Bildung',
      ads: [
        ['A', 'Graduiertenkolleg „Nachhaltige Städte“', '8 Promotionsstellen (TV-L E13, 65 %) für interdisziplinäre Forschung zu Urbanistik & Klimaanpassung.'],
        ['B', 'Schreibberatung Deutsch als Wissenschaftssprache', 'Kostenloses Einzelcoaching für internationale Masterstudierende zu Struktur, Stil und Zitation.'],
        ['C', 'DAAD-Mobilitätsstipendium Auslandssemester', 'Monatliche Förderung + Reisekostenzuschuss für ein Studiensemester an europäischen Partneruniversitäten.'],
        ['D', 'Sommerakademie Empirische Sozialforschung', 'Zweiwöchiger Intensivkurs zu qualitativen Interviews und Statistik-Software R (inkl. ECTS-Punkte).'],
        ['E', 'Hochschuldidaktik-Zertifikat für Lehrende', 'Modulare Weiterbildung für wissenschaftliche Mitarbeitende zu aktivierender Lehre und Prüfungsformaten.'],
        ['F', 'Forschungsethik & Open Data Seminar', 'Online-Kurs zu reproduzierbarer Forschung, Datenmanagementplänen und Open-Access-Publikationen.'],
        ['G', 'Mentoring „First Generation Academics“', 'Begleitung von Erstakademikerinnen durch erfahrene Mentorinnen aus Wissenschaft und Wirtschaft.'],
        ['H', 'Berufsbegleitender MBA Gesundheitsmanagement', '4 Semester, Wochenend-Präsenzblöcke + E-Learning. Zugang auch mit Berufserfahrung möglich.'],
        ['I', 'Bibliotheks-Workshop Literaturrecherche', 'Effiziente Nutzung von Fachdatenbanken und Citavi/Zotero. Dienstag 14 Uhr, ohne Anmeldung.'],
        ['J', 'Wissenschafts-Slam „Forschung auf die Bühne“', 'Junge Forschende präsentieren ihr Projekt in 10 Minuten pointiert vor großem Publikum – Bewerbung offen!'],
        ['K', 'Kinderbetreuung auf dem Campus', 'Flexible Kurzzeitbetreuung während Prüfungen und Abendseminaren für Kinder von Studierenden (1–6 Jahre).'],
        ['L', 'Sprachenzentrum Fachkurs C1 Hochschule', 'Gezielte Vorbereitung auf telc C1 Hochschule: Hörverstehen Vorlesung, wissenschaftliches Erörtern & Debatte.'],
      ],
      situations: [
        ['Salma schreibt ihre Masterarbeit auf Deutsch als Zweitsprache und sucht kostenlose Hilfe bei Stil und Zitierweise.', 'B', ['L', 'I', 'x'], 'Anzeige B bietet kostenlose Einzel-Schreibberatung für internationale Masterstudierende.', 'الإعلان B استشارة كتابة أكاديمية مجانية لطلاب الماجستير الدوليين.'],
        ['Ein Promovend möchte im Sommer zwei Wochen lang intensiv die Statistik-Software R mit ECTS-Nachweis erlernen.', 'D', ['F', 'I', 'x'], 'Anzeige D ist die Sommerakademie für empirische Forschung und Statistik-Software R inkl. ECTS.', 'الإعلان D أكاديمية صيفية للبحث التجريبي وبرنامج الإحصاء R مع نقاط ECTS.'],
        ['Eine Pflegeleiterin möchte neben dem Beruf am Wochenende einen Master in Gesundheitsmanagement absolvieren.', 'H', ['A', 'E', 'x'], 'Anzeige H bietet einen berufsbegleitenden MBA Gesundheitsmanagement an Wochenenden.', 'الإعلان H ماجستير إدارة صحية بدوام جزئي في عطلات نهاية الأسبوع.'],
        ['Nour ist die Erste in ihrer Familie, die studiert, und wünscht sich Orientierung durch eine erfahrene Mentorin.', 'G', ['B', 'K', 'x'], 'Anzeige G bietet gezieltes Mentoring für Erstakademikerinnen.', 'الإعلان G برنامج إرشاد مخصص للطلبة الأوائل في أسرهم بالجامعة.'],
        ['Ein Doktorand braucht für seinen Forschungsantrag Wissen über Datenmanagementpläne und Open Access.', 'F', ['D', 'I', 'x'], 'Anzeige F behandelt Datenmanagementpläne und Open-Access-Publikationen.', 'الإعلان F دورة حول خطط إدارة البيانات والنشر المفتوح.'],
        ['Eine Studentin hat eine dreijährige Tochter und sucht kurzfristige Betreuung während ihrer Abendprüfung.', 'K', ['G', 'C', 'x'], 'Anzeige K bietet flexible Kurzzeit-Kinderbetreuung auf dem Campus bei Prüfungen.', 'الإعلان K رعاية أطفال مرنة داخل الحرم الجامعي أثناء الامتحانات.'],
        ['Ein Bewerber möchte ohne Hochschulreife und ohne jede Berufserfahrung sofort eine Professur antreten.', 'x', ['A', 'E', 'H'], 'Keine Ausschreibung ermöglicht eine sofortige Professur ohne Qualifikation → x.', 'لا يوجد إعلان يتيح التعيين كأستاذ جامعي فوراً دون مؤهلات ← x.'],
        ['Tarik möchte im Herbst an einer deutschen Universität studieren und braucht gezieltes Training für telc C1 Hochschule.', 'L', ['B', 'C', 'x'], 'Anzeige L bereitet gezielt auf telc C1 Hochschule vor.', 'الإعلان L دورة تحضيرية مخصصة لامتحان telc C1 Hochschule.'],
        ['Eine wissenschaftliche Mitarbeiterin hält erstmals Seminare und möchte ihre Lehr- und Prüfungsmethoden professionalisieren.', 'E', ['J', 'F', 'x'], 'Anzeige E ist eine Weiterbildung in Hochschuldidaktik für Lehrende.', 'الإعلان E شهادة في أصول التدريس الجامعي وتنسيق الامتحانات.'],
        ['Ein junger Physiker hat Spaß daran, sein Forschungsthema unterhaltsam in zehn Minuten vor Publikum zu erklären.', 'J', ['C', 'G', 'x'], 'Anzeige J lädt junge Forschende zum 10-minütigen Wissenschafts-Slam ein.', 'الإعلان J مسابقة Science Slam لعرض الأبحاث في 10 دقائق أمام الجمهور.'],
      ],
    }),
    buildAdvTeil3({
      theme: 'Wirtschaft & Arbeitsmarkt',
      ads: [
        ['A', 'Gründerzentrum „StartRhein“', 'Kostenfreie Erstberatung zu Businessplan, Rechtsform und Förderkrediten für Technologie-Startups.'],
        ['B', 'Arbeitsrecht-Seminar für Betriebsräte', 'Aktuelle Rechtsprechung zu mobilem Arbeiten, Arbeitszeiterfassung und Mitbestimmung (3 Tage).'],
        ['C', 'Interkulturelles Führungstraining', 'Für Projektleitende internationaler Teams: Feedbackkultur, Konfliktlösung und hybride Steuerung.'],
        ['D', 'Fachkräftezuwanderung Service-Desk', 'Beratung für Arbeitgeber zu beschleunigtem Fachkräfteverfahren, Blue Card und Berufsanerkennung.'],
        ['E', 'Supply-Chain-Management Zertifikat', 'Berufsbegleitender Kurs zu resilienten Lieferketten, Risikoanalyse und nachhaltiger Beschaffung.'],
        ['F', 'Gehaltsverhandlung souverän führen', 'Abendworkshop für Berufseinsteigerinnen: Marktwert recherchieren, Argumente strukturieren (49 €).'],
        ['G', 'Genossenschafts-Forum Energie', 'Informationsabend zur Gründung lokaler Bürgerenergiegenossenschaften inkl. Praxisbeispielen.'],
        ['H', 'Finanzbuchhaltung & Controlling (DATEV)', '8-wöchige zertifizierte Qualifizierung, 100 % förderfähig über Bildungsgutschein.'],
        ['I', 'Export-Beratung Naher Osten & Nordafrika', 'Außenhandelskammer informiert über Zollvorschriften, Markteintritt und Messeförderung.'],
        ['J', 'Corporate Volunteering Netzwerk', 'Unternehmen vernetzen sich für gemeinsame soziale Projekttage mit lokalen Vereinen.'],
        ['K', 'Nachfolgebörse im Handwerk', 'Plattform vermittelt Meisterbetriebe ohne familiäre Nachfolge an qualifizierte Übernahmeinteressierte.'],
        ['L', 'Wirtschaftsmediation bei Teamkonflikten', 'Zertifizierte Mediatoren begleiten festgefahrene Konflikte in Abteilungen neutral und vertraulich.'],
      ],
      situations: [
        ['Ein mittelständisches Unternehmen möchte erstmals zwei Ingenieure aus Tunesien per Blue Card einstellen und braucht Behördenberatung.', 'D', ['I', 'B', 'x'], 'Anzeige D berät Arbeitgeber zu Fachkräfteverfahren und Blue Card.', 'الإعلان D يقدم استشارة لأصحاب العمل حول البطاقة الزرقاء واستقدام الكفاءات.'],
        ['Eine Einkaufsleiterin möchte lernen, wie sie Lieferketten krisenfester und nachhaltiger gestaltet.', 'E', ['I', 'A', 'x'], 'Anzeige E ist ein Zertifikatskurs zu resilienten Lieferketten und nachhaltiger Beschaffung.', 'الإعلان E دورة معتمدة حول مرونة سلاسل التوريد والمشتريات المستدامة.'],
        ['Ein Elektromeister möchte einen bestehenden Handwerksbetrieb übernehmen, dessen Inhaber bald in Rente geht.', 'K', ['A', 'D', 'x'], 'Anzeige K vermittelt Handwerksbetriebe an Übernahmeinteressierte.', 'الإعلان K منصة للربط بين الحرفيين الراغبين في استلام شركات قائمة.'],
        ['Eine Projektleiterin führt ein deutsch-französisch-marokkanisches Team und sucht Training zur Konfliktlösung.', 'C', ['L', 'F', 'x'], 'Anzeige C bietet interkulturelles Führungstraining für internationale Teams.', 'الإعلان C تدريب قيادي متعدد الثقافات لإدارة الفرق الدولية.'],
        ['Zwei Informatik-Absolventen wollen ein KI-Startup gründen und brauchen Hilfe beim Businessplan und Förderkrediten.', 'A', ['G', 'I', 'x'], 'Anzeige A berät Technologie-Startups kostenlos zu Businessplan und Förderkrediten.', 'الإعلان A مركز تأسيس شركات يقدم استشارة مجانية لخطة العمل والقروض الداعمة.'],
        ['Eine Arbeitsuchende mit Bildungsgutschein möchte sich in Finanzbuchhaltung mit DATEV qualifizieren.', 'H', ['F', 'B', 'x'], 'Anzeige H ist über Bildungsgutschein förderfähig und lehrt DATEV-Finanzbuchhaltung.', 'الإعلان H تأهيل معتمد في المحاسبة المالية (DATEV) بدعم قسيمة التعليم.'],
        ['Ein Investor sucht eine steuerfreie Privatinsel zum sofortigen Kauf.', 'x', ['A', 'I', 'G'], 'Keine Anzeige befasst sich mit dem Verkauf von Privatinseln → x.', 'لا يوجد إعلان يعرض بيع جزر خاصة ← x.'],
        ['Eine junge Ingenieurin steht vor ihrem ersten Jahresgespräch und möchte eine Gehaltserhöhung überzeugend verhandeln.', 'F', ['C', 'B', 'x'], 'Anzeige F trainiert gezielt souveräne Gehaltsverhandlungen.', 'الإعلان F ورشة عملية للتفاوض بثقة حول الراتب.'],
        ['Ein deutscher Maschinenbauer plant den Einstieg in den marokkanischen Markt und sucht Informationen zu Zollregeln.', 'I', ['E', 'D', 'x'], 'Anzeige I berät speziell zu Export und Zollvorschriften für Nordafrika.', 'الإعلان I استشارة تصدير وجمارك مخصصة لشمال إفريقيا والشرق الأوسط.'],
        ['In einer Verkaufsabteilung herrscht seit Monaten ein verhärteter Konflikt, der durch eine neutrale Person gelöst werden soll.', 'L', ['C', 'B', 'x'], 'Anzeige L bietet neutrale, vertrauliche Wirtschaftsmediation bei Teamkonflikten.', 'الإعلان L وساطة مهنية محايدة وسرية لحل النزاعات داخل فرق العمل.'],
      ],
    }),
    buildAdvTeil3({
      theme: 'Umwelt, Klima & Ethik',
      ads: [
        ['A', 'Weiterbildung Nachhaltigkeitsbericht (CSRD)', 'Kompaktkurs für Unternehmen zu EU-Berichtspflichten, CO2-Bilanzierung und Lieferketten-Standards.'],
        ['B', 'Ehrenamtliche Moor-Renaturierung', 'Wochenendeinsatz mit Biologinnen im Naturschutzgebiet: Gräben schließen & Lebensräume schützen. Verpflegung inkl.'],
        ['C', 'Zertifizierte Energieberatung Gebäude', 'Staatlich geförderter Sanierungsfahrplan für Altbauten, Wärmepumpen und Dämmung.'],
        ['D', 'Symposium „Klima & soziale Gerechtigkeit“', 'Öffentliche Podiumsdiskussion an der Universität über Klimageld, Mieterschutz und Mobilitätswende. Eintritt frei.'],
        ['E', 'Produktdesign für die Kreislaufwirtschaft', 'Praxisseminar für Ingenieure: Modularität, Reparierbarkeit und sortenreines Recycling von Anfang an.'],
        ['F', 'Förderprogramm Begrünte Fassaden & Dächer', 'Die Stadt erstattet Hauseigentümern bis zu 50 % der Kosten für Dachbegrünung und Entsiegelung.'],
        ['G', 'Ethik-Kolloquium Medizin & Technik', 'Akademische Vortragsreihe zu KI-Diagnostik, Patientenautonomie und Datenschutz – auch per Livestream.'],
        ['H', 'Fachmesse Wasserstoff & Speichertechnik', 'Aussteller aus Industrie und Forschung zeigen Elektrolyseure, Brennstoffzellen und Netzintegration.'],
        ['I', 'Umweltrecht-Update für Kommunen', 'Online-Fortbildung zu Naturschutzauflagen, Genehmigungsverfahren und Starkregenvorsorge.'],
        ['J', 'Solidarische Landwirtschaft „Grünfeld“', 'Werde Ernte-Teilhaber: Finanziere den Bio-Hof mit und erhalte wöchentlich frische regionale Ernte.'],
        ['K', 'Bürgerlabor Stadtklima', 'Leihe kostenlos mobile Temperatursensoren aus und hilf Forschenden, Hitzeinseln im Viertel zu kartieren.'],
        ['L', 'Nachhaltige Geldanlage Verbrauchercheck', 'Unabhängige Beratung zu grünen Fonds, Vermeidung von Greenwashing und transparenten Siegeln.'],
      ],
      situations: [
        ['Ein Industrie-Designer möchte lernen, Haushaltsgeräte so zu konstruieren, dass Ersatzteile leicht tauschbar sind.', 'E', ['A', 'H', 'x'], 'Anzeige E schult modulares, reparierbares Produktdesign für die Kreislaufwirtschaft.', 'الإعلان E ندوة للمهندسين حول تصميم منتجات قابلة للإصلاح وإعادة التدوير.'],
        ['Eine mittelständische Firma muss erstmals einen offiziellen EU-Nachhaltigkeitsbericht mit CO2-Bilanz erstellen.', 'A', ['I', 'L', 'x'], 'Anzeige A bereitet gezielt auf CSRD-Berichtspflichten und CO2-Bilanzierung vor.', 'الإعلان A دورة حول تقارير الاستدامة الأوروبية (CSRD) وحساب البصمة الكربونية.'],
        ['Eigentümer eines Mietshauses möchten ihren Hof entsiegeln und das Dach begrünen und suchen städtische Zuschüsse.', 'F', ['C', 'K', 'x'], 'Anzeige F beschreibt das städtische Förderprogramm mit bis zu 50 % Kostenerstattung.', 'الإعلان F برنامج دعم بلدي يغطي حتى 50% من تكلفة تخضير الأسطح.'],
        ['Ein Medizinstudent möchte online Vorträge über ethische Grenzen von KI-Diagnosesystemen verfolgen.', 'G', ['D', 'A', 'x'], 'Anzeige G bietet eine Vortragsreihe zu KI-Diagnostik und Ethik auch im Livestream.', 'الإعلان G سلسلة محاضرات أخلاقية حول تشخيص الذكاء الاصطناعي متاحة ببث مباشر.'],
        ['Eine engagierte Bürgerin möchte am Wochenende praktisch bei der Wiedervernässung eines Moores mithelfen.', 'B', ['J', 'K', 'x'], 'Anzeige B sucht Ehrenamtliche für praktische Moor-Renaturierung am Wochenende.', 'الإعلان B عمل تطوعي عملي في نهاية الأسبوع لإعادة تأهيل المستنقعات.'],
        ['Ein Verfahrensingenieur möchte aktuelle Elektrolyseure für grünen Wasserstoff auf einer Fachmesse vergleichen.', 'H', ['E', 'C', 'x'], 'Anzeige H ist die Fachmesse für Wasserstoff, Elektrolyseure und Speichertechnik.', 'الإعلان H معرض متخصص لتقنيات الهيدروجين وأجهزة التحليل الكهربائي.'],
        ['Ein Sammler sucht ein antikes Segelschiff aus dem 17. Jahrhundert zur sofortigen Auktion.', 'x', ['H', 'L', 'F'], 'Keine Ausschreibung betrifft historische Schiffauktionen → x.', 'لا يوجد أي إعلان يتعلق بمزادات السفن التاريخية ← x.'],
        ['Eine Anlegerin möchte prüfen lassen, ob ihre nachhaltigen Fonds wirklich frei von Greenwashing sind.', 'L', ['A', 'D', 'x'], 'Anzeige L bietet eine unabhängige Prüfung gegen Greenwashing bei Geldanlagen.', 'الإعلان L استشارة مستقلة للتحقق من الصناديق الخضراء وتجنب الغسل الأخضر.'],
        ['Studierende möchten kostenlos an einer universitären Debatte über das Klimageld teilnehmen.', 'D', ['G', 'K', 'x'], 'Anzeige D ist das öffentliche, kostenfreie Symposium zu Klima & sozialer Gerechtigkeit.', 'الإعلان D ندوة جامعية مجانية حول العدالة الاجتماعية والمناخ.'],
        ['Ein Anwohner möchte mit Leihsensoren aktiv bei der wissenschaftlichen Erfassung städtischer Hitzeinseln helfen.', 'K', ['F', 'B', 'x'], 'Anzeige K verleiht kostenlos Temperatursensoren zur Kartierung von Hitzeinseln.', 'الإعلان K مشروع علمي مواطني يعير مستشعرات حرارة مجاناً لرصد الجزر الحرارية.'],
      ],
    }),
  ],
};

/* ============================================================================
 * 2. SPRACHBAUSTEINE TEIL 1 (10 GAPS a/b/c) & TEIL 2 (10 GAPS + WORTKASTEN a–o)
 * ============================================================================ */

export const ADV_SPRACHBAUSTEINE_SETS: Record<LiveSprachbausteinePart, readonly TelcSprachbausteineSet[]> = {
  teil1: [
    buildAdvSb1(
      'Medien & Digitalisierung',
      'Fachtext: Vertrauen in digitale Informationssysteme',
      `Die rasante Verbreitung generativer Sprach- und Bildmodelle wirft tiefgreifende Fragen auf, [1] Beantwortung weit über rein technische Aspekte hinausreicht. [2] diese Werkzeuge Routineaufgaben im Büroalltag erheblich beschleunigen, bergen ungeprüfte Ergebnisse erhebliche Risiken für Journalismus, Wissenschaft und Verwaltung.

Fachleute betonen daher, man [3] automatisierte Ausgaben niemals ungefiltert übernehmen. Entscheidend sei [4], transparente Prüfprozesse zu etablieren, anhand [5] sich die Herkunft einer Quelle zweifelsfrei nachvollziehen lässt. Gerade die noch zu [6] europäischen Qualitätsstandards könnten hier als weltweites Vorbild dienen.

[7] der berechtigten Skepsis warnen Bildungsexperten vor pauschalen Verboten an Hochschulen. Sinnvoller [8] es, Studierende systematisch darin zu schulen, Argumente kritisch zu hinterfragen. Nur [9] digitale Kompetenz mit menschlicher Urteilskraft verbunden wird, lässt sich das Potenzial neuer Technologien verantwortungsvoll [10].`,
      [
        ['Ergänze Lücke [1]: Fragen, [1] Beantwortung weit hinausreicht.', 'deren', 'dessen', 'die', 'a', 'Genitiv-Relativpronomen im Plural („die Fragen“) → deren Beantwortung.', 'اسم الموصول في حالة المضاف إليه للجمع هو deren.'],
        ['Ergänze Lücke [2]: [2] diese Werkzeuge Routineaufgaben beschleunigen, bergen sie Risiken.', 'Wenngleich', 'Zumal', 'Insofern', 'a', 'Gehobene konzessive Konjunktion (= obwohl) → Wenngleich.', 'أداة ربط راقية للتناقض (على الرغم من أن) هي Wenngleich.'],
        ['Ergänze Lücke [3]: Fachleute betonen, man [3] Ausgaben niemals ungefiltert übernehmen.', 'dürfe', 'darf worden', 'dürften', 'a', 'Indirekte Rede (Konjunktiv I, 3. Person Singular zu „man“) → dürfe.', 'في الكلام المنقول مع الضمير man نستخدم Konjunktiv I فتصبح dürfe.'],
        ['Ergänze Lücke [4]: Entscheidend sei [4], transparente Prüfprozesse zu etablieren.', 'es', 'das', 'sie', 'a', 'Korrelat „es“ verweist auf den nachfolgenden Infinitivsatz („zu etablieren“).', 'الضمير التمهيدي es يشير إلى الجملة المصدرية اللاحقة.'],
        ['Ergänze Lücke [5]: ... Prüfprozesse, anhand [5] sich die Herkunft nachvollziehen lässt.', 'derer', 'dessen', 'denen', 'a', 'Präposition „anhand“ + Genitiv Plural des Relativpronomens → anhand derer.', 'حرف الجر anhand يتطلب Genitiv ومع اسم الموصول في الجمع يصبح derer.'],
        ['Ergänze Lücke [6]: die noch zu [6] europäischen Qualitätsstandards ...', 'entwickelnden', 'entwickelten', 'entwickelnde', 'a', 'Gerundiv („zu + Partizip I“ im Plural nach „die“) → die noch zu entwickelnden Standards.', 'تركيب Gerundiv (zu + Partizip I) للجمع بعد أداة التعريف يأخذ النهاية -en.'],
        ['Ergänze Lücke [7]: [7] der berechtigten Skepsis warnen Experten vor Verboten.', 'Ungeachtet', 'Mangels', 'Zwecks', 'a', 'Gehobene konzessive Genitivpräposition (= trotz) → Ungeachtet.', 'حرف الجر الرسمي للتناقض (بغض النظر عن) هو Ungeachtet.'],
        ['Ergänze Lücke [8]: Sinnvoller [8] es, Studierende zu schulen.', 'wäre', 'ist geworden', 'habe', 'a', 'Höflich-abwägende Empfehlung im Konjunktiv II → Sinnvoller wäre es.', 'للتوصية العلمية المتزنة نستخدم صيغة Konjunktiv II وهي wäre.'],
        ['Ergänze Lücke [9]: Nur [9] digitale Kompetenz verbunden wird, ...', 'sofern', 'obgleich', 'indessen', 'a', 'Gehobene Konditionalkonjunktion (= wenn / unter der Bedingung, dass) → sofern.', 'أداة الشرط الرسمية بمعنى (شريطة أن) هي sofern.'],
        ['Ergänze Lücke [10]: ... lässt sich das Potenzial verantwortungsvoll [10].', 'ausschöpfen', 'ausgeschöpft', 'auszuschöpfen', 'a', 'Passiversatz „sich lassen + reiner Infinitiv“ (ohne „zu“) → ausschöpfen.', 'تركيب sich lassen يتبعه دائماً المصدر المجرد بدون zu.'],
      ]
    ),
    buildAdvSb1(
      'Wissenschaft & Bildung',
      'Hochschulpolitik: Internationalisierung der Forschung',
      `Seit Jahrzehnten lebt die Wissenschaft vom grenzüberschreitenden Austausch, [1] ohne internationale Kooperationen kaum noch bahnbrechende Erkenntnisse entstehen. Universitäten, [2] ein attraktives Umfeld für Gastforschende schaffen, profitieren langfristig von neuen methodischen Impulsen.

Allerdings beklagen zahlreiche Institute, [3] bürokratische Hürden bei Visa und Forschungsförderung vielversprechende Projekte unnötig verzögerten. Eine kürzlich [4] Umfrage unter 400 Arbeitsgruppen zeigt, dass einheitliche digitale Antragsverfahren die Effizienz deutlich steigern [5].

Darüber hinaus gilt es, den wissenschaftlichen Nachwuchs besser [6]. Befristete Kurzzeitverträge führen häufig [7], dass hochqualifizierte Forschende die Universität verlassen. [8] die Rahmenbedingungen nicht nachhaltig verbessert werden, droht ein spürbarer Verlust an Innovationskraft. Es bleibt mithin zu hoffen, dass die angekündigten Reformen rasch [9] die Praxis umgesetzt [10].`,
      [
        ['Ergänze Lücke [1]: ... Austausch, [1] ohne Kooperationen kaum Erkenntnisse entstehen.', 'zumal', 'obwohl', 'damit', 'a', 'Verstärkende Kausalkonjunktion (= besonders weil) → zumal.', 'أداة الربط السببية المعززة (لا سيما وأن) هي zumal.'],
        ['Ergänze Lücke [2]: Universitäten, [2] ein attraktives Umfeld schaffen, ...', 'die', 'deren', 'denen', 'a', 'Relativpronomen Nominativ Plural („die Universitäten“) → die.', 'اسم الموصول للجمع في حالة الرفع هو die.'],
        ['Ergänze Lücke [3]: ... beklagen Institute, [3] Hürden Projekte verzögerten.', 'dass', 'ob', 'als', 'a', 'Inhaltssatz nach dem Verb „beklagen“ → dass.', 'بعد الفعل beklagen نستخدم جملة محتوى تبدأ بـ dass.'],
        ['Ergänze Lücke [4]: Eine kürzlich [4] Umfrage zeigt ...', 'durchgeführte', 'durchführende', 'durchgeführten', 'a', 'Abgeschlossene passive Handlung als Attribut (feminin Nominativ nach „eine“) → durchgeführte.', 'الاستطلاع أُجري بالفعل (مبني للمجهول ومنتهٍ) فيأخذ Partizip II بنهاية -e.'],
        ['Ergänze Lücke [5]: ... die Effizienz deutlich steigern [5].', 'könnten', 'konnten worden', 'gekonnt', 'a', 'Konjunktiv II für potenzielle Wirkung im Plural → könnten.', 'صيغة الاحتمال المهذبة في الجمع هي könnten.'],
        ['Ergänze Lücke [6]: ... gilt es, den Nachwuchs besser [6].', 'abzusichern', 'zu absichern', 'abgesichert', 'a', 'Trennbares Verb „absichern“ nach „es gilt + zu + Infinitiv“ → abzusichern.', 'الفعل المنفصل absichern توضع zu في وسطه: abzusichern.'],
        ['Ergänze Lücke [7]: ... führen häufig [7], dass Forschende die Uni verlassen.', 'dazu', 'dafür', 'darüber', 'a', 'Feste Verbindung: führen zu → Pronominaladverb „dazu“ vor „dass“.', 'الفعل führen يرتبط بـ zu، ومع جملة dass نستخدم dazu.'],
        ['Ergänze Lücke [8]: [8] die Rahmenbedingungen nicht verbessert werden, droht Verlust.', 'Sofern', 'Obwohl', 'Indem', 'a', 'Bedingungssatz im gehobenen Stil (= wenn/falls) → Sofern.', 'أداة الشرط الرسمية المناسبة هنا هي Sofern.'],
        ['Ergänze Lücke [9]: ... Reformen rasch [9] die Praxis umgesetzt werden.', 'in', 'auf', 'an', 'a', 'Feste Wendung: etwas in die Praxis umsetzen.', 'التعبير الاصطلاحي الثابت هو in die Praxis umsetzen (تطبيق في الواقع العملي).'],
        ['Ergänze Lücke [10]: ... rasch in die Praxis umgesetzt [10].', 'werden', 'sind worden', 'haben', 'a', 'Vorgangspassiv Präsens im Nebensatz (Plural „die Reformen“) → umgesetzt werden.', 'المبني للمجهول في المضارع مع الجمع يُبنى بالفعل المساعد werden.'],
      ]
    ),
    buildAdvSb1(
      'Wirtschaft & Arbeitsmarkt',
      'Arbeitsmarktbericht: Fachkräftesicherung im Mittelstand',
      `Angesichts der alternden Erwerbsbevölkerung stehen mittelständische Betriebe vor einem tiefgreifenden Wandel. Während früher häufig hunderte Bewerbungen auf eine einzige Stelle eingingen, müssen Unternehmen heute aktiv um Talente [1].

Eine zentrale Rolle spielt dabei die Frage, [2] flexible Arbeitszeitmodelle und Weiterbildungsangebote die Attraktivität steigern. Studien belegen, dass Beschäftigte nicht ausschließlich aufgrund [3] Gehalts entscheiden, [4] vor allem eine wertschätzende Führungskultur erwarten.

Zudem erweist es sich als unverzichtbar, ausländische Abschlüsse zügiger anzuerkennen, [5] qualifizierte Zuwanderinnen zeitnah ihrer Ausbildung entsprechend tätig werden können. [6] mangelnder Sprachförderung am Arbeitsplatz scheitert jedoch manche vielversprechende Einstellung bereits in der Probezeit.

Unternehmen, [7] diese Herausforderung strategisch annehmen und interne Patenschaften einrichten, sichern sich langfristig einen klaren Wettbewerbsvorteil. [8] früher ein Betrieb in Weiterbildung investiert, [9] widerstandsfähiger bleibt er in Zeiten wirtschaftlicher [10].`,
      [
        ['Ergänze Lücke [1]: ... müssen Unternehmen aktiv um Talente [1].', 'werben', 'geworben', 'zu werben', 'a', 'Nach dem Modalverb „müssen“ steht der reine Infinitiv → werben.', 'بعد الفعل الناقص müssen يأتي المصدر المجرد werben.'],
        ['Ergänze Lücke [2]: ... die Frage, [2] flexible Modelle die Attraktivität steigern.', 'inwieweit', 'obgleich', 'während', 'a', 'Gehobenes Fragewort für indirekte Fragen nach dem Ausmaß → inwieweit.', 'أداة الاستفهام الأكاديمية عن المدى هي inwieweit.'],
        ['Ergänze Lücke [3]: ... nicht ausschließlich aufgrund [3] Gehalts entscheiden.', 'des', 'dem', 'den', 'a', '„aufgrund“ + Genitiv neutral („das Gehalt“) → aufgrund des Gehalts.', 'حرف الجر aufgrund يتطلب Genitiv ومع المحايد يصبح des.'],
        ['Ergänze Lücke [4]: ... nicht ausschließlich …, [4] vor allem eine Führungskultur.', 'sondern', 'aber', 'denn', 'a', 'Zweiteiliger Konnektor nach Negation: nicht (nur) …, sondern (vor allem) …', 'بعد النفي بـ nicht نستخدم sondern لتقديم البديل الصحيح.'],
        ['Ergänze Lücke [5]: ... anzuerkennen, [5] Zuwanderinnen tätig werden können.', 'damit', 'um', 'obwohl', 'a', 'Finalsatz mit eigenem Subjekt und konjugiertem Verb am Ende → damit.', 'جملة غاية بفاعل مستقل وفعل في النهاية تتطلب damit.'],
        ['Ergänze Lücke [6]: [6] mangelnder Sprachförderung scheitert manche Einstellung.', 'Infolge', 'Trotz', 'Anstelle', 'a', 'Kausale Genitivpräposition (= als Folge von) → Infolge.', 'حرف الجر السببي الرسمي (نتيجةً لـ) هو Infolge.'],
        ['Ergänze Lücke [7]: Unternehmen, [7] diese Herausforderung annehmen ...', 'welche', 'deren', 'denen', 'a', 'Relativpronomen Nominativ Plural („Unternehmen“) → welche / die.', 'اسم الموصول في حالة الرفع للجمع هو welche.'],
        ['Ergänze Lücke [8]: [8] früher ein Betrieb investiert, ...', 'Je', 'Umso', 'Als', 'a', 'Zweiteiliger proportionaler Konnektor: Je + Komparativ …, desto + Komparativ.', 'التركيب المزدوج للمقارنة الطردية يبدأ دائماً بـ Je.'],
        ['Ergänze Lücke [9]: ... [9] widerstandsfähiger bleibt er ...', 'desto', 'als', 'wie', 'a', 'Zweiter Teil von „je … desto …“ → desto widerstandsfähiger.', 'الجزء الثاني من التركيب المزدوج هو desto.'],
        ['Ergänze Lücke [10]: ... in Zeiten wirtschaftlicher [10].', 'Unsicherheit', 'unsicher', 'unsicherer', 'a', 'Nach Genitivattribut „wirtschaftlicher“ (feminin) steht das Nomen „Unsicherheit“.', 'بعد الصفة المجرورة في المضاف إليه نحتاج الاسم Unsicherheit.'],
      ]
    ),
    buildAdvSb1(
      'Umwelt, Klima & Ethik',
      'Kommentar: Verantwortung gegenüber künftigen Generationen',
      `Kaum eine ethische Debatte prägt unsere Gegenwart so nachhaltig wie die Frage, [1] Pflichten wir gegenüber kommenden Generationen tragen. Lange Zeit folgte das wirtschaftliche Handeln der Annahme, natürliche Ressourcen [2] nahezu unbegrenzt verfügbar.

Inzwischen belegen klimawissenschaftliche Daten unmissverständlich, dass jeder Aufschub wirksamer Maßnahmen die Folgekosten vervielfacht. Dennoch lässt sich beobachten, [3] schwer gesellschaftliche Mehrheiten für kurzfristige Einschränkungen zu gewinnen sind.

Verfassungsgerichte haben in wegweisenden Urteilen klargestellt, dass Freiheitsrechte nicht einseitig auf Kosten der Zukunft [4] werden dürfen. [5] die Energiewende technologisch machbar erscheint, erfordert sie erhebliche Investitionen in Netze, Speicher und öffentlichen Verkehr.

Philosophinnen regen daher an, Nachhaltigkeit nicht allein als Verzicht zu deuten, [6] als Chance für höhere Lebensqualität – etwa durch saubere Luft und ruhigere Städte. Nur [7] Politik, Wirtschaft und Zivilgesellschaft verlässlich zusammenwirken, [8] sich ehrgeizige Klimaziele tatsächlich erreichen. [9] aller berechtigten Zielkonflikte bleibt das Nichthandeln die mit Abstand [10] Option.`,
      [
        ['Ergänze Lücke [1]: ... die Frage, [1] Pflichten wir tragen.', 'welche', 'was', 'wer', 'a', 'Interrogativpronomen vor dem Nomen „Pflichten“ (Plural) → welche Pflichten.', 'أداة الاستفهام أمام الاسم الجمع (الواجبات) هي welche.'],
        ['Ergänze Lücke [2]: ... der Annahme, natürliche Ressourcen [2] unbegrenzt verfügbar.', 'seien', 'sind worden', 'wären gewesen', 'a', 'Indirekte Rede / Annahme im Konjunktiv I Plural von „sein“ → seien.', 'في الكلام المنقول مع الجمع من الفعل sein نستخدم seien.'],
        ['Ergänze Lücke [3]: ... lässt sich beobachten, [3] schwer Mehrheiten zu gewinnen sind.', 'wie', 'dass', 'ob', 'a', 'Gradangabe vor Adjektiv („schwer“) → wie schwer.', 'قبل الصفة لتحديد الدرجة (مدى صعوبة) نستخدم wie.'],
        ['Ergänze Lücke [4]: ... nicht einseitig auf Kosten der Zukunft [4] werden dürfen.', 'verbraucht', 'verbrauchen', 'verbrauchend', 'a', 'Passiv mit Modalverb: Partizip II + werden + dürfen → verbraucht werden dürfen.', 'المبني للمجهول مع الفعل الناقص يتطلب التصريف الثالث verbraucht.'],
        ['Ergänze Lücke [5]: [5] die Energiewende machbar erscheint, erfordert sie Investitionen.', 'Obgleich', 'Weil', 'Sodass', 'a', 'Gehobene konzessive Konjunktion (= obwohl) → Obgleich.', 'أداة التناقض الأكاديمية بمعنى (رغم أن) هي Obgleich.'],
        ['Ergänze Lücke [6]: ... nicht allein als Verzicht, [6] als Chance.', 'sondern', 'jedoch', 'während', 'a', 'Kontrast nach „nicht allein …“ → sondern (als Chance).', 'بعد النفي الجزئي بـ nicht allein نستخدم sondern.'],
        ['Ergänze Lücke [7]: Nur [7] Politik, Wirtschaft und Zivilgesellschaft zusammenwirken, ...', 'wenn', 'ob', 'als', 'a', 'Bedingungssatz: Nur wenn …, lassen sich …', 'للتعبير عن الشرط الحصري نستخدم Nur wenn.'],
        ['Ergänze Lücke [8]: ... [8] sich ehrgeizige Klimaziele tatsächlich erreichen.', 'lassen', 'lässt', 'gelassen', 'a', 'Subjekt im Plural („ehrgeizige Klimaziele“) → lassen sich erreichen.', 'الفاعل في الجمع (الأهداف المناخية)، لذا يُصرّف الفعل lassen في الجمع.'],
        ['Ergänze Lücke [9]: [9] aller berechtigten Zielkonflikte bleibt Nichthandeln teuer.', 'Trotz', 'Wegen', 'Zwecks', 'a', 'Konzessive Genitivpräposition vor „aller Zielkonflikte“ → Trotz.', 'حرف الجر الدال على التناقض (رغم كل تضارب الأهداف) هو Trotz.'],
        ['Ergänze Lücke [10]: ... die mit Abstand [10] Option.', 'kostspieligste', 'kostspielig', 'kostspieligere', 'a', 'Nach „die mit Abstand …“ steht der Superlativ feminin Nominativ → kostspieligste.', 'بعد التعبير die mit Abstand نستخدم صيغة التفضيل العليا kostspieligste.'],
      ]
    ),
  ],

  teil2: [
    buildAdvSb2({
      theme: 'Medien & Digitalisierung',
      textTitle: 'Akademischer Fachtext: Digitale Souveränität öffentlicher Institutionen',
      clozeText: `In der öffentlichen Verwaltung wächst das Bewusstsein dafür, dass die Abhängigkeit von einzelnen Softwareanbietern erhebliche strategische Risiken in sich [1]. Kommt es zu unerwarteten Lizenzänderungen oder Sicherheitslücken, [2] Behörden häufig vor dem Problem, kurzfristig keine gleichwertige Alternative einsetzen zu können.

Vor diesem [3] plädieren IT-Sicherheitsräte dafür, offene Schnittstellen und quelloffene Systeme [4] zu fördern. Ein solcher Ansatz erhöht nicht allein die [5] sensibler Bürgerdaten, sondern ermöglicht es zudem, digitale Dienste flexibel an gesetzliche Vorgaben [6].

Zwar ist der Umstieg anfänglich mit spürbarem Schulungsaufwand [7], doch zeigen Pilotprojekte in mehreren Bundesländern, dass sich die Investition mittel- bis langfristig [8]. Entscheidend für das Gelingen bleibt, dass die Mitarbeitenden frühzeitig in den Entwicklungsprozess [9] werden, sodass praxistaugliche Werkzeuge statt bloßer theoretischer Konzepte [10].`,
      words: [
        'birgt', 'stehen', 'Hintergrund', 'systematisch', 'Sicherheit',
        'anzupassen', 'verbunden', 'auszahlt', 'eingebunden', 'entstehen',
        'verhindert', 'zufällig', 'trennen', 'gescheitert', 'Verlust',
      ],
      gaps: [
        ['a', ['k', 'b', 'j'], 'Gehobene Wendung: Risiken in sich bergen → birgt.', 'التعبير الأكاديمي الصحيح هو Risiken in sich bergen (ينطوي على مخاطر).'],
        ['b', ['a', 'k', 'm'], 'Feste Wendung: vor einem Problem stehen (Plural: Behörden stehen).', 'التعبير الثابت هو vor einem Problem stehen (يواجه مشكلة).'],
        ['c', ['o', 'e', 'n'], 'Akademischer Textverknüpfer: Vor diesem Hintergrund …', 'التعبير الأكاديمي الشائع بمعنى (في ظل هذه الخلفية) هو Vor diesem Hintergrund.'],
        ['d', ['l', 'g', 'n'], 'Adverb: offene Systeme „systematisch“ fördern.', 'الظرف المناسب للتشجيع المنهجي هو systematisch.'],
        ['e', ['o', 'c', 'l'], 'Die „Sicherheit“ sensibler Bürgerdaten erhöhen.', 'الاسم المناسب لحماية بيانات المواطنين هو Sicherheit.'],
        ['f', ['m', 'a', 'j'], 'Trennbares Verb „anpassen“ + „zu“ → anzupassen.', 'الفعل المنفصل anpassen مع zu يصبح anzupassen (مواءمة/تكييف).'],
        ['g', ['n', 'i', 'k'], 'Feste Wendung: mit Aufwand verbunden sein.', 'التعبير الرسمي هو mit Aufwand verbunden sein (مرتبط بجهد).'],
        ['h', ['k', 'a', 'n'], 'Feste Wendung: eine Investition zahlt sich aus → auszahlt.', 'التعبير الصحيح هو sich auszahlen (يؤتي ثماره/يجني عائده).'],
        ['i', ['g', 'n', 'm'], 'Passiv: Mitarbeitende werden frühzeitig „eingebunden“.', 'التصريف الثالث المناسب لإشراك الموظفين مبكراً هو eingebunden.'],
        ['j', ['b', 'm', 'k'], 'Subjekt Plural („Werkzeuge“): praxistaugliche Werkzeuge „entstehen“.', 'الفعل المناسب لنشوء أدوات عملية هو entstehen.'],
      ],
    }),
    buildAdvSb2({
      theme: 'Wissenschaft & Bildung',
      textTitle: 'Studienbericht: Qualitätssicherung im wissenschaftlichen Publizieren',
      clozeText: `Die Zahl wissenschaftlicher Publikationen hat in den vergangenen zwanzig Jahren drastisch [1]. Während diese Dynamik einerseits den globalen Wissenszuwachs widerspiegelt, [2] sie das traditionelle Begutachtungsverfahren („Peer Review“) zunehmend an seine Belastungsgrenzen.

Immer häufiger klagen etablierte Fachzeitschriften darüber, kaum noch genügend unabhängige Gutachterinnen [3] zu können. Um die wissenschaftliche Glaubwürdigkeit langfristig zu [4], diskutieren Forschungsgesellschaften über neue Anreizsysteme, die sorgfältige Begutachtungen ausdrücklich als akademische Leistung [5].

Gleichzeitig gewinnen transparente Datenarchive an [6]: Wenn Messreihen und Auswertungscode offen zugänglich sind, lassen sich fehlerhafte Berechnungen rascher [7] und korrigieren. Eine moderne Forschungskultur sollte daher Qualität konsequent über bloße [8] stellen. Nur wenn wissenschaftliche Integrität institutionell [9] wird, bleibt das gesellschaftliche Vertrauen in Forschungsergebnisse dauerhaft [10].`,
      words: [
        'zugenommen', 'bringt', 'gewinnen', 'wahren', 'anerkennen',
        'Bedeutung', 'aufdecken', 'Quantität', 'gestärkt', 'erhalten',
        'abgelehnt', 'verweigern', 'Zufall', 'ignoriert', 'verbieten',
      ],
      gaps: [
        ['a', ['k', 'i', 'n'], 'Perfekt von „zunehmen“ (= ansteigen): hat drastisch zugenommen.', 'الفعل المناسب للزيادة الكبيرة في عدد الأبحاث هو zugenommen.'],
        ['b', ['c', 'd', 'l'], 'Feste Wendung: etwas an seine Grenzen bringen → bringt.', 'التعبير الاصطلاحي هو an seine Grenzen bringen (يصل به إلى أقصى حدوده).'],
        ['c', ['l', 'o', 'd'], 'Fachleute/Gutachterinnen „gewinnen“ (= für eine Aufgabe finden).', 'الفعل المناسب لاستقطاب محكّمين مستقلين هو gewinnen.'],
        ['d', ['o', 'l', 'c'], 'Gehobene Kollokation: Glaubwürdigkeit „wahren“ (= bewahren).', 'التلازم اللفظي الراقي هو Glaubwürdigkeit wahren (الحفاظ على المصداقية).'],
        ['e', ['l', 'o', 'n'], 'Leistungen offiziell „anerkennen“.', 'الفعل المناسب للاعتراف الرسمي بالإنجاز الأكاديمي هو anerkennen.'],
        ['f', ['m', 'h', 'k'], 'Funktionsverbgefüge: an Bedeutung gewinnen.', 'التعبير الاصطلاحي الثابت هو an Bedeutung gewinnen (يكتسب أهمية).'],
        ['g', ['o', 'l', 'e'], 'Fehler oder Mängel „aufdecken“ (= sichtbar machen).', 'الفعل المناسب لكشف الأخطاء الحسابية هو aufdecken.'],
        ['h', ['m', 'f', 'c'], 'Kontrastpaar: Qualität über bloße „Quantität“ stellen.', 'التقابل العلمي المعروف هو Qualität مقابل Quantität (النوعية مقابل الكمية).'],
        ['i', ['n', 'k', 'a'], 'Passiv: Integrität wird institutionell „gestärkt“.', 'التصريف الثالث المناسب لتعزيز النزاهة العلمية هو gestärkt.'],
        ['j', ['k', 'n', 'g'], 'Feste Wendung: Vertrauen bleibt dauerhaft „erhalten“.', 'التعبير الثابت هو erhalten bleiben (يبقى محفوظاً ومستمراً).'],
      ],
    }),
    buildAdvSb2({
      theme: 'Wirtschaft & Arbeitsmarkt',
      textTitle: 'Wirtschaftsanalyse: Weiterbildung als Antwort auf den Strukturwandel',
      clozeText: `Der technologische Umbruch stellt Unternehmen wie Beschäftigte vor die Aufgabe, berufliche Qualifikationen kontinuierlich zu [1]. Branchenstudien verdeutlichen, dass klassische einmalige Ausbildungsabschlüsse künftig kaum noch über ein gesamtes Erwerbsleben hinweg [2].

Besonders kleine und mittlere Betriebe stehen jedoch häufig vor der [3], Weiterbildung im laufenden Tagesgeschäft zeitlich zu organisieren. Staatliche Förderprogramme leisten hier einen wichtigen [4], indem sie Kursgebühren bezuschussen und anteilige Lohnkosten während der Qualifizierung [5].

Erfolgreiche Personalstrategien beschränken sich indessen nicht auf reine Software-Schulungen, [6] stärken gezielt kommunikative und analytische Kompetenzen. Denn je stärker Routinetätigkeiten automatisiert werden, desto wertvoller wird die menschliche Fähigkeit, komplexe Situationen flexibel zu [7]. Wer heute konsequent in seine Belegschaft [8], senkt nicht nur die Fluktuation, sondern stärkt zugleich seine eigene [9] in einem dynamischen Marktumfeld. Weiterbildung erweist sich somit als unverzichtbare [10] in die Zukunft.`,
      words: [
        'aktualisieren', 'ausreichen', 'Herausforderung', 'Beitrag', 'übernehmen',
        'sondern', 'bewerten', 'investiert', 'Wettbewerbsfähigkeit', 'Investition',
        'verlieren', 'obwohl', 'ablehnen', 'Zufall', 'kündigen',
      ],
      gaps: [
        ['a', ['k', 'm', 'o'], 'Qualifikationen kontinuierlich „aktualisieren“ (= auf dem neuesten Stand halten).', 'الفعل المناسب لتحديث المؤهلات المهنية باستمرار هو aktualisieren.'],
        ['b', ['k', 'm', 'g'], 'Abschlüsse „reichen“ kaum noch „aus“ → ausreichen.', 'الفعل المناسب لـ (لا تكفي وحدها) هو ausreichen.'],
        ['c', ['n', 'd', 'j'], 'Feste Wendung: vor der Herausforderung stehen.', 'التعبير الرسمي هو vor der Herausforderung stehen (يواجه التحدي).'],
        ['d', ['n', 'c', 'i'], 'Funktionsverbgefüge: einen wichtigen Beitrag leisten.', 'التعبير الاصطلاحي الثابت هو einen Beitrag leisten (يسهم مساهمة مهمة).'],
        ['e', ['m', 'o', 'k'], 'Feste Kollokation: Kosten „übernehmen“.', 'الفعل المناسب لتحمل التكاليف هو übernehmen.'],
        ['f', ['l', 'h', 'b'], 'Zweiteiliger Konnektor: nicht auf …, sondern …', 'بعد النفي بـ nicht نستخدم sondern.'],
        ['g', ['m', 'k', 'o'], 'Komplexe Situationen flexibel „bewerten“ (= einschätzen).', 'الفعل المناسب لتقييم المواقف المعقدة هو bewerten.'],
        ['h', ['k', 'm', 'o'], 'In die Belegschaft „investiert“ (3. Person Singular zu „wer“).', 'الفعل المناسب للاستثمار في فريق العمل هو investiert.'],
        ['i', ['n', 'd', 'c'], 'Stärkung der eigenen „Wettbewerbsfähigkeit“ am Markt.', 'الاسم المناسب للقدرة التنافسية في السوق هو Wettbewerbsfähigkeit.'],
        ['j', ['n', 'd', 'c'], 'Unverzichtbare „Investition“ in die Zukunft.', 'الاسم المناسب لاستثمار لا غنى عنه في المستقبل هو Investition.'],
      ],
    }),
    buildAdvSb2({
      theme: 'Umwelt, Klima & Ethik',
      textTitle: 'Positionspapier: Nachhaltige Stadtentwicklung im Klimawandel',
      clozeText: `Europäische Metropolen stehen unter wachsendem Handlungsdruck, ihre Infrastruktur an häufigere Hitzeperioden und Starkregenereignisse [1]. Versiegelte Verkehrsflächen verschärfen den städtischen Wärmeinseleffekt, [2] gerade ältere Menschen und Kleinkinder gesundheitlich stark belastet werden.

Moderne Masterpläne setzen deshalb auf eine enge [3] von Verkehrs-, Bau- und Umweltpolitik. Wo ehemalige Parkstreifen entsiegelt und durch schattenspendende Baumreihen [4] werden, verbessert sich das Mikroklima nachweislich binnen weniger Jahre.

Gleichzeitig warnen Stadtsoziologen davor, ökologische Aufwertungen ohne Mieterschutz [5]: Steigen die Mieten in frisch begrünten Vierteln stark an, droht eine soziale [6] einkommensschwächerer Haushalte. Nachhaltige Stadtplanung muss ökologische Wirksamkeit daher zwingend mit sozialer [7] verbinden.

Bürgerbeteiligungsverfahren tragen entscheidend dazu [8], lokale Bedürfnisse frühzeitig sichtbar zu machen und mögliche Widerstände abzubauen. Nur wenn die Bewohnerinnen und Bewohner den Wandel als [9] erleben, lassen sich ehrgeizige Klimaanpassungskonzepte dauerhaft [10].`,
      words: [
        'anzupassen', 'wodurch', 'Verzahnung', 'ersetzt', 'umzusetzen',
        'Verdrängung', 'Fairness', 'bei', 'Gewinn', 'verankern',
        'obwohl', 'zerstört', 'Verlust', 'ignorieren', 'trotzdem',
      ],
      gaps: [
        ['a', ['n', 'e', 'j'], 'Infrastruktur an den Klimawandel „anzupassen“ (trennbares Verb anpassen + zu).', 'الفعل المناسب لتكييف البنية التحتية مع تغير المناخ هو anzupassen.'],
        ['b', ['k', 'o', 'h'], 'Relativadverb für eine Folge des Hauptsatzes → wodurch.', 'أداة الربط النسبية للدلالة على النتيجة (مما يؤدي إلى) هي wodurch.'],
        ['c', ['m', 'f', 'g'], 'Enge „Verzahnung“ (= koordinierte Verbindung) verschiedener Politikfelder.', 'الاسم الأكاديمي للترابط الوثيق بين السياسات هو Verzahnung.'],
        ['d', ['l', 'a', 'n'], 'Passiv: Parkstreifen werden durch Baumreihen „ersetzt“.', 'التصريف الثالث المناسب للاستبدال في المبني للمجهول هو ersetzt.'],
        ['e', ['n', 'a', 'j'], 'Trennbares Verb „umsetzen“ + „zu“ → umzusetzen.', 'الفعل المنفصل umsetzen مع zu يصبح umzusetzen (تنفيذ).'],
        ['f', ['g', 'i', 'm'], 'Soziologischer Fachbegriff bei steigenden Mieten: soziale „Verdrängung“.', 'المصطلح الاجتماعي لإخراج ذوي الدخل المحدود بسبب ارتفاع الإيجار هو Verdrängung.'],
        ['g', ['m', 'f', 'c'], 'Ökologische Wirksamkeit mit sozialer „Fairness“ verbinden.', 'الكلمة المناسبة للعدالة والإنصاف الاجتماعي هي Fairness.'],
        ['h', ['k', 'o', 'b'], 'Trennbares Verb „beitragen zu“ → tragen … dazu bei.', 'البادئة المنفصلة للفعل beitragen (يسهم في) هي bei.'],
        ['i', ['m', 'f', 'c'], 'Den Wandel positiv als „Gewinn“ erleben.', 'الاسم المناسب لتجربة التغيير كـ (مكسب) هو Gewinn.'],
        ['j', ['n', 'l', 'e'], 'Konzepte dauerhaft „verankern“ (= fest und langfristig etablieren).', 'الفعل الراقي لترسيخ المفاهيم بشكل دائم هو verankern.'],
      ],
    }),
  ],
};

/* ============================================================================
 * 3. HÖREN TEIL 1, TEIL 2, TEIL 3 (C1 & C2 · 4 ACADEMIC SETS EACH)
 * ============================================================================ */

export const ADV_HOEREN_SETS: Record<LiveHoerenPart, readonly TelcHoerenSet[]> = {
  teil1: [
    {
      theme: 'Medien & Digitalisierung',
      audioContextDe: 'Wissenschaftsradio: Fünf kurze Expertenstatements zur Digitalisierung (Globalverstehen C1/C2).',
      transcript: [
        { speaker: 'Sprecherin 1', text: 'In unserer Klinik beschleunigen KI-gestützte Bildanalysen die Früherkennung von Tumoren erheblich – die abschließende Diagnose und Verantwortung liegen jedoch weiterhin zwingend beim ärztlichen Team.' },
        { speaker: 'Sprecher 2', text: 'Viele Jugendliche konsumieren Nachrichten fast ausschließlich über kurze Videoclips. Umso wichtiger ist es, dass öffentlich-rechtliche Redaktionen auf diesen Kanälen seriöse, quellenbasierte Formate bereitstellen.' },
        { speaker: 'Sprecherin 3', text: 'Bei der Einführung digitaler Verwaltungsakten unterschätzen Behörden oft die Schulungszeit. Die beste Software nützt wenig, wenn das Personal im Arbeitsalltag nicht ausreichend begleitet wird.' },
        { speaker: 'Sprecher 4', text: 'Verschlüsselte Messenger schützen die Privatsphäre wirksam, doch bleibt die größte Sicherheitslücke in Unternehmen nach wie vor der Faktor Mensch – etwa durch unbedachtes Anklicken gefälschter E-Mail-Anhänge.' },
        { speaker: 'Sprecherin 5', text: 'Open-Data-Portale von Städten ermöglichen es Forschenden und Start-ups, präzise Vorhersagen zu Verkehr und Luftqualität zu entwickeln, ohne personenbezogene Daten offenzulegen.' },
      ],
      questions: [
        rfQ(1, 'Laut Sprecherin 1 ersetzt die KI-Bildanalyse die endgültige ärztliche Verantwortung vollständig.', 'falsch', 'Die abschließende Diagnose und Verantwortung liegen weiterhin zwingend beim Ärzteteam.', 'المسؤولية والتشخيص النهائي يبقيان حصراً بيد الفريق الطبي.'),
        rfQ(2, 'Sprecher 2 befürwortet seriöse Nachrichtenformate auf Kurzvideo-Plattformen.', 'richtig', 'Da Jugendliche dort Nachrichten nutzen, hält er seriöse, quellenbasierte Angebote dort für wichtig.', 'يؤيد تقديم محتوى إخباري موثوق على منصات الفيديو القصير للوصول للشباب.'),
        rfQ(3, 'Sprecherin 3 sieht mangelnde Schulung als häufiges Problem bei Behörden-Software.', 'richtig', 'Sie betont, dass Software ohne Begleitung des Personals wenig nützt.', 'ترى أن نقص التدريب يحدّ من فائدة البرمجيات الإدارية.'),
        rfQ(4, 'Laut Sprecher 4 sind technische Fehler die einzige Ursache für Sicherheitslücken in Firmen.', 'falsch', 'Er nennt ausdrücklich den Faktor Mensch (z. B. gefälschte Anhänge) als größte Lücke.', 'العامل البشري (كالنقر على مرفقات مزيفة) هو الثغرة الأكبر.'),
        rfQ(5, 'Städtische Open-Data-Portale lassen sich laut Sprecherin 5 auch ohne Preisgabe privater Daten nutzen.', 'richtig', 'Verkehrs- und Luftdaten werden genutzt, ohne personenbezogene Daten offenzulegen.', 'تتيح البيانات المفتوحة تحليلات دقيقة دون كشف البيانات الشخصية.'),
      ],
    },
    {
      theme: 'Wissenschaft & Bildung',
      audioContextDe: 'Fünf Kurzstatements von Studierenden und Professoren zu moderner Hochschullehre.',
      transcript: [
        { speaker: 'Statement 1', text: 'Seit ich Vorlesungen als kurze Videos vorab ansehe und die Präsenzzeit im Hörsaal für echte Diskussionen und Fallstudien genutzt wird, verstehe ich komplexe Theorien deutlich nachhaltiger.' },
        { speaker: 'Statement 2', text: 'Reine Auswendiglern-Klausuren sind aus meiner Sicht nicht mehr zeitgemäß. Mündliche Kolloquien und praxisnahe Projektberichte zeigen viel realistischer, ob Studierende Methoden wirklich anwenden können.' },
        { speaker: 'Statement 3', text: 'Ein Auslandssemester hat mir fachlich geholfen, aber noch wichtiger war die Erfahrung, wissenschaftliche Probleme aus einer anderen kulturellen Perspektive zu betrachten.' },
        { speaker: 'Statement 4', text: 'Viele Studienanfänger scheitern nicht an mangelnder Intelligenz, sondern an fehlendem Zeitmanagement. Ein verpflichtendes Einführungsmodul zum wissenschaftlichen Arbeiten würde enorm helfen.' },
        { speaker: 'Statement 5', text: 'Kooperationen zwischen Universitäten und Industriepartnern bringen wertvolle Forschungsmittel, solange die Freiheit der Veröffentlichung vertraglich garantiert bleibt.' },
      ],
      questions: [
        rfQ(1, 'In Statement 1 wird die Kombination aus Vorab-Videos und Diskussionen im Hörsaal positiv bewertet.', 'richtig', 'Dieses Flipped-Classroom-Prinzip führt zu nachhaltigerem Verständnis.', 'يُقيّم هذا الأسلوب المدمج بشكل إيجابي لتعميق الفهم.'),
        rfQ(2, 'Statement 2 fordert mehr reine Auswendiglern-Prüfungen an Hochschulen.', 'falsch', 'Im Gegenteil: Sie werden als nicht mehr zeitgemäß bezeichnet.', 'يرى أن امتحانات الحفظ لم تعد مناسبة للعصر.'),
        rfQ(3, 'In Statement 3 war der kulturelle Perspektivwechsel beim Auslandssemester besonders prägend.', 'richtig', 'Er wird sogar als noch wichtiger als der rein fachliche Nutzen bezeichnet.', 'تغيّر المنظور الثقافي كان الأثر الأهم في الفصل الدراسي بالخارج.'),
        rfQ(4, 'Laut Statement 4 liegt Studienabbruch am Anfang meist an zu geringer Intelligenz.', 'falsch', 'Als häufige Ursache wird fehlendes Zeitmanagement genannt.', 'السبب الشائع هو نقص مهارات إدارة الوقت وليس نقص الذكاء.'),
        rfQ(5, 'Statement 5 knüpft Industriekooperationen an die Bedingung freier wissenschaftlicher Publikation.', 'richtig', 'Die Freiheit der Veröffentlichung muss vertraglich garantiert sein.', 'يشترط ضمان حرية النشر العلمي تعاقدياً عند التعاون مع الصناعة.'),
      ],
    },
    {
      theme: 'Wirtschaft & Arbeitsmarkt',
      audioContextDe: 'Fünf Kurzkommentare aus dem Wirtschaftsmagazin zu Innovation und Fachkräften.',
      transcript: [
        { speaker: 'Kommentar 1', text: 'Familiengeführte Mittelständler planen oft in Generationen statt in Quartalen – diese Langfristigkeit macht sie in Krisenzeiten erstaunlich widerstandsfähig.' },
        { speaker: 'Kommentar 2', text: 'Wenn Betriebe internationale Fachkräfte anwerben, endet die Aufgabe nicht mit der Vertragsunterschrift. Ohne Hilfe bei Wohnung, Behörden und Teamintegration wandern viele nach einem Jahr wieder ab.' },
        { speaker: 'Kommentar 3', text: 'Nachhaltiges Wirtschaften ist längst kein reines Image-Projekt mehr: Banken und Großkunden knüpfen Kredite und Aufträge zunehmend an nachweisbare Klimabilanzen.' },
        { speaker: 'Kommentar 4', text: 'Eine Fehlerkultur, in der Probleme frühzeitig offen angesprochen werden dürfen, verhindert teure Fehlentwicklungen effektiver als strenge Kontrolle von oben.' },
        { speaker: 'Kommentar 5', text: 'Trotz Fachkräftemangels bleiben ältere Bewerber über 55 oft unberücksichtigt – dabei bringen sie Erfahrung, Loyalität und wertvolles Praxiswissen in gemischte Teams ein.' },
      ],
      questions: [
        rfQ(1, 'Langfristige Planung gilt in Kommentar 1 als Stärke vieler Familienunternehmen.', 'richtig', 'Sie macht die Betriebe in Krisenzeiten widerstandsfähig.', 'التخطيط بعيد المدى يمنح الشركات العائلية قدرة عالية على الصمود.'),
        rfQ(2, 'Laut Kommentar 2 genügt ein guter Arbeitsvertrag allein, um internationale Fachkräfte langfristig zu halten.', 'falsch', 'Ohne Unterstützung bei Wohnung, Behörden und Integration wandern viele wieder ab.', 'دون دعم في السكن والإجراءات والاندماج يغادر كثيرون بعد عام.'),
        rfQ(3, 'Nachweisbare Klimabilanzen spielen heute auch bei Krediten und Aufträgen eine Rolle.', 'richtig', 'Banken und Großkunden knüpfen Konditionen zunehmend daran.', 'تربط البنوك والعملاء الكبار القروض والعقود بشكل متزايد بسجلات المناخ.'),
        rfQ(4, 'Eine offene Fehlerkultur hilft laut Kommentar 4, kostspielige Fehlentwicklungen zu vermeiden.', 'richtig', 'Frühes Ansprechen verhindert teure Fehler effektiver als reine Kontrolle.', 'ثقافة تقبّل الأخطاء والتصريح بها مبكراً تمنع أخطاء مكلفة.'),
        rfQ(5, 'Kommentar 5 hält Bewerber über 55 für wenig geeignet für moderne Teams.', 'falsch', 'Es wird kritisiert, dass sie übersehen werden, obwohl sie wertvolle Erfahrung einbringen.', 'ينتقد تجاهل الكفاءات فوق سن 55 رغم خبرتهم وولائهم الكبير.'),
      ],
    },
    {
      theme: 'Umwelt, Klima & Ethik',
      audioContextDe: 'Fünf Kurzbeiträge aus dem Wissenschaftspodcast zu Ökologie und Technikethik.',
      transcript: [
        { speaker: 'Beitrag 1', text: 'Dachbegrünungen leisten doppelte Arbeit: Sie kühlen im Sommer die darunterliegenden Räume und halten bei Starkregen bis zu 60 Prozent des Niederschlags zurück.' },
        { speaker: 'Beitrag 2', text: 'Ein Recht auf Reparatur verpflichtet Hersteller künftig, Ersatzteile für Waschmaschinen und Smartphones über viele Jahre hinweg zu fairen Preisen bereitzustellen.' },
        { speaker: 'Beitrag 3', text: 'Bei autonomen Fahrzeugen muss gesellschaftlich geklärt werden, wer im Falle eines Softwarefehlers haftet – nicht erst nach dem ersten schweren Unfall.' },
        { speaker: 'Beitrag 4', text: 'Lebensmittelverschwendung entsteht nicht nur im Supermarkt: Über die Hälfte aller vermeidbaren Abfälle fällt tatsächlich in privaten Haushalten an.' },
        { speaker: 'Beitrag 5', text: 'Wiederaufforstung funktioniert im Klimawandel nur mit vielfältigen Mischwäldern; reine Monokulturen sind gegen Trockenheit und Schädlinge viel zu anfällig.' },
      ],
      questions: [
        rfQ(1, 'Begrünte Dächer helfen sowohl gegen Sommerhitze als auch bei Starkregen.', 'richtig', 'Sie kühlen Räume und speichern bis zu 60 Prozent des Regens.', 'الأسطح الخضراء تبرد المباني وتمتص حتى 60% من مياه الأمطار الغزيرة.'),
        rfQ(2, 'Das Recht auf Reparatur soll Ersatzteile langfristig verfügbar und bezahlbar machen.', 'richtig', 'Hersteller sollen Ersatzteile über Jahre zu fairen Preisen liefern.', 'يلزم الشركات بتوفير قطع الغيار لسنوات بأسعار عادلة.'),
        rfQ(3, 'Haftungsfragen bei autonomen Fahrzeugen sollten laut Beitrag 3 erst nach Praxiserfahrungen geklärt werden.', 'falsch', 'Sie müssen gesellschaftlich geklärt werden, bevor schwere Unfälle passieren.', 'يجب حسم قضايا المسؤولية القانونية مسبقاً قبل وقوع حوادث خطيرة.'),
        rfQ(4, 'Der größte Anteil vermeidbarer Lebensmittelabfälle entsteht in privaten Haushalten.', 'richtig', 'Über die Hälfte der vermeidbaren Abfälle stammt aus Privathaushalten.', 'أكثر من نصف هدر الطعام القابل للتجنب يحدث في المنازل الخاصة.'),
        rfQ(5, 'Monokulturen sind laut Beitrag 5 widerstandsfähiger gegen Trockenheit als Mischwälder.', 'falsch', 'Genau umgekehrt: Mischwälder sind stabiler, Monokulturen sehr anfällig.', 'الغابات المختلطة أكثر مقاومة، أما الزراعات الأحادية فشديدة الهشاشة.'),
      ],
    },
  ],

  teil2: [
    {
      theme: 'Medien & Digitalisierung',
      audioContextDe: 'Hochschul-Podiumsdiskussion über Künstliche Intelligenz in Prüfungen (Detailverstehen C1/C2).',
      transcript: [
        { speaker: 'Moderatorin', text: 'Prof. Stein, verändern KI-Schreibwerkzeuge das Ende der klassischen Hausarbeit an Universitäten?' },
        { speaker: 'Prof. Stein', text: 'Sie zwingen uns vor allem, unsere Prüfungsformate ehrlicher zu gestalten. Eine rein zusammenfassende Hausarbeit ohne eigene Daten oder mündliche Verteidigung prüft heute nicht mehr zuverlässig die Eigenleistung.' },
        { speaker: 'Moderatorin', text: 'Sollten Hochschulen KI-Systeme also komplett verbieten?' },
        { speaker: 'Prof. Stein', text: 'Ein pauschales Verbot ist weder kontrollierbar noch sinnvoll, da Absolventinnen diese Werkzeuge im späteren Beruf souverän beherrschen müssen. Viel sinnvoller ist eine Dokumentationspflicht: Studierende legen offen, welche Hilfsmittel sie wofür genutzt haben, und verteidigen ihre Thesen anschließend im kurzen Fachgespräch.' },
        { speaker: 'Moderatorin', text: 'Bleibt das eigene Schreiben dann überhaupt noch wichtig?' },
        { speaker: 'Prof. Stein', text: 'Unbedingt! Schreiben ist kein bloßes Verpacken fertiger Gedanken, sondern ein Denkprozess. Nur wer selbst argumentiert, erkennt überhaupt, ob eine Maschine oberflächlich oder falsch formuliert.' },
      ],
      questions: [
        mcQ(1, [
          'Warum kritisiert Prof. Stein rein zusammenfassende Hausarbeiten?',
          'Sie prüfen ohne eigene Daten oder Verteidigung heute keine sichere Eigenleistung mehr.',
          'Sie verursachen zu hohe Druckkosten in den Instituten.',
          'Studierende lesen dafür zu viele ausländische Bücher.',
          'a',
          'Prof. Stein erklärt, dass solche Arbeiten ohne Verteidigung keine verlässliche Eigenleistung mehr abbilden.',
          'الأبحاث التلخيصية البحتة دون مناقشة شفهية لم تعد تقيس الجهد الشخصي بدقة.',
        ]),
        mcQ(2, [
          'Wie steht Prof. Stein zu einem vollständigen KI-Verbot an Universitäten?',
          'Er fordert ein sofortiges Verbot mit strengen Geldstrafen.',
          'Er hält es für unkontrollierbar und wenig praxisnah.',
          'Er möchte es ausschließlich für naturwissenschaftliche Fächer einführen.',
          'b',
          'Ein pauschales Verbot sei weder kontrollierbar noch sinnvoll für das spätere Berufsleben.',
          'يرى أن الحظر الشامل غير قابل للرقابة وغير واقعي لمتطلبات سوق العمل.',
        ]),
        mcQ(3, [
          'Welches Modell schlägt der Professor stattdessen vor?',
          'Offenlegung der genutzten Hilfsmittel kombiniert mit einem kurzen mündlichen Fachgespräch.',
          'Abschaffung sämtlicher schriftlicher Arbeiten zugunsten von Multiple-Choice-Tests.',
          'Verzicht auf Noten in allen Bachelorstudiengängen.',
          'a',
          'Er empfiehlt eine Dokumentationspflicht plus anschließende mündliche Verteidigung der Thesen.',
          'يقترح إلزامية الإفصاح عن الأدوات المستخدمة مع نقاش شفهي قصير للدفاع عن الأفكار.',
        ]),
        mcQ(4, [
          'Warum hält Prof. Stein das eigene Schreiben weiterhin für unverzichtbar?',
          'Weil Verlage nur handschriftliche Manuskripte annehmen.',
          'Weil Schreiben ein Denkprozess ist, der kritische Prüfung maschineller Texte erst ermöglicht.',
          'Weil KI-Modelle keine deutsche Grammatik beherrschen.',
          'b',
          'Er bezeichnet Schreiben als Denkprozess, der Voraussetzung für kritisches Prüfen ist.',
          'الكتابة عملية تفكير تتيح للطالب اكتشاف الأخطاء والسطحية في نصوص الآلة.',
        ]),
        mcQ(5, [
          'Welche Grundhaltung vertritt Prof. Stein in diesem Gespräch?',
          'Reformorientiert: Prüfungen modernisieren statt neue Technik zu ignorieren.',
          'Technikfeindlich: Rückkehr zu rein analogen Bibliotheken.',
          'Gleichgültig gegenüber wissenschaftlicher Eigenleistung.',
          'a',
          'Er plädiert für transparente Regeln und modernisierte Prüfungsformate.',
          'موقف إصلاحي يدعو لتطوير أساليب التقييم بذكاء وشفافية.',
        ]),
      ],
    },
    {
      theme: 'Wissenschaft & Bildung',
      audioContextDe: 'Interview mit Bildungsforscherin Dr. Hanna Vogt über Chancengleichheit im Bildungssystem.',
      transcript: [
        { speaker: 'Interviewer', text: 'Frau Dr. Vogt, Studien zeigen immer wieder, dass der Bildungserfolg in Deutschland stark vom Elternhaus abhängt. Woran liegt das vor allem?' },
        { speaker: 'Dr. Vogt', text: 'Ein zentraler Faktor ist die sehr frühe Aufteilung der Kinder nach der vierten Klasse. Kinder aus Familien mit akademischem Hintergrund erhalten häufiger eine Gymnasialempfehlung – selbst bei vergleichbaren Leistungen.' },
        { speaker: 'Interviewer', text: 'Welche Rolle spielt die sprachliche Förderung vor der Einschulung?' },
        { speaker: 'Dr. Vogt', text: 'Eine enorme! Wenn Kitas personell gut ausgestattet sind und spielerische Sprachbildung täglich stattfindet, starten Kinder mit völlig anderen Chancen in die Grundschule.' },
        { speaker: 'Interviewer', text: 'Und wie wirksam sind Ganztagsschulen?' },
        { speaker: 'Dr. Vogt', text: 'Qualitativ gute Ganztagsschulen entlasten Familien erheblich, weil Übungszeiten professionell begleitet werden statt vom elterlichen Zeitbudget am Abend abzuhängen. Entscheidend ist aber Qualität, nicht bloße Aufbewahrung.' },
      ],
      questions: [
        mcQ(1, [
          'Welchen Faktor nennt Dr. Vogt als Hauptgrund für Bildungsungleichheit?',
          'Die sehr frühe Aufteilung auf verschiedene Schulformen nach Klasse 4.',
          'Zu lange Sommerferien in allen Bundesländern.',
          'Das Fehlen von Sportunterricht in Grundschulen.',
          'a',
          'Sie hebt die frühe Selektion nach der vierten Klasse hervor.',
          'التوزيع المبكر جداً للتلاميذ بعد الصف الرابع الابتدائي.',
        ]),
        mcQ(2, [
          'Was beobachten Studien bei der Übergangsempfehlung ans Gymnasium?',
          'Akademikerkinder erhalten bei gleicher Leistung häufiger eine Empfehlung.',
          'Noten spielen bei der Empfehlung überhaupt keine Rolle.',
          'Nur Kinder aus Großstädten dürfen ein Gymnasium besuchen.',
          'a',
          'Bei vergleichbaren Leistungen erhalten Kinder aus Akademikerfamilien öfter die Gymnasialempfehlung.',
          'يحصل أبناء الأكاديميين على توصية الثانوية العامة بنسبة أعلى حتى عند تساوي الدرجات.',
        ]),
        mcQ(3, [
          'Wodurch verbessern Kitas die Startchancen vor der Grundschule?',
          'Durch tägliche spielerische Sprachbildung bei guter Personalausstattung.',
          'Durch wöchentliche benotete Prüfungen für Vierjährige.',
          'Durch den Verzicht auf gemeinsames Spielen.',
          'a',
          'Gute Personalausstattung und tägliche spielerische Sprachbildung werden ausdrücklich betont.',
          'عبر الكوادر الكافية والتنمية اللغوية اليومية بأسلوب اللعب.',
        ]),
        mcQ(4, [
          'Warum können gute Ganztagsschulen soziale Unterschiede verringern?',
          'Weil Übungszeiten professionell begleitet werden statt allein von den Eltern abzuhängen.',
          'Weil dort keine Hausaufgaben mehr existieren und niemand übt.',
          'Weil der Unterricht erst um 14 Uhr beginnt.',
          'a',
          'Professionelle Lernbegleitung entkoppelt den Erfolg vom elterlichen Zeitbudget.',
          'لأن أوقات التدريب تُدار بمهنية داخل المدرسة بدلاً من الاعتماد على وقت الأهل.',
        ]),
        mcQ(5, [
          'Welche Einschränkung macht Dr. Vogt bei Ganztagsschulen?',
          'Sie nützen nur bei hoher pädagogischer Qualität statt bloßer Betreuung.',
          'Sie eignen sich ausschließlich für Jugendliche ab 16 Jahren.',
          'Sie sollten keine warmen Mahlzeiten anbieten.',
          'a',
          'Sie betont ausdrücklich Qualität statt bloßer Aufbewahrung.',
          'تشدد على أهمية الجودة التربوية الفعلية وليس مجرد رعاية شكلية.',
        ]),
      ],
    },
    {
      theme: 'Wirtschaft & Arbeitsmarkt',
      audioContextDe: 'Wirtschaftsgespräch über regionale Lieferketten und Kreislaufwirtschaft.',
      transcript: [
        { speaker: 'Moderator', text: 'Herr Albers, Ihr Maschinenbauunternehmen bereitet gebrauchte Industrieanlagen systematisch wieder auf. Lohnt sich dieses „Remanufacturing“ überhaupt wirtschaftlich?' },
        { speaker: 'Herr Albers', text: 'Absolut! Bei einer professionell generalüberholten Maschine sparen wir bis zu 70 Prozent der Rohstoffe und Energie gegenüber einer Neuproduktion. Unsere Kunden erhalten volle Garantie zu einem rund 30 Prozent günstigeren Preis.' },
        { speaker: 'Moderator', text: 'Wo liegen die größten Hürden dieses Geschäftsmodells?' },
        { speaker: 'Herr Albers', text: 'Die Rückführungslogistik und die Diagnostik sind anspruchsvoll. Deshalb konstruieren wir neue Baureihen heute modular, sodass Verschleißteile in wenigen Minuten ausgetauscht werden können.' },
        { speaker: 'Moderator', text: 'Verändert das auch die Qualifikation Ihrer Fachkräfte?' },
        { speaker: 'Herr Albers', text: 'Ja, wir brauchen vielseitige Mechatronikerinnen und Techniker, die sowohl mechanische Fehler analysieren als auch moderne Software-Updates durchführen können.' },
      ],
      questions: [
        mcQ(1, [
          'Wie viel Rohstoffe und Energie spart die Wiederaufbereitung laut Herrn Albers?',
          'Bis zu 70 Prozent im Vergleich zur Neuproduktion.',
          'Etwa 5 Prozent bei doppelter Produktionszeit.',
          'Gar keine, da neue Teile teurer sind.',
          'a',
          'Im ersten Beitrag nennt er ausdrücklich bis zu 70 Prozent Einsparung.',
          'توفر إعادة التأهيل حتى 70% من المواد الخام والطاقة.',
        ]),
        mcQ(2, [
          'Welchen Vorteil haben Kundinnen beim Kauf einer generalüberholten Anlage?',
          'Sie bekommen volle Garantie bei rund 30 Prozent geringerem Preis.',
          'Sie müssen keinen Wartungsvertrag mehr beachten.',
          'Die Anlage wird ohne Strom betrieben.',
          'a',
          'Volle Garantie plus etwa 30 Prozent Preisvorteil.',
          'ضمان كامل بسعر أقل بنحو 30% مقارنة بالجديد.',
        ]),
        mcQ(3, [
          'Wie erleichtert das Unternehmen künftige Wiederaufbereitungen bereits in der Entwicklung?',
          'Durch modulare Bauweise für schnellen Austausch von Verschleißteilen.',
          'Durch fest verschweißte Gehäuse ohne Schrauben.',
          'Durch Verlagerung aller Werkstätten ins Ausland.',
          'a',
          'Neue Baureihen werden modular konstruiert, um Teile schnell wechseln zu können.',
          'بتصميم الماكينات بنظام وحدات قابلة للفك والتبديل السريع.',
        ]),
        mcQ(4, [
          'Welche Herausforderungen nennt Herr Albers für das Geschäftsmodell?',
          'Rückführungslogistik und präzise Fehlerdiagnostik.',
          'Fehlendes Interesse der Kunden an niedrigeren Preisen.',
          'Gesetzliche Verbote für gebrauchte Ersatzteile.',
          'a',
          'Er nennt ausdrücklich Rückführungslogistik und Diagnostik als anspruchsvoll.',
          'لوجستيات استرجاع المعدات وتشخيص الأعطال بدقة.',
        ]),
        mcQ(5, [
          'Welche Kompetenzen verlangt dieses Modell von den Fachkräften?',
          'Kombination aus mechanischer Fehleranalyse und Software-Updates.',
          'Ausschließlich kaufmännische Buchhaltung.',
          'Verzicht auf jegliche digitale Technik.',
          'a',
          'Vielseitige Fachkräfte verbinden Mechanik-Diagnose und moderne Software.',
          'الجمع بين التحليل الميكانيكي وتحديثات البرمجيات الحديثة.',
        ]),
      ],
    },
    {
      theme: 'Umwelt, Klima & Ethik',
      audioContextDe: 'Radio-Feature mit Stadtökologin Prof. Niemann über klimaresiliente Architektur.',
      transcript: [
        { speaker: 'Reporterin', text: 'Frau Professor Niemann, Glasfassaden galten lange als Symbol moderner Architektur. Warum sehen Stadtökologen sie heute kritisch?' },
        { speaker: 'Prof. Niemann', text: 'Große unbeschattete Glasflächen heizen Gebäude im Sommer extrem auf, sodass energieintensive Klimaanlagen im Dauerbetrieb laufen müssen. Zudem stellen verspiegelte Fassaden eine erhebliche Gefahr für Vögel dar.' },
        { speaker: 'Reporterin', text: 'Welche Alternativen prägen klimaresilientes Bauen?' },
        { speaker: 'Prof. Niemann', text: 'Helle Oberflächen, außenliegender Sonnenschutz, begrünte Fassaden und nachwachsende Baustoffe wie Holz-Hybrid-Konstruktionen. Vor allem aber gilt: Der nachhaltigste Neubau ist das gut sanierte Bestandsgebäude.' },
        { speaker: 'Reporterin', text: 'Warum ist Bestandserhalt klimatisch so entscheidend?' },
        { speaker: 'Prof. Niemann', text: 'Weil in bestehenden Mauern enorme Mengen „grauer Energie“ stecken, die bei Zement- und Stahlherstellung bereits emittiert wurden. Abreißen und neu bauen verschleudert dieses Kohlenstoffbudget unnötig.' },
      ],
      questions: [
        mcQ(1, [
          'Welche zwei Probleme unbeschatteter Glasfassaden nennt Prof. Niemann?',
          'Starkes Aufheizen mit hohem Klimaanlagenbedarf sowie Gefahr für Vögel.',
          'Zu wenig Tageslicht und hohe Heizkosten im Sommer.',
          'Fehlende Statik bei mehr als zwei Stockwerken.',
          'a',
          'Sie nennt Überhitzung/Klimaanlagen und die Gefahr verspiegelter Scheiben für Vögel.',
          'ارتفاع الحرارة الشديد وحاجة التكييف المستمر، إضافة لخطرها على الطيور.',
        ]),
        mcQ(2, [
          'Welche Elemente nennt die Expertin für klimaresilientes Bauen?',
          'Helle Oberflächen, außenliegenden Sonnenschutz, Fassadengrün und Holz-Hybrid-Bau.',
          'Dunklen Asphalt und vollständig fensterlose Betonwände.',
          'Ausschließlich Kunststoffmodule ohne Belüftung.',
          'a',
          'Genau diese vier Maßnahmen führt sie im zweiten Beitrag an.',
          'الأسطح الفاتحة، التظليل الخارجي، الواجهات الخضراء والبناء الهجين بالخشب.',
        ]),
        mcQ(3, [
          'Was bezeichnet Prof. Niemann als den „nachhaltigsten Neubau“?',
          'Ein sorgfältig saniertes Bestandsgebäude.',
          'Ein möglichst hohes Bürogebäude aus Stahlbeton.',
          'Ein Einfamilienhaus am Stadtrand.',
          'a',
          'Sie betont ausdrücklich die Sanierung bestehender Gebäude.',
          'ترميم وتجديد المباني القائمة بدلاً من الهدم.',
        ]),
        mcQ(4, [
          'Was versteht man laut Interview unter „grauer Energie“?',
          'Die Energie und Emissionen, die bereits bei der Herstellung der Baumaterialien entstanden sind.',
          'Den nächtlichen Stromverbrauch von Straßenlaternen.',
          'Energie, die ausschließlich aus Wasserkraft gewonnen wird.',
          'a',
          'Gemeint ist die bereits bei Zement- und Stahlproduktion aufgewendete Energie im Bestand.',
          'الطاقة والانبعاثات التي أُنفقت مسبقاً في تصنيع مواد البناء القائمة.',
        ]),
        mcQ(5, [
          'Warum bewertet die Expertin leichtfertiges Abreißen als problematisch?',
          'Weil es das bereits gebundene Kohlenstoffbudget unnötig verschwendet.',
          'Weil Abrissmaschinen im Winter nicht funktionieren.',
          'Weil niemand mehr in sanierten Altbauten wohnen möchte.',
          'a',
          'Abreißen und Neubauen verschleudert die graue Energie unnötig.',
          'لأن الهدم يبدد رصيد الكربون المخزون في المبنى القائم دون داعٍ.',
        ]),
      ],
    },
  ],

  teil3: [
    {
      theme: 'Medien & Digitalisierung',
      audioContextDe: 'Kurzvortrag an der Hochschule: „Wie man wissenschaftliche Quellen digital verifiziert“.',
      transcript: [
        { speaker: 'Dozent', text: 'Willkommen zur Einführungsveranstaltung! Wenn Sie heute für eine Seminararbeit im Internet recherchieren, gilt die Drei-Schritt-Methode des lateralen Lesens.' },
        { speaker: 'Dozent', text: 'Erstens: Bleiben Sie bei einer unbekannten Website nicht starr auf der Seite selbst, sondern öffnen Sie sofort einen neuen Tab, um herauszufinden, wer hinter dem Portal steht und wie es finanziert wird.' },
        { speaker: 'Dozent', text: 'Zweitens: Verfolgen Sie Zahlen und Zitate stets bis zur Primärquelle zurück. Häufig werden Studienergebnisse in Sekundärartikeln verkürzt oder aus dem statistischen Zusammenhang gerissen.' },
        { speaker: 'Dozent', text: 'Drittens: Prüfen Sie das Veröffentlichungsdatum und den Peer-Review-Status. Ein Vorabdruck – ein sogenannter Preprint – kann zwar aktuell sein, wurde aber noch nicht unabhängig begutachtet.' },
      ],
      questions: [
        rfQ(1, 'Beim „lateralen Lesen“ sollte man die Herkunft einer Website außerhalb der Seite selbst recherchieren.', 'richtig', 'Man öffnet einen neuen Tab, um Betreiber und Finanzierung zu prüfen.', 'تعني فتح علامة تبويب جديدة للتحقق من الجهة المالكة والممولة للموقع.'),
        rfQ(2, 'Sekundärartikel geben Studienergebnisse laut Dozent immer vollständig und unverzerrt wieder.', 'falsch', 'Oft werden Ergebnisse verkürzt oder aus dem Zusammenhang gerissen.', 'غالباً ما تختصر المقالات الثانوية النتائج أو تخرجها عن سياقها.'),
        rfQ(3, 'Zahlen und Zitate sollten möglichst bis zur ursprünglichen Primärquelle zurückverfolgt werden.', 'richtig', 'Das nennt der Dozent als zweiten zentralen Schritt.', 'الخطوة الثانية هي تتبع الأرقام والاقتباسات حتى المصدر الأولي الأصلي.'),
        rfQ(4, 'Ein sogenannter „Preprint“ hat das unabhängige Peer-Review-Verfahren bereits erfolgreich abgeschlossen.', 'falsch', 'Ein Preprint ist ein Vorabdruck, der noch nicht unabhängig begutachtet wurde.', 'النسخة الأولية (Preprint) لم تخضع بعد لمراجعة الأقران المستقلة.'),
        rfQ(5, 'Das Veröffentlichungsdatum spielt bei der Quellenprüfung eine wichtige Rolle.', 'richtig', 'Im dritten Schritt wird ausdrücklich auf Datum und Begutachtungsstatus verwiesen.', 'تاريخ النشر عنصر أساسي في التحقق من حداثة المصدر.'),
      ],
    },
    {
      theme: 'Wissenschaft & Bildung',
      audioContextDe: 'Vorlesungsausschnitt: „Gedächtnis und effektive Lernstrategien im Studium“.',
      transcript: [
        { speaker: 'Professorin', text: 'Viele Studierende markieren seitenweise Text mit bunten Stiften und lesen Skripte dreimal hintereinander durch. Leider zeigen empirische Experimente, dass dieses passive Wiederlesen kaum langfristigen Behaltenseffekt hat.' },
        { speaker: 'Professorin', text: 'Wesentlich wirksamer ist der sogenannte Abrufeffekt – „Active Recall“: Schließen Sie das Buch und formulieren Sie die Kernaussagen aus dem Gedächtnis in eigenen Worten oder anhand eigener Prüfungsfragen.' },
        { speaker: 'Professorin', text: 'Der zweite zentrale Hebel ist das verteilte Lernen über mehrere Wochen hinweg statt eines Marathons in der Nacht vor der Klausur. Jedes erneute Abrufen nach einer kurzen Pause festigt die neuronalen Verbindungen.' },
        { speaker: 'Professorin', text: 'Gönnen Sie Ihrem Gehirn schließlich ausreichend Schlaf, denn gerade im Tiefschlaf werden neu gelernte Fachbegriffe vom Kurzzeit- ins Langzeitgedächtnis überführt.' },
      ],
      questions: [
        rfQ(1, 'Mehrmaliges passives Durchlesen und Markieren gilt laut Studien als effektivste Lernmethode.', 'falsch', 'Empirische Experimente zeigen kaum langfristigen Behaltenseffekt.', 'أثبتت التجارب أن القراءة السلبية المتكررة ضعيفة الأثر على المدى الطويل.'),
        rfQ(2, 'Beim „Active Recall“ versucht man, Inhalte ohne Vorlage aus dem Gedächtnis wiederzugeben.', 'richtig', 'Man schließt das Buch und formuliert Kernaussagen in eigenen Worten.', 'يقوم الاسترجاع النشط على صياغة الأفكار الرئيسية من الذاكرة بكلماتك الخاصة.'),
        rfQ(3, 'Lernen in einer einzigen Nacht vor der Prüfung ist genauso nachhaltig wie verteiltes Lernen.', 'falsch', 'Verteiltes Lernen über mehrere Wochen ist deutlich wirksamer.', 'التعلم الموزع على أسابيع أكثر فاعلية بكثير من المذاكرة ليلة الامتحان.'),
        rfQ(4, 'Tiefschlaf spielt eine wichtige Rolle bei der Festigung neuer Fachbegriffe im Langzeitgedächtnis.', 'richtig', 'Im Tiefschlaf erfolgt die Überführung ins Langzeitgedächtnis.', 'النوم العميق أساسي لنقل المصطلحات الجديدة للذاكرة طويلة المدى.'),
        rfQ(5, 'Eigene Prüfungsfragen zu entwerfen unterstützt das aktive Erinnern.', 'richtig', 'Die Professorin nennt eigene Prüfungsfragen ausdrücklich als Beispiel für Active Recall.', 'صياغة أسئلة اختبار ذاتية تدعم عملية الاسترجاع النشط.'),
      ],
    },
    {
      theme: 'Wirtschaft & Arbeitsmarkt',
      audioContextDe: 'Fachvortrag auf einer Personaltagung: „Onboarding internationaler Fachkräfte“.',
      transcript: [
        { speaker: 'Referent', text: 'Ein erfolgreiches Onboarding beginnt nicht erst am ersten Arbeitstag, sondern bereits mit dem sogenannten Preboarding unmittelbar nach der Vertragsunterschrift.' },
        { speaker: 'Referent', text: 'Unternehmen, die einen festen Ansprechpartner benennen, Wohnungssuche und Behördentermine strukturieren und das Team vorab interkulturell sensibilisieren, reduzieren frühe Kündigungen um mehr als die Hälfte.' },
        { speaker: 'Referent', text: 'Ein häufiger Fehler besteht darin, sprachliche Unsicherheit in den ersten Wochen mit mangelnder Fachkompetenz zu verwechseln. Klare schriftliche Einarbeitungspläne und geduldige Kommunikation zahlen sich rasch aus.' },
        { speaker: 'Referent', text: 'Nach 90 Tagen sollte ein strukturiertes Feedbackgespräch stattfinden, in dem beide Seiten offen klären, welche Unterstützung noch benötigt wird.' },
      ],
      questions: [
        rfQ(1, 'Laut Referent sollte die Einarbeitung internationaler Fachkräfte schon vor dem ersten Arbeitstag beginnen.', 'richtig', 'Er nennt das Preboarding direkt nach Vertragsunterschrift als Startpunkt.', 'يبدأ التهيئة المهنية (Preboarding) فور توقيع العقد قبل أول يوم عمل.'),
        rfQ(2, 'Gute Begleitung bei Wohnungssuche und Behörden kann frühe Kündigungen deutlich senken.', 'richtig', 'Sie reduziert frühe Kündigungen um mehr als die Hälfte.', 'الدعم المنظم يقلل الاستقالات المبكرة بأكثر من النصف.'),
        rfQ(3, 'Sprachliche Unsicherheit am Anfang bedeutet laut Vortrag meist fehlende Fachkompetenz.', 'falsch', 'Genau diese Verwechslung bezeichnet der Referent als häufigen Fehler.', 'الخلط بين التردد اللغوي ونقص الكفاءة المهنية خطأ شائع.'),
        rfQ(4, 'Schriftliche Einarbeitungspläne erleichtern den Start im neuen Betrieb.', 'richtig', 'Sie werden neben geduldiger Kommunikation als sehr hilfreich genannt.', 'خطط التوجيه المكتوبة بوضوح تسهل الانطلاقة في الشركة.'),
        rfQ(5, 'Das erste strukturierte Feedbackgespräch wird erst nach drei Jahren empfohlen.', 'falsch', 'Es sollte bereits nach 90 Tagen stattfinden.', 'يُوصى بجلسة التقييم المنظمة بعد 90 يوماً فقط.'),
      ],
    },
    {
      theme: 'Umwelt, Klima & Ethik',
      audioContextDe: 'Auszug aus einer Ringvorlesung: „Trinkwassermanagement im 21. Jahrhundert“.',
      transcript: [
        { speaker: 'Hydrologin', text: 'Auch in vermeintlich wasserreichen Ländern Mitteleuropas sinken die Grundwasserstände infolge trockener Sommer und ausbleibender Schneeschmelze regional deutlich ab.' },
        { speaker: 'Hydrologin', text: 'Deshalb verfolgen moderne Wasserversorger eine dreifache Strategie: Erstens die konsequente Sanierung alter Rohrnetze, da derzeit noch spürbare Mengen durch unbemerkte Lecks verloren gehen.' },
        { speaker: 'Hydrologin', text: 'Zweitens die stärkere Nutzung von Regenwasser und aufbereitetem Grauwasser für Grünflächen, Landwirtschaft und industrielle Kühlkreisläufe, sodass wertvolles Trinkwasser geschont wird.' },
        { speaker: 'Hydrologin', text: 'Und drittens verbindliche regionale Verteilungspläne, die im Falle extremer Dürreperioden dem menschlichen Grundbedarf klaren Vorrang vor industrieller Großentnahme einräumen.' },
      ],
      questions: [
        rfQ(1, 'Mitteleuropa ist laut Vortrag völlig immun gegen sinkende Grundwasserstände.', 'falsch', 'Auch dort sinken die Grundwasserstände regional deutlich ab.', 'حتى وسط أوروبا يشهد انخفاضاً إقليمياً في منسوب المياه الجوفية.'),
        rfQ(2, 'Die Sanierung alter Leitungsnetze soll Wasserverluste durch Lecks verringern.', 'richtig', 'Das ist die erste Säule der vorgestellten Strategie.', 'تحديث الأنابيب القديمة يوقف التسربات المائية غير الملحوظة.'),
        rfQ(3, 'Aufbereitetes Grauwasser soll künftig direkt als Trinkwasser verkauft werden.', 'falsch', 'Es ist für Grünflächen, Landwirtschaft und industrielle Kühlung vorgesehen.', 'تُستخدم المياه الرمادية المعالجة للري والتبريد الصناعي وليس للشرب.'),
        rfQ(4, 'Bei extremer Dürre soll die Versorgung der Bevölkerung Vorrang vor industrieller Großentnahme haben.', 'richtig', 'Der menschliche Grundbedarf erhält in Verteilungsplänen klaren Vorrang.', 'في فترات الجفاف الشديد تكون الأولوية لاحتياجات السكان الأساسية.'),
        rfQ(5, 'Ausbleibende Schneeschmelze zählt zu den Ursachen für trockene Grundwasserspeicher.', 'richtig', 'Sie wird gemeinsam mit trockenen Sommern im ersten Satz genannt.', 'تراجع ذوبان الثلوج والصيف الجاف من أسباب انخفاض المياه الجوفية.'),
      ],
    },
  ],
};

/* ============================================================================
 * 4. SCHREIBEN (C1: 4 ERÖRTERUNGEN · C2: 4 WISSENSCHAFTLICHE STELLUNGNAHMEN)
 * ============================================================================ */

export const ADV_SCHREIBEN_SETS: Record<'C1' | 'C2', readonly TelcSchreibenSet[]> = {
  C1: [
    {
      theme: 'Medien & Digitalisierung',
      taskType: 'Wissenschaftliche Erörterung (telc Deutsch C1 Hochschule)',
      title: 'Künstliche Intelligenz im Studium – Chance oder Gefahr für eigenständiges Denken?',
      situationDe: 'An Universitäten wird intensiv diskutiert, ob KI-Textassistenten im Studium frei erlaubt oder streng reguliert werden sollten. Zitat A: „KI befreit Studierende von Routinen und fördert kreatives Arbeiten.“ Zitat B: „Wer Texte schreiben lässt, verlernt das kritische Argumentieren.“',
      situationAr: 'جدل جامعي حول استخدام الذكاء الاصطناعي في الدراسة: هل هو فرصة للتطوير أم خطر على التفكير النقدي المستقل؟ اكتب مقالاً تحليلياً أكاديمياً.',
      instructionsDe: 'Verfasse eine strukturierte Erörterung (mindestens 220 Wörter): Einleitung, Darstellung beider Positionen mit Argumenten/Beispielen, eigene differenzierte Stellungnahme und Fazit.',
      register: 'formell',
      minWords: 220,
      contentPoints: [
        'Führe das Thema sachlich ein und greife beide Standpunkte auf.',
        'Erörtere Chancen von KI-Werkzeugen im Studium (z. B. Recherche, Sprachkorrektur, Strukturhilfe).',
        'Analysiere Risiken (z. B. Plagiat, Verlust eigener Schreib- und Urteilskompetenz, fehlerhafte Quellen).',
        'Formuliere ein fundiertes eigenes Fazit mit konkretem Lösungsvorschlag für Hochschulen.',
      ],
      redemittel: [
        { category: 'Einleitung & Problemstellung', phrases: ['In der aktuellen hochschulpolitischen Debatte wird kontrovers diskutiert, inwieweit …', 'Zwei gegensätzliche Positionen prägen diesen Diskurs: …'] },
        { category: 'Abwägung & Stellungnahme', phrases: ['Zwar lässt sich nicht bestreiten, dass …, doch greift dieses Argument zu kurz, sofern …', 'Zusammenfassend plädiere ich für einen regulierten und transparenten Einsatz, da …'] },
      ],
      modelSolution: `In der gegenwärtigen Hochschuldebatte steht kaum ein Thema so sehr im Mittelpunkt wie der Umgang mit generativer Künstlicher Intelligenz im Studium. Während Befürworter in digitalen Schreib- und Rechercheassistenten ein zeitgemäßes Werkzeug zur Effizienzsteigerung sehen, befürchten Kritiker einen schleichenden Verlust eigenständiger Denk- und Argumentationsfähigkeit.

Für eine kontrollierte Integration spricht zunächst, dass KI-Systeme Studierende bei zeitintensiven Vorarbeiten entlasten können. Insbesondere für internationale Studierende bieten sprachliche Korrekturhilfen und Strukturierungsvorschläge eine wertvolle Unterstützung, um komplexe fachliche Ideen präziser auf Deutsch auszudrücken. Zudem bereitet der reflektierte Umgang mit digitalen Werkzeugen realistisch auf die Anforderungen des modernen Arbeitsmarkts vor.

Demgegenüber stehen jedoch schwerwiegende bildungspolitische Risiken. Wer wissenschaftliche Texte weitgehend automatisiert erzeugen lässt, umgeht den entscheidenden kognitiven Prozess des eigenständigen Formulierens und Abwägens. Darüber hinaus produzieren Sprachmodelle nicht selten fehlerhafte oder frei erfundene Quellenangaben, die nur von fachlich geschulten Lesenden erkannt werden können. Ein unkritischer Einsatz gefährdet somit sowohl die wissenschaftliche Integrität als auch die eigene Lernentwicklung.

Aus meiner Sicht liegt die überzeugendste Lösung weder in einem pauschalen Verbot noch in völliger Beliebigkeit. Hochschulen sollten klare Transparenzregeln einführen, nach denen verwendete Hilfsmittel dokumentiert werden müssen, und schriftliche Arbeiten stärker durch mündliche Kolloquien ergänzen. Nur so bleibt KI ein produktives Hilfsmittel, ohne das eigenständige kritische Denken zu ersetzen.`,
      modelSolutionNotesDe: 'C1-Hochschule-Mustererörterung: stringente Gliederung, Nominalstil, Konnektoren (während, demgegenüber, darüber hinaus, somit), ausgewogenes Fazit.',
    },
    {
      theme: 'Wissenschaft & Bildung',
      taskType: 'Stellungnahme (telc Deutsch C1 Hochschule)',
      title: 'Sollte ein soziales oder ökologisches Pflichtjahr nach der Schule eingeführt werden?',
      situationDe: 'In Politik und Gesellschaft wird erneut über ein allgemeines Gesellschaftsjahr (z. B. in Pflege, Katastrophenschutz oder Umweltschutz) für junge Erwachsene diskutiert.',
      situationAr: 'نقاش مجتمعي حول فرض عام تطوعي اجتماعي أو بيئي إلزامي بعد المدرسة الثانوية. اكتب موقفاً علمياً متوازناً.',
      instructionsDe: 'Schreibe eine differenzierte Erörterung (mindestens 220 Wörter) unter Abwägung von Pro- und Kontra-Argumenten.',
      register: 'formell',
      minWords: 220,
      contentPoints: [
        'Stelle die Ausgangslage (Fachkräftemangel im Sozialbereich, gesellschaftlicher Zusammenhalt) kurz dar.',
        'Nenne überzeugende Argumente für ein verpflichtendes Gesellschaftsjahr.',
        'Stelle zentrale Gegenargumente dar (Freiheitseingriff, Verzögerung von Ausbildung/Studium, Qualität in Fachberufen).',
        'Entwickle deine eigene Position (z. B. attraktiveres freiwilliges Jahr statt Zwang).',
      ],
      redemittel: [
        { category: 'Pro & Kontra', phrases: ['Befürworter führen vor allem ins Feld, dass …', 'Kritiker wenden demgegenüber berechtigterweise ein, dass …'] },
        { category: 'Fazit', phrases: ['Bei Abwägung sämtlicher Aspekte überwiegen aus meiner Sicht die Argumente gegen eine Pflicht.', 'Zielführender erschiene es hingegen, freiwillige Dienste finanziell aufzuwerten.'] },
      ],
      modelSolution: `Angesichts wachsender gesellschaftlicher Polarisierung und des akuten Personalmangels in sozialen Einrichtungen wird in Deutschland erneut über die Einführung eines verpflichtenden Gesellschaftsjahres nach dem Schulabschluss debattiert. Dabei prallen der Wunsch nach stärkerem Gemeinsinn und das Grundrecht auf freie Lebensgestaltung unmittelbar aufeinander.

Befürworter argumentieren, dass ein gemeinsames Jahr in der Pflege, im Naturschutz oder im Katastrophenschutz junge Menschen aus unterschiedlichen sozialen Milieus zusammenführt und Empathie sowie Verantwortungsbewusstsein fördert. Zugleich biete eine solche Praxisphase wertvolle berufliche Orientierung, wodurch sich die Zahl späterer Studien- und Ausbildungsabbrüche verringern ließe.

Kritiker wenden jedoch zu Recht ein, dass eine allgemeine Dienstpflicht einen erheblichen Eingriff in die persönliche Freiheit darstellt und den Berufseinstieg junger Menschen um ein volles Jahr verzögert – in Zeiten des Fachkräftemangels ein problematisches Signal. Zudem lassen sich strukturelle Defizite in Krankenhäusern oder Pflegeheimen nicht nachhaltig durch ungeschulte Pflichtdienstleistende beheben; hier bedarf es vielmehr besserer Arbeitsbedingungen und fairer Löhne für ausgebildete Fachkräfte.

Wägt man beide Seiten sorgfältig ab, erweist sich eine gesetzliche Verpflichtung als wenig überzeugend. Statt Zwang auszuüben, sollte der Staat bestehende freiwillige Formate wie das FSJ oder den Bundesfreiwilligendienst deutlich attraktiver gestalten – etwa durch eine existenzsichernde Vergütung, kostenlose Mobilität und anerkannte Vorteile bei der Studienplatzvergabe. Auf diese Weise entsteht echtes Engagement aus Überzeugung statt aus Pflichtgefühl.`,
      modelSolutionNotesDe: 'Ausgeprägte C1-Argumentationsstruktur, idiomatische Verben (ins Feld führen, einwenden, abwägen, sich erweisen als).',
    },
    {
      theme: 'Wirtschaft & Arbeitsmarkt',
      taskType: 'Erörterung (telc Deutsch C1)',
      title: 'Mobiles Arbeiten und Homeoffice: Fortschritt oder Risiko für die Unternehmenskultur?',
      situationDe: 'Nach Jahren flexibler Arbeit rufen einige Großunternehmen ihre Belegschaften vollständig ins Büro zurück, während andere auf dauerhafte Remote-Arbeit setzen.',
      situationAr: 'بعض الشركات الكبرى تطلب العودة الكاملة للمكتب بينما تعتمد أخرى العمل عن بُعد بشكل دائم. ناقش الإيجابيات والسلبيات.',
      instructionsDe: 'Verfasse eine strukturierte C1-Erörterung (mindestens 220 Wörter) mit klarer eigener Position.',
      register: 'formell',
      minWords: 220,
      contentPoints: [
        'Skizziere den aktuellen Konflikt zwischen Präsenzpflicht und Remote-Arbeit.',
        'Analysiere Vorteile mobilen Arbeitens für Beschäftigte, Umwelt und Arbeitgeber.',
        'Erörtere Risiken für Teamgeist, Innovation und Einarbeitung neuer Mitarbeitender.',
        'Formuliere ein differenziertes Plädoyer für eine tragfähige Lösung.',
      ],
      redemittel: [
        { category: 'Argumentation', phrases: ['Ein wesentlicher Vorzug mobilen Arbeitens besteht darin, dass …', 'Gleichwohl darf nicht übersehen werden, dass …'] },
        { category: 'Synthese', phrases: ['Ein verbindliches Hybridmodell vereint die Stärken beider Arbeitswelten.'] },
      ],
      modelSolution: `Seit die technische Infrastruktur ortsunabhängiges Arbeiten in vielen Branchen ermöglicht hat, streiten Arbeitgeber und Beschäftigte über das optimale Verhältnis von Präsenz und Homeoffice. Während manche Konzerne auf eine vollständige Rückkehr ins Büro pochen, betrachten zahlreiche Fachkräfte flexible Arbeitsmodelle inzwischen als unverzichtbaren Standard.

Für mobiles Arbeiten sprechen gewichtige Argumente. Durch den Wegfall täglicher Pendelstrecken gewinnen Beschäftigte wertvolle Lebenszeit, was insbesondere die Vereinbarkeit von Beruf und Familie verbessert und zugleich den Berufsverkehr sowie CO2-Emissionen spürbar reduziert. Darüber hinaus berichten viele Arbeitnehmende, dass sie an ruhigen Heimarbeitstagen analytische Aufgaben konzentrierter erledigen können als im Großraumbüro.

Gleichwohl birgt dauerhafte räumliche Distanz ernstzunehmende Risiken für die Unternehmenskultur. Spontane Gespräche auf dem Flur, aus denen oft kreative Ideen entstehen, lassen sich kaum durch geplante Videokonferenzen ersetzen. Besonders neue Mitarbeitende und Auszubildende benötigen persönliche Begleitung vor Ort, um informelles Erfahrungswissen aufzunehmen und echte Zugehörigkeit zum Team zu entwickeln.

Vor diesem Hintergrund erscheint weder eine starre Präsenzpflicht noch reines Remote-Arbeiten als zukunftsfähig. Ein klar geregeltes hybrides Modell – beispielsweise zwei bis drei gemeinsame Teamtage im Büro kombiniert mit flexiblen Fokus-Tagen zu Hause – bietet den überzeugendsten Ausgleich zwischen individueller Effizienz und lebendiger Zusammenarbeit.`,
      modelSolutionNotesDe: 'Klare Thesenführung, stilistische Varianz, differenzierte Synthese auf hohem C1-Niveau.',
    },
    {
      theme: 'Umwelt, Klima & Ethik',
      taskType: 'Erörterung (telc Deutsch C1)',
      title: 'Individueller Verzicht oder staatliche Regulierung – was bringt im Klimaschutz wirklich weiter?',
      situationDe: 'In der Klimadebatte wird oft gestritten, ob der Fokus auf dem Konsumverhalten jedes Einzelnen oder auf verbindlichen politischen Vorgaben liegen sollte.',
      situationAr: 'في نقاش حماية المناخ: هل التغيير الفردي في الاستهلاك كافٍ أم لا بد من تنظيم حكومي ملزم؟',
      instructionsDe: 'Verfasse eine fundierte Stellungnahme (mindestens 220 Wörter).',
      register: 'formell',
      minWords: 220,
      contentPoints: [
        'Führe in das Spannungsfeld zwischen Eigenverantwortung und politischer Steuerung ein.',
        'Diskutiere die Möglichkeiten und Grenzen individuellen Konsumverhaltens.',
        'Erörtere die Rolle verbindlicher Gesetze, Infrastruktur und Preissignale.',
        'Ziehe ein ausgewogenes Fazit über das Zusammenspiel beider Ebenen.',
      ],
      redemittel: [
        { category: 'Differenzierung', phrases: ['Zwar sendet bewusstes Konsumverhalten ein wichtiges Marktsignal, doch …', 'Ohne verlässliche staatliche Rahmenbedingungen stößt privates Engagement rasch an Grenzen.'] },
        { category: 'Schluss', phrases: ['Beide Ebenen schließen einander keineswegs aus, sondern bedingen sich gegenseitig.'] },
      ],
      modelSolution: `In der gesellschaftlichen Debatte über wirksamen Klimaschutz stehen sich häufig zwei Sichtweisen gegenüber: Während die eine Seite an die moralische Verantwortung jeder einzelnen Konsumentin appelliert, fordern andere verbindliche staatliche Gesetze und Investitionen statt privater Verzichtsappelle.

Unbestreitbar entfaltet individuelles Handeln eine nicht zu unterschätzende Wirkung. Wer regelmäßig den öffentlichen Nahverkehr nutzt, seinen Fleischkonsum reduziert oder langlebige Produkte bevorzugt, senkt nicht nur den eigenen ökologischen Fußabdruck, sondern sendet zugleich klare Nachfragesignale an Hersteller und Handel. Darüber hinaus fördert sichtbares Vorbildverhalten die gesellschaftliche Akzeptanz nachhaltiger Lebensstile.

Dennoch greift eine einseitige Verlagerung der Verantwortung auf Privatpersonen deutlich zu kurz. Zahlreiche strukturelle Entscheidungen – etwa der Ausbau erneuerbarer Stromnetze, die Dekarbonisierung der Schwerindustrie oder bezahlbare Bahnverbindungen auf dem Land – entziehen sich dem Einfluss einzelner Haushalte. Hinzu kommt, dass klimafreundliche Alternativen oft teurer sind und somit für Menschen mit geringem Einkommen kaum zugänglich bleiben, sofern politische Anreize fehlen.

Zusammenfassend lässt sich festhalten, dass Eigenverantwortung und staatliche Regulierung keinen Gegensatz bilden, sondern einander ergänzen müssen. Erst wenn kluge Gesetze und Investitionen klimafreundliches Verhalten zur einfachsten und bezahlbarsten Option im Alltag machen, kann individuelles Engagement seine volle Wirkung entfalten.`,
      modelSolutionNotesDe: 'Präziser akademischer Ausdruck, saubere Kausal- und Konzessivstrukturen, überzeugender Schluss.',
    },
  ],

  C2: [
    {
      theme: 'Medien & Digitalisierung',
      taskType: 'Wissenschaftlicher Essay / Stellungnahme (telc Deutsch C2)',
      title: 'Öffentlichkeit im Wandel: Gefährdet die Fragmentierung digitaler Medien den demokratischen Konsens?',
      situationDe: 'Klassische Leitmedien verlieren an Reichweite, während algorithmisch kuratierte Plattformen die politische Meinungsbildung prägen. Erörtern Sie Chancen pluralistischer Teilhabe gegenüber Gefahren von Polarisierung und Echokammern.',
      situationAr: 'في ظل تراجع وسائل الإعلام التقليدية وتصاعد المنصات الخوارزمية، ناقش في مقال أكاديمي مستوى C2 أثر تفتت الفضاء الإعلامي على التوافق الديمقراطي.',
      instructionsDe: 'Verfassen Sie einen tiefgründigen, stilistisch nuancierten Essay (mindestens 250 Wörter) mit präziser Begriffsbildung und eigenständiger These.',
      register: 'formell',
      minWords: 250,
      contentPoints: [
        'Analysieren Sie den Strukturwandel von klassischen Leitmedien zu algorithmischen Plattformen.',
        'Würdigen Sie die demokratisierenden Potenziale digitaler Gegenöffentlichkeiten.',
        'Erörtern Sie Mechanismen der Polarisierung, Empörungsökonomie und des Vertrauensverlusts.',
        'Entwickeln Sie institutionelle wie bildungspolitische Perspektiven zur Stärkung eines gemeinsamen Diskursraums.',
      ],
      redemittel: [
        { category: 'Akademischer Stil C2', phrases: ['Demokratische Meinungsbildung setzt seit jeher einen geteilten Resonanzraum voraus.', 'Gleichwohl wäre es verkürzt, den digitalen Medienwandel pauschal als Verfallsgeschichte zu deuten.'] },
        { category: 'Synthese', phrases: ['Maßgeblich wird mithin sein, inwieweit es gelingt, Plattformtransparenz und kritische Urteilskraft institutionell zu verzahnen.'] },
      ],
      modelSolution: `Eine funktionsfähige Demokratie beruht nicht allein auf freien Wahlen, sondern wesentlich auf einer gemeinsamen politischen Öffentlichkeit, in der gesellschaftliche Konflikte anhand geteilter Tatsachen verhandelt werden. Mit dem Niedergang klassischer Massenmedien und dem Aufstieg algorithmisch gesteuerter Plattformen hat sich dieser Kommunikationsraum indessen grundlegend fragmentiert.

Zunächst wäre es freilich verfehlt, diesen Strukturwandel pauschal als demokratischen Niedergang zu bewerten. Digitale Netzwerke haben die Zugangshürden zum öffentlichen Diskurs drastisch gesenkt und bislang marginalisierten Gruppen eine wirkungsvolle Stimme verliehen. Wissenschaftliche Debatten, zivilgesellschaftliche Initiativen und internationale Solidaritätsbewegungen erreichen heute binnen Stunden eine Sichtbarkeit, die unter den Bedingungen rein redaktioneller Gatekeeper kaum vorstellbar gewesen wäre.

Gleichwohl offenbart die ökonomische Logik kommerzieller Plattformen eine gravierende strukturelle Schwäche: Da Algorithmen systematisch auf maximale Verweildauer und emotionale Aktivierung optimiert sind, werden Zuspitzung, Empörung und vereinfachende Feindbilder überproportional belohnt. In der Folge verfestigen sich abgeschottete Teilöffentlichkeiten, in denen nicht mehr um das bessere Argument gerungen, sondern lediglich die eigene Gewissheit bestätigt wird. Wenn jedoch selbst über empirische Grundtatsachen kein Konsens mehr besteht, droht dem demokratischen Kompromiss das Fundament zu entgleiten.

Um diese Erosion aufzuhalten, bedarf es eines doppelten Ansatzes. Einerseits sind verbindliche europäische Transparenzpflichten für Empfehlungsalgorithmen sowie eine nachhaltige Stärkung unabhängigen, qualitätsgesicherten Journalismus unverzichtbar. Andererseits bleibt Medienkompetenz im Sinne aufgeklärter Quellenkritik eine lebenslange Bildungsaufgabe. Nur wenn technologische Regulierung und mündige Bürgerschaft Hand in Hand gehen, lässt sich die Vielfalt digitaler Teilhabe bewahren, ohne den gemeinsamen demokratischen Gesprächsfaden zu zerreißen.`,
      modelSolutionNotesDe: 'Stilsicheres C2-Niveau: komplexe Hypotaxen, gehobene Konnektoren (indessen, freilich, gleichwohl), präzise Fachterminologie.',
    },
    {
      theme: 'Wissenschaft & Bildung',
      taskType: 'Akademische Erörterung (telc Deutsch C2)',
      title: 'Zwischen Praxisnutzen und Erkenntnisfreiheit: Welchen Auftrag hat die Universität im 21. Jahrhundert?',
      situationDe: 'Hochschulen stehen zunehmend unter dem Druck, verwertbare Arbeitsmarktkompetenzen und rasch anwendbare Innovationen zu liefern, während die Grundlagenforschung um langfristige Finanzierung ringt.',
      situationAr: 'تواجه الجامعات ضغطاً متزايداً لتقديم مهارات عملية فورية لسوق العمل مقابل حرية البحث الأساسي. اكتب مقالاً تحليلياً معمقاً بمستوى C2.',
      instructionsDe: 'Schreiben Sie eine anspruchsvolle akademische Stellungnahme (mindestens 250 Wörter).',
      register: 'formell',
      minWords: 250,
      contentPoints: [
        'Skizzieren Sie das Spannungsfeld zwischen dem humboldtschen Bildungsideal und ökonomischer Verwertbarkeit.',
        'Erläutern Sie die gesellschaftliche Bedeutung anwendungsorientierter Hochschulbildung.',
        'Begründen Sie, weshalb zweckfreie Grundlagenforschung langfristig unverzichtbar bleibt.',
        'Formulieren Sie ein zukunftsfähiges Leitbild für moderne Universitäten.',
      ],
      redemittel: [
        { category: 'Problemaufriss', phrases: ['Seit Jahrzehnten oszilliert die hochschulpolitische Debatte zwischen zwei Leitvorstellungen: …', 'Was auf den ersten Blick als unversöhnlicher Gegensatz erscheint, erweist sich bei näherer Betrachtung als produktives Spannungsfeld.'] },
        { category: 'Schlussfolgerung', phrases: ['Eine Gesellschaft, die Bildung auf kurzfristige Verwertbarkeit verengt, untergräbt langfristig ihre eigene Innovationsfähigkeit.'] },
      ],
      modelSolution: `Kaum eine Institution verkörpert das Spannungsverhältnis zwischen zeitloser Erkenntnissuche und unmittelbarer gesellschaftlicher Nützlichkeit so deutlich wie die Universität. Während Politik und Wirtschaft angesichts verschärfter globaler Konkurrenz rasch verwertbare Qualifikationen und marktfähige Innovationen einfordern, mahnen Wissenschaftlerinnen die Wahrung zweckfreier Grundlagenforschung sowie einer umfassenden Persönlichkeitsbildung an.

Dass Hochschulen sich den realen Anforderungen des Arbeitsmarkts nicht verschließen dürfen, liegt auf der Hand. Da heute ein wesentlich größerer Anteil jedes Jahrgangs ein Studium aufnimmt als noch vor fünfzig Jahren, erfüllen Studiengänge zwangsläufig auch eine berufsqualifizierende Funktion. Praxisprojekte, interdisziplinäre Fallstudien und die Vermittlung digitaler Methodenkompetenz erleichtern den Übergang ins Erwerbsleben und stärken die wirtschaftliche Leistungsfähigkeit der gesamten Gesellschaft.

Gleichwohl wäre eine einseitige Ausrichtung der Wissenschaft auf kurzfristigen Nutzen fatal. Die Geschichte wegweisender Entdeckungen – von der Quantenmechanik bis zu modernen mRNA-Impfstoffen – belegt eindrucksvoll, dass bahnbrechende Anwendungen fast immer aus scheinbar zweckfreier Grundlagenforschung hervorgehen, deren Potenzial zum Zeitpunkt ihrer Entstehung niemand absehen konnte. Ebenso wenig lassen sich demokratische Urteilskraft, ethische Reflexion und intellektuelle Unabhängigkeit auf bloße Kennzahlen der Beschäftigungsfähigkeit reduzieren.

Ein tragfähiges Leitbild für die Universität des 21. Jahrhunderts überwindet daher die falsche Alternative zwischen Elfenbeinturm und Berufsausbildungsstätte. Durch verlässliche Grundfinanzierung für offene Forschung einerseits und praxisnahe, methodenstarke Lehrangebote andererseits bewahrt die Hochschule jene intellektuelle Freiheit, aus der langfristig auch der größte gesellschaftliche Nutzen erwächst.`,
      modelSolutionNotesDe: 'Ausgezeichnete C2-Essayistik mit historischer Perspektive, souveränem Nominalstil und überzeugender Synthese.',
    },
    {
      theme: 'Wirtschaft & Arbeitsmarkt',
      taskType: 'Kritische Stellungnahme (telc Deutsch C2)',
      title: 'Wachstumsgrenzen und Wohlstand: Lässt sich ökologische Transformation mit sozialer Stabilität vereinen?',
      situationDe: 'Wirtschaftswissenschaftler streiten darüber, ob grünes Wachstum durch technische Innovation ausreicht oder ob tiefgreifende Änderungen unseres Wohlstandsverständnisses nötig sind.',
      situationAr: 'هل يكفي «النمو الأخضر» التقني لتحقيق الاستدامة أم نحتاج لإعادة تعريف مفهوم الرفاهية؟ اكتب تحليلاً نقدياً بمستوى C2.',
      instructionsDe: 'Verfassen Sie eine differenzierte C2-Stellungnahme (mindestens 250 Wörter).',
      register: 'formell',
      minWords: 250,
      contentPoints: [
        'Stellen Sie die Kontroverse zwischen „Green Growth“ und Postwachstumsansätzen präzise dar.',
        'Analysieren Sie Potenziale und Grenzen technologischer Effizienzsteigerungen (Rebound-Effekt).',
        'Diskutieren Sie soziale Voraussetzungen für die Akzeptanz wirtschaftlicher Transformation.',
        'Skizzieren Sie ein erweitertes Wohlstandsverständnis jenseits des reinen Bruttoinlandsprodukts.',
      ],
      redemittel: [
        { category: 'Differenzierung C2', phrases: ['In der ökonomischen Klimadebatte stehen sich zwei Paradigmen gegenüber …', 'Empirische Daten deuten indessen darauf hin, dass Effizienzgewinne häufig durch steigende Konsummengen aufgezehrt werden.'] },
        { category: 'Fazit', phrases: ['Entscheidend wird sein, Wohlstand künftig stärker anhand von Lebensqualität, Gesundheit und Zeitwohlstand zu bemessen.'] },
      ],
      modelSolution: `Die Frage, ob sich wirtschaftliche Prosperität dauerhaft vom Ressourcenverbrauch und von Treibhausgasemissionen entkoppeln lässt, zählt zu den zentralen ökonomischen Schlüsselfragen unserer Epoche. Während Vertreter des sogenannten „grünen Wachstums“ auf technologische Sprünge, erneuerbare Energien und Kreislaufwirtschaft setzen, bezweifeln Postwachstumsökonomen, dass ein endloses quantitatives Wachstum auf einem begrenzten Planeten überhaupt realisierbar sei.

Unbestreitbar haben technologische Durchbrüche in den letzten Jahren bemerkenswerte Fortschritte ermöglicht: Die Kosten für Solar- und Windenergie sind dramatisch gesunken, und moderne Produktionsverfahren arbeiten erheblich energieeffizienter als noch vor einer Generation. Dennoch offenbart die empirische Forschung ein hartnäckiges Hindernis – den sogenannten Rebound-Effekt. Werden Produkte oder Antriebe sparsamer, führt dies häufig zu intensiverer Nutzung oder größeren Geräten, wodurch ein Teil der ökologischen Einsparungen wieder zunichtegemacht wird.

Auf der anderen Seite stoßen radikale Schrumpfungskonzepte zu Recht auf massive soziale Vorbehalte. In hoch arbeitsteiligen Gesellschaften hängen Beschäftigung, Rentensysteme und öffentliche Investitionen bislang eng an wirtschaftlicher Dynamik. Eine Transformation, die breiten Bevölkerungsschichten als bloßer Wohlstandsverlust erscheint, riskiert den Verlust demokratischer Legitimation.

Zukunftsfähig erscheint daher eine selektive Neuausrichtung unseres Wohlstandsbegriffs: Während klimafreundliche Branchen, Pflege, Bildung und nachhaltige Infrastruktur gezielt wachsen sollten, bedarf es in ressourcenintensiven Sektoren klarer ökologischer Leitplanken. Misst eine Gesellschaft ihren Erfolg nicht mehr allein am Bruttoinlandsprodukt, sondern ebenso an Gesundheit, Bildungsgerechtigkeit und intakter Natur, verliert der Wandel seinen bedrohlichen Charakter und wird als gesellschaftlicher Fortschritt erfahrbar.`,
      modelSolutionNotesDe: 'Fundierte ökonomische Fachsprache (Rebound-Effekt, Entkopplung, Legitimation), hohe kohäsive Dichte.',
    },
    {
      theme: 'Umwelt, Klima & Ethik',
      taskType: 'Philosophisch-ethischer Essay (telc Deutsch C2)',
      title: 'Technologischer Fortschritt und Verantwortung: Wo liegen die ethischen Grenzen moderner Biotechnologie?',
      situationDe: 'Verfahren wie die Genschere CRISPR versprechen die Heilung schwerer Erbkrankheiten, werfen jedoch tiefgreifende moralische Fragen zu Eingriffen in die menschliche Natur auf.',
      situationAr: 'تعد تقنيات تعديل الجينات بعلاج أمراض وراثية خطيرة لكنها تثير أسئلة أخلاقية عميقة حول حدود التدخل في الطبيعة البشرية.',
      instructionsDe: 'Verfassen Sie einen tiefgründigen, abgewogenen Essay (mindestens 250 Wörter).',
      register: 'formell',
      minWords: 250,
      contentPoints: [
        'Stellen Sie die medizinischen Durchbrüche moderner Gentechnik sachlich dar.',
        'Unterscheiden Sie ethisch zwischen somatischer Therapie (Heilung) und Keimbahneingriffen bzw. Optimierung.',
        'Diskutieren Sie Risiken neuer sozialer Ungleichheit durch käufliches „Enhancement“.',
        'Plädieren Sie für klare internationale ethische Leitplanken.',
      ],
      redemittel: [
        { category: 'Ethische Unterscheidung', phrases: ['Eine redliche ethische Bewertung verlangt zwingend eine Differenzierung zwischen … und …', 'Spätestens dort, wo medizinische Heilung in gezielte Optimierung umschlägt, berührt Technik den Kern menschlicher Würde.'] },
        { category: 'Schluss', phrases: ['Technisches Können darf niemals stillschweigend zum moralischen Sollen erhoben werden.'] },
      ],
      modelSolution: `Mit der Entwicklung präziser molekularbiologischer Verfahren wie der Genschere CRISPR hat die Medizin eine historische Schwelle überschritten. Schwere erbliche Blut- oder Stoffwechselerkrankungen, die über Jahrhunderte als unheilbar galten, rücken erstmals in den Bereich gezielter therapeutischer Korrektur. Zugleich zwingt dieser rasante Fortschritt Gesellschaften weltweit zu einer grundsätzlichen Verständigung darüber, welche Eingriffe in das menschliche Erbgut moralisch vertretbar sind.

Eine fundierte ethische Urteilsbildung verlangt zunächst eine klare Trennung zwischen somatischen Gentherapien und Eingriffen in die menschliche Keimbahn. Werden defekte Gene ausschließlich in Körperzellen eines erkrankten Menschen korrigiert, um schweres Leid zu lindern, entspricht dies dem klassischen Heilungsauftrag der Medizin. Ganz anders verhält es sich indessen bei dauerhaften Veränderungen an Keimzellen, deren unvorhersehbare Langzeitfolgen ohne Einwilligung an alle nachfolgenden Generationen weitergegeben würden.

Noch brisanter wird die Debatte dort, wo die Grenze zwischen medizinischer Therapie und gezielter Selbstoptimierung – dem sogenannten „Enhancement“ – zu verschwimmen droht. Sollten genetische Modifikationen künftig käuflich erworben werden können, um kognitive oder physische Eigenschaften zu steigern, entstünde eine tiefgreifende biologische Klassengesellschaft, in der soziale Ungleichheit buchstäblich ins Erbgut eingeschrieben wäre. Zudem droht der Leistungsdruck auf Eltern und Kinder ins Unermessliche zu wachsen, wenn menschliche Unvollkommenheit zunehmend als vermeidbarer Makel gedeutet wird.

Daraus folgt ein klares ethisches Prinzip: Technisches Können darf niemals ungeprüft zum moralischen Dürfen erhoben werden. Verbindliche internationale Abkommen, transparente Ethikkommissionen und eine breite öffentliche Debatte sind unerlässlich, damit biotechnologischer Fortschritt der Heilung von Krankheiten dient, ohne die Unverfügbarkeit und Würde des Menschen preiszugeben.`,
      modelSolutionNotesDe: 'Herausragendes C2-Niveau: philosophische Präzision, klare Begriffsdifferenzierung, kraftvolle Schlussformel.',
    },
  ],
};

/* ============================================================================
 * 5. SPRECHEN (C1 & C2 · 4 COMPLETE 3-PART ACADEMIC SETS)
 * ============================================================================ */

export const ADV_SPRECHEN_SETS: readonly TelcSprechenSet[] = [
  {
    theme: 'Medien & Digitalisierung',
    title: 'telc C1/C2 Mündliche Prüfung · Fachpräsentation, Debatte & Problemlösung',
    topicSummaryDe: 'Teil 1: Kurzvortrag über digitale Medienkompetenz · Teil 2: Kritische Diskussion zu KI & Datenschutz · Teil 3: Hochschul-Leitlinie gemeinsam erarbeiten.',
    parts: [
      {
        partNumber: 1,
        title: 'Akademische Präsentation (ca. 3 Minuten)',
        taskDescriptionDe: 'Halte einen strukturierten Kurzvortrag zum Thema „Chancen und Grenzen künstlicher Intelligenz in der Bildung“ und beantworte anschließend Rückfragen.',
        taskDescriptionAr: 'قدّم عرضاً أكاديمياً منظماً حول فرص وحدود الذكاء الاصطناعي في التعليم ثم أجب عن أسئلة المتابعة.',
        guidingQuestions: [
          'Welche konkreten Anwendungsmöglichkeiten siehst du im Lernalltag?',
          'Welche methodischen und ethischen Risiken müssen kritisch betrachtet werden?',
          'Wie lautet deine begründete persönliche Einschätzung?',
        ],
        redemittel: [
          { de: 'Mein heutiger Kurzvortrag widmet sich der Frage, inwieweit …', ar: 'يُكرّس عرضي اليوم لمناقشة مدى ...' },
          { de: 'Einerseits eröffnet diese Technologie …, andererseits gilt es zu berücksichtigen, dass …', ar: 'من ناحية تفتح هذه التقنية ... ومن ناحية أخرى ينبغي مراعاة أن ...' },
          { de: 'Abschließend möchte ich festhalten, dass … Für Rückfragen stehe ich gern zur Verfügung.', ar: 'ختاماً أود التأكيد على أن ... وأنا جاهز للإجابة عن أسئلتكم.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Ich möchte zunächst kurz definieren, wo KI-Systeme im Studium sinnvoll unterstützen – etwa beim Strukturieren von Quellen – und anschließend beleuchten, warum eigenständiges Argumentieren unverzichtbar bleibt.' },
          { speaker: 'Prüfling B', text: 'Vielen Dank für Ihren präzisen Vortrag! Wie ließe sich Ihrer Ansicht nach verhindern, dass Studierende Quellen ungeprüft übernehmen?' },
        ],
      },
      {
        partNumber: 2,
        title: 'Kritische Diskussion (ca. 4–5 Minuten)',
        taskDescriptionDe: 'Kontroverse: „Sollten soziale Netzwerke eine verpflichtende Klarnamenpflicht einführen, um Hassrede einzudämmen?“',
        taskDescriptionAr: 'نقاش نقدي: هل ينبغي فرض استخدام الأسماء الحقيقية في شبكات التواصل للحد من خطاب الكراهية؟',
        guidingQuestions: [
          'Würde eine Klarnamenpflicht das Diskussionsklima tatsächlich verbessern?',
          'Welche schützenswerten Gründe gibt es für Anonymität im Netz?',
          'Welche wirksameren Alternativen existieren?',
        ],
        redemittel: [
          { de: 'Ihr Einwand hat durchaus Gewicht, greift meines Erachtens jedoch in einem Punkt zu kurz: …', ar: 'اعتراضك له وزنه بالفعل، لكنه برأيي يغفل نقطة مهمة وهي ...' },
          { de: 'Aus rechtsstaatlicher Perspektive ist Anonymität für Whistleblower und Schutzsuchende unverzichtbar.', ar: 'من منظور دولة القانون، تبقى إخفاء الهوية ضرورة لحماية المبلّغين والضعفاء.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Meiner Überzeugung nach senkt Anonymität die Hemmschwelle für Beleidigungen erheblich – wer mit seinem Namen steht, argumentiert respektvoller.' },
          { speaker: 'Prüfling B', text: 'Empirische Studien zeigen leider, dass auch unter Klarnamen massiv gehetzt wird. Gleichzeitig gefährdet eine Klarnamenpflicht Menschen in autoritären Staaten.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Gemeinsame Problemlösung (ca. 4 Minuten)',
        taskDescriptionDe: 'Als Mitglieder einer Hochschulkommission sollt ihr 4 verbindliche Leitlinien für den fairen Einsatz digitaler Hilfsmittel in Seminaren verabschieden.',
        taskDescriptionAr: 'بصفتكما عضوين في لجنة جامعية، اتفقا على 4 قواعد ملزمة للاستخدام العادل للأدوات الرقمية في الندوات.',
        guidingQuestions: ['Welche Nutzung ist erlaubt?', 'Wie wird Transparenz dokumentiert?', 'Wie werden Prüfungen fair angepasst?'],
        redemittel: [
          { de: 'Lassen Sie uns zunächst einen gemeinsamen Grundkonsens festhalten: …', ar: 'دعنا نثبت أولاً توافقاً أساسياً مشتركاً ...' },
          { de: 'Als tragfähigen Kompromiss schlage ich vor, dass wir … festschreiben.', ar: 'كحل وسط قابل للتطبيق أقترح أن نُقرّ ...' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Ich plädiere dafür, dass Sprachkorrektur und Brainstorming zulässig bleiben, solange ein kurzer Anhang die verwendeten Prompts dokumentiert.' },
          { speaker: 'Prüfling B', text: 'Einverstanden! Ergänzen wir das um ein verpflichtendes zehnminütiges Kolloquium bei Abschlussarbeiten – dann haben wir eine sehr ausgewogene Regelung.' },
        ],
      },
    ],
  },
  {
    theme: 'Wissenschaft & Bildung',
    title: 'telc C1/C2 Mündliche Prüfung · Hochschulbildung, Chancengleichheit & Reform',
    topicSummaryDe: 'Teil 1: Kurzvortrag über lebenslanges Lernen · Teil 2: Diskussion über Studiengebühren & Finanzierung · Teil 3: Mentoring-Konzept entwickeln.',
    parts: [
      {
        partNumber: 1,
        title: 'Akademische Präsentation',
        taskDescriptionDe: 'Präsentiere das Thema „Bedeutung des lebenslangen Lernens in einer sich rasch wandelnden Wissensgesellschaft“.',
        taskDescriptionAr: 'قدّم عرضاً حول أهمية التعلم مدى الحياة في مجتمع المعرفة سريع التغير.',
        guidingQuestions: ['Warum genügt eine einmalige Erstausbildung heute oft nicht mehr?', 'Welche Verantwortung tragen Arbeitgeber und Staat?', 'Welche Lernformen bewähren sich besonders?'],
        redemittel: [
          { de: 'Die Halbwertszeit beruflichen Fachwissens verkürzt sich zusehends, weshalb …', ar: 'يتقلص العمر الافتراضي للمعرفة المهنية بشكل متسارع، ولذلك ...' },
          { de: 'Hervorzuheben ist insbesondere die Rolle modularer Weiterbildungsangebote.', ar: 'تبرز بشكل خاص أهمية برامج التدريب المستمر المرنة.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Lebenslanges Lernen ist längst kein Luxus mehr, sondern Voraussetzung beruflicher Handlungsfähigkeit. Entscheidend ist jedoch, dass Weiterbildung auch zeitlich und finanziell zugänglich bleibt.' },
          { speaker: 'Prüfling B', text: 'Wie motiviert man Beschäftigte, die nach einem anstrengenden Arbeitstag wenig Energie für Abendkurse haben?' },
        ],
      },
      {
        partNumber: 2,
        title: 'Kritische Diskussion: Gebührenfreies Studium?',
        taskDescriptionDe: 'Diskutiert, ob ein Hochschulstudium grundsätzlich gebührenfrei bleiben sollte oder ob einkommensabhängige Beiträge sinnvoll wären.',
        taskDescriptionAr: 'ناقشا ما إذا كان يجب أن تبقى الدراسة الجامعية مجانية بالكامل أم فرض مساهمات حسب الدخل.',
        guidingQuestions: ['Sichert Gebührenfreiheit Chancengerechtigkeit?', 'Wären nachgelagerte Beiträge nach dem Berufseinstieg fair?', 'Wie lassen sich Hochschulen nachhaltig finanzieren?'],
        redemittel: [
          { de: 'Zwar brächten Beiträge zusätzliche Mittel, doch würden sie Studierende aus einkommensschwächeren Haushalten abschrecken.', ar: 'رغم أن الرسوم توفر تمويلاً إضافياً، إلا أنها قد تثني الطلبة ذوي الدخل المحدود.' },
          { de: 'Bildung ist ein öffentliches Gut, von dem die gesamte Gesellschaft über Steuereinnahmen profitiert.', ar: 'التعليم منفعة عامة تستفيد منها الدولة والمجتمع بأكمله.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Gebührenfreie Hochschulen sind ein zentrales Fundament sozialer Durchlässigkeit – Bildung darf nicht vom Geldbeutel der Eltern abhängen.' },
          { speaker: 'Prüfling B', text: 'Dem stimme ich zu; gleichzeitig müssen wir über eine verlässliche staatliche Grundfinanzierung sprechen, damit die Lehrqualität nicht leidet.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Gemeinsame Problemlösung: Studienstart-Programm für internationale Studierende',
        taskDescriptionDe: 'Entwickelt gemeinsam ein wirksames Semester-Einstiegsprogramm, um Studienabbrüche internationaler Studierender zu verringern.',
        taskDescriptionAr: 'طوّرا معاً برنامجاً فعالاً لبدء الفصل الدراسي لتقليل تعثر الطلبة الدوليين.',
        guidingQuestions: ['Welche sprachlichen und fachlichen Angebote brauchen Erstsemester?', 'Wie binden wir Studierende höherer Semester ein?', 'Wie messen wir den Erfolg?'],
        redemittel: [
          { de: 'Priorität sollte meines Erachtens eine fachbegleitende Schreib- und Sprachberatung haben.', ar: 'ينبغي أن تكون الأولوية لاستشارات الكتابة الأكاديمية واللغة التخصصية.' },
          { de: 'Ergänzen wir dies durch feste Tandem-Partnerschaften ab der ersten Woche!', ar: 'لنضف إلى ذلك شراكات لغوية (Tandem) ثابتة منذ الأسبوع الأول!' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Wir sollten schon zwei Wochen vor Vorlesungsbeginn ein Orientierungsmodul zu wissenschaftlichem Zitieren und Prüfungsanmeldung anbieten.' },
          { speaker: 'Prüfling B', text: 'Hervorragend! Und wenn jede neue Person einen Mentor aus dem höheren Fachsemester erhält, sinken die Hemmschwellen drastisch.' },
        ],
      },
    ],
  },
  {
    theme: 'Wirtschaft & Arbeitsmarkt',
    title: 'telc C1/C2 Mündliche Prüfung · Arbeitswelt der Zukunft & Personalstrategie',
    topicSummaryDe: 'Teil 1: Kurzvortrag über Fachkräftesicherung · Teil 2: Diskussion zur Vier-Tage-Woche · Teil 3: Maßnahmenpaket gegen Fluktuation.',
    parts: [
      {
        partNumber: 1,
        title: 'Akademische Präsentation',
        taskDescriptionDe: 'Stelle systematisch dar, welche Strategien gegen den demografisch bedingten Fachkräftemangel in Deutschland wirksam sind.',
        taskDescriptionAr: 'اشرح بشكل منهجي الاستراتيجيات الفعالة لمواجهة نقص الكفاءات المرتبط بالتحول الديموغرافي في ألمانيا.',
        guidingQuestions: ['Welche Rolle spielen inländische Potenziale (Weiterbildung, Kinderbetreuung)?', 'Was muss sich bei der qualifizierten Zuwanderung verbessern?', 'Welchen Beitrag leistet Automatisierung?'],
        redemittel: [
          { de: 'Um diese strukturelle Lücke zu schließen, bedarf es eines ineinandergreifenden Maßnahmenbündels.', ar: 'لسد هذه الفجوة الهيكلية نحتاج إلى حزمة متكاملة من الإجراءات.' },
          { de: 'Entscheidend ist der Abbau bürokratischer Hürden bei der Berufsanerkennung.', ar: 'الأمر الحاسم هو تقليص العقبات البيروقراطية في معادلة الشهادات.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Keine einzelne Maßnahme löst das Problem allein: Wir brauchen sowohl bessere Kinderbetreuung und Weiterbildung im Inland als auch deutlich schnellere Anerkennungsverfahren für ausländische Fachkräfte.' },
          { speaker: 'Prüfling B', text: 'Welche Rolle weisen Sie dabei betrieblichen Sprachkursen zu?' },
        ],
      },
      {
        partNumber: 2,
        title: 'Kritische Diskussion: Bedingungsloses Grundeinkommen oder gezielte Förderung?',
        taskDescriptionDe: 'Erörtert Pro und Kontra eines bedingungslosen Grundeinkommens angesichts fortschreitender Automatisierung.',
        taskDescriptionAr: 'ناقشا مزايا وعيوب الدخل الأساسي غير المشروط في عصر الأتمتة.',
        guidingQuestions: ['Fördert ein Grundeinkommen Kreativität und Weiterbildung?', 'Wie wäre ein solches Modell finanzierbar?', 'Drohen Fehlanreize auf dem Arbeitsmarkt?'],
        redemittel: [
          { de: 'So verlockend die Idee existenzieller Absicherung wirkt, bleibt die Finanzierungsfrage bislang ungelöst.', ar: 'رغم جاذبية فكرة الأمان المعيشي، تبقى مسألة التمويل دون حل واضح حتى الآن.' },
          { de: 'Gezielte Investitionen in Bildung und Weiterbildung entfalten eine nachhaltigere Wirkung.', ar: 'الاستثمار الموجه في التعليم والتأهيل يحقق أثراً أكثر استدامة.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Ein Grundeinkommen gäbe Menschen die Freiheit, sich beruflich neu zu orientieren oder ehrenamtlich zu engagieren.' },
          { speaker: 'Prüfling B', text: 'Dem halte ich entgegen, dass eine Gießkannen-Finanzierung enorme Steuern erforderte und gezielte Unterstützung Bedürftiger schwächen könnte.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Gemeinsame Problemlösung: Bindungsstrategie für ein Klinikum',
        taskDescriptionDe: 'Ein mittelgroßes Krankenhaus verzeichnet hohe Fluktuation in der Pflege. Einigt euch auf ein realistisches 3-Punkte-Maßnahmenpaket.',
        taskDescriptionAr: 'يشهد مستشفى متوسط استقالات مرتفعة في التمريض. اتفقا على خطة واقعية من 3 نقاط لتحسين الاستقرار الوظيفي.',
        guidingQuestions: ['Wie machen wir Dienstpläne verlässlicher?', 'Welche Entwicklungsperspektiven bieten wir?', 'Wie entlasten wir Pflegekräfte von Bürokratie?'],
        redemittel: [
          { de: 'An erster Stelle sollten wir verbindliche Ausfallkonzepte etablieren, damit freie Tage wirklich frei bleiben.', ar: 'في المقام الأول يجب وضع خطط بديلة موثوقة لضمان احترام أيام الإجازة.' },
          { de: 'Wenn wir zusätzlich digitale Dokumentation einführen, gewinnen wir spürbar Zeit für die Patienten.', ar: 'وإذا أضفنا التوثيق الرقمي نوفر وقتاً ملموساً لرعاية المرضى.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Mein erster Vorschlag ist ein Springerpool, damit Pflegekräfte nicht ständig aus dem wohlverdienten Frei gerufen werden.' },
          { speaker: 'Prüfling B', text: 'Sehr stark! Kombiniert mit bezahlten Fachweiterbildungen und besserer Kinderbetreuung am Klinikum entsteht ein überzeugendes Gesamtpaket.' },
        ],
      },
    ],
  },
  {
    theme: 'Umwelt, Klima & Ethik',
    title: 'telc C1/C2 Mündliche Prüfung · Klimagerechtigkeit, Ethik & Stadt der Zukunft',
    topicSummaryDe: 'Teil 1: Kurzvortrag über Kreislaufwirtschaft · Teil 2: Diskussion zu Tempolimit & CO2-Bepreisung · Teil 3: Klimakonzept für die Kommune.',
    parts: [
      {
        partNumber: 1,
        title: 'Akademische Präsentation',
        taskDescriptionDe: 'Halte einen Kurzvortrag über das Konzept der Kreislaufwirtschaft („Circular Economy“) und erläutere Hindernisse sowie Chancen.',
        taskDescriptionAr: 'قدّم عرضاً علمياً حول مفهوم الاقتصاد الدائري مع توضيح العقبات والفرص.',
        guidingQuestions: ['Worin unterscheidet sich die Kreislaufwirtschaft vom linearen Modell?', 'Welche Rolle spielt das Recht auf Reparatur?', 'Welche wirtschaftlichen Chancen ergeben sich?'],
        redemittel: [
          { de: 'Das lineare Modell „produzieren, nutzen, wegwerfen“ stößt angesichts endlicher Rohstoffe an Grenzen.', ar: 'يصل النموذج الخطي (إنتاج، استهلاك، رمي) إلى حدوده مع ندرة الموارد.' },
          { de: 'Nur wenn Langlebigkeit ökonomisch belohnt wird, setzt sich nachhaltiges Design durch.', ar: 'عندما يُكافأ التصميم المتين اقتصادياً فقط، يصبح الاستدامة هو القاعدة.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Echte Kreislaufwirtschaft beginnt nicht erst bei der Mülltonne, sondern beim modularen Produktdesign. Dadurch sinkt auch die Importabhängigkeit bei seltenen Rohstoffen.' },
          { speaker: 'Prüfling B', text: 'Wären Verbraucher Ihrer Meinung nach bereit, für reparierbare Geräte anfangs etwas mehr zu zahlen?' },
        ],
      },
      {
        partNumber: 2,
        title: 'Kritische Diskussion: CO2-Preis vs. Ordnungsrecht',
        taskDescriptionDe: 'Diskutiert, ob marktwirtschaftliche Anreize (CO2-Bepreisung + Klimageld) oder klare gesetzliche Verbote der wirksamere Weg im Klimaschutz sind.',
        taskDescriptionAr: 'ناقشا أيهما أكثر فعالية في حماية المناخ: الحوافز السعرية والتعويض أم القوانين والمنع المباشر؟',
        guidingQuestions: ['Wie wirkt ein steigender CO2-Preis auf Innovationen?', 'Wie schützt man einkommensschwache Haushalte?', 'Wann sind verbindliche Grenzwerte unverzichtbar?'],
        redemittel: [
          { de: 'Marktanreize fördern technologische Offenheit, bedürfen jedoch zwingend einer sozialen Abfederung.', ar: 'الحوافز السوقية تشجع الابتكار لكنها تتطلب بالضرورة حماية اجتماعية موازية.' },
          { de: 'Bei langfristiger Infrastrukturplanung geben klare gesetzliche Standards Investoren die nötige Planungssicherheit.', ar: 'في البنية التحتية طويلة المدى توفر المعايير القانونية الواضحة أماناً للتخطيط.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Ein verlässlicher CO2-Preis mit sozialer Rückerstattung über ein Klimageld lenkt Investitionen effizient und fair zugleich.' },
          { speaker: 'Prüfling B', text: 'Das stimmt, aber bei Gebäudestandards oder Schadstoffgrenzwerten braucht es ergänzend verbindliche gesetzliche Vorgaben.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Gemeinsame Problemlösung: Klimaanpassung im Stadtviertel',
        taskDescriptionDe: 'Eure Gemeinde verfügt über 500.000 Euro für lokale Klimaanpassung. Entscheidet gemeinsam, wie das Budget am wirkungsvollsten eingesetzt wird.',
        taskDescriptionAr: 'تمتلك بلديتكما 500 ألف يورو للتكيف المناخي المحلي. قررا معاً كيفية استثمار الميزانية بأعلى فاعلية.',
        guidingQuestions: ['Entsiegelung & Stadtbäume vs. Trinkbrunnen & Hitzeschutz für Senioren?', 'Wie binden wir Bürgerinnen und Geschäfte ein?', 'Welche Sofortmaßnahmen wirken schon im nächsten Sommer?'],
        redemittel: [
          { de: 'Angesichts des begrenzten Budgets sollten wir Maßnahmen mit doppeltem Nutzen priorisieren.', ar: 'في ظل الميزانية المحدودة ينبغي إعطاء الأولوية للمشاريع ذات الفائدة المزدوجة.' },
          { de: 'Halten wir fest: 60 Prozent fließen in Entsiegelung und Bäume, 40 Prozent in Hitzeschutz und Förderung.', ar: 'لنتفق إذن: 60% للتشجير وإزالة الإسفلت، و40% للحماية من الحر ودعم السكان.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling A', text: 'Ich schlage vor, den größten Teil in die Entsiegelung zentraler Plätze und schattenspendende Bäume zu investieren – das hilft bei Hitze und Starkregen zugleich.' },
          { speaker: 'Prüfling B', text: 'Sehr überzeugend! Mit dem verbleibenden Budget finanzieren wir öffentliche Trinkbrunnen und ein Förderprogramm für begrünte Innenhöfe.' },
        ],
      },
    ],
  },
];
