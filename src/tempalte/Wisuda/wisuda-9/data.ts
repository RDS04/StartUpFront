import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-9",
  "themeKey": "gen7",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Crimson Klasik",
  "footLabel": "Desain 7 · Crimson Klasik",
  "tagSubtitle": "Crimson Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(358,58%,50%) 0%, hsl(358,58%,33%) 45%, hsl(358,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(358,80%,60%,0.32), transparent 60%), hsl(358,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(358,48%,20%)",
    "--wsurface": "hsl(358,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(358,45%,80%)",
    "--waccent": "hsl(358,75%,76%)",
    "--waccent2": "hsl(358,62%,58%)",
    "--wline": "hsla(358,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Crimson Klasik untuk Galih Puspita, S.Pd.",
  "name": "Galih Puspita",
  "fullName": "Galih Puspita, S.Pd.",
  "deg": "Sarjana Pendidikan - Universitas Negeri Yogyakarta",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Pendidikan Bahasa Inggris, Fakultas Bahasa dan Seni, Universitas Negeri Yogyakarta dengan predikat Cum Laude.",
  "family": "Keluarga Besar Galih Puspita",
  "dayLabel": "Selasa",
  "dateBig": "16 Maret 2027",
  "dateISO": "2027-03-16T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(358,62%,46%)",
    "hsl(358,75%,86%)",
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
      "name": "Keluarga Besar Puspita",
      "att": "Hadir",
      "msg": "Selamat wisuda Galih! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Galih! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
