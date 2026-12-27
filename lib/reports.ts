import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function getSupplierIncomeReport() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return [];
  try {
    const supabase = await createSupabaseServerClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return [];
    const { data: supplier } = await supabase.from('suppliers').select('id').eq('user_id', auth.user.id).maybeSingle();
    if (!supplier) return [];
    const { data } = await supabase.from('supplier_income_report').select('*').eq('supplier_id', supplier.id).order('period', { ascending: false });
    return data ?? [];
  } catch { return []; }
}

export async function getMaterialMovementSummary() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return [{ category_name: 'Kayu', incoming_grams: 18000, sold_grams: 12400, sold_orders: 8 }, { category_name: 'Kain', incoming_grams: 8200, sold_grams: 6400, sold_orders: 5 }];
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from('material_movement_summary').select('*').order('category_name');
    return data ?? [];
  } catch { return []; }
}

export async function getOperationalSummary() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return { openComplaints: 0, pendingSuppliers: 0, upcomingSchedules: 0, pendingProducts: 0, incomingOrders: 0, verifiedSuppliers: 0 };
  try {
    const supabase = await createSupabaseServerClient();
    const [complaints, suppliers, schedules, products, orders, verified] = await Promise.all([
      supabase.from('complaints').select('id', { count: 'exact', head: true }).in('status', ['Terbuka', 'Diproses']),
      supabase.from('suppliers').select('id', { count: 'exact', head: true }).eq('verification_status', 'menunggu'),
      supabase.from('supplier_schedules').select('id', { count: 'exact', head: true }).eq('status', 'Terjadwal').gte('scheduled_for', new Date().toISOString().slice(0, 10)),
      supabase.from('materials').select('id', { count: 'exact', head: true }).eq('approval_status', 'pending'),
      supabase.from('orders').select('id', { count: 'exact', head: true }).not('status', 'in', '(selesai,dibatalkan)'),
      supabase.from('suppliers').select('id', { count: 'exact', head: true }).eq('verification_status', 'terverifikasi'),
    ]);
    return { openComplaints: complaints.count ?? 0, pendingSuppliers: suppliers.count ?? 0, upcomingSchedules: schedules.count ?? 0, pendingProducts: products.count ?? 0, incomingOrders: orders.count ?? 0, verifiedSuppliers: verified.count ?? 0 };
  } catch { return { openComplaints: 0, pendingSuppliers: 0, upcomingSchedules: 0, pendingProducts: 0, incomingOrders: 0, verifiedSuppliers: 0 }; }
}

export async function getRecentOrders() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return [];
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from('orders').select('id,status,total,created_at').order('created_at', { ascending: false }).limit(8);
    return data ?? [];
  } catch { return []; }
}

export async function getFinancialTraffic() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return [];
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from('orders').select('created_at,subtotal_amount,subtotal,commission_amount,platform_fee,status').order('created_at', { ascending: false }).limit(180);
    return data ?? [];
  } catch { return []; }
}

export async function getCommissionReport() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return [{ period: 'Desember 2026', order_count: 8, gross_subtotal: 685000, platform_commission: 45000, pickup_fees: 0, total_paid: 730000 }];
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from('platform_commission_report').select('*').order('period', { ascending: false });
    return data ?? [];
  } catch { return []; }
}

export async function getUtilizationStats() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return [{ category_name: 'Kayu', active_materials: 3, current_stock_grams: 29000, sold_grams: 12400, sold_orders: 8 }, { category_name: 'Kain', active_materials: 1, current_stock_grams: 8200, sold_grams: 6400, sold_orders: 5 }];
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from('material_utilization_stats').select('*').order('category_name');
    return data ?? [];
  } catch { return []; }
}

export async function getFactualImpactReport() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return { recorded_incoming_grams: 26200, recorded_sold_grams: 18800, valid_order_count: 13, verified_supplier_count: 5, waste_record_count: 8 };
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from('factual_impact_report').select('*').maybeSingle();
    return data ?? { recorded_incoming_grams: 0, recorded_sold_grams: 0, valid_order_count: 0, verified_supplier_count: 0, waste_record_count: 0 };
  } catch { return { recorded_incoming_grams: 0, recorded_sold_grams: 0, valid_order_count: 0, verified_supplier_count: 0, waste_record_count: 0 }; }
}

export async function getScheduleCalendar() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return [{ id: 'demo-1', scheduled_for: '2027-01-02', status: 'Terjadwal', frequency: 'Mingguan', notes: 'Update stok Workshop Kayu Depok', suppliers: { business_name: 'Workshop Kayu Depok', district: 'Beji' } }];
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from('supplier_schedules').select('id,scheduled_for,frequency,status,notes,suppliers(business_name,district)').order('scheduled_for');
    return data ?? [];
  } catch { return []; }
}
