import { createSupabaseServerClient } from '@/lib/supabase/server';
import { materials as demoMaterials } from '@/lib/data';

export type MaterialView = typeof demoMaterials[number] & {
  conditionNote?: string;
  district?: string;
  supplierId?: string;
  lastStockUpdatedAt?: string;
};

function demoView(material: typeof demoMaterials[number]): MaterialView {
  return { ...material, grade: String(material.grade).replace('Grade ', '').split('/')[0], conditionNote: material.condition, district: material.location.split(',')[0].trim(), supplierId: material.id, lastStockUpdatedAt: '2026-12-25T09:00:00+07:00' } as MaterialView;
}

function toView(row: any): MaterialView {
  const demo = demoMaterials.find(item => item.name.toLowerCase() === String(row.name ?? '').toLowerCase()) ?? demoMaterials[0];
  const supplier = Array.isArray(row.suppliers) ? row.suppliers[0] : row.suppliers;
  const category = Array.isArray(row.categories) ? row.categories[0] : row.categories;
  const stockNumber = Number(row.stock ?? 0);
  return {
    ...demo,
    id: row.id,
    name: row.name,
    category: category?.name ?? demo.category,
    condition: row.condition ?? demo.condition,
    conditionNote: row.condition_note ?? `Kondisi: ${row.condition ?? demo.condition}.`,
    grade: row.grade ?? (String(demo.grade).includes('A') ? 'A' : 'B'),
    unit: row.unit ?? demo.unit,
    stock: `${stockNumber.toLocaleString('id-ID')} ${row.unit ?? demo.unit}`,
    stockGrams: Number(row.stock_grams ?? demo.stockGrams),
    price: `Rp ${Number(row.price ?? demo.priceValue).toLocaleString('id-ID')} / ${row.price_unit?.replace('per ', '') ?? demo.unit}`,
    priceValue: Number(row.price ?? demo.priceValue),
    supplier: supplier?.business_name ?? demo.supplier,
    supplierId: row.supplier_id,
    location: row.location ?? supplier?.city ?? demo.location,
    district: supplier?.district ?? String(row.location ?? demo.location).split(',')[0].trim(),
    lastStockUpdatedAt: row.last_stock_updated_at,
    desc: row.description ?? demo.desc,
    image: row.photo_url?.[0] || demo.image,
    pickup: row.pickup_methods?.join(' / ') ?? demo.pickup
  };
}

export async function getMaterials(district?: string): Promise<MaterialView[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return (district ? demoMaterials.filter(material => material.location.startsWith(district)).map(demoView) : demoMaterials.map(demoView));
  try {
    const supabase = await createSupabaseServerClient();
    let query = supabase.from('materials').select('id,supplier_id,name,description,condition,condition_note,grade,unit,stock,stock_grams,last_stock_updated_at,price,price_unit,photo_url,location,pickup_methods,approval_status,categories(name,slug),suppliers!inner(business_name,city,district,verification_status,users!inner(account_status))').eq('is_active', true).eq('approval_status', 'approved').eq('suppliers.verification_status', 'terverifikasi').eq('suppliers.users.account_status', 'active').order('created_at', { ascending: false });
    if (district) query = query.eq('suppliers.district', district);
    const { data, error } = await query;
    if (error) return [];
    if (!data?.length) return [];
    return data.map(toView);
  } catch { return []; }
}

export async function getMaterial(id: string): Promise<MaterialView | undefined> {
  const all = await getMaterials();
  return all.find(material => material.id === id) ?? (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? demoMaterials.map(demoView).find(material => material.id === id) : undefined);
}
