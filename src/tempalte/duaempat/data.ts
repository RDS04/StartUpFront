import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-duaempat",
  themeKey: "pastel",
  label: "Pastel Candy",
  badge: "Pastel Candy",
  category: "modern",
  tagSubtitle: "Pastel Candy",
  description: "Pastel pelangi ceria dengan aksen playful — manis, ringan, dan penuh tawa.",
  coverImg,
  coverFont: "'Dancing Script',cursive",
  cssVars: {
    "--ibg": "#fffdf5",
    "--ibg2": "#fdeef7",
    "--isurface": "#ffffff",
    "--iink": "#3f3d56",
    "--isoft": "#7a7694",
    "--iprimary": "#ec4899",
    "--ideep": "#a12c6b",
    "--iaccent": "#38b6d3",
    "--iline": "#f3cfe4"
},
  petalColors: ["#f9a8d4", "#fde68a", "#a5f3fc", "#ec4899"],
  features: {"countdown": false, "story": true, "amplop": false, "music": true},
  groom: {
    mono: "C",
    nickName: "Cinta",
    fullName: "Raka Pramudya, S.T.",
    parents: "Putra kedua dari Bapak Eko Pramudya & Ibu Sari Pramudya",
  },
  bride: {
    mono: "R",
    nickName: "Raka",
    fullName: "Cinta Maharani, S.E.",
    parents: "Putri pertama dari Bapak Rudi Maharani & Ibu Lila Maharani",
  },
  event: {
    dateLine: "MINGGU · 19 · 12 · 2027",
    targetIso: "2027-12-19T10:00:00+07:00",
    caption: "Minggu, 19 Desember 2027 · Rumah Ranadi, Jakarta",
    venueShort: "Rumah Ranadi Kemang Jakarta",
    akadDay: "19",
    akadDate: "Minggu, 19 Desember 2027",
    akadTime: "Pukul 10.00 – 12.00 WIB",
    akadPlace: "Rumah Ranadi",
    akadAddress: "Jl. Kemang Timur, Jakarta Selatan",
    resepsiDay: "19",
    resepsiDate: "Minggu, 19 Desember 2027",
    resepsiTime: "Pukul 13.00 – 15.00 WIB",
    resepsiPlace: "Rumah Ranadi",
    resepsiAddress: "Jl. Kemang Timur, Jakarta Selatan",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rumah%20Ranadi%20Kemang%20Jakarta",
  },
  stories: [
    {
        "year": "2022",
        "title": "Pertama Bertemu",
        "story": "Sebuah pertemuan sederhana yang tak direncanakan — Cinta dan Raka pulang membawa perasaan yang sama: ingin bertemu lagi."
    },
    {
        "year": "2024",
        "title": "Semakin Dekat",
        "story": "Dari obrolan ringan menjadi cerita panjang. Tawa, dukungan, dan doa membuat keduanya yakin pertemuan itu bukan kebetulan."
    },
    {
        "year": "2026",
        "title": "Lamaran",
        "story": "Di tempat favorit mereka, Cinta mengutarakan niat seriusnya. Dengan mata berkaca-kaca, Raka menjawab: i say yes."
    },
    {
        "year": "2027",
        "title": "Hari Bahagia",
        "story": "Kini mereka mengundangmu menjadi saksi babak terindah dari kisah ini di Rumah Ranadi Kemang Jakarta."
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
        "message": "Selamat untuk Cinta & Raka! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Rumah Ranadi Kemang Jakarta! 🎉"
    },
    {
        "name": "Sahabat Cinta & Raka",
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
