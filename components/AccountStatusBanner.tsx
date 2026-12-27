'use client';
import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';

export function AccountStatusBanner({ status, reason }: { status: string; reason?: string | null }) {
  const [open, setOpen] = useState(false); const [message, setMessage] = useState('');
  if (status === 'active') return null;
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); const response = await fetch('/api/appeals', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))) }); const data = await response.json(); setMessage(response.ok ? 'Banding berhasil dikirim.' : data.error ?? 'Banding gagal dikirim.'); if (response.ok) event.currentTarget.reset(); }
  return <div className="account-status-banner"><AlertTriangle size={19}/><div><b>Akun {status === 'suspended' ? 'Ditangguhkan' : 'Diblokir'}</b><p>{reason || 'Akses akun dibatasi oleh Admin.'}</p><button className="btn" onClick={() => setOpen(value => !value)}>Ajukan Banding</button>{open && <form className="appeal-form" onSubmit={submit}><textarea name="reason" placeholder="Jelaskan alasan banding" required/><input name="evidenceUrl" placeholder="Link bukti (opsional)"/><button className="btn primary">Kirim Banding</button>{message && <small>{message}</small>}</form>}</div></div>;
}
