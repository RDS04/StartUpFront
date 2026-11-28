import type React from 'react';
import type { ThemedTemplateConfig, ThemedTemplateProps } from './shared/types';
import { RoyalGoldTemplate, TEMPLATE_CONFIG as config_tujuh } from './tujuh';
import { BlushPeonyTemplate, TEMPLATE_CONFIG as config_delapan } from './delapan';
import { NavyEleganceTemplate, TEMPLATE_CONFIG as config_sembilan } from './sembilan';
import { EmeraldLuxuryTemplate, TEMPLATE_CONFIG as config_sepuluh } from './sepuluh';
import { LavenderDreamTemplate, TEMPLATE_CONFIG as config_sebelas } from './sebelas';
import { SunsetCoralTemplate, TEMPLATE_CONFIG as config_duabelas } from './duabelas';
import { MonochromeMinimalTemplate, TEMPLATE_CONFIG as config_tigabelas } from './tigabelas';
import { OceanBreezeTemplate, TEMPLATE_CONFIG as config_empatbelas } from './empatbelas';
import { SakuraBloomTemplate, TEMPLATE_CONFIG as config_limabelas } from './limabelas';
import { VintageSepiaTemplate, TEMPLATE_CONFIG as config_enambelas } from './enambelas';
import { BohoMustardTemplate, TEMPLATE_CONFIG as config_tujuhbelas } from './tujuhbelas';
import { MidnightStarlightTemplate, TEMPLATE_CONFIG as config_delapanbelas } from './delapanbelas';
import { RoseGoldTemplate, TEMPLATE_CONFIG as config_sembilanbelas } from './sembilanbelas';
import { BaliTropicalTemplate, TEMPLATE_CONFIG as config_duapuluh } from './duapuluh';
import { IslamicGreenTemplate, TEMPLATE_CONFIG as config_duasatu } from './duasatu';
import { JavaneseBatikTemplate, TEMPLATE_CONFIG as config_duadua } from './duadua';
import { BoldModernTemplate, TEMPLATE_CONFIG as config_duatiga } from './duatiga';
import { PastelCandyTemplate, TEMPLATE_CONFIG as config_duaempat } from './duaempat';

export interface ThemedRegistryEntry {
  id: string;
  shortId: string;
  num: number;
  folder: string;
  name: string;
  shortName: string;
  badgeTier: 'GRATIS' | 'BRONZE' | 'GOLD';
  category: 'Undangan Wedding';
  config: ThemedTemplateConfig;
  Component: React.FC<ThemedTemplateProps>;
}

export const THEMED_TEMPLATES_REGISTRY: ThemedRegistryEntry[] = [
  {
    id: 'template-tujuh',
    shortId: 't7',
    num: 7,
    folder: 'tujuh',
    name: 'Template 7 - Royal Gold Noir',
    shortName: 'Royal Gold Noir (T7)',
    badgeTier: 'GOLD',
    category: 'Undangan Wedding',
    config: config_tujuh,
    Component: RoyalGoldTemplate,
  },
  {
    id: 'template-delapan',
    shortId: 't8',
    num: 8,
    folder: 'delapan',
    name: 'Template 8 - Blush Peony',
    shortName: 'Blush Peony (T8)',
    badgeTier: 'BRONZE',
    category: 'Undangan Wedding',
    config: config_delapan,
    Component: BlushPeonyTemplate,
  },
  {
    id: 'template-sembilan',
    shortId: 't9',
    num: 9,
    folder: 'sembilan',
    name: 'Template 9 - Navy Elegance',
    shortName: 'Navy Elegance (T9)',
    badgeTier: 'GOLD',
    category: 'Undangan Wedding',
    config: config_sembilan,
    Component: NavyEleganceTemplate,
  },
  {
    id: 'template-sepuluh',
    shortId: 't10',
    num: 10,
    folder: 'sepuluh',
    name: 'Template 10 - Emerald Luxe',
    shortName: 'Emerald Luxe (T10)',
    badgeTier: 'GOLD',
    category: 'Undangan Wedding',
    config: config_sepuluh,
    Component: EmeraldLuxuryTemplate,
  },
  {
    id: 'template-sebelas',
    shortId: 't11',
    num: 11,
    folder: 'sebelas',
    name: 'Template 11 - Lavender Dream',
    shortName: 'Lavender Dream (T11)',
    badgeTier: 'BRONZE',
    category: 'Undangan Wedding',
    config: config_sebelas,
    Component: LavenderDreamTemplate,
  },
  {
    id: 'template-duabelas',
    shortId: 't12',
    num: 12,
    folder: 'duabelas',
    name: 'Template 12 - Sunset Terracotta',
    shortName: 'Sunset Terracotta (T12)',
    badgeTier: 'BRONZE',
    category: 'Undangan Wedding',
    config: config_duabelas,
    Component: SunsetCoralTemplate,
  },
  {
    id: 'template-tigabelas',
    shortId: 't13',
    num: 13,
    folder: 'tigabelas',
    name: 'Template 13 - Minimal Mono',
    shortName: 'Minimal Mono (T13)',
    badgeTier: 'BRONZE',
    category: 'Undangan Wedding',
    config: config_tigabelas,
    Component: MonochromeMinimalTemplate,
  },
  {
    id: 'template-empatbelas',
    shortId: 't14',
    num: 14,
    folder: 'empatbelas',
    name: 'Template 14 - Ocean Breeze',
    shortName: 'Ocean Breeze (T14)',
    badgeTier: 'BRONZE',
    category: 'Undangan Wedding',
    config: config_empatbelas,
    Component: OceanBreezeTemplate,
  },
  {
    id: 'template-limabelas',
    shortId: 't15',
    num: 15,
    folder: 'limabelas',
    name: 'Template 15 - Cherry Blossom Sakura',
    shortName: 'Cherry Blossom Sakura (T15)',
    badgeTier: 'BRONZE',
    category: 'Undangan Wedding',
    config: config_limabelas,
    Component: SakuraBloomTemplate,
  },
  {
    id: 'template-enambelas',
    shortId: 't16',
    num: 16,
    folder: 'enambelas',
    name: 'Template 16 - Vintage Classic',
    shortName: 'Vintage Classic (T16)',
    badgeTier: 'GOLD',
    category: 'Undangan Wedding',
    config: config_enambelas,
    Component: VintageSepiaTemplate,
  },
  {
    id: 'template-tujuhbelas',
    shortId: 't17',
    num: 17,
    folder: 'tujuhbelas',
    name: 'Template 17 - Bohemian Earth',
    shortName: 'Bohemian Earth (T17)',
    badgeTier: 'BRONZE',
    category: 'Undangan Wedding',
    config: config_tujuhbelas,
    Component: BohoMustardTemplate,
  },
  {
    id: 'template-delapanbelas',
    shortId: 't18',
    num: 18,
    folder: 'delapanbelas',
    name: 'Template 18 - Midnight Star',
    shortName: 'Midnight Star (T18)',
    badgeTier: 'BRONZE',
    category: 'Undangan Wedding',
    config: config_delapanbelas,
    Component: MidnightStarlightTemplate,
  },
  {
    id: 'template-sembilanbelas',
    shortId: 't19',
    num: 19,
    folder: 'sembilanbelas',
    name: 'Template 19 - Rose Quartz',
    shortName: 'Rose Quartz (T19)',
    badgeTier: 'GOLD',
    category: 'Undangan Wedding',
    config: config_sembilanbelas,
    Component: RoseGoldTemplate,
  },
  {
    id: 'template-duapuluh',
    shortId: 't20',
    num: 20,
    folder: 'duapuluh',
    name: 'Template 20 - Tropical Bali',
    shortName: 'Tropical Bali (T20)',
    badgeTier: 'BRONZE',
    category: 'Undangan Wedding',
    config: config_duapuluh,
    Component: BaliTropicalTemplate,
  },
  {
    id: 'template-duasatu',
    shortId: 't21',
    num: 21,
    folder: 'duasatu',
    name: 'Template 21 - Islamic Emerald',
    shortName: 'Islamic Emerald (T21)',
    badgeTier: 'GOLD',
    category: 'Undangan Wedding',
    config: config_duasatu,
    Component: IslamicGreenTemplate,
  },
  {
    id: 'template-duadua',
    shortId: 't22',
    num: 22,
    folder: 'duadua',
    name: 'Template 22 - Javanese Heritage',
    shortName: 'Javanese Heritage (T22)',
    badgeTier: 'GOLD',
    category: 'Undangan Wedding',
    config: config_duadua,
    Component: JavaneseBatikTemplate,
  },
  {
    id: 'template-duatiga',
    shortId: 't23',
    num: 23,
    folder: 'duatiga',
    name: 'Template 23 - Modern Bold Pop',
    shortName: 'Modern Bold Pop (T23)',
    badgeTier: 'BRONZE',
    category: 'Undangan Wedding',
    config: config_duatiga,
    Component: BoldModernTemplate,
  },
  {
    id: 'template-duaempat',
    shortId: 't24',
    num: 24,
    folder: 'duaempat',
    name: 'Template 24 - Pastel Candy',
    shortName: 'Pastel Candy (T24)',
    badgeTier: 'BRONZE',
    category: 'Undangan Wedding',
    config: config_duaempat,
    Component: PastelCandyTemplate,
  }
];

export function findThemedTemplate(idOrRoute?: string | null): ThemedRegistryEntry | undefined {
  if (!idOrRoute) return undefined;
  const val = String(idOrRoute).trim().toLowerCase();
  const cleanHash = val.replace(/^#\/?/, '').split('?')[0].trim();
  const exact = THEMED_TEMPLATES_REGISTRY.find(
    (t) =>
      t.id === cleanHash ||
      t.shortId === cleanHash ||
      t.id === val ||
      t.shortId === val ||
      t.folder === val ||
      t.config.themeKey === val
  );
  if (exact) return exact;

  return THEMED_TEMPLATES_REGISTRY.find(
    (t) =>
      new RegExp(`(?:^|[^a-z0-9])${t.id}(?:$|[^a-z0-9])`).test(val) ||
      val.includes(`template/${t.folder}`)
  );
}
