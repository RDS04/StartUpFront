import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-sepuluh",
  themeKey: "emerald",
  label: "Emerald Luxe",
  badge: "Emerald Luxe",
  category: "elegan",
  tagSubtitle: "Emerald Luxe",
  description: "Zamrud beludru dengan foil emas dan serif italic — mewah, dalam, dan berkelas.",
  coverImg,
  coverFont: "'Cormorant Garamond',serif",
  cssVars: {
    "--ibg": "#06231b",
    "--ibg2": "#0a2f24",
    "--isurface": "#0d3527",
    "--iink": "#e9f5ec",
    "--isoft": "#a7c4ae",
    "--iprimary": "#35a06f",
    "--ideep": "#b98a2f",
    "--iaccent": "#d4af37",
    "--iline": "#1d4a38"
},
  petalColors: ["#d9b45c", "#7fc7a5", "#e9f5ec", "#35a06f"],
  features: {"countdown": true, "story": false, "amplop": true, "music": true},
  groom: {
    mono: "Z",
    nickName: "Zara",
    fullName: "Omar Al-Farsi, S.E.",
    parents: "Putra pertama dari Bapak Khalid Al-Farsi & Ibu Maryam Al-Farsi",
  },
  bride: {
    mono: "O",
    nickName: "Omar",
    fullName: "Zara Maheswari, S.H.",
    parents: "Putri pertama dari Bapak Rudi Mahesa & Ibu Laila Mahesa",
  },
  event: {
    dateLine: "SABTU · 08 · 05 · 2027",
    targetIso: "2027-05-08T16:00:00+07:00",
    caption: "Sabtu, 8 Mei 2027 · The Ritz-Carlton, Jakarta",
    venueShort: "The Ritz-Carlton Jakarta",
    akadDay: "8",
    akadDate: "Sabtu, 8 Mei 2027",
    akadTime: "Pukul 16.00 – 17.30 WIB",
    akadPlace: "Grand Ballroom, The Ritz-Carlton",
    akadAddress: "Jl. DR. Ide Anak Agung Gde Agung, Jakarta",
    resepsiDay: "8",
    resepsiDate: "Sabtu, 8 Mei 2027",
    resepsiTime: "Pukul 19.00 – 21.00 WIB",
    resepsiPlace: "Grand Ballroom, The Ritz-Carlton",
    resepsiAddress: "Jl. DR. Ide Anak Agung Gde Agung, Jakarta",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=The%20Ritz-Carlton%20Jakarta",
  },
  stories: [],
  banks: [
    {
        "bank": "BCA",
        "num": "7310 8826 46",
        "name": "a.n. Omar Al-Farsi"
    },
    {
        "bank": "Mandiri",
        "num": "1370 0012 3492",
        "name": "a.n. Zara Maheswari"
    }
],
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
        "message": "Selamat untuk Zara & Omar! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di The Ritz-Carlton Jakarta! 🎉"
    },
    {
        "name": "Sahabat Zara & Omar",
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
