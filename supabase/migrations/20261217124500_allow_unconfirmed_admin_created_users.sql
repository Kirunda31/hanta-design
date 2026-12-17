-- Dashboard-created accounts may not have email_confirmed_at set immediately.
-- Keep public signups disabled in hosted Auth settings before applying this change.
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    nullif(pg_catalog.btrim(new.raw_user_meta_data ->> 'full_name'), ''),
    'staff'::public.profile_role
  );
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public, anon, authenticated;
