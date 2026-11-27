import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-19",
  "themeKey": "gen17",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Turquoise Klasik",
  "footLabel": "Desain 17 · Turquoise Klasik",
  "tagSubtitle": "Turquoise Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(190,58%,50%) 0%, hsl(190,58%,33%) 45%, hsl(190,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(190,80%,60%,0.32), transparent 60%), hsl(190,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(190,48%,20%)",
    "--wsurface": "hsl(190,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(190,45%,80%)",
    "--waccent": "hsl(190,75%,76%)",
    "--waccent2": "hsl(190,62%,58%)",
    "--wline": "hsla(190,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Turquoise Klasik untuk Lukman Rahmawati, S.Kom.",
  "name": "Lukman Rahmawati",
  "fullName": "Lukman Rahmawati, S.Kom.",
  "deg": "Sarjana Komputer - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Informatika, Fakultas Ilmu Komputer, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Lukman Rahmawati",
  "dayLabel": "Minggu",
  "dateBig": "10 Januari 2027",
  "dateISO": "2027-01-10T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(190,62%,46%)",
    "hsl(190,75%,86%)",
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
      "name": "Keluarga Besar Rahmawati",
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
