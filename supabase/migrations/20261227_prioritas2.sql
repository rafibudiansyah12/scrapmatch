-- SCRAPMATCH Prioritas 2: reviews, complaints, supplier reports, and operations summaries.
-- Run after 20261227_prioritas1.sql.

create table if not exists public.complaints (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete set null,
  buyer_id uuid not null references public.users(id) on delete cascade,
  supplier_id uuid references public.suppliers(id) on delete set null,
  category text not null default 'Pesanan',
  subject text not null,
  description text not null,
  status text not null default 'Terbuka' check (status in ('Terbuka', 'Diproses', 'Selesai')),
  response text,
  handled_by uuid references public.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.complaints enable row level security;
grant select, insert on public.complaints to authenticated;
grant update on public.complaints to authenticated;

create policy "buyer own complaints" on public.complaints for select using (buyer_id = auth.uid() or public.is_admin());
create policy "buyer create complaints" on public.complaints for insert with check (buyer_id = auth.uid());
create policy "admin manage complaints" on public.complaints for update using (public.is_admin()) with check (public.is_admin());

create policy "public review ratings" on public.reviews for select using (true);

create or replace view public.supplier_income_report as
select
  m.supplier_id,
  date_trunc('month', o.created_at)::date as period,
  count(distinct o.id)::integer as order_count,
  coalesce(sum(oi.quantity * oi.unit_price), 0)::integer as gross_sales,
  round(coalesce(sum(oi.quantity * oi.unit_price), 0) * 0.90)::integer as estimated_payout,
  coalesce(sum(oi.weight_grams * oi.quantity), 0)::integer as sold_weight_grams
from public.orders o
join public.order_items oi on oi.order_id = o.id
join public.materials m on m.id = oi.material_id
where o.status in ('dibayar', 'disiapkan', 'siap_diambil', 'selesai')
group by m.supplier_id, date_trunc('month', o.created_at)::date;

create or replace view public.material_movement_summary as
with incoming as (
  select category_id, sum(estimated_grams)::integer as incoming_grams
  from public.production_waste_logs
  group by category_id
), sold as (
  select m.category_id, sum(oi.weight_grams * oi.quantity)::integer as sold_grams, count(distinct oi.order_id)::integer as sold_orders
  from public.order_items oi
  join public.materials m on m.id = oi.material_id
  join public.orders o on o.id = oi.order_id
  where o.status in ('dibayar', 'disiapkan', 'siap_diambil', 'selesai')
  group by m.category_id
)
select c.id as category_id, c.name as category_name,
  coalesce(i.incoming_grams, 0)::integer as incoming_grams,
  coalesce(s.sold_grams, 0)::integer as sold_grams,
  coalesce(s.sold_orders, 0)::integer as sold_orders
from public.categories c
left join incoming i on i.category_id = c.id
left join sold s on s.category_id = c.id;

grant select on public.supplier_income_report, public.material_movement_summary to authenticated;

create index if not exists complaints_status_created_idx on public.complaints(status, created_at desc);
create index if not exists reviews_supplier_created_idx on public.reviews(supplier_id, created_at desc);
