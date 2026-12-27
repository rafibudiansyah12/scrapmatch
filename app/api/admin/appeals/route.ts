import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

async function adminClient() { const supabase = await createSupabaseServerClient(); const { data } = await supabase.rpc('is_admin'); return data ? supabase : null; }

export async function GET() {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const { data, error } = await supabase.from('account_appeals').select('id,user_id,reason,evidence_url,status,admin_note,created_at,resolved_at,users(full_name,email,role,account_status,suppliers(id))').order('created_at', { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data: data ?? [] });
}

export async function PATCH(request: Request) {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const body = await request.json();
  if (!['approved', 'rejected'].includes(body.status)) return NextResponse.json({ error: 'Status banding tidak valid.' }, { status: 400 });
  const { data: appeal, error: appealError } = await supabase.from('account_appeals').update({ status: body.status, admin_note: body.adminNote ?? null, resolved_at: new Date().toISOString() }).eq('id', body.id).select('user_id').single();
  if (appealError) return NextResponse.json({ error: appealError.message }, { status: 400 });
  if (body.status === 'approved') {
    await supabase.from('users').update({ account_status: 'active', suspended_reason: null, suspended_at: null }).eq('id', appeal.user_id);
    const { data: supplier } = await supabase.from('suppliers').select('id').eq('user_id', appeal.user_id).maybeSingle();
    if (supplier) await supabase.from('materials').update({ is_active: true }).eq('supplier_id', supplier.id);
  }
  return NextResponse.json({ ok: true });
}
