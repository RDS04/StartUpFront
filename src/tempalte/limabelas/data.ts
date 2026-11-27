import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-limabelas",
  themeKey: "sakura",
  label: "Cherry Blossom Sakura",
  badge: "Sakura",
  category: "alam",
  tagSubtitle: "Cherry Blossom Sakura",
  description: "Sakura Jepang dengan kelopak beterbangan — bersih, lembut, dan sangat fotogenik.",
  coverImg,
  coverFont: "'Great Vibes',cursive",
  cssVars: {
    "--ibg": "#fff7f8",
    "--ibg2": "#ffe9ee",
    "--isurface": "#ffffff",
    "--iink": "#6e2a3a",
    "--isoft": "#a26070",
    "--iprimary": "#e2607f",
    "--ideep": "#a62b4a",
    "--iaccent": "#f4a9bc",
    "--iline": "#f6ccd5"
},
  petalColors: ["#f9c6d3", "#f4a9bc", "#ffffff", "#e2607f"],
  features: {"countdown": false, "story": true, "amplop": false, "music": true},
  groom: {
    mono: "Y",
    nickName: "Yuki",
    fullName: "Haris Maulana, S.T.",
    parents: "Putra pertama dari Bapak Dedi Maulana & Ibu Yuni Maulana",
  },
  bride: {
    mono: "H",
    nickName: "Haris",
    fullName: "Yuki Tanaka, S.E.",
    parents: "Putri pertama dari Bapak Kenji Tanaka & Ibu Aiko Tanaka",
  },
  event: {
    dateLine: "MINGGU · 04 · 04 · 2027",
    targetIso: "2027-04-04T09:00:00+07:00",
    caption: "Minggu, 4 April 2027 · Kebun Raya Bogor",
    venueShort: "Kebun Raya Bogor",
    akadDay: "4",
    akadDate: "Minggu, 4 April 2027",
    akadTime: "Pukul 09.00 – 11.00 WIB",
    akadPlace: "Taman Jepang, Kebun Raya Bogor",
    akadAddress: "Jl. Ir. H. Juanda No. 13, Bogor",
    resepsiDay: "4",
    resepsiDate: "Minggu, 4 April 2027",
    resepsiTime: "Pukul 12.00 – 14.00 WIB",
    resepsiPlace: "Taman Jepang, Kebun Raya Bogor",
    resepsiAddress: "Jl. Ir. H. Juanda No. 13, Bogor",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kebun%20Raya%20Bogor",
  },
  stories: [
    {
        "year": "2022",
        "title": "Pertama Bertemu",
        "story": "Sebuah pertemuan sederhana yang tak direncanakan — Yuki dan Haris pulang membawa perasaan yang sama: ingin bertemu lagi."
    },
    {
        "year": "2024",
        "title": "Semakin Dekat",
        "story": "Dari obrolan ringan menjadi cerita panjang. Tawa, dukungan, dan doa membuat keduanya yakin pertemuan itu bukan kebetulan."
    },
    {
        "year": "2026",
        "title": "Lamaran",
        "story": "Di tempat favorit mereka, Yuki mengutarakan niat seriusnya. Dengan mata berkaca-kaca, Haris menjawab: i say yes."
    },
    {
        "year": "2027",
        "title": "Hari Bahagia",
        "story": "Kini mereka mengundangmu menjadi saksi babak terindah dari kisah ini di Kebun Raya Bogor."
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
        "message": "Selamat untuk Yuki & Haris! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Kebun Raya Bogor! 🎉"
    },
    {
        "name": "Sahabat Yuki & Haris",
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
