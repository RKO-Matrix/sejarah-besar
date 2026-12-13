// Pengaturan situs. COMMUNITY_URL = channel Telegram (pengumuman); bila null, tombol tampil "segera hadir".
// GROUP_URL = grup diskusi komunitas (bertopik).
export const SITE = {
  name: 'Sejarah Besar',
  tagline: 'Dari Big Bang sampai kamu.',
  description:
    'Kisah alam semesta dari Big Bang hingga hari ini, dalam Bahasa Indonesia. Berbasis sains, dengan akar dan contoh dari Indonesia.',
  url: 'https://bighistory.rkomatrix.com',
  COMMUNITY_URL: 'https://t.me/sejarahbesar' as string | null,
  COMMUNITY_LABEL: 'Gabung channel Telegram',
  GROUP_URL: 'https://t.me/sejarahbesar_komunitas',
  REPO_URL: 'https://github.com/RKO-Matrix/sejarah-besar',
  YOUTUBE_URL: 'https://www.youtube.com/@sejarahbesarid',
  /** Video pembuka di beranda: "Kisah Terbesar yang Pernah Ada". */
  INTRO_VIDEO_ID: 'hCOQA5u2WSg',
};

/** Tautan formulir "Koreksi fakta" di GitHub, terisi otomatis dengan alamat halaman. */
export const laporUrl = (path: string) =>
  `${SITE.REPO_URL}/issues/new?template=koreksi-fakta.yml&labels=koreksi&halaman=${encodeURIComponent(SITE.url + path)}`;

// Usia alam semesta: 13,787 ± 0,020 miliar tahun (Planck 2018).
export const UNIVERSE_AGE = 13.787e9;
