import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

async function adminClient() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.rpc('is_admin');
  return data ? supabase : null;
}

export async function GET() {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const { data, error } = await supabase.from('supplier_schedules').select('id,supplier_id,scheduled_for,frequency,status,notes,suppliers(business_name)').order('scheduled_for', { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function POST(request: Request) {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const body = await request.json();
  const { data, error } = await supabase.from('supplier_schedules').insert({ supplier_id: body.supplierId, scheduled_for: body.scheduledFor, frequency: body.frequency, status: body.status ?? 'Terjadwal', notes: body.notes });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const body = await request.json();
  const { data, error } = await supabase.from('supplier_schedules').update(body.values ?? {}).eq('id', body.id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function DELETE(request: Request) {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const { id } = await request.json();
  const { error } = await supabase.from('supplier_schedules').delete().eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
