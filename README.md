# SCRAPMATCH

MVP marketplace sisa produksi untuk menemukan karya baru. Stack: Next.js App Router, Tailwind CSS, Supabase-ready, Midtrans Sandbox-ready.

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Halaman publik sudah memakai data demo sehingga dapat dieksplor tanpa environment variable.

## Supabase

1. Buat project baru di Supabase.
2. Buka SQL Editor, jalankan seluruh `supabase/schema.sql`.
3. Aktifkan Email Auth di Authentication → Providers.
4. Buat file `.env.local` di root project:

```env
NEXT_PUBLIC_SUPABASE_URL=https://PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

Ambil kedua nilai tersebut dari Supabase → Project Settings → API. Jangan masukkan `service_role` key ke browser.
5. Restart `npm run dev`.
6. Cek koneksi di `http://localhost:3001/api/supabase/health`. Jika berhasil, response berisi `connected: true` dan jumlah kategori.
7. Untuk foto, buat bucket Storage bernama `materials`, batasi MIME image dan ukuran 2 MB; lakukan kompresi client-side sebelum upload.

## Midtrans Sandbox

Isi `MIDTRANS_SERVER_KEY` dan `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY` dari dashboard Sandbox Midtrans. Endpoint pembayaran server dapat ditambahkan di `app/api/payment/route.ts`; status order sudah disiapkan untuk alur `menunggu_bayar → dibayar → disiapkan → siap_diambil → selesai`. QRIS pada halaman checkout adalah preview MVP, bukan transaksi live.

## Catatan produk

RLS menjadi pembatas akses utama di database. Nomor WhatsApp sebaiknya hanya dikembalikan dari server setelah order berstatus `dibayar`. Cron/Edge Function perlu menjalankan pembatalan order yang melewati `payment_expires_at` dan mengembalikan stok.
