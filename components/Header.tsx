import Link from 'next/link';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { BuyerMenu } from '@/components/BuyerMenu';

export async function Header(){
  let profile: { full_name?: string; role?: string } | null = null;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try { const supabase = await createSupabaseServerClient(); const { data: auth } = await supabase.auth.getUser(); if (auth.user) { const { data } = await supabase.from('users').select('full_name,role').eq('id', auth.user.id).maybeSingle(); profile = data; } } catch {}
  }
  return <header className="topbar"><div className="container nav"><Link href="/" className="brand"><span className="brand-mark">♻</span> SCRAPMATCH</Link><nav className="navlinks"><Link href="/bahan">Katalog Bahan</Link><Link href="/drop-jumat">Ambil & Kirim</Link><Link href="/papan-dicari">Papan Dicari</Link><Link href="/resep">Inspirasi Karya</Link><Link href="/bantuan">Bantuan</Link></nav>{profile?.role === 'pembeli' ? <BuyerMenu name={profile.full_name ?? 'Pembeli'}/> : <div className="guest-actions"><Link href="/masuk" className="pill">Masuk / Daftar</Link><Link href="/masuk?role=pemasok" className="pill primary">Daftar Pemasok</Link></div>}</div></header>;
}
