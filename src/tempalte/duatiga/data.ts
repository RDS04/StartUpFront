import coverImg from './image.webp';
import type { ThemedTemplateConfig } from '../shared/types';

export const TEMPLATE_CONFIG: ThemedTemplateConfig = {
  id: "template-duatiga",
  themeKey: "bold",
  label: "Modern Bold Pop",
  badge: "Modern Bold",
  category: "modern",
  tagSubtitle: "Modern Bold Pop",
  description: "Merah menyala dan teks raksasa ala poster festival — anti-mainstream dan penuh energi.",
  coverImg,
  coverFont: "'Montserrat',sans-serif",
  cssVars: {
    "--ibg": "#ffffff",
    "--ibg2": "#ffe9e9",
    "--isurface": "#ffffff",
    "--iink": "#1a0505",
    "--isoft": "#6b4a4a",
    "--iprimary": "#dc2626",
    "--ideep": "#991b1b",
    "--iaccent": "#111111",
    "--iline": "#f3c1c1"
},
  petalColors: ["#fca5a5", "#dc2626", "#ffffff", "#111111"],
  features: {"countdown": true, "story": false, "amplop": false, "music": false},
  groom: {
    mono: "R",
    nickName: "Reza",
    fullName: "Reza Firmansyah, S.I.Kom.",
    parents: "Putra pertama dari Bapak Dedi Firmansyah & Ibu Rina Firmansyah",
  },
  bride: {
    mono: "T",
    nickName: "Tari",
    fullName: "Tari Lestari, S.Ds.",
    parents: "Putri kedua dari Bapak Agus Lestari & Ibu Dewi Lestari",
  },
  event: {
    dateLine: "SABTU · 09 · 10 · 2027",
    targetIso: "2027-10-09T16:00:00+07:00",
    caption: "Sabtu, 9 Oktober 2027 · M Bloc Space, Jakarta",
    venueShort: "M Bloc Space Jakarta",
    akadDay: "9",
    akadDate: "Sabtu, 9 Oktober 2027",
    akadTime: "Pukul 16.00 – 17.30 WIB",
    akadPlace: "M Bloc Space",
    akadAddress: "Jl. Panglima Polim, Jakarta Selatan",
    resepsiDay: "9",
    resepsiDate: "Sabtu, 9 Oktober 2027",
    resepsiTime: "Pukul 19.00 – 21.00 WIB",
    resepsiPlace: "M Bloc Space",
    resepsiAddress: "Jl. Panglima Polim, Jakarta Selatan",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=M%20Bloc%20Space%20Jakarta",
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
        "message": "Selamat untuk Reza & Tari! Semoga lancar sampai hari H dan menjadi keluarga yang penuh berkah. Kami hadir — sampai jumpa di M Bloc Space Jakarta! 🎉"
    },
    {
        "name": "Sahabat Reza & Tari",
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
