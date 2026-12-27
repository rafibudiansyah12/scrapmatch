-- Auth profile flow and strict buyer order visibility.
alter table public.users add column if not exists phone text;

drop policy if exists "buyer own orders" on public.orders;
create policy "buyer own orders" on public.orders for select using (buyer_id = auth.uid());
drop policy if exists "admin all orders" on public.orders;
create policy "admin all orders" on public.orders for all using (public.is_admin()) with check (public.is_admin());
