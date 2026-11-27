import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-36",
  "themeKey": "gen34",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Emerald Modern",
  "footLabel": "Desain 34 · Emerald Modern",
  "tagSubtitle": "Emerald Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(182,92%,62%) 0%, hsl(140,88%,54%) 48%, hsl(140,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(182,92%,62%,0.35), transparent 60%), hsl(140,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(140,72%,23%)",
    "--wsurface": "hsl(140,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(140,60%,85%)",
    "--waccent": "hsl(182,92%,68%)",
    "--waccent2": "hsl(140,88%,60%)",
    "--wline": "hsla(182,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Emerald Modern untuk Maya Firmansyah, S.Psi.",
  "name": "Maya Firmansyah",
  "fullName": "Maya Firmansyah, S.Psi.",
  "deg": "Sarjana Psikologi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Psikologi, Fakultas Psikologi, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Maya Firmansyah",
  "dayLabel": "Jumat",
  "dateBig": "25 Juni 2027",
  "dateISO": "2027-06-25T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(140,88%,54%)",
    "hsl(182,92%,66%)",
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
      "msg": "Selamat wisuda Maya! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Maya! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
