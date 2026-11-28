export interface LimaStoryItem {
  year: string;
  title: string;
  story: string;
}

export interface LimaGalleryItem {
  src: string;
  pos: string;
  cap: string;
  wide?: boolean;
}

export interface LimaWishItem {
  name: string;
  attend: 'Hadir' | 'Berhalangan' | string;
  message: string;
}

export interface LimaCouplePerson {
  mono: string;
  nickName: string;
  fullName: string;
  parents: string;
  avatar?: string;
  instagram?: string;
}

export interface LimaBankItem {
  bank: string;
  num: string;
  name: string;
}

export interface LimaGiftAddress {
  recipient?: string;
  phone?: string;
  address: string;
  notes?: string;
}

export interface LimaEventInfo {
  dateLine: string;
  caption: string;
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
}

export interface LimaTemplateDataModel {
  coverImg: string;
  secondaryImg: string;
  groom: LimaCouplePerson;
  bride: LimaCouplePerson;
  event: LimaEventInfo;
  stories: LimaStoryItem[];
  banks?: LimaBankItem[];
  giftAddress?: LimaGiftAddress;
  gallery: LimaGalleryItem[];
  wishes: LimaWishItem[];
}
