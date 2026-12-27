import { requireRole } from '@/lib/auth';
import { getUtilizationStats } from '@/lib/reports';

export default async function UtilizationPage() {
  await requireRole(['admin']);
  const rows = await getUtilizationStats();
  return <main className="admin-page"><div className="admin-page-heading"><div><div className="eyebrow">Rekap material</div><h1>Statistik Pemanfaatan</h1><p className="section-note">Bandingkan stok aktif dengan material yang sudah terjual per kategori.</p></div></div><section className="panel table-scroll"><table className="table"><thead><tr><th>Kategori</th><th>Material aktif</th><th>Stok berjalan</th><th>Terjual</th><th>Pesanan</th></tr></thead><tbody>{rows.map((row: any) => <tr key={row.category_name}><td>{row.category_name}</td><td>{row.active_materials}</td><td>{Number(row.current_stock_grams ?? 0).toLocaleString('id-ID')} g</td><td>{Number(row.sold_grams ?? 0).toLocaleString('id-ID')} g</td><td>{row.sold_orders}</td></tr>)}</tbody></table>{!rows.length && <div className="empty-state"><p className="section-note">Belum ada statistik pemanfaatan.</p></div>}</section></main>;
}
