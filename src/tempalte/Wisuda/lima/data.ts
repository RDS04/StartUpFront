import coverAsset from './image.webp';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-5",
  "themeKey": "pop",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Pop Art Ceria",
  "footLabel": "Desain 3 · Coral Pop Fest",
  "tagSubtitle": "Pop Art & Confetti",
  "description": "Gaya modern ceria dengan warna oranye-coral cerah dan confetti.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, #ffd23f 0%, #ff8a3c 30%, #ff5a3c 58%, #e83e6b 82%, #7a1030 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "",
  "cssVars": {
    "--wbg": "#1d1a17",
    "--wsurface": "#2a2521",
    "--wink": "#fdf6ec",
    "--wmuted": "#cfc4b4",
    "--waccent": "#ff5a3c",
    "--waccent2": "#ffb03a",
    "--wline": "rgba(255, 90, 60, 0.4)",
    "--wbtn-ink": "#ffffff"
  },
  "imgAlt": "Ilustrasi cat air wisudawati melempar topi toga ke udara di tengah confetti dengan langit koral",
  "name": "Salsabila Zahra",
  "fullName": "Salsabila Zahra, S.Ds.",
  "deg": "Sarjana Desain · Institut Desain Kreatif Nusantara",
  "greeting": "Akhirnya hari yang ditunggu tiba! Dengan bahagia kami mengundang Bapak/Ibu/Saudara/i untuk merayakan kelulusan putri kami tercinta.",
  "bio": "Putri dari Bapak Ir. Zahran Mahesa & Ibu Lestari Ningrum. Lulus dari Program Studi Desain Komunikasi Visual, Institut Desain Kreatif Nusantara — lulusan terbaik fakultas, IPK 3,91.",
  "family": "Keluarga Besar Zahran Mahesa",
  "dayLabel": "Sabtu",
  "dateBig": "6 Februari 2027",
  "dateISO": "2027-02-06T10:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "#ff5a3c",
    "#ffb03a",
    "#e83e6b",
    "#fdf6ec"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "10.00 – 12.30 WIB",
      "place": "M Bloc Space Hall",
      "addr": "Jl. Panglima Polim No. 37, Jakarta Selatan",
      "maps": "https://www.google.com/maps/search/?api=1&query=M+Bloc+Space+Jakarta"
    },
    {
      "title": "Pesta Syukuran & Foto",
      "when": "13.00 – 16.00 WIB",
      "place": "Area Outdoor M Bloc Space",
      "addr": "Jl. Panglima Polim No. 37, Jakarta Selatan",
      "maps": "https://www.google.com/maps/search/?api=1&query=M+Bloc+Space+Jakarta"
    }
  ],
  "wishes": [
    {
      "name": "Geng Skripsi Squad",
      "att": "Hadir",
      "msg": "SALSA LULUS! Dari begadang revisi sampai toga — proud of you, bestie!"
    },
    {
      "name": "Keluarga Mahesa",
      "att": "Hadir",
      "msg": "Selamat Salsabila, lulusan terbaik! Semoga portofoliomu makin bersinar di industri kreatif."
    },
    {
      "name": "Rafi & Nadia",
      "att": "Hadir",
      "msg": "Happy graduation! Jangan lupa, habis ini giliran kamu yang traktir. See you di venue!"
    }
  ]
},
  coverImg: coverAsset,
};
