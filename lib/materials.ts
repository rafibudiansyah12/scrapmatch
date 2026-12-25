import { createSupabaseServerClient } from '@/lib/supabase/server';
import { materials as demoMaterials } from '@/lib/data';

export type MaterialView = typeof demoMaterials[number];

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
    grade: row.grade ?? demo.grade,
    unit: row.unit ?? demo.unit,
    stock: `${stockNumber.toLocaleString('id-ID')} ${row.unit ?? demo.unit}`,
    stockGrams: Number(row.stock_grams ?? demo.stockGrams),
    price: `Rp ${Number(row.price ?? demo.priceValue).toLocaleString('id-ID')} / ${row.price_unit?.replace('per ', '') ?? demo.unit}`,
    priceValue: Number(row.price ?? demo.priceValue),
    supplier: supplier?.business_name ?? demo.supplier,
    location: row.location ?? supplier?.city ?? demo.location,
    desc: row.description ?? demo.desc,
    image: row.photo_url?.[0] || demo.image,
    pickup: row.pickup_methods?.join(' / ') ?? demo.pickup
  };
}

export async function getMaterials(): Promise<MaterialView[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return demoMaterials;
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.from('materials').select('id,name,description,condition,grade,unit,stock,stock_grams,price,price_unit,photo_url,location,pickup_methods,categories(name,slug),suppliers(business_name,city)').eq('is_active', true).order('created_at', { ascending: false });
    if (error || !data?.length) return demoMaterials;
    return data.map(toView);
  } catch { return demoMaterials; }
}

export async function getMaterial(id: string): Promise<MaterialView | undefined> {
  const all = await getMaterials();
  return all.find(material => material.id === id) ?? demoMaterials.find(material => material.id === id);
}
