# SCRAPMATCH

## Penjelasan Website

**SCRAPMATCH** adalah marketplace bahan sisa produksi dan limbah mikro yang mempertemukan pemasok lokal dengan pembeli, perajin, dan UMKM. Website ini membantu sisa kayu, kain, akrilik, kulit, serbuk gergaji, dan material lain menemukan nilai guna baru.

Dokumen ini dibuat berdasarkan halaman dan fitur yang tersedia pada aplikasi SCRAPMATCH.

## 1. Tujuan dan konsep utama

- Mengurangi limbah sisa produksi dari workshop dan UMKM.
- Menyediakan katalog bahan dengan harga, stok, kondisi, lokasi, serta metode pengambilan yang jelas.
- Membantu pembeli menemukan material yang sesuai kebutuhan karya.
- Memberi pemasok kanal penjualan baru untuk sisa produksi.
- Mencatat dampak lingkungan melalui berat bahan yang terselamatkan.

Area awal layanan website adalah Depok dan sekitarnya.

## 2. Halaman utama

Halaman beranda menampilkan:

- Pencarian bahan berdasarkan nama atau jenis material.
- Kategori Potongan Kayu, Serbuk Gergaji, Kain, Akrilik, dan Kulit.
- Kartu bahan pilihan yang memuat nama bahan, pemasok, lokasi, harga, dan stok.
- Ringkasan dampak, seperti limbah tereduksi dan UMKM yang terbantu.
- Penjelasan alur pembelian dalam tiga langkah: temukan bahan, pesan dan bayar, lalu ambil atau kirim.
- Ajakan bagi workshop dan UMKM untuk menjual sisa produksinya.

## 3. Menu dan fungsi

### Katalog Bahan

Pembeli dapat melihat daftar material yang tersedia. Katalog mendukung filter berdasarkan kategori, skala jumlah, metode ambil, lokasi, dan rentang harga. Setiap kartu bahan mengarah ke halaman detail.

### Detail Bahan

Halaman detail menampilkan foto, nama bahan, deskripsi, kondisi, grade, stok, harga per satuan, lokasi pemasok, serta pilihan pengambilan. Pembeli dapat memasukkan bahan ke keranjang.

### Ambil & Kirim

Halaman ini menjelaskan tiga metode penerimaan barang:

1. COD atau ambil sendiri di lokasi pemasok.
2. Drop Jumat di titik kumpul Rumah Kreatif Depok.
3. Kurir Mikro untuk pengiriman di area Depok dan sekitarnya.

### Papan Dicari

Fitur ini menjadi tempat pembeli menyampaikan kebutuhan material yang sedang dicari, misalnya jenis bahan, jumlah, dan lokasi.

### Inspirasi Karya

Katalog resep karya membantu pengguna mendapatkan ide pemanfaatan bahan. Pengguna dapat melihat kategori karya, tingkat kesulitan, bahan, lokasi pemasok, harga, dan persentase ketersediaan bahan.

### Masuk / Daftar

Pengguna dapat masuk atau mendaftar sebagai pembeli maupun pemasok.

## 4. Alur pembeli

1. Pembeli membuka katalog atau menggunakan pencarian.
2. Pembeli memakai filter dan memilih bahan.
3. Pembeli membuka detail bahan lalu menentukan jumlah.
4. Bahan dimasukkan ke keranjang.
5. Pembeli mengisi nama, nomor WhatsApp, metode pengambilan, dan jadwal.
6. Pembeli melakukan pembayaran melalui QRIS atau Virtual Account.
7. Setelah pembayaran terkonfirmasi, informasi kontak pemasok dapat dibuka.
8. Pesanan diambil melalui COD, Drop Jumat, atau Kurir Mikro.

Status pesanan dirancang berjalan dari **Menunggu Bayar**, **Dibayar**, **Disiapkan**, **Siap Diambil**, sampai **Selesai**. Pesanan yang melewati batas pembayaran dapat dibatalkan dan stok dikembalikan.

## 5. Alur pemasok

Pemasok dapat menggunakan dashboard untuk:

- Melihat total bahan yang terjual dan berat bahan yang terselamatkan.
- Melihat pendapatan, pesanan masuk, dan rating.
- Mengunggah bahan sisa baru.
- Mengelola stok, harga, kondisi, grade, dan metode pengambilan.
- Menyiapkan pesanan dan mengikuti jadwal Drop Jumat.

Pemasok ditampilkan sebagai terverifikasi setelah proses pemeriksaan admin. Verifikasi membantu meningkatkan kepercayaan pembeli terhadap kualitas dan asal material.

## 6. Dashboard admin

Admin dapat memantau pemasok terverifikasi, pembeli terdaftar, jumlah perca atau material yang terselamatkan, serta komisi platform. Admin juga memiliki menu untuk:

- Verifikasi pemasok baru.
- Moderasi resep atau konten karya.
- Mengatur jadwal Drop Jumat.
- Melihat laporan dampak program.
- Memantau pesanan yang masuk dalam jadwal Drop.

## 7. Pembayaran dan pengambilan

Website menyiapkan integrasi Midtrans Sandbox. Biaya platform pada rancangan saat ini adalah 10 persen dari subtotal. QRIS pada tampilan checkout adalah preview MVP dan belum boleh dianggap sebagai transaksi produksi sebelum kredensial Midtrans Sandbox atau produksi dikonfigurasi.

Untuk keamanan, nomor WhatsApp pemasok sebaiknya hanya dikembalikan dari server setelah status pesanan menjadi Dibayar. Pesanan Drop Jumat yang dibuat setelah batas Rabu pukul 23.59 WIB masuk ke jadwal minggu berikutnya.

## 8. Teknologi dan data

- Frontend: Next.js App Router dan React.
- Styling: Tailwind CSS serta CSS aplikasi.
- Ikon: Lucide React.
- Database dan autentikasi: Supabase-ready.
- Penyimpanan foto: Supabase Storage bucket `materials`.
- Pembayaran: Midtrans Sandbox-ready.
- Data tanpa konfigurasi: aplikasi menggunakan data demo agar halaman publik tetap dapat dieksplorasi.

Database menyiapkan tabel pengguna, pemasok, kategori, material, Drop, pesanan, item pesanan, permintaan, ulasan, dan passport dampak. Row Level Security digunakan untuk membatasi akses data.

## 9. Catatan status MVP

Versi yang tersedia adalah prototype atau MVP. Beberapa tombol dan alur antarmuka masih berupa demonstrasi tampilan. Agar siap digunakan secara nyata, diperlukan konfigurasi Supabase, autentikasi lengkap, upload foto, proses checkout Midtrans, webhook status pembayaran, pengelolaan stok transaksional, dan pengujian keamanan.

## 10. Kesimpulan

SCRAPMATCH dirancang sebagai ekosistem sirkular lokal: pemasok menjual sisa produksi, pembeli memperoleh material terjangkau, dan platform mencatat dampak lingkungan. Fokus utama website adalah katalog bahan, transaksi yang aman, metode pengambilan fleksibel, serta kolaborasi antara workshop, perajin, dan UMKM.
