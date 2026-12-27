import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const next = url.searchParams.get('next');
  if (!code) return NextResponse.redirect(new URL('/masuk?error=Kode%20Google%20tidak%20ditemukan', url.origin));
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) return NextResponse.redirect(new URL(`/masuk?error=${encodeURIComponent(error.message)}`, url.origin));
  const { data: auth } = await supabase.auth.getUser();
  const { data: profile } = auth.user ? await supabase.from('users').select('role').eq('id', auth.user.id).maybeSingle() : { data: null };
  const destination = next === '/dashboard/admin' && profile?.role !== 'admin' ? '/' : profile?.role === 'admin' ? '/dashboard/admin' : profile?.role === 'pemasok' ? '/dashboard/pemasok' : '/dashboard/pembeli';
  return NextResponse.redirect(new URL(destination, url.origin));
}
