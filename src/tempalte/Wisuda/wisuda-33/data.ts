import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-33",
  "themeKey": "gen31",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Mustard Modern",
  "footLabel": "Desain 31 · Mustard Modern",
  "tagSubtitle": "Mustard Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(90,92%,62%) 0%, hsl(48,88%,54%) 48%, hsl(48,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(90,92%,62%,0.35), transparent 60%), hsl(48,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(48,72%,23%)",
    "--wsurface": "hsl(48,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(48,60%,85%)",
    "--waccent": "hsl(90,92%,68%)",
    "--waccent2": "hsl(48,88%,60%)",
    "--wline": "hsla(90,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Mustard Modern untuk Dewi Puspita, S.Pd.",
  "name": "Dewi Puspita",
  "fullName": "Dewi Puspita, S.Pd.",
  "deg": "Sarjana Pendidikan - Universitas Negeri Yogyakarta",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Pendidikan Bahasa Inggris, Fakultas Bahasa dan Seni, Universitas Negeri Yogyakarta dengan predikat Cum Laude.",
  "family": "Keluarga Besar Dewi Puspita",
  "dayLabel": "Selasa",
  "dateBig": "16 Maret 2027",
  "dateISO": "2027-03-16T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(48,88%,54%)",
    "hsl(90,92%,66%)",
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
      "name": "Keluarga Besar Puspita",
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
