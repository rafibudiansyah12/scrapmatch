import { AdminMaterialEntry } from '@/components/AdminMaterialEntry';
import { getAdminSuppliers } from '@/lib/suppliers';
import { requireRole } from '@/lib/auth';

export default async function MaterialDataPage() { await requireRole(['admin']); const suppliers = await getAdminSuppliers(); return <AdminMaterialEntry suppliers={suppliers}/>; }
