import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';

async function signIn(formData: FormData) {
  'use server';
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  if (!email || !password) redirect('/masuk?error=Email%20dan%20kata%20sandi%20wajib%20diisi');
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) redirect(`/masuk?error=${encodeURIComponent(error?.message ?? 'Login gagal')}`);
  const { data: profile } = await supabase.from('users').select('role').eq('id', data.user.id).maybeSingle();
  if (profile?.role === 'admin') redirect('/dashboard/admin');
  if (profile?.role === 'pemasok') redirect('/dashboard/pemasok');
  redirect('/dashboard/pembeli');
}

export default async function Login({ searchParams }: { searchParams?: Promise<{ error?: string }> }) {
  const params = await searchParams;
  return <main className="container section"><div className="panel" style={{ maxWidth: 440, margin: '20px auto' }}><div className="eyebrow">Selamat datang kembali</div><h2>Masuk ke SCRAPMATCH</h2>{params?.error && <div className="notice login-error">{params.error}</div>}<form action={signIn}><label className="field">Email<input name="email" type="email" placeholder="nama@email.com" autoComplete="email" required/></label><label className="field">Kata sandi<input name="password" type="password" placeholder="Kata sandi" autoComplete="current-password" required/></label><button className="btn primary" style={{ width: '100%', marginTop: 8 }}>Masuk</button></form><p className="section-note" style={{ textAlign: 'center', marginTop: 18 }}>Akun dibuat melalui Supabase Authentication. Pastikan akun sudah memiliki profil pada tabel <code>public.users</code>.</p></div></main>;
}
