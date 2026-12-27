import { BuyerRequestPortal } from '@/components/BuyerPortals';
import { requireRole } from '@/lib/auth';

export default async function BuyerRequestPage() { await requireRole(['pembeli']); return <BuyerRequestPortal/>; }
