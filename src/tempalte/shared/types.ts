export interface ThemedStoryItem {
  year: string;
  chapter?: string;
  title: string;
  story: string;
  image?: string;
}

export interface ThemedBankItem {
  bank: string;
  num: string;
  name: string;
}

export interface ThemedGiftAddress {
  recipient?: string;
  phone?: string;
  address: string;
  notes?: string;
}

export interface ThemedGalleryItem {
  src: string;
  pos: string;
  cap: string;
  wide?: boolean;
}

export interface ThemedWishItem {
  name: string;
  attend: 'Hadir' | 'Berhalangan' | string;
  message: string;
}

export interface ThemedFeatures {
  countdown: boolean;
  story: boolean;
  amplop: boolean;
  music: boolean;
}

export interface ThemedCssVars {
  '--ibg': string;
  '--ibg2': string;
  '--isurface': string;
  '--iink': string;
  '--isoft': string;
  '--iprimary': string;
  '--ideep': string;
  '--iaccent': string;
  '--iline': string;
}

export interface ThemedTemplateConfig {
  id: string;
  themeKey: string;
  label: string;
  badge: string;
  category: string;
  tagSubtitle: string;
  description: string;
  coverImg: string;
  coverFont?: string;
  cssVars: ThemedCssVars;
  petalColors: string[];
  features: ThemedFeatures;
  groom: {
    mono: string;
    nickName: string;
    fullName: string;
    parents: string;
    avatar?: string;
    instagram?: string;
  };
  bride: {
    mono: string;
    nickName: string;
    fullName: string;
    parents: string;
    avatar?: string;
    instagram?: string;
  };
  event: {
    dateLine: string;
    targetIso: string;
    caption: string;
    venueShort: string;
    akadDay: string;
    akadDate: string;
    akadTime: string;
    akadPlace: string;
    akadAddress: string;
    akadMapsUrl?: string;
    resepsiDay: string;
    resepsiDate: string;
    resepsiTime: string;
    resepsiPlace: string;
    resepsiAddress: string;
    resepsiMapsUrl?: string;
    mapsUrl: string;
  };
  musicTitle?: string;
  stories: ThemedStoryItem[];
  banks: ThemedBankItem[];
  giftAddress?: ThemedGiftAddress;
  gallery: ThemedGalleryItem[];
  wishes: ThemedWishItem[];
}

export interface ThemedTemplateProps {
  isEmbedded?: boolean;
  defaultOpen?: boolean;
  isPreview?: boolean;
  guestName?: string;
}
