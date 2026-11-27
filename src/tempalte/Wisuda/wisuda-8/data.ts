import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-8",
  "themeKey": "gen6",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Ruby Klasik",
  "footLabel": "Desain 6 · Ruby Klasik",
  "tagSubtitle": "Ruby Klasik",
  "description": "Nuansa klasik yang anggun dan timeless untuk prosesi wisuda formal.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(348,58%,50%) 0%, hsl(348,58%,33%) 45%, hsl(348,60%,15%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(348,80%,60%,0.32), transparent 60%), hsl(348,42%,27%)",
  "cssVars": {
    "--wbg": "hsl(348,48%,20%)",
    "--wsurface": "hsl(348,42%,27%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(348,45%,80%)",
    "--waccent": "hsl(348,75%,76%)",
    "--waccent2": "hsl(348,62%,58%)",
    "--wline": "hsla(348,70%,75%,0.35)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Ruby Klasik untuk Dewi Firmansyah, S.E.",
  "name": "Dewi Firmansyah",
  "fullName": "Dewi Firmansyah, S.E.",
  "deg": "Sarjana Ekonomi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Manajemen, Fakultas Ekonomi dan Bisnis, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Dewi Firmansyah",
  "dayLabel": "Sabtu",
  "dateBig": "13 Februari 2027",
  "dateISO": "2027-02-13T09:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "hsl(348,62%,46%)",
    "hsl(348,75%,86%)",
    "#ffffff"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "08.30 – 11.30 WIB",
      "place": "Grand Ballroom Hotel Cendekia",
      "addr": "Jl. Merdeka No. 88, Bandung",
      "maps": "https://www.google.com/maps/search/?api=1&query=Bandung"
    },
    {
      "title": "Syukuran & Foto Bersama",
      "when": "12.00 – 15.00 WIB",
      "place": "Paviliun Grand Ballroom Hotel Cendekia",
      "addr": "Jl. Merdeka No. 88, Bandung",
      "maps": "https://www.google.com/maps/search/?api=1&query=Bandung"
    }
  ],
  "wishes": [
    {
      "name": "Keluarga Besar Firmansyah",
      "att": "Hadir",
      "msg": "Selamat wisuda Dewi! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Dewi! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
