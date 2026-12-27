import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.supplierId || !body.categoryId || !body.name || !body.price) return NextResponse.json({ error: 'Pemasok, kategori, nama, dan harga wajib diisi.' }, { status: 400 });
  const supabase = await createSupabaseServerClient();
  const { data: isAdmin } = await supabase.rpc('is_admin');
  if (!isAdmin) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const { data: user } = await supabase.auth.getUser();
  const { data, error } = await supabase.from('materials').insert({ supplier_id: body.supplierId, category_id: body.categoryId, name: body.name, description: body.description ?? '', condition: body.condition ?? 'Bekas produksi', condition_note: body.conditionNote ?? '', grade: body.grade ?? 'B', unit: body.unit ?? 'kg', stock: Number(body.stock ?? 0), stock_grams: Number(body.stockGrams ?? 0), price: Number(body.price), price_unit: body.priceUnit ?? 'per kg', location: body.location ?? 'Depok', pickup_methods: body.pickupMethods ?? ['self_pickup'], input_by_admin_id: user.user?.id });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data }, { status: 201 });
}

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data: isAdmin } = await supabase.rpc('is_admin');
  if (!isAdmin) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const { data, error } = await supabase.from('materials').select('id,name,grade,stock,unit,price,created_at,input_by_admin_id,suppliers(business_name)').not('input_by_admin_id', 'is', null).order('created_at', { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data: data ?? [] });
}
