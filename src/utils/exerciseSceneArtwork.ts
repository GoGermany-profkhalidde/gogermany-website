/**
 * Generates bespoke, 100% local, zero-CORS 16:9 editorial SVG illustrations (640×360)
 * tailored to each exercise's exact topic & ID so no two cards on a page ever share
 * the same image URL or repeat a photo.
 */

export type EditorialSceneThemeId =
  | 'wohnung'
  | 'arzt_pflege'
  | 'flughafen_reise'
  | 'wetter_kueste'
  | 'hotel_restaurant'
  | 'verkehr_zug'
  | 'schule_uni'
  | 'ausflug_natur'
  | 'fahrrad_markt'
  | 'einkaufen_supermarkt'
  | 'arbeit_buero'
  | 'ausbildung_handwerk'
  | 'familie_kueche'
  | 'kino_kultur'
  | 'sport_freizeit'
  | 'bank_behoerde'
  | 'medien_audio'
  | 'tiere_haustiere'
  | 'umwelt_klima'
  | 'stadt_architektur'
  | 'schwimmbad_therme'
  | 'kletterhalle'
  | 'camping'
  | 'gemeinschaftsgarten'
  | 'musikraum'
  | 'archiv_bibliothek'
  | 'spielanleitung'
  | 'hausordnung'
  | 'alltag_service';

interface ScenePalette {
  bgStart: string;
  bgMid: string;
  bgEnd: string;
  accent: string;
  accentSoft: string;
  horizonFar: string;
  horizonNear: string;
}

const THEME_PALETTES: Record<EditorialSceneThemeId, readonly ScenePalette[]> = {
  wohnung: [
    { bgStart: '#1B365D', bgMid: '#2D527C', bgEnd: '#E7B98A', accent: '#FDE68A', accentSoft: '#FFF7ED', horizonFar: '#244166', horizonNear: '#142742' },
    { bgStart: '#263859', bgMid: '#4A6FA5', bgEnd: '#F2C6A0', accent: '#FCD34D', accentSoft: '#FEF3C7', horizonFar: '#1E3150', horizonNear: '#17223B' },
    { bgStart: '#233D4D', bgMid: '#3C6E71', bgEnd: '#F4D35E', accent: '#FFF8DC', accentSoft: '#F0FDF4', horizonFar: '#284B63', horizonNear: '#182F3D' },
  ],
  arzt_pflege: [
    { bgStart: '#0E4D64', bgMid: '#1D7889', bgEnd: '#99D5C9', accent: '#CCFBF1', accentSoft: '#F0FDFA', horizonFar: '#135D70', horizonNear: '#0B3A4A' },
    { bgStart: '#115E59', bgMid: '#0D9488', bgEnd: '#A7F3D0', accent: '#FEF08A', accentSoft: '#ECFDF5', horizonFar: '#0F4C4A', horizonNear: '#083333' },
  ],
  flughafen_reise: [
    { bgStart: '#172A4E', bgMid: '#2E5B88', bgEnd: '#F5B971', accent: '#FDE68A', accentSoft: '#FFFBEB', horizonFar: '#1E3E66', horizonNear: '#12243F' },
    { bgStart: '#1E3A5F', bgMid: '#3E7CB1', bgEnd: '#F7D08A', accent: '#FFFFFF', accentSoft: '#E0F2FE', horizonFar: '#254C78', horizonNear: '#152A47' },
  ],
  wetter_kueste: [
    { bgStart: '#164E63', bgMid: '#0284C7', bgEnd: '#BAE6FD', accent: '#FEF08A', accentSoft: '#F0F9FF', horizonFar: '#0E6085', horizonNear: '#0C3B54' },
    { bgStart: '#1E3A5F', bgMid: '#38BDF8', bgEnd: '#E0F2FE', accent: '#FDE047', accentSoft: '#F8FAFC', horizonFar: '#1D547A', horizonNear: '#13334C' },
  ],
  hotel_restaurant: [
    { bgStart: '#6B2D24', bgMid: '#A44A3F', bgEnd: '#F2C57C', accent: '#FEF3C7', accentSoft: '#FFFBEB', horizonFar: '#59231D', horizonNear: '#3D1814' },
    { bgStart: '#7C2D12', bgMid: '#C2592B', bgEnd: '#FDE68A', accent: '#FFF7ED', accentSoft: '#FFEDD5', horizonFar: '#612512', horizonNear: '#43190B' },
  ],
  verkehr_zug: [
    { bgStart: '#1E293B', bgMid: '#3B5998', bgEnd: '#CBD5E1', accent: '#FBBF24', accentSoft: '#F8FAFC', horizonFar: '#283954', horizonNear: '#152033' },
    { bgStart: '#0F2B5B', bgMid: '#2563EB', bgEnd: '#BFDBFE', accent: '#FDE047', accentSoft: '#EFF6FF', horizonFar: '#1A3973', horizonNear: '#102145' },
    { bgStart: '#1E3A5F', bgMid: '#0F766E', bgEnd: '#99F6E4', accent: '#FEF08A', accentSoft: '#F0FDFA', horizonFar: '#155E75', horizonNear: '#0B2E3B' },
  ],
  schule_uni: [
    { bgStart: '#2E2A6A', bgMid: '#4C46A6', bgEnd: '#C7D2FE', accent: '#FDE68A', accentSoft: '#EEF2FF', horizonFar: '#2A2563', horizonNear: '#1B1845' },
    { bgStart: '#1E3A8A', bgMid: '#3B82F6', bgEnd: '#DBEAFE', accent: '#FEF08A', accentSoft: '#EFF6FF', horizonFar: '#1D3373', horizonNear: '#12224F' },
  ],
  ausflug_natur: [
    { bgStart: '#1B4332', bgMid: '#2D6A4F', bgEnd: '#B7E4C7', accent: '#FEF08A', accentSoft: '#ECFDF5', horizonFar: '#20523D', horizonNear: '#122E22' },
    { bgStart: '#14532D', bgMid: '#40916C', bgEnd: '#D8F3DC', accent: '#FDE68A', accentSoft: '#F0FDF4', horizonFar: '#1D5E3F', horizonNear: '#0F3624' },
  ],
  fahrrad_markt: [
    { bgStart: '#7C2D12', bgMid: '#D97706', bgEnd: '#FDE68A', accent: '#FFFFFF', accentSoft: '#FFFBEB', horizonFar: '#8A3E12', horizonNear: '#54210A' },
    { bgStart: '#9A3412', bgMid: '#EA580C', bgEnd: '#FED7AA', accent: '#FEF9C3', accentSoft: '#FFF7ED', horizonFar: '#7C2D12', horizonNear: '#4A1B0A' },
  ],
  einkaufen_supermarkt: [
    { bgStart: '#1F4E5F', bgMid: '#2E8B57', bgEnd: '#FDE68A', accent: '#FFFBEB', accentSoft: '#F0FDF4', horizonFar: '#1D6153', horizonNear: '#133B36' },
    { bgStart: '#4C1D95', bgMid: '#7C3AED', bgEnd: '#FBCFE8', accent: '#FEF08A', accentSoft: '#FAF5FF', horizonFar: '#5B21B6', horizonNear: '#311263' },
  ],
  arbeit_buero: [
    { bgStart: '#0F2B5B', bgMid: '#1E4E8C', bgEnd: '#93C5FD', accent: '#FDE68A', accentSoft: '#EFF6FF', horizonFar: '#15396B', horizonNear: '#0B1E3D' },
    { bgStart: '#1E293B', bgMid: '#475569', bgEnd: '#CBD5E1', accent: '#FBBF24', accentSoft: '#F8FAFC', horizonFar: '#334155', horizonNear: '#0F172A' },
  ],
  ausbildung_handwerk: [
    { bgStart: '#78350F', bgMid: '#B45309', bgEnd: '#FDE68A', accent: '#FFFBEB', accentSoft: '#FEF3C7', horizonFar: '#692F0D', horizonNear: '#451A03' },
    { bgStart: '#3F2E21', bgMid: '#92400E', bgEnd: '#FCD34D', accent: '#FFFFFF', accentSoft: '#FFFBEB', horizonFar: '#522C15', horizonNear: '#2E180B' },
  ],
  familie_kueche: [
    { bgStart: '#7F1D1D', bgMid: '#C2410C', bgEnd: '#FED7AA', accent: '#FEF3C7', accentSoft: '#FFF7ED', horizonFar: '#7A2318', horizonNear: '#4A1212' },
    { bgStart: '#881337', bgMid: '#BE123C', bgEnd: '#FECDD3', accent: '#FEF08A', accentSoft: '#FFF1F2', horizonFar: '#6E132E', horizonNear: '#450A1E' },
  ],
  kino_kultur: [
    { bgStart: '#3B185F', bgMid: '#8C3B66', bgEnd: '#F4B982', accent: '#FDE68A', accentSoft: '#FFFBEB', horizonFar: '#4E1F59', horizonNear: '#230D38' },
    { bgStart: '#451A3E', bgMid: '#9D174D', bgEnd: '#FBCFE8', accent: '#FDE047', accentSoft: '#FDF2F8', horizonFar: '#5E1B47', horizonNear: '#2B0D24' },
  ],
  sport_freizeit: [
    { bgStart: '#065F46', bgMid: '#10B981', bgEnd: '#FEF08A', accent: '#FFFFFF', accentSoft: '#ECFDF5', horizonFar: '#047857', horizonNear: '#064E3B' },
    { bgStart: '#1D4ED8', bgMid: '#0EA5E9', bgEnd: '#BAE6FD', accent: '#FDE047', accentSoft: '#F0F9FF', horizonFar: '#1E40AF', horizonNear: '#172554' },
  ],
  bank_behoerde: [
    { bgStart: '#1E3A5F', bgMid: '#2B547E', bgEnd: '#BFDBFE', accent: '#FDE68A', accentSoft: '#EFF6FF', horizonFar: '#204269', horizonNear: '#122640' },
    { bgStart: '#1F2937', bgMid: '#374151', bgEnd: '#D1D5DB', accent: '#FBBF24', accentSoft: '#F9FAFB', horizonFar: '#2B3544', horizonNear: '#111827' },
  ],
  medien_audio: [
    { bgStart: '#0F172A', bgMid: '#0369A1', bgEnd: '#7DD3FC', accent: '#FDE047', accentSoft: '#F0F9FF', horizonFar: '#163A59', horizonNear: '#0B1E33' },
    { bgStart: '#1E1B4B', bgMid: '#4338CA', bgEnd: '#A5B4FC', accent: '#FDE68A', accentSoft: '#EEF2FF', horizonFar: '#2E2975', horizonNear: '#16143B' },
  ],
  tiere_haustiere: [
    { bgStart: '#365314', bgMid: '#65A30D', bgEnd: '#ECFCCB', accent: '#FEF08A', accentSoft: '#F7FEE7', horizonFar: '#4D7C0F', horizonNear: '#1A2E05' },
    { bgStart: '#713F12', bgMid: '#CA8A04', bgEnd: '#FEF9C3', accent: '#FFFFFF', accentSoft: '#FEFCE8', horizonFar: '#854D0E', horizonNear: '#422006' },
  ],
  umwelt_klima: [
    { bgStart: '#064E3B', bgMid: '#059669', bgEnd: '#A7F3D0', accent: '#FEF08A', accentSoft: '#ECFDF5', horizonFar: '#047857', horizonNear: '#022C22' },
    { bgStart: '#134E4A', bgMid: '#14B8A6', bgEnd: '#CCFBF1', accent: '#FDE68A', accentSoft: '#F0FDFA', horizonFar: '#0F766E', horizonNear: '#083333' },
  ],
  stadt_architektur: [
    { bgStart: '#1E3A5F', bgMid: '#3B6998', bgEnd: '#F3D2A2', accent: '#FDE68A', accentSoft: '#FFFBEB', horizonFar: '#294970', horizonNear: '#142640' },
    { bgStart: '#312E81', bgMid: '#6366F1', bgEnd: '#FDE68A', accent: '#FFFFFF', accentSoft: '#EEF2FF', horizonFar: '#3730A3', horizonNear: '#1E1B4B' },
  ],
  schwimmbad_therme: [
    { bgStart: '#0C4A6E', bgMid: '#0284C7', bgEnd: '#A5F3FC', accent: '#FEF08A', accentSoft: '#ECFEFF', horizonFar: '#0369A1', horizonNear: '#082F49' },
    { bgStart: '#115E59', bgMid: '#06B6D4', bgEnd: '#CFFAFE', accent: '#FDE68A', accentSoft: '#F0FDFA', horizonFar: '#0E7490', horizonNear: '#164E63' },
  ],
  kletterhalle: [
    { bgStart: '#7C2D12', bgMid: '#EA580C', bgEnd: '#FDE68A', accent: '#FFFFFF', accentSoft: '#FFF7ED', horizonFar: '#9A3412', horizonNear: '#431407' },
    { bgStart: '#1E3A5F', bgMid: '#D97706', bgEnd: '#FEF08A', accent: '#FFFFFF', accentSoft: '#FFFBEB', horizonFar: '#2B4C7E', horizonNear: '#152238' },
  ],
  camping: [
    { bgStart: '#14532D', bgMid: '#2D6A4F', bgEnd: '#FDE68A', accent: '#FEF08A', accentSoft: '#F0FDF4', horizonFar: '#1B4332', horizonNear: '#0B281B' },
    { bgStart: '#0F4C5C', bgMid: '#2A9D8F', bgEnd: '#E9C46A', accent: '#FFFBEB', accentSoft: '#ECFEFF', horizonFar: '#1B6B7A', horizonNear: '#0B313B' },
  ],
  gemeinschaftsgarten: [
    { bgStart: '#365314', bgMid: '#4D7C0F', bgEnd: '#FEF08A', accent: '#FDE047', accentSoft: '#F7FEE7', horizonFar: '#3F6212', horizonNear: '#1A2E05' },
    { bgStart: '#1B4332', bgMid: '#52B788', bgEnd: '#FDE68A', accent: '#FFFFFF', accentSoft: '#ECFDF5', horizonFar: '#2D6A4F', horizonNear: '#102A1E' },
  ],
  musikraum: [
    { bgStart: '#4A1D1F', bgMid: '#8C3B3B', bgEnd: '#F2C57C', accent: '#FDE68A', accentSoft: '#FFFBEB', horizonFar: '#5E2626', horizonNear: '#2E1112' },
    { bgStart: '#312E81', bgMid: '#6D28D9', bgEnd: '#FDE68A', accent: '#FEF3C7', accentSoft: '#F5F3FF', horizonFar: '#4C1D95', horizonNear: '#1E1B4B' },
  ],
  archiv_bibliothek: [
    { bgStart: '#3E2723', bgMid: '#6D4C41', bgEnd: '#E6CCB2', accent: '#FDE68A', accentSoft: '#FFFBEB', horizonFar: '#4E342E', horizonNear: '#261714' },
    { bgStart: '#1E293B', bgMid: '#475569', bgEnd: '#E2E8F0', accent: '#FBBF24', accentSoft: '#F8FAFC', horizonFar: '#334155', horizonNear: '#0F172A' },
    { bgStart: '#14532D', bgMid: '#1E3A5F', bgEnd: '#D8F3DC', accent: '#FDE68A', accentSoft: '#F0FDF4', horizonFar: '#1B4332', horizonNear: '#0C241B' },
  ],
  spielanleitung: [
    { bgStart: '#4C1D95', bgMid: '#7C3AED', bgEnd: '#FDE68A', accent: '#FEF08A', accentSoft: '#F5F3FF', horizonFar: '#5B21B6', horizonNear: '#2E1065' },
    { bgStart: '#0F766E', bgMid: '#0D9488', bgEnd: '#FDE68A', accent: '#FEF3C7', accentSoft: '#F0FDFA', horizonFar: '#115E59', horizonNear: '#042F2E' },
    { bgStart: '#9A3412', bgMid: '#E11D48', bgEnd: '#FDE68A', accent: '#FFFFFF', accentSoft: '#FFF1F2', horizonFar: '#881337', horizonNear: '#4C0519' },
  ],
  hausordnung: [
    { bgStart: '#1E3A5F', bgMid: '#3B6998', bgEnd: '#E2E8F0', accent: '#FDE68A', accentSoft: '#F8FAFC', horizonFar: '#274C77', horizonNear: '#12243B' },
    { bgStart: '#422006', bgMid: '#A16207', bgEnd: '#FEF08A', accent: '#FFFFFF', accentSoft: '#FEFCE8', horizonFar: '#713F12', horizonNear: '#2E1605' },
    { bgStart: '#1E293B', bgMid: '#0F766E', bgEnd: '#CCFBF1', accent: '#FDE68A', accentSoft: '#F0FDFA', horizonFar: '#134E4A', horizonNear: '#0F172A' },
  ],
  alltag_service: [
    { bgStart: '#1E3A5F', bgMid: '#475569', bgEnd: '#FDE68A', accent: '#FEF3C7', accentSoft: '#F8FAFC', horizonFar: '#2B425E', horizonNear: '#152236' },
    { bgStart: '#0F2B5B', bgMid: '#3B82F6', bgEnd: '#FDE68A', accent: '#FFFFFF', accentSoft: '#EFF6FF', horizonFar: '#1D4382', horizonNear: '#0C1E3D' },
  ],
};

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function truncateLabel(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

function renderMotifIllustration(theme: EditorialSceneThemeId, p: ScenePalette, shiftX: number): string {
  const sx = shiftX;
  switch (theme) {
    case 'schwimmbad_therme':
      return `
        <path d="M0 200 Q160 176 320 200 T640 194 L640 360 L0 360 Z" fill="${p.horizonFar}"/>
        <path d="M0 244 Q160 220 320 244 T640 238 L640 360 L0 360 Z" fill="${p.horizonNear}"/>
        <path d="M36 226 Q160 212 300 226 T604 222" stroke="${p.accentSoft}" stroke-width="4" fill="none" stroke-dasharray="14 10" opacity="0.78"/>
        <path d="M36 266 Q160 252 300 266 T604 262" stroke="${p.accent}" stroke-width="4" fill="none" stroke-dasharray="14 10" opacity="0.78"/>
        <circle cx="${488 + sx}" cy="84" r="32" fill="${p.accent}" opacity="0.86"/>
        <g transform="translate(${175 + sx}, 96)" stroke="${p.accentSoft}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.82">
          <path d="M30 80 Q18 52 34 26"/>
          <path d="M68 74 Q54 44 72 16"/>
          <path d="M106 80 Q94 52 110 26"/>
        </g>`;

    case 'kletterhalle':
      return `
        <rect x="0" y="276" width="640" height="84" fill="${p.horizonNear}"/>
        <polygon points="90,276 220,56 440,56 540,276" fill="${p.horizonFar}" opacity="0.88"/>
        <line x1="${310 + sx}" y1="48" x2="${310 + sx}" y2="276" stroke="${p.accentSoft}" stroke-width="3.5" stroke-dasharray="6 4"/>
        <g transform="translate(${sx}, 0)">
          <circle cx="245" cy="116" r="10" fill="${p.accent}"/>
          <circle cx="290" cy="148" r="11" fill="${p.accentSoft}"/>
          <circle cx="352" cy="126" r="9" fill="#38BDF8"/>
          <circle cx="268" cy="198" r="11" fill="#FDE047"/>
          <circle cx="334" cy="186" r="10" fill="${p.accent}"/>
          <circle cx="388" cy="218" r="11" fill="${p.accentSoft}"/>
          <circle cx="220" cy="236" r="9" fill="#34D399"/>
        </g>`;

    case 'camping':
      return `
        <circle cx="${502 + sx}" cy="82" r="32" fill="${p.accent}" opacity="0.9"/>
        <path d="M0 240 L125 148 L245 230 L405 128 L560 220 L640 175 L640 360 L0 360 Z" fill="${p.horizonFar}" opacity="0.72"/>
        <rect x="0" y="268" width="640" height="92" fill="${p.horizonNear}"/>
        <g transform="translate(${200 + sx}, 168)">
          <polygon points="110,0 218,104 2,104" fill="${p.accent}"/>
          <polygon points="110,36 144,104 76,104" fill="${p.horizonNear}"/>
        </g>
        <g transform="translate(${96 + sx}, 228)" fill="${p.accentSoft}" opacity="0.85">
          <polygon points="0,-32 18,12 -18,12"/>
          <polygon points="34,-44 54,12 14,12"/>
        </g>`;

    case 'gemeinschaftsgarten':
      return `
        <circle cx="${500 + sx}" cy="84" r="34" fill="${p.accent}" opacity="0.9"/>
        <rect x="0" y="268" width="640" height="92" fill="${p.horizonNear}"/>
        <g transform="translate(${136 + sx}, 178)">
          <rect x="0" y="40" width="164" height="52" rx="6" fill="${p.horizonFar}" stroke="${p.accentSoft}" stroke-width="3"/>
          <rect x="196" y="40" width="164" height="52" rx="6" fill="${p.horizonFar}" stroke="${p.accentSoft}" stroke-width="3"/>
          <circle cx="44" cy="24" r="18" fill="${p.accent}"/>
          <circle cx="84" cy="18" r="20" fill="${p.accentSoft}" opacity="0.92"/>
          <circle cx="122" cy="26" r="16" fill="${p.accent}"/>
          <circle cx="242" cy="24" r="18" fill="${p.accentSoft}"/>
          <circle cx="282" cy="16" r="20" fill="${p.accent}"/>
          <circle cx="322" cy="24" r="16" fill="${p.accentSoft}"/>
        </g>`;

    case 'musikraum':
      return `
        <rect x="0" y="274" width="640" height="86" fill="${p.horizonNear}"/>
        <g transform="translate(${156 + sx}, 112)">
          <rect x="0" y="54" width="320" height="108" rx="12" fill="${p.accentSoft}"/>
          <rect x="44" y="54" width="22" height="62" rx="4" fill="${p.horizonNear}"/>
          <rect x="92" y="54" width="22" height="62" rx="4" fill="${p.horizonNear}"/>
          <rect x="164" y="54" width="22" height="62" rx="4" fill="${p.horizonNear}"/>
          <rect x="212" y="54" width="22" height="62" rx="4" fill="${p.horizonNear}"/>
          <rect x="260" y="54" width="22" height="62" rx="4" fill="${p.horizonNear}"/>
          <circle cx="96" cy="22" r="12" fill="${p.accent}"/>
          <line x1="106" y1="22" x2="106" y2="-16" stroke="${p.accent}" stroke-width="5"/>
          <circle cx="216" cy="26" r="12" fill="${p.accent}"/>
          <line x1="226" y1="26" x2="226" y2="-14" stroke="${p.accent}" stroke-width="5"/>
          <line x1="106" y1="-16" x2="226" y2="-14" stroke="${p.accent}" stroke-width="7"/>
        </g>`;

    case 'archiv_bibliothek':
      return `
        <rect x="0" y="274" width="640" height="86" fill="${p.horizonNear}"/>
        <g transform="translate(${120 + sx}, 92)">
          <rect x="0" y="16" width="388" height="168" rx="10" fill="${p.horizonFar}" stroke="${p.accent}" stroke-width="3"/>
          <rect x="22" y="38" width="24" height="58" rx="3" fill="${p.accentSoft}"/>
          <rect x="52" y="44" width="20" height="52" rx="3" fill="${p.accent}"/>
          <rect x="78" y="34" width="26" height="62" rx="3" fill="${p.accentSoft}" opacity="0.82"/>
          <rect x="114" y="42" width="24" height="54" rx="3" fill="${p.accent}" opacity="0.88"/>
          <rect x="22" y="114" width="118" height="10" rx="4" fill="${p.horizonNear}"/>
          <rect x="190" y="44" width="174" height="114" rx="8" fill="${p.horizonNear}" opacity="0.65"/>
          <path d="M214 78 L340 78 M214 102 L322 102 M214 126 L300 126" stroke="${p.accentSoft}" stroke-width="5" stroke-linecap="round"/>
        </g>`;

    case 'spielanleitung':
      return `
        <rect x="0" y="278" width="640" height="82" fill="${p.horizonNear}"/>
        <g transform="translate(${154 + sx}, 96)">
          <rect x="0" y="26" width="136" height="136" rx="22" fill="${p.accentSoft}"/>
          <circle cx="40" cy="64" r="11" fill="${p.horizonNear}"/>
          <circle cx="96" cy="64" r="11" fill="${p.horizonNear}"/>
          <circle cx="68" cy="94" r="11" fill="${p.horizonNear}"/>
          <circle cx="40" cy="124" r="11" fill="${p.horizonNear}"/>
          <circle cx="96" cy="124" r="11" fill="${p.horizonNear}"/>
          <rect x="172" y="12" width="144" height="156" rx="18" fill="${p.horizonFar}" stroke="${p.accent}" stroke-width="4"/>
          <circle cx="244" cy="70" r="24" fill="${p.accent}"/>
          <rect x="206" y="114" width="76" height="14" rx="7" fill="${p.accentSoft}"/>
          <rect x="220" y="138" width="48" height="10" rx="5" fill="${p.accentSoft}" opacity="0.72"/>
        </g>`;

    case 'hausordnung':
      return `
        <rect x="0" y="276" width="640" height="84" fill="${p.horizonNear}"/>
        <g transform="translate(${158 + sx}, 88)">
          <rect x="0" y="28" width="176" height="160" rx="8" fill="${p.horizonFar}"/>
          <polygon points="88,-6 184,32 -8,32" fill="${p.accent}"/>
          <rect x="26" y="56" width="32" height="32" rx="4" fill="${p.accentSoft}" opacity="0.9"/>
          <rect x="74" y="56" width="32" height="32" rx="4" fill="${p.accentSoft}" opacity="0.9"/>
          <rect x="122" y="56" width="32" height="32" rx="4" fill="${p.accentSoft}" opacity="0.9"/>
          <rect x="68" y="118" width="40" height="70" rx="4" fill="${p.horizonNear}"/>
          <rect x="202" y="42" width="124" height="142" rx="10" fill="${p.accentSoft}"/>
          <path d="M222 76 L306 76 M222 102 L296 102 M222 128 L286 128 M222 154 L274 154" stroke="${p.horizonNear}" stroke-width="5" stroke-linecap="round"/>
        </g>`;

    case 'ausflug_natur':
    case 'umwelt_klima':
      return `
        <path d="M0 290 L130 175 L250 265 L395 140 L520 240 L640 165 L640 360 L0 360 Z" fill="${p.horizonFar}" opacity="0.72"/>
        <path d="M0 315 L95 235 L215 300 L345 205 L485 285 L640 220 L640 360 L0 360 Z" fill="${p.horizonNear}"/>
        <circle cx="${495 + sx}" cy="92" r="34" fill="${p.accent}" opacity="0.9"/>
        <path d="M395 140 L422 182 L396 172 L372 186 Z" fill="${p.accentSoft}" opacity="0.82"/>
        <path d="M130 175 L150 206 L130 198 L112 208 Z" fill="${p.accentSoft}" opacity="0.65"/>
        <g transform="translate(${108 + sx}, 244)" fill="${p.accent}" opacity="0.9">
          <polygon points="0,-24 14,10 -14,10"/>
          <polygon points="26,-32 42,10 10,10"/>
          <rect x="-3" y="10" width="6" height="12"/>
          <rect x="23" y="10" width="6" height="12"/>
        </g>`;

    case 'wetter_kueste':
      return `
        <circle cx="${505 + sx}" cy="84" r="32" fill="${p.accent}" opacity="0.92"/>
        <g fill="${p.accentSoft}" opacity="0.82">
          <ellipse cx="${175 + sx}" cy="92" rx="52" ry="18"/>
          <ellipse cx="${210 + sx}" cy="86" rx="34" ry="20"/>
          <ellipse cx="${410 - sx}" cy="112" rx="44" ry="14"/>
        </g>
        <path d="M0 248 Q160 228 320 248 T640 242 L640 360 L0 360 Z" fill="${p.horizonFar}"/>
        <path d="M0 282 Q160 264 320 284 T640 278 L640 360 L0 360 Z" fill="${p.horizonNear}"/>
        <g transform="translate(${245 + sx}, 206)">
          <path d="M0 32 L120 32 L106 50 L14 50 Z" fill="${p.accentSoft}"/>
          <rect x="24" y="14" width="64" height="18" rx="4" fill="${p.accent}"/>
          <rect x="46" y="0" width="16" height="14" rx="2" fill="${p.horizonNear}"/>
          <circle cx="40" cy="23" r="3" fill="${p.horizonNear}"/>
          <circle cx="56" cy="23" r="3" fill="${p.horizonNear}"/>
          <circle cx="72" cy="23" r="3" fill="${p.horizonNear}"/>
        </g>`;

    case 'flughafen_reise':
      return `
        <circle cx="${488 + sx}" cy="92" r="38" fill="${p.accent}" opacity="0.88"/>
        <path d="M0 284 L640 284 L640 360 L0 360 Z" fill="${p.horizonNear}"/>
        <path d="M40 284 L125 225 L310 225 L340 284 Z" fill="${p.horizonFar}"/>
        <rect x="145" y="242" width="145" height="22" rx="3" fill="${p.accentSoft}" opacity="0.4"/>
        <g transform="translate(${260 + sx}, 122) rotate(-14)">
          <path d="M0 18 L92 10 L118 2 L124 8 L96 22 L106 46 L94 48 L72 25 L26 28 L12 42 L2 40 L10 24 Z" fill="${p.accentSoft}"/>
        </g>
        <path d="M80 186 Q210 155 340 130" stroke="${p.accent}" stroke-width="3" stroke-dasharray="8 8" fill="none" opacity="0.75"/>`;

    case 'verkehr_zug':
      return `
        <path d="M0 250 L640 250 L640 360 L0 360 Z" fill="${p.horizonFar}"/>
        <path d="M0 286 L640 286 L640 360 L0 360 Z" fill="${p.horizonNear}"/>
        <g transform="translate(${95 + sx}, 182)">
          <rect x="0" y="18" width="380" height="66" rx="18" fill="${p.accentSoft}"/>
          <path d="M332 18 L380 42 L380 66 Q380 84 360 84 L332 84 Z" fill="${p.accent}"/>
          <rect x="28" y="34" width="54" height="24" rx="5" fill="${p.horizonNear}"/>
          <rect x="96" y="34" width="54" height="24" rx="5" fill="${p.horizonNear}"/>
          <rect x="164" y="34" width="54" height="24" rx="5" fill="${p.horizonNear}"/>
          <rect x="232" y="34" width="54" height="24" rx="5" fill="${p.horizonNear}"/>
          <rect x="0" y="68" width="356" height="6" fill="${p.bgMid}"/>
        </g>
        <line x1="0" y1="274" x2="640" y2="274" stroke="${p.accent}" stroke-width="3" opacity="0.7"/>`;

    case 'stadt_architektur':
    case 'bank_behoerde':
      return `
        <circle cx="${512 + sx}" cy="82" r="30" fill="${p.accent}" opacity="0.88"/>
        <g fill="${p.horizonFar}" opacity="0.82">
          <rect x="46" y="176" width="64" height="140" rx="3"/>
          <rect x="122" y="138" width="76" height="178" rx="3"/>
          <path d="M215 190 Q285 110 355 190 L355 316 L215 316 Z"/>
          <rect x="372" y="154" width="84" height="162" rx="3"/>
          <rect x="472" y="182" width="110" height="134" rx="3"/>
        </g>
        <g fill="${p.accentSoft}" opacity="0.55">
          <rect x="234" y="206" width="14" height="58" rx="2"/>
          <rect x="262" y="206" width="14" height="58" rx="2"/>
          <rect x="290" y="206" width="14" height="58" rx="2"/>
          <rect x="318" y="206" width="14" height="58" rx="2"/>
        </g>
        <rect x="0" y="294" width="640" height="66" fill="${p.horizonNear}"/>`;

    case 'kino_kultur':
      return `
        <rect x="0" y="274" width="640" height="86" fill="${p.horizonNear}"/>
        <g transform="translate(${135 + sx}, 98)">
          <rect x="0" y="24" width="350" height="162" rx="14" fill="${p.horizonFar}" stroke="${p.accent}" stroke-width="3"/>
          <rect x="24" y="48" width="302" height="106" rx="8" fill="${p.accentSoft}" opacity="0.16"/>
          <circle cx="96" cy="100" r="34" fill="none" stroke="${p.accent}" stroke-width="5"/>
          <circle cx="96" cy="100" r="10" fill="${p.accent}"/>
          <circle cx="248" cy="100" r="34" fill="none" stroke="${p.accent}" stroke-width="5"/>
          <circle cx="248" cy="100" r="10" fill="${p.accent}"/>
          <polygon points="164,82 198,100 164,118" fill="${p.accentSoft}"/>
        </g>`;

    case 'schule_uni':
      return `
        <rect x="0" y="278" width="640" height="82" fill="${p.horizonNear}"/>
        <g transform="translate(${168 + sx}, 102)">
          <polygon points="145,14 290,64 145,114 0,64" fill="${p.accent}"/>
          <path d="M52 84 L52 138 Q145 174 238 138 L238 84 L145 116 Z" fill="${p.accentSoft}" opacity="0.9"/>
          <line x1="274" y1="70" x2="274" y2="148" stroke="${p.accent}" stroke-width="5"/>
          <circle cx="274" cy="152" r="9" fill="${p.accent}"/>
        </g>
        <g fill="${p.horizonFar}" opacity="0.85">
          <rect x="52" y="232" width="128" height="46" rx="6"/>
          <rect x="462" y="220" width="124" height="58" rx="6"/>
        </g>`;

    case 'arzt_pflege':
      return `
        <rect x="0" y="276" width="640" height="84" fill="${p.horizonNear}"/>
        <g transform="translate(${218 + sx}, 90)">
          <rect x="0" y="12" width="196" height="176" rx="22" fill="${p.horizonFar}" stroke="${p.accentSoft}" stroke-width="3"/>
          <rect x="80" y="50" width="36" height="100" rx="8" fill="${p.accentSoft}"/>
          <rect x="48" y="82" width="100" height="36" rx="8" fill="${p.accentSoft}"/>
        </g>
        <path d="M40 240 L150 240 L170 205 L192 264 L214 226 L235 240 L600 240" stroke="${p.accent}" stroke-width="3.5" fill="none" opacity="0.6"/>`;

    case 'hotel_restaurant':
    case 'familie_kueche':
      return `
        <rect x="0" y="268" width="640" height="92" fill="${p.horizonNear}"/>
        <g transform="translate(${175 + sx}, 106)">
          <path d="M48 112 Q48 164 134 164 Q220 164 220 112 Z" fill="${p.accentSoft}"/>
          <path d="M220 120 Q254 120 254 140 Q254 158 214 156" fill="none" stroke="${p.accentSoft}" stroke-width="10" stroke-linecap="round"/>
          <rect x="24" y="164" width="222" height="12" rx="6" fill="${p.accent}"/>
          <path d="M98 94 Q88 74 102 58" stroke="${p.accent}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.85"/>
          <path d="M136 90 Q126 66 142 46" stroke="${p.accent}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.85"/>
          <path d="M174 94 Q164 74 178 58" stroke="${p.accent}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.85"/>
        </g>`;

    case 'fahrrad_markt':
    case 'einkaufen_supermarkt':
      return `
        <rect x="0" y="274" width="640" height="86" fill="${p.horizonNear}"/>
        <g transform="translate(${155 + sx}, 110)">
          <rect x="18" y="34" width="290" height="132" rx="14" fill="${p.horizonFar}"/>
          <path d="M10 34 L316 34 L302 74 L24 74 Z" fill="${p.accent}"/>
          <circle cx="96" cy="148" r="30" fill="none" stroke="${p.accentSoft}" stroke-width="7"/>
          <circle cx="222" cy="148" r="30" fill="none" stroke="${p.accentSoft}" stroke-width="7"/>
          <path d="M96 148 L148 112 L202 112 L222 148 M148 112 L162 148 L96 148" stroke="${p.accent}" stroke-width="6" fill="none" stroke-linecap="round"/>
        </g>`;

    case 'sport_freizeit':
      return `
        <path d="M0 248 Q320 210 640 248 L640 360 L0 360 Z" fill="${p.horizonFar}"/>
        <path d="M0 282 Q320 250 640 282 L640 360 L0 360 Z" fill="${p.horizonNear}"/>
        <path d="M0 302 Q320 272 640 302" stroke="${p.accentSoft}" stroke-width="3" fill="none" opacity="0.65"/>
        <path d="M0 324 Q320 294 640 324" stroke="${p.accentSoft}" stroke-width="3" fill="none" opacity="0.65"/>
        <circle cx="${486 + sx}" cy="86" r="34" fill="${p.accent}" opacity="0.9"/>
        <g transform="translate(${242 + sx}, 118)" fill="${p.accentSoft}">
          <circle cx="48" cy="20" r="14"/>
          <path d="M38 42 L64 46 L86 68 L74 78 L56 62 L44 92 L72 116 L58 128 L26 98 L36 66 L14 78 L6 66 Z"/>
        </g>`;

    case 'medien_audio':
      return `
        <rect x="0" y="282" width="640" height="78" fill="${p.horizonNear}"/>
        <g transform="translate(${210 + sx}, 92)">
          <path d="M34 128 L34 94 A76 76 0 0 1 186 94 L186 128" fill="none" stroke="${p.accentSoft}" stroke-width="14" stroke-linecap="round"/>
          <rect x="16" y="106" width="32" height="56" rx="12" fill="${p.accent}"/>
          <rect x="172" y="106" width="32" height="56" rx="12" fill="${p.accent}"/>
          <rect x="86" y="96" width="8" height="44" rx="4" fill="${p.accentSoft}" opacity="0.8"/>
          <rect x="106" y="80" width="8" height="76" rx="4" fill="${p.accent}"/>
          <rect x="126" y="104" width="8" height="32" rx="4" fill="${p.accentSoft}" opacity="0.8"/>
        </g>`;

    case 'tiere_haustiere':
      return `
        <path d="M0 264 Q160 238 320 264 T640 258 L640 360 L0 360 Z" fill="${p.horizonFar}"/>
        <rect x="0" y="294" width="640" height="66" fill="${p.horizonNear}"/>
        <g transform="translate(${242 + sx}, 102)" fill="${p.accentSoft}">
          <ellipse cx="78" cy="112" rx="44" ry="34"/>
          <circle cx="34" cy="68" r="18"/>
          <circle cx="64" cy="48" r="18"/>
          <circle cx="96" cy="48" r="18"/>
          <circle cx="124" cy="68" r="18"/>
        </g>`;

    case 'arbeit_buero':
    case 'ausbildung_handwerk':
      return `
        <rect x="0" y="274" width="640" height="86" fill="${p.horizonNear}"/>
        <g transform="translate(${182 + sx}, 98)">
          <rect x="18" y="42" width="240" height="142" rx="18" fill="${p.horizonFar}" stroke="${p.accentSoft}" stroke-width="4"/>
          <path d="M98 42 L98 22 Q98 10 112 10 L164 10 Q178 10 178 22 L178 42" fill="none" stroke="${p.accent}" stroke-width="10"/>
          <rect x="18" y="96" width="240" height="10" fill="${p.accent}"/>
          <rect x="122" y="88" width="32" height="28" rx="6" fill="${p.accentSoft}"/>
        </g>`;

    case 'wohnung':
    default:
      return `
        <circle cx="${508 + sx}" cy="82" r="30" fill="${p.accent}" opacity="0.88"/>
        <rect x="0" y="280" width="640" height="80" fill="${p.horizonNear}"/>
        <g transform="translate(${168 + sx}, 96)">
          <polygon points="152,12 292,102 12,102" fill="${p.accent}"/>
          <rect x="44" y="102" width="216" height="114" rx="4" fill="${p.horizonFar}"/>
          <rect x="74" y="126" width="44" height="44" rx="4" fill="${p.accentSoft}" opacity="0.9"/>
          <rect x="186" y="126" width="44" height="44" rx="4" fill="${p.accentSoft}" opacity="0.9"/>
          <rect x="132" y="148" width="40" height="68" rx="4" fill="${p.horizonNear}"/>
        </g>`;
  }
}

/**
 * Produces a deterministic, 100% unique 16:9 data-URI SVG editorial artwork
 * bound to the exercise's exact ID, title, and specific topic theme.
 */
export function buildUniqueEditorialSceneDataUri(params: {
  id: string;
  title: string;
  topicLabelDe: string;
  theme: EditorialSceneThemeId;
}): string {
  const hash = hashString(`${params.id}::${params.title}`);
  const paletteList = THEME_PALETTES[params.theme] ?? THEME_PALETTES.alltag_service;
  const palette = paletteList[hash % paletteList.length];
  const shiftX = ((hash >> 3) % 41) - 20; // -20..+20 subtle unique composition shift
  const shortTopic = escapeXml(truncateLabel(params.topicLabelDe, 28).toUpperCase());
  const shortTitle = escapeXml(truncateLabel(params.title, 42));
  const safeId = escapeXml(params.id);
  const gradId = `g${hash % 9973}`;

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360" role="img" aria-label="${shortTitle}">`,
    `<!-- exercise-id:${safeId} -->`,
    `<defs>`,
    `<linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">`,
    `<stop offset="0%" stop-color="${palette.bgStart}"/>`,
    `<stop offset="56%" stop-color="${palette.bgMid}"/>`,
    `<stop offset="100%" stop-color="${palette.bgEnd}"/>`,
    `</linearGradient>`,
    `</defs>`,
    `<rect width="640" height="360" fill="url(#${gradId})"/>`,
    `<circle cx="${96 - shiftX}" cy="64" r="110" fill="${palette.accentSoft}" opacity="0.08"/>`,
    renderMotifIllustration(params.theme, palette, shiftX),
    `<rect x="0" y="294" width="640" height="66" fill="${palette.horizonNear}" opacity="0.88"/>`,
    `<text x="26" y="324" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="800" letter-spacing="0.06em" fill="${palette.accent}">${shortTopic}</text>`,
    `<text x="26" y="344" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="700" fill="#FFFFFF" opacity="0.95">${shortTitle}</text>`,
    `</svg>`,
  ].join('');

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
