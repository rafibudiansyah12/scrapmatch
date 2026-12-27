import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { safeReturnUrl } from '@/lib/auth';

async function saveProfile(formData: FormData) {
  'use server';
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect('/masuk');
  const role = String(formData.get('role') ?? 'pembeli') === 'pemasok' ? 'pemasok' : 'pembeli';
  const fullName = String(formData.get('fullName') ?? '').trim();
  const phone = String(formData.get('phone') ?? '').trim();
  const returnUrl = safeReturnUrl(String(formData.get('returnUrl') ?? '/'));
  if (!fullName || !phone) redirect(`/lengkapi-profil?error=Nama%20dan%20nomor%20WhatsApp%20wajib%20diisi&returnUrl=${encodeURIComponent(returnUrl)}`);
  const { error } = await supabase.from('users').update({ full_name: fullName, phone, role }).eq('id', auth.user.id);
  if (error) redirect(`/lengkapi-profil?error=${encodeURIComponent(error.message)}&returnUrl=${encodeURIComponent(returnUrl)}`);
  if (role === 'pemasok') {
    await supabase.from('suppliers').update({ business_name: String(formData.get('businessName') || fullName), district: formData.get('district'), city: 'Depok' }).eq('user_id', auth.user.id);
  }
  redirect(role === 'pemasok' ? '/dashboard/pemasok' : returnUrl);
}

export default async function CompleteProfile({ searchParams }: { searchParams?: Promise<{ error?: string; returnUrl?: string }> }) {
  const params = await searchParams;
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect('/masuk');
  const { data: profile } = await supabase.from('users').select('full_name,phone,role').eq('id', auth.user.id).maybeSingle();
  const returnUrl = safeReturnUrl(params?.returnUrl);
  return <main className="container section"><div className="panel profile-onboarding"><div className="eyebrow">Langkah terakhir</div><h1>Lengkapi profilmu</h1><p className="sub" style={{ margin: 0 }}>Data ini membantu kami mengatur pesanan, pengambilan, dan komunikasi pemasok.</p>{params?.error && <div className="notice login-error">{params.error}</div>}<form action={saveProfile}><input type="hidden" name="returnUrl" value={returnUrl}/><label className="field">Peran<select name="role" defaultValue={profile?.role === 'pemasok' ? 'pemasok' : 'pembeli'}><option value="pembeli">Pembeli</option><option value="pemasok">Pemasok / UMKM</option></select></label><label className="field">Nama lengkap<input name="fullName" defaultValue={profile?.full_name ?? ''} required/></label><label className="field">Nomor WhatsApp<input name="phone" type="tel" defaultValue={profile?.phone ?? ''} placeholder="08xxxxxxxxxx" required/></label><label className="field">Nama usaha (untuk pemasok)<input name="businessName" placeholder="Nama workshop / UMKM"/></label><label className="field">Kecamatan Depok<input name="district" placeholder="Beji, Cimanggis, Sukmajaya, dll."/></label><button className="btn primary" style={{ width: '100%', marginTop: 8 }}>Simpan dan lanjutkan</button></form></div></main>;
}
