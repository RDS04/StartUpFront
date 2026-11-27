import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-97",
  "themeKey": "gen95",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Jade Tropis",
  "footLabel": "Desain 95 · Jade Tropis",
  "tagSubtitle": "Jade Tropis",
  "description": "Semangat tropis segar dan penuh energi untuk perayaan wisuda.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(224,88%,66%) 0%, hsl(192,82%,50%) 45%, hsl(160,66%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(224,88%,66%,0.35), transparent 60%), hsl(160,58%,28%)",
  "cssVars": {
    "--wbg": "hsl(160,66%,21%)",
    "--wsurface": "hsl(160,58%,28%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(224,70%,85%)",
    "--waccent": "hsl(224,88%,68%)",
    "--waccent2": "hsl(192,82%,58%)",
    "--wline": "hsla(224,88%,68%,0.38)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Jade Tropis untuk Umar Puspita, S.Kom.",
  "name": "Umar Puspita",
  "fullName": "Umar Puspita, S.Kom.",
  "deg": "Sarjana Komputer - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Informatika, Fakultas Ilmu Komputer, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Umar Puspita",
  "dayLabel": "Sabtu",
  "dateBig": "10 Juli 2027",
  "dateISO": "2027-07-10T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(192,82%,50%)",
    "hsl(224,88%,70%)",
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
      "name": "Keluarga Besar Puspita",
      "att": "Hadir",
      "msg": "Selamat wisuda Umar! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Umar! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
