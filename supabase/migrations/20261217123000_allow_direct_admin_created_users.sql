-- Allow invited users and dashboard-created users whose email was confirmed
-- by an administrator. Keep public signups disabled in the hosted Auth settings.
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.invited_at is null and new.email_confirmed_at is null then
    raise exception 'Hanta accounts must be invited or created by an administrator with a confirmed email';
  end if;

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
