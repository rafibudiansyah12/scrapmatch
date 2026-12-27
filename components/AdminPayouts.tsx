'use client';
import { useEffect, useState } from 'react';

const demoPayouts = [
  { id: 'SM-0021', supplier_name: 'Mebel Kayu Depok Jaya', net_supplier_amount: 171000, subtotal_amount: 180000, commission_amount: 9000, demo: true },
  { id: 'SM-0022', supplier_name: 'Konveksi Sinar Depok', net_supplier_amount: 114000, subtotal_amount: 120000, commission_amount: 6000, demo: true },
  { id: 'SM-0024', supplier_name: 'Workshop Akrilik Beji', net_supplier_amount: 85500, subtotal_amount: 90000, commission_amount: 4500, demo: true },
];

function Rupiah({ value }: { value: number }) { return <>Rp {Number(value).toLocaleString('id-ID')}</>; }

export function AdminPayouts({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<'ready' | 'history'>('ready'); const [data, setData] = useState<{ ready: any[]; history: any[] }>({ ready: [], history: [] }); const [message, setMessage] = useState('');
  async function load() { const response = await fetch('/api/admin/payouts'); if (response.ok) { const result = await response.json(); setData({ ready: result.ready?.length ? result.ready : demoPayouts, history: result.history ?? [] }); } else setData({ ready: demoPayouts, history: [] }); }
  useEffect(() => { void load(); }, []);
  async function pay(orderId: string) { if (orderId.startsWith('SM-')) { setMessage('Mode demo: data payout akan tersimpan setelah pesanan real tersedia.'); return; } const proofUrl = window.prompt('URL bukti transfer (opsional):') ?? ''; const note = window.prompt('Catatan transfer (opsional):') ?? ''; const response = await fetch('/api/admin/payouts', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId, proofUrl, note }) }); const result = await response.json(); setMessage(response.ok ? 'Pencairan ditandai berhasil.' : result.error ?? 'Pencairan gagal.'); if (response.ok) void load(); }
  const rows = tab === 'ready' ? data.ready : data.history;
  return <section className={compact ? 'admin-payouts compact' : 'admin-payouts'}><div className="account-tabs"><button className={tab === 'ready' ? 'active' : ''} onClick={() => setTab('ready')}>Siap Cair ({data.ready.length})</button><button className={tab === 'history' ? 'active' : ''} onClick={() => setTab('history')}>Riwayat Pencairan ({data.history.length})</button></div>{message && <p className="section-note">{message}</p>}<div className="panel table-scroll"><table className="table"><thead><tr><th>Pemasok</th><th>No. Pesanan</th><th>Subtotal</th><th>Komisi</th><th>Transfer bersih</th><th>{tab === 'ready' ? 'Aksi' : 'Tanggal cair'}</th></tr></thead><tbody>{rows.map(order => <tr key={order.id}><td>{order.supplier_name}</td><td>#{String(order.id).slice(0, 8)}</td><td><Rupiah value={order.subtotal_amount}/></td><td><Rupiah value={order.commission_amount}/></td><td><b><Rupiah value={order.net_supplier_amount}/></b></td><td>{tab === 'ready' ? <button className="btn primary" onClick={() => void pay(order.id)}>Tandai Dicairkan</button> : <small>{order.payout_at ? new Date(order.payout_at).toLocaleString('id-ID') : '-'}{order.payout_proof_url && <><br/><a href={order.payout_proof_url} target="_blank" rel="noreferrer">Bukti transfer</a></>}</small>}</td></tr>)}</tbody></table>{!rows.length && <div className="empty-state"><p className="section-note">Belum ada data pencairan.</p></div>}</div></section>;
}
