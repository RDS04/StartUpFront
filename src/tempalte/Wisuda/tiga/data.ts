import coverAsset from './image.webp';
import type { WisudaThemedConfig } from '../shared/types';

export const TEMPLATE_CONFIG: WisudaThemedConfig = {
  ...{
  "id": "wisuda-3",
  "themeKey": "navy",
  "label": "Undangan Wisuda",
  "badge": "GOLD",
  "titleLabel": "Royal Navy Gold",
  "footLabel": "Desain 1 · Royal Navy Gold",
  "tagSubtitle": "Royal Navy & Gold",
  "description": "Desain wisuda elegan dengan latar biru navy dan aksen emas mewah.",
  "coverBg": "radial-gradient(130% 95% at 18% 0%, #3b5b94 0%, #1d3564 42%, #0a1730 78%, #060d1f 100%)",
  "coverLight": false,
  "boldName": false,
  "posterBg": "",
  "cssVars": {
    "--wbg": "#0e1a33",
    "--wsurface": "#16264a",
    "--wink": "#f3ead2",
    "--wmuted": "#b9c2d9",
    "--waccent": "#c9a24b",
    "--waccent2": "#e8cf8f",
    "--wline": "rgba(201, 162, 75, 0.35)",
    "--wbtn-ink": "#221a08"
  },
  "imgAlt": "Ilustrasi cat air wisudawati bertoga memegang ijazah dengan karangan daun emas di latar biru navy",
  "name": "Nadia Prameswari",
  "fullName": "Nadia Prameswari, S.Kom.",
  "deg": "Sarjana Komputer · Universitas Nusantara",
  "greeting": "Assalamu’alaikum Warahmatullahi Wabarakatuh. Dengan memohon rahmat dan ridha Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda putri kami tercinta.",
  "bio": "Putri dari Bapak H. Bambang Prameswara & Ibu Hj. Ratna Dewi. Lulus dari Program Studi Informatika, Fakultas Ilmu Komputer, Universitas Nusantara — dengan predikat Cum Laude, IPK 3,87.",
  "family": "Keluarga Besar H. Bambang Prameswara",
  "dayLabel": "Sabtu",
  "dateBig": "19 Desember 2026",
  "dateISO": "2026-12-19T08:00:00+07:00",
  "particle": "dot",
  "particleColors": [
    "#e8cf8f",
    "#c9a24b",
    "#fdf6df"
  ],
  "events": [
    {
      "title": "Prosesi Wisuda",
      "when": "08.00 – 11.00 WIB",
      "place": "Aula Serbaguna Universitas Nusantara",
      "addr": "Jl. Pendidikan Raya No. 1, Jakarta",
      "maps": "https://www.google.com/maps/search/?api=1&query=Aula+Serbaguna+Universitas+Nusantara+Jakarta"
    },
    {
      "title": "Syukuran & Foto Bersama",
      "when": "12.00 – 14.00 WIB",
      "place": "Pendopo Utama Kampus Nusantara",
      "addr": "Jl. Pendidikan Raya No. 1, Jakarta",
      "maps": "https://www.google.com/maps/search/?api=1&query=Universitas+Nusantara+Jakarta"
    }
  ],
  "wishes": [
    {
      "name": "Keluarga Besar Prameswara",
      "att": "Hadir",
      "msg": "Selamat Nadia! Perjuangan empat tahun akhirnya terbayar. Semoga ilmunya berkah dan bermanfaat."
    },
    {
      "name": "Dinda & Fajar",
      "att": "Hadir",
      "msg": "Happy graduation, Nad! Bangga banget sama kamu. Sukses terus untuk kariernya ya!"
    },
    {
      "name": "Bu Ratna (Dosen Pembimbing)",
      "att": "Hadir",
      "msg": "Selamat atas kelulusannya dengan predikat cum laude. Teruslah berkarya dan menginspirasi."
    }
  ]
},
  coverImg: coverAsset,
};
