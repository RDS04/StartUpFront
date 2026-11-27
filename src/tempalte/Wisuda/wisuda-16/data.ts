import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-16",
  "themeKey": "gen14",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Emerald Klasik",
  "footLabel": "Desain 14 · Emerald Klasik",
  "tagSubtitle": "Emerald Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(140,58%,50%) 0%, hsl(140,58%,33%) 45%, hsl(140,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(140,80%,60%,0.32), transparent 60%), hsl(140,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(140,48%,20%)",
    "--wsurface": "hsl(140,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(140,45%,80%)",
    "--waccent": "hsl(140,75%,76%)",
    "--waccent2": "hsl(140,62%,58%)",
    "--wline": "hsla(140,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Emerald Klasik untuk Citra Firmansyah, S.H.",
  "name": "Citra Firmansyah",
  "fullName": "Citra Firmansyah, S.H.",
  "deg": "Sarjana Hukum - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Ilmu Hukum, Fakultas Hukum, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Citra Firmansyah",
  "dayLabel": "Selasa",
  "dateBig": "19 Oktober 2027",
  "dateISO": "2027-10-19T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(140,62%,46%)",
    "hsl(140,75%,86%)",
    "#ffffff"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "08.30 – 11.30 WIB",
      "place": "Convention Hall Samudra",
      "addr": "Jl. Pantai Indah No. 21, Semarang",
      "maps": "https://www.google.com/maps/search/?api=1&query=Semarang"
    },
    {
      "title": "Syukuran & Foto Bersama",
      "when": "12.00 – 15.00 WIB",
      "place": "Paviliun Convention Hall Samudra",
      "addr": "Jl. Pantai Indah No. 21, Semarang",
      "maps": "https://www.google.com/maps/search/?api=1&query=Semarang"
    }
  ],
  "wishes": [
    {
      "name": "Keluarga Besar Firmansyah",
      "att": "Hadir",
      "msg": "Selamat wisuda Citra! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Citra! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
