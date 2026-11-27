import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-96",
  "themeKey": "gen94",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Emerald Tropis",
  "footLabel": "Desain 94 · Emerald Tropis",
  "tagSubtitle": "Emerald Tropis",
  "description": "Semangat tropis segar dan penuh energi untuk perayaan wisuda.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(204,88%,66%) 0%, hsl(172,82%,50%) 45%, hsl(140,66%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(204,88%,66%,0.35), transparent 60%), hsl(140,58%,28%)",
  "cssVars": {
    "--wbg": "hsl(140,66%,21%)",
    "--wsurface": "hsl(140,58%,28%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(204,70%,85%)",
    "--waccent": "hsl(204,88%,68%)",
    "--waccent2": "hsl(172,82%,58%)",
    "--wline": "hsla(204,88%,68%,0.38)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Emerald Tropis untuk Rangga Firmansyah, S.Psi.",
  "name": "Rangga Firmansyah",
  "fullName": "Rangga Firmansyah, S.Psi.",
  "deg": "Sarjana Psikologi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Psikologi, Fakultas Psikologi, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Rangga Firmansyah",
  "dayLabel": "Jumat",
  "dateBig": "25 Juni 2027",
  "dateISO": "2027-06-25T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(172,82%,50%)",
    "hsl(204,88%,70%)",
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
      "name": "Keluarga Besar Firmansyah",
      "att": "Hadir",
      "msg": "Selamat wisuda Rangga! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Rangga! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
