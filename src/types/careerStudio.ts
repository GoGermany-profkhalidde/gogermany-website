export type CareerStudioView = 'home' | 'cv' | 'cover-letter';

export type CvGoalType = 'ausbildung' | 'studium' | 'arbeitsplatz' | 'anerkennung';

export type CvTemplateId =
  | 'berlin-modern'
  | 'muenchen-klassik'
  | 'frankfurt-executive'
  | 'hamburg-kreativ'
  | 'kompakt-einseiter';

export type CvThemeId = CvTemplateId;

export type CareerPresetId =
  | 'pflege'
  | 'hotellerie'
  | 'technik'
  | 'studium'
  | 'fachkraft';

export type CvPhotoShape = 'classic-rect' | 'modern-round';

export interface CvPhotoFrame {
  shape: CvPhotoShape;
  zoom: number; // 1.0 .. 1.8
  offsetX: number; // 0 .. 100 (%)
  offsetY: number; // 0 .. 100 (%)
}

export interface CvEducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string;
}

export interface CvExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  details: string;
}

export interface CvLanguageEntry {
  id: string;
  language: string;
  level: string;
}

export interface CvData {
  goal: CvGoalType;
  targetTitle: string;
  fullName: string;
  streetAddress: string;
  postalCity: string;
  phone: string;
  email: string;
  birthDate: string;
  birthPlace: string;
  nationality: string;
  photoDataUrl: string | null;
  photoFrame: CvPhotoFrame;
  education: CvEducationEntry[];
  experience: CvExperienceEntry[];
  languages: CvLanguageEntry[];
  skills: string[];
  signatureCity: string;
  theme: CvThemeId;
}

export type CoverLetterType = 'ausbildung' | 'studium' | 'arbeitsplatz';

export interface CoverLetterInput {
  applicationType: CoverLetterType;
  applicantName: string;
  applicantAddress: string;
  applicantPhone: string;
  applicantEmail: string;
  targetRole: string;
  targetOrganization: string;
  targetOrganizationAddress: string;
  contactPerson: string;
  previousExperience: string;
  languageLevel: string;
  personalMotivation: string;
  signatureCity: string;
  showPhotoInHeader: boolean;
}

export interface Din5008LetterData {
  senderName: string;
  senderAddressLines: string[];
  senderPhone: string;
  senderEmail: string;
  recipientOrganization: string;
  recipientContactLine: string;
  recipientAddressLines: string[];
  cityAndDate: string;
  subject: string;
  salutation: string;
  bodyText: string;
  closing: string;
  signatureName: string;
  attachmentsLabel: string;
  source: 'gemini' | 'din5008-engine';
  tipsDe: string[];
}

export interface PhotoValidationResult {
  valid: boolean;
  error?: string;
}
