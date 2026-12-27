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
  const { data, error } = await supabase.from('materials').select('id,name,approval_status,rejection_reason,stock,unit,price,created_at,suppliers(business_name)').order('created_at', { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data: data ?? [] });
}

export async function PATCH(request: Request) {
  const supabase = await adminClient();
  if (!supabase) return NextResponse.json({ error: 'Akses admin diperlukan.' }, { status: 403 });
  const body = await request.json();
  if (!body.id || !['approved', 'rejected'].includes(body.approvalStatus)) return NextResponse.json({ error: 'Status moderasi tidak valid.' }, { status: 400 });
  if (body.approvalStatus === 'rejected' && !String(body.rejectionReason ?? '').trim()) return NextResponse.json({ error: 'Alasan penolakan wajib diisi.' }, { status: 400 });
  const { data, error } = await supabase.from('materials').update({ approval_status: body.approvalStatus, rejection_reason: body.approvalStatus === 'rejected' ? String(body.rejectionReason).trim() : null, is_active: body.approvalStatus === 'approved' }).eq('id', body.id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}
