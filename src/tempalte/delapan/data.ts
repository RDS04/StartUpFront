import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-delapan",
  themeKey: "blush",
  label: "Blush Peony",
  badge: "Blush Peony",
  category: "alam",
  tagSubtitle: "Blush Peony",
  description: "Serba pink lembut dengan peony dan script besar yang manis — romantis, feminin, dan penuh bunga.",
  coverImg,
  coverFont: "'Great Vibes',cursive",
  cssVars: {
    "--ibg": "#fff5f7",
    "--ibg2": "#ffe4e6",
    "--isurface": "#ffffff",
    "--iink": "#6d2137",
    "--isoft": "#a15c6d",
    "--iprimary": "#db4f76",
    "--ideep": "#9d2c4e",
    "--iaccent": "#f2a7bb",
    "--iline": "#f6cdd6"
},
  petalColors: ["#f9c6d3", "#f2a7bb", "#ffffff", "#db4f76"],
  features: {"countdown": true, "story": true, "amplop": false, "music": false},
  groom: {
    mono: "A",
    nickName: "Anya",
    fullName: "Bimo Prasetyo, S.T.",
    parents: "Putra kedua dari Bapak Agus Prasetyo & Ibu Rina Prasetyo",
  },
  bride: {
    mono: "B",
    nickName: "Bimo",
    fullName: "Anya Lestari, S.Psi.",
    parents: "Putri pertama dari Bapak Budi Lestari & Ibu Sari Lestari",
  },
  event: {
    dateLine: "SABTU · 20 · 03 · 2027",
    targetIso: "2027-03-20T09:00:00+07:00",
    caption: "Sabtu, 20 Maret 2027 · Ayana Midplaza, Jakarta",
    venueShort: "Ayana Midplaza Jakarta",
    akadDay: "20",
    akadDate: "Sabtu, 20 Maret 2027",
    akadTime: "Pukul 09.00 – 11.00 WIB",
    akadPlace: "Jasmine Ballroom, Ayana Midplaza",
    akadAddress: "Jl. Jenderal Sudirman, Jakarta",
    resepsiDay: "20",
    resepsiDate: "Sabtu, 20 Maret 2027",
    resepsiTime: "Pukul 12.00 – 14.00 WIB",
    resepsiPlace: "Jasmine Ballroom, Ayana Midplaza",
    resepsiAddress: "Jl. Jenderal Sudirman, Jakarta",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ayana%20Midplaza%20Jakarta",
  },
  stories: [
    {
        "year": "2022",
        "title": "Pertama Bertemu",
        "story": "Sebuah pertemuan sederhana yang tak direncanakan — Anya dan Bimo pulang membawa perasaan yang sama: ingin bertemu lagi."
    },
    {
        "year": "2024",
        "title": "Semakin Dekat",
        "story": "Dari obrolan ringan menjadi cerita panjang. Tawa, dukungan, dan doa membuat keduanya yakin pertemuan itu bukan kebetulan."
    },
    {
        "year": "2026",
        "title": "Lamaran",
        "story": "Di tempat favorit mereka, Anya mengutarakan niat seriusnya. Dengan mata berkaca-kaca, Bimo menjawab: i say yes."
    },
    {
        "year": "2027",
        "title": "Hari Bahagia",
        "story": "Kini mereka mengundangmu menjadi saksi babak terindah dari kisah ini di Ayana Midplaza Jakarta."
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
        "message": "Selamat untuk Anya & Bimo! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Ayana Midplaza Jakarta! 🎉"
    },
    {
        "name": "Sahabat Anya & Bimo",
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
