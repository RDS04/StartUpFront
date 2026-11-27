import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-45",
  "themeKey": "gen43",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Fuchsia Modern",
  "footLabel": "Desain 43 · Fuchsia Modern",
  "tagSubtitle": "Fuchsia Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(4,92%,62%) 0%, hsl(322,88%,54%) 48%, hsl(322,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(4,92%,62%,0.35), transparent 60%), hsl(322,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(322,72%,23%)",
    "--wsurface": "hsl(322,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(322,60%,85%)",
    "--waccent": "hsl(4,92%,68%)",
    "--waccent2": "hsl(322,88%,60%)",
    "--wline": "hsla(4,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Fuchsia Modern untuk Olivia Puspita, S.Pd.",
  "name": "Olivia Puspita",
  "fullName": "Olivia Puspita, S.Pd.",
  "deg": "Sarjana Pendidikan - Universitas Negeri Yogyakarta",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Pendidikan Bahasa Inggris, Fakultas Bahasa dan Seni, Universitas Negeri Yogyakarta dengan predikat Cum Laude.",
  "family": "Keluarga Besar Olivia Puspita",
  "dayLabel": "Selasa",
  "dateBig": "16 Maret 2027",
  "dateISO": "2027-03-16T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(322,88%,54%)",
    "hsl(4,92%,66%)",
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
