# Katalog Resep Masakan Nusantara

Aplikasi katalog web berbasis React untuk mengelola dan menjelajahi koleksi resep masakan tradisional dari berbagai daerah di Nusantara. Proyek ini dibangun sebagai penyelesaian Ujian Tengah Semester IF25-22014 Pengembangan Aplikasi Web, Institut Teknologi Sumatera.

- **Nama**: Febrian Yoel Anggara Saputra
- **NIM**: 124140031
- **Kelas**: RB
- **Tema**: Resep Masakan Nusantara (Digit NIM 1)
- **Deployment**: https://fycode-dev12.github.io/uts-paw/

![Tangkapan layar beranda](docs/beranda.png)

## Fitur

1. **Beranda**: Menampilkan judul utama aplikasi, ringkasan jumlah resep yang tersimpan, dan banyaknya kategori resep yang tersedia.
2. **Daftar Koleksi**: Menampilkan seluruh resep dalam bentuk kartu responsif yang memuat judul resep, kategori, daerah asal, dan waktu masak.
3. **Pencarian Real-Time**: Kolom pencarian interaktif untuk menyaring daftar resep berdasarkan judul resep secara instan.
4. **Filter Kategori**: Pilihan dropdown untuk menyaring resep berdasarkan kategori (Makanan Utama, Kudapan, Minuman, Sambal).
5. **Halaman Detail Resep**: Informasi mendalam setiap resep yang memuat Daerah Asal, Waktu Masak (menit), dan Tingkat Kesulitan, dilengkapi tombol hapus resep dengan konfirmasi interaktif.
6. **Form Tambah Resep**: Formulir terkontrol dengan validasi error (`role="alert"`) untuk menambahkan resep baru dan menyimpannya secara persisten ke `localStorage`.
7. **Statistik Kategori**: Tabel data HTML semantik (`table`, `thead`, `tbody`, `tfoot`) yang menghitung persebaran jumlah resep per kategori beserta total keseluruhannya.
8. **Halaman Tentang**: Informasi data diri mahasiswa (Nama, NIM, Kelas, Tema) dan tautan ke repositori GitHub.
9. **Halaman 404 Not Found**: Penanganan rute yang tidak dikenal dengan navigasi cepat kembali ke beranda.

## Menjalankan secara lokal

Prasyarat: Node.js versi 20+ sudah terpasang.

1. Buka folder aplikasi:
   ```bash
   cd app
   ```
2. Pasang dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```
4. Buka peramban pada alamat `http://localhost:5173`.

### Pengujian dan Pemeriksaan Otomatis

- Jalankan linter:
  ```bash
  npm run lint
  ```
- Jalankan unit testing:
  ```bash
  npm test
  ```
- Jalankan pemeriksaan rubrik otomatis lokal:
  ```bash
  npm run cek
  ```

## Konsep React yang dipakai

- **Komponen Fungsional & Props**: Dekomposisi UI menjadi komponen terpisah (`Layout`, `Navigasi`, `Footer`, `KartuItem`, `KotakPencarian`) di folder `src/components/`.
- **State Management (useState & useEffect)**: Pengelolaan state lokal untuk pencarian, form terkontrol, serta pengambilan data asinkron awal dengan `fetch` dan penanganan status `loading` maupun `error`.
- **Context API & Custom Hooks**: `KoleksiContext` dan `KoleksiProvider` untuk membagikan state koleksi resep secara global, didukung custom hook `useLocalStorage` untuk persistensi data dan `useKoleksi` sebagai antarmuka pemanggilan konteks.
- **Declarative Routing (React Router v7)**: Konfigurasi rute dengan `Routes`, `Route`, navigasi semantik `NavLink` dan `Link`, pengambilan parameter URL dinamis dengan `useParams`, serta pengalihan halaman terprogram dengan `useNavigate`.
- **HTML Semantik & CSS Responsif**: Penerapan elemen semantik (`header`, `nav`, `main`, `footer`, `table`, `dl`) dan tata letak CSS Grid serta Flexbox dengan `@media query` untuk tampilan layar seluler dan desktop.
