import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-14",
  "themeKey": "gen12",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Chartreuse Klasik",
  "footLabel": "Desain 12 · Chartreuse Klasik",
  "tagSubtitle": "Chartreuse Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(72,58%,50%) 0%, hsl(72,58%,33%) 45%, hsl(72,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(72,80%,60%,0.32), transparent 60%), hsl(72,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(72,48%,20%)",
    "--wsurface": "hsl(72,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(72,45%,80%)",
    "--waccent": "hsl(72,75%,76%)",
    "--waccent2": "hsl(72,62%,58%)",
    "--wline": "hsla(72,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Chartreuse Klasik untuk Vina Santoso, S.E.",
  "name": "Vina Santoso",
  "fullName": "Vina Santoso, S.E.",
  "deg": "Sarjana Ekonomi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Manajemen, Fakultas Ekonomi dan Bisnis, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Vina Santoso",
  "dayLabel": "Jumat",
  "dateBig": "13 Agustus 2027",
  "dateISO": "2027-08-13T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(72,62%,46%)",
    "hsl(72,75%,86%)",
    "#ffffff"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "08.30 – 11.30 WIB",
      "place": "Auditorium Kampus Cendekia",
      "addr": "Jl. Cendekia Raya No. 10, Yogyakarta",
      "maps": "https://www.google.com/maps/search/?api=1&query=Yogyakarta"
    },
    {
      "title": "Syukuran & Foto Bersama",
      "when": "12.00 – 15.00 WIB",
      "place": "Paviliun Auditorium Kampus Cendekia",
      "addr": "Jl. Cendekia Raya No. 10, Yogyakarta",
      "maps": "https://www.google.com/maps/search/?api=1&query=Yogyakarta"
    }
  ],
  "wishes": [
    {
      "name": "Keluarga Besar Santoso",
      "att": "Hadir",
      "msg": "Selamat wisuda Vina! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Vina! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
