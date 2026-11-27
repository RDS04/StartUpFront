import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-102",
  "themeKey": "gen100",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Indigo Tropis",
  "footLabel": "Desain 100 · Indigo Tropis",
  "tagSubtitle": "Indigo Tropis",
  "description": "Semangat tropis segar dan penuh energi untuk perayaan wisuda.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(309,88%,66%) 0%, hsl(277,82%,50%) 45%, hsl(245,66%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(309,88%,66%,0.35), transparent 60%), hsl(245,58%,28%)",
  "cssVars": {
    "--wbg": "hsl(245,66%,21%)",
    "--wsurface": "hsl(245,58%,28%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(309,70%,85%)",
    "--waccent": "hsl(309,88%,68%)",
    "--waccent2": "hsl(277,82%,58%)",
    "--wline": "hsla(309,88%,68%,0.38)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Indigo Tropis untuk Kirana Santoso, S.Psi.",
  "name": "Kirana Santoso",
  "fullName": "Kirana Santoso, S.Psi.",
  "deg": "Sarjana Psikologi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Psikologi, Fakultas Psikologi, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Kirana Santoso",
  "dayLabel": "Jumat",
  "dateBig": "25 Desember 2026",
  "dateISO": "2026-12-25T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(277,82%,50%)",
    "hsl(309,88%,70%)",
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
      "msg": "Selamat wisuda Kirana! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Kirana! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
