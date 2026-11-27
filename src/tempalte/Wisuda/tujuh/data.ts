import coverAsset from './image.webp';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-7",
  "themeKey": "ungu",
  "label": "Undangan Syukuran Wisuda",
  "badge": "GOLD",
  "titleLabel": "Ungu Poster Foto",
  "footLabel": "Desain 5 · Ungu Poster Foto",
  "tagSubtitle": "Violet Poster Bold",
  "description": "Poster wisuda modern berwarna ungu royal dengan aksen kuning cerah.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, #c084ff 0%, #8b2fe0 38%, #5b12b8 68%, #2a0654 100%)",
  "coverLight": false,
  "boldName": true,
  "posterBg": "",
  "cssVars": {
    "--wbg": "#240847",
    "--wsurface": "#371066",
    "--wink": "#ffffff",
    "--wmuted": "#e0d0f8",
    "--waccent": "#ffb400",
    "--waccent2": "#ffd23f",
    "--wline": "rgba(255, 180, 0, 0.4)",
    "--wbtn-ink": "#221a08"
  },
  "imgAlt": "Ilustrasi poster wisudawan bertoga navy memegang map ijazah merah dengan latar ungu, gelombang kuning, dan confetti putih",
  "name": "Dimas Prasetyo",
  "fullName": "Dimas Prasetyo, S.Pd.",
  "deg": "Sarjana Pendidikan · Universitas Negeri Yogyakarta",
  "greeting": "Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara syukuran wisuda putra kami tercinta yang telah menyelesaikan pendidikan S1 Pendidikan Bahasa Inggris.",
  "bio": "Putra dari Bapak Prasetyo Wibowo & Ibu Endang Lestari. Lulus dari Program Studi Pendidikan Bahasa Inggris, Fakultas Bahasa dan Seni, Universitas Negeri Yogyakarta — IPK 3,79.",
  "family": "Keluarga Besar Prasetyo Wibowo",
  "dayLabel": "Minggu",
  "dateBig": "20 Juni 2027",
  "dateISO": "2027-06-20T10:00:00+07:00",
  "particle": "confetti",
  "particleColors": [
    "#ffb400",
    "#ffffff",
    "#ffd23f",
    "#e7daff"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "08.00 – 10.30 WIB",
      "place": "Auditorium Universitas Negeri Yogyakarta",
      "addr": "Jl. Colombo No. 1, Yogyakarta",
      "maps": "https://www.google.com/maps/search/?api=1&query=Universitas+Negeri+Yogyakarta"
    },
    {
      "title": "Syukuran Wisuda",
      "when": "11.00 – 14.00 WIB",
      "place": "Pendopo Kampus UNY",
      "addr": "Jl. Colombo No. 1, Yogyakarta",
      "maps": "https://www.google.com/maps/search/?api=1&query=Universitas+Negeri+Yogyakarta"
    }
  ],
  "wishes": [
    {
      "name": "Keluarga Wibowo",
      "att": "Hadir",
      "msg": "Selamat Dimas, S.Pd.! Poster ungunya keren banget. Semoga sukses jadi guru bahasa Inggris!"
    },
    {
      "name": "Rizal & Fajar",
      "att": "Hadir",
      "msg": "Congrats Dim! Dari poster sampai toga, semuanya bold. Ditunggu syukurannya!"
    },
    {
      "name": "Teman-teman PBI 23",
      "att": "Hadir",
      "msg": "Happy graduation, Dimas! Satu angkatan akhirnya wisuda semua. See you di pendopo!"
    }
  ]
},
  coverImg: coverAsset,
};
