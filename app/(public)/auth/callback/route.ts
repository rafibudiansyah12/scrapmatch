import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { safeReturnUrl } from '@/lib/auth';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const next = safeReturnUrl(url.searchParams.get('next') ?? undefined);
  if (!code) return NextResponse.redirect(new URL('/masuk?error=Kode%20Google%20tidak%20ditemukan', url.origin));
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) return NextResponse.redirect(new URL(`/masuk?error=${encodeURIComponent(error.message)}`, url.origin));
  const { data: auth } = await supabase.auth.getUser();
  const { data: profile } = auth.user ? await supabase.from('users').select('role').eq('id', auth.user.id).maybeSingle() : { data: null };
  if (profile?.role === 'admin') return NextResponse.redirect(new URL('/dashboard/admin', url.origin));
  if (!profile?.role || (profile.role !== 'admin' && !(await supabase.from('users').select('full_name,phone').eq('id', auth.user?.id ?? '').maybeSingle()).data?.phone)) return NextResponse.redirect(new URL(`/lengkapi-profil?returnUrl=${encodeURIComponent(next)}`, url.origin));
  const destination = profile.role === 'pemasok' ? '/dashboard/pemasok' : next;
  return NextResponse.redirect(new URL(destination, url.origin));
}
