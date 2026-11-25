import coverImg from './image.webp';
import rusticImg from '../lima/image.webp';
import type { EnamTemplateDataModel } from './types';

export const ENAM_PETAL_COLORS = ['#a9bd97', '#cdd8b8', '#e5d9ae', '#ffffff'];

export const ENAM_MUSIC_BARS = [
  [293.66, 369.99, 440.0, 587.33],
  [220.0, 277.18, 440.0, 554.37],
  [246.94, 293.66, 493.88, 587.33],
  [185.0, 293.66, 369.99, 554.37],
  [196.0, 293.66, 392.0, 587.33],
  [293.66, 369.99, 440.0, 587.33],
  [196.0, 329.63, 392.0, 493.88],
  [220.0, 277.18, 440.0, 554.37],
];

export const SAMPLE_DATA_ENAM: EnamTemplateDataModel = {
  coverImg,
  secondaryImg: rusticImg,
  groom: {
    mono: 'R',
    nickName: 'Raka',
    fullName: 'Raka Aditya, S.H.',
    parents: 'Putra kedua dari Bapak Bambang Aditya & Ibu Sri Aditya',
  },
  bride: {
    mono: 'N',
    nickName: 'Nadia',
    fullName: 'Nadia Larasati, M.Psi.',
    parents: 'Putri pertama dari Bapak Laras Hartawan & Ibu Dewi Hartawan',
  },
  event: {
    dateLine: 'SABTU · 13 · 02 · 2027',
    targetIso: '2027-02-13T16:00:00+07:00',
    caption: 'Sabtu, 13 Februari 2027 · Plataran Dharmawangsa, Jakarta',
    venueShort: 'Plataran Dharmawangsa, Jakarta',
    akadDay: '13',
    akadDate: 'Sabtu, 13 Februari 2027',
    akadTime: 'Pukul 16.00 – 17.30 WIB',
    akadPlace: 'The Garden Hall, Plataran Dharmawangsa',
    akadAddress: 'Jl. Dharmawangsa Raya, Jakarta Selatan',
    resepsiDay: '13',
    resepsiDate: 'Sabtu, 13 Februari 2027',
    resepsiTime: 'Pukul 19.00 – 21.00 WIB',
    resepsiPlace: 'The Garden Hall, Plataran Dharmawangsa',
    resepsiAddress: 'Jl. Dharmawangsa Raya, Jakarta Selatan',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Plataran+Dharmawangsa+Jakarta',
  },
  banks: [
    { bank: 'BCA', num: '7310 8820 45', name: 'a.n. Raka Aditya' },
    { bank: 'BNI', num: '0844 1290 337', name: 'a.n. Nadia Larasati' },
  ],
  gallery: [
    { src: coverImg, pos: 'center 12%', cap: 'Sampul Utama', wide: true },
    { src: coverImg, pos: 'center 55%', cap: 'Pelukan Hangat', wide: false },
    { src: coverImg, pos: 'center 88%', cap: 'Detail Bunga', wide: false },
    { src: rusticImg, pos: 'center 30%', cap: 'Momen Bahagia', wide: false },
  ],
  wishes: [
    {
      name: 'Keluarga Aditya',
      attend: 'Hadir',
      message: 'Selamat Raka & Nadia! Hari yang ditunggu-tunggu akhirnya tiba. Semoga lancar dan penuh berkah. 🌿',
    },
    {
      name: 'Salsa & Fajar',
      attend: 'Hadir',
      message: 'Tema sage garden-nya cantik banget! Kami hadir berdua, sampai jumpa di Plataran! ✨',
    },
    {
      name: 'dr. Laras',
      attend: 'Berhalangan',
      message: 'Barakallah untuk kalian berdua. Maaf berhalangan, doa kami menyertai dari jauh. 💛',
    },
  ],
};
