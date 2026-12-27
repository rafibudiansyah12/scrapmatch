-- SCRAPMATCH: moderasi produk, pickup pemasok, dan biaya pilot.
-- Jalankan setelah migrasi akun/profile sebelumnya.

alter type public.order_status add value if not exists 'diterima';

alter table public.materials
  add column if not exists approval_status text not null default 'pending',
  add column if not exists rejection_reason text;
alter table public.materials drop constraint if exists materials_approval_status_check;
alter table public.materials add constraint materials_approval_status_check
  check (approval_status in ('pending', 'approved', 'rejected'));

alter table public.suppliers
  add column if not exists pickup_address text,
  add column if not exists city text,
  add column if not exists district text,
  add column if not exists operating_hours text,
  add column if not exists service_tier text not null default 'mandiri';
alter table public.suppliers drop constraint if exists suppliers_service_tier_check;
alter table public.suppliers add constraint suppliers_service_tier_check
  check (service_tier in ('mandiri', 'online_assisted', 'field_assisted'));

alter table public.orders
  add column if not exists subtotal_amount integer,
  add column if not exists commission_rate numeric(5,4) not null default 0.05,
  add column if not exists commission_amount integer not null default 0,
  add column if not exists service_fee integer not null default 0,
  add column if not exists shipping_fee integer not null default 0,
  add column if not exists total_amount integer,
  add column if not exists net_supplier_amount integer,
  add column if not exists escrow_status text not null default 'held',
  add column if not exists payment_mode text not null default 'midtrans_sandbox';
alter table public.orders drop constraint if exists orders_escrow_status_check;
alter table public.orders add constraint orders_escrow_status_check
  check (escrow_status in ('held', 'released', 'refunded'));
alter table public.orders drop constraint if exists orders_payment_mode_check;
alter table public.orders add constraint orders_payment_mode_check
  check (payment_mode in ('midtrans_sandbox', 'manual_escrow'));
alter table public.orders drop constraint if exists orders_commission_rate_check;
alter table public.orders add constraint orders_commission_rate_check
  check (commission_rate in (0.05, 0.07, 0.10));

update public.materials set approval_status = 'approved'
where approval_status = 'pending' and is_active = true;

drop policy if exists "verified active materials public" on public.materials;
create policy "approved active materials public" on public.materials for select using (
  (is_active and approval_status = 'approved' and exists (
    select 1 from public.suppliers s
    join public.users u on u.id = s.user_id
    where s.id = supplier_id and s.verification_status = 'terverifikasi'
      and u.account_status = 'active'
  ))
  or supplier_id in (select id from public.suppliers where user_id = auth.uid())
  or public.is_admin()
);

drop policy if exists "active supplier own material insert" on public.materials;
create policy "active supplier own material insert" on public.materials for insert with check (
  supplier_id in (select s.id from public.suppliers s join public.users u on u.id = s.user_id
    where s.user_id = auth.uid() and u.account_status = 'active')
);

create index if not exists materials_approval_status_idx on public.materials(approval_status, is_active);
