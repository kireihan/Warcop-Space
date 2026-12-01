# ☕🍰 Sistem Informasi Manajemen & Katalog Digital Warcop (`Warcop Space`)

Haii! Selamat datang di *repository* proyek **Rekayasa Perangkat Lunak (RPL)** — Tahun 2026 ✨🌷  
Di sini kami mengembangkan **Sistem Informasi Manajemen & Katalog Digital Warcop Berbasis Web** untuk mitra **Warcop Space**, biar katalog menu, pemesanan, sampai pengelolaan kasir/staff jadi makin praktis dan anti-ribet! 💻🍵

- 🌐 **Live Demo / Link Aplikasi:** `[Masukkan Link Demo / Web App di sini]`
- 📘 **Mata Kuliah:** Rekayasa Perangkat Lunak (RPL) — Informatika, Universitas Siliwangi
- 🏪 **Mitra Proyek:** Warcop Space

---

## 💡 Latar Belakang & Masalah

Di operasional harian Warcop, sering muncul beberapa kendala terutama pas jam ramai pengunjung ☕😅:
- 📝 **Update Menu & Stok Manual:** Perubahan harga, menu baru, atau ketersediaan stok masih belum terintegrasi secara *real-time*.
- 🧾 **Pencatatan Pesanan & Transaksi:** Pencatatan pesanan dan transaksi harian yang masih manual bikin rawan salah catat atau antre lama.
- 📊 **Butuh Sistem Terintegrasi:** Diperlukan katalog digital interaktif buat pelanggan sekaligus *dashboard* pengelola/staff untuk atur menu, proses pesanan masuk, dan pantau riwayat transaksi.

---

## 🌸 Fitur Utama

### 🛍️ Untuk Pelanggan
- 📖 **Melihat Katalog Menu:** Jelajahi menu per kategori lengkap dengan harga, foto, deskripsi, dan status stok.
- 🔍 **Mencari Menu:** Cari menu favorit pakai kata kunci secara cepat.
- 🛒 **Membuat Pesanan Sendiri (*Self-Order*):** Pilih menu, atur jumlah/catatan, hitung *subtotal*, lalu *checkout* pesanan dengan status awal *Menunggu* (selama stok mencukupi).
- 📦 **Melihat Status Pesanan:** Pantau progres pesanan (*Menunggu*, *Diproses*, *Selesai*).
- 🧾 **Cetak Struk:** Lihat pratinjau struk dan cetak/unduh bukti transaksi.

### 🧑‍🍳 Untuk Staff / Pengelola
- 🔐 **Login & Hak Akses (*Role*):** Masuk ke sistem sesuai peran (*Pelanggan* atau *Staff*).
- 🍽️ **Kelola Data Menu (CRUD):** Tambah, ubah, dan hapus data menu (harga, kategori, stok/ketersediaan).
- 🔔 **Kelola Pesanan Masuk:** Terima dan perbarui status pesanan pelanggan (*Diproses* / *Selesai*).
- 📜 **Melihat Riwayat Pesanan & Cetak Struk:** Cek arsip transaksi (bisa difilter tanggal) serta buat/cetak struk pesanan.

---

## 🧩 Arsitektur & Perancangan UML

Perancangan sistem ini mencakup pemodelan *Use Case*, *Class Diagram*, dan *Sequence Diagram* untuk alur autentikasi, katalog & pencarian menu, pembuatan pesanan, status pesanan, serta cetak struk:

- 🎭 **Aktor Utama:** `Pelanggan` dan `Staff`
- 🧱 **Kelas & Entitas Inti:** `Pengguna` (dengan *subclass* `Pelanggan` dan `Staff`, serta implementasi `Autentikasi`), `Katalog`, `Menu`, `Pesanan` / `Order`, `Detail Pesanan` / `DetailOrder`, dan `Struk`
- 🔄 **Alur Sekuen Utama:** *Login*, *Melihat/Mencari Menu*, *Membuat Pesanan*, *Melihat Status Pesanan*, dan *Cetak Struk*

---

## 🛠️ Tech Stack & Cara Menjalankan

> Sesuaikan bagian ini dengan teknologi dan cara menjalankan aplikasi yang kalian bangun ya ✨

- **Frontend:** `[misal: HTML, CSS, JavaScript / React / dll.]`
- **Backend & Database:** `[misal: PHP / Node.js / Java / MySQL / SQLite / dll.]`

```bash
# 1. Clone repository
git clone [URL_REPOSITORY_KAMU]

# 2. Masuk ke folder project
cd [NAMA_FOLDER_PROJECT]

# 3. Jalankan / konfigurasi aplikasi sesuai stack yang dipakai
[Masukkan langkah instalasi & menjalankan aplikasi]
