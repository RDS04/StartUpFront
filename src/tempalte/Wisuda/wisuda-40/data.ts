import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-40",
  "themeKey": "gen38",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Sky Modern",
  "footLabel": "Desain 38 · Sky Modern",
  "tagSubtitle": "Sky Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(247,92%,62%) 0%, hsl(205,88%,54%) 48%, hsl(205,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(247,92%,62%,0.35), transparent 60%), hsl(205,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(205,72%,23%)",
    "--wsurface": "hsl(205,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(205,60%,85%)",
    "--waccent": "hsl(247,92%,68%)",
    "--waccent2": "hsl(205,88%,60%)",
    "--wline": "hsla(247,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Sky Modern untuk Zaki Firmansyah, S.H.",
  "name": "Zaki Firmansyah",
  "fullName": "Zaki Firmansyah, S.H.",
  "deg": "Sarjana Hukum - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Ilmu Hukum, Fakultas Hukum, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Zaki Firmansyah",
  "dayLabel": "Selasa",
  "dateBig": "19 Oktober 2027",
  "dateISO": "2027-10-19T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(205,88%,54%)",
    "hsl(247,92%,66%)",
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
      "name": "Keluarga Besar Firmansyah",
      "att": "Hadir",
      "msg": "Selamat wisuda Zaki! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Zaki! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
