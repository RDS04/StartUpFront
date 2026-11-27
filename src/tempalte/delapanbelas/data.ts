import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-delapanbelas",
  themeKey: "midnight",
  label: "Midnight Star",
  badge: "Midnight Star",
  category: "modern",
  tagSubtitle: "Midnight Star",
  description: "Langit malam berbintang untuk akad di bawah bintang — magis dan berbeda dari yang lain.",
  coverImg,
  coverFont: "'Playfair Display',serif",
  cssVars: {
    "--ibg": "#0b1020",
    "--ibg2": "#111830",
    "--isurface": "#151d38",
    "--iink": "#e8ecf8",
    "--isoft": "#9aa7c7",
    "--iprimary": "#7d8fd0",
    "--ideep": "#6d7fb8",
    "--iaccent": "#e8c87a",
    "--iline": "#2a3557"
},
  petalColors: ["#e8c87a", "#9aa7c7", "#ffffff", "#54649c"],
  features: {"countdown": true, "story": false, "amplop": false, "music": true},
  groom: {
    mono: "N",
    nickName: "Nara",
    fullName: "Nara Pradipta, S.T.",
    parents: "Putra pertama dari Bapak Rudi Pradipta & Ibu Sinta Pradipta",
  },
  bride: {
    mono: "B",
    nickName: "Bintang",
    fullName: "Bintang Larasati, S.E.",
    parents: "Putri kedua dari Bapak Andi Laras & Ibu Rina Laras",
  },
  event: {
    dateLine: "SABTU · 06 · 11 · 2027",
    targetIso: "2027-11-06T19:00:00+07:00",
    caption: "Sabtu, 6 November 2027 · Sky Garden Rooftop, Jakarta",
    venueShort: "Sky Garden Rooftop Jakarta",
    akadDay: "6",
    akadDate: "Sabtu, 6 November 2027",
    akadTime: "Pukul 18.30 – 19.30 WIB",
    akadPlace: "Sky Garden Rooftop",
    akadAddress: "Jl. Sudirman Kav. 52, Jakarta",
    resepsiDay: "6",
    resepsiDate: "Sabtu, 6 November 2027",
    resepsiTime: "Pukul 19.30 – 21.30 WIB",
    resepsiPlace: "Sky Garden Rooftop",
    resepsiAddress: "Jl. Sudirman Kav. 52, Jakarta",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sky%20Garden%20Rooftop%20Jakarta",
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
        "message": "Selamat untuk Nara & Bintang! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Sky Garden Rooftop Jakarta! 🎉"
    },
    {
        "name": "Sahabat Nara & Bintang",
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
