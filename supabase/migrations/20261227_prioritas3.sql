-- SCRAPMATCH Prioritas 3: calendar, platform commission, factual utilization, and impact reporting.
-- Run after 20261227_prioritas2.sql.

create or replace view public.platform_commission_report as
select
  date_trunc('month', created_at)::date as period,
  count(*)::integer as order_count,
  coalesce(sum(subtotal), 0)::integer as gross_subtotal,
  coalesce(sum(platform_fee), 0)::integer as platform_commission,
  coalesce(sum(pickup_fee), 0)::integer as pickup_fees,
  coalesce(sum(total), 0)::integer as total_paid
from public.orders
where status in ('dibayar', 'disiapkan', 'siap_diambil', 'selesai')
group by date_trunc('month', created_at)::date;

create or replace view public.material_utilization_stats as
select
  m.category_id,
  c.name as category_name,
  count(distinct m.id)::integer as active_materials,
  coalesce(sum(m.stock_grams), 0)::integer as current_stock_grams,
  coalesce(sum(oi.weight_grams * oi.quantity) filter (where o.status in ('dibayar', 'disiapkan', 'siap_diambil', 'selesai')), 0)::integer as sold_grams,
  count(distinct o.id) filter (where o.status in ('dibayar', 'disiapkan', 'siap_diambil', 'selesai'))::integer as sold_orders
from public.materials m
left join public.categories c on c.id = m.category_id
left join public.order_items oi on oi.material_id = m.id
left join public.orders o on o.id = oi.order_id
where m.is_active = true
group by m.category_id, c.name;

create or replace view public.factual_impact_report as
select
  (select coalesce(sum(estimated_grams), 0)::integer from public.production_waste_logs) as recorded_incoming_grams,
  (select coalesce(sum(oi.weight_grams * oi.quantity), 0)::integer
   from public.order_items oi join public.orders o on o.id = oi.order_id
   where o.status in ('dibayar', 'disiapkan', 'siap_diambil', 'selesai')) as recorded_sold_grams,
  (select count(*)::integer from public.orders where status in ('dibayar', 'disiapkan', 'siap_diambil', 'selesai')) as valid_order_count,
  (select count(*)::integer from public.suppliers where verification_status = 'terverifikasi') as verified_supplier_count,
  (select count(*)::integer from public.production_waste_logs) as waste_record_count;

grant select on public.platform_commission_report, public.material_utilization_stats, public.factual_impact_report to authenticated;

create index if not exists supplier_schedules_calendar_idx on public.supplier_schedules(scheduled_for, status);
