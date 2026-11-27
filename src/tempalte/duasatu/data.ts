import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-duasatu",
  themeKey: "islamic",
  label: "Islamic Emerald",
  badge: "Islamic Emerald",
  category: "budaya",
  tagSubtitle: "Islamic Emerald",
  description: "Geometris Islami zamrud dan emas dengan lengkung mihrab — syar'i, sakral, dan indah.",
  coverImg,
  coverFont: "'Cormorant Garamond',serif",
  cssVars: {
    "--ibg": "#f7f4ea",
    "--ibg2": "#e9efe4",
    "--isurface": "#fffdf6",
    "--iink": "#123c36",
    "--isoft": "#52766c",
    "--iprimary": "#0f766e",
    "--ideep": "#0b4f45",
    "--iaccent": "#b98a2f",
    "--iline": "#cfdcc9"
},
  petalColors: ["#a9c8bc", "#d9b45c", "#ffffff", "#0f766e"],
  features: {"countdown": true, "story": false, "amplop": true, "music": false},
  groom: {
    mono: "A",
    nickName: "Ahmad",
    fullName: "Ahmad Fauzi, Lc.",
    parents: "Putra pertama dari Bapak H. Fauzi Rahman & Ibu Hj. Siti Rahman",
  },
  bride: {
    mono: "F",
    nickName: "Fatimah",
    fullName: "Fatimah Az-Zahra, S.Pd.",
    parents: "Putri pertama dari Bapak H. Zahran & Ibu Hj. Maryam Zahran",
  },
  event: {
    dateLine: "MINGGU · 07 · 03 · 2027",
    targetIso: "2027-03-07T08:00:00+07:00",
    caption: "Minggu, 7 Maret 2027 · Ballroom Al-Azhar, Jakarta",
    venueShort: "Yayasan Pesantren Islam Al-Azhar Jakarta",
    akadDay: "7",
    akadDate: "Minggu, 7 Maret 2027",
    akadTime: "Pukul 08.00 – 10.00 WIB",
    akadPlace: "Ballroom Al-Azhar",
    akadAddress: "Jl. Sisingamangaraja, Jakarta Selatan",
    resepsiDay: "7",
    resepsiDate: "Minggu, 7 Maret 2027",
    resepsiTime: "Pukul 11.00 – 13.00 WIB",
    resepsiPlace: "Ballroom Al-Azhar",
    resepsiAddress: "Jl. Sisingamangaraja, Jakarta Selatan",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Yayasan%20Pesantren%20Islam%20Al-Azhar%20Jakarta",
  },
  stories: [],
  banks: [
    {
        "bank": "BCA",
        "num": "7310 8837 57",
        "name": "a.n. Ahmad Fauzi"
    },
    {
        "bank": "Mandiri",
        "num": "1370 0012 3569",
        "name": "a.n. Fatimah Az-Zahra"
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
        "message": "Selamat untuk Ahmad & Fatimah! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Yayasan Pesantren Islam Al-Azhar Jakarta! 🎉"
    },
    {
        "name": "Sahabat Ahmad & Fatimah",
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
