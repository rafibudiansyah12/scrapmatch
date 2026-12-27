-- Create public profiles automatically for email signups.
-- Run after 20261227_prioritas1.sql.

create or replace function public.handle_new_auth_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  selected_role public.app_role;
begin
  selected_role := case when new.raw_user_meta_data->>'role' = 'pemasok' then 'pemasok'::public.app_role else 'pembeli'::public.app_role end;
  insert into public.users(id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)), selected_role)
  on conflict (id) do nothing;
  if selected_role = 'pemasok' then
    insert into public.suppliers(user_id, business_name, business_type, district, city, description)
    values (new.id, coalesce(new.raw_user_meta_data->>'business_name', split_part(new.email, '@', 1)), new.raw_user_meta_data->>'business_type', new.raw_user_meta_data->>'district', coalesce(new.raw_user_meta_data->>'city', 'Depok'), new.raw_user_meta_data->>'description')
    on conflict (user_id) do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_auth_user();
