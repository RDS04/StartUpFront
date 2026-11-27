import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-101",
  "themeKey": "gen99",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Biru Laut Tropis",
  "footLabel": "Desain 99 · Biru Laut Tropis",
  "tagSubtitle": "Biru Laut Tropis",
  "description": "Semangat tropis segar dan penuh energi untuk perayaan wisuda.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(286,88%,66%) 0%, hsl(254,82%,50%) 45%, hsl(222,66%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(286,88%,66%,0.35), transparent 60%), hsl(222,58%,28%)",
  "cssVars": {
    "--wbg": "hsl(222,66%,21%)",
    "--wsurface": "hsl(222,58%,28%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(286,70%,85%)",
    "--waccent": "hsl(286,88%,68%)",
    "--waccent2": "hsl(254,82%,58%)",
    "--wline": "hsla(286,88%,68%,0.38)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Biru Laut Tropis untuk Hana Puspita, S.T.",
  "name": "Hana Puspita",
  "fullName": "Hana Puspita, S.T.",
  "deg": "Sarjana Teknik - Institut Teknologi Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Teknik Sipil, Fakultas Teknik, Institut Teknologi Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Hana Puspita",
  "dayLabel": "Minggu",
  "dateBig": "22 November 2026",
  "dateISO": "2026-11-22T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(254,82%,50%)",
    "hsl(286,88%,70%)",
    "#ffffff"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "08.30 – 11.30 WIB",
      "place": "Convention Hall Samudra",
      "addr": "Jl. Pantai Indah No. 21, Semarang",
      "maps": "https://www.google.com/maps/search/?api=1&query=Semarang"
    },
    {
      "title": "Syukuran & Foto Bersama",
      "when": "12.00 – 15.00 WIB",
      "place": "Paviliun Convention Hall Samudra",
      "addr": "Jl. Pantai Indah No. 21, Semarang",
      "maps": "https://www.google.com/maps/search/?api=1&query=Semarang"
    }
  ],
  "wishes": [
    {
      "name": "Keluarga Besar Puspita",
      "att": "Hadir",
      "msg": "Selamat wisuda Hana! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Hana! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
