import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-35",
  "themeKey": "gen33",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Olive Modern",
  "footLabel": "Desain 33 · Olive Modern",
  "tagSubtitle": "Olive Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(126,92%,62%) 0%, hsl(84,88%,54%) 48%, hsl(84,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(126,92%,62%,0.35), transparent 60%), hsl(84,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(84,72%,23%)",
    "--wsurface": "hsl(84,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(84,60%,85%)",
    "--waccent": "hsl(126,92%,68%)",
    "--waccent2": "hsl(84,88%,60%)",
    "--wline": "hsla(126,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Olive Modern untuk Jihan Rahmawati, S.T.",
  "name": "Jihan Rahmawati",
  "fullName": "Jihan Rahmawati, S.T.",
  "deg": "Sarjana Teknik - Institut Teknologi Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Teknik Sipil, Fakultas Teknik, Institut Teknologi Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Jihan Rahmawati",
  "dayLabel": "Sabtu",
  "dateBig": "22 Mei 2027",
  "dateISO": "2027-05-22T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(84,88%,54%)",
    "hsl(126,92%,66%)",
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
      "name": "Keluarga Besar Rahmawati",
      "att": "Hadir",
      "msg": "Selamat wisuda Jihan! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Jihan! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
