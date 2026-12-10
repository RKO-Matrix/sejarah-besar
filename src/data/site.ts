// Pengaturan situs. Isi COMMUNITY_URL dengan tautan channel Telegram begitu sudah dibuat;
// selama masih null, tombol komunitas tampil sebagai "segera hadir".
export const SITE = {
  name: 'Sejarah Besar',
  tagline: 'Dari Big Bang sampai kamu.',
  description:
    'Kisah alam semesta dari Big Bang hingga hari ini, dalam Bahasa Indonesia. Berbasis sains, dengan akar dan contoh dari Indonesia.',
  url: 'https://bighistory.rkomatrix.com',
  COMMUNITY_URL: 'https://t.me/sejarahbesar' as string | null,
  COMMUNITY_LABEL: 'Gabung channel Telegram',
  REPO_URL: 'https://github.com/RKO-Matrix/sejarah-besar',
};

/** Tautan formulir "Koreksi fakta" di GitHub, terisi otomatis dengan alamat halaman. */
export const laporUrl = (path: string) =>
  `${SITE.REPO_URL}/issues/new?template=koreksi-fakta.yml&labels=koreksi&halaman=${encodeURIComponent(SITE.url + path)}`;

// Usia alam semesta: 13,787 ± 0,020 miliar tahun (Planck 2018).
export const UNIVERSE_AGE = 13.787e9;
