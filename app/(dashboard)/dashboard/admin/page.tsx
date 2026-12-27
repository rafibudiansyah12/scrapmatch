import { AdminDashboardOverview } from '@/components/AdminDashboardOverview';
import { AdminPeriodFilter } from '@/components/AdminPeriodFilter';
import { requireRole } from '@/lib/auth';
import { getCommissionReport, getFactualImpactReport, getFinancialTraffic, getOperationalSummary, getUtilizationStats } from '@/lib/reports';

export default async function Admin() {
  const { supabase } = await requireRole(['admin']);
  const [commissions, impact, operations, utilization, traffic, pendingResult, pendingSuppliersResult] = await Promise.all([
    getCommissionReport(), getFactualImpactReport(), getOperationalSummary(), getUtilizationStats(), getFinancialTraffic(),
    supabase.from('materials').select('id,name,grade,stock,unit,price,photo_url,location,categories(name),suppliers(business_name,district)').eq('approval_status', 'pending').order('created_at', { ascending: false }).limit(5),
    supabase.from('suppliers').select('id,business_name,district,city,verification_status').eq('verification_status', 'menunggu').limit(5),
  ]);
  const latest: any = commissions[0] ?? {};
  return <main className="admin-page admin-overview-page"><div className="admin-page-heading admin-overview-heading"><div><h1>Ringkasan Operasional</h1></div><div className="admin-heading-actions"><AdminPeriodFilter /><a href="/dashboard/admin/pengaturan" className="btn">⚙ Pengaturan Komisi & Biaya</a><a href="/api/admin/export" className="btn primary-outline">⇩ Ekspor Laporan (CSV)</a></div></div><AdminDashboardOverview metrics={{ commission: Number(latest.platform_commission ?? 0), soldKg: Number(impact.recorded_sold_grams ?? 0) / 1000, pendingProducts: operations.pendingProducts }} pendingProducts={pendingResult.data ?? []} pendingSuppliers={pendingSuppliersResult.data ?? []} utilization={utilization} traffic={traffic}/></main>;
}
