import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-sembilan",
  themeKey: "navy",
  label: "Navy Elegance",
  badge: "Navy Elegance",
  category: "elegan",
  tagSubtitle: "Navy Elegance",
  description: "Navy formal bergaris tipis dan layout simetris — seperti undangan cetak premium yang timeless.",
  coverImg,
  coverFont: "'Playfair Display',serif",
  cssVars: {
    "--ibg": "#f4f7fb",
    "--ibg2": "#e3ebf5",
    "--isurface": "#ffffff",
    "--iink": "#12283f",
    "--isoft": "#5a718c",
    "--iprimary": "#1d4e79",
    "--ideep": "#0f2a4a",
    "--iaccent": "#c19a3f",
    "--iline": "#ccd9e8"
},
  petalColors: ["#9db4cc", "#ccd9e8", "#ffffff", "#1d4e79"],
  features: {"countdown": true, "story": false, "amplop": false, "music": false},
  groom: {
    mono: "F",
    nickName: "Fajar",
    fullName: "Fajar Ramadhan, S.T.",
    parents: "Putra pertama dari Bapak H. Ramadhan Syah & Ibu Hj. Aminah Syah",
  },
  bride: {
    mono: "I",
    nickName: "Intan",
    fullName: "Intan Permata, S.E.",
    parents: "Putri kedua dari Bapak Joko Permadi & Ibu Wulan Permadi",
  },
  event: {
    dateLine: "SABTU · 10 · 04 · 2027",
    targetIso: "2027-04-10T11:00:00+07:00",
    caption: "Sabtu, 10 April 2027 · Hotel Raffles, Jakarta",
    venueShort: "Hotel Raffles Jakarta",
    akadDay: "10",
    akadDate: "Sabtu, 10 April 2027",
    akadTime: "Pukul 11.00 – 13.00 WIB",
    akadPlace: "Dian Ballroom, Hotel Raffles",
    akadAddress: "Jl. Prof. Dr. Satrio, Jakarta",
    resepsiDay: "10",
    resepsiDate: "Sabtu, 10 April 2027",
    resepsiTime: "Pukul 19.00 – 21.00 WIB",
    resepsiPlace: "Dian Ballroom, Hotel Raffles",
    resepsiAddress: "Jl. Prof. Dr. Satrio, Jakarta",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hotel%20Raffles%20Jakarta",
  },
  stories: [],
  banks: [],
  gallery: [
    { src: coverImg, pos: 'center 12%', cap: 'Sampul Utama', wide: true },
    { src: coverImg, pos: 'center 55%', cap: 'Momen Bahagia', wide: false },
    { src: coverImg, pos: 'center 85%', cap: 'Detail Dekorasi', wide: false },
    { src: coverImg, pos: 'center 32%', cap: 'Potret Cinta', wide: false },
  ],
  wishes: [
    {
        "name": "Keluarga Besar",
        "attend": "Hadir",
        "message": "Selamat untuk Fajar & Intan! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Hotel Raffles Jakarta! 🎉"
    },
    {
        "name": "Sahabat Fajar & Intan",
        "attend": "Hadir",
        "message": "Akhirnya hari yang ditunggu tiba! Tema undangannya cantik banget. Kami datang, siap meramaikan hari bahagia kalian! ✨"
    },
    {
        "name": "Rekan Kantor",
        "attend": "Berhalangan",
        "message": "Selamat untuk kalian berdua. Mohon maaf berhalangan hadir — doa terbaik kami menyertai dari jauh. 💌"
    }
],
};
