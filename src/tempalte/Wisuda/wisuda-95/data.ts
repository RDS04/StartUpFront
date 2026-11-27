import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-95",
  "themeKey": "gen93",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Olive Tropis",
  "footLabel": "Desain 93 · Olive Tropis",
  "tagSubtitle": "Olive Tropis",
  "description": "Semangat tropis segar dan penuh energi untuk perayaan wisuda.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(148,88%,66%) 0%, hsl(116,82%,50%) 45%, hsl(84,66%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(148,88%,66%,0.35), transparent 60%), hsl(84,58%,28%)",
  "cssVars": {
    "--wbg": "hsl(84,66%,21%)",
    "--wsurface": "hsl(84,58%,28%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(148,70%,85%)",
    "--waccent": "hsl(148,88%,68%)",
    "--waccent2": "hsl(116,82%,58%)",
    "--wline": "hsla(148,88%,68%,0.38)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Olive Tropis untuk Olivia Rahmawati, S.T.",
  "name": "Olivia Rahmawati",
  "fullName": "Olivia Rahmawati, S.T.",
  "deg": "Sarjana Teknik - Institut Teknologi Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Teknik Sipil, Fakultas Teknik, Institut Teknologi Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Olivia Rahmawati",
  "dayLabel": "Sabtu",
  "dateBig": "22 Mei 2027",
  "dateISO": "2027-05-22T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(116,82%,50%)",
    "hsl(148,88%,70%)",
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
      "name": "Keluarga Besar Rahmawati",
      "att": "Hadir",
      "msg": "Selamat wisuda Olivia! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Olivia! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
