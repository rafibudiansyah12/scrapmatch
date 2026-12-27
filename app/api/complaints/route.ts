import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: 'Silakan masuk untuk membuat komplain.' }, { status: 401 });
  const body = await request.json();
  if (!body.subject || !body.description) return NextResponse.json({ error: 'Subjek dan deskripsi wajib diisi.' }, { status: 400 });
  const { data, error } = await supabase.from('complaints').insert({ buyer_id: auth.user.id, order_id: body.orderId || null, supplier_id: body.supplierId || null, category: body.category ?? 'Pesanan', subject: body.subject, description: body.description }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data }, { status: 201 });
}

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data: isAdmin } = await supabase.rpc('is_admin');
  if (!isAdmin) return NextResponse.json({ error: 'Akses tim diperlukan.' }, { status: 403 });
  const { data, error } = await supabase.from('complaints').select('id,category,subject,description,status,created_at,users(full_name),suppliers(business_name)').order('created_at', { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function PATCH(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: isAdmin } = await supabase.rpc('is_admin');
  if (!isAdmin) return NextResponse.json({ error: 'Akses tim diperlukan.' }, { status: 403 });
  const body = await request.json();
  const { data: user } = await supabase.auth.getUser();
  const { data, error } = await supabase.from('complaints').update({ status: body.status, response: body.response, handled_by: user.user?.id, updated_at: new Date().toISOString() }).eq('id', body.id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}
