import { AdminAccountManagement } from '@/components/AdminAccountManagement';
import { requireRole } from '@/lib/auth';

export default async function AccountManagementPage() {
  await requireRole(['admin']);
  return <main className="container section"><AdminAccountManagement/></main>;
}
