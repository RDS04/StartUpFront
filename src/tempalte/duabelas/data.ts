import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-duabelas",
  themeKey: "sunset",
  label: "Sunset Terracotta",
  badge: "Sunset",
  category: "alam",
  tagSubtitle: "Sunset Terracotta",
  description: "Gradasi golden hour oranye-terracotta di tepi pantai — bold, hangat, dan tak terlupakan.",
  coverImg,
  coverFont: "'Montserrat',sans-serif",
  cssVars: {
    "--ibg": "#fff4e8",
    "--ibg2": "#ffe3c2",
    "--isurface": "#fffaf3",
    "--iink": "#5f2708",
    "--isoft": "#9c5a2e",
    "--iprimary": "#ea580c",
    "--ideep": "#9a3412",
    "--iaccent": "#f59e0b",
    "--iline": "#f3cf9f"
},
  petalColors: ["#fdba74", "#f59e0b", "#fff3e2", "#ea580c"],
  features: {"countdown": true, "story": true, "amplop": false, "music": false},
  groom: {
    mono: "S",
    nickName: "Sinta",
    fullName: "Rama Aditya, S.T.",
    parents: "Putra pertama dari Bapak Surya Aditya & Ibu Ratih Aditya",
  },
  bride: {
    mono: "R",
    nickName: "Rama",
    fullName: "Sinta Dewi, S.E.",
    parents: "Putri kedua dari Bapak Bambang Dewantoro & Ibu Sri Dewantoro",
  },
  event: {
    dateLine: "SABTU · 12 · 06 · 2027",
    targetIso: "2027-06-12T16:30:00+08:00",
    caption: "Sabtu, 12 Juni 2027 · Pantai Melasti, Bali",
    venueShort: "Pantai Melasti Bali",
    akadDay: "12",
    akadDate: "Sabtu, 12 Juni 2027",
    akadTime: "Pukul 16.30 – 17.30 WITA",
    akadPlace: "Melasti Beachfront, Pantai Melasti",
    akadAddress: "Jl. Pantai Melasti, Ungasan, Bali",
    resepsiDay: "12",
    resepsiDate: "Sabtu, 12 Juni 2027",
    resepsiTime: "Pukul 18.00 – 20.00 WITA",
    resepsiPlace: "Melasti Beachfront, Pantai Melasti",
    resepsiAddress: "Jl. Pantai Melasti, Ungasan, Bali",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai%20Melasti%20Bali",
  },
  stories: [
    {
        "year": "2022",
        "title": "Pertama Bertemu",
        "story": "Sebuah pertemuan sederhana yang tak direncanakan — Sinta dan Rama pulang membawa perasaan yang sama: ingin bertemu lagi."
    },
    {
        "year": "2024",
        "title": "Semakin Dekat",
        "story": "Dari obrolan ringan menjadi cerita panjang. Tawa, dukungan, dan doa membuat keduanya yakin pertemuan itu bukan kebetulan."
    },
    {
        "year": "2026",
        "title": "Lamaran",
        "story": "Di tempat favorit mereka, Sinta mengutarakan niat seriusnya. Dengan mata berkaca-kaca, Rama menjawab: i say yes."
    },
    {
        "year": "2027",
        "title": "Hari Bahagia",
        "story": "Kini mereka mengundangmu menjadi saksi babak terindah dari kisah ini di Pantai Melasti Bali."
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
        "message": "Selamat untuk Sinta & Rama! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Pantai Melasti Bali! 🎉"
    },
    {
        "name": "Sahabat Sinta & Rama",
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
