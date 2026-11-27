import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-22",
  "themeKey": "gen20",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Indigo Klasik",
  "footLabel": "Desain 20 · Indigo Klasik",
  "tagSubtitle": "Indigo Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(245,58%,50%) 0%, hsl(245,58%,33%) 45%, hsl(245,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(245,80%,60%,0.32), transparent 60%), hsl(245,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(245,48%,20%)",
    "--wsurface": "hsl(245,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(245,45%,80%)",
    "--waccent": "hsl(245,75%,76%)",
    "--waccent2": "hsl(245,62%,58%)",
    "--wline": "hsla(245,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Indigo Klasik untuk Umar Santoso, S.H.",
  "name": "Umar Santoso",
  "fullName": "Umar Santoso, S.H.",
  "deg": "Sarjana Hukum - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Ilmu Hukum, Fakultas Hukum, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Umar Santoso",
  "dayLabel": "Senin",
  "dateBig": "19 April 2027",
  "dateISO": "2027-04-19T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(245,62%,46%)",
    "hsl(245,75%,86%)",
    "#ffffff"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "08.30 – 11.30 WIB",
      "place": "Aula Serbaguna Universitas Nusantara",
      "addr": "Jl. Pendidikan Raya No. 1, Jakarta",
      "maps": "https://www.google.com/maps/search/?api=1&query=Universitas+Nusantara+Jakarta"
    },
    {
      "title": "Syukuran & Foto Bersama",
      "when": "12.00 – 15.00 WIB",
      "place": "Paviliun Aula Serbaguna Universitas Nusantara",
      "addr": "Jl. Pendidikan Raya No. 1, Jakarta",
      "maps": "https://www.google.com/maps/search/?api=1&query=Universitas+Nusantara+Jakarta"
    }
  ],
  "wishes": [
    {
      "name": "Keluarga Besar Santoso",
      "att": "Hadir",
      "msg": "Selamat wisuda Umar! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Umar! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
