import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

async function getAdmin() { const supabase = await createSupabaseServerClient(); const { data } = await supabase.rpc('is_admin'); return data ? supabase : null; }

function clean(rows: any[]) {
  return rows.map(order => {
    const items = order.order_items ?? [];
    const supplier = items[0]?.materials?.suppliers;
    const subtotal = Number(order.subtotal_amount ?? order.subtotal ?? 0);
    const rate = Number(order.commission_rate ?? 0.05);
    const commission = Number(order.commission_amount ?? Math.round(subtotal * rate));
    return { ...order, supplier_name: supplier?.business_name ?? 'Pemasok', subtotal_amount: subtotal, commission_amount: commission, net_supplier_amount: Number(order.net_supplier_amount ?? subtotal - commission), has_open_complaint: (order.complaints ?? []).some((complaint: any) => complaint.status !== 'Selesai') };
  }).filter(order => !order.has_open_complaint);
}

export async function GET() {
  const supabase = await getAdmin();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const base = 'id,status,created_at,subtotal,subtotal_amount,commission_rate,commission_amount,net_supplier_amount,payout_status,payout_at,payout_proof_url,payout_note,order_items(quantity,unit_price,materials(name,suppliers(business_name))),complaints(status)';
  const [ready, history] = await Promise.all([
    supabase.from('orders').select(base).eq('status', 'selesai').eq('payout_status', 'pending').lte('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()).order('created_at', { ascending: false }),
    supabase.from('orders').select(base).eq('payout_status', 'paid').order('payout_at', { ascending: false }),
  ]);
  if (ready.error || history.error) return NextResponse.json({ error: ready.error?.message ?? history.error?.message }, { status: 400 });
  return NextResponse.json({ ready: clean(ready.data ?? []), history: clean(history.data ?? []) });
}

export async function PATCH(request: Request) {
  const supabase = await getAdmin();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const body = await request.json();
  if (!body.orderId) return NextResponse.json({ error: 'Nomor pesanan wajib diisi.' }, { status: 400 });
  const { data, error } = await supabase.from('orders').update({ payout_status: 'paid', payout_at: new Date().toISOString(), payout_proof_url: body.proofUrl ?? null, payout_note: body.note ?? null, escrow_status: 'released' }).eq('id', body.orderId).eq('status', 'selesai').eq('payout_status', 'pending').select('id,payout_status,payout_at').single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}
