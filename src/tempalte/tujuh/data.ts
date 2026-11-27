import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-tujuh",
  themeKey: "royal",
  label: "Royal Gold Noir",
  badge: "Royal Gold",
  category: "elegan",
  tagSubtitle: "Royal Gold Noir",
  description: "Hitam pekat dan emas kerajaan dengan font Cinzel — gala black-tie yang megah, lengkap dengan countdown dan amplop digital.",
  coverImg,
  coverFont: "'Cinzel',serif",
  cssVars: {
    "--ibg": "#12100c",
    "--ibg2": "#1d190f",
    "--isurface": "#221c10",
    "--iink": "#f3e9cf",
    "--isoft": "#c9b98a",
    "--iprimary": "#c9a227",
    "--ideep": "#a8842a",
    "--iaccent": "#e8d48a",
    "--iline": "#453a1e"
},
  petalColors: ["#e8d48a", "#c9a227", "#f3e9cf", "#8a6d1f"],
  features: {"countdown": true, "story": false, "amplop": true, "music": false},
  groom: {
    mono: "A",
    nickName: "Alexander",
    fullName: "Alexander Wijaya, S.E.",
    parents: "Putra pertama dari Bapak Robert Wijaya & Ibu Maria Wijaya",
  },
  bride: {
    mono: "V",
    nickName: "Victoria",
    fullName: "Victoria Hartono, S.H.",
    parents: "Putri kedua dari Bapak Daniel Hartono & Ibu Grace Hartono",
  },
  event: {
    dateLine: "SABTU · 16 · 01 · 2027",
    targetIso: "2027-01-16T10:00:00+07:00",
    caption: "Sabtu, 16 Januari 2027 · Hotel Indonesia Kempinski, Jakarta",
    venueShort: "Hotel Indonesia Kempinski Jakarta",
    akadDay: "16",
    akadDate: "Sabtu, 16 Januari 2027",
    akadTime: "Pukul 10.00 – 12.00 WIB",
    akadPlace: "Grand Ballroom, Hotel Indonesia Kempinski",
    akadAddress: "Jl. M.H. Thamrin No. 1, Jakarta",
    resepsiDay: "16",
    resepsiDate: "Sabtu, 16 Januari 2027",
    resepsiTime: "Pukul 19.00 – 21.00 WIB",
    resepsiPlace: "Grand Ballroom, Hotel Indonesia Kempinski",
    resepsiAddress: "Jl. M.H. Thamrin No. 1, Jakarta",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hotel%20Indonesia%20Kempinski%20Jakarta",
  },
  stories: [],
  banks: [
    {
        "bank": "BCA",
        "num": "7310 8823 43",
        "name": "a.n. Alexander Wijaya"
    },
    {
        "bank": "Mandiri",
        "num": "1370 0012 3471",
        "name": "a.n. Victoria Hartono"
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
        "message": "Selamat untuk Alexander & Victoria! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Hotel Indonesia Kempinski Jakarta! 🎉"
    },
    {
        "name": "Sahabat Alexander & Victoria",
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
