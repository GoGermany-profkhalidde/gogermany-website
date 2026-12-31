export type ExerciseImageKey =
  | 'housing'
  | 'medical'
  | 'travel'
  | 'transport'
  | 'study'
  | 'nature'
  | 'market'
  | 'work'
  | 'craft'
  | 'family'
  | 'media'
  | 'city'
  | 'skill-lesen'
  | 'skill-hoeren'
  | 'skill-schreiben'
  | 'skill-sprechen'
  | 'skill-goethe';

export type ExerciseSkillHint =
  | 'lesen'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen'
  | 'sprachbausteine'
  | 'modelltest'
  | 'tipps'
  | 'grammatik'
  | 'wortschatz'
  | 'spiel'
  | 'goethe'
  | 'allgemein';

export interface ExerciseImageSpec {
  key: ExerciseImageKey;
  /** Bundled local workspace asset path (resolved via Vite ES import map in UI) */
  imagePath: string;
  topicLabelDe: string;
  altDe: string;
  fallbackGradientClass: string;
  fallbackBadgeClass: string;
}

export type ExerciseProgressStatus = 'not-started' | 'in-progress' | 'mastered';
export type ExerciseStatusFilter = 'all' | ExerciseProgressStatus;

export interface ExerciseLibraryStats {
  levelLabel: string;
  totalCount: number;
  completedCount: number;
  completedPercent: number;
  averageScorePercent: number | null;
}

export const EXERCISE_IMAGE_CATALOG: Record<ExerciseImageKey, ExerciseImageSpec> = {
  housing: {
    key: 'housing',
    imagePath: '/src/assets/images/exercise_housing_newspaper_1798727131481.jpg',
    topicLabelDe: 'Wohnen & Alltag',
    altDe: 'Helle Wohnung mit deutscher Zeitung, Wohnungsschlüsseln und Kaffeetasse',
    fallbackGradientClass: 'from-[#1E3A5F] via-[#274C77] to-[#3B6998]',
    fallbackBadgeClass: 'bg-sky-50 text-sky-900',
  },
  medical: {
    key: 'medical',
    imagePath: '/src/assets/images/exercise_medical_care_1798727129974.jpg',
    topicLabelDe: 'Gesundheit & Pflege',
    altDe: 'Moderne Arztpraxis und Pflegestation im hellen Tageslicht',
    fallbackGradientClass: 'from-[#0F4C5C] via-[#1B6B7A] to-[#2A9D8F]',
    fallbackBadgeClass: 'bg-teal-50 text-teal-900',
  },
  travel: {
    key: 'travel',
    imagePath: '/src/assets/images/exercise_airport_travel_1798727132604.jpg',
    topicLabelDe: 'Reise & Urlaub',
    altDe: 'Europäischer Flughafen mit Abflughalle und Reisenden im Morgenlicht',
    fallbackGradientClass: 'from-[#1D3557] via-[#355070] to-[#457B9D]',
    fallbackBadgeClass: 'bg-blue-50 text-blue-900',
  },
  transport: {
    key: 'transport',
    imagePath: '/src/assets/images/newsroom_train_commute_1798392851630.jpg',
    topicLabelDe: 'Verkehr & Mobilität',
    altDe: 'Moderner Nahverkehrszug und Pendeln im deutschsprachigen Raum',
    fallbackGradientClass: 'from-[#162647] via-[#243B6B] to-[#3B5998]',
    fallbackBadgeClass: 'bg-indigo-50 text-indigo-900',
  },
  study: {
    key: 'study',
    imagePath: '/src/assets/images/newsroom_university_study_1798392853359.jpg',
    topicLabelDe: 'Schule & Studium',
    altDe: 'Lernen in der Universitätsbibliothek und Vorbereitung auf Deutschprüfungen',
    fallbackGradientClass: 'from-[#312E81] via-[#3730A3] to-[#4F46E5]',
    fallbackBadgeClass: 'bg-violet-50 text-violet-900',
  },
  nature: {
    key: 'nature',
    imagePath: '/src/assets/images/exercise_nature_map_1798727132795.jpg',
    topicLabelDe: 'Ausflug & Natur',
    altDe: 'Wanderweg in den Alpen mit Wanderkarte auf einer Holzbank',
    fallbackGradientClass: 'from-[#1B4332] via-[#2D6A4F] to-[#40916C]',
    fallbackBadgeClass: 'bg-emerald-50 text-emerald-900',
  },
  market: {
    key: 'market',
    imagePath: '/src/assets/images/exercise_market_bike_1798727134381.jpg',
    topicLabelDe: 'Einkaufen & Markt',
    altDe: 'Deutscher Wochenmarkt mit frischem Obst und Stadtfahrrad',
    fallbackGradientClass: 'from-[#7C2D12] via-[#9A3412] to-[#C2410C]',
    fallbackBadgeClass: 'bg-orange-50 text-orange-900',
  },
  work: {
    key: 'work',
    imagePath: '/src/assets/images/newsroom_office_visa_1798392849907.jpg',
    topicLabelDe: 'Arbeit & Bewerbung',
    altDe: 'Modernes Büro mit Bewerbungsunterlagen und Schreibtisch',
    fallbackGradientClass: 'from-[#0F2B5B] via-[#1B3A70] to-[#2B5091]',
    fallbackBadgeClass: 'bg-slate-100 text-slate-900',
  },
  craft: {
    key: 'craft',
    imagePath: '/src/assets/images/newsroom_ausbildung_craft_1798392851590.jpg',
    topicLabelDe: 'Ausbildung & Beruf',
    altDe: 'Praxisnahe Berufsausbildung und Handwerk in Deutschland',
    fallbackGradientClass: 'from-[#78350F] via-[#92400E] to-[#B45309]',
    fallbackBadgeClass: 'bg-amber-50 text-amber-900',
  },
  family: {
    key: 'family',
    imagePath: '/src/assets/images/exercise_family_kitchen_1798727134289.jpg',
    topicLabelDe: 'Familie & Gespräch',
    altDe: 'Familie und Freunde im freundlichen Gespräch am Küchentisch',
    fallbackGradientClass: 'from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]',
    fallbackBadgeClass: 'bg-rose-50 text-rose-900',
  },
  media: {
    key: 'media',
    imagePath: '/src/assets/images/newsroom_audio_learning_1798392851547.jpg',
    topicLabelDe: 'Medien & Audio',
    altDe: 'Hörtraining mit Kopfhörern, Audio-Podcasts und digitalen Medien',
    fallbackGradientClass: 'from-[#1E293B] via-[#334155] to-[#475569]',
    fallbackBadgeClass: 'bg-sky-50 text-sky-900',
  },
  city: {
    key: 'city',
    imagePath: '/src/assets/images/newsroom_cityhall_digital_1798392851613.jpg',
    topicLabelDe: 'Stadt & Behörde',
    altDe: 'Rathaus, Stadtverwaltung und digitale Services im Alltag',
    fallbackGradientClass: 'from-[#1E3A5F] via-[#2B4C7E] to-[#3E649E]',
    fallbackBadgeClass: 'bg-blue-50 text-blue-900',
  },
  'skill-lesen': {
    key: 'skill-lesen',
    imagePath: '/src/assets/images/newsroom_oesd_exam_1798463385281.jpg',
    topicLabelDe: 'Leseverstehen',
    altDe: 'Deutschprüfung Leseverstehen mit Textheft und Notizen',
    fallbackGradientClass: 'from-[#162647] via-[#1F3563] to-[#2B4A8A]',
    fallbackBadgeClass: 'bg-indigo-50 text-indigo-900',
  },
  'skill-hoeren': {
    key: 'skill-hoeren',
    imagePath: '/src/assets/images/newsroom_audio_learning_1798392851547.jpg',
    topicLabelDe: 'Hörverstehen',
    altDe: 'Hörverstehen-Übung mit Kopfhörern und Transkription',
    fallbackGradientClass: 'from-[#0F3D4C] via-[#155E75] to-[#0E7490]',
    fallbackBadgeClass: 'bg-cyan-50 text-cyan-900',
  },
  'skill-schreiben': {
    key: 'skill-schreiben',
    imagePath: '/src/assets/images/newsroom_telc_exam_1798463382339.jpg',
    topicLabelDe: 'Schreiben & Strukturen',
    altDe: 'Prüfungsvorbereitung Schreiben mit Schreibblock und Leitpunkten',
    fallbackGradientClass: 'from-[#78350F] via-[#92400E] to-[#B45309]',
    fallbackBadgeClass: 'bg-amber-50 text-amber-900',
  },
  'skill-sprechen': {
    key: 'skill-sprechen',
    imagePath: '/src/assets/images/exercise_family_kitchen_1798727134289.jpg',
    topicLabelDe: 'Sprechen & Dialog',
    altDe: 'Mündliche Prüfungsvorbereitung und Alltagsgespräch auf Deutsch',
    fallbackGradientClass: 'from-[#064E3B] via-[#065F46] to-[#047857]',
    fallbackBadgeClass: 'bg-emerald-50 text-emerald-900',
  },
  'skill-goethe': {
    key: 'skill-goethe',
    imagePath: '/src/assets/images/newsroom_goethe_exam_1798463383063.jpg',
    topicLabelDe: 'Goethe-Prüfung',
    altDe: 'Goethe-Zertifikat Prüfungsvorbereitung mit Lernmaterialien',
    fallbackGradientClass: 'from-[#162647] via-[#1E3A5F] to-[#2B547E]',
    fallbackBadgeClass: 'bg-blue-50 text-blue-900',
  },
};

const TOPIC_KEYWORD_RULES: ReadonlyArray<{
  key: ExerciseImageKey;
  keywords: readonly string[];
}> = [
  {
    key: 'medical',
    keywords: [
      'pflege',
      'arzt',
      'ärzt',
      'gesundheit',
      'krank',
      'klinik',
      'hospital',
      'apotheke',
      'medizin',
      'patient',
      'praxis',
      'therap',
      'impf',
      'zahn',
      'vorsorge',
      'notfall',
      'sanität',
      'schmerz',
      'behandlung',
      'تمريض',
      'طبيب',
      'صحة',
    ],
  },
  {
    key: 'housing',
    keywords: [
      'wohnung',
      'wohnen',
      'miete',
      'vermiet',
      'umzug',
      'zimmer',
      'hausordnung',
      'hausmeister',
      'miethaus',
      'einfamilienhaus',
      'nachbar',
      'anzeige',
      'zeitung',
      'immobil',
      'möbel',
      'einricht',
      'wg-',
      'wg ',
      'haushalt',
      'balkon',
      'heizung',
      'kaution',
      'شقة',
      'سكن',
    ],
  },
  {
    key: 'travel',
    keywords: [
      'flughafen',
      'flugzeug',
      'flugticket',
      'abflug',
      'fliegen',
      'reise',
      'urlaub',
      'hotel',
      'ferienreise',
      'sommerferien',
      'koffer',
      'touris',
      'ausland',
      'strand',
      'buchung',
      'unterkunft',
      'hostel',
      'camping',
      'städtetrip',
      'reiseführer',
      'passagier',
      'pension',
      'sehenswürdig',
      'سفر',
      'مطار',
      'فندق',
    ],
  },
  {
    key: 'transport',
    keywords: [
      'verkehr',
      'auto',
      'zug',
      'bahn',
      'bus',
      'straßenbahn',
      'u-bahn',
      's-bahn',
      'öpnv',
      'pendel',
      'fahrplan',
      'bahnhof',
      'führerschein',
      'stau',
      'mobilität',
      'fahrkarte',
      'carsharing',
      'haltestelle',
      'verspätung',
      'abfahrt',
      'gleis',
      'قطار',
      'مواصلات',
    ],
  },
  {
    key: 'nature',
    keywords: [
      'ausflug',
      'natur',
      'wandern',
      'wald',
      'berg',
      'park',
      'karte',
      'umwelt',
      'klima',
      'tier',
      'garten',
      'wetter',
      'recycl',
      'energie',
      'nachhaltig',
      'landschaft',
      'freizeit',
      'outdoor',
      'nationalpark',
      'naturschutz',
      'bauernhof',
      'bio-',
      'rhein',
      'fluss',
      'dampfschiff',
      'schiff',
      'alpen',
      'feriencamp',
      'ski',
      'طبيعة',
      'رحلة',
    ],
  },
  {
    key: 'market',
    keywords: [
      'fahrrad',
      'radfahr',
      'markt',
      'einkauf',
      'supermarkt',
      'laden',
      'geschäft',
      'shop',
      'kleidung',
      'bekleidung',
      'modetrend',
      'preis',
      'rabatt',
      'angebot',
      'lebensmittel',
      'bäcker',
      'flohmarkt',
      'reklamation',
      'bestellung',
      'paket',
      'post',
      'konsum',
      'تسوق',
      'سوق',
    ],
  },
  {
    key: 'craft',
    keywords: [
      'ausbildung',
      'handwerk',
      'werkstatt',
      'praktikum',
      'betrieb',
      'technik',
      'maschine',
      'elektr',
      'meister',
      'lehrstelle',
      'berufsschule',
      'fabrik',
      'industrie',
      'kfz',
      'gastronomie',
      'مهني',
    ],
  },
  {
    key: 'work',
    keywords: [
      'arbeit',
      'bewerbung',
      'büro',
      'job',
      'beruf',
      'stelle',
      'chef',
      'kolleg',
      'gehalt',
      'vertrag',
      'vorstellungsgespräch',
      'lebenslauf',
      'karriere',
      'unternehmen',
      'firma',
      'homeoffice',
      'teilzeit',
      'überstunden',
      'kündigung',
      'projekt',
      'visum',
      'anerkennung',
      'عمل',
      'وظيفة',
    ],
  },
  {
    key: 'family',
    keywords: [
      'familie',
      'küche',
      'kochen',
      'essen',
      'restaurant',
      'café',
      'kaffee',
      'frühstück',
      'freunde',
      'fest',
      'geburtstag',
      'hochzeit',
      'kind',
      'eltern',
      'großeltern',
      'einladung',
      'party',
      'feier',
      'backen',
      'speise',
      'beziehung',
      'zusammenleben',
      'freundschaft',
      'verliebt',
      'redewendung',
      'gespräch',
      'عائلة',
      'طعام',
    ],
  },
  {
    key: 'media',
    keywords: [
      'medien',
      'kino',
      'film',
      'musik',
      'konzert',
      'radio',
      'podcast',
      'fernsehen',
      'theater',
      'roman',
      'social media',
      'smartphone',
      'handy',
      'nachricht',
      'ansage',
      'durchsage',
      'anrufbeantworter',
      'telefon',
      'interview',
      'hörverstehen',
      'hörtext',
      'bilder',
      'foto',
      'إعلام',
      'سينما',
    ],
  },
  {
    key: 'study',
    keywords: [
      'schule',
      'studium',
      'universität',
      'uni ',
      'kurs',
      'sprachkurs',
      'bibliothek',
      'klasse',
      'lehrer',
      'student',
      'bildung',
      'seminar',
      'workshop',
      'weiterbildung',
      'wortschatz',
      'artikel',
      'präposition',
      'synonym',
      'antonym',
      'satzbau',
      'grammatik',
      'paraphrase',
      'memory',
      'lernen',
      'دراسة',
      'مدرسة',
    ],
  },
  {
    key: 'city',
    keywords: [
      'behörde',
      'amt',
      'rathaus',
      'digital',
      'internet',
      'online',
      'computer',
      'software',
      'kultur',
      'museum',
      'ausstellung',
      'stadtführung',
      'stadt',
      'historisch',
      'dresden',
      'wien',
      'berlin',
      'münchen',
      'hamburg',
      'verein',
      'ehrenamt',
      'politik',
      'gesellschaft',
      'bank',
      'konto',
      'versicherung',
      'steuer',
      'geld',
      'd/a/ch',
      'österreich',
      'schweiz',
      'مدينة',
      'بلدية',
    ],
  },
  {
    key: 'market',
    keywords: ['alltag'],
  },
];

function resolveSkillFallbackKey(skill?: string): ExerciseImageKey {
  const s = (skill ?? '').trim().toLowerCase();
  if (s.includes('hoer') || s.includes('hör') || s.includes('audio')) {
    return 'skill-hoeren';
  }
  if (
    s.includes('schreib') ||
    s.includes('tipp') ||
    s.includes('schema') ||
    s.includes('grammatik') ||
    s.includes('sprachbaustein')
  ) {
    return 'skill-schreiben';
  }
  if (s.includes('sprech') || s.includes('dialog') || s.includes('mündlich')) {
    return 'skill-sprechen';
  }
  if (s.includes('goethe')) {
    return 'skill-goethe';
  }
  if (s.includes('wort') || s.includes('spiel')) {
    return 'study';
  }
  return 'skill-lesen';
}

function matchTopicRule(text: string): ExerciseImageKey | null {
  const normalized = text.trim().toLowerCase();
  if (!normalized) return null;
  for (const rule of TOPIC_KEYWORD_RULES) {
    for (const kw of rule.keywords) {
      if (normalized.includes(kw)) {
        return rule.key;
      }
    }
  }
  return null;
}

/**
 * Automatically selects the most relevant local 16:9 preview image based on
 * keywords in the exercise title first, then topic, falling back cleanly to a skill-specific image.
 */
export function getExerciseImage(
  title: string,
  topic?: string,
  skill?: string
): ExerciseImageSpec {
  const titleMatch = matchTopicRule(title ?? '');
  if (titleMatch) {
    return EXERCISE_IMAGE_CATALOG[titleMatch];
  }

  const topicMatch = matchTopicRule(topic ?? '');
  if (topicMatch) {
    return EXERCISE_IMAGE_CATALOG[topicMatch];
  }

  return EXERCISE_IMAGE_CATALOG[resolveSkillFallbackKey(skill)];
}

/**
 * Classifies an exercise item into the 3 learner progress states:
 * - 'not-started': Nicht begonnen
 * - 'in-progress': Weiter üben (attempted/completed below 80%)
 * - 'mastered': Gemeistert (completed with >= 80%)
 */
export function getExerciseProgressStatus(
  completed: boolean,
  percent?: number | null
): ExerciseProgressStatus {
  if (!completed) {
    return 'not-started';
  }
  if (typeof percent === 'number' && percent >= 80) {
    return 'mastered';
  }
  if (percent === undefined || percent === null) {
    return 'mastered';
  }
  return 'in-progress';
}

export function computeExerciseLibraryStats(
  levelLabel: string,
  items: ReadonlyArray<{ completed: boolean; percent?: number | null }>
): ExerciseLibraryStats {
  const totalCount = items.length;
  let completedCount = 0;
  let scoreSum = 0;
  let scoredCount = 0;

  for (const item of items) {
    if (item.completed) {
      completedCount += 1;
      if (typeof item.percent === 'number' && Number.isFinite(item.percent)) {
        scoreSum += item.percent;
        scoredCount += 1;
      }
    }
  }

  const completedPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const averageScorePercent =
    scoredCount > 0 ? Math.round(scoreSum / scoredCount) : null;

  return {
    levelLabel,
    totalCount,
    completedCount,
    completedPercent,
    averageScorePercent,
  };
}

export function extractUniqueTopics(
  topics: ReadonlyArray<string | undefined | null>
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of topics) {
    const clean = (raw ?? '').trim();
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    result.push(clean);
  }
  return result.sort((a, b) => a.localeCompare(b, 'de'));
}
