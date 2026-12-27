import { AdminSettingsForm } from '@/components/AdminSettingsForm';
import { requireRole } from '@/lib/auth';

export default async function PlatformSettingsPage() { await requireRole(['admin']); return <main className="admin-page"><div className="admin-page-heading"><div><div className="eyebrow">Konfigurasi platform</div><h1>Pengaturan Platform</h1><p className="section-note">Atur komisi pemasok dan biaya layanan platform.</p></div></div><AdminSettingsForm/></main>; }
