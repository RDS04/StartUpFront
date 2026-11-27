import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-20",
  "themeKey": "gen18",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Sky Klasik",
  "footLabel": "Desain 18 · Sky Klasik",
  "tagSubtitle": "Sky Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(205,58%,50%) 0%, hsl(205,58%,33%) 45%, hsl(205,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(205,80%,60%,0.32), transparent 60%), hsl(205,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(205,48%,20%)",
    "--wsurface": "hsl(205,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(205,45%,80%)",
    "--waccent": "hsl(205,75%,76%)",
    "--waccent2": "hsl(205,62%,58%)",
    "--wline": "hsla(205,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Sky Klasik untuk Olivia Firmansyah, S.E.",
  "name": "Olivia Firmansyah",
  "fullName": "Olivia Firmansyah, S.E.",
  "deg": "Sarjana Ekonomi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Manajemen, Fakultas Ekonomi dan Bisnis, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Olivia Firmansyah",
  "dayLabel": "Sabtu",
  "dateBig": "13 Februari 2027",
  "dateISO": "2027-02-13T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(205,62%,46%)",
    "hsl(205,75%,86%)",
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
      "name": "Keluarga Besar Firmansyah",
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
