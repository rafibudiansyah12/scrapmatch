const fs = require('fs');

const out = 'docs/SCRAPMATCH-Penjelasan-Website.pdf';
const pages = [
  { title: 'SCRAPMATCH', subtitle: 'Penjelasan Website', body: [
    'Marketplace bahan sisa produksi dan limbah mikro',
    '',
    'SCRAPMATCH mempertemukan pemasok lokal dengan pembeli, perajin, dan UMKM. Sisa kayu, kain, akrilik, kulit, serbuk gergaji, dan material lain dapat menemukan nilai guna baru.',
    '',
    'Area awal layanan: Depok dan sekitarnya.',
    '',
    'ISI DOKUMEN',
    '01  Tujuan dan konsep utama',
    '02  Halaman dan menu website',
    '03  Alur pembeli dan pemasok',
    '04  Dashboard admin',
    '05  Pembayaran dan pengambilan',
    '06  Teknologi, data, dan status MVP',
  ]},
  { title: '01  Tujuan dan halaman utama', body: [
    'TUJUAN UTAMA',
    '- Mengurangi limbah sisa produksi dari workshop dan UMKM.',
    '- Menyediakan katalog dengan harga, stok, kondisi, lokasi, dan metode pengambilan.',
    '- Membantu pembeli menemukan material untuk karya.',
    '- Memberi pemasok kanal penjualan baru.',
    '- Mencatat berat bahan yang terselamatkan sebagai dampak lingkungan.',
    '',
    'HALAMAN BERANDA',
    'Beranda menyediakan pencarian bahan, kategori Potongan Kayu, Serbuk Gergaji, Kain, Akrilik, dan Kulit, serta kartu bahan pilihan yang memuat nama bahan, pemasok, lokasi, harga, dan stok.',
    '',
    'Beranda juga menampilkan ringkasan dampak, ajakan untuk workshop dan UMKM, serta alur pembelian tiga langkah: temukan bahan, pesan dan bayar, lalu ambil atau kirim.',
  ]},
  { title: '02  Menu dan fungsi', body: [
    'KATALOG BAHAN',
    'Daftar material yang tersedia dengan filter kategori, skala jumlah, metode ambil, lokasi, dan rentang harga. Setiap kartu mengarah ke detail bahan.',
    '',
    'DETAIL BAHAN',
    'Menampilkan foto, deskripsi, kondisi, grade, stok, harga per satuan, lokasi pemasok, dan pilihan pengambilan. Pembeli dapat memasukkan bahan ke keranjang.',
    '',
    'AMBIL & KIRIM',
    'Tersedia tiga metode: COD atau ambil sendiri, Drop Jumat di Rumah Kreatif Depok, dan Kurir Mikro untuk area Depok serta sekitarnya.',
    '',
    'PAPAN DICARI',
    'Tempat pembeli menyampaikan kebutuhan material, seperti jenis bahan, jumlah, dan lokasi.',
    '',
    'INSPIRASI KARYA',
    'Katalog resep karya berisi ide pemanfaatan bahan dengan kategori karya, tingkat kesulitan, bahan, harga, dan persentase ketersediaan.',
    '',
    'MASUK / DAFTAR',
    'Pengguna dapat mendaftar sebagai pembeli atau pemasok.',
  ]},
  { title: '03  Alur pembeli dan pemasok', body: [
    'ALUR PEMBELI',
    '1. Buka katalog atau gunakan pencarian.',
    '2. Gunakan filter dan pilih bahan.',
    '3. Buka detail lalu tentukan jumlah.',
    '4. Masukkan bahan ke keranjang.',
    '5. Isi nama, WhatsApp, metode, dan jadwal.',
    '6. Bayar melalui QRIS atau Virtual Account.',
    '7. Kontak pemasok dibuka setelah pembayaran terkonfirmasi.',
    '8. Ambil melalui COD, Drop Jumat, atau Kurir Mikro.',
    '',
    'STATUS PESANAN',
    'Menunggu Bayar -> Dibayar -> Disiapkan -> Siap Diambil -> Selesai.',
    'Pesanan yang melewati batas pembayaran dapat dibatalkan dan stok dikembalikan.',
    '',
    'ALUR PEMASOK',
    'Pemasok dapat melihat penjualan, berat bahan terselamatkan, pendapatan, pesanan, dan rating. Pemasok juga dapat mengunggah bahan, mengelola stok dan harga, lalu menyiapkan pesanan untuk pengambilan.',
  ]},
  { title: '04  Admin, pembayaran, dan teknologi', body: [
    'DASHBOARD ADMIN',
    'Admin memantau pemasok terverifikasi, pembeli, bahan terselamatkan, komisi, verifikasi pemasok, moderasi resep, jadwal Drop Jumat, laporan dampak, dan pesanan.',
    '',
    'PEMBAYARAN DAN PENGAMBILAN',
    'Aplikasi menyiapkan integrasi Midtrans Sandbox. Biaya platform pada rancangan saat ini adalah 10 persen dari subtotal. QRIS di checkout masih berupa preview MVP, bukan transaksi produksi.',
    '',
    'Nomor WhatsApp pemasok sebaiknya hanya dikembalikan server setelah status pesanan Dibayar. Pesanan Drop Jumat setelah Rabu pukul 23.59 WIB masuk jadwal minggu berikutnya.',
    '',
    'TEKNOLOGI',
    'Frontend menggunakan Next.js App Router dan React. Styling menggunakan Tailwind CSS serta CSS aplikasi. Ikon menggunakan Lucide React. Database dan autentikasi disiapkan untuk Supabase. Foto dapat disimpan di Supabase Storage. Pembayaran siap diarahkan ke Midtrans Sandbox.',
    '',
    'Database menyiapkan data pengguna, pemasok, kategori, material, Drop, pesanan, item pesanan, permintaan, ulasan, dan passport dampak. Row Level Security membatasi akses data.',
  ]},
  { title: '05  Status MVP dan kesimpulan', body: [
    'STATUS MVP',
    'Versi ini adalah prototype atau MVP. Sebagian tombol dan alur masih berupa demonstrasi tampilan. Data demo digunakan agar halaman publik tetap dapat dieksplorasi tanpa konfigurasi environment.',
    '',
    'Agar siap digunakan secara nyata, diperlukan konfigurasi Supabase, autentikasi lengkap, upload foto, checkout Midtrans, webhook status pembayaran, pengelolaan stok transaksional, dan pengujian keamanan.',
    '',
    'KESIMPULAN',
    'SCRAPMATCH dirancang sebagai ekosistem sirkular lokal: pemasok menjual sisa produksi, pembeli memperoleh material terjangkau, dan platform mencatat dampak lingkungan.',
    '',
    'Fokus utama website adalah katalog bahan, transaksi yang aman, metode pengambilan fleksibel, serta kolaborasi antara workshop, perajin, dan UMKM.',
    '',
    'Dokumen dibuat berdasarkan struktur halaman dan kode aplikasi SCRAPMATCH yang tersedia pada 27 Desember 2026.',
  ]},
];

function esc(s) { return s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); }
function wrap(s, max = 86) {
  if (!s) return [''];
  const words = s.split(' '), lines = []; let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > max && line) { lines.push(line); line = word; } else line = next;
  }
  if (line) lines.push(line); return lines;
}
function stream(page, pageNo) {
  let y = 790; const c = [];
  c.push('q 0.91 0.97 0.93 rg 0 780 595 62 re f Q');
  c.push(`BT /F1 9 Tf 0.75 0.9 0.8 rg 54 810 Td (SCRAPMATCH  |  Penjelasan Website) Tj ET`);
  c.push(`BT /F2 23 Tf 0.12 0.38 0.28 rg 54 ${y} Td (${esc(page.title)}) Tj ET`); y -= 42;
  for (const raw of page.body) {
    const heading = /^(ISI DOKUMEN|TUJUAN UTAMA|HALAMAN BERANDA|KATALOG BAHAN|DETAIL BAHAN|AMBIL & KIRIM|PAPAN DICARI|INSPIRASI KARYA|MASUK \/ DAFTAR|ALUR PEMBELI|STATUS PESANAN|ALUR PEMASOK|DASHBOARD ADMIN|PEMBAYARAN DAN PENGAMBILAN|TEKNOLOGI|STATUS MVP|KESIMPULAN)$/.test(raw);
    if (heading) { y -= 5; c.push(`BT /F2 11 Tf 0.22 0.5 0.38 rg 54 ${y} Td (${esc(raw)}) Tj ET`); y -= 20; continue; }
    for (const line of wrap(raw)) { c.push(`BT /F1 10.5 Tf 0.16 0.22 0.18 rg 54 ${y} Td (${esc(line)}) Tj ET`); y -= 16; }
    y -= 5;
  }
  c.push(`BT /F1 8 Tf 0.4 0.5 0.45 rg 54 28 Td (SCRAPMATCH  |  Halaman ${pageNo} dari ${pages.length}) Tj ET`);
  return c.join('\n');
}
const objects = [null, '<< /Type /Catalog /Pages 2 0 R >>', `<< /Type /Pages /Kids [${pages.map((_, i) => `${4 + i * 2} 0 R`).join(' ')}] /Count ${pages.length} >>`, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'];
for (let i = 0; i < pages.length; i++) {
  const content = stream(pages[i], i + 1);
  objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`);
  objects.push(`<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`);
}
let pdf = '%PDF-1.4\n'; const offsets = [0];
for (let i = 1; i < objects.length; i++) { offsets[i] = Buffer.byteLength(pdf, 'latin1'); pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`; }
const xref = Buffer.byteLength(pdf, 'latin1'); pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
for (let i = 1; i < objects.length; i++) pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
fs.mkdirSync('docs', { recursive: true }); fs.writeFileSync(out, Buffer.from(pdf, 'latin1'));
console.log(`Created ${out}`);
