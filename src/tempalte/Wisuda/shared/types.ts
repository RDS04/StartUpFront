export interface WisudaEventItem {
  title: string;
  when: string;
  place: string;
  addr: string;
  maps: string;
}

export interface WisudaWishItem {
  name: string;
  att: 'Hadir' | 'Berhalangan' | string;
  msg: string;
}

export interface WisudaCssVars {
  '--wbg': string;
  '--wsurface': string;
  '--wink': string;
  '--wmuted': string;
  '--waccent': string;
  '--waccent2': string;
  '--wline': string;
  '--wbtn-ink': string;
}

export interface WisudaThemedConfig {
  id: string;
  themeKey: string;
  label: string;
  badge: string;
  titleLabel: string;
  footLabel: string;
  tagSubtitle: string;
  description: string;
  coverImg: string;
  coverBg: string;
  coverLight?: boolean;
  boldName?: boolean;
  posterBg?: string;
  cssVars: WisudaCssVars;
  imgAlt: string;
  name: string;
  fullName: string;
  deg: string;
  greeting: string;
  bio: string;
  family: string;
  dayLabel: string;
  dateBig: string;
  dateISO: string;
  particle: 'dot' | 'petal' | 'confetti';
  particleColors: string[];
  events: WisudaEventItem[];
  wishes: WisudaWishItem[];
}

export interface WisudaThemedProps {
  isEmbedded?: boolean;
  defaultOpen?: boolean;
  isPreview?: boolean;
  guestName?: string;
}
