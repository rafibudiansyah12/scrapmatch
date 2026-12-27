'use client';
import { useState } from 'react';

export function ReviewForm({ orderId, supplierId }: { orderId: string; supplierId: string }) {
  const [message, setMessage] = useState('');
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const response = await fetch('/api/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId, supplierId, ...Object.fromEntries(new FormData(form)) }) });
    const data = await response.json();
    setMessage(response.ok ? 'Ulasan berhasil dikirim.' : data.error ?? 'Ulasan gagal dikirim.');
    if (response.ok) form.reset();
  }
  return <form className="panel review-form" onSubmit={submit}><h3>Beri ulasan pemasok</h3><label className="field">Rating<select name="rating" defaultValue="5"><option value="5">★★★★★ · Sangat baik</option><option value="4">★★★★☆ · Baik</option><option value="3">★★★☆☆ · Cukup</option><option value="2">★★☆☆☆ · Kurang</option><option value="1">★☆☆☆☆ · Buruk</option></select></label><label className="field">Komentar<textarea name="body" placeholder="Bagikan pengalamanmu" required/></label><button className="btn primary">Kirim ulasan</button>{message && <p className="section-note">{message}</p>}</form>;
}
