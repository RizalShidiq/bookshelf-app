# Bookshelf App

Aplikasi web sederhana untuk mengelola koleksi buku yang dipisahkan ke dalam rak **Belum selesai dibaca** dan **Selesai dibaca**. Dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript dengan penyimpanan persisten berbasis `localStorage`.

## Fitur

- **Tambah Buku Baru**: Menambahkan buku dengan judul, penulis, tahun terbit, dan status baca (*Selesai dibaca* atau *Belum selesai dibaca*).
- **Dua Rak Buku**: Mengelompokkan buku secara otomatis ke rak **Belum selesai dibaca** dan **Selesai dibaca**.
- **Pindahkan Buku Antar Rak**: Mengubah status baca buku dengan satu klik tombol (*Selesai dibaca* / *Belum selesai dibaca*).
- **Hapus Buku**: Menghapus buku dari rak dengan dialog konfirmasi.
- **Pencarian Buku**: Mencari buku berdasarkan judul secara *case-insensitive*.
- **Penyimpanan Lokal (`localStorage`)**: Data buku otomatis tersimpan di browser dan tetap tersedia saat halaman dimuat ulang.
- **Tampilan Responsif**: Menyesuaikan tata letak menggunakan CSS Grid untuk layar mobile dan desktop (`>= 768px`).

## Struktur Proyek

```text
5 - Bookshelf App/
├── index.html   # Struktur halaman, form input, form pencarian, dan rak buku
├── styles.css   # Styling, tema warna (CSS variables), dan layout responsif
├── script.js    # Logika aplikasi, manipulasi DOM, event handling, dan localStorage
└── README.md    # Dokumentasi proyek
```

## Teknologi yang Digunakan

- **HTML5** — Struktur semantik halaman (`header`, `main`, `section`, `article`).
- **CSS3** — CSS Custom Properties (`:root`), Flexbox, CSS Grid, dan Media Queries.
- **Vanilla JavaScript (ES6+)** — DOM Manipulation, `CustomEvent`, dan Web Storage API (`localStorage`).
- **Google Fonts** — Font [Poppins](https://fonts.google.com/specimen/Poppins).

## Cara Menjalankan

Proyek ini tidak memerlukan instalasi dependensi atau proses build.

1. Pastikan seluruh file (`index.html`, `styles.css`, `script.js`) berada dalam satu folder yang sama.
2. Buka file `index.html` langsung menggunakan browser modern (Chrome, Firefox, Edge, Safari), **atau** jalankan melalui ekstensi seperti **Live Server** di VS Code.

> **Catatan:** Koneksi internet hanya dibutuhkan untuk memuat font `Poppins` dari Google Fonts; seluruh fungsi aplikasi tetap berjalan secara offline.

## Cara Menggunakan

1. **Menambah Buku**: Isi kolom **Judul**, **Penulis**, dan **Tahun**, centang **Selesai dibaca** jika buku sudah selesai dibaca, lalu klik **Masukkan Buku ke rak**.
2. **Memindahkan Rak**: Klik tombol **Selesai dibaca** atau **Belum selesai dibaca** pada kartu buku.
3. **Menghapus Buku**: Klik tombol **Hapus buku**, lalu konfirmasi pada dialog yang muncul.
4. **Mencari Buku**: Ketik kata kunci judul di bagian **Cari Buku**, lalu klik **Cari**. Kosongkan kolom pencarian dan klik **Cari** untuk menampilkan kembali semua buku.

## Detail Teknis

### Struktur Data Buku

Data disimpan di `localStorage` dengan key `BOOKSHELF_APPS` dalam bentuk array objek JSON:

```json
[
  {
    "id": 1733800000000,
    "title": "Laskar Pelangi",
    "author": "Andrea Hirata",
    "year": 2005,
    "isComplete": false
  }
]
```

| Properti     | Tipe      | Keterangan                                           |
| ------------ | --------- | ---------------------------------------------------- |
| `id`         | `number`  | ID unik berbasis timestamp (`+new Date()`)           |
| `title`      | `string`  | Judul buku                                           |
| `author`     | `string`  | Nama penulis                                         |
| `year`       | `number`  | Tahun terbit buku (`parseInt`)                       |
| `isComplete` | `boolean` | `true` jika selesai dibaca, `false` jika belum       |

### Alur Event di `script.js`

- **`DOMContentLoaded`**: Memeriksa dukungan `localStorage` dan memuat data awal ke array `books`.
- **`render-book` (`RENDER_EVENT`)**: Merender ulang isi `#incompleteBookshelfList` dan `#completeBookshelfList`. Mendukung parameter filter judul melalui `event.detail.query`.
- **`saved-book` (`SAVED_EVENT`)**: Dipicu setiap kali `saveData()` menyimpan perubahan ke `localStorage`, lalu menampilkan data terbaru di konsol browser.
