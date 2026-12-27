-- SCRAPMATCH Prioritas 1: profile, operations, stock history, and transparent fees.
-- Run after supabase/schema.sql.

alter table public.suppliers
  add column if not exists business_type text,
  add column if not exists district text,
  add column if not exists description text;

alter table public.materials
  add column if not exists input_by_admin_id uuid references public.users(id),
  add column if not exists condition_note text,
  add column if not exists last_stock_updated_at timestamptz default now();

update public.materials
set grade = case
  when upper(coalesce(grade, '')) like '%A%' then 'A'
  when upper(coalesce(grade, '')) like '%B%' then 'B'
  else 'C'
end
where grade is null or grade not in ('A', 'B', 'C');

alter table public.materials drop constraint if exists materials_grade_check;
alter table public.materials add constraint materials_grade_check check (grade in ('A', 'B', 'C'));

create table if not exists public.stock_logs (
  id uuid primary key default gen_random_uuid(),
  material_id uuid not null references public.materials(id) on delete cascade,
  old_stock numeric not null,
  new_stock numeric not null,
  changed_by uuid references public.users(id),
  changed_at timestamptz not null default now(),
  note text
);

create or replace function public.log_material_stock_change() returns trigger
language plpgsql security definer as $$
begin
  if new.stock is distinct from old.stock then
    new.last_stock_updated_at = now();
    insert into public.stock_logs(material_id, old_stock, new_stock, changed_by)
    values (new.id, old.stock, new.stock, auth.uid());
  end if;
  return new;
end;
$$;

drop trigger if exists materials_stock_change on public.materials;
create trigger materials_stock_change
before update of stock on public.materials
for each row execute function public.log_material_stock_change();

create table if not exists public.supplier_schedules (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers(id) on delete cascade,
  scheduled_for date not null,
  frequency text,
  status text not null default 'Terjadwal' check (status in ('Terjadwal', 'Selesai', 'Ditunda')),
  notes text,
  created_by uuid references public.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.production_waste_logs (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers(id) on delete cascade,
  category_id uuid references public.categories(id),
  estimated_grams integer not null check (estimated_grams >= 0),
  recorded_for date not null default current_date,
  notes text,
  recorded_by uuid references public.users(id),
  created_at timestamptz not null default now()
);

alter table public.orders add column if not exists pickup_fee integer not null default 0 check (pickup_fee >= 0);
alter table public.orders drop column if exists total;
alter table public.orders add column total integer generated always as (subtotal + round(subtotal * 0.10)::integer + pickup_fee) stored;

alter table public.stock_logs enable row level security;
alter table public.supplier_schedules enable row level security;
alter table public.production_waste_logs enable row level security;

grant select on public.stock_logs to anon, authenticated;
grant select, insert, update, delete on public.supplier_schedules, public.production_waste_logs to authenticated;

drop policy if exists "public stock history" on public.stock_logs;
drop policy if exists "admin insert materials" on public.materials;
drop policy if exists "admin manage supplier schedules" on public.supplier_schedules;
drop policy if exists "admin manage waste logs" on public.production_waste_logs;
create policy "public stock history" on public.stock_logs for select using (true);
create policy "admin insert materials" on public.materials for insert with check (public.is_admin());
create policy "admin manage supplier schedules" on public.supplier_schedules for all using (public.is_admin()) with check (public.is_admin());
create policy "admin manage waste logs" on public.production_waste_logs for all using (public.is_admin()) with check (public.is_admin());

create index if not exists materials_district_idx on public.suppliers(district);
create index if not exists stock_logs_material_changed_idx on public.stock_logs(material_id, changed_at desc);
create index if not exists supplier_schedules_supplier_date_idx on public.supplier_schedules(supplier_id, scheduled_for desc);
create index if not exists production_waste_supplier_date_idx on public.production_waste_logs(supplier_id, recorded_for desc);
