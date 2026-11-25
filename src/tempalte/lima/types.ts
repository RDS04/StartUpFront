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
}

export interface LimaEventInfo {
  dateLine: string;
  caption: string;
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

export interface LimaTemplateDataModel {
  coverImg: string;
  secondaryImg: string;
  groom: LimaCouplePerson;
  bride: LimaCouplePerson;
  event: LimaEventInfo;
  stories: LimaStoryItem[];
  gallery: LimaGalleryItem[];
  wishes: LimaWishItem[];
}
