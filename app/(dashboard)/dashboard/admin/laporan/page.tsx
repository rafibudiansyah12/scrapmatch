import { AdminReportsTabs } from '@/components/AdminReportsTabs';
import { requireRole } from '@/lib/auth';
import { getCommissionReport, getFactualImpactReport, getUtilizationStats } from '@/lib/reports';
import { AdminSettingsForm } from '@/components/AdminSettingsForm';

export default async function ReportsPage() { await requireRole(['admin']); const [commissions, statistics, impact] = await Promise.all([getCommissionReport(), getUtilizationStats(), getFactualImpactReport()]); return <main className="admin-page"><div className="admin-page-heading"><div><div className="eyebrow">Pelaporan platform</div><h1>Laporan & Dampak</h1><p className="section-note">Komisi, pemanfaatan kategori, dan dampak material faktual dalam satu halaman.</p></div></div><AdminReportsTabs commissions={commissions} statistics={statistics} impact={impact}/><AdminSettingsForm/></main>; }
