import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-24",
  "themeKey": "gen22",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Magenta Klasik",
  "footLabel": "Desain 22 · Magenta Klasik",
  "tagSubtitle": "Magenta Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(300,58%,50%) 0%, hsl(300,58%,33%) 45%, hsl(300,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(300,80%,60%,0.32), transparent 60%), hsl(300,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(300,48%,20%)",
    "--wsurface": "hsl(300,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(300,45%,80%)",
    "--waccent": "hsl(300,75%,76%)",
    "--waccent2": "hsl(300,62%,58%)",
    "--wline": "hsla(300,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Magenta Klasik untuk Bima Firmansyah, S.Psi.",
  "name": "Bima Firmansyah",
  "fullName": "Bima Firmansyah, S.Psi.",
  "deg": "Sarjana Psikologi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Psikologi, Fakultas Psikologi, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Bima Firmansyah",
  "dayLabel": "Jumat",
  "dateBig": "25 Juni 2027",
  "dateISO": "2027-06-25T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(300,62%,46%)",
    "hsl(300,75%,86%)",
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
