import coverAsset from './cover.svg';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-85",
  "themeKey": "gen83",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Fuchsia Royal",
  "footLabel": "Desain 83 · Fuchsia Royal",
  "tagSubtitle": "Fuchsia Royal",
  "description": "Kesan royal mewah dengan aksen emas untuk momen kelulusan istimewa.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, hsl(322,55%,33%) 0%, hsl(322,60%,21%) 52%, hsl(322,65%,10%) 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "radial-gradient(560px 380px at 12% 0%, hsla(43,68%,55%,0.3), transparent 60%), hsl(322,52%,20%)",
  "cssVars": {
    "--wbg": "hsl(322,62%,13%)",
    "--wsurface": "hsl(322,52%,20%)",
    "--wink": "#f7efdd",
    "--wmuted": "hsl(45,40%,80%)",
    "--waccent": "hsl(43,68%,56%)",
    "--waccent2": "hsl(45,85%,72%)",
    "--wline": "hsla(43,68%,55%,0.38)",
    "--wbtn-ink": "#1f180b"
  },
  "imgAlt": "Poster Undangan Wisuda Fuchsia Royal untuk Jihan Puspita, S.Kom.",
  "name": "Jihan Puspita",
  "fullName": "Jihan Puspita, S.Kom.",
  "deg": "Sarjana Komputer - Universitas Nusantara",
  "greeting": "Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda kami.",
  "bio": "Lulusan Program Studi Informatika, Fakultas Ilmu Komputer, Universitas Nusantara dengan predikat Cum Laude.",
  "family": "Keluarga Besar Jihan Puspita",
  "dayLabel": "Sabtu",
  "dateBig": "10 Juli 2027",
  "dateISO": "2027-07-10T09:00:00+07:00",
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
      "name": "Keluarga Besar Puspita",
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
