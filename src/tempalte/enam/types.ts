export interface EnamBankItem {
  bank: string;
  num: string;
  name: string;
}

export interface EnamGalleryItem {
  src: string;
  pos: string;
  cap: string;
  wide?: boolean;
}

export interface EnamWishItem {
  name: string;
  attend: 'Hadir' | 'Berhalangan' | string;
  message: string;
}

export interface EnamCouplePerson {
  mono: string;
  nickName: string;
  fullName: string;
  parents: string;
}

export interface EnamEventInfo {
  dateLine: string;
  targetIso: string;
  caption: string;
  venueShort: string;
  akadDay: string;
  akadDate: string;
  akadTime: string;
  akadPlace: string;
  akadAddress: string;
  resepsiDay: string;
  resepsiDate: string;
  resepsiTime: string;
  resepsiPlace: string;
  resepsiAddress: string;
  mapsUrl: string;
}

export interface EnamTemplateDataModel {
  coverImg: string;
  secondaryImg: string;
  groom: EnamCouplePerson;
  bride: EnamCouplePerson;
  event: EnamEventInfo;
  banks: EnamBankItem[];
  gallery: EnamGalleryItem[];
  wishes: EnamWishItem[];
}
