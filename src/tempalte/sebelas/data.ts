import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-sebelas",
  themeKey: "lavender",
  label: "Lavender Dream",
  badge: "Lavender Dream",
  category: "alam",
  tagSubtitle: "Lavender Dream",
  description: "Ungu pastel dreamy dengan gradasi lembut — seperti sore hari di ladang lavender.",
  coverImg,
  coverFont: "'Dancing Script',cursive",
  cssVars: {
    "--ibg": "#f6f2ff",
    "--ibg2": "#ece4fb",
    "--isurface": "#ffffff",
    "--iink": "#43265e",
    "--isoft": "#7d639b",
    "--iprimary": "#8b5cc7",
    "--ideep": "#5f3791",
    "--iaccent": "#c9a7eb",
    "--iline": "#ddd0f2"
},
  petalColors: ["#ddd0f7", "#c9a7eb", "#ffffff", "#8b5cc7"],
  features: {"countdown": false, "story": true, "amplop": false, "music": false},
  groom: {
    mono: "L",
    nickName: "Lila",
    fullName: "Arka Nararya, S.Sn.",
    parents: "Putra kedua dari Bapak Dedi Nararya & Ibu Tania Nararya",
  },
  bride: {
    mono: "A",
    nickName: "Arka",
    fullName: "Lila Anggraini, S.E.",
    parents: "Putri pertama dari Bapak Rian Anggara & Ibu Maya Anggara",
  },
  event: {
    dateLine: "MINGGU · 30 · 05 · 2027",
    targetIso: "2027-05-30T15:00:00+07:00",
    caption: "Minggu, 30 Mei 2027 · Taman Kajoe, Jakarta",
    venueShort: "Taman Kajoe Jakarta",
    akadDay: "30",
    akadDate: "Minggu, 30 Mei 2027",
    akadTime: "Pukul 15.00 – 16.30 WIB",
    akadPlace: "The Garden, Taman Kajoe",
    akadAddress: "Jl. Melati No. 18, Ampera, Jakarta Selatan",
    resepsiDay: "30",
    resepsiDate: "Minggu, 30 Mei 2027",
    resepsiTime: "Pukul 17.00 – 19.00 WIB",
    resepsiPlace: "The Garden, Taman Kajoe",
    resepsiAddress: "Jl. Melati No. 18, Ampera, Jakarta Selatan",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Taman%20Kajoe%20Jakarta",
  },
  stories: [
    {
        "year": "2022",
        "title": "Pertama Bertemu",
        "story": "Sebuah pertemuan sederhana yang tak direncanakan — Lila dan Arka pulang membawa perasaan yang sama: ingin bertemu lagi."
    },
    {
        "year": "2024",
        "title": "Semakin Dekat",
        "story": "Dari obrolan ringan menjadi cerita panjang. Tawa, dukungan, dan doa membuat keduanya yakin pertemuan itu bukan kebetulan."
    },
    {
        "year": "2026",
        "title": "Lamaran",
        "story": "Di tempat favorit mereka, Lila mengutarakan niat seriusnya. Dengan mata berkaca-kaca, Arka menjawab: i say yes."
    },
    {
        "year": "2027",
        "title": "Hari Bahagia",
        "story": "Kini mereka mengundangmu menjadi saksi babak terindah dari kisah ini di Taman Kajoe Jakarta."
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
        "message": "Selamat untuk Lila & Arka! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Taman Kajoe Jakarta! 🎉"
    },
    {
        "name": "Sahabat Lila & Arka",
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
