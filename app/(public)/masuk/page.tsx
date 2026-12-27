import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { safeReturnUrl } from '@/lib/auth';

async function signIn(formData: FormData) {
  'use server';
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const returnUrl = safeReturnUrl(String(formData.get('returnUrl') ?? '/'));
  if (!email || !password) redirect(`/masuk?error=Email%20dan%20kata%20sandi%20wajib%20diisi&returnUrl=${encodeURIComponent(returnUrl)}`);
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) redirect(`/masuk?error=${encodeURIComponent(error?.message ?? 'Login gagal')}&returnUrl=${encodeURIComponent(returnUrl)}`);
  const { data: profile } = await supabase.from('users').select('role').eq('id', data.user.id).maybeSingle();
  if (profile?.role === 'admin') redirect('/dashboard/admin');
  if (profile?.role === 'pemasok') redirect('/dashboard/pemasok');
  redirect(returnUrl);
}

async function signUp(formData: FormData) {
  'use server';
  const email = String(formData.get('signupEmail') ?? '').trim();
  const password = String(formData.get('signupPassword') ?? '');
  const fullName = String(formData.get('fullName') ?? '').trim();
  const role = String(formData.get('role') ?? 'pembeli');
  if (!email || password.length < 6 || !fullName) redirect('/masuk?error=Nama%2C%20email%2C%20dan%20password%20minimal%206%20karakter%20wajib%20diisi');
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName, role, business_name: formData.get('businessName'), business_type: formData.get('businessType'), district: formData.get('district'), city: 'Depok' } } });
  if (error) redirect(`/masuk?error=${encodeURIComponent(error.message)}`);
  if (data.session) redirect(role === 'pemasok' ? '/dashboard/pemasok' : '/dashboard/pembeli');
  redirect('/masuk?success=Akun%20berhasil%20dibuat.%20Periksa%20email%20untuk%20konfirmasi%20akun.');
}

async function signInWithGoogle(formData: FormData) {
  'use server';
  const returnUrl = safeReturnUrl(String(formData.get('returnUrl') ?? '/'));
  const supabase = await createSupabaseServerClient();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
  const { data, error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${appUrl}/auth/callback?next=${encodeURIComponent(returnUrl)}` } });
  if (error || !data.url) redirect(`/masuk?error=${encodeURIComponent(error?.message ?? 'Google login gagal')}`);
  redirect(data.url);
}

export default async function Login({ searchParams }: { searchParams?: Promise<{ error?: string; success?: string; returnUrl?: string; role?: string }> }) {
  const params = await searchParams;
  const returnUrl = safeReturnUrl(params?.returnUrl);
  return <main className="container section auth-page"><div className="auth-grid"><div className="panel"><div className="eyebrow">Selamat datang kembali</div><h2>Masuk ke SCRAPMATCH</h2>{params?.error && <div className="notice login-error">{params.error}</div>}{params?.success && <div className="notice">{params.success}</div>}<form action={signIn}><input type="hidden" name="returnUrl" value={returnUrl}/><label className="field">Email<input name="email" type="email" placeholder="nama@email.com" autoComplete="email" required/></label><label className="field">Kata sandi<input name="password" type="password" placeholder="Kata sandi" autoComplete="current-password" required/></label><button className="btn primary" style={{ width: '100%', marginTop: 8 }}>Masuk</button></form><div className="auth-divider"><span>atau</span></div><form action={signInWithGoogle}><input type="hidden" name="returnUrl" value={returnUrl}/><button className="btn google-btn" style={{ width: '100%' }}>G <span>Masuk dengan Google</span></button></form><p className="section-note" style={{ textAlign: 'center', marginTop: 18 }}>Admin dibuat oleh tim melalui Supabase. Pembeli dan pemasok dapat mendaftar di samping.</p></div><div className="panel"><div className="eyebrow">Buat akun baru</div><h2>Daftar di SCRAPMATCH</h2><form action={signUp}><label className="field">Nama lengkap<input name="fullName" required/></label><label className="field">Email<input name="signupEmail" type="email" required/></label><label className="field">Password<input name="signupPassword" type="password" minLength={6} required/></label><label className="field">Jenis akun<select name="role" defaultValue={params?.role === 'pemasok' ? 'pemasok' : 'pembeli'}><option value="pembeli">Pembeli</option><option value="pemasok">Pemasok</option></select></label><label className="field">Nama usaha pemasok (opsional)<input name="businessName" placeholder="Diisi jika pemasok"/></label><label className="field">Kecamatan Depok (opsional)<input name="district" placeholder="Beji, Cimanggis, dll."/></label><button className="btn" style={{ width: '100%', marginTop: 8 }}>Daftar</button></form><p className="section-note" style={{ marginTop: 14 }}>Akun admin tidak dapat dibuat dari halaman publik.</p></div></div></main>;
}
