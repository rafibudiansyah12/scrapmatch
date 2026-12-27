'use client';
import { useState } from 'react';

export default function HelpPage() {
  const [message, setMessage] = useState('');
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const response = await fetch('/api/complaints', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    const data = await response.json();
    setMessage(response.ok ? 'Komplain berhasil dibuat dan akan ditinjau tim.' : data.error ?? 'Komplain gagal dibuat.');
    if (response.ok) form.reset();
  }
  return <main className="container section help-page"><div className="eyebrow">Pusat Bantuan</div><h1>Butuh bantuan?</h1><p className="sub" style={{ margin: 0 }}>Sampaikan kendala pesanan, pembayaran, pemasok, atau pengambilan bahan kepada tim SCRAPMATCH.</p><div className="help-grid"><div className="panel"><h2>Pertanyaan umum</h2><details open><summary>Bagaimana status pesanan diperbarui?</summary><p className="section-note">Status bergerak dari Menunggu Bayar, Dibayar, Disiapkan, Siap Diambil, lalu Selesai.</p></details><details><summary>Kapan kontak pemasok dibuka?</summary><p className="section-note">Kontak pemasok dibuka setelah pembayaran terkonfirmasi.</p></details><details><summary>Bagaimana mengajukan komplain?</summary><p className="section-note">Gunakan formulir di samping dan sertakan nomor pesanan bila ada.</p></details></div><form className="panel" onSubmit={submit}><h2>Ajukan komplain</h2><label className="field">Kategori<select name="category"><option>Pesanan</option><option>Pembayaran</option><option>Kualitas bahan</option><option>Pemasok</option><option>Pengambilan</option></select></label><label className="field">Nomor pesanan<input name="orderId" placeholder="Opsional"/></label><label className="field">Subjek<input name="subject" required/></label><label className="field">Deskripsi<textarea name="description" required placeholder="Jelaskan kendalanya"/></label><button className="btn primary">Kirim komplain</button>{message && <p className="section-note">{message}</p>}</form></div></main>;
}
