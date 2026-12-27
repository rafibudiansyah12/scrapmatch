-- SCRAPMATCH: payout escrow dan pengaturan biaya Admin.

alter table public.orders
  add column if not exists payout_status text not null default 'pending',
  add column if not exists payout_at timestamptz,
  add column if not exists payout_proof_url text,
  add column if not exists payout_note text;
alter table public.orders drop constraint if exists orders_payout_status_check;
alter table public.orders add constraint orders_payout_status_check
  check (payout_status in ('pending', 'paid'));

create table if not exists public.app_settings (
  key text primary key,
  value text not null,
  updated_by uuid references public.users(id),
  updated_at timestamptz not null default now()
);
alter table public.app_settings enable row level security;
grant select on public.app_settings to authenticated;
grant insert, update on public.app_settings to authenticated;
drop policy if exists "admin manage app settings" on public.app_settings;
create policy "admin manage app settings" on public.app_settings for all
  using (public.is_admin()) with check (public.is_admin());
insert into public.app_settings(key, value) values
  ('commission_rate', '0.05'),
  ('service_fee_under_100k', '1500'),
  ('service_fee_over_100k', '2000')
on conflict (key) do nothing;

create index if not exists orders_payout_lookup_idx on public.orders(status, payout_status, created_at);
