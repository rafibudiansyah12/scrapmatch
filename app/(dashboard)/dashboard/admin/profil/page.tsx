import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { requireRole } from '@/lib/auth';

async function saveProfile(formData: FormData) {
  'use server';
  const supabase = await createSupabaseServerClient(); const { data: auth } = await supabase.auth.getUser(); if (!auth.user) redirect('/masuk');
  const fullName = String(formData.get('fullName') ?? '').trim(); const phone = String(formData.get('phone') ?? '').trim(); const photoUrl = String(formData.get('photoUrl') ?? '').trim();
  if (!fullName) redirect('/dashboard/admin/profil?error=Nama%20wajib%20diisi');
  await supabase.from('users').update({ full_name: fullName, phone, profile_photo_url: photoUrl || null }).eq('id', auth.user.id);
  await supabase.auth.updateUser({ data: { full_name: fullName, avatar_url: photoUrl || null } });
  redirect('/dashboard/admin/profil?success=Profil%20berhasil%20disimpan');
}

export default async function AdminProfilePage({ searchParams }: { searchParams?: Promise<{ error?: string; success?: string }> }) {
  const { supabase, user } = await requireRole(['admin']); const params = await searchParams; const { data: profile } = await supabase.from('users').select('full_name,phone,profile_photo_url').eq('id', user.id).maybeSingle();
  return <main className="admin-page"><div className="admin-page-heading"><div><div className="eyebrow">Akun Admin</div><h1>Pengaturan Profil</h1><p className="section-note">Perbarui identitas yang tampil di topbar Admin.</p></div></div><form className="panel admin-profile-form" action={saveProfile}><label className="field">Nama lengkap<input name="fullName" defaultValue={profile?.full_name ?? user.email?.split('@')[0] ?? ''} required/></label><label className="field">Nomor WhatsApp<input name="phone" type="tel" defaultValue={profile?.phone ?? ''} placeholder="08xxxxxxxxxx"/></label><label className="field">URL foto profil (opsional)<input name="photoUrl" type="url" defaultValue={profile?.profile_photo_url ?? ''} placeholder="https://..."/></label>{params?.error && <p className="login-error">{params.error}</p>}{params?.success && <p className="profile-success">{params.success}</p>}<button className="btn primary">Simpan Profil</button></form></main>;
}
