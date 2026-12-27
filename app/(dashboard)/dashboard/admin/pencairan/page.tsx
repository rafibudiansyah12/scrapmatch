import { AdminPayouts } from '@/components/AdminPayouts';
import { requireRole } from '@/lib/auth';

export default async function PayoutPage() { await requireRole(['admin']); return <main className="admin-page"><div className="admin-page-heading"><div><div className="eyebrow">Escrow payout</div><h1>Pencairan Dana</h1><p className="section-note">Pesanan selesai dapat dicairkan setelah melewati 24 jam tanpa komplain aktif.</p></div></div><AdminPayouts/></main>; }
