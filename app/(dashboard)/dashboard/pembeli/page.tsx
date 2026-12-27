import { CostBreakdown } from '@/components/CostBreakdown';
import { requireRole } from '@/lib/auth';

export default async function Buyer() {
  await requireRole(['pembeli']);
  return <main className="container section"><div className="eyebrow">Area pembeli</div><h2>Pesanan saya</h2><div className="two-col" style={{ marginTop: 20 }}><div className="panel"><div className="section-head"><div><span className="tag">#SM-0012</span><h3 style={{ marginTop: 10 }}>Kit Tote Bag Perca Estetik</h3><p className="section-note">Drop Jumat · 2 Januari 2027 · Depok</p></div><span className="status">Menunggu Bayar</span></div><div className="progress"><span style={{ width: '25%' }}/></div><p className="section-note">Menunggu Bayar → Dibayar → Disiapkan → Siap Diambil → Selesai</p><button className="btn primary" style={{ marginTop: 14 }}>Bayar sekarang</button></div><CostBreakdown subtotal={15000}/></div></main>;
}
