import { AdminProductModeration } from '@/components/AdminProductModeration';
import { requireRole } from '@/lib/auth';

export default async function ProductModerationPage() { await requireRole(['admin']); return <main className="admin-page"><AdminProductModeration/></main>; }
