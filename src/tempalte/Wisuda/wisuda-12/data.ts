import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-12",
  "themeKey": "gen10",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Amber Klasik",
  "footLabel": "Desain 10 · Amber Klasik",
  "tagSubtitle": "Amber Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(38,58%,50%) 0%, hsl(38,58%,33%) 45%, hsl(38,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(38,80%,60%,0.32), transparent 60%), hsl(38,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(38,48%,20%)",
    "--wsurface": "hsl(38,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(38,45%,80%)",
    "--waccent": "hsl(38,75%,76%)",
    "--waccent2": "hsl(38,62%,58%)",
    "--wline": "hsla(38,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Amber Klasik untuk Putra Firmansyah, S.Psi.",
  "name": "Putra Firmansyah",
  "fullName": "Putra Firmansyah, S.Psi.",
  "deg": "Sarjana Psikologi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Psikologi, Fakultas Psikologi, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Putra Firmansyah",
  "dayLabel": "Jumat",
  "dateBig": "25 Juni 2027",
  "dateISO": "2027-06-25T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(38,62%,46%)",
    "hsl(38,75%,86%)",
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
      "name": "Keluarga Besar Firmansyah",
      "att": "Hadir",
      "msg": "Selamat wisuda Putra! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Putra! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
