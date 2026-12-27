import Link from 'next/link';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { BuyerMenu } from '@/components/BuyerMenu';

export async function Header(){
  let profile: { full_name?: string; role?: string } | null = null;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try { const supabase = await createSupabaseServerClient(); const { data: auth } = await supabase.auth.getUser(); if (auth.user) { const { data } = await supabase.from('users').select('full_name,role').eq('id', auth.user.id).maybeSingle(); profile = data; } } catch {}
  }
  return <header className="topbar landing-topbar"><div className="landing-container landing-nav"><Link href="/" className="landing-brand"><span className="landing-brand-mark">♻</span><span><b>SCRAPMATCH</b><small>PLATFORM BAHAN SISA</small></span></Link><nav className="landing-navlinks"><Link href="/">Home</Link><Link href="/bahan">Katalog Bahan</Link><Link href="/papan-dicari">Papan Permintaan</Link><Link href="/drop-jumat">Ambil & Drop</Link><Link href="/resep">Inspirasi Karya</Link><Link href="/bantuan">Tentang Kami</Link></nav>{profile?.role === 'pembeli' ? <BuyerMenu name={profile.full_name ?? 'Pembeli'}/> : <div className="guest-actions"><Link href="/masuk" className="pill">Masuk / Daftar</Link><Link href="/masuk?role=pemasok" className="pill primary">Daftar Pemasok <span>→</span></Link></div>}</div></header>;
}
