import Link from 'next/link';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { PublicNavigation } from '@/components/PublicNavigation';

export async function Header(){
  let profile: { full_name?: string; role?: string } | null = null;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try { const supabase = await createSupabaseServerClient(); const { data: auth } = await supabase.auth.getUser(); if (auth.user) { const { data } = await supabase.from('users').select('full_name,role').eq('id', auth.user.id).maybeSingle(); profile = data; } } catch {}
  }
  return <header className="topbar landing-topbar"><div className="landing-container"><PublicNavigation buyerName={profile?.role === 'pembeli' ? profile.full_name ?? 'Pembeli' : undefined}/></div></header>;
}
