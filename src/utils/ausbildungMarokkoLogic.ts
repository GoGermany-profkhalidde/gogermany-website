import {
  AUSBILDUNG_PROFESSIONS,
  GOGERMANY_AUSBILDUNG_URL,
} from '../data/ausbildungMarokkoData';
import type {
  AusbildungProfession,
  AusbildungSector,
  ChancenCheckEvaluation,
  ExclusiveOfferItem,
  GermanLevelOption,
  LivePortalLink,
  SavedFavoriteItem,
  SchoolDegreeOption,
  TrackerStatus,
  WhatsAppShareContext,
} from '../types/ausbildungMarokko';

/**
 * Formats today's date dynamically in clean German format:
 * "Stand: Heute, DD.MM.YYYY – Aktuelle Ausbildungsplätze 2026 / 2027"
 */
export function formatTodayGermanDate(date: Date = new Date()): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const nextYear = year >= 2026 ? year + 1 : 2027;
  const startYear = year >= 2026 ? year : 2026;
  return `Stand: Heute, ${day}.${month}.${year} – Aktuelle Ausbildungsplätze ${startYear} / ${nextYear}`;
}

/**
 * Strict HTTPS URL validator to prevent javascript: or data: URI injection.
 */
export function isSafeHttpsUrl(rawUrl: string): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (trimmed.length < 10 || trimmed.length > 600) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Evaluates the 3-second Chancen-Check for Moroccan Ausbildung applicants.
 * Returns matching professions, Visum- & Erfolgs-Ampel, average salaries, and bilingual advice.
 */
export function evaluateChancenCheck(
  level: GermanLevelOption,
  degree: SchoolDegreeOption,
  sector: AusbildungSector,
  professions: AusbildungProfession[] = AUSBILDUNG_PROFESSIONS
): ChancenCheckEvaluation {
  const sectorFiltered =
    sector === 'all'
      ? professions
      : professions.filter((item) => item.sector === sector);

  // Filter by degree accessibility: applicants without Baccalauréat get non-Bac professions first
  const degreeMatched =
    degree === 'no_bac'
      ? sectorFiltered.filter((item) => !item.bacRequired)
      : sectorFiltered;

  // Always show at least the sector matches if degree filter narrows to 0 (e.g. Pflege with Pflegehelfer included)
  const matchingProfessions = (degreeMatched.length > 0 ? degreeMatched : sectorFiltered)
    .slice()
    .sort((a, b) => {
      // Prioritize Engpassberufe and higher year-1 salary
      const engpassDiff = Number(b.isEngpassberuf) - Number(a.isEngpassberuf);
      if (engpassDiff !== 0) return engpassDiff;
      return b.salaryYear1 - a.salaryYear1;
    });

  const avgSalaryYear1 = matchingProfessions.length
    ? Math.round(
        matchingProfessions.reduce((sum, p) => sum + p.salaryYear1, 0) /
          matchingProfessions.length
      )
    : 1120;

  const avgSalaryYear3 = matchingProfessions.length
    ? Math.round(
        matchingProfessions.reduce((sum, p) => sum + p.salaryYear3, 0) /
          matchingProfessions.length
      )
    : 1320;

  if (level === 'A2') {
    return {
      trafficLight: 'amber',
      badgeDe: 'Vorbereitungsphase – Jetzt B1 abschließen & früh bewerben',
      headlineDe: 'Gute Perspektive – B1 ist dein Schlüssel zum Visum (§ 16a)',
      headlineAr: 'آفاق واعدة جداً – شهادة B1 هي مفتاحك الرسمي للحصول على الفيزا',
      summaryDe:
        degree === 'no_bac'
          ? 'Mit A2 in Vorbereitung und ohne Baccalauréat stehen dir besonders Hotellerie, Gastronomie, Handwerk, Bäckerei, Lagerlogistik und Pflegehilfe offen. Sobald dein B1-Zertifikat vorliegt, kannst du sofort das Visum nach § 16a beantragen.'
          : 'Mit A2 in Vorbereitung und deinem Abschluss hast du sehr gute Perspektiven in Engpassberufen. Nutze die nächsten 8–12 Wochen für das B1-Zertifikat und bereite schon jetzt Lebenslauf & Anschreiben vor.',
      summaryAr:
        degree === 'no_bac'
          ? 'بدون باكالوريا ومستوى A2، تبقى مجالات الفندقة والطبخ والحرف والمخابز واللوجستيك ومساعد التمريض مفتوحة بقوة فور حصولك على شهادة B1.'
          : 'بشهادتك الحالية ومستوى A2، لديك حظوظ قوية جداً في المهن ذات الخصاص؛ ركّز الآن على إنهاء شهادة B1 وتجهيز ملف التقديم.',
      nextStepDe: '1) Lieblingsberuf merken ⭐ · 2) B1-Zertifikat bei GoGermany abschließen · 3) Frühzeitig Kontakte knüpfen.',
      nextStepAr: '1) احفظ المهنة المناسبة ⭐ · 2) أكمل شهادة B1 على GoGermany · 3) جهّز سيرتك الذاتية مبكراً.',
      matchingProfessions,
      avgSalaryYear1,
      avgSalaryYear3,
    };
  }

  if (level === 'B2_PLUS') {
    return {
      trafficLight: 'green',
      badgeDe: 'Sehr hohe Visum-Chance – Engpassberuf § 16a + Top-Profil',
      headlineDe: 'Spitzen-Chancen für Marokkaner: Direktbewerbung sofort starten!',
      headlineAr: 'حظوظ ممتازة جداً للمغاربة: يمكنك التقديم المباشر فوراً!',
      summaryDe:
        degree === 'no_bac'
          ? 'Dein starkes Deutsch-Niveau (B2+) überzeugt Arbeitgeber sofort! Auch ohne Baccalauréat hast du exzellente Chancen in Handwerk, Hotellerie, Gastronomie, Logistik, Handel und Pflegehilfe.'
          : 'Mit B2 oder höher und deinem Abschluss erfüllst du die höchsten Anforderungen deutscher Kliniken, Konzerne und Handwerksbetriebe – inklusive schneller Vorabzustimmung (§ 81a) für die Botschaft in Rabat.',
      summaryAr:
        degree === 'no_bac'
          ? 'مستواك القوي في الألمانية (B2 فأكثر) يقنع المشغلين الألمان بسرعة، حتى بدون باكالوريا في الحرف والفندقة واللوجستيك ومساعد التمريض.'
          : 'بمستوى B2 فأكثر وشهادتك، تستوفي أعلى شروط المستشفيات والشركات الكبرى بألمانيا مع إمكانية الحصول على الموافقة المسبقة § 81a لتسريع الفيزا.',
      nextStepDe: 'Jetzt direkt bei den Top-Arbeitgebern bewerben & professionelle Bewerbungsmappe im GoGermany-Studio erstellen.',
      nextStepAr: 'ابدأ التقديم المباشر لدى المؤسسات الكبرى وأنشئ ملف السيرة الذاتية ورسالة التحفيز الآن.',
      matchingProfessions,
      avgSalaryYear1,
      avgSalaryYear3,
    };
  }

  // B1 level
  return {
    trafficLight: 'green',
    badgeDe:
      degree === 'no_bac'
        ? 'Hohe Visum-Chance – Starke Engpassberufe § 16a mit B1'
        : 'Sehr hohe Visum-Chance – Engpassberuf § 16a',
    headlineDe:
      degree === 'no_bac'
        ? 'Starke Chancen mit B1 – Top-Berufe auch ohne Baccalauréat!'
        : 'Sehr hohe Visum-Chance mit B1 – Jetzt direkt bewerben!',
    headlineAr:
      degree === 'no_bac'
        ? 'حظوظ قوية بمستوى B1 – مهن ممتازة متاحة حتى بدون باكالوريا!'
        : 'فرصة فيزا عالية جداً بمستوى B1 – ابدأ التقديم المباشر الآن!',
    summaryDe:
      degree === 'no_bac'
        ? 'Mit B1 erfüllst du die offizielle Sprachvoraussetzung für das Ausbildungsverhältnis. In Hotellerie, Gastronomie, Handwerk (SHK/Elektro), Logistik, Bäckerei und Pflegehilfe zählen Motivation und B1 mehr als das Baccalauréat.'
        : 'Mit B1-Zertifikat und deinem Abschluss bist du sofort bewerbungsbereit für die gefragtesten deutschen Engpassberufe (Pflege, Hotellerie, Technik, Logistik & Handel) mit vollem Ausbildungsgehalt.',
    summaryAr:
      degree === 'no_bac'
        ? 'بشهادة B1 تستوفي الشرط اللغوي الرسمي للتكوين المهني، وتفتح لك مجالات الفندقة والحرف واللوجستيك والمخابز ومساعد التمريض أبوابها بسرعة.'
        : 'بشهادة B1 وشهادتك الدراسية أنت جاهز فوراً للتقديم في أكثر المهن طلباً بألمانيا مع راتب شهري منذ اليوم الأول.',
    nextStepDe: 'Wähle 3–5 passende Betriebe aus Säule A & B, speichere sie in deiner Merkliste und erstelle deine DIN-5008-Bewerbung.',
    nextStepAr: 'اختر من 3 إلى 5 شركات مناسبة، احفظها في قائمتك، وأنشئ ملف التقديم وفق معيار DIN 5008.',
    matchingProfessions,
    avgSalaryYear1,
    avgSalaryYear3,
  };
}

/**
 * Generates live, always-fresh 1-click search deep-links across all 5 official German Ausbildung portals.
 */
export function buildLivePortalLinks(
  professionKeyword: string,
  bundesland: string
): LivePortalLink[] {
  const cleanProfession = professionKeyword.trim() || 'Pflegefachmann';
  const isAllGermany = !bundesland || bundesland === 'Ganz Deutschland';
  const encodedQuery = encodeURIComponent(cleanProfession);
  const encodedRegion = isAllGermany ? '' : encodeURIComponent(bundesland);
  const makeItQuery = encodeURIComponent(
    `${cleanProfession} Ausbildung${isAllGermany ? '' : ` ${bundesland}`}`
  );

  return [
    {
      id: 'ba',
      name: 'Bundesagentur für Arbeit',
      subtitleDe: 'Offizielle Ausbildungssuche (angebotsart=4) mit tausenden tagesaktuellen Stellen',
      subtitleAr: 'البوابة الرسمية لوكالة التشغيل الألمانية – آلاف عروض التكوين المحدثة يومياً',
      badgeDe: 'Offiziell · Staatlich',
      url: `https://www.arbeitsagentur.de/jobsuche/suche?angebotsart=4&was=${encodedQuery}${
        encodedRegion ? `&wo=${encodedRegion}` : ''
      }`,
    },
    {
      id: 'ihk',
      name: 'IHK-Lehrstellenbörse',
      subtitleDe: 'Direktangebote der Industrie- und Handelskammern (Hotel, Industrie, Handel, Logistik)',
      subtitleAr: 'بوابة غرف التجارة والصناعة الألمانية (الفندقة، الصناعة، التجارة واللوجستيك)',
      badgeDe: 'IHK Direkt',
      url: `https://www.ihk-lehrstellenboerse.de/suche?query=${encodedQuery}${
        encodedRegion ? `&location=${encodedRegion}` : ''
      }`,
    },
    {
      id: 'hwk',
      name: 'HWK-Lehrstellenradar',
      subtitleDe: 'Meisterbetriebe im Handwerk (Elektronik, SHK, Kfz, Bau, Bäckerei) bundesweit',
      subtitleAr: 'بوابة غرف الحرف الألمانية (الكهرباء، التكييف، ميكانيك السيارات، البناء والمخابز)',
      badgeDe: 'Handwerk Direkt',
      url: `https://www.lehrstellen-radar.de/suche?beruf=${encodedQuery}${
        encodedRegion ? `&ort=${encodedRegion}` : ''
      }`,
    },
    {
      id: 'make-it',
      name: 'Make it in Germany',
      subtitleDe: 'Offizielles Portal der Bundesregierung – Stellen speziell für internationale Bewerber',
      subtitleAr: 'البوابة الرسمية للحكومة الألمانية – فرص مخصصة للمترشحين من خارج ألمانيا',
      badgeDe: 'Bundesregierung',
      url: `https://www.make-it-in-germany.com/de/arbeiten-in-deutschland/jobboerse?tx_solr%5Bq%5D=${makeItQuery}`,
    },
    {
      id: 'azubiyo',
      name: 'AZUBIYO',
      subtitleDe: 'Große Ausbildungsbörse mit klaren Gehaltsangaben & Direktbewerbung bei Top-Betrieben',
      subtitleAr: 'منصة ألمانية كبيرة لعروض التكوين المهني مع تفاصيل الراتب والتقديم السريع',
      badgeDe: 'Große Börse',
      url: `https://www.azubiyo.de/stellenmarkt/?q=${encodedQuery}${
        encodedRegion ? `&l=${encodedRegion}` : ''
      }`,
    },
  ];
}

/**
 * Generates a clean, pre-filled German + Arabic WhatsApp share link pointing to GoGermany.
 */
export function buildWhatsAppShareUrl(context: WhatsAppShareContext): string {
  const targetUrl =
    context.sectionUrl && isSafeHttpsUrl(context.sectionUrl)
      ? context.sectionUrl
      : GOGERMANY_AUSBILDUNG_URL;

  const lines = [
    `🇩🇪🇲🇦 *Ausbildungsplätze in Deutschland für Marokkaner (GoGermany – Prof. Khalid)*`,
    `📌 *${context.title}*`,
    ...(context.subtitle ? [`ℹ️ ${context.subtitle}`] : []),
    ...(context.salaryHint ? [`💶 Vergütung: ${context.salaryHint}`] : []),
    ``,
    `فرصة رائعة للبحث عن مقاعد التكوين المهني في ألمانيا مباشرة ومجاناً مع حساب حظوظك وإعداد ملف التقديم:`,
    `👉 ${targetUrl}`,
  ];

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Pure reducer to toggle a favorite item inside the user's Merkliste.
 */
export function toggleFavoriteItem(
  list: SavedFavoriteItem[],
  candidate: Omit<SavedFavoriteItem, 'status' | 'savedAtIso'>
): SavedFavoriteItem[] {
  const exists = list.some((item) => item.key === candidate.key);
  if (exists) {
    return list.filter((item) => item.key !== candidate.key);
  }
  const newItem: SavedFavoriteItem = {
    ...candidate,
    status: 'gemerkt',
    savedAtIso: new Date().toISOString(),
  };
  return [newItem, ...list];
}

/**
 * Pure reducer to update the application tracker status of a saved favorite item.
 */
export function updateFavoriteStatus(
  list: SavedFavoriteItem[],
  key: string,
  nextStatus: TrackerStatus
): SavedFavoriteItem[] {
  return list.map((item) =>
    item.key === key ? { ...item, status: nextStatus } : item
  );
}

/**
 * Computes compact counts per tracker stage for the Merkliste dashboard.
 */
export function computeTrackerCounts(
  list: SavedFavoriteItem[]
): Record<TrackerStatus, number> {
  return list.reduce<Record<TrackerStatus, number>>(
    (acc, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    },
    { gemerkt: 0, unterlagen: 0, beworben: 0, gespraech: 0 }
  );
}

/**
 * Safely parses stored Merkliste favorites from JSON.
 */
export function parseFavoritesJson(raw: string | null): SavedFavoriteItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SavedFavoriteItem => {
      if (!item || typeof item !== 'object') return false;
      const obj = item as Record<string, unknown>;
      return (
        typeof obj.key === 'string' &&
        typeof obj.title === 'string' &&
        typeof obj.professionForStudio === 'string' &&
        (obj.status === 'gemerkt' ||
          obj.status === 'unterlagen' ||
          obj.status === 'beworben' ||
          obj.status === 'gespraech')
      );
    });
  } catch {
    return [];
  }
}

/**
 * Sorts Exclusive-Board offers so Spotlight ("Top-Empfehlung") always appears first,
 * followed by newest updated entries.
 */
export function sortExclusiveOffers(offers: ExclusiveOfferItem[]): ExclusiveOfferItem[] {
  return offers.slice().sort((a, b) => {
    const topDiff = Number(b.isTopRecommendation) - Number(a.isTopRecommendation);
    if (topDiff !== 0) return topDiff;
    return b.updatedAtIso.localeCompare(a.updatedAtIso);
  });
}

/**
 * Validates and sanitizes admin input for Prof. Khalid's Exklusiv-Board.
 */
export function validateExclusiveOfferDraft(draft: {
  title: string;
  employer: string;
  location: string;
  applyUrl: string;
  summaryDe: string;
}): { valid: boolean; error?: string } {
  if (draft.title.trim().length < 4) {
    return { valid: false, error: 'Bitte gib einen aussagekräftigen Titel ein (mind. 4 Zeichen).' };
  }
  if (draft.employer.trim().length < 2) {
    return { valid: false, error: 'Bitte gib den Namen des Arbeitgebers oder Programms ein.' };
  }
  if (draft.location.trim().length < 2) {
    return { valid: false, error: 'Bitte gib Ort oder Region in Deutschland an.' };
  }
  if (!isSafeHttpsUrl(draft.applyUrl)) {
    return {
      valid: false,
      error: 'Bitte gib eine gültige sichere Bewerbungs-URL an (muss mit https:// beginnen).',
    };
  }
  if (draft.summaryDe.trim().length < 10) {
    return { valid: false, error: 'Bitte ergänze eine kurze Beschreibung (mind. 10 Zeichen).' };
  }
  return { valid: true };
}
