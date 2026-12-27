import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

async function context() {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { supabase, user: null, supplier: null };
  const { data: user } = await supabase.from('users').select('account_status').eq('id', auth.user.id).maybeSingle();
  const { data: supplier } = await supabase.from('suppliers').select('id').eq('user_id', auth.user.id).maybeSingle();
  return { supabase, user, supplier };
}

export async function POST(request: Request) {
  const { supabase, user, supplier } = await context();
  if (!user || !supplier) return NextResponse.json({ error: 'Profil pemasok belum tersedia.' }, { status: 403 });
  if (user.account_status !== 'active') return NextResponse.json({ error: 'Akun pemasok tidak aktif sehingga tidak dapat mengunggah produk.' }, { status: 403 });
  const body = await request.json();
  if (!body.categoryId || !body.name || !body.price) return NextResponse.json({ error: 'Kategori, nama material, dan harga wajib diisi.' }, { status: 400 });
  const { data, error } = await supabase.from('materials').insert({ supplier_id: supplier.id, category_id: body.categoryId, name: String(body.name).trim(), description: body.description ?? '', condition: body.condition ?? 'Bekas produksi', condition_note: body.conditionNote ?? '', grade: body.grade ?? 'B', unit: body.unit ?? 'kg', stock: Number(body.stock ?? 0), stock_grams: Number(body.stockGrams ?? 0), price: Number(body.price), price_unit: body.priceUnit ?? 'per kg', location: body.location ?? 'Depok', pickup_methods: body.pickupMethods ?? ['self_pickup'], approval_status: 'pending', is_active: false }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const { supabase, user, supplier } = await context();
  if (!user || !supplier) return NextResponse.json({ error: 'Profil pemasok belum tersedia.' }, { status: 403 });
  if (user.account_status !== 'active') return NextResponse.json({ error: 'Akun pemasok tidak aktif.' }, { status: 403 });
  const body = await request.json();
  const values = { pickup_address: body.pickupAddress ?? '', city: body.city ?? '', district: body.district ?? '', operating_hours: body.operatingHours ?? '', service_tier: body.serviceTier ?? 'mandiri' };
  const { data, error } = await supabase.from('suppliers').update(values).eq('id', supplier.id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}
