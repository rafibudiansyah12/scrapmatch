import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: 'Silakan masuk untuk memberi ulasan.' }, { status: 401 });
  const body = await request.json();
  const rating = Number(body.rating);
  if (!body.orderId || !body.supplierId || rating < 1 || rating > 5) return NextResponse.json({ error: 'Pesanan, pemasok, dan rating 1–5 wajib diisi.' }, { status: 400 });
  const { data: order } = await supabase.from('orders').select('id,status,buyer_id').eq('id', body.orderId).eq('buyer_id', auth.user.id).eq('status', 'selesai').maybeSingle();
  if (!order) return NextResponse.json({ error: 'Ulasan hanya dapat dibuat untuk pesanan selesai milik sendiri.' }, { status: 403 });
  const { data, error } = await supabase.from('reviews').insert({ order_id: body.orderId, buyer_id: auth.user.id, supplier_id: body.supplierId, rating, body: body.body ?? '' }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data }, { status: 201 });
}
