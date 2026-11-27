import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-100",
  "themeKey": "gen98",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Sky Tropis",
  "footLabel": "Desain 98 · Sky Tropis",
  "tagSubtitle": "Sky Tropis",
  "description": "Semangat tropis segar dan penuh energi untuk perayaan wisuda.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(269,88%,66%) 0%, hsl(237,82%,50%) 45%, hsl(205,66%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(269,88%,66%,0.35), transparent 60%), hsl(205,58%,28%)",
  "cssVars": {
    "--wbg": "hsl(205,66%,21%)",
    "--wsurface": "hsl(205,58%,28%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(269,70%,85%)",
    "--waccent": "hsl(269,88%,68%)",
    "--waccent2": "hsl(237,82%,58%)",
    "--wline": "hsla(269,88%,68%,0.38)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Sky Tropis untuk Eko Firmansyah, S.H.",
  "name": "Eko Firmansyah",
  "fullName": "Eko Firmansyah, S.H.",
  "deg": "Sarjana Hukum - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Ilmu Hukum, Fakultas Hukum, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Eko Firmansyah",
  "dayLabel": "Selasa",
  "dateBig": "19 Oktober 2027",
  "dateISO": "2027-10-19T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(237,82%,50%)",
    "hsl(269,88%,70%)",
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
      "msg": "Selamat wisuda Eko! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Eko! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
