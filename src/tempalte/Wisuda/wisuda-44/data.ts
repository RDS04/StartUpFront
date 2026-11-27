import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-44",
  "themeKey": "gen42",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Magenta Modern",
  "footLabel": "Desain 42 · Magenta Modern",
  "tagSubtitle": "Magenta Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(342,92%,62%) 0%, hsl(300,88%,54%) 48%, hsl(300,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(342,92%,62%,0.35), transparent 60%), hsl(300,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(300,72%,23%)",
    "--wsurface": "hsl(300,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(300,60%,85%)",
    "--waccent": "hsl(342,92%,68%)",
    "--waccent2": "hsl(300,88%,60%)",
    "--wline": "hsla(342,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Magenta Modern untuk Lukman Firmansyah, S.E.",
  "name": "Lukman Firmansyah",
  "fullName": "Lukman Firmansyah, S.E.",
  "deg": "Sarjana Ekonomi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Manajemen, Fakultas Ekonomi dan Bisnis, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Lukman Firmansyah",
  "dayLabel": "Sabtu",
  "dateBig": "13 Februari 2027",
  "dateISO": "2027-02-13T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(300,88%,54%)",
    "hsl(342,92%,66%)",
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
      "name": "Keluarga Besar Firmansyah",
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
