import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-10",
  "themeKey": "gen8",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Terracotta Klasik",
  "footLabel": "Desain 8 · Terracotta Klasik",
  "tagSubtitle": "Terracotta Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(14,58%,50%) 0%, hsl(14,58%,33%) 45%, hsl(14,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(14,80%,60%,0.32), transparent 60%), hsl(14,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(14,48%,20%)",
    "--wsurface": "hsl(14,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(14,45%,80%)",
    "--waccent": "hsl(14,75%,76%)",
    "--waccent2": "hsl(14,62%,58%)",
    "--wline": "hsla(14,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Terracotta Klasik untuk Jihan Santoso, S.H.",
  "name": "Jihan Santoso",
  "fullName": "Jihan Santoso, S.H.",
  "deg": "Sarjana Hukum - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Ilmu Hukum, Fakultas Hukum, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Jihan Santoso",
  "dayLabel": "Senin",
  "dateBig": "19 April 2027",
  "dateISO": "2027-04-19T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(14,62%,46%)",
    "hsl(14,75%,86%)",
    "#ffffff"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "08.30 – 11.30 WIB",
      "place": "Balai Sidang Universitas Nusantara",
      "addr": "Jl. Kampus Raya No. 5, Surabaya",
      "maps": "https://www.google.com/maps/search/?api=1&query=Surabaya"
    },
    {
      "title": "Syukuran & Foto Bersama",
      "when": "12.00 – 15.00 WIB",
      "place": "Paviliun Balai Sidang Universitas Nusantara",
      "addr": "Jl. Kampus Raya No. 5, Surabaya",
      "maps": "https://www.google.com/maps/search/?api=1&query=Surabaya"
    }
  ],
  "wishes": [
    {
      "name": "Keluarga Besar Santoso",
      "att": "Hadir",
      "msg": "Selamat wisuda Jihan! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Jihan! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
