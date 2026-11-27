import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-29",
  "themeKey": "gen27",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Crimson Modern",
  "footLabel": "Desain 27 · Crimson Modern",
  "tagSubtitle": "Crimson Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(40,92%,62%) 0%, hsl(358,88%,54%) 48%, hsl(358,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(40,92%,62%,0.35), transparent 60%), hsl(358,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(358,72%,23%)",
    "--wsurface": "hsl(358,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(358,60%,85%)",
    "--waccent": "hsl(40,92%,68%)",
    "--waccent2": "hsl(358,88%,60%)",
    "--wline": "hsla(40,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Crimson Modern untuk Qori Puspita, S.T.",
  "name": "Qori Puspita",
  "fullName": "Qori Puspita, S.T.",
  "deg": "Sarjana Teknik - Institut Teknologi Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Teknik Sipil, Fakultas Teknik, Institut Teknologi Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Qori Puspita",
  "dayLabel": "Minggu",
  "dateBig": "22 November 2026",
  "dateISO": "2026-11-22T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(358,88%,54%)",
    "hsl(40,92%,66%)",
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
      "msg": "Selamat wisuda Qori! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Qori! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
