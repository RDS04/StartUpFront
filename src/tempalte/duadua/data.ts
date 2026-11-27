import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-duadua",
  themeKey: "javanese",
  label: "Javanese Heritage",
  badge: "Jawa Heritage",
  category: "budaya",
  tagSubtitle: "Javanese Heritage",
  description: "Batik sogan dan prosesi panggih di pendopo joglo — adat Jawa yang agung dan sakral.",
  coverImg,
  coverFont: "'Playfair Display',serif",
  cssVars: {
    "--ibg": "#2b1a0e",
    "--ibg2": "#38220f",
    "--isurface": "#3f2812",
    "--iink": "#f7e8cf",
    "--isoft": "#cbb28a",
    "--iprimary": "#c08a3e",
    "--ideep": "#b07f2e",
    "--iaccent": "#e0aa4e",
    "--iline": "#5a3d1e"
},
  petalColors: ["#e0aa4e", "#cbb28a", "#f7e8cf", "#c08a3e"],
  features: {"countdown": false, "story": true, "amplop": false, "music": false},
  groom: {
    mono: "B",
    nickName: "Bimo",
    fullName: "Bimo Aji Nugroho, S.T.",
    parents: "Putra kedua dari Bapak R. Nugroho & Ibu R.A. Sri Nugroho",
  },
  bride: {
    mono: "S",
    nickName: "Sekar",
    fullName: "Sekar Ayu Kinasih, S.E.",
    parents: "Putri pertama dari Bapak R. Harjo Kinasih & Ibu R.A. Ratna Kinasih",
  },
  event: {
    dateLine: "SABTU · 28 · 08 · 2027",
    targetIso: "2027-08-28T08:00:00+07:00",
    caption: "Sabtu, 28 Agustus 2027 · Pendopo Joglo, Yogyakarta",
    venueShort: "Pendopo Joglo Yogyakarta",
    akadDay: "28",
    akadDate: "Sabtu, 28 Agustus 2027",
    akadTime: "Pukul 08.00 – 10.00 WIB",
    akadPlace: "Pendopo Agung Joglo",
    akadAddress: "Jl. Malioboro, Yogyakarta",
    resepsiDay: "28",
    resepsiDate: "Sabtu, 28 Agustus 2027",
    resepsiTime: "Pukul 11.00 – 13.00 WIB",
    resepsiPlace: "Pendopo Agung Joglo",
    resepsiAddress: "Jl. Malioboro, Yogyakarta",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pendopo%20Joglo%20Yogyakarta",
  },
  stories: [
    {
        "year": "2022",
        "title": "Pertama Bertemu",
        "story": "Sebuah pertemuan sederhana yang tak direncanakan — Bimo dan Sekar pulang membawa perasaan yang sama: ingin bertemu lagi."
    },
    {
        "year": "2024",
        "title": "Semakin Dekat",
        "story": "Dari obrolan ringan menjadi cerita panjang. Tawa, dukungan, dan doa membuat keduanya yakin pertemuan itu bukan kebetulan."
    },
    {
        "year": "2026",
        "title": "Lamaran",
        "story": "Di tempat favorit mereka, Bimo mengutarakan niat seriusnya. Dengan mata berkaca-kaca, Sekar menjawab: i say yes."
    },
    {
        "year": "2027",
        "title": "Hari Bahagia",
        "story": "Kini mereka mengundangmu menjadi saksi babak terindah dari kisah ini di Pendopo Joglo Yogyakarta."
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
        "message": "Selamat untuk Bimo & Sekar! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Pendopo Joglo Yogyakarta! 🎉"
    },
    {
        "name": "Sahabat Bimo & Sekar",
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
