export type DeutschlandLang = 'de' | 'ar' | 'fr' | 'en';

export type DeutschlandSectionId =
  | 'karriere-hub'
  | 'news'
  | 'ausbildung'
  | 'arbeit'
  | 'studium'
  | 'visum'
  | 'bewerbung'
  | 'motivation'
  | 'anerkennung'
  | 'chancenkarte'
  | 'leben'
  | 'behoerden'
  | 'assistent'
  | 'service'
  | 'dashboard';

export interface LocalizedText {
  de: string;
  ar: string;
  fr?: string;
  en?: string;
}

export type AusbildungBranch =
  | 'Pflege & Gesundheit'
  | 'IT & Technik'
  | 'Handwerk'
  | 'Industrie'
  | 'Gastronomie & Hotellerie'
  | 'Handel & Verwaltung'
  | 'Logistik'
  | 'Bauwesen'
  | 'Soziale Berufe';

export interface AusbildungOccupation {
  id: string;
  title: string;
  titleAr: string;
  branch: AusbildungBranch;
  trainingType: 'Dual' | 'Schulisch' | 'Dual / Schulisch';
  duration: string;
  descriptionDe: string;
  descriptionAr: string;
  requirementsDe: string;
  schoolDegree: string;
  germanLevel: string;
  salaryInfoDe: string;
  tasksDe: string[];
  prospectsDe: string;
  applicationPeriod: string;
  startMonths: string[];
  topCities: string[];
  bundeslaender: string[];
  officialSources: { label: string; url: string }[];
  lastVerified: string;
  isAdminCustom?: boolean;
}

export interface JobListing {
  id: string;
  title: string;
  companyOrPortal: string;
  sourceName: string;
  sourceUrl: string;
  applyUrl: string;
  publishedDate: string;
  city: string;
  bundesland: string;
  sector: string;
  employmentType: 'Vollzeit' | 'Teilzeit' | 'Vollzeit / Teilzeit';
  experienceLevel: 'Berufseinstieg' | 'Mit Erfahrung' | 'Fachkraft' | 'Führungskraft';
  qualification: 'Ausbildung' | 'Studium' | 'Fachkraft / Anerkennung' | 'Quereinstieg möglich';
  salaryBandDe: string;
  salaryMinAnnualEur?: number;
  germanLevel: string;
  summaryDe: string;
  summaryAr: string;
  isAdminCustom?: boolean;
}

export type StudyDegreeType = 'Bachelor' | 'Master' | 'Promotion' | 'Duales Studium';

export interface UniversityProgram {
  id: string;
  university: string;
  institutionType: 'Universität' | 'Fachhochschule / HAW' | 'Duale Hochschule';
  programName: string;
  field: string;
  degree: StudyDegreeType;
  bundesland: string;
  city: string;
  language: 'Deutsch' | 'Englisch' | 'Deutsch / Englisch';
  germanRequirement: string;
  tuitionInfoDe: string;
  applicationDeadlinesDe: string;
  hzbNotesDe: string;
  officialUrl: string;
  portalUrl: string;
  summaryDe: string;
  summaryAr: string;
  lastVerified: string;
  isAdminCustom?: boolean;
}

export interface VisaDocumentItem {
  id: string;
  labelDe: string;
  labelAr: string;
  required: boolean;
  noteDe?: string;
}

export interface VisaCategoryGuide {
  id: string;
  titleDe: string;
  titleAr: string;
  legalBasis: string;
  summaryDe: string;
  summaryAr: string;
  requirementsDe: string[];
  languageRequirementDe: string;
  financialProofDe: string;
  insuranceProofDe: string;
  applicationStepsDe: string[];
  feesNoteDe: string;
  officialContacts: { label: string; url: string }[];
  faqs: { qDe: string; aDe: string; qAr: string; aAr: string }[];
  checklist: VisaDocumentItem[];
  lastVerified: string;
  isAdminCustom?: boolean;
}

export type NewsCategory =
  | 'Aktuelles Deutschland'
  | 'Ausbildung'
  | 'Arbeitsmarkt'
  | 'Studium'
  | 'Einwanderung'
  | 'Visa'
  | 'Neue Gesetze'
  | 'Fachkräftemangel'
  | 'Gehälter'
  | 'Leben in Deutschland'
  | 'Bildung'
  | 'Gesellschaft'
  | 'Marokko & Deutschland';

export interface DeutschlandNewsArticle {
  id: string;
  title: string;
  summaryDe: string;
  summaryAr?: string;
  category: NewsCategory;
  sourceName: string;
  sourceUrl: string;
  publishedAt: string; // ISO date string
  isLiveFeed?: boolean;
  isAiSummary?: boolean;
  isAdminCustom?: boolean;
  published?: boolean;
}

export interface LivingInGermanyTopic {
  id: string;
  titleDe: string;
  titleAr: string;
  category: 'Ankunft' | 'Wohnen & Finanzen' | 'Gesundheit & Alltag' | 'Familie & Rechte';
  summaryDe: string;
  summaryAr: string;
  keyPointsDe: string[];
  officialUrl?: string;
  officialLabel?: string;
}

export interface GermanAuthorityEntry {
  id: string;
  name: string;
  nameAr: string;
  scope: string;
  tasksDe: string[];
  whenNeededDe: string;
  officialUrl: string;
  moroccoRelevant?: boolean;
}

export type ApplicationDocumentType =
  | 'lebenslauf-tabellarisch'
  | 'lebenslauf-europass'
  | 'anschreiben'
  | 'motivationsschreiben-ausbildung'
  | 'motivationsschreiben-studium'
  | 'motivationsschreiben-arbeit'
  | 'motivationsschreiben-visum'
  | 'motivationsschreiben-anerkennung'
  | 'bewerbung-ausbildung'
  | 'bewerbung-arbeit'
  | 'bewerbung-praktikum'
  | 'bewerbung-studium'
  | 'bewerbungs-email'
  | 'initiativbewerbung'
  | 'deckblatt'
  | 'vorstellungsgespraech';

export interface ApplicantProfileInput {
  fullName: string;
  email: string;
  phone: string;
  cityCountry: string;
  birthDate?: string;
  nationality?: string;
  targetPosition: string;
  targetOrganization: string;
  germanLevel: string;
  otherLanguages: string;
  education: string;
  experience: string;
  skills: string;
  motivationPoints: string;
  jobAdText: string;
}

export interface SavedApplicationDocument {
  id: string;
  type: ApplicationDocumentType;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface ConsultationService {
  id: string;
  titleDe: string;
  titleAr: string;
  descriptionDe: string;
  descriptionAr: string;
  scopeDe: string[];
  priceLabel: string;
  durationLabel: string;
  published: boolean;
  isAdminCustom?: boolean;
}

export type ServiceInquiryStatus = 'neu' | 'in_bearbeitung' | 'termin_bestaetigt' | 'abgeschlossen';

export interface ServiceInquiryRecord {
  id: string;
  uid?: string;
  serviceId: string;
  serviceTitle: string;
  fullName: string;
  email: string;
  phoneOrWhatsapp: string;
  country: string;
  germanLevel: string;
  preferredDate: string;
  message: string;
  privacyAccepted: boolean;
  status: ServiceInquiryStatus;
  adminNote?: string;
  createdAt: string;
}

export interface UserAppointmentItem {
  id: string;
  title: string;
  date: string;
  note: string;
}

export interface DeutschlandUserState {
  goal: 'Ausbildung' | 'Arbeit' | 'Studium' | 'Chancenkarte' | 'Anerkennung' | 'Familiennachzug';
  originCountry: string;
  germanLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  checkedVisaDocs: string[];
  checkedArrivalSteps: string[];
  savedAusbildungIds: string[];
  savedJobIds: string[];
  savedStudyIds: string[];
  savedNewsIds: string[];
  savedDocuments: SavedApplicationDocument[];
  appointments: UserAppointmentItem[];
  updatedAt: string;
}

export type DeutschlandCmsKind =
  | 'news'
  | 'ausbildung'
  | 'job'
  | 'studium'
  | 'visum'
  | 'service'
  | 'template';

export interface DeutschlandCmsItem {
  id: string;
  kind: DeutschlandCmsKind;
  title: string;
  titleAr?: string;
  category: string;
  summaryDe: string;
  summaryAr?: string;
  sourceName?: string;
  sourceUrl?: string;
  priceOrMeta?: string;
  published: boolean;
  payloadJson?: string;
  createdByUid?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ChancenkarteInput {
  hasBasicRequirement: boolean; // 2y vocational training or university degree recognized in origin country
  hasLanguageBasic: boolean; // A1 German OR B2 English
  hasFinancialMeans: boolean; // Secured livelihood (Sperrkonto / Verpflichtungserklärung)
  partialRecognition: boolean; // +4 points
  germanLevel: 'none' | 'A1' | 'A2' | 'B1' | 'B2plus'; // A2=+1, B1=+2, B2+=+3
  englishC1: boolean; // +1
  workExperienceYears: 'lt2' | '2to4' | '5plus'; // 2y in last 5y = +2, 5y in last 7y = +3
  ageGroup: 'under35' | '35to40' | 'over40'; // <=35 = +2, 35-40 = +1
  priorStayGermany6Months: boolean; // +1
  shortageOccupation: boolean; // Engpassberuf = +1
  partnerQualifies: boolean; // +1
}
