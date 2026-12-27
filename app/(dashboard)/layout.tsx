import { redirect } from 'next/navigation';
import { DashboardBar } from '@/components/DashboardBar';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { AccountStatusBanner } from '@/components/AccountStatusBanner';

export default async function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect('/masuk?error=Silakan%20masuk%20terlebih%20dahulu');
  const { data: profile } = await supabase.from('users').select('role,full_name,phone,account_status,suspended_reason').eq('id', auth.user.id).maybeSingle();
  const role = profile?.role;
  if (!role) redirect('/masuk?error=Profil%20akun%20belum%20terdaftar');
  const displayName = profile?.full_name?.trim() || auth.user.email?.split('@')[0] || 'Admin';
  return <>{role !== 'pemasok' && <DashboardBar role={role} name={displayName} photoUrl={auth.user.user_metadata?.avatar_url ?? undefined}/>}<AccountStatusBanner status={profile.account_status ?? 'active'} reason={profile.suspended_reason}/>{children}</>;
}
