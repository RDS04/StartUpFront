import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-30",
  "themeKey": "gen28",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Terracotta Modern",
  "footLabel": "Desain 28 · Terracotta Modern",
  "tagSubtitle": "Terracotta Modern",
  "description": "Gaya modern berani dengan gradasi warna tegas dan tipografi kuat.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(56,92%,62%) 0%, hsl(14,88%,54%) 48%, hsl(14,75%,25%) 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(56,92%,62%,0.35), transparent 60%), hsl(14,62%,30%)",
  "cssVars": {
    "--wbg": "hsl(14,72%,23%)",
    "--wsurface": "hsl(14,62%,30%)",
    "--wink": "#ffffff",
    "--wmuted": "hsl(14,60%,85%)",
    "--waccent": "hsl(56,92%,68%)",
    "--waccent2": "hsl(14,88%,60%)",
    "--wline": "hsla(56,92%,68%,0.4)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Terracotta Modern untuk Tari Santoso, S.Psi.",
  "name": "Tari Santoso",
  "fullName": "Tari Santoso, S.Psi.",
  "deg": "Sarjana Psikologi - Universitas Cendekia",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Psikologi, Fakultas Psikologi, Universitas Cendekia dengan predikat Cum Laude.",
  "family": "Keluarga Besar Tari Santoso",
  "dayLabel": "Jumat",
  "dateBig": "25 Desember 2026",
  "dateISO": "2026-12-25T09:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "hsl(14,88%,54%)",
    "hsl(56,92%,66%)",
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
      "msg": "Selamat wisuda Tari! Semoga ilmu yang diraih membawa keberkahan."
    },
    {
      "name": "Sahabat Seperjuangan",
      "att": "Hadir",
      "msg": "Happy graduation Tari! Sukses selalu untuk langkah berikutnya."
    }
  ]
},
  coverImg: coverAsset,
};
