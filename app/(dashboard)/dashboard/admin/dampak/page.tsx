import { requireRole } from '@/lib/auth';
import { getFactualImpactReport } from '@/lib/reports';

export default async function ImpactPage() {
  await requireRole(['admin']);
  const report = await getFactualImpactReport();
  return <main className="admin-page"><div className="admin-page-heading"><div><div className="eyebrow">Pelaporan faktual PKM-K</div><h1>Laporan Dampak</h1><p className="section-note">Hanya menampilkan berat material yang tercatat dari transaksi berstatus Selesai. Tidak ada klaim CO2.</p></div></div><section className="panel"><div className="impact-factual-grid"><span>Material masuk tercatat<b>{(Number(report.recorded_incoming_grams) / 1000).toLocaleString('id-ID')} kg</b></span><span>Material tersalurkan<b>{(Number(report.recorded_sold_grams) / 1000).toLocaleString('id-ID')} kg</b></span><span>Transaksi selesai<b>{report.valid_order_count}</b></span><span>Pencatatan sisa<b>{report.waste_record_count}</b></span></div></section></main>;
}
