import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-tigabelas",
  themeKey: "mono",
  label: "Minimal Mono",
  badge: "Minimal Mono",
  category: "modern",
  tagSubtitle: "Minimal Mono",
  description: "Hitam-putih tanpa ornamen, tipografi raksasa — brutalist chic untuk pasangan anti-ribet.",
  coverImg,
  coverFont: "'Montserrat',sans-serif",
  cssVars: {
    "--ibg": "#ffffff",
    "--ibg2": "#f0f0f0",
    "--isurface": "#ffffff",
    "--iink": "#111111",
    "--isoft": "#555555",
    "--iprimary": "#111111",
    "--ideep": "#000000",
    "--iaccent": "#111111",
    "--iline": "#d9d9d9"
},
  petalColors: ["#111111", "#9a9a9a", "#ffffff", "#555555"],
  features: {"countdown": true, "story": false, "amplop": false, "music": false},
  groom: {
    mono: "D",
    nickName: "Dio",
    fullName: "Dio Fernanda, S.Ds.",
    parents: "Putra pertama dari Bapak Ferry Fernanda & Ibu Lia Fernanda",
  },
  bride: {
    mono: "S",
    nickName: "Sari",
    fullName: "Sari Wulandari, S.I.Kom.",
    parents: "Putri pertama dari Bapak Andi Wulandar & Ibu Rosi Wulandar",
  },
  event: {
    dateLine: "SABTU · 12 · 12 · 2026",
    targetIso: "2026-12-12T10:00:00+07:00",
    caption: "Sabtu, 12 Desember 2026 · Dia.Lo.Gue Artspace, Jakarta",
    venueShort: "Dia.Lo.Gue Artspace Kemang Jakarta",
    akadDay: "12",
    akadDate: "Sabtu, 12 Desember 2026",
    akadTime: "Pukul 10.00 – 12.00 WIB",
    akadPlace: "Dia.Lo.Gue Artspace",
    akadAddress: "Jl. Kemang Selatan Raya No. 99, Jakarta",
    resepsiDay: "12",
    resepsiDate: "Sabtu, 12 Desember 2026",
    resepsiTime: "Pukul 13.00 – 15.00 WIB",
    resepsiPlace: "Dia.Lo.Gue Artspace",
    resepsiAddress: "Jl. Kemang Selatan Raya No. 99, Jakarta",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dia.Lo.Gue%20Artspace%20Kemang%20Jakarta",
  },
  stories: [],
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
        "message": "Selamat untuk Dio & Sari! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Dia.Lo.Gue Artspace Kemang Jakarta! 🎉"
    },
    {
        "name": "Sahabat Dio & Sari",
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
