# Sejarah Besar

**Kisah terbesar yang pernah ada, dari Big Bang sampai kita, dalam bahasa Indonesia.**

Situs: https://bighistory.rkomatrix.com

Sejarah Besar adalah gerakan pendidikan *Big History* berbahasa Indonesia untuk pelajar SMA.
Isinya mengikuti kerangka **8 Ambang** (*thresholds*) dan memakai contoh dari Nusantara:
keris pamor meteorit, lukisan gua Leang Karampuang, subak Bali, gunung api kita, dan masih banyak lagi.

## Prinsip isi

1. **Akurasi ilmiah tidak bisa ditawar.** Setiap klaim punya sumber dan label keyakinan:
   *bukti kuat*, *hipotesis*, atau *belum diketahui*.
2. **Kearifan lokal.** Konsep global dijelaskan lewat contoh dari daerah-daerah di Indonesia.
3. **Takjub dulu, lalu paham.** Nada bercerita ala Carl Sagan: kita kecil, tapi istimewa.

## Menjalankan di komputer sendiri

Butuh [Node.js](https://nodejs.org) versi 22 atau lebih baru.

```bash
npm install
npm run dev      # buka http://localhost:4321
npm run build    # hasil situs statis di folder dist/
```

## Struktur

| Folder | Isi |
|---|---|
| `src/pages/` | Halaman situs; tiap ambang ada di `src/pages/ambang/` |
| `src/components/` | Komponen; ilustrasi & interaktif di `src/components/ilustrasi/` |
| `src/data/` | Data (daftar ambang, data grafik, pengaturan situs) |
| `src/styles/` | Gaya bersama |
| `public/` | Berkas statis (video, gambar OG) |

## Ingin ikut berkontribusi?

Baca [CONTRIBUTING.md](CONTRIBUTING.md). Koreksi fakta, sumber yang lebih baik,
dan contoh lokal dari daerahmu sangat diterima.

## Lisensi

- **Kode** (komponen, skrip, konfigurasi): [MIT](LICENSE).
- **Isi** (teks, ilustrasi, video, dan data yang kami susun): [CC BY 4.0](LICENSE-KONTEN).
  Bebas dipakai, disalin, dan diubah, termasuk untuk kelas dan sekolah, asal mencantumkan
  **"Sejarah Besar (bighistory.rkomatrix.com)"**.
- **Data pihak ketiga** mengikuti lisensi sumbernya: Our World in Data (CC BY 4.0) dan
  NOAA ETOPO1 (domain publik). Rincian sumber tercantum di tiap halaman.
