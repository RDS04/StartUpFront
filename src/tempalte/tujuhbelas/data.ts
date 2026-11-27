import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-tujuhbelas",
  themeKey: "boho",
  label: "Bohemian Earth",
  badge: "Bohemian",
  category: "alam",
  tagSubtitle: "Bohemian Earth",
  description: "Lengkung boho arch, mustard, dan macramé — earthy, bebas, dan kekinian.",
  coverImg,
  coverFont: "'Dancing Script',cursive",
  cssVars: {
    "--ibg": "#fffbeb",
    "--ibg2": "#fdf0cd",
    "--isurface": "#fffdf4",
    "--iink": "#59420e",
    "--isoft": "#927f45",
    "--iprimary": "#b97f16",
    "--ideep": "#7c5410",
    "--iaccent": "#d9a441",
    "--iline": "#ecd9a0"
},
  petalColors: ["#f3d27a", "#d9a441", "#fffdf4", "#b97f16"],
  features: {"countdown": true, "story": true, "amplop": false, "music": false},
  groom: {
    mono: "M",
    nickName: "Maya",
    fullName: "Bara Nugraha, S.T.",
    parents: "Putra pertama dari Bapak Eko Nugraha & Ibu Fitri Nugraha",
  },
  bride: {
    mono: "B",
    nickName: "Bara",
    fullName: "Maya Kusuma, S.E.",
    parents: "Putri kedua dari Bapak Dedi Kusuma & Ibu Ani Kusuma",
  },
  event: {
    dateLine: "MINGGU · 03 · 10 · 2027",
    targetIso: "2027-10-03T15:00:00+07:00",
    caption: "Minggu, 3 Oktober 2027 · Bumi Samami, Bandung",
    venueShort: "Bumi Samami Bandung",
    akadDay: "3",
    akadDate: "Minggu, 3 Oktober 2027",
    akadTime: "Pukul 15.00 – 16.30 WIB",
    akadPlace: "Bumi Samami Garden",
    akadAddress: "Jl. Ciumbuleuit, Bandung",
    resepsiDay: "3",
    resepsiDate: "Minggu, 3 Oktober 2027",
    resepsiTime: "Pukul 17.00 – 19.00 WIB",
    resepsiPlace: "Bumi Samami Garden",
    resepsiAddress: "Jl. Ciumbuleuit, Bandung",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bumi%20Samami%20Bandung",
  },
  stories: [
    {
        "year": "2022",
        "title": "Pertama Bertemu",
        "story": "Sebuah pertemuan sederhana yang tak direncanakan — Maya dan Bara pulang membawa perasaan yang sama: ingin bertemu lagi."
    },
    {
        "year": "2024",
        "title": "Semakin Dekat",
        "story": "Dari obrolan ringan menjadi cerita panjang. Tawa, dukungan, dan doa membuat keduanya yakin pertemuan itu bukan kebetulan."
    },
    {
        "year": "2026",
        "title": "Lamaran",
        "story": "Di tempat favorit mereka, Maya mengutarakan niat seriusnya. Dengan mata berkaca-kaca, Bara menjawab: i say yes."
    },
    {
        "year": "2027",
        "title": "Hari Bahagia",
        "story": "Kini mereka mengundangmu menjadi saksi babak terindah dari kisah ini di Bumi Samami Bandung."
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
        "message": "Selamat untuk Maya & Bara! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Bumi Samami Bandung! 🎉"
    },
    {
        "name": "Sahabat Maya & Bara",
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
