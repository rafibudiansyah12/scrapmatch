import { SupplierWorkspace } from '@/components/SupplierWorkspace';
import { requireRole } from '@/lib/auth';
import { getSupplierIncomeReport } from '@/lib/reports';

export default async function Supplier() {
  const { supabase, user } = await requireRole(['pemasok']);
  const [{ data: supplier }, { data: profile }, { data: categories }, report] = await Promise.all([
    supabase.from('suppliers').select('id,business_name,verification_status,pickup_address,city,district,operating_hours,service_tier,users!inner(account_status)').eq('user_id', user.id).maybeSingle(),
    supabase.from('users').select('full_name').eq('id', user.id).maybeSingle(),
    supabase.from('categories').select('id,name,slug').order('name'),
    getSupplierIncomeReport(),
  ]);
  const supplierView = supplier ? { ...supplier, account_status: Array.isArray(supplier.users) ? supplier.users[0]?.account_status : (supplier.users as any)?.account_status } : null;
  const { data: materials } = supplier ? await supabase.from('materials').select('id,name,stock,unit,price,grade,approval_status,rejection_reason,last_stock_updated_at').eq('supplier_id', supplier.id).order('created_at', { ascending: false }) : { data: [] };
  return <SupplierWorkspace supplier={supplierView as any} materials={materials ?? []} report={report} displayName={profile?.full_name ?? user.email?.split('@')[0] ?? 'Mitra Pemasok'} categories={categories ?? []}/>;
}
