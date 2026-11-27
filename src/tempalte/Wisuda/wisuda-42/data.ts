import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-42",
  "themeKey": "gen40",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Indigo Modern",
  "footLabel": "Desain 40 · Indigo Modern",
  "tagSubtitle": "Indigo Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(287,92%,62%) 0%, hsl(245,88%,54%) 48%, hsl(245,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(287,92%,62%,0.35), transparent 60%), hsl(245,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(245,72%,23%)",
    "--wsurface": "hsl(245,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(245,60%,85%)",
    "--waccent": "hsl(287,92%,68%)",
    "--waccent2": "hsl(245,88%,60%)",
    "--wline": "hsla(287,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Indigo Modern untuk Farah Santoso, S.Psi.",
  "name": "Farah Santoso",
  "fullName": "Farah Santoso, S.Psi.",
  "deg": "Sarjana Psikologi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Psikologi, Fakultas Psikologi, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Farah Santoso",
  "dayLabel": "Jumat",
  "dateBig": "25 Desember 2026",
  "dateISO": "2026-12-25T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(245,88%,54%)",
    "hsl(287,92%,66%)",
    "#ffffff"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "08.30 – 11.30 WIB",
      "place": "Aula Serbaguna Universitas Nusantara",
      "addr": "Jl. Pendidikan Raya No. 1, Jakarta",
      "maps": "https://www.google.com/maps/search/?api=1&query=Universitas+Nusantara+Jakarta"
    },
    {
      "title": "Syukuran & Foto Bersama",
      "when": "12.00 – 15.00 WIB",
      "place": "Paviliun Aula Serbaguna Universitas Nusantara",
      "addr": "Jl. Pendidikan Raya No. 1, Jakarta",
      "maps": "https://www.google.com/maps/search/?api=1&query=Universitas+Nusantara+Jakarta"
    }
  ],
  "wishes": [
    {
      "name": "Keluarga Besar Santoso",
      "att": "Hadir",
      "msg": "Selamat wisuda Farah! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Farah! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
