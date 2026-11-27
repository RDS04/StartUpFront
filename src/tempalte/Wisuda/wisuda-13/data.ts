import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-13",
  "themeKey": "gen11",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Mustard Klasik",
  "footLabel": "Desain 11 · Mustard Klasik",
  "tagSubtitle": "Mustard Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(48,58%,50%) 0%, hsl(48,58%,33%) 45%, hsl(48,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(48,80%,60%,0.32), transparent 60%), hsl(48,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(48,48%,20%)",
    "--wsurface": "hsl(48,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(48,45%,80%)",
    "--waccent": "hsl(48,75%,76%)",
    "--waccent2": "hsl(48,62%,58%)",
    "--wline": "hsla(48,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Mustard Klasik untuk Salma Puspita, S.Kom.",
  "name": "Salma Puspita",
  "fullName": "Salma Puspita, S.Kom.",
  "deg": "Sarjana Komputer - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Informatika, Fakultas Ilmu Komputer, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Salma Puspita",
  "dayLabel": "Sabtu",
  "dateBig": "10 Juli 2027",
  "dateISO": "2027-07-10T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(48,62%,46%)",
    "hsl(48,75%,86%)",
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
      "name": "Keluarga Besar Puspita",
      "att": "Hadir",
      "msg": "Selamat wisuda Salma! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Salma! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
