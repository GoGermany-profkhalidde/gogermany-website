import type {
  B2TelcSpezialHoerenSet,
  B2TelcSpezialLesen1Set,
  B2TelcSpezialLesen2Set,
  B2TelcSpezialLesen3Set,
  B2TelcSpezialPartId,
  B2TelcSpezialSb1Set,
  B2TelcSpezialSb2Set,
  B2TelcSpezialSet,
} from '../types/b2TelcSpezial';
import { B2_TELC_SPEZIAL_LESEN1_SETS as TEIL1_LESEN1 } from './b2TelcSpezialLesen1';
import { B2_TELC_SPEZIAL_LESEN2_SETS as TEIL1_LESEN2 } from './b2TelcSpezialLesen2';
import { B2_TELC_SPEZIAL_LESEN3_SETS as TEIL1_LESEN3 } from './b2TelcSpezialLesen3';
import {
  B2_TELC_SPEZIAL_HOEREN_SETS as TEIL1_HOEREN,
  B2_TELC_SPEZIAL_SB1_SETS as TEIL1_SB1,
  B2_TELC_SPEZIAL_SB2_SETS as TEIL1_SB2,
} from './b2TelcSpezialSbHoeren';
import { B2_TELC_SPEZIAL_TEIL2_LESEN1_SETS } from './b2TelcSpezialTeil2Lesen1';
import { B2_TELC_SPEZIAL_TEIL2_LESEN2_SETS } from './b2TelcSpezialTeil2Lesen2';
import { B2_TELC_SPEZIAL_TEIL2_LESEN3_SETS } from './b2TelcSpezialTeil2Lesen3';
import {
  B2_TELC_SPEZIAL_TEIL2_HOEREN_SETS,
  B2_TELC_SPEZIAL_TEIL2_SB1_SETS,
  B2_TELC_SPEZIAL_TEIL2_SB2_SETS,
} from './b2TelcSpezialTeil2SbHoeren';
import { B2_TELC_SPEZIAL_TEIL3_LESEN1_SETS } from './b2TelcSpezialTeil3Lesen1';
import { B2_TELC_SPEZIAL_TEIL3_LESEN2_SETS } from './b2TelcSpezialTeil3Lesen2';
import { B2_TELC_SPEZIAL_TEIL3_LESEN3_SETS } from './b2TelcSpezialTeil3Lesen3';
import {
  B2_TELC_SPEZIAL_TEIL3_HOEREN_SETS,
  B2_TELC_SPEZIAL_TEIL3_SB1_SETS,
  B2_TELC_SPEZIAL_TEIL3_SB2_SETS,
} from './b2TelcSpezialTeil3SbHoeren';
import {
  B2_TELC_SPEZIAL_TEIL4_LESEN1_SETS,
  B2_TELC_SPEZIAL_TEIL4_LESEN2_SETS,
  B2_TELC_SPEZIAL_TEIL4_LESEN3_SETS,
  B2_TELC_SPEZIAL_TEIL4_SB1_SETS,
} from './b2TelcSpezialTeil4LesenSb1';
import { B2_TELC_SPEZIAL_TEIL4_SB2_SETS } from './b2TelcSpezialTeil4Sb2';
import { B2_TELC_SPEZIAL_TEIL4_HOEREN_SETS } from './b2TelcSpezialTeil4Hoeren';

export const B2_TELC_SPEZIAL_LESEN1_SETS: B2TelcSpezialLesen1Set[] = [
  ...TEIL1_LESEN1,
  ...B2_TELC_SPEZIAL_TEIL2_LESEN1_SETS,
  ...B2_TELC_SPEZIAL_TEIL3_LESEN1_SETS,
  ...B2_TELC_SPEZIAL_TEIL4_LESEN1_SETS,
];

export const B2_TELC_SPEZIAL_LESEN2_SETS: B2TelcSpezialLesen2Set[] = [
  ...TEIL1_LESEN2,
  ...B2_TELC_SPEZIAL_TEIL2_LESEN2_SETS,
  ...B2_TELC_SPEZIAL_TEIL3_LESEN2_SETS,
  ...B2_TELC_SPEZIAL_TEIL4_LESEN2_SETS,
];

export const B2_TELC_SPEZIAL_LESEN3_SETS: B2TelcSpezialLesen3Set[] = [
  ...TEIL1_LESEN3,
  ...B2_TELC_SPEZIAL_TEIL2_LESEN3_SETS,
  ...B2_TELC_SPEZIAL_TEIL3_LESEN3_SETS,
  ...B2_TELC_SPEZIAL_TEIL4_LESEN3_SETS,
];

export const B2_TELC_SPEZIAL_SB1_SETS: B2TelcSpezialSb1Set[] = [
  ...TEIL1_SB1,
  ...B2_TELC_SPEZIAL_TEIL2_SB1_SETS,
  ...B2_TELC_SPEZIAL_TEIL3_SB1_SETS,
  ...B2_TELC_SPEZIAL_TEIL4_SB1_SETS,
];

export const B2_TELC_SPEZIAL_SB2_SETS: B2TelcSpezialSb2Set[] = [
  ...TEIL1_SB2,
  ...B2_TELC_SPEZIAL_TEIL2_SB2_SETS,
  ...B2_TELC_SPEZIAL_TEIL3_SB2_SETS,
  ...B2_TELC_SPEZIAL_TEIL4_SB2_SETS,
];

export const B2_TELC_SPEZIAL_HOEREN_SETS: B2TelcSpezialHoerenSet[] = [
  ...TEIL1_HOEREN,
  ...B2_TELC_SPEZIAL_TEIL2_HOEREN_SETS,
  ...B2_TELC_SPEZIAL_TEIL3_HOEREN_SETS,
  ...B2_TELC_SPEZIAL_TEIL4_HOEREN_SETS,
];

export const B2_TELC_SPEZIAL_ALL_SETS: B2TelcSpezialSet[] = [
  ...B2_TELC_SPEZIAL_LESEN1_SETS,
  ...B2_TELC_SPEZIAL_LESEN2_SETS,
  ...B2_TELC_SPEZIAL_LESEN3_SETS,
  ...B2_TELC_SPEZIAL_SB1_SETS,
  ...B2_TELC_SPEZIAL_SB2_SETS,
  ...B2_TELC_SPEZIAL_HOEREN_SETS,
];

/** Backwards-compatible alias containing all seamless Teil 1–4 sets */
export const B2_TELC_SPEZIAL_TEIL1_ALL_SETS: B2TelcSpezialSet[] =
  B2_TELC_SPEZIAL_ALL_SETS;

export function getB2TelcSpezialSetsByPart(
  part: B2TelcSpezialPartId
): B2TelcSpezialSet[] {
  switch (part) {
    case 'lesen-1':
      return B2_TELC_SPEZIAL_LESEN1_SETS;
    case 'lesen-2':
      return B2_TELC_SPEZIAL_LESEN2_SETS;
    case 'lesen-3':
      return B2_TELC_SPEZIAL_LESEN3_SETS;
    case 'sprachbausteine-1':
      return B2_TELC_SPEZIAL_SB1_SETS;
    case 'sprachbausteine-2':
      return B2_TELC_SPEZIAL_SB2_SETS;
    case 'hoeren':
      return B2_TELC_SPEZIAL_HOEREN_SETS;
  }
}

export function findB2TelcSpezialSetById(
  setId: string
): B2TelcSpezialSet | undefined {
  return B2_TELC_SPEZIAL_ALL_SETS.find((s) => s.id === setId);
}
