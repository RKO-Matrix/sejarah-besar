// Delapan ambang (threshold) Big History, diadaptasi dari kerangka OER Project.
// Setiap angka di sini harus bisa ditelusuri ke sumber; lihat halaman /tentang.

export type Ambang = {
  n: number;
  slug: string;
  judul: string;
  en: string;
  kapan: string; // label waktu yang dibaca manusia
  yearsAgo: number; // dipakai untuk Kalender Kosmik
  warna: string; // aksen visual
  status: 'terbit' | 'segera';
  hook: string;
  ringkas: string;
  goldilocks: string[];
  lokal: { judul: string; isi: string };
  pertanyaan: string; // pertanyaan pemantik untuk teaser
};

export const AMBANG: Ambang[] = [
  {
    n: 1,
    slug: 'big-bang',
    judul: 'Big Bang',
    en: 'The Big Bang',
    kapan: '13,8 miliar tahun lalu',
    yearsAgo: 13.787e9,
    warna: '#f5d27a',
    status: 'terbit',
    hook: 'Inti hidrogen di dalam tubuhmu hampir setua alam semesta.',
    ringkas:
      'Ruang, waktu, materi, dan energi berawal dari keadaan yang luar biasa panas dan padat, lalu terus mengembang hingga hari ini.',
    goldilocks: [
      'Kita belum tahu kondisi apa yang memungkinkan Big Bang. Ini salah satu pertanyaan terbuka terbesar dalam sains.',
    ],
    lokal: {
      judul: 'Semut di TV tabung',
      isi: 'Sebagian kecil "semut" di layar TV analog lama berasal dari radiasi latar kosmik, cahaya sisa dari 380.000 tahun setelah Big Bang.',
    },
    pertanyaan: 'Kalau alam semesta mengembang, mengembang ke dalam apa?',
  },
  {
    n: 2,
    slug: 'bintang-menyala',
    judul: 'Bintang Menyala',
    en: 'Stars Light Up',
    kapan: '± 13,6 miliar tahun lalu',
    yearsAgo: 13.6e9,
    warna: '#ffb36b',
    status: 'terbit',
    hook: 'Selama lebih dari seratus juta tahun, alam semesta gelap gulita. Lalu gravitasi menyalakan lampu pertama.',
    ringkas:
      'Gravitasi menarik awan hidrogen dan helium hingga intinya cukup panas untuk fusi nuklir. Bintang-bintang pertama lahir.',
    goldilocks: [
      'Gravitasi',
      'Perbedaan kepadatan yang sangat kecil di alam semesta awal',
      'Melimpahnya hidrogen dan helium',
    ],
    lokal: {
      judul: 'Gubuk Penceng',
      isi: 'Para petani dan pelaut Nusantara membaca langit. Rasi yang di Jawa disebut Gubuk Penceng (Salib Selatan) dipakai sebagai penunjuk arah selatan.',
    },
    pertanyaan: 'Kenapa bintang bisa bersinar miliaran tahun tanpa "kehabisan bahan bakar"?',
  },
  {
    n: 3,
    slug: 'unsur-baru',
    judul: 'Unsur-Unsur Baru',
    en: 'New Chemical Elements',
    kapan: 'Sejak bintang pertama mati',
    yearsAgo: 13.5e9,
    warna: '#ff8a7a',
    status: 'terbit',
    hook: 'Kalsium di tulangmu dan besi di darahmu dibuat oleh bintang-bintang.',
    ringkas:
      'Bintang adalah pabrik unsur. Ketika bintang besar mati dan meledak, unsur-unsur baru tersebar ke seluruh galaksi.',
    goldilocks: [
      'Suhu dan tekanan ekstrem di inti bintang besar',
      'Ledakan supernova dan tabrakan bintang neutron',
    ],
    lokal: {
      judul: 'Emas dari Papua',
      isi: 'Emas yang ditambang di Papua diduga sebagian besar tercipta dari tabrakan bintang neutron, miliaran tahun sebelum Bumi ada.',
    },
    pertanyaan: 'Dari mana asal emas di cincin atau kalung di rumahmu?',
  },
  {
    n: 4,
    slug: 'bumi-tata-surya',
    judul: 'Bumi & Tata Surya',
    en: 'Earth and the Solar System',
    kapan: '4,57 miliar tahun lalu',
    yearsAgo: 4.567e9,
    warna: '#7ac7ff',
    status: 'terbit',
    hook: 'Batu tertua yang bisa kamu genggam lebih tua dari Bumi. Dan tanah di bawah kakimu masih bergerak.',
    ringkas:
      'Dari awan gas dan debu sisa bintang-bintang terdahulu, Matahari dan planet-planet terbentuk, termasuk Bumi.',
    goldilocks: [
      'Lebih banyak unsur kimia yang tersedia',
      'Gravitasi yang mengumpulkan debu dan batuan',
      'Jarak yang pas dari Matahari',
    ],
    lokal: {
      judul: 'Cincin Api',
      isi: 'Gunung api, gempa, dan tanah subur Indonesia lahir dari tektonik lempeng. Letusan Toba sekitar 74.000 tahun lalu termasuk yang terbesar dalam dua juta tahun terakhir.',
    },
    pertanyaan: 'Kenapa Indonesia punya begitu banyak gunung api?',
  },
  {
    n: 5,
    slug: 'kehidupan',
    judul: 'Kehidupan di Bumi',
    en: 'Life on Earth',
    kapan: '± 3,8 miliar tahun lalu',
    yearsAgo: 3.8e9,
    warna: '#7ee0a1',
    status: 'terbit',
    hook: 'Kamu masih bersaudara dengan bakteri, jamur, dan pohon mangga di halaman.',
    ringkas:
      'Molekul-molekul mulai menyalin dirinya sendiri. Dari sel sederhana, kehidupan berevolusi menjadi jutaan spesies.',
    goldilocks: [
      'Unsur kimia yang tepat',
      'Air dalam wujud cair',
      'Sumber energi yang stabil',
    ],
    lokal: {
      judul: 'Garis Wallace',
      isi: 'Dari Ternate, Alfred Russel Wallace menulis gagasan seleksi alam pada 1858. Garis tak kasatmata yang memisahkan fauna Asia dan Australia melintasi Indonesia.',
    },
    pertanyaan: 'Kenapa hewan di Bali dan Lombok bisa begitu berbeda, padahal jaraknya dekat?',
  },
  {
    n: 6,
    slug: 'pembelajaran-kolektif',
    judul: 'Pembelajaran Kolektif',
    en: 'Collective Learning',
    kapan: '± 300.000 tahun lalu',
    yearsAgo: 300000,
    warna: '#c9a2ff',
    status: 'terbit',
    hook: 'Manusia bukan yang terkuat. Kita menang karena bisa berbagi apa yang kita tahu.',
    ringkas:
      'Homo sapiens muncul dengan bahasa simbolis. Pengetahuan bisa diwariskan dan ditumpuk dari generasi ke generasi.',
    goldilocks: [
      'Otak besar',
      'Bahasa yang kaya',
      'Hidup berkelompok dan bekerja sama',
    ],
    lokal: {
      judul: 'Lukisan gua Sulawesi',
      isi: 'Di Leang Karampuang, Maros, ada lukisan yang berusia setidaknya 51.200 tahun, salah satu karya seni bercerita tertua yang diketahui.',
    },
    pertanyaan: 'Apa yang membuat manusia berbeda dari simpanse, padahal DNA kita sangat mirip?',
  },
  {
    n: 7,
    slug: 'pertanian',
    judul: 'Pertanian',
    en: 'Agriculture',
    kapan: '± 12.000 tahun lalu',
    yearsAgo: 12000,
    warna: '#e6d36a',
    status: 'terbit',
    hook: 'Saat manusia mulai menanam, manusia juga mengubah dirinya sendiri.',
    ringkas:
      'Setelah zaman es berakhir, manusia di beberapa tempat mulai bercocok tanam. Desa, kota, dan negara pun lahir.',
    goldilocks: [
      'Iklim yang lebih hangat dan stabil setelah zaman es',
      'Pengetahuan tentang tumbuhan dan hewan yang terkumpul',
    ],
    lokal: {
      judul: 'Dari Papua sampai Subak',
      isi: 'Pulau Papua adalah salah satu tempat pertanian ditemukan secara mandiri. Ribuan tahun kemudian, Bali mengembangkan Subak, sistem irigasi yang kini diakui UNESCO.',
    },
    pertanyaan: 'Apakah pertanian membuat hidup manusia lebih baik atau justru lebih berat?',
  },
  {
    n: 8,
    slug: 'revolusi-modern',
    judul: 'Revolusi Modern',
    en: 'The Modern Revolution',
    kapan: '± 500 tahun terakhir',
    yearsAgo: 500,
    warna: '#6fe3e1',
    status: 'terbit',
    hook: 'Pala dari Banda pernah lebih berharga dari emas, dan ikut mengubah peta dunia.',
    ringkas:
      'Jaringan dunia menyatu, bahan bakar fosil dipakai besar-besaran, dan pembelajaran kolektif melaju sangat cepat.',
    goldilocks: [
      'Jaringan pertukaran yang mencakup seluruh dunia',
      'Energi dari bahan bakar fosil',
      'Ledakan pengetahuan ilmiah',
    ],
    lokal: {
      judul: 'Kepulauan Rempah',
      isi: 'Cengkih dan pala dari Maluku menarik pelaut dari berbagai benua dan ikut melahirkan perdagangan global pertama.',
    },
    pertanyaan: 'Apa yang akan terjadi pada ambang berikutnya, dan apa peranmu?',
  },
];

// Peristiwa tambahan untuk Kalender Kosmik (selain delapan ambang).
export const PERISTIWA_EKSTRA = [
  { label: 'Dinosaurus non-unggas punah', yearsAgo: 66e6 },
  { label: 'Homo erectus sudah hidup di Jawa (Sangiran)', yearsAgo: 1.3e6 },
  { label: 'Letusan supervulkan Toba', yearsAgo: 74000 },
  { label: 'Lukisan gua Leang Karampuang, Sulawesi', yearsAgo: 51200 },
  { label: 'Candi Borobudur dibangun', yearsAgo: 1200 },
  { label: 'Proklamasi Kemerdekaan Indonesia', yearsAgo: new Date().getFullYear() - 1945 },
];
