import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-21",
  "themeKey": "gen19",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Biru Laut Klasik",
  "footLabel": "Desain 19 · Biru Laut Klasik",
  "tagSubtitle": "Biru Laut Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(222,58%,50%) 0%, hsl(222,58%,33%) 45%, hsl(222,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(222,80%,60%,0.32), transparent 60%), hsl(222,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(222,48%,20%)",
    "--wsurface": "hsl(222,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(222,45%,80%)",
    "--waccent": "hsl(222,75%,76%)",
    "--waccent2": "hsl(222,62%,58%)",
    "--wline": "hsla(222,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Biru Laut Klasik untuk Rangga Puspita, S.Pd.",
  "name": "Rangga Puspita",
  "fullName": "Rangga Puspita, S.Pd.",
  "deg": "Sarjana Pendidikan - Universitas Negeri Yogyakarta",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Pendidikan Bahasa Inggris, Fakultas Bahasa dan Seni, Universitas Negeri Yogyakarta dengan predikat Cum Laude.",
  "family": "Keluarga Besar Rangga Puspita",
  "dayLabel": "Selasa",
  "dateBig": "16 Maret 2027",
  "dateISO": "2027-03-16T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(222,62%,46%)",
    "hsl(222,75%,86%)",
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
      "name": "Keluarga Besar Puspita",
      "att": "Hadir",
      "msg": "Selamat wisuda Rangga! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Rangga! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
