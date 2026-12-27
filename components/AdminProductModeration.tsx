'use client';
import { useEffect, useState } from 'react';

const labels: Record<string, string> = { pending: 'Menunggu ACC', approved: 'Tayang', rejected: 'Ditolak' };

export function AdminProductModeration() {
  const [items, setItems] = useState<any[]>([]); const [filter, setFilter] = useState('pending'); const [message, setMessage] = useState('');
  async function load() { const response = await fetch('/api/admin/moderation'); if (response.ok) setItems((await response.json()).data ?? []); }
  useEffect(() => { void load(); }, []);
  async function moderate(id: string, approvalStatus: string) {
    const rejectionReason = approvalStatus === 'rejected' ? window.prompt('Alasan penolakan wajib diisi:') : '';
    if (approvalStatus === 'rejected' && !rejectionReason?.trim()) return;
    const response = await fetch('/api/admin/moderation', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, approvalStatus, rejectionReason }) });
    const result = await response.json(); setMessage(response.ok ? 'Status produk diperbarui.' : result.error ?? 'Gagal memperbarui produk.'); if (response.ok) void load();
  }
  const visible = items.filter(item => item.approval_status === filter);
  return <section className="admin-product-moderation"><div className="section-head"><div><div className="eyebrow">Kontrol katalog</div><h2>Antrian Moderasi Produk</h2><p className="section-note">Produk baru harus disetujui Admin sebelum tampil kepada pembeli.</p></div>{message && <span className="status">{message}</span>}</div><div className="account-tabs">{Object.entries(labels).map(([value, label]) => <button key={value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>{label} ({items.filter(item => item.approval_status === value).length})</button>)}</div><div className="panel table-scroll"><table className="table"><thead><tr><th>Produk</th><th>Pemasok</th><th>Stok</th><th>Status</th><th>Alasan</th><th>Aksi</th></tr></thead><tbody>{visible.map(item => <tr key={item.id}><td><b>{item.name}</b><small>{new Date(item.created_at).toLocaleDateString('id-ID')}</small></td><td>{item.suppliers?.business_name ?? '-'}</td><td>{item.stock} {item.unit}</td><td><span className="status">{labels[item.approval_status]}</span></td><td>{item.rejection_reason ?? '-'}</td><td><div className="account-actions">{item.approval_status !== 'approved' && <button className="btn primary" onClick={() => void moderate(item.id, 'approved')}>Setujui (ACC)</button>}{item.approval_status !== 'rejected' && <button className="btn" onClick={() => void moderate(item.id, 'rejected')}>Tolak</button>}</div></td></tr>)}</tbody></table>{!visible.length && <div className="empty-state"><p className="section-note">Tidak ada produk pada antrean ini.</p></div>}</div></section>;
}
