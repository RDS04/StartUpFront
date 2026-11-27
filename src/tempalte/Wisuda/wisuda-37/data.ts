import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-37",
  "themeKey": "gen35",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Jade Modern",
  "footLabel": "Desain 35 · Jade Modern",
  "tagSubtitle": "Jade Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(202,92%,62%) 0%, hsl(160,88%,54%) 48%, hsl(160,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(202,92%,62%,0.35), transparent 60%), hsl(160,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(160,72%,23%)",
    "--wsurface": "hsl(160,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(160,60%,85%)",
    "--waccent": "hsl(202,92%,68%)",
    "--waccent2": "hsl(160,88%,60%)",
    "--wline": "hsla(202,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Jade Modern untuk Putra Puspita, S.Kom.",
  "name": "Putra Puspita",
  "fullName": "Putra Puspita, S.Kom.",
  "deg": "Sarjana Komputer - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Informatika, Fakultas Ilmu Komputer, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Putra Puspita",
  "dayLabel": "Sabtu",
  "dateBig": "10 Juli 2027",
  "dateISO": "2027-07-10T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(160,88%,54%)",
    "hsl(202,92%,66%)",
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
