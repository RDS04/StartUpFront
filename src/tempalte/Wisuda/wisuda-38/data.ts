import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-38",
  "themeKey": "gen36",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Teal Modern",
  "footLabel": "Desain 36 · Teal Modern",
  "tagSubtitle": "Teal Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(220,92%,62%) 0%, hsl(178,88%,54%) 48%, hsl(178,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(220,92%,62%,0.35), transparent 60%), hsl(178,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(178,72%,23%)",
    "--wsurface": "hsl(178,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(178,60%,85%)",
    "--waccent": "hsl(220,92%,68%)",
    "--waccent2": "hsl(178,88%,60%)",
    "--wline": "hsla(220,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Teal Modern untuk Salma Santoso, S.E.",
  "name": "Salma Santoso",
  "fullName": "Salma Santoso, S.E.",
  "deg": "Sarjana Ekonomi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Manajemen, Fakultas Ekonomi dan Bisnis, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Salma Santoso",
  "dayLabel": "Jumat",
  "dateBig": "13 Agustus 2027",
  "dateISO": "2027-08-13T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(178,88%,54%)",
    "hsl(220,92%,66%)",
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
