import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-23",
  "themeKey": "gen21",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Violet Klasik",
  "footLabel": "Desain 21 · Violet Klasik",
  "tagSubtitle": "Violet Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(268,58%,50%) 0%, hsl(268,58%,33%) 45%, hsl(268,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(268,80%,60%,0.32), transparent 60%), hsl(268,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(268,48%,20%)",
    "--wsurface": "hsl(268,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(268,45%,80%)",
    "--waccent": "hsl(268,75%,76%)",
    "--waccent2": "hsl(268,62%,58%)",
    "--wline": "hsla(268,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Violet Klasik untuk Yusuf Rahmawati, S.T.",
  "name": "Yusuf Rahmawati",
  "fullName": "Yusuf Rahmawati, S.T.",
  "deg": "Sarjana Teknik - Institut Teknologi Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Teknik Sipil, Fakultas Teknik, Institut Teknologi Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Yusuf Rahmawati",
  "dayLabel": "Sabtu",
  "dateBig": "22 Mei 2027",
  "dateISO": "2027-05-22T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(268,62%,46%)",
    "hsl(268,75%,86%)",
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
      "name": "Keluarga Besar Rahmawati",
      "att": "Hadir",
      "msg": "Selamat wisuda Yusuf! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Yusuf! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
