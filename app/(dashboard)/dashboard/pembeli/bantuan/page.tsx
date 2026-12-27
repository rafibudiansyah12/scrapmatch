import { BuyerHelpPortal } from '@/components/BuyerPortals';
import { requireRole } from '@/lib/auth';

export default async function BuyerHelpPage({ searchParams }: { searchParams?: Promise<{ orderId?: string }> }) { await requireRole(['pembeli']); const params = await searchParams; return <BuyerHelpPortal orderId={params?.orderId}/>; }
