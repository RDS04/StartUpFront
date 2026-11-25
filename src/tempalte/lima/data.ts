import coverImg from './image.webp';
import sageImg from '../enam/image.webp';
import type { LimaTemplateDataModel } from './types';

export const LIMA_PETAL_COLORS = ['#d99a68', '#e8cba6', '#b56545', '#fff6e8'];

export const SAMPLE_DATA_LIMA: LimaTemplateDataModel = {
  coverImg,
  secondaryImg: sageImg,
  groom: {
    mono: 'A',
    nickName: 'Adrian',
    fullName: 'Adrian Pratama, S.T.',
    parents: 'Putra pertama dari Bapak Hartono Wijaya & Ibu Ratna Wijaya',
  },
  bride: {
    mono: 'S',
    nickName: 'Siling',
    fullName: 'Siling Chen, S.E.',
    parents: 'Putri kedua dari Bapak Chen Wei & Ibu Li Na',
  },
  event: {
    dateLine: 'MINGGU · 20 · 12 · 2026',
    caption: 'Minggu, 20 Desember 2026 · Hotel Mulia, Jakarta',
    akadDay: '20',
    akadDate: 'Minggu, 20 Desember 2026',
    akadTime: 'Pukul 08.00 – 10.00 WIB',
    akadPlace: 'Grand Ballroom, Hotel Mulia Senayan',
    akadAddress: 'Jl. Asia Afrika, Jakarta',
    resepsiDay: '20',
    resepsiDate: 'Minggu, 20 Desember 2026',
    resepsiTime: 'Pukul 11.00 – 13.00 WIB',
    resepsiPlace: 'Grand Ballroom, Hotel Mulia Senayan',
    resepsiAddress: 'Jl. Asia Afrika, Jakarta',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Mulia+Senayan+Jakarta',
  },
  stories: [
    {
      year: '2021',
      title: 'Pertama Bertemu',
      story: 'Di sebuah pameran desain di Jakarta, Adrian terpaku pada sketsa taman karya Siling — dan pada orangnya sekalian.',
    },
    {
      year: '2023',
      title: 'Kencan Pertama',
      story: 'Ngopi sore yang direncanakan satu jam molor jadi lima jam. Keduanya pulang dengan perasaan yang sama: ingin mengulang.',
    },
    {
      year: '2025',
      title: 'Lamaran di Bawah Pohon',
      story: 'Di taman favorit mereka, Adrian berlutut dengan cincin di dalam kotak kayu kecil. Siling menangis, lalu bilang: i say yes.',
    },
    {
      year: '2026',
      title: 'Hari Bahagia',
      story: 'Dan kini, mereka mengundang kamu untuk jadi saksi babak terindah dari kisah ini.',
    },
  ],
  gallery: [
    { src: coverImg, pos: 'center 12%', cap: 'Sampul Utama', wide: true },
    { src: coverImg, pos: 'center 55%', cap: 'Pelukan Hangat', wide: false },
    { src: coverImg, pos: 'center 88%', cap: 'Detail Bunga', wide: false },
    { src: sageImg, pos: 'center 30%', cap: 'Momen Bahagia', wide: false },
  ],
  wishes: [
    {
      name: 'Keluarga Wijaya',
      attend: 'Hadir',
      message: 'Selamat Adrian & Siling! Semoga lancar sampai hari H, jadi keluarga yang sakinah dan penuh berkah. 🌾',
    },
    {
      name: 'Maya & Dimas',
      attend: 'Hadir',
      message: 'Akhirnya! Dari zaman pameran desain sampai pelaminan. Kami datang berdua, siap joget! 🎉',
    },
    {
      name: 'Kevin Chen',
      attend: 'Berhalangan',
      message: 'Congrats both of you! Maaf belum bisa hadir, doa terbaik dari jauh untuk kalian berdua. ✨',
    },
  ],
};
