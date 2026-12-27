import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data: isAdmin } = await supabase.rpc('is_admin');
  if (!isAdmin) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const [suppliers, appeals, products, payouts] = await Promise.all([
    supabase.from('suppliers').select('id', { count: 'exact', head: true }).eq('verification_status', 'menunggu'),
    supabase.from('account_appeals').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('materials').select('id', { count: 'exact', head: true }).eq('approval_status', 'pending'),
    supabase.from('orders').select('id', { count: 'exact', head: true }).eq('status', 'selesai').eq('payout_status', 'pending').lte('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()),
  ]);
  return NextResponse.json({ accounts: (suppliers.count ?? 0) + (appeals.count ?? 0), products: products.count ?? 0, payouts: payouts.count ?? 0 });
}
