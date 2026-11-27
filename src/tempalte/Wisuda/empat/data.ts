import coverAsset from './image.webp';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-4",
  "themeKey": "sage",
  "label": "Undangan Wisuda",
  "badge": "BRONZE",
  "titleLabel": "Sage Botanica",
  "footLabel": "Desain 2 · Sage Botanica",
  "tagSubtitle": "Sage & Eucalyptus",
  "description": "Nuansa sage botanical yang sejuk dengan ilustrasi cat air lembut.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, #f4f8e6 0%, #cfe0b6 38%, #8aa87a 72%, #5c7355 100%)",
  "coverLight": true,
  "boldName": false,
  "posterBg": "",
  "cssVars": {
    "--wbg": "#eef3e2",
    "--wsurface": "#fffdf4",
    "--wink": "#33402f",
    "--wmuted": "#68755e",
    "--waccent": "#71855f",
    "--waccent2": "#a9bc97",
    "--wline": "rgba(113, 133, 95, 0.35)",
    "--wbtn-ink": "#ffffff"
  },
  "imgAlt": "Ilustrasi cat air wisudawan bertoga memegang ijazah dikelilingi daun eucalyptus dan mawar putih",
  "name": "Rizky Ananda Putra",
  "fullName": "Rizky Ananda Putra, S.E.",
  "deg": "Sarjana Ekonomi · Universitas Cendekia",
  "greeting": "Dengan penuh syukur ke hadirat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda putra kami tercinta.",
  "bio": "Putra dari Bapak Drs. H. Ananda Wijaya & Ibu Hj. Sri Wahyuni. Lulus dari Program Studi Manajemen, Fakultas Ekonomi dan Bisnis, Universitas Cendekia — IPK 3,76.",
  "family": "Keluarga Besar H. Ananda Wijaya",
  "dayLabel": "Minggu",
  "dateBig": "24 Januari 2027",
  "dateISO": "2027-01-24T09:00:00+07:00",
  "particle": "petal",
  "particleColors": [
    "#a9bc97",
    "#7d9271",
    "#e6e2cd"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "09.00 – 11.30 WIB",
      "place": "The Sage Garden Hall",
      "addr": "Jl. Setiabudi No. 88, Bandung",
      "maps": "https://www.google.com/maps/search/?api=1&query=Setiabudi+Bandung"
    },
    {
      "title": "Syukuran Keluarga",
      "when": "12.00 – 15.00 WIB",
      "place": "Paviliun Taman, The Sage Garden Hall",
      "addr": "Jl. Setiabudi No. 88, Bandung",
      "maps": "https://www.google.com/maps/search/?api=1&query=Setiabudi+Bandung"
    }
  ],
  "wishes": [
    {
      "name": "Keluarga Wijaya",
      "att": "Hadir",
      "msg": "Alhamdulillah, selamat Rizky! Semoga langkah berikutnya selalu dimudahkan Allah SWT."
    },
    {
      "name": "Sinta Maharani",
      "att": "Hadir",
      "msg": "Congrats Rizky! Akhirnya toga juga. Ditunggu traktiran dan kabar baik selanjutnya!"
    },
    {
      "name": "Teman-teman Manajemen 22",
      "att": "Hadir",
      "msg": "Selamat wisuda, Ky! Satu angkatan lulus semua. Sampai jumpa di dunia kerja!"
    }
  ]
},
  coverImg: coverAsset,
};
