import { BuyerCheckout } from '@/components/BuyerCheckout';
import { requireUser } from '@/lib/auth';

export default async function Cart() { const { supabase, user } = await requireUser('/keranjang'); const { data: profile } = await supabase.from('users').select('full_name,phone').eq('id', user.id).maybeSingle(); return <BuyerCheckout name={profile?.full_name ?? user.email?.split('@')[0]} phone={profile?.phone}/>; }
