import type { CareerPresetId } from './careerStudio';

export type GermanLevelOption = 'A2' | 'B1' | 'B2_PLUS';

export type SchoolDegreeOption = 'bac' | 'no_bac' | 'studium';

export type AusbildungSector =
  | 'all'
  | 'pflege'
  | 'hotel_gastro'
  | 'handwerk_technik'
  | 'logistik_transport'
  | 'handel_baeckerei';

export type EmployerSectorFilter =
  | 'all'
  | 'pflege'
  | 'hotel_gastro'
  | 'handwerk_technik'
  | 'logistik_handel';

export type VisaTrafficLight = 'green' | 'amber' | 'blue';

export interface AusbildungProfession {
  id: string;
  titleDe: string;
  titleAr: string;
  sector: Exclude<AusbildungSector, 'all'>;
  sectorLabelDe: string;
  sectorLabelAr: string;
  minLevel: 'B1' | 'B2';
  recommendedLevelLabel: string;
  bacRequired: boolean;
  isEngpassberuf: boolean;
  visaRating: 'sehr_hoch' | 'hoch' | 'gut';
  visaBadgeDe: string;
  visaBadgeAr: string;
  salaryYear1: number;
  salaryYear2: number;
  salaryYear3: number;
  durationYears: number;
  shortSummaryDe: string;
  shortSummaryAr: string;
  searchKeyword: string;
  moroccoTipDe: string;
  moroccoTipAr: string;
  studioPresetId: CareerPresetId;
}

export interface ChancenCheckEvaluation {
  trafficLight: VisaTrafficLight;
  headlineDe: string;
  headlineAr: string;
  badgeDe: string;
  summaryDe: string;
  summaryAr: string;
  nextStepDe: string;
  nextStepAr: string;
  matchingProfessions: AusbildungProfession[];
  avgSalaryYear1: number;
  avgSalaryYear3: number;
}

export interface TopEmployerEntry {
  id: string;
  name: string;
  sector: Exclude<EmployerSectorFilter, 'all'>;
  sectorLabelDe: string;
  sectorLabelAr: string;
  minLevel: 'B1' | 'B1 / B2' | 'B2';
  careerUrl: string;
  advantagesDe: string[];
  liveStatusLabel: string;
  highlightDe: string;
  highlightAr: string;
  defaultProfession: string;
  studioPresetId: CareerPresetId;
}

export interface LivePortalLink {
  id: 'ba' | 'ihk' | 'hwk' | 'make-it' | 'azubiyo';
  name: string;
  subtitleDe: string;
  subtitleAr: string;
  badgeDe: string;
  url: string;
}

export type ExclusiveOfferProgramType =
  | 'Direktpartner'
  | 'GIZ / THAMM Marokko'
  | 'Klinikverbund'
  | 'Hotellerie-Recruiting'
  | 'Handwerk & Technik';

export interface ExclusiveOfferItem {
  id: string;
  title: string;
  titleAr: string;
  employer: string;
  location: string;
  sector: Exclude<AusbildungSector, 'all'>;
  minLevel: 'A2 (Vorbereitung)' | 'B1' | 'B1 / B2' | 'B2';
  salaryInfo: string;
  programType: ExclusiveOfferProgramType;
  benefits: string[];
  summaryDe: string;
  summaryAr: string;
  applyUrl: string;
  isTopRecommendation: boolean;
  published: boolean;
  professionForStudio: string;
  studioPresetId: CareerPresetId;
  createdAtIso: string;
  updatedAtIso: string;
}

export type TrackerStatus = 'gemerkt' | 'unterlagen' | 'beworben' | 'gespraech';

export interface SavedFavoriteItem {
  key: string;
  kind: 'profession' | 'employer' | 'exclusive';
  title: string;
  subtitle: string;
  sectorLabel: string;
  applyUrl?: string;
  professionForStudio: string;
  employerForStudio?: string;
  studioPresetId: CareerPresetId;
  status: TrackerStatus;
  savedAtIso: string;
}

export interface BilingualGlossaryTerm {
  id: string;
  termDe: string;
  termAr: string;
  explanationDe: string;
  explanationAr: string;
}

export interface WhatsAppShareContext {
  title: string;
  subtitle?: string;
  salaryHint?: string;
  sectionUrl?: string;
}
