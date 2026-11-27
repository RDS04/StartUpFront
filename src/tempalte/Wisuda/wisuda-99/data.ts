import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-99",
  "themeKey": "gen97",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Turquoise Tropis",
  "footLabel": "Desain 97 · Turquoise Tropis",
  "tagSubtitle": "Turquoise Tropis",
  "description": "Semangat tropis segar dan penuh energi untuk perayaan wisuda.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(254,88%,66%) 0%, hsl(222,82%,50%) 45%, hsl(190,66%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(254,88%,66%,0.35), transparent 60%), hsl(190,58%,28%)",
  "cssVars": {
    "--wbg": "hsl(190,66%,21%)",
    "--wsurface": "hsl(190,58%,28%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(254,70%,85%)",
    "--waccent": "hsl(254,88%,68%)",
    "--waccent2": "hsl(222,82%,58%)",
    "--wline": "hsla(254,88%,68%,0.38)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Turquoise Tropis untuk Bima Rahmawati, S.Pd.",
  "name": "Bima Rahmawati",
  "fullName": "Bima Rahmawati, S.Pd.",
  "deg": "Sarjana Pendidikan - Universitas Negeri Yogyakarta",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Pendidikan Bahasa Inggris, Fakultas Bahasa dan Seni, Universitas Negeri Yogyakarta dengan predikat Cum Laude.",
  "family": "Keluarga Besar Bima Rahmawati",
  "dayLabel": "Kamis",
  "dateBig": "16 September 2027",
  "dateISO": "2027-09-16T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(222,82%,50%)",
    "hsl(254,88%,70%)",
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
      "msg": "Selamat wisuda Bima! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Bima! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
