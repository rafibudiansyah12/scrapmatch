import { AdminPickupSchedule } from '@/components/AdminPickupSchedule';
import { getAdminSuppliers } from '@/lib/suppliers';
import { requireRole } from '@/lib/auth';

export default async function PickupSchedulePage() { await requireRole(['admin']); const suppliers = await getAdminSuppliers(); return <main className="admin-page"><div className="admin-page-heading"><div><div className="eyebrow">Operasional pickup</div><h1>Jadwal Pengambilan</h1><p className="section-note">Atur slot Titik Drop Terjadwal, COD, dan Kurir Mikro.</p></div></div><AdminPickupSchedule suppliers={suppliers}/></main>; }
