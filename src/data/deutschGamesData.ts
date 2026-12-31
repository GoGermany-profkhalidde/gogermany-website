import { VOCAB_ENTRIES } from './vocabData';

export type DeutschGameId =
  | 'wortschatz'
  | 'artikel'
  | 'verben-praepositionen'
  | 'synonyme'
  | 'antonyme'
  | 'satzbau'
  | 'paraphrase-memory'
  | 'hoerverstehen'
  | 'woerter-bilder'
  | 'redewendungen'
  | 'pflege-ausbildung';

export interface McGameItem {
  id: string;
  promptDe: string;
  hintAr?: string;
  contextDe?: string;
  options: string[];
  correctIndex: number;
  explanationDe: string;
}

export interface ArticleGameItem {
  id: string;
  word: string;
  plural?: string;
  arabic: string;
  correctArticle: 'der' | 'die' | 'das';
  exampleDe: string;
  ruleTipDe: string;
}

export interface SatzbauGameItem {
  id: string;
  promptAr: string;
  grammarFocusDe: string;
  tokens: string[];
  solution: string;
}

export interface ParaphrasePairItem {
  id: string;
  statementDe: string;
  paraphraseDe: string;
  hintAr: string;
}

export interface HoerenGameItem {
  id: string;
  titleDe: string;
  speakerTextDe: string;
  questionDe: string;
  options: string[];
  correctIndex: number;
  explanationDe: string;
}

export type PictureSvgKey =
  | 'apfel'
  | 'haus'
  | 'zug'
  | 'buch'
  | 'uhr'
  | 'fahrrad'
  | 'schluessel'
  | 'koffer'
  | 'brief'
  | 'regenschirm'
  | 'tasse'
  | 'stethoskop';

export interface PictureWordItem {
  id: string;
  svgKey: PictureSvgKey;
  arabic: string;
  options: string[];
  correctIndex: number;
  exampleDe: string;
}

// 1. Wortschatz (A2–B1) — derived from real local VOCAB_ENTRIES + curated distractors
const A2_B1_VOCAB_POOL = VOCAB_ENTRIES.filter((entry) => entry.level === 'B1').slice(0, 16);

export const WORTSCHATZ_ITEMS: McGameItem[] = A2_B1_VOCAB_POOL.map((entry, idx) => {
  const distractors = A2_B1_VOCAB_POOL.filter((other) => other.id !== entry.id)
    .slice(idx % 4, (idx % 4) + 3)
    .map((d) => (d.article ? `${d.article} ${d.word}` : d.word));
  const correctLabel = entry.article ? `${entry.article} ${entry.word}` : entry.word;
  const rawOptions = [correctLabel, ...distractors];
  const shift = idx % rawOptions.length;
  const rotated = [...rawOptions.slice(shift), ...rawOptions.slice(0, shift)];
  const correctIndex = rotated.indexOf(correctLabel);

  return {
    id: `ws-${entry.id}`,
    promptDe: entry.germanExplanation,
    hintAr: entry.arabic,
    contextDe: entry.example.replace(new RegExp(entry.word, 'gi'), '________'),
    options: rotated,
    correctIndex,
    explanationDe: `${correctLabel} — Beispiel: „${entry.example}“`,
  };
});

// 2. Artikel (A2–B1) — derived directly from real noun entries in VOCAB_ENTRIES
const NOUN_ENTRIES = VOCAB_ENTRIES.filter(
  (entry): entry is typeof entry & { article: 'der' | 'die' | 'das' } =>
    entry.article === 'der' || entry.article === 'die' || entry.article === 'das'
).slice(0, 20);

function getGenderTip(word: string, article: 'der' | 'die' | 'das'): string {
  const lower = word.toLowerCase();
  if (lower.endsWith('ung') || lower.endsWith('heit') || lower.endsWith('keit') || lower.endsWith('tion')) {
    return 'Tipp: Nomen auf -ung, -heit, -keit, -tion sind immer feminin (die).';
  }
  if (lower.endsWith('ium') || lower.endsWith('ment') || lower.endsWith('chen')) {
    return 'Tipp: Nomen auf -ium, -ment, -chen sind in der Regel neutral (das).';
  }
  if (article === 'der') return 'Maskulines Nomen (der) – am besten immer direkt mit Artikel lernen.';
  if (article === 'die') return 'Feminines Nomen (die) – Plural häufig mit -n oder -en.';
  return 'Neutrales Nomen (das) – merke dir Artikel und Plural zusammen.';
}

export const ARTIKEL_ITEMS: ArticleGameItem[] = NOUN_ENTRIES.map((entry) => ({
  id: `art-${entry.id}`,
  word: entry.word,
  plural: entry.plural,
  arabic: entry.arabic,
  correctArticle: entry.article,
  exampleDe: entry.example,
  ruleTipDe: getGenderTip(entry.word, entry.article),
}));

// 3. Verben mit Präpositionen (B1–B2)
export const VERBEN_PRAEPOSITIONEN_ITEMS: McGameItem[] = [
  {
    id: 'vp-1',
    promptDe: 'Ich interessiere mich sehr ______ eine Ausbildung in Deutschland.',
    hintAr: 'أنا مهتم جداً بالتكوين المهني في ألمانيا.',
    options: ['für (+ Akk.)', 'über (+ Akk.)', 'an (+ Dat.)', 'mit (+ Dat.)'],
    correctIndex: 0,
    explanationDe: 'sich interessieren für + Akkusativ.',
  },
  {
    id: 'vp-2',
    promptDe: 'Wir warten schon seit zwanzig Minuten ______ den Bus.',
    hintAr: 'ننتظر الحافلة منذ عشرين دقيقة.',
    options: ['an (+ Akk.)', 'auf (+ Akk.)', 'für (+ Akk.)', 'über (+ Dat.)'],
    correctIndex: 1,
    explanationDe: 'warten auf + Akkusativ.',
  },
  {
    id: 'vp-3',
    promptDe: 'Möchtest du nächste Woche ______ dem Vorbereitungskurs teilnehmen?',
    hintAr: 'هل ترغب في المشاركة في الدورة التحضيرية الأسبوع القادم؟',
    options: ['in (+ Dat.)', 'auf (+ Dat.)', 'an (+ Dat.)', 'bei (+ Dat.)'],
    correctIndex: 2,
    explanationDe: 'teilnehmen an + Dativ.',
  },
  {
    id: 'vp-4',
    promptDe: 'Sie hat sich freundlich ______ die schnelle Hilfe bedankt.',
    hintAr: 'شكرت بلطف على المساعدة السريعة.',
    options: ['über (+ Akk.)', 'auf (+ Akk.)', 'mit (+ Dat.)', 'für (+ Akk.)'],
    correctIndex: 3,
    explanationDe: 'sich bedanken für + Akkusativ (bei + Dativ für die Person).',
  },
  {
    id: 'vp-5',
    promptDe: 'Er beschwert sich beim Vermieter ______ die defekte Heizung.',
    hintAr: 'يشتكي للمؤجر من التدفئة المعطلة.',
    options: ['über (+ Akk.)', 'gegen (+ Akk.)', 'von (+ Dat.)', 'an (+ Akk.)'],
    correctIndex: 0,
    explanationDe: 'sich beschweren über + Akkusativ.',
  },
  {
    id: 'vp-6',
    promptDe: 'Kannst du dich noch gut ______ deinen ersten Schultag erinnern?',
    hintAr: 'هل ما زلت تتذكر جيداً يومك الدراسي الأول؟',
    options: ['über (+ Akk.)', 'an (+ Akk.)', 'auf (+ Akk.)', 'von (+ Dat.)'],
    correctIndex: 1,
    explanationDe: 'sich erinnern an + Akkusativ.',
  },
  {
    id: 'vp-7',
    promptDe: 'Die Entscheidung hängt stark ______ den Ergebnissen der Prüfung ab.',
    hintAr: 'يعتمد القرار بقوة على نتائج الامتحان.',
    options: ['an (+ Dat.)', 'mit (+ Dat.)', 'von (+ Dat.)', 'aus (+ Dat.)'],
    correctIndex: 2,
    explanationDe: 'abhängen von + Dativ.',
  },
  {
    id: 'vp-8',
    promptDe: 'Ich freue mich schon sehr ______ unseren gemeinsamen Urlaub im Sommer.',
    hintAr: 'أنا متشوق جداً لعطلتنا المشتركة في الصيف.',
    options: ['über (+ Akk.)', 'für (+ Akk.)', 'an (+ Akk.)', 'auf (+ Akk.)'],
    correctIndex: 3,
    explanationDe: 'sich freuen auf + Akkusativ (Zukunft) vs. sich freuen über (Gegenwart/Vergangenheit).',
  },
  {
    id: 'vp-9',
    promptDe: 'Im Kurs diskutieren wir heute ______ die Vor- und Nachteile von Homeoffice.',
    hintAr: 'نناقش اليوم في الدورة مزايا وعيوب العمل من المنزل.',
    options: ['über (+ Akk.)', 'von (+ Dat.)', 'auf (+ Akk.)', 'mit (+ Dat.)'],
    correctIndex: 0,
    explanationDe: 'diskutieren über + Akkusativ.',
  },
  {
    id: 'vp-10',
    promptDe: 'Bitte achte beim Schreiben ______ eine klare Gliederung.',
    hintAr: 'يرجى الانتباه عند الكتابة إلى هيكل واضح للنص.',
    options: ['an (+ Akk.)', 'auf (+ Akk.)', 'über (+ Akk.)', 'für (+ Akk.)'],
    correctIndex: 1,
    explanationDe: 'achten auf + Akkusativ.',
  },
  {
    id: 'vp-11',
    promptDe: 'Sie kümmert sich im Krankenhaus liebevoll ______ ältere Patientinnen.',
    hintAr: 'تعتني في المستشفى بلطف بالمريضات كبيرات السن.',
    options: ['für (+ Akk.)', 'auf (+ Akk.)', 'um (+ Akk.)', 'über (+ Akk.)'],
    correctIndex: 2,
    explanationDe: 'sich kümmern um + Akkusativ.',
  },
  {
    id: 'vp-12',
    promptDe: 'Der Arzt rät dem Patienten ______ mehr Bewegung an der frischen Luft.',
    hintAr: 'ينصح الطبيب المريض بمزيد من الحركة في الهواء الطلق.',
    options: ['für (+ Akk.)', 'auf (+ Akk.)', 'an (+ Dat.)', 'zu (+ Dat.)'],
    correctIndex: 3,
    explanationDe: 'raten zu + Dativ.',
  },
];

// 4. Synonyme (A2–B1) — combines VOCAB_ENTRIES synonyms + curated everyday pairs
export const SYNONYME_ITEMS: McGameItem[] = [
  {
    id: 'syn-1',
    promptDe: 'Welches Wort ist ein Synonym für „beginnen“?',
    hintAr: 'ما هو مرادف كلمة beginnen (يبدأ)؟',
    options: ['anfangen', 'beenden', 'vergessen', 'warten'],
    correctIndex: 0,
    explanationDe: 'beginnen = anfangen (z. B. Der Kurs beginnt / fängt um 9 Uhr an).',
  },
  {
    id: 'syn-2',
    promptDe: 'Welches Wort passt als Synonym zu „die Lehrstelle“?',
    hintAr: 'مرادف كلمة Lehrstelle (مقعد تكوين مهني)',
    options: ['die Krankenkasse', 'der Ausbildungsplatz', 'die Vorlesung', 'die Überstunde'],
    correctIndex: 1,
    explanationDe: 'die Lehrstelle = der Ausbildungsplatz.',
  },
  {
    id: 'syn-3',
    promptDe: 'Was bedeutet dasselbe wie „erforderlich“?',
    hintAr: 'مرادف كلمة erforderlich (ضروري / مطلوب)',
    options: ['freiwillig', 'selten', 'notwendig', 'bequem'],
    correctIndex: 2,
    explanationDe: 'erforderlich = notwendig / nötig.',
  },
  {
    id: 'syn-4',
    promptDe: 'Welches Wort ist ein Synonym für „das Gehalt“?',
    hintAr: 'مرادف كلمة Gehalt (الراتب)',
    options: ['die Gebühr', 'die Miete', 'der Rabatt', 'die Vergütung'],
    correctIndex: 3,
    explanationDe: 'das Gehalt = die Vergütung / die Bezahlung.',
  },
  {
    id: 'syn-5',
    promptDe: 'Welches Wort bedeutet dasselbe wie „schnell“?',
    hintAr: 'مرادف كلمة schnell (سريع)',
    options: ['rasch', 'leise', 'schwer', 'spät'],
    correctIndex: 0,
    explanationDe: 'schnell = rasch / zügig.',
  },
  {
    id: 'syn-6',
    promptDe: 'Welches Synonym gehört zu „die Vorsorge“ (Gesundheit)?',
    hintAr: 'مرادف كلمة Vorsorge (الوقاية)',
    options: ['die Therapie', 'die Prävention', 'die Diagnose', 'die Nebenwirkung'],
    correctIndex: 1,
    explanationDe: 'die Vorsorge = die Prävention.',
  },
  {
    id: 'syn-7',
    promptDe: 'Was ist ein passendes Synonym für „sich erkundigen“?',
    hintAr: 'مرادف كلمة sich erkundigen (يستفسر)',
    options: ['sich beeilen', 'sich beschweren', 'nachfragen', 'ablehnen'],
    correctIndex: 2,
    explanationDe: 'sich erkundigen = nachfragen / sich informieren.',
  },
  {
    id: 'syn-8',
    promptDe: 'Welches Wort ersetzt „die Erlaubnis“ im selben Sinn?',
    hintAr: 'مرادف كلمة Erlaubnis (الإذن / التصريح)',
    options: ['das Verbot', 'die Kündigung', 'die Rechnung', 'die Genehmigung'],
    correctIndex: 3,
    explanationDe: 'die Erlaubnis = die Genehmigung.',
  },
  {
    id: 'syn-9',
    promptDe: 'Was ist ein Synonym für „preiswert“?',
    hintAr: 'مرادف كلمة preiswert (بثمن مناسب)',
    options: ['günstig', 'teuer', 'kaputt', 'modern'],
    correctIndex: 0,
    explanationDe: 'preiswert = günstig.',
  },
  {
    id: 'syn-10',
    promptDe: 'Welches Wort bedeutet dasselbe wie „die Immatrikulation“?',
    hintAr: 'مرادف كلمة Immatrikulation (التسجيل الجامعي)',
    options: ['die Prüfung', 'die Einschreibung', 'die Befreiung', 'die Verlängerung'],
    correctIndex: 1,
    explanationDe: 'die Immatrikulation = die Einschreibung an einer Hochschule.',
  },
  {
    id: 'syn-11',
    promptDe: 'Was ist ein Synonym für „vermeiden“?',
    hintAr: 'مرادف كلمة vermeiden (يتجنب)',
    options: ['empfehlen', 'planen', 'verhindern', 'verlangen'],
    correctIndex: 2,
    explanationDe: 'vermeiden = verhindern / aus dem Weg gehen.',
  },
  {
    id: 'syn-12',
    promptDe: 'Welches Wort passt als Synonym für „häufig“?',
    hintAr: 'مرادف كلمة häufig (غالباً / متكرر)',
    options: ['kaum', 'niemals', 'einmalig', 'oft'],
    correctIndex: 3,
    explanationDe: 'häufig = oft / regelmäßig.',
  },
];

// 5. Antonyme (A2–B1)
export const ANTONYME_ITEMS: McGameItem[] = [
  {
    id: 'ant-1',
    promptDe: 'Was ist das Gegenteil (Antonym) von „pünktlich“?',
    hintAr: 'ما هو ضد كلمة pünktlich (منضبط في الوقت)؟',
    options: ['verspätet', 'schnell', 'freundlich', 'früh'],
    correctIndex: 0,
    explanationDe: 'pünktlich ↔ verspätet / unpünktlich.',
  },
  {
    id: 'ant-2',
    promptDe: 'Was ist das Gegenteil von „erlaubt“?',
    hintAr: 'ضد كلمة erlaubt (مسموح)',
    options: ['kostenlos', 'verboten', 'geöffnet', 'bekannt'],
    correctIndex: 1,
    explanationDe: 'erlaubt ↔ verboten.',
  },
  {
    id: 'ant-3',
    promptDe: 'Was ist das Gegenteil von „zunehmen“ (steigen)?',
    hintAr: 'ضد كلمة zunehmen (يزداد / يرتفع)',
    options: ['anfangen', 'mitnehmen', 'abnehmen', 'ausgehen'],
    correctIndex: 2,
    explanationDe: 'zunehmen ↔ abnehmen (z. B. Die Zahl nimmt zu / ab).',
  },
  {
    id: 'ant-4',
    promptDe: 'Was ist das Gegenteil von „freiwillig“?',
    hintAr: 'ضد كلمة freiwillig (تطوعي / اختياري)',
    options: ['einfach', 'privat', 'gemütlich', 'verpflichtend'],
    correctIndex: 3,
    explanationDe: 'freiwillig ↔ verpflichtend / obligatorisch.',
  },
  {
    id: 'ant-5',
    promptDe: 'Was ist das Gegenteil von „der Vorteil“?',
    hintAr: 'ضد كلمة Vorteil (ميزة / إيجابية)',
    options: ['der Nachteil', 'der Vorschlag', 'der Antrag', 'der Unterschied'],
    correctIndex: 0,
    explanationDe: 'der Vorteil ↔ der Nachteil.',
  },
  {
    id: 'ant-6',
    promptDe: 'Was ist das Gegenteil von „annehmen“ (eine Einladung)?',
    hintAr: 'ضد كلمة annehmen (يقبل)',
    options: ['ausfüllen', 'ablehnen', 'mitbringen', 'vorbereiten'],
    correctIndex: 1,
    explanationDe: 'annehmen ↔ ablehnen.',
  },
  {
    id: 'ant-7',
    promptDe: 'Was ist das Gegenteil von „öffentlich“?',
    hintAr: 'ضد كلمة öffentlich (عمومي)',
    options: ['wichtig', 'lokal', 'privat', 'direkt'],
    correctIndex: 2,
    explanationDe: 'öffentlich ↔ privat.',
  },
  {
    id: 'ant-8',
    promptDe: 'Was ist das Gegenteil von „sicher“?',
    hintAr: 'ضد كلمة sicher (آمن)',
    options: ['ruhig', 'sauber', 'hell', 'gefährlich'],
    correctIndex: 3,
    explanationDe: 'sicher ↔ gefährlich / unsicher.',
  },
  {
    id: 'ant-9',
    promptDe: 'Was ist das Gegenteil von „sparen“?',
    hintAr: 'ضد كلمة sparen (يدّخر)',
    options: ['verschwenden', 'verdienen', 'bezahlen', 'leihen'],
    correctIndex: 0,
    explanationDe: 'sparen ↔ verschwenden / ausgeben.',
  },
  {
    id: 'ant-10',
    promptDe: 'Was ist das Gegenteil von „befristet“ (Arbeitsvertrag)?',
    hintAr: 'ضد كلمة befristet (محدد المدة)',
    options: ['vollzeit', 'unbefristet', 'bezahlt', 'gültig'],
    correctIndex: 1,
    explanationDe: 'befristet ↔ unbefristet.',
  },
  {
    id: 'ant-11',
    promptDe: 'Was ist das Gegenteil von „steigen“?',
    hintAr: 'ضد كلمة steigen (يرتفع)',
    options: ['bleiben', 'laufen', 'sinken', 'ziehen'],
    correctIndex: 2,
    explanationDe: 'steigen ↔ sinken / fallen.',
  },
  {
    id: 'ant-12',
    promptDe: 'Was ist das Gegenteil von „aktiv“?',
    hintAr: 'ضد كلمة aktiv (نشيط)',
    options: ['kreativ', 'positiv', 'modern', 'passiv'],
    correctIndex: 3,
    explanationDe: 'aktiv ↔ passiv.',
  },
];

// 6. Satzbau (B1–B2) — interactive word-tile ordering
export const SATZBAU_ITEMS: SatzbauGameItem[] = [
  {
    id: 'sb-1',
    promptAr: 'رغم أن الطقس كان سيئاً، ذهبنا للتنزه.',
    grammarFocusDe: 'Nebensatz mit „obwohl“ + Inversion im Hauptsatz',
    tokens: ['Obwohl', 'das Wetter', 'schlecht war,', 'sind wir', 'spazieren gegangen.'],
    solution: 'Obwohl das Wetter schlecht war, sind wir spazieren gegangen.',
  },
  {
    id: 'sb-2',
    promptAr: 'أتعلم الألمانية لكي أبدأ تكويناً مهنياً في ألمانيا.',
    grammarFocusDe: 'Finalsatz mit „um … zu + Infinitiv“',
    tokens: ['Ich lerne', 'Deutsch,', 'um in Deutschland', 'eine Ausbildung', 'zu beginnen.'],
    solution: 'Ich lerne Deutsch, um in Deutschland eine Ausbildung zu beginnen.',
  },
  {
    id: 'sb-3',
    promptAr: 'بسبب المطر الغزير تأخر القطار عشرين دقيقة.',
    grammarFocusDe: 'Genitiv-Präposition „Wegen“ + Verb auf Position 2',
    tokens: ['Wegen des', 'starken Regens', 'hatte der Zug', 'zwanzig Minuten', 'Verspätung.'],
    solution: 'Wegen des starken Regens hatte der Zug zwanzig Minuten Verspätung.',
  },
  {
    id: 'sb-4',
    promptAr: 'لست متأكداً مما إذا كان الامتحان سيُجرى يوم الاثنين.',
    grammarFocusDe: 'Indirekte Frage mit „ob“ (Verb am Ende)',
    tokens: ['Ich bin', 'nicht sicher,', 'ob die Prüfung', 'am Montag', 'stattfindet.'],
    solution: 'Ich bin nicht sicher, ob die Prüfung am Montag stattfindet.',
  },
  {
    id: 'sb-5',
    promptAr: 'كلما تدربت أكثر، أصبحت لغتك الألمانية أكثر ثقة.',
    grammarFocusDe: 'Doppelkonnektor „Je …, desto …“ (B2)',
    tokens: ['Je öfter', 'du übst,', 'desto sicherer', 'sprichst du', 'Deutsch.'],
    solution: 'Je öfter du übst, desto sicherer sprichst du Deutsch.',
  },
  {
    id: 'sb-6',
    promptAr: 'بعد أن أنهت الدورة، حصلت على شهادة B1.',
    grammarFocusDe: 'Temporalsatz mit „Nachdem“ + Plusquamperfekt/Perfekt',
    tokens: ['Nachdem sie', 'den Kurs', 'beendet hatte,', 'erhielt sie', 'das B1-Zertifikat.'],
    solution: 'Nachdem sie den Kurs beendet hatte, erhielt sie das B1-Zertifikat.',
  },
  {
    id: 'sb-7',
    promptAr: 'تحدثنا بالأمس في المكتب بهدوء عن المشروع الجديد.',
    grammarFocusDe: 'TeKaMoLo-Reihenfolge (Temporal – Modal – Lokal)',
    tokens: ['Wir haben', 'gestern', 'in Ruhe', 'im Büro', 'über das Projekt gesprochen.'],
    solution: 'Wir haben gestern in Ruhe im Büro über das Projekt gesprochen.',
  },
  {
    id: 'sb-8',
    promptAr: 'لا يعمل فقط بدوام كامل، بل يزور أيضاً دورة مسائية.',
    grammarFocusDe: 'Zweiteiliger Konnektor „nicht nur …, sondern auch …“',
    tokens: ['Er arbeitet', 'nicht nur', 'Vollzeit,', 'sondern besucht auch', 'einen Abendkurs.'],
    solution: 'Er arbeitet nicht nur Vollzeit, sondern besucht auch einen Abendkurs.',
  },
];

// 7. Paraphrase Memory (B1) — pair-matching exam statements & paraphrases
export const PARAPHRASE_MEMORY_ITEMS: ParaphrasePairItem[] = [
  {
    id: 'pm-1',
    statementDe: 'Der Eintritt ist für Studierende frei.',
    paraphraseDe: 'Studierende müssen kein Geld bezahlen.',
    hintAr: 'الدخول مجاني للطلبة.',
  },
  {
    id: 'pm-2',
    statementDe: 'Die Anmeldung ist nur bis Freitag möglich.',
    paraphraseDe: 'Nach Freitag kann man sich nicht mehr anmelden.',
    hintAr: 'التسجيل متاح فقط حتى يوم الجمعة.',
  },
  {
    id: 'pm-3',
    statementDe: 'Die Veranstaltung wurde wegen Regens verschoben.',
    paraphraseDe: 'Das Event findet an einem anderen Termin statt.',
    hintAr: 'تم تأجيل الفعالية بسبب المطر.',
  },
  {
    id: 'pm-4',
    statementDe: 'Im Lesesaal darf nicht telefoniert werden.',
    paraphraseDe: 'Telefonieren ist im Lesesaal verboten.',
    hintAr: 'يُمنع التحدث بالهاتف في قاعة القراءة.',
  },
  {
    id: 'pm-5',
    statementDe: 'Die Zahl der Radfahrer hat sich verdoppelt.',
    paraphraseDe: 'Es fahren jetzt doppelt so viele Menschen Fahrrad.',
    hintAr: 'تضاعف عدد راكبي الدراجات.',
  },
  {
    id: 'pm-6',
    statementDe: 'Sie hat das Angebot nach kurzer Überlegung abgelehnt.',
    paraphraseDe: 'Sie hat sich gegen das Angebot entschieden.',
    hintAr: 'رفضت العرض بعد تفكير قصير.',
  },
  {
    id: 'pm-7',
    statementDe: 'Für die Stelle ist Berufserfahrung nicht zwingend nötig.',
    paraphraseDe: 'Auch Berufseinsteiger können sich bewerben.',
    hintAr: 'الخبرة المهنية ليست شرطاً إلزامياً للوظيفة.',
  },
  {
    id: 'pm-8',
    statementDe: 'Die Praxis bleibt über die Feiertage geschlossen.',
    paraphraseDe: 'An den Feiertagen finden keine Termine statt.',
    hintAr: 'العيادة مغلقة خلال أيام العطل.',
  },
];

// 8. Hörverstehen (B1) — browser TTS audio + transcript toggle + MC check
export const HOERVERSTEHEN_GAME_ITEMS: HoerenGameItem[] = [
  {
    id: 'hv-1',
    titleDe: 'Durchsage am Bahnhof',
    speakerTextDe:
      'Achtung am Gleis vier: Der Regionalexpress nach Frankfurt hat wegen einer Baustelle voraussichtlich fünfzehn Minuten Verspätung. Reisende Richtung Flughafen nutzen bitte die S-Bahn ab Gleis zwei.',
    questionDe: 'Was sollen Fahrgäste zum Flughafen tun?',
    options: [
      'Auf Gleis vier auf den Regionalexpress warten.',
      'Die S-Bahn ab Gleis zwei nehmen.',
      'Ein kostenloses Taxi vor dem Bahnhof suchen.',
    ],
    correctIndex: 1,
    explanationDe: 'Die Durchsage empfiehlt Reisenden Richtung Flughafen die S-Bahn ab Gleis 2.',
  },
  {
    id: 'hv-2',
    titleDe: 'Anrufbeantworter Sprachschule',
    speakerTextDe:
      'Guten Tag, hier ist das Büro der Sprachschule Zentrum. Unser B1-Intensivkurs startet nicht am Montag, sondern erst am Dienstag um neun Uhr in Raum zwölf. Die Lehrbücher erhalten Sie direkt im Unterricht.',
    questionDe: 'Wann beginnt der B1-Intensivkurs?',
    options: [
      'Am Dienstag um 9 Uhr in Raum 12.',
      'Am Montag um 9 Uhr in Raum 12.',
      'Am Dienstag um 12 Uhr online.',
    ],
    correctIndex: 0,
    explanationDe: 'Der Start wurde auf Dienstag um 9 Uhr in Raum 12 gelegt.',
  },
  {
    id: 'hv-3',
    titleDe: 'Radiomeldung Stadtbibliothek',
    speakerTextDe:
      'Ein Hinweis für alle Leserinnen und Leser: Ab dem ersten Mai hat die Stadtbibliothek auch samstags bis achtzehn Uhr geöffnet. Die Rückgabebox am Haupteingang steht weiterhin rund um die Uhr zur Verfügung.',
    questionDe: 'Was ändert sich ab dem 1. Mai in der Stadtbibliothek?',
    options: [
      'Die Rückgabebox wird abgebaut.',
      'Sie bleibt am Samstag komplett geschlossen.',
      'Sie ist samstags länger, bis 18 Uhr, geöffnet.',
    ],
    correctIndex: 2,
    explanationDe: 'Ab dem 1. Mai öffnet die Bibliothek samstags bis 18 Uhr.',
  },
  {
    id: 'hv-4',
    titleDe: 'Gespräch in der Arztpraxis',
    speakerTextDe:
      'Guten Morgen, Herr Karim! Frau Doktor Weber hat Ihren Impfpass geprüft. Die nächste Auffrischung ist erst im Oktober nötig. Bitte bringen Sie zu diesem Termin auch Ihre Versichertenkarte mit.',
    questionDe: 'Wann braucht Herr Karim den nächsten Impftermin?',
    options: ['Sofort heute Nachmittag.', 'Erst im Oktober.', 'Nächste Woche Montag.'],
    correctIndex: 1,
    explanationDe: 'Die Auffrischung ist erst im Oktober nötig.',
  },
  {
    id: 'hv-5',
    titleDe: 'Kundendienst Paketlieferung',
    speakerTextDe:
      'Hallo, hier spricht der Paketservice. Da Sie heute Vormittag nicht zu Hause waren, haben wir Ihre Sendung in der Filiale am Marktplatz hinterlegt. Sie können das Paket dort mit Ihrem Ausweis bis Samstag abholen.',
    questionDe: 'Wo befindet sich das Paket jetzt?',
    options: [
      'In der Filiale am Marktplatz.',
      'Bei den Nachbarn im Erdgeschoss.',
      'Es wurde direkt an den Absender zurückgeschickt.',
    ],
    correctIndex: 0,
    explanationDe: 'Das Paket liegt bis Samstag in der Filiale am Marktplatz bereit.',
  },
  {
    id: 'hv-6',
    titleDe: 'Betriebsinfo Ausbildung',
    speakerTextDe:
      'Liebe Auszubildende, am Donnerstag findet um vierzehn Uhr unser Workshop zur Prüfungsvorbereitung statt. Die Teilnahme zählt als Arbeitszeit, und eine vorherige Anmeldung per E-Mail ist bis Mittwochmittag erforderlich.',
    questionDe: 'Was müssen die Auszubildenden vor dem Workshop tun?',
    options: [
      'Einen eigenen Laptop kaufen.',
      'Sich bis Mittwochmittag per E-Mail anmelden.',
      'Urlaub für den Nachmittag beantragen.',
    ],
    correctIndex: 1,
    explanationDe: 'Die Anmeldung per E-Mail ist bis Mittwochmittag erforderlich.',
  },
];

// 9. Wörter anhand von Bildern (A1–A2) — crisp inline SVG vector icons
export const WOERTER_BILDER_ITEMS: PictureWordItem[] = [
  {
    id: 'pic-1',
    svgKey: 'apfel',
    arabic: 'تفاحة',
    options: ['der Apfel', 'das Brot', 'die Flasche', 'der Teller'],
    correctIndex: 0,
    exampleDe: 'Ich esse jeden Morgen einen frischen Apfel.',
  },
  {
    id: 'pic-2',
    svgKey: 'haus',
    arabic: 'منزل',
    options: ['der Bahnhof', 'das Haus', 'die Brücke', 'der Garten'],
    correctIndex: 1,
    exampleDe: 'Das Haus hat einen kleinen Balkon.',
  },
  {
    id: 'pic-3',
    svgKey: 'zug',
    arabic: 'قطار',
    options: ['das Flugzeug', 'das Schiff', 'der Zug', 'das Fahrrad'],
    correctIndex: 2,
    exampleDe: 'Der Zug nach Köln fährt pünktlich ab.',
  },
  {
    id: 'pic-4',
    svgKey: 'buch',
    arabic: 'كتاب',
    options: ['der Stift', 'die Tafel', 'die Zeitung', 'das Buch'],
    correctIndex: 3,
    exampleDe: 'Das Buch hilft mir beim Deutschlernen.',
  },
  {
    id: 'pic-5',
    svgKey: 'uhr',
    arabic: 'ساعة',
    options: ['die Uhr', 'der Kalender', 'die Brille', 'die Lampe'],
    correctIndex: 0,
    exampleDe: 'Wie spät ist es auf deiner Uhr?',
  },
  {
    id: 'pic-6',
    svgKey: 'fahrrad',
    arabic: 'دراجة هوائية',
    options: ['der Bus', 'das Fahrrad', 'das Auto', 'die Straßenbahn'],
    correctIndex: 1,
    exampleDe: 'Im Sommer fahre ich mit dem Fahrrad zur Schule.',
  },
  {
    id: 'pic-7',
    svgKey: 'schluessel',
    arabic: 'مفتاح',
    options: ['die Tasche', 'die Tür', 'der Schlüssel', 'das Fenster'],
    correctIndex: 2,
    exampleDe: 'Hast du deinen Wohnungsschlüssel dabei?',
  },
  {
    id: 'pic-8',
    svgKey: 'koffer',
    arabic: 'حقيبة سفر',
    options: ['der Rucksack', 'die Jacke', 'der Schrank', 'der Koffer'],
    correctIndex: 3,
    exampleDe: 'Ich packe heute Abend meinen Koffer für die Reise.',
  },
  {
    id: 'pic-9',
    svgKey: 'brief',
    arabic: 'رسالة / ظرف بريدي',
    options: ['der Brief', 'das Paket', 'das Heft', 'die Karte'],
    correctIndex: 0,
    exampleDe: 'Heute liegt ein wichtiger Brief im Briefkasten.',
  },
  {
    id: 'pic-10',
    svgKey: 'regenschirm',
    arabic: 'مظلة مطر',
    options: ['der Mantel', 'der Regenschirm', 'der Hut', 'der Schuh'],
    correctIndex: 1,
    exampleDe: 'Nimm lieber einen Regenschirm mit, es regnet gleich!',
  },
  {
    id: 'pic-11',
    svgKey: 'tasse',
    arabic: 'فنجان',
    options: ['der Löffel', 'das Glas', 'die Tasse', 'der Topf'],
    correctIndex: 2,
    exampleDe: 'Möchtest du eine Tasse Kaffee oder Tee?',
  },
  {
    id: 'pic-12',
    svgKey: 'stethoskop',
    arabic: 'سماعة طبية',
    options: ['das Pflaster', 'das Rezept', 'die Tablette', 'das Stethoskop'],
    correctIndex: 3,
    exampleDe: 'Die Ärztin untersucht das Herz mit dem Stethoskop.',
  },
];

// 10. Redewendungen (B2)
export const REDEWENDUNGEN_ITEMS: McGameItem[] = [
  {
    id: 'rw-1',
    promptDe: 'Was bedeutet „Ich drücke dir die Daumen!“?',
    hintAr: 'ماذا يعني التعبير المجازي: Ich drücke dir die Daumen؟',
    options: [
      'Ich wünsche dir viel Glück und Erfolg.',
      'Ich bin sehr verärgert über dich.',
      'Ich habe leider keine Zeit für dich.',
      'Ich verstehe deine Frage nicht.',
    ],
    correctIndex: 0,
    explanationDe: '„Jemandem die Daumen drücken“ bedeutet, jemandem vor einer Prüfung oder Herausforderung viel Glück zu wünschen.',
  },
  {
    id: 'rw-2',
    promptDe: 'Was bedeutet „etwas auf die lange Bank schieben“?',
    hintAr: 'تأجيل شيء مراراً وتكراراً',
    options: [
      'Etwas sofort und sehr gründlich erledigen.',
      'Eine unangenehme Aufgabe immer weiter verschieben.',
      'Viel Geld auf der Bank sparen.',
      'Eine lange Pause im Park machen.',
    ],
    correctIndex: 1,
    explanationDe: 'Wer etwas auf die lange Bank schiebt, zögert die Erledigung unnötig lange hinaus.',
  },
  {
    id: 'rw-3',
    promptDe: 'Was bedeutet „den Nagel auf den Kopf treffen“?',
    hintAr: 'إصابة كبد الحقيقة بدقة',
    options: [
      'Einen groben Fehler beim Handwerk machen.',
      'Zu spät zu einem wichtigen Termin erscheinen.',
      'Genau das Richtige sagen oder den Kern treffen.',
      'Sehr laut in einer Diskussion sprechen.',
    ],
    correctIndex: 2,
    explanationDe: '„Den Nagel auf den Kopf treffen“ = genau den entscheidenden Punkt treffen.',
  },
  {
    id: 'rw-4',
    promptDe: 'Was bedeutet „ins kalte Wasser springen“?',
    hintAr: 'خوض تجربة جديدة دون تحضير مسبق طويل',
    options: [
      'Im Winter im Meer schwimmen gehen.',
      'Eine Aufgabe abbrechen, weil sie zu schwer ist.',
      'Jemanden plötzlich erschrecken.',
      'Ohne lange Vorbereitung direkt eine neue Herausforderung annehmen.',
    ],
    correctIndex: 3,
    explanationDe: 'Wer ins kalte Wasser springt, beginnt sofort mit einer neuen, ungewohnten Aufgabe.',
  },
  {
    id: 'rw-5',
    promptDe: 'Was bedeutet „am Ball bleiben“?',
    hintAr: 'الاستمرار والمثابرة دون توقف',
    options: [
      'Dranbleiben und konsequent weiterarbeiten.',
      'Nur in der Freizeit Sport treiben.',
      'Das Thema im Gespräch plötzlich wechseln.',
      'Eine Entscheidung dem Zufall überlassen.',
    ],
    correctIndex: 0,
    explanationDe: '„Am Ball bleiben“ heißt: regelmäßig weitermachen und sein Ziel nicht aus den Augen verlieren.',
  },
  {
    id: 'rw-6',
    promptDe: 'Was bedeutet „jemandem unter die Arme greifen“?',
    hintAr: 'تقديم يد العون والمساعدة لشخص ما',
    options: [
      'Jemanden im Gespräch unterbrechen.',
      'Jemandem tatkräftig helfen und unterstützen.',
      'Jemanden beim Sport überholen.',
      'Jemandem widersprechen.',
    ],
    correctIndex: 1,
    explanationDe: '„Jemandem unter die Arme greifen“ = jemandem in einer schwierigen Lage aktiv helfen.',
  },
  {
    id: 'rw-7',
    promptDe: 'Was bedeutet „etwas unter einen Hut bringen“?',
    hintAr: 'التوفيق بين عدة التزامات في وقت واحد',
    options: [
      'Ein Geheimnis vor allen verbergen.',
      'Etwas im Geschäft günstig kaufen.',
      'Mehrere verschiedene Aufgaben oder Interessen miteinander vereinbaren.',
      'Einen Plan komplett verwerfen.',
    ],
    correctIndex: 2,
    explanationDe: 'Z. B. Familie, Beruf und Deutschkurs unter einen Hut bringen = alles gut koordinieren.',
  },
  {
    id: 'rw-8',
    promptDe: 'Was bedeutet „auf dem Laufenden sein“?',
    hintAr: 'مواكبة آخر المستجدات والمعلومات',
    options: [
      'Viel unterwegs reisen.',
      'Sehr schnell rennen können.',
      'Einen Fehler wiederholen.',
      'Über die neuesten Entwicklungen informiert sein.',
    ],
    correctIndex: 3,
    explanationDe: '„Auf dem Laufenden sein / bleiben“ = aktuell informiert sein.',
  },
  {
    id: 'rw-9',
    promptDe: 'Was bedeutet „Schwein haben“?',
    hintAr: 'الحصول على حظ كبير غير متوقع',
    options: [
      'Großes, unerwartetes Glück haben.',
      'Sehr unordentlich sein.',
      'Einen Streit gewinnen.',
      'Viel Hunger haben.',
    ],
    correctIndex: 0,
    explanationDe: 'Umgangssprachlich für „großes Glück haben“ (z. B. Da hast du wirklich Schwein gehabt!).',
  },
  {
    id: 'rw-10',
    promptDe: 'Was bedeutet „kein Blatt vor den Mund nehmen“?',
    hintAr: 'قول الرأي بصراحة تامة دون مجاملة',
    options: [
      'Sehr leise und schüchtern reden.',
      'Seine Meinung offen und direkt sagen.',
      'Keine Antworten im Interview geben.',
      'Einen Text auswendig vortragen.',
    ],
    correctIndex: 1,
    explanationDe: 'Wer kein Blatt vor den Mund nimmt, spricht offen, ehrlich und direkt.',
  },
];

// 11. Wortschatz Pflege / Ausbildung (B1–B2) — real entries from VOCAB_ENTRIES + nursing/Ausbildung practice
const PFLEGE_AUSBILDUNG_FROM_VOCAB: McGameItem[] = VOCAB_ENTRIES.filter(
  (entry) => entry.topicId === 'ausbildung' || entry.topicId === 'gesundheit'
).map((entry, idx, arr) => {
  const label = entry.article ? `${entry.article} ${entry.word}` : entry.word;
  const others = arr
    .filter((o) => o.id !== entry.id)
    .slice(idx % 3, (idx % 3) + 3)
    .map((o) => (o.article ? `${o.article} ${o.word}` : o.word));
  const raw = [label, ...others];
  const shift = idx % raw.length;
  const rotated = [...raw.slice(shift), ...raw.slice(0, shift)];
  return {
    id: `pa-voc-${entry.id}`,
    promptDe: entry.germanExplanation,
    hintAr: entry.arabic,
    contextDe: entry.example.replace(new RegExp(entry.word, 'gi'), '________'),
    options: rotated,
    correctIndex: rotated.indexOf(label),
    explanationDe: `${label} — ${entry.example}`,
  };
});

const PFLEGE_EXTRA_ITEMS: McGameItem[] = [
  {
    id: 'pa-extra-1',
    promptDe: 'Die regelmäßige Übergabe wichtiger Patienteninfos beim Wechsel zwischen Früh- und Spätschicht heißt …',
    hintAr: 'تسليم المعلومات المهمة للمرضى بين المناوبات',
    options: ['die Dienstübergabe', 'die Kündigungsfrist', 'die Krankmeldung', 'die Steuerklasse'],
    correctIndex: 0,
    explanationDe: 'Bei der Dienstübergabe informieren Pflegekräfte die nächste Schicht über den Zustand der Patienten.',
  },
  {
    id: 'pa-extra-2',
    promptDe: 'Welcher Fachbegriff beschreibt das Messen von Blutdruck, Puls, Temperatur und Atmung?',
    hintAr: 'قياس العلامات الحيوية (الضغط، النبض، الحرارة، التنفس)',
    options: ['die Grundpflege', 'die Vitalzeichenkontrolle', 'die Visite', 'die Entlassung'],
    correctIndex: 1,
    explanationDe: 'Die Vitalzeichenkontrolle gehört zu den täglichen Kernaufgaben in der Pflege.',
  },
  {
    id: 'pa-extra-3',
    promptDe: 'Wie nennt man die tägliche Arbeit im Wechsel von Früh-, Spät- und Nachtdienst?',
    hintAr: 'العمل بنظام المناوبات (الصباحية والمسائية والليلية)',
    options: ['das Homeoffice', 'die Gleitzeit', 'der Schichtdienst', 'das Praktikum'],
    correctIndex: 2,
    explanationDe: 'In Krankenhäusern und Pflegeheimen arbeitet man im Schichtdienst.',
  },
  {
    id: 'pa-extra-4',
    promptDe: 'Schriftliche Dokumentation aller durchgeführten Pflegemaßnahmen und Beobachtungen nennt man …',
    hintAr: 'التوثيق التمريضي المكتوب لجميع الإجراءات والملاحظات',
    options: ['das Zeugnis', 'der Lebenslauf', 'der Dienstplan', 'die Pflegedokumentation'],
    correctIndex: 3,
    explanationDe: 'Eine sorgfältige Pflegedokumentation sichert Qualität und Patientensicherheit.',
  },
  {
    id: 'pa-extra-5',
    promptDe: 'Wie heißt die erfahrene Fachkraft, die Auszubildende auf der Station praktisch anleitet?',
    hintAr: 'المؤطر/المشرف العملي للمتدربين في القسم الطبي',
    options: ['die Praxisanleitung', 'die Buchhaltung', 'die Geschäftsleitung', 'die Rezeption'],
    correctIndex: 0,
    explanationDe: 'Die Praxisanleitung begleitet Azubis während der praktischen Einsätze in der Pflege.',
  },
  {
    id: 'pa-extra-6',
    promptDe: 'Welches Dokument regelt Ausbildungsdauer, Vergütung, Urlaub und Probezeit verbindlich?',
    hintAr: 'الوثيقة التي تنظم مدة التكوين والأجر والعطلة وفترة التجربة',
    options: ['das Empfehlungsschreiben', 'der Ausbildungsvertrag', 'die Anmeldebestätigung', 'das Sprachzertifikat'],
    correctIndex: 1,
    explanationDe: 'Der Ausbildungsvertrag wird vor Beginn der Ausbildung zwischen Betrieb und Azubi unterschrieben.',
  },
];

export const PFLEGE_AUSBILDUNG_ITEMS: McGameItem[] = [
  ...PFLEGE_AUSBILDUNG_FROM_VOCAB,
  ...PFLEGE_EXTRA_ITEMS,
];
