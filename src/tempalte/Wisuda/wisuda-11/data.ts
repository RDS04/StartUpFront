import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-11",
  "themeKey": "gen9",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Tangerine Klasik",
  "footLabel": "Desain 9 · Tangerine Klasik",
  "tagSubtitle": "Tangerine Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(26,58%,50%) 0%, hsl(26,58%,33%) 45%, hsl(26,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(26,80%,60%,0.32), transparent 60%), hsl(26,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(26,48%,20%)",
    "--wsurface": "hsl(26,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(26,45%,80%)",
    "--waccent": "hsl(26,75%,76%)",
    "--waccent2": "hsl(26,62%,58%)",
    "--wline": "hsla(26,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Tangerine Klasik untuk Maya Rahmawati, S.T.",
  "name": "Maya Rahmawati",
  "fullName": "Maya Rahmawati, S.T.",
  "deg": "Sarjana Teknik - Institut Teknologi Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Teknik Sipil, Fakultas Teknik, Institut Teknologi Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Maya Rahmawati",
  "dayLabel": "Sabtu",
  "dateBig": "22 Mei 2027",
  "dateISO": "2027-05-22T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(26,62%,46%)",
    "hsl(26,75%,86%)",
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
      "name": "Keluarga Besar Rahmawati",
      "att": "Hadir",
      "msg": "Selamat wisuda Maya! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Maya! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
