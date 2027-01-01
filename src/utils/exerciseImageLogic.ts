import {
  buildUniqueEditorialSceneDataUri,
  type EditorialSceneThemeId,
} from './exerciseSceneArtwork';

export type ExerciseImageKey =
  | 'housing'
  | 'medical'
  | 'travel'
  | 'weather'
  | 'hotel'
  | 'transport'
  | 'study'
  | 'nature'
  | 'market'
  | 'supermarket'
  | 'work'
  | 'craft'
  | 'family'
  | 'cinema'
  | 'sport'
  | 'bank'
  | 'media'
  | 'city'
  | 'pool'
  | 'climbing'
  | 'camping'
  | 'garden'
  | 'music'
  | 'archive'
  | 'radio-studio'
  | 'museum-tour'
  | 'voicemail-desk'
  | 'cafe-talk'
  | 'panel-discussion'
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
  /** Semantic topic variant code (e.g. reise_1, reise_2, arbeit_1, kultur_1, bad_1) */
  variantId: string;
  /** Bundled local workspace asset path (resolved via Vite ES import map in UI) */
  imagePath: string;
  topicLabelDe: string;
  altDe: string;
  fallbackGradientClass: string;
  fallbackBadgeClass: string;
}

export interface ExerciseImageRequest {
  id: string;
  title: string;
  topic?: string;
  skill?: string;
  explicitImage?: string;
}

export interface ResolvedUniqueExerciseImage {
  id: string;
  key: string;
  variantId: string;
  imagePath: string;
  /** True when backed by one of the 27 bundled photorealistic images (or custom /images/exercises/ photo). */
  hasDedicatedPhoto: boolean;
  /** Recommended drop-in target path if the user adds a dedicated custom photo later. */
  targetFilePath: string;
  topicLabelDe: string;
  altDe: string;
  recommendedMotifDe: string;
  recommendedMotifEn: string;
  fallbackGradientClass: string;
  fallbackBadgeClass: string;
}

export interface MissingDedicatedPhotoItem {
  id: string;
  titleDe: string;
  topicDe: string;
  targetFilePath: string;
  recommendedMotifDe: string;
  recommendedMotifEn: string;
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

/**
 * 27 distinct high-resolution local editorial photos bundled in `/src/assets/images/`
 * plus clean skill aliases.
 */
export const EXERCISE_IMAGE_CATALOG: Record<ExerciseImageKey, ExerciseImageSpec> = {
  housing: {
    key: 'housing',
    variantId: 'wohnung_1',
    imagePath: '/src/assets/images/exercise_housing_newspaper_1798727131481.jpg',
    topicLabelDe: 'Wohnen & Wohnungssuche',
    altDe: 'Helle Wohnung mit deutscher Zeitung, Wohnungsschlüsseln und Kaffeetasse',
    fallbackGradientClass: 'from-[#1E3A5F] via-[#274C77] to-[#3B6998]',
    fallbackBadgeClass: 'bg-sky-50 text-sky-900',
  },
  medical: {
    key: 'medical',
    variantId: 'arztpraxis_1',
    imagePath: '/src/assets/images/exercise_medical_care_1798727129974.jpg',
    topicLabelDe: 'Arztpraxis, Klinik & Pflege',
    altDe: 'Moderne Arztpraxis und Universitätsklinikum im hellen Tageslicht',
    fallbackGradientClass: 'from-[#0F4C5C] via-[#1B6B7A] to-[#2A9D8F]',
    fallbackBadgeClass: 'bg-teal-50 text-teal-900',
  },
  travel: {
    key: 'travel',
    variantId: 'reise_1',
    imagePath: '/src/assets/images/exercise_airport_travel_1798727132604.jpg',
    topicLabelDe: 'Flughafen & Reise',
    altDe: 'Europäischer Flughafen mit Abflughalle und Reisenden im Morgenlicht',
    fallbackGradientClass: 'from-[#1D3557] via-[#355070] to-[#457B9D]',
    fallbackBadgeClass: 'bg-blue-50 text-blue-900',
  },
  weather: {
    key: 'weather',
    variantId: 'reise_2',
    imagePath: '/src/assets/images/exercise_weather_coast_1798728535669.jpg',
    topicLabelDe: 'Wetter, Küste & Schifffahrt',
    altDe: 'Nordseeküste und Ausflugsschiff auf dem Fluss unter sonnigem Wolkenhimmel',
    fallbackGradientClass: 'from-[#164E63] via-[#0284C7] to-[#38BDF8]',
    fallbackBadgeClass: 'bg-sky-50 text-sky-900',
  },
  hotel: {
    key: 'hotel',
    variantId: 'reise_3',
    imagePath: '/src/assets/images/exercise_hotel_restaurant_1798728534767.jpg',
    topicLabelDe: 'Hotel, Gästehaus & Gastronomie',
    altDe: 'Sonnige Café- und Restaurantterrasse an einem Gasthof im D-A-CH-Raum',
    fallbackGradientClass: 'from-[#7C2D12] via-[#B45309] to-[#D97706]',
    fallbackBadgeClass: 'bg-amber-50 text-amber-900',
  },
  transport: {
    key: 'transport',
    variantId: 'verkehr_1',
    imagePath: '/src/assets/images/newsroom_train_commute_1798392851630.jpg',
    topicLabelDe: 'Verkehr, Hauptbahnhof & Bahn',
    altDe: 'Moderner Nahverkehrszug und Hauptbahnhof im deutschsprachigen Raum',
    fallbackGradientClass: 'from-[#162647] via-[#243B6B] to-[#3B5998]',
    fallbackBadgeClass: 'bg-indigo-50 text-indigo-900',
  },
  study: {
    key: 'study',
    variantId: 'schule_1',
    imagePath: '/src/assets/images/newsroom_university_study_1798392853359.jpg',
    topicLabelDe: 'Schule, Studium & Bibliothek',
    altDe: 'Lernen in der Universitätsbibliothek und Vorbereitung auf Deutschprüfungen',
    fallbackGradientClass: 'from-[#312E81] via-[#3730A3] to-[#4F46E5]',
    fallbackBadgeClass: 'bg-violet-50 text-violet-900',
  },
  archive: {
    key: 'archive',
    variantId: 'archiv_1',
    imagePath: '/src/assets/images/exercise_archive_reading_room_1798730669499.jpg',
    topicLabelDe: 'Stadtarchiv & Lesesaal',
    altDe: 'Historischer Lesesaal im Stadtarchiv mit Eichenregalen und Leselampen',
    fallbackGradientClass: 'from-[#3E2723] via-[#6D4C41] to-[#A1887F]',
    fallbackBadgeClass: 'bg-amber-50 text-amber-900',
  },
  pool: {
    key: 'pool',
    variantId: 'bad_1',
    imagePath: '/src/assets/images/exercise_pool_therme_1798730664835.jpg',
    topicLabelDe: 'Hallenbad & Therme',
    altDe: 'Helles modernes Hallenbad und Thermalbad mit türkisblauem Wasser',
    fallbackGradientClass: 'from-[#0C4A6E] via-[#0284C7] to-[#38BDF8]',
    fallbackBadgeClass: 'bg-cyan-50 text-cyan-900',
  },
  climbing: {
    key: 'climbing',
    variantId: 'kletter_1',
    imagePath: '/src/assets/images/exercise_climbing_hall_1798730666090.jpg',
    topicLabelDe: 'Kletterhalle & Bouldern',
    altDe: 'Moderne Kletterhalle mit bunten Klettergriffen, Seilen und Sicherheitsmatten',
    fallbackGradientClass: 'from-[#7C2D12] via-[#EA580C] to-[#F59E0B]',
    fallbackBadgeClass: 'bg-orange-50 text-orange-900',
  },
  camping: {
    key: 'camping',
    variantId: 'camping_1',
    imagePath: '/src/assets/images/exercise_camping_lakeside_1798730663982.jpg',
    topicLabelDe: 'Campingplatz & Seeurlaub',
    altDe: 'Sonniger Campingplatz mit Zelten am Bergsee im deutschsprachigen Raum',
    fallbackGradientClass: 'from-[#14532D] via-[#2D6A4F] to-[#52B788]',
    fallbackBadgeClass: 'bg-emerald-50 text-emerald-900',
  },
  garden: {
    key: 'garden',
    variantId: 'garten_1',
    imagePath: '/src/assets/images/exercise_community_garden_1798730664513.jpg',
    topicLabelDe: 'Gemeinschaftsgarten & Gartenordnung',
    altDe: 'Sonniger Gemeinschaftsgarten mit Hochbeeten, Sonnenblumen und Gießkannen',
    fallbackGradientClass: 'from-[#365314] via-[#4D7C0F] to-[#84CC16]',
    fallbackBadgeClass: 'bg-lime-50 text-lime-900',
  },
  music: {
    key: 'music',
    variantId: 'musik_1',
    imagePath: '/src/assets/images/exercise_music_rehearsal_1798730668038.jpg',
    topicLabelDe: 'Musikübungsraum & Instrumente',
    altDe: 'Akustischer Musikübungsraum mit Klavier, Gitarre und Notenständern',
    fallbackGradientClass: 'from-[#4A1D1F] via-[#8C3B3B] to-[#C97A63]',
    fallbackBadgeClass: 'bg-rose-50 text-rose-900',
  },
  nature: {
    key: 'nature',
    variantId: 'natur_1',
    imagePath: '/src/assets/images/exercise_nature_map_1798727132795.jpg',
    topicLabelDe: 'Ausflug & Natur',
    altDe: 'Wanderweg in den Alpen mit Wanderkarte auf einer Holzbank',
    fallbackGradientClass: 'from-[#1B4332] via-[#2D6A4F] to-[#40916C]',
    fallbackBadgeClass: 'bg-emerald-50 text-emerald-900',
  },
  market: {
    key: 'market',
    variantId: 'markt_1',
    imagePath: '/src/assets/images/exercise_market_bike_1798727134381.jpg',
    topicLabelDe: 'Fahrradverleih & Wochenmarkt',
    altDe: 'Deutscher Wochenmarkt mit frischem Obst und Stadtfahrrad',
    fallbackGradientClass: 'from-[#7C2D12] via-[#9A3412] to-[#C2410C]',
    fallbackBadgeClass: 'bg-orange-50 text-orange-900',
  },
  supermarket: {
    key: 'supermarket',
    variantId: 'einkaufen_1',
    imagePath: '/src/assets/images/exercise_supermarket_shopping_1798728534384.jpg',
    topicLabelDe: 'Einkaufen & Supermarkt',
    altDe: 'Heller deutscher Bio-Supermarkt mit frischem Obst, Gemüse und Regalen',
    fallbackGradientClass: 'from-[#1F4E5F] via-[#2E8B57] to-[#3B9B6F]',
    fallbackBadgeClass: 'bg-emerald-50 text-emerald-900',
  },
  work: {
    key: 'work',
    variantId: 'arbeit_1',
    imagePath: '/src/assets/images/newsroom_office_visa_1798392849907.jpg',
    topicLabelDe: 'Arbeit, Bewerbung & Büro',
    altDe: 'Modernes Büro mit Bewerbungsunterlagen und Schreibtisch',
    fallbackGradientClass: 'from-[#0F2B5B] via-[#1B3A70] to-[#2B5091]',
    fallbackBadgeClass: 'bg-slate-100 text-slate-900',
  },
  craft: {
    key: 'craft',
    variantId: 'arbeit_2',
    imagePath: '/src/assets/images/newsroom_ausbildung_craft_1798392851590.jpg',
    topicLabelDe: 'Werkstatt, Ausbildung & Handwerk',
    altDe: 'Praxisnahe Berufsausbildung und Hauswerkstatt in Deutschland',
    fallbackGradientClass: 'from-[#78350F] via-[#92400E] to-[#B45309]',
    fallbackBadgeClass: 'bg-amber-50 text-amber-900',
  },
  family: {
    key: 'family',
    variantId: 'familie_1',
    imagePath: '/src/assets/images/exercise_family_kitchen_1798727134289.jpg',
    topicLabelDe: 'Familie, Küche & Feste',
    altDe: 'Familie und Freunde im freundlichen Gespräch am Küchentisch',
    fallbackGradientClass: 'from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]',
    fallbackBadgeClass: 'bg-rose-50 text-rose-900',
  },
  cinema: {
    key: 'cinema',
    variantId: 'kultur_1',
    imagePath: '/src/assets/images/exercise_cinema_culture_1798728534670.jpg',
    topicLabelDe: 'Kino, Theater & Kultur',
    altDe: 'Historisches deutsches Kino- und Theaterfoyer mit warmem Abendlicht',
    fallbackGradientClass: 'from-[#3B185F] via-[#6B2D5C] to-[#9D446E]',
    fallbackBadgeClass: 'bg-purple-50 text-purple-900',
  },
  sport: {
    key: 'sport',
    variantId: 'sport_1',
    imagePath: '/src/assets/images/exercise_sport_leisure_1798728537701.jpg',
    topicLabelDe: 'Sport, Freizeit & Verein',
    altDe: 'Sonniger deutscher Sportverein mit Laufbahn, Park und Fahrrädern',
    fallbackGradientClass: 'from-[#065F46] via-[#059669] to-[#10B981]',
    fallbackBadgeClass: 'bg-emerald-50 text-emerald-900',
  },
  bank: {
    key: 'bank',
    variantId: 'bank_1',
    imagePath: '/src/assets/images/exercise_bank_service_1798728536677.jpg',
    topicLabelDe: 'Bank, Service & Beratung',
    altDe: 'Moderne Bank- und Kundenberatung in heller europäischer Filiale',
    fallbackGradientClass: 'from-[#1E3A5F] via-[#2B547E] to-[#3E6FA1]',
    fallbackBadgeClass: 'bg-blue-50 text-blue-900',
  },
  media: {
    key: 'media',
    variantId: 'medien_1',
    imagePath: '/src/assets/images/newsroom_audio_learning_1798392851547.jpg',
    topicLabelDe: 'Medien, Audio & Radio',
    altDe: 'Hörtraining mit Kopfhörern, Audio-Podcasts und digitalen Medien',
    fallbackGradientClass: 'from-[#1E293B] via-[#334155] to-[#475569]',
    fallbackBadgeClass: 'bg-sky-50 text-sky-900',
  },
  city: {
    key: 'city',
    variantId: 'kultur_2',
    imagePath: '/src/assets/images/newsroom_cityhall_digital_1798392851613.jpg',
    topicLabelDe: 'Stadt, Rathaus & Kultur',
    altDe: 'Rathaus, Stadtplatz und europäische Architektur im Tageslicht',
    fallbackGradientClass: 'from-[#1E3A5F] via-[#2B4C7E] to-[#3E649E]',
    fallbackBadgeClass: 'bg-blue-50 text-blue-900',
  },
  'radio-studio': {
    key: 'radio-studio',
    variantId: 'radio_1',
    imagePath: '/src/assets/images/hoeren_radio_studio_1798821142231.jpg',
    topicLabelDe: 'Radio, Durchsage & Studio',
    altDe: 'Österreichisches Radiostudio mit Mikrofon, Kopfhörern und Blick auf Wien',
    fallbackGradientClass: 'from-[#0F2B5B] via-[#1D4ED8] to-[#0284C7]',
    fallbackBadgeClass: 'bg-sky-50 text-sky-900',
  },
  'museum-tour': {
    key: 'museum-tour',
    variantId: 'fuehrung_1',
    imagePath: '/src/assets/images/hoeren_museum_tour_1798821141626.jpg',
    topicLabelDe: 'Museum, Oper & Führung',
    altDe: 'Geführter Rundgang in einem historischen Wiener Museum und Opernfoyer mit Audioguide',
    fallbackGradientClass: 'from-[#4A2511] via-[#8B4513] to-[#C68B59]',
    fallbackBadgeClass: 'bg-amber-50 text-amber-900',
  },
  'voicemail-desk': {
    key: 'voicemail-desk',
    variantId: 'nachricht_1',
    imagePath: '/src/assets/images/hoeren_voicemail_desk_1798821141097.jpg',
    topicLabelDe: 'Nachricht, Mobilbox & Termin',
    altDe: 'Heller Schreibtisch mit Smartphone, Notizbuch, Kalender und Kaffeetasse',
    fallbackGradientClass: 'from-[#1E3A5F] via-[#3B6998] to-[#6B9AC4]',
    fallbackBadgeClass: 'bg-blue-50 text-blue-900',
  },
  'cafe-talk': {
    key: 'cafe-talk',
    variantId: 'gespraech_1',
    imagePath: '/src/assets/images/hoeren_cafe_conversation_1798821143056.jpg',
    topicLabelDe: 'Kaffeehaus & Alltagsgespräch',
    altDe: 'Wiener Kaffeehaustisch am Sonnenfenster mit zwei Kaffeetassen und Apfelstrudel',
    fallbackGradientClass: 'from-[#6B2D24] via-[#9A4E3B] to-[#D49A6A]',
    fallbackBadgeClass: 'bg-amber-50 text-amber-900',
  },
  'panel-discussion': {
    key: 'panel-discussion',
    variantId: 'diskussion_1',
    imagePath: '/src/assets/images/hoeren_panel_discussion_1798821142291.jpg',
    topicLabelDe: 'Radio-Diskussion & Meinungen',
    altDe: 'Moderne Gesprächsrunde im Radiostudio mit zwei Mikrofonen und Kopfhörern',
    fallbackGradientClass: 'from-[#1E293B] via-[#334155] to-[#0F766E]',
    fallbackBadgeClass: 'bg-teal-50 text-teal-900',
  },
  'skill-lesen': {
    key: 'skill-lesen',
    variantId: 'kurs_1',
    imagePath: '/src/assets/images/newsroom_oesd_exam_1798463385281.jpg',
    topicLabelDe: 'Leseverstehen',
    altDe: 'Deutschprüfung Leseverstehen mit Textheft und Notizen',
    fallbackGradientClass: 'from-[#162647] via-[#1F3563] to-[#2B4A8A]',
    fallbackBadgeClass: 'bg-indigo-50 text-indigo-900',
  },
  'skill-hoeren': {
    key: 'skill-hoeren',
    variantId: 'medien_1',
    imagePath: '/src/assets/images/newsroom_audio_learning_1798392851547.jpg',
    topicLabelDe: 'Hörverstehen',
    altDe: 'Hörverstehen-Übung mit Kopfhörern und Transkription',
    fallbackGradientClass: 'from-[#0F3D4C] via-[#155E75] to-[#0E7490]',
    fallbackBadgeClass: 'bg-cyan-50 text-cyan-900',
  },
  'skill-schreiben': {
    key: 'skill-schreiben',
    variantId: 'schule_2',
    imagePath: '/src/assets/images/newsroom_telc_exam_1798463382339.jpg',
    topicLabelDe: 'Schreiben & Strukturen',
    altDe: 'Prüfungsvorbereitung Schreiben mit Schreibblock und Leitpunkten',
    fallbackGradientClass: 'from-[#78350F] via-[#92400E] to-[#B45309]',
    fallbackBadgeClass: 'bg-amber-50 text-amber-900',
  },
  'skill-sprechen': {
    key: 'skill-sprechen',
    variantId: 'familie_1',
    imagePath: '/src/assets/images/exercise_family_kitchen_1798727134289.jpg',
    topicLabelDe: 'Sprechen & Dialog',
    altDe: 'Mündliche Prüfungsvorbereitung und Alltagsgespräch auf Deutsch',
    fallbackGradientClass: 'from-[#064E3B] via-[#065F46] to-[#047857]',
    fallbackBadgeClass: 'bg-emerald-50 text-emerald-900',
  },
  'skill-goethe': {
    key: 'skill-goethe',
    variantId: 'schule_3',
    imagePath: '/src/assets/images/newsroom_goethe_exam_1798463383063.jpg',
    topicLabelDe: 'Prüfungstraining',
    altDe: 'Goethe- und ÖSD-Prüfungsvorbereitung mit Lernmaterialien',
    fallbackGradientClass: 'from-[#162647] via-[#1E3A5F] to-[#2B547E]',
    fallbackBadgeClass: 'bg-blue-50 text-blue-900',
  },
};

interface TopicClassificationRule {
  theme: EditorialSceneThemeId;
  /** Primary & secondary thematically matching photo keys (tried in order before falling back to unique SVG) */
  photoVariants: readonly ExerciseImageKey[];
  topicLabelDe: string;
  motifDe: string;
  motifEn: string;
  keywords: readonly string[];
}

/**
 * Granular topic rules matching the exact content of each exercise title before falling back to topic/skill.
 * Multiple variants per theme prevent visible photo repeats across multi-exercise categories,
 * including explicit disambiguation for Bibliothek (5.5 / 5.21 / 5.23) and Hausordnung (5.7 / 5.8 / 5.22).
 */
const GRANULAR_TOPIC_RULES: readonly TopicClassificationRule[] = [
  // ---- Specific Teil 5 & high-precision disambiguation rules first ----
  {
    theme: 'schwimmbad_therme',
    photoVariants: ['pool'],
    topicLabelDe: 'Hallenbad & Therme',
    motifDe: 'Hallenbad mit Schwimmbahnen oder entspannte Thermalbad-Landschaft',
    motifEn: 'Modern German indoor swimming pool lanes or warm thermal spa hall',
    keywords: ['badeordnung', 'hallenbad', 'therme', 'schwimmbad', 'schwimmen lernen', 'sauna'],
  },
  {
    theme: 'kletterhalle',
    photoVariants: ['climbing'],
    topicLabelDe: 'Kletterhalle & Bouldern',
    motifDe: 'Helle Kletterhalle mit bunten Klettergriffen, Sicherungsseilen und Matten',
    motifEn: 'Bright German indoor climbing gym with colorful holds, ropes, and safety mats',
    keywords: ['kletterhalle', 'klettern', 'boulder'],
  },
  {
    theme: 'camping',
    photoVariants: ['camping'],
    topicLabelDe: 'Campingplatz & Zelturlaub',
    motifDe: 'Sonniger Campingplatz mit Zelten am See und Bergen im Hintergrund',
    motifEn: 'Sunny alpine lakeside campground with dome tents and pine trees',
    keywords: ['campingplatz', 'camping', 'zeltplatz', 'zelten'],
  },
  {
    theme: 'gemeinschaftsgarten',
    photoVariants: ['garden'],
    topicLabelDe: 'Gemeinschaftsgarten & Gartenordnung',
    motifDe: 'Urbaner Gemeinschaftsgarten mit Hochbeeten, Kräutern, Sonnenblumen und Gießkannen',
    motifEn: 'German urban community garden with wooden raised beds, herbs, and watering cans',
    keywords: ['gartenordnung', 'gemeinschaftsgarten', 'schrebergarten', 'gärtnern', 'gartenmesse'],
  },
  {
    theme: 'musikraum',
    photoVariants: ['music'],
    topicLabelDe: 'Musikübungsraum & Instrumente',
    motifDe: 'Akustischer Musikübungsraum mit Klavier, Gitarre, Notenständern und Holzwänden',
    motifEn: 'Acoustic music rehearsal room with upright piano, guitar, and music stands',
    keywords: ['musikübungsraum', 'proberaum', 'proberäume', 'musikunterricht', 'instrument lernen'],
  },
  {
    theme: 'spielanleitung',
    photoVariants: [],
    topicLabelDe: 'Spielanleitung & Brettspiele',
    motifDe: 'Gesellschaftsspiel mit bunten Spielkarten, Würfeln und Tier-/Farbfiguren am Holztisch',
    motifEn: 'Tabletop German board game with colorful cards, wooden tokens, and dice on a table',
    keywords: ['spielanleitung', 'fuchs, eule, igel', 'rätselfarben', 'brettspiel'],
  },
  {
    theme: 'archiv_bibliothek',
    photoVariants: ['archive'],
    topicLabelDe: 'Stadtarchiv & Lesesaal',
    motifDe: 'Historischer Lesesaal im Stadtarchiv mit Aktenboxen, Eichenregalen und grünen Leselampen',
    motifEn: 'Historic German city archive reading room with archival boxes, oak shelves, and brass lamps',
    keywords: ['stadtarchiv', 'lesesaal', 'fotoalben'],
  },
  {
    theme: 'hausordnung',
    photoVariants: ['city', 'skill-goethe'],
    topicLabelDe: 'Hausordnung & Bildungszentrum',
    motifDe: 'Seminargebäude oder Bildungszentrum mit übersichtlicher Hausordnung am Empfang',
    motifEn: 'German adult education center lobby with welcome desk and clear house rules board',
    keywords: ['bildungszentrum seehof', 'volkshochschule', 'teilnahmebedingungen'],
  },
  {
    theme: 'hotel_restaurant',
    photoVariants: ['hotel', 'cafe-talk'],
    topicLabelDe: 'Gästehaus, Kaffeehaus & Gastronomie',
    motifDe: 'Ruhiges Kloster-Gästehaus, Wiener Kaffeehaus, Konditorei oder Restaurantterrasse',
    motifEn: 'Peaceful monastery guesthouse, Viennese coffeehouse, pastry shop, or restaurant terrace',
    keywords: [
      'gästehaus', 'kloster lindenau', 'hoteltipps', 'hotel', 'unterkunft', 'pension', 'hostel',
      'restaurant', 'kaffeehaus', 'konditorei', 'café', 'kaffee', 'frühstück', 'käserei', 'emmentaler',
      'schokolade', 'gastronomie', 'speise', 'kantine', 'فندق',
    ],
  },
  {
    theme: 'ausbildung_handwerk',
    photoVariants: ['craft'],
    topicLabelDe: 'Hauswerkstatt, Berufsbildung & Handwerk',
    motifDe: 'Moderne Hauswerkstatt, Berufsbildungszentrum oder duale Ausbildung im Handwerk',
    motifEn: 'Clean German community craft workshop, vocational training center, or apprenticeship',
    keywords: [
      'hauswerkstatt', 'berufsbildungszentrum', 'reparatur-café', 'handwerker', 'ausbildung',
      'handwerk', 'werkstatt', 'praktikum', 'betrieb', 'technik', 'maschine', 'elektr', 'meister',
      'lehrstelle', 'berufsschule', 'fabrik', 'industrie', 'kfz', 'bäckerei', 'مهني',
    ],
  },
  {
    theme: 'arzt_pflege',
    photoVariants: ['medical'],
    topicLabelDe: 'Universitätsklinikum, Arztpraxis & Pflege',
    motifDe: 'Universitätsklinikum mit Parkleitsystem, helle Arztpraxis oder Pflegestation',
    motifEn: 'German university hospital campus entrance, doctor office, or nursing care ward',
    keywords: [
      'universitätsklinikum', 'pflege', 'arzt', 'ärzt', 'arztpraxis', 'arztvertretung',
      'gesundheit', 'krankenhaus', 'spital', 'krank', 'klinik', 'apotheke', 'medizin',
      'naturmedizin', 'schulmedizin', 'patient', 'praxis', 'therap', 'impf', 'zahn', 'vorsorge',
      'notfall', 'sanität', 'schmerz', 'behandlung', 'rollstuhl', 'barrierefrei', 'yoga', 'schlaf',
      'تمريض', 'طبيب', 'صحة',
    ],
  },
  {
    theme: 'fahrrad_markt',
    photoVariants: ['market'],
    topicLabelDe: 'Fahrradverleih, E-Bike & Wochenmarkt',
    motifDe: 'Fahrradverleih am Hauptbahnhof, Stadtfahrrad am Wochenmarkt oder Flohmarkt',
    motifEn: 'Bicycle rental station at a German main station, farmers market, or Sunday flea market',
    keywords: [
      'fahrradverleih', 'fahrrad', 'e-bike', 'radwege', 'radfahr', 'basar', 'weihnachtsbasar',
      'weihnachtsmarkt', 'flohmarkt', 'gemüse', 'wochenmarkt', 'bäcker', 'tauschbörsen',
    ],
  },
  {
    theme: 'verkehr_zug',
    photoVariants: ['transport'],
    topicLabelDe: 'Hauptbahnhof, Gepäckservice, E-Moped & Verkehr',
    motifDe: 'Hauptbahnhof mit Gepäckschließfächern, Regionalzug, E-Moped-Station oder Nahverkehr',
    motifEn: 'German main railway station luggage lockers, commuter train, e-moped sharing, or transit',
    keywords: [
      'gepäckservice', 'hauptbahnhof', 'e-moped', 'e-scooter', 'verkehrswarnung', 'zugverkehr',
      'zugverspätung', 'zugdurchsagen', 'verkehrsinfos', 'verkehrsdurchsagen', 'fernbus',
      'nachtzug', 'nachtbusse', 'nahverkehr', 'autofrei', 'tempolimit', 'autobahn', 'panne',
      'verkehr', 'auto', 'zug', 'bahn', 'bus', 'straßenbahn', 'u-bahn', 's-bahn', 'öpnv',
      'pendel', 'fahrplan', 'bahnhof', 'führerschein', 'stau', 'mobilität', 'fahrkarte',
      'carsharing', 'haltestelle', 'verspätung', 'abfahrt', 'gleis', 'قطار', 'مواصلات',
    ],
  },
  {
    theme: 'wohnung',
    photoVariants: ['housing'],
    topicLabelDe: 'Wohnungssuche, Studentenwohnheim & WG',
    motifDe: 'Helles Studentenwohnheim, WG-Zimmer, Wohnungsanzeigen in der Zeitung oder Umzug',
    motifEn: 'Bright student dormitory room, shared flat, housing classifieds newspaper, or moving day',
    keywords: [
      'studentenwohnheim', 'wohnungssuche', 'wohnung', 'wohnraum', 'wohnen', 'generationen-wg',
      'miete', 'vermiet', 'umzug', 'zimmer', 'hausmeister', 'miethaus', 'einfamilienhaus',
      'nachbar', 'zeitung', 'stadtzeitung', 'immobil', 'möbel', 'einricht', 'wg-', 'wg ',
      'haushalt', 'balkon', 'heizung', 'kaution', 'شقة', 'سكن',
    ],
  },
  {
    theme: 'umwelt_klima',
    photoVariants: ['nature'],
    topicLabelDe: 'Umwelt, Klima & Nachhaltigkeit',
    motifDe: 'Nachhaltiges Dorf mit Solarenergie, plastikfreier Alltag, Trinkbrunnen oder Lebensmittelrettung',
    motifEn: 'Eco awareness day, plastic-free life, public drinking fountain, solar village, or food sharing',
    keywords: [
      'umwelttag', 'lebensmittelverschwendung', 'trinkbrunnen', 'plastik', 'tafel', 'umwelt',
      'recycl', 'nachhaltig', 'ökolog', 'grünflächen', 'strom erzeugt', 'klimaschutz', 'fleischsteuer',
    ],
  },
  {
    theme: 'kino_kultur',
    photoVariants: ['cinema', 'museum-tour'],
    topicLabelDe: 'Kino, Oper, Theater & Museum',
    motifDe: 'Wiener Staatsoper, Museumsführung, Puppenkiste, Stadtteilkino oder Konzertsaal',
    motifEn: 'Vienna State Opera, guided museum tour, puppet theater, neighborhood cinema, or concert hall',
    keywords: [
      'kino', 'kinoprogramm', 'film', 'jugendfilm', 'filmemacher', 'theater', 'theaterkarten',
      'puppenkiste', 'staatsoper', 'mozart', 'bühne', 'konzert', 'musik', 'volksmusik', 'chor',
      'museum', 'deutsches museum', 'technisches museum', 'freilichtmuseum', 'haus der geschichte',
      'planetarium', 'wachsfiguren', 'madame tussauds', 'kristallwelten', 'swarovski', 'sanssouci',
      'schloss', 'schönbrunn', 'festung', 'ausstellung', 'kunst', 'kulturzentrum', 'kulturtipp',
      'roman', 'buchladen', 'إعلام', 'سينما',
    ],
  },
  {
    theme: 'wetter_kueste',
    photoVariants: ['weather'],
    topicLabelDe: 'Wetter, Küste, Bodensee & Schifffahrt',
    motifDe: 'Nordseeküste, Bodensee, Rheindampfer oder Wetterbericht am See',
    motifEn: 'North Sea coastline, Lake Constance, Rhine riverboat, or coastal weather scene',
    keywords: [
      'nordsee', 'bodensee', 'küstenwanderung', 'küste', 'wattenmeer', 'dampfschiff', 'rhein',
      'schiff', 'fluss', 'wetterbericht', 'wetterwechsel', 'wetter', 'sturm', 'klima', 'strand',
      'meer', 'verregnetes wochenende',
    ],
  },
  {
    theme: 'flughafen_reise',
    photoVariants: ['travel'],
    topicLabelDe: 'Flughafen, Urlaub & Reise',
    motifDe: 'Europäischer Flughafen, Städtereise, Koffer oder Urlaubsplanung',
    motifEn: 'European airport departure hall, city trip, luggage, or holiday planning',
    keywords: [
      'flughafen', 'flugverspätung', 'flugzeug', 'flugticket', 'abflug', 'fliegen',
      'reisedokumente', 'urlaubsreise', 'reisepläne', 'reisetipps', 'klassenreise', 'städtereisen',
      'reise', 'urlaub', 'ferienreise', 'sommerferien', 'koffer', 'touris', 'ausland', 'england',
      'ägypten', 'passagier', 'städtetrip', 'reiseführer', 'سفر', 'مطار',
    ],
  },
  {
    theme: 'ausflug_natur',
    photoVariants: ['nature'],
    topicLabelDe: 'Ausflug, Alpen & Natur',
    motifDe: 'Alpen-Wanderweg, Nationalpark, Bio-Bauernhof oder Leben auf dem Land',
    motifEn: 'Alpine hiking trail, national park forest, organic farm, or countryside life',
    keywords: [
      'nationalpark', 'bio-bauernhof', 'bauernhof', 'bio-', 'auf dem land', 'ausflug', 'natur',
      'wandern', 'wanderwege', 'wald', 'berg', 'alpen', 'park', 'karte', 'garten', 'landschaft',
      'outdoor', 'naturschutz', 'طبيعة', 'رحلة',
    ],
  },
  {
    theme: 'einkaufen_supermarkt',
    photoVariants: ['supermarket'],
    topicLabelDe: 'Einkaufen, Supermarkt & Mode',
    motifDe: 'Moderner Supermarkt, Einkaufsstraße, Secondhand-Mode oder Kaufhaus',
    motifEn: 'Modern German supermarket, shopping street, secondhand fashion, or department store',
    keywords: [
      'einkaufstipps', 'einkaufen', 'einkaufsstraßen', 'supermarkt', 'kaufhaus', 'sonderangebote',
      'modekatalog', 'secondhand', 'kleiderschrank', 'sonntagsöffnung', 't-shirt', 'umtauschen',
      'kleidung', 'bekleidung', 'modetrend', 'laden', 'geschäft', 'shop', 'preis', 'rabatt',
      'angebot', 'lebensmittel', 'reklamation', 'bestellung', 'konsum', 'mode:', 'تسوق', 'سوق',
    ],
  },
  {
    theme: 'arbeit_buero',
    photoVariants: ['work'],
    topicLabelDe: 'Arbeit, Bewerbung & Büro',
    motifDe: 'Modernes Büro, Homeoffice, Bewerbungsgespräch, Vier-Tage-Woche oder Berufsalltag',
    motifEn: 'Modern office workspace, home office, job interview, or career planning in Germany',
    keywords: [
      'arbeitstag', 'berufstipps', 'berufswahl', 'nebenjob', 'ferienjobs', 'zeitmanagement',
      'workcamps', 'homeoffice', 'vier-tage-woche', 'rente', 'weiterbildung', 'arbeit', 'bewerbung',
      'büro', 'job', 'beruf', 'stelle', 'chef', 'kolleg', 'gehalt', 'vertrag',
      'vorstellungsgespräch', 'lebenslauf', 'karriere', 'unternehmen', 'firma', 'teilzeit',
      'überstunden', 'kündigung', 'projekt', 'visum', 'anerkennung', 'عمل', 'وظيفة',
    ],
  },
  {
    theme: 'sport_freizeit',
    photoVariants: ['sport'],
    topicLabelDe: 'Sport, Verein & Bewegung',
    motifDe: 'Deutscher Sportverein, Laufbahn im Stadtpark, Marathon, Skifahren oder Skaten',
    motifEn: 'German sports club, park jogging track, marathon, skiing in Austria, or youth camp',
    keywords: [
      'sportverein', 'sport', 'bewegung', 'joggen', 'marathon', 'skilehrer', 'ski', 'skaten',
      'fitness', 'feriencamp', 'camp', 'verein', 'freizeit', 'fußball', 'training',
    ],
  },
  {
    theme: 'bank_behoerde',
    photoVariants: ['bank'],
    topicLabelDe: 'Bank, Behörde, Ehrenamt & Service',
    motifDe: 'Moderne Bankberatung, Bargeld-Debatte, Ehrenamt, Pflichtjahr oder Bürgerbüro',
    motifEn: 'Modern bank consultation desk, cashless payment, volunteering, or civic service office',
    keywords: [
      'kundenservice', 'taschengeld', 'bargeld', 'ohne geld', 'bank', 'konto', 'versicherung',
      'steuer', 'geld', 'polizei', 'polizeimeldung', 'fundsachen', 'behörde', 'amt', 'rathaus',
      'post', 'paket', 'sprechzeiten', 'freiwilligendienst', 'freiwilligenarbeit', 'pflichtjahr',
      'ehrenamt', 'unpünktlichkeit', 'tagebuch',
    ],
  },
  {
    theme: 'medien_audio',
    photoVariants: ['radio-studio', 'voicemail-desk', 'panel-discussion', 'media'],
    topicLabelDe: 'Radio, Nachrichten, Diskussion & Medien',
    motifDe: 'Radiostudio, Mobilbox-Nachricht, Gesprächsrunde mit Mikrofonen oder Hörtraining',
    motifEn: 'Austrian radio broadcast studio, desk smartphone voicemail, panel discussion, or headphones',
    keywords: [
      'computerspiele', 'computerspielen', 'computerkurse', 'spitalradio', 'radiotipps',
      'radiostudio', 'radio donau', 'radio tirol', 'radio alpenwelle', 'handys',
      'facebook', 'soziale netzwerke', 'fernseher', 'künstliche intelligenz', 'medien', 'radio',
      'podcast', 'fernsehen', 'social media', 'smartphone', 'handy', 'nachricht', 'mobilbox',
      'ansage', 'durchsage', 'anrufbeantworter', 'anruf', 'anrufe', 'telefon', 'interview',
      'diskussion', 'hörverstehen', 'hörtext', 'brandmeldung',
    ],
  },
  {
    theme: 'schule_uni',
    photoVariants: ['study', 'skill-schreiben', 'skill-goethe', 'skill-lesen'],
    topicLabelDe: 'Schule, Bibliothek, Studium & Sprachkurs',
    motifDe: 'Stadtbibliothek, Universitätsbibliothek, Klassenzimmer, Tandem oder Sprachkurs',
    motifEn: 'Public city library, university library, bright classroom, or German language course',
    keywords: [
      'stadtbibliothek', 'benutzungsordnung der bibliothek', 'bibliothek', 'bibliotheksführung',
      'klassenarbeit', 'schülerzeitung', 'fernstudium', 'studiengebühren', 'schuluniformen',
      'schulnoten', 'noten in der grundschule', 'nachhilfe', 'hausaufgaben', 'abitur', 'mathe',
      'sprachcafés', 'tandem', 'fremdsprache', 'lernstress', 'schule', 'studium', 'universität',
      'uni ', 'kurs', 'sprachkurs', 'klasse', 'lehrer', 'student', 'bildung', 'seminar', 'workshop',
      'wortschatz', 'artikel', 'präposition', 'synonym', 'antonym', 'satzbau', 'grammatik',
      'paraphrase', 'memory', 'lernen', 'دراسة', 'مدرسة',
    ],
  },
  {
    theme: 'tiere_haustiere',
    photoVariants: ['nature', 'family'],
    topicLabelDe: 'Haustiere, Tierheim & Zoo',
    motifDe: 'Familie mit Hund oder Katze im Park, Tierheim-Ehrenamt oder Besuch im Zoo',
    motifEn: 'Family with pet dog or cat in a park, animal shelter volunteering, or city zoo',
    keywords: ['haustier', 'hund', 'katze', 'fische', 'zoo', 'tierpark', 'tierheim', 'tier'],
  },
  {
    theme: 'familie_kueche',
    photoVariants: ['family', 'cafe-talk'],
    topicLabelDe: 'Familie, Gemeinschaftsküche & Feste',
    motifDe: 'Gemeinschaftsküche, Kaffeehaus-Gespräch mit Freunden, Familienfeier oder Kinderbetreuung',
    motifEn: 'Shared community kitchen, coffeehouse chat with friends, family celebration, or childcare',
    keywords: [
      'gemeinschaftsküche', 'familienrezepte', 'schweizer küche', 'kochkurs', 'vegetarisch',
      'köche', 'hochzeit', 'brautpaare', 'geburtstagsparty', 'geburtstag', 'grillen',
      'ferienfreundschaften', 'verliebtheit', 'kinderbetreuung', 'kindergarten', 'großeltern',
      'seniorenheim', 'familie', 'küche', 'kochen', 'essen', 'freunde', 'freundschaft', 'fest',
      'stadtfest', 'kind', 'eltern', 'einladung', 'party', 'feier', 'backen', 'beziehung',
      'zusammenleben', 'redewendung', 'gespräch', 'عائلة', 'طعام',
    ],
  },
  {
    theme: 'stadt_architektur',
    photoVariants: ['city'],
    topicLabelDe: 'Stadt, Geschichte & D-A-CH',
    motifDe: 'Historische Altstadt, Dresden, Wien, Reichstag Berlin oder Stadtführung',
    motifEn: 'Historic European old town, Dresden bridge, Vienna, Berlin Reichstag, or city tour',
    keywords: [
      'reichstag', 'potsdam', 'dresden', 'wien', 'berlin', 'münchen', 'hamburg', 'salzburg',
      'dortmund', 'stadtführung', 'stadtrundfahrt', 'altstadt', 'stadt', 'historisch', 'kultur',
      'politik', 'gesellschaft', 'digital', 'internet', 'online', 'computer', 'software', 'd/a/ch',
      'österreich', 'schweiz', 'مدينة', 'بلدية',
    ],
  },
  {
    theme: 'alltag_service',
    photoVariants: ['skill-lesen'],
    topicLabelDe: 'Alltag, Ziele & Kurznachrichten',
    motifDe: 'Alltagsnotizen, persönliche Lebensziele, Termine und praktische Hinweise im Alltag',
    motifEn: 'German everyday notebook, personal milestones, calendar notes, and daily life scenes',
    keywords: ['alltagstexte', 'alltagstipps', 'alltag', 'termine', 'neue wege'],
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
  if (s.includes('goethe') || s.includes('modelltest')) {
    return 'skill-goethe';
  }
  if (s.includes('wort') || s.includes('spiel')) {
    return 'study';
  }
  return 'skill-lesen';
}

function resolveSkillTheme(skill?: string): EditorialSceneThemeId {
  const s = (skill ?? '').trim().toLowerCase();
  if (s.includes('hoer') || s.includes('hör') || s.includes('audio')) return 'medien_audio';
  if (s.includes('schreib') || s.includes('grammatik') || s.includes('tipp')) return 'schule_uni';
  if (s.includes('sprech') || s.includes('dialog')) return 'familie_kueche';
  return 'alltag_service';
}

function matchGranularRule(text: string): TopicClassificationRule | null {
  const normalized = text.trim().toLowerCase();
  if (!normalized) return null;
  for (const rule of GRANULAR_TOPIC_RULES) {
    for (const kw of rule.keywords) {
      if (normalized.includes(kw)) {
        return rule;
      }
    }
  }
  return null;
}

function classifyExercise(
  title: string,
  topic?: string,
  skill?: string
): {
  rule: TopicClassificationRule | null;
  primarySpec: ExerciseImageSpec;
  candidatePhotoKeys: ExerciseImageKey[];
  theme: EditorialSceneThemeId;
  topicLabelDe: string;
  motifDe: string;
  motifEn: string;
} {
  // Always prioritize concrete keywords in the exercise title before generic topic labels
  const titleRule = matchGranularRule(title ?? '');
  const topicRule = titleRule ?? matchGranularRule(topic ?? '');

  if (topicRule) {
    const primaryKey = topicRule.photoVariants[0] ?? resolveSkillFallbackKey(skill);
    return {
      rule: topicRule,
      primarySpec: EXERCISE_IMAGE_CATALOG[primaryKey],
      candidatePhotoKeys: [...topicRule.photoVariants],
      theme: topicRule.theme,
      topicLabelDe: topicRule.topicLabelDe,
      motifDe: topicRule.motifDe,
      motifEn: topicRule.motifEn,
    };
  }

  const fallbackKey = resolveSkillFallbackKey(skill);
  const spec = EXERCISE_IMAGE_CATALOG[fallbackKey];
  const theme = resolveSkillTheme(skill);
  return {
    rule: null,
    primarySpec: spec,
    candidatePhotoKeys: [fallbackKey],
    theme,
    topicLabelDe: spec.topicLabelDe,
    motifDe: `${spec.topicLabelDe}: ${title}`,
    motifEn: `German exam exercise scene for ${title}`,
  };
}

/**
 * Single-card lookup preserving backwards compatibility.
 * Automatically selects the most relevant local 16:9 preview image based on
 * keywords in the exercise title first, then topic, falling back cleanly to a skill-specific image.
 */
export function getExerciseImage(
  title: string,
  topic?: string,
  skill?: string
): ExerciseImageSpec {
  return classifyExercise(title, topic, skill).primarySpec;
}

/**
 * Computes a clean canonical 1:1 image path for an exercise object's explicit `image` field.
 */
export function getCanonicalExerciseImagePath(
  id: string,
  title: string,
  topic?: string,
  skill?: string
): string {
  const safeId = id.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
  const classification = classifyExercise(title, topic, skill);
  return `/images/exercises/${safeId}.webp?v=${classification.primarySpec.variantId}`;
}

/**
 * Assigns a 100% UNIQUE, thematically exact image to every card in a single page or tab.
 * Guarantees that NO two cards on the same view ever share the exact same image URL or repeat a photo:
 * 1. If a card's explicit image points to an unused bundled photo, claim it.
 * 2. Otherwise try the card's ordered topic-specific photo variants (e.g. reise_1 -> reise_2 -> reise_3).
 * 3. Only if all thematically matching bundled photos are already claimed on this view, generate
 *    a bespoke, 100% unique local 16:9 editorial SVG illustration for this exact exercise ID & title
 *    (and mark `hasDedicatedPhoto: false` for the missing-photo inventory).
 */
export function assignUniqueExerciseImages(
  items: readonly ExerciseImageRequest[]
): Record<string, ResolvedUniqueExerciseImage> {
  const usedPhotoPaths = new Set<string>();
  const usedImageUrls = new Set<string>();
  const result: Record<string, ResolvedUniqueExerciseImage> = {};

  for (const item of items) {
    const cleanId = item.id.trim() || item.title.trim();
    const safeSlug = cleanId.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
    const targetFilePath =
      item.explicitImage && item.explicitImage.startsWith('/images/exercises/')
        ? item.explicitImage.split('?')[0]
        : `/images/exercises/${safeSlug}.webp`;
    const classified = classifyExercise(item.title, item.topic, item.skill);

    let chosenSpec: ExerciseImageSpec | null = null;
    let customBundledPath: string | null = null;

    // 1) Respect explicit bundled photo path if explicitly set on the exercise object and unused
    if (
      item.explicitImage &&
      item.explicitImage.startsWith('/src/assets/images/') &&
      !usedPhotoPaths.has(item.explicitImage)
    ) {
      customBundledPath = item.explicitImage;
      const matched = Object.values(EXERCISE_IMAGE_CATALOG).find(
        (spec) => spec.imagePath === item.explicitImage
      );
      chosenSpec = matched ?? classified.primarySpec;
    }

    // 2) Otherwise pick the first unused photo variant strictly belonging to this card's exact topic
    if (!chosenSpec) {
      for (const candidateKey of classified.candidatePhotoKeys) {
        const spec = EXERCISE_IMAGE_CATALOG[candidateKey];
        if (!usedPhotoPaths.has(spec.imagePath)) {
          chosenSpec = spec;
          break;
        }
      }
    }

    if (chosenSpec) {
      const resolvedPath = customBundledPath ?? chosenSpec.imagePath;
      usedPhotoPaths.add(resolvedPath);
      usedImageUrls.add(resolvedPath);

      result[item.id] = {
        id: item.id,
        key: chosenSpec.key,
        variantId: chosenSpec.variantId,
        imagePath: resolvedPath,
        hasDedicatedPhoto: true,
        targetFilePath,
        topicLabelDe: classified.topicLabelDe,
        altDe: `${item.title} – ${chosenSpec.altDe}`,
        recommendedMotifDe: classified.motifDe,
        recommendedMotifEn: classified.motifEn,
        fallbackGradientClass: chosenSpec.fallbackGradientClass,
        fallbackBadgeClass: chosenSpec.fallbackBadgeClass,
      };
      continue;
    }

    // 3) All topic-matched photos are already shown on this page/tab -> create a unique bespoke 16:9 SVG scene
    let svgUri = buildUniqueEditorialSceneDataUri({
      id: cleanId,
      title: item.title,
      topicLabelDe: classified.topicLabelDe,
      theme: classified.theme,
    });
    let salt = 1;
    while (usedImageUrls.has(svgUri)) {
      svgUri = buildUniqueEditorialSceneDataUri({
        id: `${cleanId}-${salt}`,
        title: item.title,
        topicLabelDe: classified.topicLabelDe,
        theme: classified.theme,
      });
      salt += 1;
    }
    usedImageUrls.add(svgUri);

    result[item.id] = {
      id: item.id,
      key: `scene-${classified.theme}`,
      variantId: `${classified.theme}_${safeSlug}`,
      imagePath: svgUri,
      hasDedicatedPhoto: false,
      targetFilePath,
      topicLabelDe: classified.topicLabelDe,
      altDe: `${item.title} – ${classified.topicLabelDe}`,
      recommendedMotifDe: `${classified.motifDe} (spezifisch für: „${item.title}“)`,
      recommendedMotifEn: `${classified.motifEn} (specific scene for "${item.title}")`,
      fallbackGradientClass: classified.primarySpec.fallbackGradientClass,
      fallbackBadgeClass: classified.primarySpec.fallbackBadgeClass,
    };
  }

  return result;
}

/**
 * Returns the structured list of exercises that do not yet have their own dedicated photorealistic
 * file (currently rendered with a unique bespoke 16:9 editorial SVG illustration), so the user
 * can add or generate dedicated photos for them cleanly.
 */
export function getMissingDedicatedPhotoInventory(
  items: readonly ExerciseImageRequest[]
): MissingDedicatedPhotoItem[] {
  const assigned = assignUniqueExerciseImages(items);
  const missing: MissingDedicatedPhotoItem[] = [];
  for (const item of items) {
    const resolved = assigned[item.id];
    if (!resolved || resolved.hasDedicatedPhoto) continue;
    missing.push({
      id: item.id,
      titleDe: item.title,
      topicDe: item.topic ?? resolved.topicLabelDe,
      targetFilePath: resolved.targetFilePath,
      recommendedMotifDe: resolved.recommendedMotifDe,
      recommendedMotifEn: resolved.recommendedMotifEn,
    });
  }
  return missing;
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
