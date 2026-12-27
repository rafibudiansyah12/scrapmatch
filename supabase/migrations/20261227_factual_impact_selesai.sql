-- Correct factual PKM-K impact totals: only completed orders count as utilized material.
-- Run after 20261227_pickup_schedule.sql.

create or replace view public.factual_impact_report as
select
  (select coalesce(sum(estimated_grams), 0)::integer from public.production_waste_logs) as recorded_incoming_grams,
  (select coalesce(sum(oi.weight_grams * oi.quantity), 0)::integer
   from public.order_items oi
   join public.orders o on o.id = oi.order_id
   where o.status = 'selesai') as recorded_sold_grams,
  (select count(*)::integer from public.orders where status = 'selesai') as valid_order_count,
  (select count(*)::integer from public.suppliers where verification_status = 'terverifikasi') as verified_supplier_count,
  (select count(*)::integer from public.production_waste_logs) as waste_record_count;
