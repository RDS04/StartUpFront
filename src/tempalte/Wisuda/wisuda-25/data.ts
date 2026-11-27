import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-25",
  "themeKey": "gen23",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Fuchsia Klasik",
  "footLabel": "Desain 23 · Fuchsia Klasik",
  "tagSubtitle": "Fuchsia Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(322,58%,50%) 0%, hsl(322,58%,33%) 45%, hsl(322,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(322,80%,60%,0.32), transparent 60%), hsl(322,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(322,48%,20%)",
    "--wsurface": "hsl(322,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(322,45%,80%)",
    "--waccent": "hsl(322,75%,76%)",
    "--waccent2": "hsl(322,62%,58%)",
    "--wline": "hsla(322,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Fuchsia Klasik untuk Eko Puspita, S.Kom.",
  "name": "Eko Puspita",
  "fullName": "Eko Puspita, S.Kom.",
  "deg": "Sarjana Komputer - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Informatika, Fakultas Ilmu Komputer, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Eko Puspita",
  "dayLabel": "Sabtu",
  "dateBig": "10 Juli 2027",
  "dateISO": "2027-07-10T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(322,62%,46%)",
    "hsl(322,75%,86%)",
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
      "name": "Keluarga Besar Puspita",
      "att": "Hadir",
      "msg": "Selamat wisuda Eko! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Eko! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
