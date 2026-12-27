import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function getSupplierReviews(supplierId: string) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return { reviews: [], average: 0, count: 0 };
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from('reviews').select('id,rating,body,created_at,users(full_name)').eq('supplier_id', supplierId).order('created_at', { ascending: false });
    const reviews = data ?? [];
    return { reviews, average: reviews.length ? reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length : 0, count: reviews.length };
  } catch { return { reviews: [], average: 0, count: 0 }; }
}
