import { requireRole } from '@/lib/auth';
import { getCommissionReport } from '@/lib/reports';

export default async function CommissionPage() {
  await requireRole(['admin']);
  const rows = await getCommissionReport();
  return <main className="admin-page"><div className="admin-page-heading"><div><div className="eyebrow">Keuangan platform</div><h1>Laporan Komisi</h1><p className="section-note">Komisi platform dihitung 10% dari subtotal transaksi.</p></div></div><section className="panel table-scroll"><table className="table"><thead><tr><th>Periode</th><th>Pesanan</th><th>Subtotal</th><th>Komisi 10%</th><th>Biaya ambil/kirim</th><th>Total dibayar</th></tr></thead><tbody>{rows.map((row: any) => <tr key={row.period}><td>{row.period}</td><td>{row.order_count}</td><td>Rp {Number(row.gross_subtotal ?? 0).toLocaleString('id-ID')}</td><td>Rp {Number(row.platform_commission ?? 0).toLocaleString('id-ID')}</td><td>Rp {Number(row.pickup_fees ?? 0).toLocaleString('id-ID')}</td><td>Rp {Number(row.total_paid ?? 0).toLocaleString('id-ID')}</td></tr>)}</tbody></table>{!rows.length && <div className="empty-state"><p className="section-note">Belum ada data komisi.</p></div>}</section></main>;
}
