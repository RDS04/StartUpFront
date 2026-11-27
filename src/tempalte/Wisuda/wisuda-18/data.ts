import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-18",
  "themeKey": "gen16",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Teal Klasik",
  "footLabel": "Desain 16 · Teal Klasik",
  "tagSubtitle": "Teal Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(178,58%,50%) 0%, hsl(178,58%,33%) 45%, hsl(178,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(178,80%,60%,0.32), transparent 60%), hsl(178,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(178,48%,20%)",
    "--wsurface": "hsl(178,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(178,45%,80%)",
    "--waccent": "hsl(178,75%,76%)",
    "--waccent2": "hsl(178,62%,58%)",
    "--wline": "hsla(178,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Teal Klasik untuk Ilham Santoso, S.Psi.",
  "name": "Ilham Santoso",
  "fullName": "Ilham Santoso, S.Psi.",
  "deg": "Sarjana Psikologi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Psikologi, Fakultas Psikologi, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Ilham Santoso",
  "dayLabel": "Jumat",
  "dateBig": "25 Desember 2026",
  "dateISO": "2026-12-25T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(178,62%,46%)",
    "hsl(178,75%,86%)",
    "#ffffff"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "08.30 – 11.30 WIB",
      "place": "Grand Ballroom Hotel Cendekia",
      "addr": "Jl. Merdeka No. 88, Bandung",
      "maps": "https://www.google.com/maps/search/?api=1&query=Bandung"
    },
    {
      "title": "Syukuran & Foto Bersama",
      "when": "12.00 – 15.00 WIB",
      "place": "Paviliun Grand Ballroom Hotel Cendekia",
      "addr": "Jl. Merdeka No. 88, Bandung",
      "maps": "https://www.google.com/maps/search/?api=1&query=Bandung"
    }
  ],
  "wishes": [
    {
      "name": "Keluarga Besar Santoso",
      "att": "Hadir",
      "msg": "Selamat wisuda Ilham! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Ilham! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
