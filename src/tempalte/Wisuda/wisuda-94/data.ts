import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-94",
  "themeKey": "gen92",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Chartreuse Tropis",
  "footLabel": "Desain 92 · Chartreuse Tropis",
  "tagSubtitle": "Chartreuse Tropis",
  "description": "Semangat tropis segar dan penuh energi untuk perayaan wisuda.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(136,88%,66%) 0%, hsl(104,82%,50%) 45%, hsl(72,66%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(136,88%,66%,0.35), transparent 60%), hsl(72,58%,28%)",
  "cssVars": {
    "--wbg": "hsl(72,66%,21%)",
    "--wsurface": "hsl(72,58%,28%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(136,70%,85%)",
    "--waccent": "hsl(136,88%,68%)",
    "--waccent2": "hsl(104,82%,58%)",
    "--wline": "hsla(136,88%,68%,0.38)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Chartreuse Tropis untuk Lukman Santoso, S.H.",
  "name": "Lukman Santoso",
  "fullName": "Lukman Santoso, S.H.",
  "deg": "Sarjana Hukum - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Ilmu Hukum, Fakultas Hukum, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Lukman Santoso",
  "dayLabel": "Senin",
  "dateBig": "19 April 2027",
  "dateISO": "2027-04-19T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(104,82%,50%)",
    "hsl(136,88%,70%)",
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
      "msg": "Selamat wisuda Lukman! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Lukman! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
