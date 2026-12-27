import { BuyerOrdersPortal } from '@/components/BuyerPortals';
import { requireRole } from '@/lib/auth';

export default async function Buyer() {
  const { supabase, user } = await requireRole(['pembeli']);
  const { data: orders } = await supabase.from('orders').select('id,status,subtotal,platform_fee,pickup_fee,total,pickup_method,pickup_date,pickup_start_time,pickup_end_time,created_at,order_items(quantity,unit,unit_price,materials(name)),pickup_slots(pickup_date,start_time,end_time,pickup_locations(name,address))').eq('buyer_id', user.id).order('created_at', { ascending: false });
  return <BuyerOrdersPortal orders={orders ?? []}/>;
}
