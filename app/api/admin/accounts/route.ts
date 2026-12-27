import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

async function adminClient() { const supabase = await createSupabaseServerClient(); const { data } = await supabase.rpc('is_admin'); return data ? supabase : null; }

export async function GET(request: Request) {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const role = new URL(request.url).searchParams.get('role');
  let query = supabase.from('users').select('id,full_name,email,role,account_status,suspended_reason,created_at,suppliers(id,business_name)').in('role', ['pembeli', 'pemasok']).order('created_at', { ascending: false });
  if (role === 'pembeli' || role === 'pemasok') query = query.eq('role', role);
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data: data ?? [] });
}

export async function PATCH(request: Request) {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const body = await request.json();
  if (!body.userId || !['active', 'suspended', 'banned'].includes(body.accountStatus)) return NextResponse.json({ error: 'Status akun tidak valid.' }, { status: 400 });
  if (body.accountStatus !== 'active' && !String(body.reason ?? '').trim()) return NextResponse.json({ error: 'Alasan wajib diisi untuk akun yang ditangguhkan atau diblokir.' }, { status: 400 });
  const values = { account_status: body.accountStatus, suspended_reason: body.accountStatus === 'active' ? null : String(body.reason).trim(), suspended_at: body.accountStatus === 'active' ? null : new Date().toISOString() };
  const { data, error } = await supabase.from('users').update(values).eq('id', body.userId).select('id,account_status,suspended_reason').single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  const { data: supplier } = await supabase.from('suppliers').select('id').eq('user_id', body.userId).maybeSingle();
  if (supplier) await supabase.from('materials').update({ is_active: body.accountStatus === 'active' }).eq('supplier_id', supplier.id);
  return NextResponse.json({ data });
}
