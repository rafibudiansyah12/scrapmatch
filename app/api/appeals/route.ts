import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: 'Silakan login terlebih dahulu.' }, { status: 401 });
  const body = await request.json();
  if (!String(body.reason ?? '').trim()) return NextResponse.json({ error: 'Penjelasan banding wajib diisi.' }, { status: 400 });
  const { data, error } = await supabase.from('account_appeals').insert({ user_id: auth.user.id, reason: body.reason, evidence_url: body.evidenceUrl || null }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data }, { status: 201 });
}
