import { BuyerProfilePortal } from '@/components/BuyerPortals';
import { requireRole } from '@/lib/auth';

export default async function BuyerProfilePage() { const { supabase, user } = await requireRole(['pembeli']); const { data: profile } = await supabase.from('users').select('full_name,phone,address,district').eq('id', user.id).maybeSingle(); return <BuyerProfilePortal name={profile?.full_name ?? user.email?.split('@')[0] ?? 'Pembeli'} phone={profile?.phone} address={profile?.address} district={profile?.district} email={user.email ?? ''}/>; }
