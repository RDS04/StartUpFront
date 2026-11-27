import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-empatbelas",
  themeKey: "ocean",
  label: "Ocean Breeze",
  badge: "Ocean Breeze",
  category: "alam",
  tagSubtitle: "Ocean Breeze",
  description: "Biru laut cerah dan layout airy — nuansa liburan untuk pernikahan tepi pantai yang santai.",
  coverImg,
  coverFont: "'Playfair Display',serif",
  cssVars: {
    "--ibg": "#ecfeff",
    "--ibg2": "#cffafe",
    "--isurface": "#ffffff",
    "--iink": "#134e5e",
    "--isoft": "#4d7d8c",
    "--iprimary": "#0891b2",
    "--ideep": "#155e75",
    "--iaccent": "#22b8cf",
    "--iline": "#a5e3ef"
},
  petalColors: ["#a5f3fc", "#67e8f9", "#ffffff", "#0891b2"],
  features: {"countdown": true, "story": true, "amplop": false, "music": false},
  groom: {
    mono: "D",
    nickName: "Damar",
    fullName: "Damar Prasetya, S.T.",
    parents: "Putra kedua dari Bapak Hadi Prasetya & Ibu Laksmi Prasetya",
  },
  bride: {
    mono: "S",
    nickName: "Senja",
    fullName: "Senja Kirana, S.E.",
    parents: "Putri pertama dari Bapak Bimo Kirana & Ibu Ayu Kirana",
  },
  event: {
    dateLine: "MINGGU · 18 · 07 · 2027",
    targetIso: "2027-07-18T15:00:00+07:00",
    caption: "Minggu, 18 Juli 2027 · Beach House, Anyer",
    venueShort: "Anyer Beach Banten",
    akadDay: "18",
    akadDate: "Minggu, 18 Juli 2027",
    akadTime: "Pukul 15.00 – 16.30 WIB",
    akadPlace: "The Beach House, Anyer",
    akadAddress: "Jl. Raya Anyer KM 139, Banten",
    resepsiDay: "18",
    resepsiDate: "Minggu, 18 Juli 2027",
    resepsiTime: "Pukul 17.00 – 19.00 WIB",
    resepsiPlace: "The Beach House, Anyer",
    resepsiAddress: "Jl. Raya Anyer KM 139, Banten",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Anyer%20Beach%20Banten",
  },
  stories: [
    {
        "year": "2022",
        "title": "Pertama Bertemu",
        "story": "Sebuah pertemuan sederhana yang tak direncanakan — Damar dan Senja pulang membawa perasaan yang sama: ingin bertemu lagi."
    },
    {
        "year": "2024",
        "title": "Semakin Dekat",
        "story": "Dari obrolan ringan menjadi cerita panjang. Tawa, dukungan, dan doa membuat keduanya yakin pertemuan itu bukan kebetulan."
    },
    {
        "year": "2026",
        "title": "Lamaran",
        "story": "Di tempat favorit mereka, Damar mengutarakan niat seriusnya. Dengan mata berkaca-kaca, Senja menjawab: i say yes."
    },
    {
        "year": "2027",
        "title": "Hari Bahagia",
        "story": "Kini mereka mengundangmu menjadi saksi babak terindah dari kisah ini di Anyer Beach Banten."
    }
],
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
        "message": "Selamat untuk Damar & Senja! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Anyer Beach Banten! 🎉"
    },
    {
        "name": "Sahabat Damar & Senja",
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
