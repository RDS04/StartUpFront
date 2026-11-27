import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-sembilanbelas",
  themeKey: "rose",
  label: "Rose Quartz",
  badge: "Rose Quartz",
  category: "elegan",
  tagSubtitle: "Rose Quartz",
  description: "Dusty rose dewasa dengan monogram lingkaran dan garis emas tipis — anggun tanpa berlebihan.",
  coverImg,
  coverFont: "'Playfair Display',serif",
  cssVars: {
    "--ibg": "#fdf2f2",
    "--ibg2": "#fbe3e3",
    "--isurface": "#ffffff",
    "--iink": "#5e2f35",
    "--isoft": "#9c6a70",
    "--iprimary": "#c4666e",
    "--ideep": "#8e3b44",
    "--iaccent": "#dfa0a5",
    "--iline": "#f0cdcd"
},
  petalColors: ["#f0c4c4", "#dfa0a5", "#ffffff", "#c4666e"],
  features: {"countdown": true, "story": false, "amplop": true, "music": false},
  groom: {
    mono: "R",
    nickName: "Rosa",
    fullName: "Arya Saputra, S.E.",
    parents: "Putra pertama dari Bapak Hadi Saputra & Ibu Mira Saputra",
  },
  bride: {
    mono: "A",
    nickName: "Arya",
    fullName: "Rosa Amelia, S.H.",
    parents: "Putri pertama dari Bapak David Amelia & Ibu Clara Amelia",
  },
  event: {
    dateLine: "SABTU · 20 · 02 · 2027",
    targetIso: "2027-02-20T11:00:00+07:00",
    caption: "Sabtu, 20 Februari 2027 · Shangri-La, Jakarta",
    venueShort: "Shangri-La Jakarta",
    akadDay: "20",
    akadDate: "Sabtu, 20 Februari 2027",
    akadTime: "Pukul 11.00 – 13.00 WIB",
    akadPlace: "Indonesia Room, Shangri-La Jakarta",
    akadAddress: "Jl. Jenderal Sudirman Kav. 1, Jakarta",
    resepsiDay: "20",
    resepsiDate: "Sabtu, 20 Februari 2027",
    resepsiTime: "Pukul 19.00 – 21.00 WIB",
    resepsiPlace: "Indonesia Room, Shangri-La Jakarta",
    resepsiAddress: "Jl. Jenderal Sudirman Kav. 1, Jakarta",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shangri-La%20Jakarta",
  },
  stories: [],
  banks: [
    {
        "bank": "BCA",
        "num": "7310 8835 55",
        "name": "a.n. Arya Saputra"
    },
    {
        "bank": "Mandiri",
        "num": "1370 0012 3555",
        "name": "a.n. Rosa Amelia"
    }
],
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
        "message": "Selamat untuk Rosa & Arya! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di Shangri-La Jakarta! 🎉"
    },
    {
        "name": "Sahabat Rosa & Arya",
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
