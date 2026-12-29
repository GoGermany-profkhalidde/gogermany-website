import type { UserProfile } from '../types/account';
import { canAccessDozentenStudio } from './dozentenStudioLogic';

export interface TelcOfficialRadarLink {
  id: 'aktuelles' | 'zentren-suche' | 'stellenangebote';
  label: string;
  description: string;
  url: string;
}

export interface TelcSocialChannelLink {
  id: 'linkedin' | 'facebook';
  label: string;
  url: string;
}

export interface GoogleAlertQueryPreset {
  id: string;
  index: number;
  query: string;
  purpose: string;
}

export const TELC_OFFICIAL_RADAR_LINKS: ReadonlyArray<TelcOfficialRadarLink> = [
  {
    id: 'aktuelles',
    label: 'telc Aktuelles & Presse',
    description: 'Offizielle News, Ankündigungen & Pressemitteilungen',
    url: 'https://www.telc.net/wir-sind-telc/aktuelles/',
  },
  {
    id: 'zentren-suche',
    label: 'telc Zentren-Suche',
    description: 'Lizenzierte Prüfungszentren nach Land & Stadt prüfen',
    url: 'https://www.telc.net/sprachpruefungen/pruefungszentrum-finden/',
  },
  {
    id: 'stellenangebote',
    label: 'telc Stellenangebote',
    description: 'Frühe Hinweise auf neue Standorte, Projekte & Teams',
    url: 'https://www.telc.net/wir-sind-telc/stellenangebote/',
  },
];

export const TELC_SOCIAL_CHANNELS: ReadonlyArray<TelcSocialChannelLink> = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/company/telc-ggmbh/',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/telcgGmbH/',
  },
];

export const TELC_SOCIAL_CHANNELS_NOTE =
  'Offizielle Ankündigungen werden dort oft zuerst geteilt.';

export const GOOGLE_ALERTS_SETUP_URL = 'https://www.google.com/alerts';

export const GOOGLE_ALERT_QUERIES: ReadonlyArray<GoogleAlertQueryPreset> = [
  {
    id: 'site-telc-marokko',
    index: 1,
    query: 'site:telc.net Marokko',
    purpose: 'Neue telc.net-Seiten & Updates mit Marokko-Bezug',
  },
  {
    id: 'telc-liaison-office-marokko',
    index: 2,
    query: '"telc" "Liaison Office" Marokko',
    purpose: 'Meldungen rund um telc Liaison Office in Marokko',
  },
];

export const GOOGLE_ALERTS_WORKFLOW_NOTE =
  'Sobald eine E-Mail eintrifft: Meldung in Ruhe prüfen, kurz auf Deutsch & Arabisch/Darija zusammenfassen und hier im Dozenten-Studio in gogermany.club/newsroom eintragen.';

/**
 * Strict visibility guard: Quellen-Radar is ONLY visible for logged-in Dozent / Prof. Khalid.
 * Public visitors and student accounts never see this box.
 */
export function canViewTelcSourceRadar(user: UserProfile | null | undefined): boolean {
  return canAccessDozentenStudio(user);
}
