import type {
  LiveCefrLevel,
  LiveExamProvider,
  LiveExamSkill,
  LiveGrammarItem,
  LiveHoerenPart,
  LiveLesenPart,
  LiveSprachbausteinePart,
} from '../types/liveAiGenerator';

export const ALL_LIVE_CEFR_LEVELS: readonly LiveCefrLevel[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
] as const;

export const ALL_LIVE_PROVIDERS: readonly LiveExamProvider[] = [
  'telc',
  'goethe',
  'oesd',
] as const;

export function isLiveCefrLevel(value: unknown): value is LiveCefrLevel {
  return (
    typeof value === 'string' &&
    (ALL_LIVE_CEFR_LEVELS as readonly string[]).includes(value)
  );
}

export function isLiveExamProvider(value: unknown): value is LiveExamProvider {
  return (
    typeof value === 'string' &&
    (ALL_LIVE_PROVIDERS as readonly string[]).includes(value)
  );
}

export interface LiveLevelMeta {
  level: LiveCefrLevel;
  labelDe: string;
  labelAr: string;
  accentTop: string;
  badgeColor: string;
}

export const LIVE_LEVEL_METADATA: readonly LiveLevelMeta[] = [
  {
    level: 'A1',
    labelDe: 'Anfänger · Grundlagen',
    labelAr: 'المستوى الأول · المبتدئون',
    accentTop: 'bg-[#162647]',
    badgeColor: 'text-[#162647]',
  },
  {
    level: 'A2',
    labelDe: 'Grundstufe · Alltag',
    labelAr: 'المستوى الثاني · الحياة اليومية',
    accentTop: 'bg-[#D97706]',
    badgeColor: 'text-[#B45309]',
  },
  {
    level: 'B1',
    labelDe: 'Mittelstufe · Zertifikat',
    labelAr: 'المستوى المتوسط · الشهادة',
    accentTop: 'bg-[#C81E1E]',
    badgeColor: 'text-[#C81E1E]',
  },
  {
    level: 'B2',
    labelDe: 'Beruf & Prüfung',
    labelAr: 'المستوى المتقدم · المهنة والامتحان',
    accentTop: 'bg-gradient-to-r from-[#162647] to-[#C81E1E]',
    badgeColor: 'text-[#162647]',
  },
  {
    level: 'C1',
    labelDe: 'Hochschule & Fachsprache',
    labelAr: 'المستوى الجامعي والمهني المتقدم',
    accentTop: 'bg-[#059669]',
    badgeColor: 'text-emerald-700',
  },
  {
    level: 'C2',
    labelDe: 'Meisterstufe · Muttersprachlich',
    labelAr: 'مستوى الإتقان التام والأكاديمي',
    accentTop: 'bg-gradient-to-r from-[#162647] to-[#D97706]',
    badgeColor: 'text-[#162647]',
  },
] as const;

export interface LiveGrammarTopicOption {
  id: string;
  labelDe: string;
  labelAr: string;
  levels: LiveCefrLevel[];
}

export const LIVE_GRAMMAR_TOPICS: readonly LiveGrammarTopicOption[] = [
  {
    id: 'gemischt',
    labelDe: 'Gemischte Grammatik (Alle Themen)',
    labelAr: 'قواعد متنوعة شاملة للمستوى',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'artikel-genus',
    labelDe: 'Artikel, Genus & Plural',
    labelAr: 'أدوات التعريف والتنكير والجمع',
    levels: ['A1', 'A2', 'B1'],
  },
  {
    id: 'faelle-kasus',
    labelDe: 'Fälle (Nominativ, Akkusativ, Dativ, Genitiv)',
    labelAr: 'حالات الإعراب الأربعة',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1'],
  },
  {
    id: 'verben-konjugation',
    labelDe: 'Verben, Modalverben & trennbare Verben',
    labelAr: 'الأفعال وتصريفها والأفعال المنفصلة',
    levels: ['A1', 'A2', 'B1', 'B2'],
  },
  {
    id: 'zeiten',
    labelDe: 'Zeiten (Präsens, Perfekt, Präteritum, Plusquamperfekt, Futur)',
    labelAr: 'الأزمنة في اللغة الألمانية',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'praepositionen',
    labelDe: 'Präpositionen (Wechsel-, Lokal-, Temporal- & Verb-Präpositionen)',
    labelAr: 'حروف الجر والأفعال مع حروف الجر',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'nebensaetze-konnektoren',
    labelDe: 'Nebensätze & Konnektoren (weil, obwohl, während, sodass, indem)',
    labelAr: 'الجمل الثانوية وأدوات الربط',
    levels: ['A2', 'B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'adjektivdeklination',
    labelDe: 'Adjektivdeklination & Komparation',
    labelAr: 'تصريف الصفات والمقارنة والتفضيل',
    levels: ['A2', 'B1', 'B2', 'C1'],
  },
  {
    id: 'passiv',
    labelDe: 'Passiv & Passiversatzformen',
    labelAr: 'المبني للمجهول وبدائله',
    levels: ['B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'konjunktiv',
    labelDe: 'Konjunktiv II & Konjunktiv I (Indirekte Rede)',
    labelAr: 'صيغة التمني والشرط والكلام المنقول',
    levels: ['B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'relativsaetze',
    labelDe: 'Relativsätze & Infinitivsätze mit „zu“',
    labelAr: 'جمل الوصل والمصدر مع zu',
    levels: ['B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'nominalisierung-partizipien',
    labelDe: 'Nominalisierung, Partizipialattribute & Funktionsverbgefüge',
    labelAr: 'التحويل إلى أسماء وتراكيب المستوى الأكاديمي',
    levels: ['B2', 'C1', 'C2'],
  },
  {
    id: 'stilistik-nuancen',
    labelDe: 'Stilistik, Modalpartikeln & komplexe Satzgefüge',
    labelAr: 'الأسلوبية الدقيقة وبنية الجمل المتقدمة',
    levels: ['C1', 'C2'],
  },
] as const;

export function getGrammarTopicsForLevel(
  level: LiveCefrLevel
): LiveGrammarTopicOption[] {
  return LIVE_GRAMMAR_TOPICS.filter((topic) => topic.levels.includes(level));
}

export const EVERYDAY_THEMES: readonly string[] = [
  'Arbeit & Ausbildung',
  'Gesundheit & Pflege',
  'Wohnen & Alltag',
  'Reisen & Verkehr',
  'Umwelt & Klima',
  'Digitalisierung & Medien',
  'Kultur & Freizeit',
  'Einkaufen & Behörden',
  'Bildung, Studium & Berufsweiterbildung',
  'Ernährung, Sport & Wohlbefinden',
  'Nachbarschaft, Familie & Ehrenamt',
  'Finanzen, Verträge & Verbraucherschutz',
] as const;

export const AUSBILDUNG_PROFESSIONS: readonly {
  id: string;
  labelDe: string;
  labelAr: string;
}[] = [
  { id: 'pflege', labelDe: 'Pflegefachkraft / Krankenpflege', labelAr: 'التمريض والرعاية الصحية' },
  { id: 'it', labelDe: 'IT / Fachinformatik', labelAr: 'المعلوميات وتطوير البرمجيات' },
  { id: 'handwerk', labelDe: 'Handwerk (Elektronik, SHK, Bau)', labelAr: 'الحرف التقنية والكهرباء والسباكة' },
  { id: 'gastronomie', labelDe: 'Hotellerie & Gastronomie', labelAr: 'الفندقة والمطاعم' },
  { id: 'mechatronik', labelDe: 'Mechatronik & KFZ-Technik', labelAr: 'الميكاترونيك وميكانيك السيارات' },
  { id: 'buero', labelDe: 'Kaufmann/-frau für Büromanagement', labelAr: 'التدبير الإداري والمكتبي' },
  { id: 'logistik', labelDe: 'Fachkraft für Lagerlogistik', labelAr: 'اللوجستيك وتدبير المخازن' },
  { id: 'mfa', labelDe: 'Medizinische Fachangestellte (MFA)', labelAr: 'مساعد طبي في العيادات' },
] as const;

export function createAntiRepeatSeed(
  nowMs: number = Date.now(),
  randFloat: number = Math.random()
): string {
  const safeRand = Math.floor(Math.abs(randFloat) * 1_000_000)
    .toString()
    .padStart(6, '0');
  return `${nowMs}-${safeRand}`;
}

export function pickRandomEverydayTheme(
  excludeTheme?: string | null,
  randFloat: number = Math.random()
): string {
  const pool = excludeTheme
    ? EVERYDAY_THEMES.filter((t) => t !== excludeTheme)
    : [...EVERYDAY_THEMES];
  const candidates = pool.length > 0 ? pool : [...EVERYDAY_THEMES];
  const index = Math.min(
    candidates.length - 1,
    Math.max(0, Math.floor(Math.abs(randFloat) * candidates.length))
  );
  return candidates[index];
}

export function getProviderFullName(provider: LiveExamProvider): string {
  if (provider === 'goethe') return 'Goethe-Zertifikat';
  if (provider === 'oesd') return 'ÖSD Zertifikat';
  return 'telc Deutsch';
}

export function getLiveExamDurationMinutes(
  provider: LiveExamProvider,
  level: LiveCefrLevel
): number {
  if (level === 'A1') return provider === 'goethe' ? 65 : 60;
  if (level === 'A2') return provider === 'goethe' ? 75 : 70;
  if (level === 'B1') return provider === 'telc' ? 90 : 80;
  if (level === 'B2') return 90;
  if (level === 'C1') return 110;
  return 120;
}

export function buildGrammarGenerationPrompt(params: {
  level: LiveCefrLevel;
  topicLabel: string;
  seed: string;
  theme: string;
  itemCount?: number;
}): string {
  const count = Math.max(12, Math.min(15, params.itemCount ?? 13));
  return [
    `Erstelle eine 100% neue, abwechslungsreiche deutsche Grammatik-Übung für das Sprachniveau ${params.level} (GER / CEFR).`,
    `Themenbereich (Grammatik): ${params.topicLabel}.`,
    `Zufälliges Alltagsthema für die Beispielsätze: ${params.theme}.`,
    `Anti-Wiederholungs-Seed: ${params.seed}. Erfinde komplett neue, realistische Alltagssätze und verwende KEINE Standard-Lehrbuch-Klischees.`,
    `Anforderungen:`,
    `- Genau ${count} brandneue Lückensätze (jeder Satz enthält genau eine Lücke, markiert als „____“).`,
    `- Zu jedem Satz genau 4 plausible Antwortoptionen (options: Array aus 4 Strings), von denen GENAU EINE grammatikalisch korrekt ist.`,
    `- correctAnswer muss exakt mit einem der 4 Strings in options übereinstimmen.`,
    `- Zu jeder Aufgabe eine klare, pädagogisch wertvolle Erklärung auf Deutsch (explanationDe) UND auf Hocharabisch (explanationAr) für arabischsprachige Deutschlernende.`,
    `- Passe Wortschatz, Satzlänge und Schwierigkeit authentisch an das Niveau ${params.level} an.`,
  ].join('\n');
}

export function buildExamGenerationPrompt(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  skill: LiveExamSkill;
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
  seed: string;
  theme: string;
}): string {
  const providerFull = getProviderFullName(params.provider);
  const header = [
    `Erstelle eine 100% neue, realistische Prüfungsaufgabe exakt im Stil von "${providerFull} ${params.level}" (GER / CEFR).`,
    `Prüfungsteil: ${params.skill.toUpperCase()}${params.part ? ` (${params.part.toUpperCase()})` : ''}.`,
    `Zufälliges Themenfeld: ${params.theme}.`,
    `Anti-Wiederholungs-Seed: ${params.seed}. Erfinde völlig neue Texte, Namen, Orte, Dialoge und Aufgaben — niemals Standard-Beispiele wiederholen!`,
    `Alle Erklärungen (explanationDe & explanationAr) müssen klar, prüfungsnah und zweisprachig (Deutsch + Hocharabisch) sein.`,
  ];

  if (params.skill === 'lesen') {
    const part = (params.part as LiveLesenPart | undefined) ?? 'teil1';
    if (part === 'teil1') {
      return [
        ...header,
        `Format: Lesen Teil 1 (Globalverstehen / Überschriften zuordnen).`,
        `- Erstelle 5 kurze, eigenständige Sachtexte/Kurzmeldungen (texts: Text 1 bis Text 5) rund um "${params.theme}".`,
        `- Erstelle 8 bis 10 Überschriften (referenceList mit keys "a" bis "h" oder "j"), davon genau 5 passend und die übrigen realistische Ablenker.`,
        `- Erstelle 5 Aufgaben (questions 1–5), je eine pro Text (targetTextLabel: "Text 1" ... "Text 5").`,
        `- Jede Frage bietet 4 auswählbare Überschriften-Optionen (options mit key z. B. "a", "c", "f", "h" und vollem Titel im label), wobei correctKey exakt die richtige Überschrift ist.`,
      ].join('\n');
    }
    if (part === 'teil2') {
      return [
        ...header,
        `Format: Lesen Teil 2 (Detailverstehen / journalistischer Artikel oder Fachtext).`,
        `- Erstelle 1 längeren, authentischen Artikel auf Niveau ${params.level} (oder 2 thematisch verbundene Artikelabschnitte in texts) zum Thema "${params.theme}".`,
        `- Erstelle 5 Multiple-Choice-Fragen (questions 1–5) mit je 3 Optionen (a, b, c), die Detailverständnis prüfen (keine offensichtlichen Wort-für-Wort-Kopien).`,
      ].join('\n');
    }
    return [
      ...header,
      `Format: Lesen Teil 3 (Selektives Verstehen / Situationen & Anzeigen).`,
      `- Erstelle 6 kurze Anzeigen/Hinweise (texts: Anzeige A bis Anzeige F) rund um "${params.theme}".`,
      `- Erstelle 5 Alltagssituationen (questions 1–5), zu denen jeweils die passende Anzeige (a–f) oder "x" (keine Anzeige passt) gewählt werden muss (mindestens 1 Situation hat "x" als Lösung, jede Frage hat 4 Optionen inkl. correctKey).`,
    ].join('\n');
  }

  if (params.skill === 'sprachbausteine') {
    const part = (params.part as LiveSprachbausteinePart | undefined) ?? 'teil1';
    if (part === 'teil1') {
      return [
        ...header,
        `Format: Sprachbausteine Teil 1 (Grammatik im Kontext – Brief oder E-Mail).`,
        `- Schreibe einen zusammenhängenden Brief bzw. eine E-Mail (clozeText) auf Niveau ${params.level} zum Thema "${params.theme}" mit genau 10 nummerierten Lücken: [1], [2], [3], [4], [5], [6], [7], [8], [9], [10].`,
        `- Erstelle 10 Aufgaben (questions 1–10) mit je 3 Optionen (a, b, c) zu Grammatik (Artikel, Kasus, Konnektoren, Präpositionen, Verbformen, Adjektivendungen).`,
      ].join('\n');
    }
    return [
      ...header,
      `Format: Sprachbausteine Teil 2 (Wortschatz & Konnektoren – Sachtext oder formelle E-Mail mit Wortbox).`,
      `- Schreibe einen authentischen Sachtext oder eine formelle E-Mail (clozeText) auf Niveau ${params.level} zum Thema "${params.theme}" mit genau 10 nummerierten Lücken: [1] bis [10].`,
      `- Erstelle eine Wortbox (wordBank) mit 12 Wörtern/Ausdrücken (keys "a" bis "l" — 10 passende + 2 Distraktoren).`,
      `- Erstelle 10 Aufgaben (questions 1–10), bei denen jeweils 4 Auswahlmöglichkeiten aus der Wortbox (inkl. korrektem Wort) angeboten werden.`,
    ].join('\n');
  }

  if (params.skill === 'hoeren') {
    const part = (params.part as LiveHoerenPart | undefined) ?? 'teil1';
    const formatDesc =
      part === 'teil1'
        ? 'Hören Teil 1: 5 kurze Radionachrichten / Alltagsmeldungen (Richtig/Falsch).'
        : part === 'teil2'
          ? 'Hören Teil 2: Ein realistisches Radio-Interview oder Gespräch zwischen Moderator/in und Gast (5–6 Richtig/Falsch oder Multiple-Choice Aufgaben).'
          : 'Hören Teil 3: 5 kurze Alltagsinformationen / Durchsagen (Bahnhof, Praxis, Anrufbeantworter, Veranstaltung) mit Richtig/Falsch-Aussagen.';
    return [
      ...header,
      `Format: ${formatDesc}`,
      `- Erstelle ein realistisches, gut vorlesbares Hörskript (transcript: Array aus { speaker, text }, mindestens 6–10 gesprochene Abschnitte) auf Niveau ${params.level} rund um "${params.theme}".`,
      `- Erstelle 5 bis 6 Prüfungsaufgaben (questions 1–5 oder 1–6). Bei Richtig/Falsch-Fragen verwende genau die Optionen [{ key: "richtig", label: "Richtig (+)" }, { key: "falsch", label: "Falsch (-)" }]. Bei Multiple-Choice verwende a, b, c.`,
    ].join('\n');
  }

  if (params.skill === 'schreiben') {
    return [
      ...header,
      `Format: Schreiben (${providerFull} ${params.level}).`,
      `- Wähle eine prüfungstypische Textsorte für ${params.level} (z. B. A1/A2: kurze Nachricht/E-Mail; B1: halbformelle/formelle E-Mail oder Forumsbeitrag; B2: Beschwerdebrief oder Bitte um Information; C1/C2: wissenschaftliche Stellungnahme / Erörterung).`,
      `- Erstelle eine realistische Situation (situationDe & situationAr), genau 4 klare Leitpunkte (contentPoints), passende Redemittel-Gruppen (3 Gruppen mit je 3–4 Sätzen) und eine vollständige, überzeugende Musterlösung (modelSolution) auf Niveau ${params.level}.`,
    ].join('\n');
  }

  return [
    ...header,
    `Format: Mündliche Prüfung / Sprechen (${providerFull} ${params.level}) — alle 3 Prüfungsteile.`,
    `- Teil 1: Präsentation / Sich vorstellen / Thema vorstellen rund um "${params.theme}".`,
    `- Teil 2: Diskussion (Pro & Kontra / Meinungen austauschen) zu einer aktuellen Streitfrage aus "${params.theme}".`,
    `- Teil 3: Gemeinsam etwas planen oder ein konkretes Problem lösen.`,
    `- Für jeden Teil: klare Aufgabenstellung (Deutsch + Arabisch), 3–4 Leitfragen, 4 zweisprachige Redemittel (de + ar) und einen kurzen, realistischen Musterdialog (sampleDialogue mit 4–6 Gesprächsbeiträgen).`,
  ].join('\n');
}

export function buildCareerGenerationPrompt(params: {
  profession: string;
  targetLevel: LiveCefrLevel;
  seed: string;
}): string {
  return [
    `Erstelle ein 100% neues, maßgeschneidertes deutsches Bewerbungs- und Vorstellungsgesprächspaket für eine Ausbildung / Stelle im Bereich: "${params.profession}".`,
    `Ziel-Sprachniveau des Bewerbers: Deutsch ${params.targetLevel}.`,
    `Anti-Wiederholungs-Seed: ${params.seed}. Erfinde jedes Mal einen anderen realistischen Arbeitgeber (Firma/Klinik/Betrieb), eine andere deutsche Stadt, ein frisches Anschreiben, einen authentischen Muster-Lebenslauf und 6 frische Interviewfragen.`,
    `Anforderungen:`,
    `- Anschreiben (anschreibenSubject + anschreibenBody) nach deutschem DIN-5008-Bewerbungsstandard (konkrete Motivation, Stärken, Bezug zum Ausbildungsberuf "${params.profession}", professioneller Abschluss) + Tipps auf Arabisch (anschreibenTipsAr).`,
    `- Muster-Lebenslauf (lebenslaufProfileDe + 4 strukturierte lebenslaufSections: Persönliches Profil/Ausbildung, Praktika & Erfahrung, Sprach- & Fachkenntnisse, Stärken & Engagement).`,
    `- 6 realistische Vorstellungsgespräch-Fragen (interviewQuestions) speziell für "${params.profession}" mit je einer überzeugenden deutschen Musterantwort (sampleAnswerDe), einem hilfreichen Strategie-Tipp auf Hocharabisch (tipAr) und einer typischen Rückfrage des Personalers (followUpDe).`,
  ].join('\n');
}

/** Ensures every grammar item has valid options matching correctAnswer. */
export function normalizeLiveGrammarItems(
  rawItems: Partial<LiveGrammarItem>[]
): LiveGrammarItem[] {
  const valid: LiveGrammarItem[] = [];
  for (let i = 0; i < rawItems.length; i++) {
    const item = rawItems[i];
    if (!item) continue;
    const sentence = String(item.sentenceWithGap ?? '').trim();
    const rawOptions = Array.isArray(item.options)
      ? item.options.map((o) => String(o ?? '').trim()).filter(Boolean)
      : [];
    if (!sentence || rawOptions.length < 4) continue;
    const options = rawOptions.slice(0, 4) as [string, string, string, string];
    const candidateCorrect = String(item.correctAnswer ?? '').trim();
    const correctAnswer = options.includes(candidateCorrect)
      ? candidateCorrect
      : options[0];
    valid.push({
      id: item.id?.trim() || `g-${i + 1}`,
      number: valid.length + 1,
      sentenceWithGap: sentence.includes('____') ? sentence : `${sentence} ____`,
      options,
      correctAnswer,
      explanationDe:
        String(item.explanationDe ?? '').trim() ||
        `Die korrekte Lösung lautet „${correctAnswer}“.`,
      explanationAr:
        String(item.explanationAr ?? '').trim() ||
        `الإجابة الصحيحة هي: ${correctAnswer}`,
      grammarHintDe: String(item.grammarHintDe ?? '').trim() || 'Grammatik-Tipp',
    });
  }
  return valid;
}
