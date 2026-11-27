import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-98",
  "themeKey": "gen96",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Teal Tropis",
  "footLabel": "Desain 96 · Teal Tropis",
  "tagSubtitle": "Teal Tropis",
  "description": "Semangat tropis segar dan penuh energi untuk perayaan wisuda.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(242,88%,66%) 0%, hsl(210,82%,50%) 45%, hsl(178,66%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(242,88%,66%,0.35), transparent 60%), hsl(178,58%,28%)",
  "cssVars": {
    "--wbg": "hsl(178,66%,21%)",
    "--wsurface": "hsl(178,58%,28%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(242,70%,85%)",
    "--waccent": "hsl(242,88%,68%)",
    "--waccent2": "hsl(210,82%,58%)",
    "--wline": "hsla(242,88%,68%,0.38)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Teal Tropis untuk Yusuf Santoso, S.E.",
  "name": "Yusuf Santoso",
  "fullName": "Yusuf Santoso, S.E.",
  "deg": "Sarjana Ekonomi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Manajemen, Fakultas Ekonomi dan Bisnis, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Yusuf Santoso",
  "dayLabel": "Jumat",
  "dateBig": "13 Agustus 2027",
  "dateISO": "2027-08-13T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(210,82%,50%)",
    "hsl(242,88%,70%)",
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
