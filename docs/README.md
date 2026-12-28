# Gereja Cahaya Harapan

Laporan proyek website profil gereja, dibuat sebagai contoh karya portfolio. Gereja, nama, nomor, dan alamatnya adalah data contoh.

Situs: <https://alvitoprasetyo.github.io/gereja-cahaya-harapan/>

## Ringkasan

Website satu halaman dalam bahasa Indonesia dan Inggris. Pengunjung bisa melihat jam ibadah, mengenal gembala dan komunitas, lalu mencari komsel (kelompok sel) di wilayahnya.

| Bagian | Isi |
|---|---|
| Beranda | Sambutan, jam Ibadah Minggu, tombol ke jadwal dan lokasi |
| Profil Gembala | Gembala senior dan dua gembala pendamping |
| Jadwal Ibadah | Lima sesi hari Minggu, Morning Worship, Worship Night |
| Komunitas | The Light sebagai komunitas utama dan lima komunitas lain |
| The Light | Direktori 10 komsel dengan filter lima wilayah |
| Pusat Informasi | Kontak tim pelayanan serta layanan doa dan pastoral |
| Lokasi & Kontak | Alamat, kontak, dan ringkasan jam ibadah |

## Fitur

- **Dua bahasa.** Tombol ID | EN mengganti teks, judul halaman, dan label untuk pembaca layar.
- **Filter komsel.** Daftar komsel disaring menurut wilayah tanpa memuat ulang halaman.
- **Formulir gabung komsel.** Nomor ponsel diperiksa, lalu contoh pesannya ditampilkan. Tidak ada data yang dikirim.
- **Tombol WhatsApp.** Membuka dialog penjelasan, karena nomornya data contoh dan mungkin milik orang lain.
- **Animasi dan hover.** Bagian halaman muncul saat digulir. Animasi mati jika pengunjung memilih "kurangi gerakan" di perangkatnya.

## Menjalankan

Tidak ada proses build atau paket yang perlu dipasang. Dari folder proyek:

```powershell
python -m http.server 8080
```

Buka `http://localhost:8080`. Foto, huruf, dan ikon dimuat dari internet, jadi perlu koneksi.

## Teknologi

HTML, CSS, dan JavaScript tanpa framework. Layanan luar yang dipakai:

- Google Fonts: Playfair Display untuk judul, Inter untuk isi
- Font Awesome 6.4.0 untuk ikon
- Unsplash untuk foto

## Susunan berkas

| Berkas | Isi |
|---|---|
| `index.html` | Halaman dan teks. Teks Inggris ada di atribut `data-en` |
| `style.css` | Tampilan, animasi, dan hover |
| `script.js` | Data komsel, filter, formulir, dialog, dan pengganti bahasa |
| `docs/ikon.svg`, `docs/pratinjau.png` | Ikon tab dan gambar saat tautan dibagikan |
| `docs/brief-konten.md` | Brief isi website |

Jam Ibadah Minggu tertulis di tiga tempat di `index.html`: Beranda, Jadwal Ibadah, dan kaki halaman. Ubah ketiganya jika jadwal berganti.

## Proses pengerjaan

1. **Konsep awal.** Proyek dimulai sebagai Gereja Teras, lalu diganti menjadi Gereja Cahaya Harapan dengan brief dan contoh tampilan baru.
2. **Audit desain.** Audit menghasilkan 16 temuan: 6 HIGH, 4 MEDIUM, dan 6 LOW.
3. **Perbaikan.** Sembilan temuan dikerjakan, antara lain nomor contoh yang bisa dihubungi, validasi formulir, susunan komunitas, dan jam ibadah di Beranda.
4. **Revisi pemilik proyek.** Animasi gulir dan hover dipasang lagi, foto gembala diganti, dan beberapa teks disederhanakan.

## Hasil pengujian

Enam tes otomatis lulus. Berkas tesnya tidak disertakan di repo ini. Yang diperiksa: isi pesan gabung, nomor contoh yang tidak bisa dihubungi dari halaman, validasi nomor ponsel, kecocokan wilayah dengan filter, tujuan tautan di dalam halaman, dan kontras warna tulisan.

Halaman juga diperiksa di browser bawaan aplikasi Claude pada beberapa lebar layar dari 360 sampai 1440 px. Tidak ada gulir menyamping atau galat di konsol.

Belum diuji: Safari, Firefox, ponsel sungguhan, pembaca layar, mode "kurangi gerakan", dan kecepatan halaman.

## Sebelum dipublikasikan

- [ ] Buat ulang `docs/pratinjau.png`, karena masih menampilkan Beranda versi lama
- [ ] Uji di Safari, Firefox, dan ponsel sungguhan

Jika dipakai gereja sungguhan:

- [ ] Ganti nama, nomor, alamat, dan foto stok dengan yang asli
- [ ] Hubungkan tombol WhatsApp dan formulir ke nomor asli
- [ ] Pasang tautan Instagram, YouTube, dan Facebook
- [ ] Hapus `noindex` supaya situs muncul di mesin pencari

## Kredit foto

Semua foto berasal dari [Unsplash](https://unsplash.com). Orang di foto bukan orang yang disebut di halaman.

| Foto | Fotografer |
|---|---|
| Gembala senior | [Satria Perkasa](https://unsplash.com/photos/VJTMn8E7C4M) |
| Gembala Youth | [Albert Dera](https://unsplash.com/photos/ILip77SbmOE) |
| Gembala Keluarga & Komsel | [Štefan Štefančík](https://unsplash.com/photos/QXevDflbl8A) |
