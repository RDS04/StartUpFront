import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-70",
  "themeKey": "gen68",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Terracotta Royal",
  "footLabel": "Desain 68 · Terracotta Royal",
  "tagSubtitle": "Terracotta Royal",
  "description": "Kesan royal mewah dengan aksen emas untuk momen kelulusan istimewa.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(14,55%,33%) 0%, hsl(14,60%,21%) 52%, hsl(14,65%,10%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(43,68%,55%,0.3), transparent 60%), hsl(14,52%,20%)",
  "cssVars": {
    "--wbg": "hsl(14,62%,13%)",
    "--wsurface": "hsl(14,52%,20%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(45,40%,80%)",
    "--waccent": "hsl(43,68%,56%)",
    "--waccent2": "hsl(45,85%,72%)",
    "--wline": "hsla(43,68%,55%,0.38)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Terracotta Royal untuk Olivia Santoso, S.H.",
  "name": "Olivia Santoso",
  "fullName": "Olivia Santoso, S.H.",
  "deg": "Sarjana Hukum - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Ilmu Hukum, Fakultas Hukum, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Olivia Santoso",
  "dayLabel": "Senin",
  "dateBig": "19 April 2027",
  "dateISO": "2027-04-19T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(43,68%,50%)",
    "hsl(45,85%,84%)",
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
      "name": "Keluarga Besar Santoso",
      "att": "Hadir",
      "msg": "Selamat wisuda Olivia! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Olivia! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
