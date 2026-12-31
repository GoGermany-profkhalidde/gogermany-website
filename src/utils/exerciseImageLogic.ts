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
  /** Semantic topic variant code (e.g. reise_1, reise_2, arbeit_1, kultur_1) */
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
  /** True when backed by one of the 21 bundled photorealistic images (or custom /images/exercises/ photo). */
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
 * 21 distinct high-resolution local editorial photos bundled in `/src/assets/images/`
 * (15 existing + 6 newly generated) plus clean skill aliases.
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
    topicLabelDe: 'Arztpraxis & Pflege',
    altDe: 'Moderne Arztpraxis und Pflegestation im hellen Tageslicht',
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
    topicLabelDe: 'Hotel, Café & Restaurant',
    altDe: 'Sonnige Café- und Restaurantterrasse an einem Gasthof im D-A-CH-Raum',
    fallbackGradientClass: 'from-[#7C2D12] via-[#B45309] to-[#D97706]',
    fallbackBadgeClass: 'bg-amber-50 text-amber-900',
  },
  transport: {
    key: 'transport',
    variantId: 'verkehr_1',
    imagePath: '/src/assets/images/newsroom_train_commute_1798392851630.jpg',
    topicLabelDe: 'Verkehr, Zug & Bahn',
    altDe: 'Moderner Nahverkehrszug und Pendeln im deutschsprachigen Raum',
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
    topicLabelDe: 'Fahrrad & Wochenmarkt',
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
    topicLabelDe: 'Ausbildung & Handwerk',
    altDe: 'Praxisnahe Berufsausbildung und Handwerk in Deutschland',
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
 * Multiple variants per theme prevent visible photo repeats across multi-exercise categories.
 */
const GRANULAR_TOPIC_RULES: readonly TopicClassificationRule[] = [
  {
    theme: 'arzt_pflege',
    photoVariants: ['medical'],
    topicLabelDe: 'Arztpraxis, Pflege & Krankenhaus',
    motifDe: 'Helle deutsche Arztpraxis, Pflegestation oder Krankenhauszimmer',
    motifEn: 'Bright German doctor office, nursing care ward, or hospital room',
    keywords: [
      'pflege', 'arzt', 'ärzt', 'arztpraxis', 'arztvertretung', 'gesundheit', 'krankenhaus',
      'spital', 'krank', 'klinik', 'apotheke', 'medizin', 'patient', 'praxis', 'therap',
      'impf', 'zahn', 'vorsorge', 'notfall', 'sanität', 'schmerz', 'behandlung', 'rollstuhl',
      'barrierefrei', 'تمريض', 'طبيب', 'صحة',
    ],
  },
  {
    theme: 'wohnung',
    photoVariants: ['housing'],
    topicLabelDe: 'Wohnungssuche & Wohnen',
    motifDe: 'Helle Wohnung, Wohnungsanzeigen in der Zeitung, Schlüssel & WG-Alltag',
    motifEn: 'Bright apartment interior, housing classifieds newspaper, keys and shared flat',
    keywords: [
      'wohnungssuche', 'wohnung', 'wohnen', 'generationen-wg', 'miete', 'vermiet', 'umzug',
      'zimmer', 'hausordnung', 'hausmeister', 'miethaus', 'einfamilienhaus', 'nachbar',
      'anzeige', 'zeitung', 'immobil', 'möbel', 'einricht', 'wg-', 'wg ', 'haushalt',
      'balkon', 'heizung', 'kaution', 'شقة', 'سكن',
    ],
  },
  {
    theme: 'umwelt_klima',
    photoVariants: ['nature', 'supermarket'],
    topicLabelDe: 'Umwelt, Nachhaltigkeit & Recycling',
    motifDe: 'Umwelttag, plastikfreier Alltag, Trinkbrunnen oder Lebensmittelrettung',
    motifEn: 'Eco awareness day, plastic-free shopping, public drinking fountain, or food sharing',
    keywords: [
      'umwelttag', 'lebensmittelverschwendung', 'trinkbrunnen', 'plastik', 'tafel',
      'umwelt', 'recycl', 'nachhaltig', 'ökolog',
    ],
  },
  {
    theme: 'verkehr_zug',
    photoVariants: ['transport', 'market'],
    topicLabelDe: 'Verkehr, Zug, Bus & Mobilität',
    motifDe: 'Regionalzug, Bahnhof, Fernbus, Straßenverkehr oder sicherer Radweg',
    motifEn: 'German commuter train, railway station, long-distance bus, traffic, or cycle lane',
    keywords: [
      'verkehrswarnung', 'zugverkehr', 'zugverspätung', 'zugdurchsagen', 'verkehrsinfos',
      'verkehrsdurchsagen', 'fernbus', 'radwege', 'verkehr', 'auto', 'zug', 'bahn', 'bus',
      'straßenbahn', 'u-bahn', 's-bahn', 'öpnv', 'pendel', 'fahrplan', 'bahnhof',
      'führerschein', 'stau', 'mobilität', 'fahrkarte', 'carsharing', 'haltestelle',
      'verspätung', 'abfahrt', 'gleis', 'قطار', 'مواصلات',
    ],
  },
  {
    theme: 'kino_kultur',
    photoVariants: ['cinema', 'city'],
    topicLabelDe: 'Kino, Theater, Musik & Museum',
    motifDe: 'Deutsches Kino, Theaterfoyer, Konzertsaal oder Museumsausstellung',
    motifEn: 'German cinema marquee, theater foyer, concert hall, or museum gallery',
    keywords: [
      'kino', 'kinoprogramm', 'film', 'jugendfilm', 'theater', 'theaterkarten', 'konzert',
      'musik', 'volksmusik', 'museum', 'deutsches museum', 'wachsfiguren', 'madame tussauds',
      'kristallwelten', 'swarovski', 'sanssouci', 'schloss', 'ausstellung', 'kunst', 'roman',
      'إعلام', 'سينما',
    ],
  },
  {
    theme: 'wetter_kueste',
    photoVariants: ['weather', 'nature'],
    topicLabelDe: 'Wetter, Küste & Flussfahrt',
    motifDe: 'Nordseeküste, Rheindampfer, Wetterbericht oder dramatischer Himmel',
    motifEn: 'North Sea coastline, Rhine riverboat, weather sky, or coastal hike',
    keywords: [
      'nordsee', 'küstenwanderung', 'küste', 'wattenmeer', 'dampfschiff', 'rhein', 'schiff',
      'fluss', 'wetterbericht', 'wetterwechsel', 'wetter', 'sturm', 'klima', 'strand', 'meer',
    ],
  },
  {
    theme: 'flughafen_reise',
    photoVariants: ['travel', 'hotel', 'weather'],
    topicLabelDe: 'Flughafen, Urlaub & Reise',
    motifDe: 'Europäischer Flughafen, Reiseplanung, Koffer oder Urlaubsziel',
    motifEn: 'European airport departure hall, travel planning, luggage, or holiday destination',
    keywords: [
      'flughafen', 'flugverspätung', 'flugzeug', 'flugticket', 'abflug', 'fliegen',
      'reisedokumente', 'urlaubsreise', 'reisepläne', 'reisetipps', 'klassenreise', 'reise',
      'urlaub', 'ferienreise', 'sommerferien', 'koffer', 'touris', 'ausland', 'england',
      'ägypten', 'passagier', 'städtetrip', 'reiseführer', 'سفر', 'مطار',
    ],
  },
  {
    theme: 'hotel_restaurant',
    photoVariants: ['hotel', 'family'],
    topicLabelDe: 'Hotel, Café & Gastronomie',
    motifDe: 'Boutique-Hotel, gemütliches Café, Restaurantterrasse oder Käserei',
    motifEn: 'Boutique hotel, cozy German cafe, restaurant terrace, or Swiss cheese dairy',
    keywords: [
      'hoteltipps', 'hotel', 'unterkunft', 'pension', 'hostel', 'restaurant', 'café', 'kaffee',
      'frühstück', 'käserei', 'emmentaler', 'schokolade', 'gastronomie', 'speise', 'فندق',
    ],
  },
  {
    theme: 'ausflug_natur',
    photoVariants: ['nature', 'weather'],
    topicLabelDe: 'Ausflug, Natur & Nationalpark',
    motifDe: 'Alpen-Wanderweg, Nationalpark, Bio-Bauernhof oder Gartenmesse',
    motifEn: 'Alpine hiking trail, national park forest, organic farm, or garden fair',
    keywords: [
      'nationalpark', 'bio-bauernhof', 'bauernhof', 'bio-', 'gartenmesse', 'ausflug', 'natur',
      'wandern', 'wald', 'berg', 'alpen', 'park', 'karte', 'garten', 'landschaft', 'outdoor',
      'naturschutz', 'طبيعة', 'رحلة',
    ],
  },
  {
    theme: 'einkaufen_supermarkt',
    photoVariants: ['supermarket', 'market'],
    topicLabelDe: 'Einkaufen, Supermarkt & Mode',
    motifDe: 'Moderner Supermarkt, Kaufhaus, Modegeschäft oder Einkaufsgalerie',
    motifEn: 'Modern German organic supermarket, department store, or fashion boutique',
    keywords: [
      'einkaufstipps', 'einkaufen', 'supermarkt', 'kaufhaus', 'sonderangebote', 'modekatalog',
      't-shirt', 'umtauschen', 'kleidung', 'bekleidung', 'modetrend', 'laden', 'geschäft',
      'shop', 'preis', 'rabatt', 'angebot', 'lebensmittel', 'reklamation', 'bestellung',
      'konsum', 'mode:', 'تسوق', 'سوق',
    ],
  },
  {
    theme: 'fahrrad_markt',
    photoVariants: ['market', 'supermarket'],
    topicLabelDe: 'Fahrradverleih, Basar & Wochenmarkt',
    motifDe: 'Stadtfahrrad am Wochenmarkt, frisches Gemüse, Basar oder Weihnachtsmarkt',
    motifEn: 'City bicycle rental at a German farmers market, fresh produce, or local bazaar',
    keywords: [
      'fahrradverleih', 'fahrrad', 'radfahr', 'basar', 'weihnachtsbasar', 'weihnachtsmarkt',
      'flohmarkt', 'gemüse', 'wochenmarkt', 'bäcker',
    ],
  },
  {
    theme: 'ausbildung_handwerk',
    photoVariants: ['craft', 'work'],
    topicLabelDe: 'Ausbildung, Praktikum & Handwerk',
    motifDe: 'Duale Berufsausbildung, moderne Werkstatt oder technischer Ausbildungsbetrieb',
    motifEn: 'Dual vocational training in Germany, craft workshop, or technical apprenticeship',
    keywords: [
      'ausbildung', 'handwerk', 'werkstatt', 'praktikum', 'betrieb', 'technik', 'maschine',
      'elektr', 'meister', 'lehrstelle', 'berufsschule', 'fabrik', 'industrie', 'kfz', 'مهني',
    ],
  },
  {
    theme: 'arbeit_buero',
    photoVariants: ['work', 'bank', 'craft'],
    topicLabelDe: 'Arbeit, Bewerbung & Büro',
    motifDe: 'Modernes Büro, Bewerbungsgespräch, Zeitmanagement oder Berufsberatung',
    motifEn: 'Modern office workspace, job interview, time management, or career planning',
    keywords: [
      'berufstipps', 'berufswahl', 'nebenjob', 'zeitmanagement', 'workcamps', 'arbeit',
      'bewerbung', 'büro', 'job', 'beruf', 'stelle', 'chef', 'kolleg', 'gehalt', 'vertrag',
      'vorstellungsgespräch', 'lebenslauf', 'karriere', 'unternehmen', 'firma', 'homeoffice',
      'teilzeit', 'überstunden', 'kündigung', 'projekt', 'visum', 'anerkennung', 'عمل', 'وظيفة',
    ],
  },
  {
    theme: 'sport_freizeit',
    photoVariants: ['sport', 'nature'],
    topicLabelDe: 'Sport, Freizeit & Verein',
    motifDe: 'Sportverein, Laufbahn, Skifahren, Skaten oder Jugend-Feriencamp',
    motifEn: 'German sports club, athletic track, skiing in Austria, skateboarding, or youth camp',
    keywords: [
      'sport', 'skilehrer', 'ski', 'skaten', 'fitness', 'feriencamp', 'camp', 'verein',
      'freizeit', 'schwimm', 'fußball', 'joggen', 'training',
    ],
  },
  {
    theme: 'bank_behoerde',
    photoVariants: ['bank', 'city', 'work'],
    topicLabelDe: 'Bank, Behörde & Kundenservice',
    motifDe: 'Bankfiliale, Kundenservice, Fundbüro, Polizeimeldung oder Bürgeramt',
    motifEn: 'Modern bank consultation desk, customer service center, lost-and-found, or city office',
    keywords: [
      'kundenservice', 'taschengeld', 'bank', 'konto', 'versicherung', 'steuer', 'geld',
      'polizei', 'polizeimeldung', 'fundsachen', 'behörde', 'amt', 'rathaus', 'post', 'paket',
      'sprechzeiten', 'freiwilligendienst', 'ehrenamt',
    ],
  },
  {
    theme: 'medien_audio',
    photoVariants: ['media', 'skill-hoeren'],
    topicLabelDe: 'Medien, Radio & Smartphone',
    motifDe: 'Kopfhörer und Radio-Studio, Smartphone-Debatte, Computerspiele oder Podcast',
    motifEn: 'Headphones and radio studio, smartphone debate, computer gaming club, or podcast',
    keywords: [
      'computerspiele', 'computerspielen', 'spitalradio', 'radiotipps', 'handys', 'facebook',
      'soziale netzwerke', 'medien', 'radio', 'podcast', 'fernsehen', 'social media',
      'smartphone', 'handy', 'nachricht', 'ansage', 'durchsage', 'anrufbeantworter', 'anrufe',
      'telefon', 'interview', 'hörverstehen', 'hörtext', 'brandmeldung',
    ],
  },
  {
    theme: 'schule_uni',
    photoVariants: ['study', 'skill-schreiben', 'skill-goethe', 'skill-lesen'],
    topicLabelDe: 'Schule, Studium & Bibliothek',
    motifDe: 'Universitätsbibliothek, Klassenzimmer, Nachhilfe, Fernstudium oder Schulprojekt',
    motifEn: 'University library, bright school classroom, tutoring desk, or online university study',
    keywords: [
      'klassenarbeit', 'schülerzeitung', 'bibliotheksführung', 'fernstudium', 'studiengebühren',
      'schuluniformen', 'schulnoten', 'nachhilfe', 'hausaufgaben', 'abitur', 'mathe', 'schule',
      'studium', 'universität', 'uni ', 'kurs', 'sprachkurs', 'bibliothek', 'klasse', 'lehrer',
      'student', 'bildung', 'seminar', 'workshop', 'weiterbildung', 'wortschatz', 'artikel',
      'präposition', 'synonym', 'antonym', 'satzbau', 'grammatik', 'paraphrase', 'memory',
      'lernen', 'دراسة', 'مدرسة',
    ],
  },
  {
    theme: 'tiere_haustiere',
    photoVariants: ['nature', 'family'],
    topicLabelDe: 'Haustiere & Zoo',
    motifDe: 'Familie mit Hund oder Katze im Park oder sonniger Besuch im Zoo',
    motifEn: 'Family with pet dog or cat in a sunny garden or zoo visit',
    keywords: ['haustiere', 'hund', 'katze', 'fische', 'zoo', 'tierpark', 'tierheim', 'tier'],
  },
  {
    theme: 'familie_kueche',
    photoVariants: ['family', 'hotel'],
    topicLabelDe: 'Familie, Küche & Feste',
    motifDe: 'Gemeinsames Kochen in der Küche, Familienfeier, Hochzeit oder Nachbarschaftsfest',
    motifEn: 'Family cooking together in a bright kitchen, wedding celebration, or neighborhood grill',
    keywords: [
      'familienrezepte', 'schweizer küche', 'gemeinschaftsküche', 'kochkurs', 'hochzeit',
      'geburtstagsparty', 'grillen', 'ferienfreundschaften', 'verliebtheit', 'familie', 'küche',
      'kochen', 'essen', 'freunde', 'freundschaft', 'fest', 'geburtstag', 'kind', 'eltern',
      'großeltern', 'einladung', 'party', 'feier', 'backen', 'beziehung', 'zusammenleben',
      'redewendung', 'gespräch', 'عائلة', 'طعام',
    ],
  },
  {
    theme: 'stadt_architektur',
    photoVariants: ['city', 'cinema', 'hotel'],
    topicLabelDe: 'Stadt, Geschichte & D-A-CH',
    motifDe: 'Historische Altstadt, Reichstag Berlin, Dresden, Wien oder Stadtführung',
    motifEn: 'Historic European old town, Berlin Reichstag, Dresden skyline, Vienna, or guided city tour',
    keywords: [
      'reichstag', 'potsdam', 'dresden', 'wien', 'berlin', 'münchen', 'hamburg', 'stadtführung',
      'stadtrundfahrt', 'stadt', 'historisch', 'kultur', 'politik', 'gesellschaft', 'digital',
      'internet', 'online', 'computer', 'software', 'd/a/ch', 'österreich', 'schweiz',
      'مدينة', 'بلدية',
    ],
  },
  {
    theme: 'alltag_service',
    photoVariants: ['skill-lesen', 'bank', 'housing', 'market'],
    topicLabelDe: 'Alltag & Kurznachrichten',
    motifDe: 'Alltagsnotizen, schwarzes Brett, Termine und praktische Hinweise in Deutschland',
    motifEn: 'German everyday bulletin board, short messages, calendar notes, and daily life scenes',
    keywords: ['alltagstexte', 'alltagstipps', 'alltag', 'termine'],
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
    const primaryKey = topicRule.photoVariants[0];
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
    const targetFilePath = `/images/exercises/${safeSlug}.webp`;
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
