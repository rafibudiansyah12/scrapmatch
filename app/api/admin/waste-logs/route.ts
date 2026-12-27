import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data: isAdmin } = await supabase.rpc('is_admin');
  if (!isAdmin) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const { data, error } = await supabase.from('production_waste_logs').select('id,supplier_id,estimated_grams,recorded_for,notes,suppliers(business_name),categories(name)').order('recorded_for', { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: isAdmin } = await supabase.rpc('is_admin');
  if (!isAdmin) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const body = await request.json();
  const { data: user } = await supabase.auth.getUser();
  const { data, error } = await supabase.from('production_waste_logs').insert({ supplier_id: body.supplierId, category_id: body.categoryId || null, estimated_grams: Number(body.estimatedGrams), recorded_for: body.recordedFor, notes: body.notes, recorded_by: user.user?.id });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data }, { status: 201 });
}
