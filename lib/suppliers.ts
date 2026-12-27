import { createSupabaseServerClient } from '@/lib/supabase/server';
import { materials as demoMaterials } from '@/lib/data';

export type SupplierView = {
  id: string;
  businessName: string;
  businessType: string;
  district: string;
  city: string;
  address: string;
  description: string;
  verified: boolean;
  materials: any[];
};

function getDemoSupplier(id: string): SupplierView | undefined {
  const demoNames: Record<string, string> = { 'demo-workshop-kayu': 'Workshop Kayu Depok', 'demo-konveksi': 'Konveksi Depok Jaya', 'demo-akrilik': 'Akrilik Kreatif Cimanggis' };
  const businessName = demoNames[id];
  const demo = demoMaterials.find(material => material.supplier === businessName) ?? (businessName === 'Workshop Kayu Depok' ? demoMaterials.find(material => material.category === 'Kayu') : undefined);
  if (!demo) return undefined;
  return { id, businessName: demo.supplier, businessType: 'Workshop / UMKM lokal', district: demo.location.split(',')[0].trim(), city: 'Depok', address: demo.location, description: `Pemasok ${demo.category.toLowerCase()} dari produksi lokal Depok.`, verified: true, materials: demoMaterials.filter(material => material.supplier === demo.supplier) };
}

export async function getSupplier(id: string): Promise<SupplierView | undefined> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return getDemoSupplier(id);
  }
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.from('suppliers').select('id,business_name,business_type,district,city,address,description,verification_status,materials(id,supplier_id,name,description,condition,condition_note,grade,unit,stock,stock_grams,last_stock_updated_at,price,price_unit,photo_url,location,pickup_methods,categories(name,slug))').eq('id', id).maybeSingle();
    if (error || !data) return getDemoSupplier(id);
    return { id: data.id, businessName: data.business_name, businessType: data.business_type ?? 'Pemasok bahan sisa', district: data.district ?? '-', city: data.city ?? 'Depok', address: data.address ?? '-', description: data.description ?? 'Pemasok bahan sisa produksi lokal.', verified: data.verification_status === 'terverifikasi', materials: data.materials ?? [] };
  } catch { return getDemoSupplier(id); }
}

export async function getAdminSuppliers() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return [];
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from('suppliers').select('id,business_name,district').order('business_name');
  return data ?? [];
}

export async function getCurrentSupplier(userId: string) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return undefined;
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from('suppliers').select('id,business_name,business_type,district,city,verification_status').eq('user_id', userId).maybeSingle();
  return data ?? undefined;
}
