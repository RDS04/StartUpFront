import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-50",
  "themeKey": "gen48",
  "label": "Undangan Wisuda",
  "badge": "GRATIS",
  "titleLabel": "Terracotta Pastel",
  "footLabel": "Desain 48 · Terracotta Pastel",
  "tagSubtitle": "Terracotta Pastel",
  "description": "Warna pastel lembut dan cerah, manis untuk syukuran wisuda hangat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(14,90%,96%) 0%, hsl(14,75%,84%) 48%, hsl(14,58%,69%) 100%)",
  "coverLight": true,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(14,80%,75%,0.45), transparent 60%), #fffdf8",
  "cssVars": {
    "--wbg": "hsl(14,85%,93%)",
    "--wsurface": "#fffdf8",
    "--wink": "hsl(14,40%,24%)",
    "--wmuted": "hsl(14,25%,45%)",
    "--waccent": "hsl(14,45%,38%)",
    "--waccent2": "hsl(14,62%,66%)",
    "--wline": "hsla(14,50%,50%,0.35)",
    "--wbtn-ink": "#ffffff"
  },
  "imgAlt": "Poster Undangan Wisuda Terracotta Pastel untuk Eko Santoso, S.E.",
  "name": "Eko Santoso",
  "fullName": "Eko Santoso, S.E.",
  "deg": "Sarjana Ekonomi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Manajemen, Fakultas Ekonomi dan Bisnis, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Eko Santoso",
  "dayLabel": "Jumat",
  "dateBig": "13 Agustus 2027",
  "dateISO": "2027-08-13T09:00:00+07:00",
  "particle": "petal",
  "particleColors": [
    "hsl(14,62%,68%)",
    "hsl(14,85%,90%)",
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
