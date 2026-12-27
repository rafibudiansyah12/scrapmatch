import { AdminDashboardOverview } from '@/components/AdminDashboardOverview';
import { requireRole } from '@/lib/auth';
import { getCommissionReport, getFactualImpactReport, getFinancialTraffic, getOperationalSummary, getUtilizationStats } from '@/lib/reports';

export default async function Admin() {
  const { supabase } = await requireRole(['admin']);
  const [commissions, impact, operations, utilization, traffic, pendingResult] = await Promise.all([
    getCommissionReport(), getFactualImpactReport(), getOperationalSummary(), getUtilizationStats(), getFinancialTraffic(),
    supabase.from('materials').select('id,name,grade,stock,unit,price,photo_url,location,categories(name),suppliers(business_name,district)').eq('approval_status', 'pending').order('created_at', { ascending: false }).limit(5),
  ]);
  const latest: any = commissions[0] ?? {};
  return <main className="admin-page admin-overview-page"><div className="admin-page-heading admin-overview-heading"><div><h1>Admin Panel — Ringkasan Operasional</h1><p className="section-note">Pantau aktivitas, moderasi bahan sisa, dan verifikasi mitra SCRAPMATCH</p></div><div className="admin-heading-actions"><select defaultValue="december"><option value="december">Desember 2026</option><option value="november">November 2026</option></select><a href="/dashboard/admin/pengaturan" className="btn">⚙ Pengaturan Komisi & Biaya</a><a href="/api/admin/export" className="btn primary-outline">⇩ Ekspor Laporan (CSV)</a></div></div><AdminDashboardOverview metrics={{ commission: Number(latest.platform_commission ?? 0), soldKg: Number(impact.recorded_sold_grams ?? 0) / 1000, pendingProducts: operations.pendingProducts }} pendingProducts={pendingResult.data ?? []} utilization={utilization} traffic={traffic}/></main>;
}
