import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-enambelas",
  themeKey: "vintage",
  label: "Vintage Classic",
  badge: "Vintage Classic",
  category: "elegan",
  tagSubtitle: "Vintage Classic",
  description: "Kertas antik sepia dan serif klasik — seperti surat cinta dari tahun 50-an.",
  coverImg,
  coverFont: "'Cormorant Garamond',serif",
  cssVars: {
    "--ibg": "#f5ecd7",
    "--ibg2": "#ecdfc0",
    "--isurface": "#fbf5e4",
    "--iink": "#4c3a22",
    "--isoft": "#857048",
    "--iprimary": "#8a6d3b",
    "--ideep": "#5d4520",
    "--iaccent": "#b08d4f",
    "--iline": "#d8c69a"
},
  petalColors: ["#d8c69a", "#b08d4f", "#fbf5e4", "#8a6d3b"],
  features: {"countdown": false, "story": true, "amplop": false, "music": false},
  groom: {
    mono: "D",
    nickName: "Darmadji",
    fullName: "Darmadji Prasodjo, S.H.",
    parents: "Putra kedua dari Bapak Soedarmadji (Alm.) & Ibu R.A. Sri Prasodjo",
  },
  bride: {
    mono: "L",
    nickName: "Larasati",
    fullName: "Larasati Ningrum, S.S.",
    parents: "Putri pertama dari Bapak R. Bambang Ningrat & Ibu R.A. Dewi Ningrat",
  },
  event: {
    dateLine: "SABTU · 18 · 09 · 2027",
    targetIso: "2027-09-18T10:00:00+07:00",
    caption: "Sabtu, 18 September 2027 · Gedung Arsip Nasional, Jakarta",
    venueShort: "Gedung Arsip Nasional Jakarta",
    akadDay: "18",
    akadDate: "Sabtu, 18 September 2027",
    akadTime: "Pukul 10.00 – 12.00 WIB",
    akadPlace: "Gedung Arsip Nasional RI",
    akadAddress: "Jl. Ampera Raya No. 23, Jakarta Selatan",
    resepsiDay: "18",
    resepsiDate: "Sabtu, 18 September 2027",
    resepsiTime: "Pukul 13.00 – 15.00 WIB",
    resepsiPlace: "Gedung Arsip Nasional RI",
    resepsiAddress: "Jl. Ampera Raya No. 23, Jakarta Selatan",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gedung%20Arsip%20Nasional%20Jakarta",
  },
  stories: [
    {
        "year": "2022",
        "title": "Pertama Bertemu",
        "story": "Sebuah pertemuan sederhana yang tak direncanakan — Darmadji dan Larasati pulang membawa perasaan yang sama: ingin bertemu lagi."
    },
    {
        "year": "2024",
        "title": "Semakin Dekat",
        "story": "Dari obrolan ringan menjadi cerita panjang. Tawa, dukungan, dan doa membuat keduanya yakin pertemuan itu bukan kebetulan."
    },
    {
        "year": "2026",
        "title": "Lamaran",
        "story": "Di tempat favorit mereka, Darmadji mengutarakan niat seriusnya. Dengan mata berkaca-kaca, Larasati menjawab: i say yes."
    },
    {
        "year": "2027",
        "title": "Hari Bahagia",
        "story": "Kini mereka mengundangmu menjadi saksi babak terindah dari kisah ini di Gedung Arsip Nasional Jakarta."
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
        "message": "Selamat untuk Darmadji & Larasati! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Gedung Arsip Nasional Jakarta! 🎉"
    },
    {
        "name": "Sahabat Darmadji & Larasati",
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
