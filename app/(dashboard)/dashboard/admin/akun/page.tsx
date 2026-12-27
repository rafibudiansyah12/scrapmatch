import { AdminAccountManagement } from '@/components/AdminAccountManagement';
import { requireRole } from '@/lib/auth';

export default async function AccountsPage() { await requireRole(['admin']); return <main className="admin-page"><AdminAccountManagement/></main>; }
