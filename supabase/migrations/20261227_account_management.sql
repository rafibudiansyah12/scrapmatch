-- SCRAPMATCH account moderation and appeals.
-- Run after 20261227_auth_registration.sql and previous migrations.

alter table public.users
  add column if not exists email text,
  add column if not exists account_status text not null default 'active',
  add column if not exists suspended_reason text,
  add column if not exists suspended_at timestamptz;

alter table public.users drop constraint if exists users_account_status_check;
alter table public.users add constraint users_account_status_check check (account_status in ('active', 'suspended', 'banned'));

update public.users u
set email = a.email
from auth.users a
where u.id = a.id and (u.email is null or u.email <> a.email);

create or replace function public.sync_auth_user_email() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update public.users set email = new.email where id = new.id;
  return new;
end;
$$;

drop trigger if exists on_auth_user_email_updated on auth.users;
create trigger on_auth_user_email_updated
after insert or update of email on auth.users
for each row execute function public.sync_auth_user_email();

create table if not exists public.account_appeals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  reason text not null,
  evidence_url text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_note text,
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

alter table public.account_appeals enable row level security;
grant select, insert on public.account_appeals to authenticated;
grant update on public.account_appeals to authenticated;
create policy "users own appeals" on public.account_appeals for select using (user_id = auth.uid() or public.is_admin());
create policy "users create own appeals" on public.account_appeals for insert with check (user_id = auth.uid());
create policy "admin resolve appeals" on public.account_appeals for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "verified materials public" on public.materials;
create policy "verified active materials public" on public.materials for select using (
  (is_active and exists(
    select 1 from public.suppliers s
    join public.users u on u.id = s.user_id
    where s.id = supplier_id
      and s.verification_status = 'terverifikasi'
      and u.account_status = 'active'
  ))
  or supplier_id in (select id from public.suppliers where user_id = auth.uid())
  or public.is_admin()
);

drop policy if exists "supplier own material insert" on public.materials;
create policy "active supplier own material insert" on public.materials for insert with check (
  supplier_id in (select s.id from public.suppliers s join public.users u on u.id = s.user_id where s.user_id = auth.uid() and u.account_status = 'active')
);
drop policy if exists "supplier own material update" on public.materials;
create policy "active supplier own material update" on public.materials for update using (
  supplier_id in (select s.id from public.suppliers s join public.users u on u.id = s.user_id where s.user_id = auth.uid() and u.account_status = 'active') or public.is_admin()
) with check (
  supplier_id in (select s.id from public.suppliers s join public.users u on u.id = s.user_id where s.user_id = auth.uid() and u.account_status = 'active') or public.is_admin()
);

create index if not exists users_account_status_idx on public.users(account_status, role);
create index if not exists account_appeals_status_created_idx on public.account_appeals(status, created_at desc);
