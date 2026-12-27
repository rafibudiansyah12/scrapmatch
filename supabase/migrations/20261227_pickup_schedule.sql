-- SCRAPMATCH: dynamic pickup schedule and admin-managed pickup slots.
-- Run after supabase/schema.sql and the existing Prioritas migrations.

create table if not exists public.pickup_locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text not null,
  district text,
  city text not null default 'Depok',
  notes text,
  is_active boolean not null default true,
  created_by uuid references public.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.pickup_slots (
  id uuid primary key default gen_random_uuid(),
  location_id uuid references public.pickup_locations(id) on delete set null,
  supplier_id uuid references public.suppliers(id) on delete set null,
  method text not null check (method in ('drop_jumat', 'self_pickup', 'kurir_mikro')),
  pickup_date date not null,
  start_time time not null,
  end_time time not null,
  capacity integer check (capacity is null or capacity > 0),
  booked_count integer not null default 0 check (booked_count >= 0),
  status text not null default 'Terjadwal' check (status in ('Terjadwal', 'Selesai', 'Ditunda', 'Ditutup')),
  notes text,
  created_by uuid references public.users(id),
  created_at timestamptz not null default now(),
  check (end_time > start_time),
  check (capacity is null or booked_count <= capacity)
);

create table if not exists public.supplier_operating_hours (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers(id) on delete cascade,
  day_of_week smallint not null check (day_of_week between 0 and 6),
  start_time time not null,
  end_time time not null,
  is_active boolean not null default true,
  notes text,
  created_by uuid references public.users(id),
  check (end_time > start_time)
);

alter table public.orders
  add column if not exists pickup_slot_id uuid references public.pickup_slots(id),
  add column if not exists pickup_date date,
  add column if not exists pickup_start_time time,
  add column if not exists pickup_end_time time;

alter table public.pickup_locations enable row level security;
alter table public.pickup_slots enable row level security;
alter table public.supplier_operating_hours enable row level security;

grant select on public.pickup_locations, public.pickup_slots to anon, authenticated;
grant select, insert, update, delete on public.pickup_locations, public.pickup_slots, public.supplier_operating_hours to authenticated;

create policy "public active pickup locations" on public.pickup_locations for select using (is_active or public.is_admin());
create policy "public available pickup slots" on public.pickup_slots for select using ((status = 'Terjadwal' and pickup_date >= current_date) or public.is_admin());
create policy "admin manage pickup locations" on public.pickup_locations for all using (public.is_admin()) with check (public.is_admin());
create policy "admin manage pickup slots" on public.pickup_slots for all using (public.is_admin()) with check (public.is_admin());
create policy "supplier or admin manage operating hours" on public.supplier_operating_hours for all using (public.is_admin() or supplier_id in (select id from public.suppliers where user_id = auth.uid())) with check (public.is_admin() or supplier_id in (select id from public.suppliers where user_id = auth.uid()));

create index if not exists pickup_slots_lookup_idx on public.pickup_slots(method, pickup_date, status);
create index if not exists pickup_locations_active_idx on public.pickup_locations(is_active, district);
create index if not exists supplier_operating_hours_lookup_idx on public.supplier_operating_hours(supplier_id, day_of_week, is_active);
