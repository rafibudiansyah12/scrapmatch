import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function requireRole(allowed: string[]) {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect('/masuk?error=Silakan%20masuk%20terlebih%20dahulu');
  const { data: profile } = await supabase.from('users').select('role').eq('id', auth.user.id).maybeSingle();
  if (!profile?.role || !allowed.includes(profile.role)) redirect('/?error=Akses%20tidak%20diizinkan');
  return { supabase, user: auth.user, role: profile.role };
}

export function safeReturnUrl(value: string | undefined, fallback = '/') {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : fallback;
}

export async function requireUser(returnUrl = '/') {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect(`/masuk?returnUrl=${encodeURIComponent(safeReturnUrl(returnUrl))}`);
  return { supabase, user: auth.user };
}
