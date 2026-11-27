import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-32",
  "themeKey": "gen30",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Amber Modern",
  "footLabel": "Desain 30 · Amber Modern",
  "tagSubtitle": "Amber Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(80,92%,62%) 0%, hsl(38,88%,54%) 48%, hsl(38,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(80,92%,62%,0.35), transparent 60%), hsl(38,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(38,72%,23%)",
    "--wsurface": "hsl(38,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(38,60%,85%)",
    "--waccent": "hsl(80,92%,68%)",
    "--waccent2": "hsl(38,88%,60%)",
    "--wline": "hsla(80,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Amber Modern untuk Aulia Firmansyah, S.E.",
  "name": "Aulia Firmansyah",
  "fullName": "Aulia Firmansyah, S.E.",
  "deg": "Sarjana Ekonomi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Manajemen, Fakultas Ekonomi dan Bisnis, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Aulia Firmansyah",
  "dayLabel": "Sabtu",
  "dateBig": "13 Februari 2027",
  "dateISO": "2027-02-13T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(38,88%,54%)",
    "hsl(80,92%,66%)",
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
      "name": "Keluarga Besar Firmansyah",
      "att": "Hadir",
      "msg": "Selamat wisuda Aulia! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Aulia! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
