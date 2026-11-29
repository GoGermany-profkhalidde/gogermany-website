import {
  CareerPresetId,
  CoverLetterInput,
  CoverLetterType,
  CvData,
  CvGoalType,
  CvPhotoFrame,
  CvTemplateId,
  CvThemeId,
  Din5008LetterData,
  PhotoValidationResult,
} from '../types/careerStudio';
import { getCareerProfessionPreset } from '../data/careerStudioPresets';

export const CV_DRAFT_STORAGE_KEY = 'gogermany_career_studio_cv_v1';
export const COVER_LETTER_DRAFT_STORAGE_KEY = 'gogermany_career_studio_letter_v1';

export const CV_GOAL_META: Record<
  CvGoalType,
  {
    label: string;
    shortLabel: string;
    subtitle: string;
    defaultTargetTitle: string;
  }
> = {
  ausbildung: {
    label: 'Ausbildung in Deutschland',
    shortLabel: 'Ausbildung',
    subtitle: 'Für duale und schulische Ausbildungsplätze (z. B. Pflege, Hotel, Handwerk, IT)',
    defaultTargetTitle: 'Bewerbung um einen Ausbildungsplatz als Pflegefachmann',
  },
  studium: {
    label: 'Studium / Studienkolleg',
    shortLabel: 'Studium',
    subtitle: 'Für Hochschulen, Universitäten, FH und Studienkollegs in Deutschland',
    defaultTargetTitle: 'Bewerbung um einen Studienplatz (Informatik / Ingenieurwesen)',
  },
  arbeitsplatz: {
    label: 'Direkter Arbeitsplatz / Fachkraft',
    shortLabel: 'Arbeitsplatz',
    subtitle: 'Für qualifizierte Fachkräfte, Direkteinstieg und Jobsuche in Deutschland',
    defaultTargetTitle: 'Bewerbung als Fachkraft in Vollzeit',
  },
  anerkennung: {
    label: 'Berufliche Anerkennung / Anpassungsmaßnahme',
    shortLabel: 'Anerkennung',
    subtitle: 'Für Gleichwertigkeitsprüfung, Kenntnisprüfung oder Anpassungslehrgang',
    defaultTargetTitle: 'Antrag auf berufliche Anerkennung in Deutschland',
  },
};

export interface CvTemplateMeta {
  id: CvTemplateId;
  numberLabel: string;
  shortName: string;
  label: string;
  badge: string;
  description: string;
  primaryHex: string;
  accentHex: string;
  secondaryHex: string;
  softBgHex: string;
  borderHex: string;
  prefersRoundPhoto?: boolean;
}

export const CV_TEMPLATE_ORDER: CvTemplateId[] = [
  'berlin-modern',
  'muenchen-klassik',
  'frankfurt-executive',
  'hamburg-kreativ',
  'kompakt-einseiter',
];

export const CV_TEMPLATE_META: Record<CvTemplateId, CvTemplateMeta> = {
  'berlin-modern': {
    id: 'berlin-modern',
    numberLabel: 'Vorlage 1',
    shortName: 'Berlin Modern',
    label: 'Vorlage 1: Berlin Modern (Zweispaltig)',
    badge: 'Zweispaltig',
    description:
      'Elegante dunkelblaue Seitenleiste links (Foto, Kontakt, Sprachen & Kompetenzen) und klare Zeitachse rechts.',
    primaryHex: '#132444',
    accentHex: '#2563EB',
    secondaryHex: '#FBBF24',
    softBgHex: '#EFF6FF',
    borderHex: '#BFDBFE',
  },
  'muenchen-klassik': {
    id: 'muenchen-klassik',
    numberLabel: 'Vorlage 2',
    shortName: 'München Klassik',
    label: 'Vorlage 2: München Klassik (Zeitlos & Seriös)',
    badge: 'Zeitlos & Seriös',
    description:
      'Klassisches deutsches DIN-A4-Layout mit feinen Trennlinien, Foto oben rechts & edler Anthrazit-Typografie (Banken, Kliniken, Pflege).',
    primaryHex: '#1F2937',
    accentHex: '#4B5563',
    secondaryHex: '#9CA3AF',
    softBgHex: '#F9FAFB',
    borderHex: '#D1D5DB',
  },
  'frankfurt-executive': {
    id: 'frankfurt-executive',
    numberLabel: 'Vorlage 3',
    shortName: 'Frankfurt Executive',
    label: 'Vorlage 3: Frankfurt Executive (Smaragdgrün & Gold-Akzent)',
    badge: 'Smaragd & Gold',
    description:
      'Moderne obere Kopfleiste mit integriertem Bewerbungsfoto, klar gegliederten Sektionen und Smaragdgrün-Gold-Akzenten.',
    primaryHex: '#064E3B',
    accentHex: '#0F766E',
    secondaryHex: '#D97706',
    softBgHex: '#ECFDF5',
    borderHex: '#A7F3D0',
  },
  'hamburg-kreativ': {
    id: 'hamburg-kreativ',
    numberLabel: 'Vorlage 4',
    shortName: 'Hamburg Kreativ',
    label: 'Vorlage 4: Hamburg Kreativ (Minimalistisch & Frisch)',
    badge: 'Minimalistisch',
    description:
      'Luftiges Design mit sanftem Hellblau/Petrol, rundem Fotokreis und visuellen Sprachniveau-Balken (A1–C2).',
    primaryHex: '#0E7490',
    accentHex: '#0284C7',
    secondaryHex: '#38BDF8',
    softBgHex: '#F0F9FF',
    borderHex: '#BAE6FD',
    prefersRoundPhoto: true,
  },
  'kompakt-einseiter': {
    id: 'kompakt-einseiter',
    numberLabel: 'Vorlage 5',
    shortName: 'Kompakt 1-Seiter',
    label: 'Vorlage 5: Kompakt 1-Seiter (Ausbildung & Praktikum)',
    badge: '1 DIN-A4-Seite',
    description:
      'Platzsparendes, übersichtliches Ein-Seiten-Layout für internationale Bewerber (Zeugnisse, Sprachzertifikate & Praktika kompakt).',
    primaryHex: '#1E293B',
    accentHex: '#B91C1C',
    secondaryHex: '#F59E0B',
    softBgHex: '#F8FAFC',
    borderHex: '#CBD5E1',
  },
};

export const CV_THEME_META = CV_TEMPLATE_META;

export function normalizeCvTemplateId(raw: unknown): CvTemplateId {
  if (typeof raw === 'string') {
    if (CV_TEMPLATE_ORDER.includes(raw as CvTemplateId)) {
      return raw as CvTemplateId;
    }
    if (raw === 'classic-navy') return 'berlin-modern';
    if (raw === 'modern-anthracite-green') return 'frankfurt-executive';
  }
  return 'berlin-modern';
}

/**
 * Maps a German language level description (A1–C2, Muttersprache, Fließend, etc.)
 * to a clean visual progress bar percentage (25% .. 100%) for Vorlage 4 (Hamburg Kreativ).
 */
export function estimateLanguageProficiencyPercent(levelText: string): number {
  const s = (levelText || '').toLowerCase();
  if (/muttersprache|native|erstsprache/.test(s)) return 100;
  if (/\bc2\b|verhandlungssicher|annähernd muttersprachlich/.test(s)) return 96;
  if (/\bc1\b|fließend|sehr gut/.test(s)) return 86;
  if (/\bb2\+|\bb2\b|gute kenntnisse/.test(s)) return 74;
  if (/\bb1\b|fortgeschritten|konversationssicher/.test(s)) return 60;
  if (/\ba2\b|basis|erweiterte grundkenntnisse/.test(s)) return 44;
  if (/\ba1\b|grundkenntnisse|anfänger/.test(s)) return 30;
  return 68;
}

export const COVER_LETTER_TYPE_META: Record<
  CoverLetterType,
  {
    label: string;
    shortLabel: string;
    description: string;
    roleLabel: string;
    rolePlaceholder: string;
    orgLabel: string;
    orgPlaceholder: string;
    presets: string[];
  }
> = {
  ausbildung: {
    label: 'Ausbildung',
    shortLabel: 'Ausbildung',
    description: 'Duale oder schulische Ausbildung (Pflege, Hotellerie, Technik, Handel, IT)',
    roleLabel: 'Gewünschter Ausbildungsberuf',
    rolePlaceholder: 'z. B. Pflegefachmann / Pflegefachfrau',
    orgLabel: 'Name des Unternehmens / der Klinik in Deutschland',
    orgPlaceholder: 'z. B. Universitätsklinikum Köln / Hotel Bayerischer Hof',
    presets: [
      'Pflegefachmann / Pflegefachfrau',
      'Hotelfachmann / Hotelfachfrau',
      'Mechatroniker / Mechatronikerin',
      'Kaufmann / Kauffrau im Einzelhandel',
      'Fachinformatiker für Anwendungsentwicklung',
      'Elektroniker für Betriebstechnik',
    ],
  },
  studium: {
    label: 'Studium / Studienkolleg',
    shortLabel: 'Studium / Studienkolleg',
    description: 'Bewerbung für Bachelor, Master, Studienkolleg oder Stipendium',
    roleLabel: 'Gewünschter Studiengang / Schwerpunktkurs',
    rolePlaceholder: 'z. B. Bachelor Informatik / T-Kurs am Studienkolleg',
    orgLabel: 'Name der Hochschule / Universität in Deutschland',
    orgPlaceholder: 'z. B. Technische Universität München / Studienkolleg Berlin',
    presets: [
      'Bachelor Informatik',
      'Bachelor Maschinenbau',
      'Studienkolleg (T-Kurs Technik)',
      'Studienkolleg (M-Kurs Medizin)',
      'Bachelor Betriebswirtschaftslehre (BWL)',
      'Master Elektrotechnik',
    ],
  },
  arbeitsplatz: {
    label: 'Direkter Arbeitsplatz / Fachkraft',
    shortLabel: 'Direkter Arbeitsplatz',
    description: 'Fachkräfteeinwanderung, Direkteinstieg oder Stellenbewerbung',
    roleLabel: 'Gewünschte Position / Berufsbezeichnung',
    rolePlaceholder: 'z. B. Gesundheits- und Krankenpfleger / Softwareentwickler',
    orgLabel: 'Name des Arbeitgebers / Unternehmens in Deutschland',
    orgPlaceholder: 'z. B. Charité – Universitätsmedizin Berlin / Bosch GmbH',
    presets: [
      'Gesundheits- und Krankenpfleger (m/w/d)',
      'Softwareentwickler Full-Stack (m/w/d)',
      'Kfz-Mechatroniker (m/w/d)',
      'Anlagenmechaniker SHK (m/w/d)',
      'Hotel-Rezeptionist / Empfangsmitarbeiter (m/w/d)',
      'Logistik- und Lagerfachkraft (m/w/d)',
    ],
  },
};

export const CV_SKILL_PRESETS: string[] = [
  'MS Office (Word, Excel, PowerPoint)',
  'Führerschein Klasse B',
  'Teamfähigkeit & Zuverlässigkeit',
  'Empathie & geduldiger Umgang mit Menschen',
  'Belastbarkeit & Schichtbereitschaft',
  'Schnelle Auffassungsgabe & Lernbereitschaft',
  'Interkulturelle Kompetenz',
  'Erste-Hilfe-Grundkenntnisse',
  'Strukturierte & sorgfältige Arbeitsweise',
  'Grundkenntnisse in IT & digitalen Dokumentationssystemen',
];

export const GERMAN_LEVEL_OPTIONS: string[] = [
  'Deutsch A2 (Goethe / telc)',
  'Deutsch B1 (telc / Goethe-Zertifikat)',
  'Deutsch B2 (telc / Goethe-Zertifikat)',
  'Deutsch B2 (in Vorbereitung, Prüfungstermin geplant)',
  'Deutsch C1 (telc C1 Hochschule / TestDaF)',
  'Deutsch C2 (Goethe-Zertifikat C2)',
];

const ALLOWED_PHOTO_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_PHOTO_BYTES = 4 * 1024 * 1024; // 4 MB

export const DEFAULT_PHOTO_FRAME: CvPhotoFrame = {
  shape: 'classic-rect',
  zoom: 1,
  offsetX: 50,
  offsetY: 50,
};

export function normalizePhotoFrame(raw?: Partial<CvPhotoFrame> | null): CvPhotoFrame {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_PHOTO_FRAME };
  }
  const shape = raw.shape === 'modern-round' ? 'modern-round' : 'classic-rect';
  const zoomRaw = typeof raw.zoom === 'number' && Number.isFinite(raw.zoom) ? raw.zoom : 1;
  const xRaw = typeof raw.offsetX === 'number' && Number.isFinite(raw.offsetX) ? raw.offsetX : 50;
  const yRaw = typeof raw.offsetY === 'number' && Number.isFinite(raw.offsetY) ? raw.offsetY : 50;
  return {
    shape,
    zoom: Math.min(1.8, Math.max(1, Number(zoomRaw.toFixed(2)))),
    offsetX: Math.min(100, Math.max(0, Math.round(xRaw))),
    offsetY: Math.min(100, Math.max(0, Math.round(yRaw))),
  };
}

export function validateCvPhotoFile(file: { type: string; size: number }): PhotoValidationResult {
  const mime = (file.type || '').toLowerCase().trim();
  if (!ALLOWED_PHOTO_TYPES.has(mime)) {
    return {
      valid: false,
      error: 'Bitte laden Sie ein Bewerbungsfoto im Format JPG, PNG oder WebP hoch.',
    };
  }
  if (!Number.isFinite(file.size) || file.size <= 0) {
    return {
      valid: false,
      error: 'Die ausgewählte Bilddatei scheint leer zu sein.',
    };
  }
  if (file.size > MAX_PHOTO_BYTES) {
    return {
      valid: false,
      error: 'Das Foto darf maximal 4 MB groß sein. Bitte wählen Sie eine kleinere Datei.',
    };
  }
  return { valid: true };
}

export function formatGermanDate(date: Date = new Date()): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
}

export function createEntryId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createDefaultCvData(prefill?: { fullName?: string; email?: string }): CvData {
  return {
    goal: 'ausbildung',
    targetTitle: 'Bewerbung um einen Ausbildungsplatz als Pflegefachmann',
    fullName: prefill?.fullName?.trim() || 'Youssef El Mansouri',
    streetAddress: 'Rue Mohammed V, Nr. 42',
    postalCity: '20000 Casablanca, Marokko',
    phone: '+212 6 12 34 56 78',
    email: prefill?.email?.trim() || 'youssef.elmansouri@example.com',
    birthDate: '14.05.2002',
    birthPlace: 'Casablanca',
    nationality: 'Marokkanisch',
    photoDataUrl: null,
    photoFrame: { ...DEFAULT_PHOTO_FRAME },
    education: [
      {
        id: 'edu-1',
        degree: 'Intensivkurs Deutsch B1–B2 (Prüfungsvorbereitung telc B2)',
        institution: 'GoGermany Sprachakademie – Prof. Khalid',
        location: 'Online / Casablanca',
        period: '09/2024 – heute',
        details: 'Schwerpunkt: Fachsprache, Bewerbungstraining & mündliche Kommunikation',
      },
      {
        id: 'edu-2',
        degree: 'Allgemeine Hochschulreife (Baccalauréat Sciences de la Vie et de la Terre)',
        institution: 'Lycée Ibn Sina',
        location: 'Casablanca',
        period: '09/2018 – 06/2021',
        details: 'Schwerpunkte: Biologie, Chemie und Fremdsprachen',
      },
    ],
    experience: [
      {
        id: 'exp-1',
        role: 'Praktikant in der Patientenbetreuung & Pflegeassistenz',
        institution: '',
        organization: 'Clinique Al Amal',
        location: 'Casablanca',
        period: '03/2024 – 08/2024',
        details:
          'Unterstützung bei der täglichen Grundpflege, Begleitung von Patienten sowie Dokumentation im Team',
      } as unknown as CvData['experience'][number],
      {
        id: 'exp-2',
        role: 'Ehrenamtlicher Helfer im Jugend- und Sozialverein',
        organization: 'Association Solidarité Maroc',
        location: 'Casablanca',
        period: '10/2022 – 02/2024',
        details: 'Organisation von Hilfsaktionen, Betreuung älterer Menschen und Teamkoordination',
      },
    ].map((item) => ({
      id: item.id,
      role: item.role,
      organization: item.organization,
      location: item.location,
      period: item.period,
      details: item.details,
    })),
    languages: [
      { id: 'lang-1', language: 'Arabisch', level: 'Muttersprache' },
      { id: 'lang-2', language: 'Deutsch', level: 'telc B2 (fließend in Wort und Schrift)' },
      { id: 'lang-3', language: 'Französisch', level: 'Fließend (C1)' },
      { id: 'lang-4', language: 'Englisch', level: 'Gute Grundkenntnisse (B1)' },
    ],
    skills: [
      'MS Office (Word, Excel, PowerPoint)',
      'Führerschein Klasse B',
      'Teamfähigkeit & Zuverlässigkeit',
      'Empathie & geduldiger Umgang mit Menschen',
      'Belastbarkeit & Schichtbereitschaft',
    ],
    signatureCity: 'Casablanca',
    theme: 'berlin-modern',
  };
}

export function createEmptyCvData(prefill?: { fullName?: string; email?: string }): CvData {
  return {
    goal: 'ausbildung',
    targetTitle: '',
    fullName: prefill?.fullName?.trim() || '',
    streetAddress: '',
    postalCity: '',
    phone: '',
    email: prefill?.email?.trim() || '',
    birthDate: '',
    birthPlace: '',
    nationality: '',
    photoDataUrl: null,
    photoFrame: { ...DEFAULT_PHOTO_FRAME },
    education: [
      {
        id: createEntryId('edu'),
        degree: '',
        institution: '',
        location: '',
        period: '',
        details: '',
      },
    ],
    experience: [
      {
        id: createEntryId('exp'),
        role: '',
        organization: '',
        location: '',
        period: '',
        details: '',
      },
    ],
    languages: [
      { id: createEntryId('lang'), language: 'Arabisch', level: 'Muttersprache' },
      { id: createEntryId('lang'), language: 'Deutsch', level: 'B2 (telc / Goethe)' },
      { id: createEntryId('lang'), language: 'Französisch', level: 'Fließend' },
    ],
    skills: ['MS Office', 'Teamfähigkeit & Zuverlässigkeit'],
    signatureCity: '',
    theme: 'berlin-modern',
  };
}

export function createDefaultCoverLetterInput(prefill?: {
  fullName?: string;
  email?: string;
}): CoverLetterInput {
  return {
    applicationType: 'ausbildung',
    applicantName: prefill?.fullName?.trim() || 'Youssef El Mansouri',
    applicantAddress: 'Rue Mohammed V, Nr. 42\n20000 Casablanca, Marokko',
    applicantPhone: '+212 6 12 34 56 78',
    applicantEmail: prefill?.email?.trim() || 'youssef.elmansouri@example.com',
    targetRole: 'Pflegefachmann',
    targetOrganization: 'Universitätsklinikum Köln',
    targetOrganizationAddress: 'Kerpener Straße 62\n50937 Köln',
    contactPerson: '',
    previousExperience:
      'Sechsmonatiges Pflegepraktikum in der Clinique Al Amal (Grundpflege, Patientenbegleitung, Zusammenarbeit im Stationsteam) sowie ehrenamtliche Betreuung älterer Menschen.',
    languageLevel: 'Deutsch B2 (telc / Goethe-Zertifikat)',
    personalMotivation:
      'Ich möchte meine soziale Stärke und Zuverlässigkeit in einer fundierten deutschen Ausbildung einbringen, Menschen professionell im Alltag unterstützen und langfristig im Gesundheitswesen in Deutschland arbeiten.',
    signatureCity: 'Casablanca',
    showPhotoInHeader: true,
  };
}

export function syncCoverLetterFromCv(
  current: CoverLetterInput,
  cv: CvData
): CoverLetterInput {
  const addressParts = [cv.streetAddress.trim(), cv.postalCity.trim()].filter(Boolean);
  const experienceSummary = cv.experience
    .filter((e) => e.role.trim() || e.organization.trim())
    .map((e) => {
      const head = [e.role.trim(), e.organization.trim() ? `bei ${e.organization.trim()}` : '']
        .filter(Boolean)
        .join(' ');
      const period = e.period.trim() ? ` (${e.period.trim()})` : '';
      const details = e.details.trim() ? `: ${e.details.trim()}` : '';
      return `${head}${period}${details}`;
    })
    .join('; ');

  const germanEntry = cv.languages.find((l) => /deutsch/i.test(l.language));

  const mappedType: CoverLetterType =
    cv.goal === 'studium'
      ? 'studium'
      : cv.goal === 'arbeitsplatz' || cv.goal === 'anerkennung'
        ? 'arbeitsplatz'
        : 'ausbildung';

  return {
    ...current,
    applicationType: mappedType,
    applicantName: cv.fullName.trim() || current.applicantName,
    applicantAddress: addressParts.length > 0 ? addressParts.join('\n') : current.applicantAddress,
    applicantPhone: cv.phone.trim() || current.applicantPhone,
    applicantEmail: cv.email.trim() || current.applicantEmail,
    languageLevel: germanEntry
      ? `Deutsch ${germanEntry.level.trim()}`
      : current.languageLevel,
    previousExperience: experienceSummary || current.previousExperience,
    signatureCity: cv.signatureCity.trim() || current.signatureCity,
  };
}

export function validateCoverLetterInput(input: CoverLetterInput): string | null {
  if (!input.applicantName.trim() || input.applicantName.trim().length < 2) {
    return 'Bitte geben Sie Ihren vollständigen Namen ein.';
  }
  if (!input.targetRole.trim() || input.targetRole.trim().length < 2) {
    return 'Bitte geben Sie Ihren gewünschten Beruf oder Studiengang ein.';
  }
  if (!input.targetOrganization.trim() || input.targetOrganization.trim().length < 2) {
    return 'Bitte geben Sie den Namen des Unternehmens, der Klinik oder der Hochschule in Deutschland ein.';
  }
  return null;
}

function splitNonEmptyLines(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function buildSalutation(contactPerson: string): string {
  const cleaned = contactPerson.trim();
  if (!cleaned) {
    return 'Sehr geehrte Damen und Herren,';
  }
  if (/^frau\b/i.test(cleaned)) {
    return `Sehr geehrte ${cleaned},`;
  }
  if (/^herr\b/i.test(cleaned)) {
    const rest = cleaned.replace(/^herrn?\b/i, '').trim();
    return rest ? `Sehr geehrter Herr ${rest},` : 'Sehr geehrte Damen und Herren,';
  }
  return `Sehr geehrte(r) ${cleaned},`;
}

function ensureSentenceEnding(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  if (/[.!?]$/.test(trimmed)) return trimmed;
  return `${trimmed}.`;
}

/**
 * Deterministic, grammatically polished German DIN-5008 cover letter builder.
 * Guarantees a complete, authentically structured German Anschreiben / Motivationsschreiben
 * even offline or when Gemini API is unavailable.
 */
export function buildDin5008CoverLetter(
  input: CoverLetterInput,
  now: Date = new Date()
): Din5008LetterData {
  const name = input.applicantName.trim() || 'Vorname Nachname';
  const role = input.targetRole.trim() || 'Wunschposition';
  const org = input.targetOrganization.trim() || 'Ihr Unternehmen';
  const lang = input.languageLevel.trim() || 'Deutsch B2';
  const experience = ensureSentenceEnding(input.previousExperience);
  const motivation = ensureSentenceEnding(input.personalMotivation);
  const senderAddressLines = splitNonEmptyLines(input.applicantAddress);
  const recipientAddressLines = splitNonEmptyLines(input.targetOrganizationAddress);

  const city =
    input.signatureCity.trim() ||
    (senderAddressLines[senderAddressLines.length - 1]?.replace(/^\d+\s*/, '').split(',')[0] ?? '') ||
    'Ort';
  const dateStr = formatGermanDate(now);
  const salutation = buildSalutation(input.contactPerson);

  let subject = '';
  let paragraphs: string[] = [];
  let tipsDe: string[] = [];

  if (input.applicationType === 'ausbildung') {
    subject = `Bewerbung um einen Ausbildungsplatz als ${role}`;
    paragraphs = [
      `mit großem Interesse bewerbe ich mich bei ${org} um einen Ausbildungsplatz als ${role}. Die praxisnahe und qualitativ hochwertige Ausbildung in Deutschland bietet mir die ideale Grundlage, um meine fachlichen und persönlichen Stärken langfristig in diesem verantwortungsvollen Beruf einzubringen.`,
      experience
        ? `Erste wertvolle Einblicke und praktische Erfahrungen konnte ich bereits sammeln: ${experience} Dabei habe ich gelernt, zuverlässig, sorgfältig und strukturiert im Team zu arbeiten sowie auch in anspruchsvollen Situationen ruhig und lösungsorientiert zu bleiben.`
        : `Durch mein großes Interesse an diesem Berufsfeld habe ich mich bereits intensiv mit den täglichen Aufgaben, Anforderungen und Abläufen einer Ausbildung als ${role} auseinandergesetzt und bringe hohe Lernbereitschaft, Zuverlässigkeit und Teamgeist mit.`,
      motivation
        ? `Besonders motiviert mich an dieser Ausbildung Folgendes: ${motivation} Um mich optimal auf den Ausbildungsalltag in Deutschland vorzubereiten, habe ich gezielt meine Deutschkenntnisse auf das Niveau ${lang} ausgebaut, sodass ich mich sicher mit Kolleginnen, Kollegen und Ansprechpartnern verständigen kann.`
        : `Um mich optimal auf die Ausbildung und den Alltag in Deutschland vorzubereiten, habe ich meine Deutschkenntnisse intensiv bis zum Niveau ${lang} weiterentwickelt. Ich bin hochmotiviert, mich schnell in Ihr Team bei ${org} einzuarbeiten und Verantwortung zu übernehmen.`,
      `Gerne überzeuge ich Sie in einem persönlichen oder digitalen Vorstellungsgespräch von meiner Motivation und meiner Eignung. Über eine positive Rückmeldung und eine Einladung freue ich mich sehr.`,
    ];
    tipsDe = [
      'Prüfen Sie den exakten Ausbildungsbeginn (z. B. 01.08. oder 01.09.) und ergänzen Sie ihn auf Wunsch im ersten Absatz.',
      'Legen Sie Ihrem Antrag Lebenslauf, Schulzeugnisse (übersetzt/beglaubigt), Sprachzertifikat und Praktikumsbescheinigungen als eine PDF-Datei bei.',
      'Wenn Sie eine konkrete Ansprechperson kennen, tragen Sie diese oben ein – das wirkt in Deutschland deutlich persönlicher.',
    ];
  } else if (input.applicationType === 'studium') {
    subject = `Motivationsschreiben für die Bewerbung im Studiengang ${role}`;
    paragraphs = [
      `hiermit bewerbe ich mich um einen Studienplatz im Programm ${role} an der Einrichtung ${org}. Die wissenschaftliche Qualität, die internationale Ausrichtung und der starke Praxisbezug Ihres Angebots entsprechen genau meinen akademischen und beruflichen Zielen.`,
      experience
        ? `Meinen bisherigen akademischen und praktischen Hintergrund konnte ich gezielt auf dieses Fachgebiet ausrichten: ${experience} Diese Erfahrungen haben mein analytisches Denken geschärft und meinen Wunsch bestärkt, mein Wissen in Deutschland systematisch zu vertiefen.`
        : `Bereits während meiner bisherigen schulischen und fachlichen Laufbahn habe ich ein ausgeprägtes Interesse an den Inhalten von ${role} entwickelt und mir eine eigenständige, zielorientierte Arbeitsweise angeeignet.`,
      motivation
        ? `Meine persönliche Motivation für dieses Studium bei ${org} liegt klar auf der Hand: ${motivation} Sprachlich bin ich durch mein aktuelles Niveau (${lang}) gezielt auf deutschsprachige Lehrveranstaltungen, Fachliteratur und den Austausch im akademischen Umfeld vorbereitet.`
        : `Durch mein Sprachniveau (${lang}) habe ich eine solide Basis geschaffen, um deutschsprachige Vorlesungen, Seminare und wissenschaftliche Arbeiten erfolgreich zu meistern. Mein Ziel ist es, das Studium zielstrebig abzuschließen und mein Wissen später in anspruchsvollen Projekten einzusetzen.`,
      `Ich bin überzeugt, dass ich mit meinem Engagement, meiner interkulturellen Erfahrung und meiner Zielstrebigkeit eine Bereicherung für Ihr Studienprogramm bin. Über eine positive Entscheidung zu meiner Bewerbung würde ich mich sehr freuen.`,
    ];
    tipsDe = [
      'Nennen Sie bei Hochschulbewerbungen nach Möglichkeit 1–2 konkrete Module oder Schwerpunkte der Fakultät.',
      'Achten Sie auf die offiziellen Bewerbungsfristen (meist 15. Juli für das Wintersemester und 15. Januar für das Sommersemester) sowie uni-assist.',
      'Fügen Sie beglaubigte Zeugnisse, Sprachnachweis und ggf. APS-/Vorprüfungsdokumentation bei.',
    ];
  } else {
    subject = `Bewerbung als ${role}`;
    paragraphs = [
      `mit großem Interesse bewerbe ich mich bei ${org} auf eine Position als ${role}. Ihr Profil und Ihr hoher Qualitätsanspruch haben mich sofort angesprochen, und ich möchte meine Fachkompetenz sowie meine Einsatzbereitschaft gezielt in Ihr Team einbringen.`,
      experience
        ? `In meiner bisherigen Laufbahn konnte ich fundierte Praxiserfahrung sammeln: ${experience} Eine sorgfältige, eigenverantwortliche Arbeitsweise, hohe Zuverlässigkeit und ein kollegialer Umgang zeichnen mich im Berufsalltag aus.`
        : `Ich bringe fundierte Fachkenntnisse, hohe Belastbarkeit und eine strukturierte Arbeitsweise mit, um anspruchsvolle Aufgaben als ${role} zuverlässig und qualitätsbewusst umzusetzen.`,
      motivation
        ? `Warum ich mich gezielt bei ${org} in Deutschland bewerbe: ${motivation} Zudem verfüge ich über Deutschkenntnisse auf dem Niveau ${lang}, sodass eine reibungslose fachliche Kommunikation im Arbeitsalltag gewährleistet ist.`
        : `Mit meinen Deutschkenntnissen auf dem Niveau ${lang} sowie meiner schnellen Auffassungsgabe bin ich bestens darauf vorbereitet, mich zügig in Ihre Arbeitsprozesse einzuarbeiten und Ihr Team langfristig zu unterstützen.`,
      `Gerne stelle ich mich Ihnen in einem persönlichen Gespräch oder Videocall näher vor und beantworte Ihre Fragen zu meiner Qualifikation und meiner Verfügbarkeit. Ich freue mich auf Ihre Rückmeldung.`,
    ];
    tipsDe = [
      'Falls eine Stellenanzeige eine Referenznummer hat, fügen Sie diese direkt in die Betreffzeile ein.',
      'Erwähnen Sie bei Bedarf Ihren möglichen Eintrittstermin sowie den Stand Ihrer beruflichen Anerkennung.',
      'Versenden Sie Anschreiben, Lebenslauf und Zeugnisse gebündelt als übersichtliche PDF-Bewerbungsmappe.',
    ];
  }

  return {
    senderName: name,
    senderAddressLines,
    senderPhone: input.applicantPhone.trim(),
    senderEmail: input.applicantEmail.trim(),
    recipientOrganization: org,
    recipientContactLine: input.contactPerson.trim(),
    recipientAddressLines,
    cityAndDate: `${city}, den ${dateStr}`,
    subject,
    salutation,
    bodyText: paragraphs.join('\n\n'),
    closing: 'Mit freundlichen Grüßen',
    signatureName: name,
    attachmentsLabel: 'Anlagen: Lebenslauf, Zeugnisse, Sprachzertifikat',
    source: 'din5008-engine',
    tipsDe,
  };
}

/**
 * Formats a DIN-5008 letter into clean plain text ready for email or Word clipboard paste.
 */
export function formatDin5008PlainText(letter: Din5008LetterData): string {
  const lines: string[] = [];

  lines.push(letter.senderName);
  letter.senderAddressLines.forEach((l) => lines.push(l));
  if (letter.senderPhone) lines.push(`Telefon: ${letter.senderPhone}`);
  if (letter.senderEmail) lines.push(`E-Mail: ${letter.senderEmail}`);

  lines.push('');
  lines.push(letter.recipientOrganization);
  if (letter.recipientContactLine) lines.push(letter.recipientContactLine);
  letter.recipientAddressLines.forEach((l) => lines.push(l));

  lines.push('');
  lines.push(letter.cityAndDate);
  lines.push('');
  lines.push(letter.subject);
  lines.push('');
  lines.push(letter.salutation);
  lines.push('');
  lines.push(letter.bodyText.trim());
  lines.push('');
  lines.push(letter.closing);
  lines.push('');
  lines.push(letter.signatureName);

  if (letter.attachmentsLabel.trim()) {
    lines.push('');
    lines.push(letter.attachmentsLabel.trim());
  }

  return lines.join('\n');
}

export function loadCvDraft(fallback: CvData): CvData {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(CV_DRAFT_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<CvData>;
    if (!parsed || typeof parsed !== 'object') return fallback;
    return {
      ...fallback,
      ...parsed,
      photoFrame: normalizePhotoFrame(parsed.photoFrame),
      education: Array.isArray(parsed.education) ? parsed.education : fallback.education,
      experience: Array.isArray(parsed.experience) ? parsed.experience : fallback.experience,
      languages: Array.isArray(parsed.languages) ? parsed.languages : fallback.languages,
      skills: Array.isArray(parsed.skills) ? parsed.skills : fallback.skills,
      theme: normalizeCvTemplateId(parsed.theme),
    };
  } catch {
    return fallback;
  }
}

/**
 * Loads one of the 5 complete German profession presets into BOTH the CV and
 * the matching DIN-5008 Motivationsschreiben while preserving any uploaded photo,
 * crop settings, and active design template.
 */
export function applyCareerPresetToWorkspace(
  presetId: CareerPresetId,
  currentCv: CvData,
  currentCoverInput: CoverLetterInput,
  now: Date = new Date()
): {
  cv: CvData;
  coverInput: CoverLetterInput;
  letter: Din5008LetterData;
  presetLabel: string;
} | null {
  const preset = getCareerProfessionPreset(presetId);
  if (!preset) return null;

  const nextCv: CvData = {
    ...preset.cv,
    education: preset.cv.education.map((e) => ({ ...e })),
    experience: preset.cv.experience.map((e) => ({ ...e })),
    languages: preset.cv.languages.map((l) => ({ ...l })),
    skills: [...preset.cv.skills],
    photoDataUrl: currentCv.photoDataUrl,
    photoFrame: normalizePhotoFrame(currentCv.photoFrame),
    theme: normalizeCvTemplateId(currentCv.theme),
  };

  const nextCoverInput: CoverLetterInput = {
    ...preset.coverLetter,
    showPhotoInHeader: currentCoverInput.showPhotoInHeader,
  };

  const nextLetter = buildDin5008CoverLetter(nextCoverInput, now);

  return {
    cv: nextCv,
    coverInput: nextCoverInput,
    letter: nextLetter,
    presetLabel: preset.label,
  };
}

export function saveCvDraft(data: CvData): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(CV_DRAFT_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors (e.g. large base64 photo in private mode)
  }
}

export function loadCoverLetterDraft(fallback: CoverLetterInput): CoverLetterInput {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(COVER_LETTER_DRAFT_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<CoverLetterInput>;
    if (!parsed || typeof parsed !== 'object') return fallback;
    return {
      ...fallback,
      ...parsed,
      showPhotoInHeader:
        typeof parsed.showPhotoInHeader === 'boolean'
          ? parsed.showPhotoInHeader
          : fallback.showPhotoInHeader,
      applicationType:
        parsed.applicationType === 'ausbildung' ||
        parsed.applicationType === 'studium' ||
        parsed.applicationType === 'arbeitsplatz'
          ? parsed.applicationType
          : fallback.applicationType,
    };
  } catch {
    return fallback;
  }
}

export function saveCoverLetterDraft(input: CoverLetterInput): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(COVER_LETTER_DRAFT_STORAGE_KEY, JSON.stringify(input));
  } catch {
    // Ignore storage quota errors
  }
}
