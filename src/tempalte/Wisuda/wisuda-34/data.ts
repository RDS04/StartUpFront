import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-34",
  "themeKey": "gen32",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Chartreuse Modern",
  "footLabel": "Desain 32 · Chartreuse Modern",
  "tagSubtitle": "Chartreuse Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(114,92%,62%) 0%, hsl(72,88%,54%) 48%, hsl(72,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(114,92%,62%,0.35), transparent 60%), hsl(72,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(72,72%,23%)",
    "--wsurface": "hsl(72,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(72,60%,85%)",
    "--waccent": "hsl(114,92%,68%)",
    "--waccent2": "hsl(72,88%,60%)",
    "--wline": "hsla(114,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Chartreuse Modern untuk Galih Santoso, S.H.",
  "name": "Galih Santoso",
  "fullName": "Galih Santoso, S.H.",
  "deg": "Sarjana Hukum - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Ilmu Hukum, Fakultas Hukum, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Galih Santoso",
  "dayLabel": "Senin",
  "dateBig": "19 April 2027",
  "dateISO": "2027-04-19T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(72,88%,54%)",
    "hsl(114,92%,66%)",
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
      "name": "Keluarga Besar Santoso",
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
