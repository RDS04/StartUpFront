import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-duapuluh",
  themeKey: "bali",
  label: "Tropical Bali",
  badge: "Tropical Bali",
  category: "alam",
  tagSubtitle: "Tropical Bali",
  description: "Taman tropis Ubud dengan kamboja dan monstera — hijau, hangat, dan penuh berkah Bali.",
  coverImg,
  coverFont: "'Parisienne',cursive",
  cssVars: {
    "--ibg": "#f0f9ec",
    "--ibg2": "#dcf0d2",
    "--isurface": "#ffffff",
    "--iink": "#1d4023",
    "--isoft": "#5d7d5f",
    "--iprimary": "#2e7d43",
    "--ideep": "#14532d",
    "--iaccent": "#e86a8a",
    "--iline": "#c4e2bb"
},
  petalColors: ["#f6d365", "#ffffff", "#a9d6a5", "#2e7d43"],
  features: {"countdown": false, "story": true, "amplop": false, "music": false},
  groom: {
    mono: "M",
    nickName: "Made",
    fullName: "I Made Wirawan, S.T.",
    parents: "Putra kedua dari Bapak I Wayan Wirawan & Ibu Ni Luh Wirawan",
  },
  bride: {
    mono: "A",
    nickName: "Ayu",
    fullName: "Ni Kadek Ayu Lestari, S.E.",
    parents: "Putri pertama dari Bapak I Nyoman Lestari & Ibu Ni Made Lestari",
  },
  event: {
    dateLine: "SABTU · 22 · 05 · 2027",
    targetIso: "2027-05-22T16:00:00+08:00",
    caption: "Sabtu, 22 Mei 2027 · Taman Bhagawan, Ubud, Bali",
    venueShort: "Taman Bhagawan Ubud Bali",
    akadDay: "22",
    akadDate: "Sabtu, 22 Mei 2027",
    akadTime: "Pukul 16.00 – 17.00 WITA",
    akadPlace: "Taman Bhagawan, Ubud",
    akadAddress: "Jl. Raya Pengosekan, Ubud, Bali",
    resepsiDay: "22",
    resepsiDate: "Sabtu, 22 Mei 2027",
    resepsiTime: "Pukul 18.00 – 20.00 WITA",
    resepsiPlace: "Taman Bhagawan, Ubud",
    resepsiAddress: "Jl. Raya Pengosekan, Ubud, Bali",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Taman%20Bhagawan%20Ubud%20Bali",
  },
  stories: [
    {
        "year": "2022",
        "title": "Pertama Bertemu",
        "story": "Sebuah pertemuan sederhana yang tak direncanakan — Made dan Ayu pulang membawa perasaan yang sama: ingin bertemu lagi."
    },
    {
        "year": "2024",
        "title": "Semakin Dekat",
        "story": "Dari obrolan ringan menjadi cerita panjang. Tawa, dukungan, dan doa membuat keduanya yakin pertemuan itu bukan kebetulan."
    },
    {
        "year": "2026",
        "title": "Lamaran",
        "story": "Di tempat favorit mereka, Made mengutarakan niat seriusnya. Dengan mata berkaca-kaca, Ayu menjawab: i say yes."
    },
    {
        "year": "2027",
        "title": "Hari Bahagia",
        "story": "Kini mereka mengundangmu menjadi saksi babak terindah dari kisah ini di Taman Bhagawan Ubud Bali."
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
        "message": "Selamat untuk Made & Ayu! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Taman Bhagawan Ubud Bali! 🎉"
    },
    {
        "name": "Sahabat Made & Ayu",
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
