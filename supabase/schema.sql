-- Hanta Design & Construction: complete schema and starter data.
-- Paste this file into the Supabase SQL Editor and run it as one transaction.
begin;

-- Hanta Design & Construction initial schema.
-- Public self-registration is intentionally disabled. Staff accounts are created
-- by an administrator; see README.md for first-admin setup.

create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create type public.profile_role as enum ('admin', 'staff');
create type public.project_status as enum ('completed', 'ongoing');
create type public.enquiry_status as enum ('new', 'contacted', 'quote_sent', 'won', 'lost');

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role public.profile_role not null default 'staff',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null,
  location text not null,
  year smallint,
  size text,
  status public.project_status not null default 'completed',
  summary text not null,
  description text,
  challenge text,
  solution text,
  cover_image_url text,
  is_published boolean not null default false,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint projects_slug_not_blank check (length(trim(slug)) > 0),
  constraint projects_title_not_blank check (length(trim(title)) > 0),
  constraint projects_year_valid check (year is null or year between 1900 and 2200)
);

create table public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  image_url text not null,
  caption text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint project_images_unique_asset unique (project_id, image_url)
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text not null,
  icon text,
  image_url text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint services_slug_not_blank check (length(trim(slug)) > 0),
  constraint services_title_not_blank check (length(trim(title)) > 0)
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  role text,
  message text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint testimonials_message_not_blank check (length(trim(message)) > 0)
);

create table public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  photo_url text,
  bio text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text not null,
  service text not null,
  location text,
  budget_range text,
  message text not null,
  -- Object path inside the private enquiry-files bucket, not a public URL.
  file_url text,
  status public.enquiry_status not null default 'new',
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint enquiries_full_name_not_blank check (length(trim(full_name)) > 0),
  constraint enquiries_phone_not_blank check (length(trim(phone)) > 0),
  constraint enquiries_email_not_blank check (length(trim(email)) > 0),
  constraint enquiries_service_not_blank check (length(trim(service)) > 0),
  constraint enquiries_message_not_blank check (length(trim(message)) > 0)
);

create table public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint site_settings_key_not_blank check (length(trim(key)) > 0)
);

create index projects_public_order_idx on public.projects (sort_order, created_at desc) where is_published;
create index projects_public_category_order_idx on public.projects (category, sort_order, created_at desc) where is_published;
create index projects_public_featured_idx on public.projects (sort_order, created_at desc) where is_published and is_featured;
create index project_images_project_order_idx on public.project_images (project_id, sort_order, created_at);
create index services_public_order_idx on public.services (sort_order, created_at desc) where is_published;
create index testimonials_public_created_idx on public.testimonials (created_at desc) where is_published;
create index team_members_public_order_idx on public.team_members (sort_order, created_at) where is_published;
create index enquiries_status_created_idx on public.enquiries (status, created_at desc);
create index enquiries_created_idx on public.enquiries (created_at desc);
create index enquiries_service_created_idx on public.enquiries (service, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := pg_catalog.now();
  return new;
end;
$$;

create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();
create trigger projects_set_updated_at before update on public.projects
for each row execute function public.set_updated_at();
create trigger project_images_set_updated_at before update on public.project_images
for each row execute function public.set_updated_at();
create trigger services_set_updated_at before update on public.services
for each row execute function public.set_updated_at();
create trigger testimonials_set_updated_at before update on public.testimonials
for each row execute function public.set_updated_at();
create trigger team_members_set_updated_at before update on public.team_members
for each row execute function public.set_updated_at();
create trigger enquiries_set_updated_at before update on public.enquiries
for each row execute function public.set_updated_at();
create trigger site_settings_set_updated_at before update on public.site_settings
for each row execute function public.set_updated_at();

-- Auth users created by an administrator receive a staff profile. Keep public
-- signups disabled in the hosted Auth settings to prevent public staff accounts.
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
create trigger on_auth_user_created
after insert on auth.users
for each row execute function private.handle_new_user();

create or replace function private.is_staff_or_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = (select auth.uid())
      and p.role in ('admin'::public.profile_role, 'staff'::public.profile_role)
  );
$$;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = (select auth.uid())
      and p.role = 'admin'::public.profile_role
  );
$$;

revoke all on function private.is_staff_or_admin() from public, anon, authenticated;
revoke all on function private.is_admin() from public, anon, authenticated;
grant execute on function private.is_staff_or_admin() to authenticated;
grant execute on function private.is_admin() to authenticated;

create or replace function private.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.role is distinct from old.role and not private.is_admin() then
    raise exception 'Only an admin can change profile roles';
  end if;
  return new;
end;
$$;

revoke all on function private.protect_profile_role() from public, anon, authenticated;
create trigger profiles_protect_role
before update of role on public.profiles
for each row execute function private.protect_profile_role();

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.team_members enable row level security;
alter table public.enquiries enable row level security;
alter table public.site_settings enable row level security;

create policy projects_public_read on public.projects
for select to anon, authenticated using (is_published);
create policy projects_staff_manage on public.projects
for all to authenticated
using ((select private.is_staff_or_admin()))
with check ((select private.is_staff_or_admin()));

create policy project_images_public_read on public.project_images
for select to anon, authenticated
using (exists (
  select 1 from public.projects p
  where p.id = project_images.project_id and p.is_published
));
create policy project_images_staff_manage on public.project_images
for all to authenticated
using ((select private.is_staff_or_admin()))
with check ((select private.is_staff_or_admin()));

create policy services_public_read on public.services
for select to anon, authenticated using (is_published);
create policy services_staff_manage on public.services
for all to authenticated
using ((select private.is_staff_or_admin()))
with check ((select private.is_staff_or_admin()));

create policy testimonials_public_read on public.testimonials
for select to anon, authenticated using (is_published);
create policy testimonials_staff_manage on public.testimonials
for all to authenticated
using ((select private.is_staff_or_admin()))
with check ((select private.is_staff_or_admin()));

create policy team_members_public_read on public.team_members
for select to anon, authenticated using (is_published);
create policy team_members_staff_manage on public.team_members
for all to authenticated
using ((select private.is_staff_or_admin()))
with check ((select private.is_staff_or_admin()));

create policy site_settings_public_read on public.site_settings
for select to anon, authenticated using (is_public);
create policy site_settings_staff_manage on public.site_settings
for all to authenticated
using ((select private.is_staff_or_admin()))
with check ((select private.is_staff_or_admin()));

create policy enquiries_public_insert on public.enquiries
for insert to anon
with check (status = 'new'::public.enquiry_status and internal_notes is null);
create policy enquiries_staff_manage on public.enquiries
for all to authenticated
using ((select private.is_staff_or_admin()))
with check ((select private.is_staff_or_admin()));

create policy profiles_read_self on public.profiles
for select to authenticated using (id = (select auth.uid()));
create policy profiles_admin_read on public.profiles
for select to authenticated using ((select private.is_admin()));
create policy profiles_update_self on public.profiles
for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));
create policy profiles_admin_manage on public.profiles
for all to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

-- Lock down table privileges as well as rows. The anonymous role can only
-- read published content and submit an enquiry, never inspect enquiry records.
revoke all on table public.profiles, public.projects, public.project_images,
  public.services, public.testimonials, public.team_members, public.enquiries,
  public.site_settings from public, anon, authenticated;

grant select on public.projects, public.project_images, public.services,
  public.testimonials, public.team_members, public.site_settings to anon;
grant insert (full_name, phone, email, service, location, budget_range, message, file_url)
  on public.enquiries to anon;

grant select, insert, update, delete on public.profiles, public.projects,
  public.project_images, public.services, public.testimonials, public.team_members,
  public.enquiries, public.site_settings to authenticated;

grant usage on type public.profile_role, public.project_status, public.enquiry_status
  to anon, authenticated;

-- Hanta project photos are publicly readable; private enquiry uploads are
-- visible only to staff. The enquiry bucket permits anonymous image/PDF uploads
-- for the public contact form, with a strict bucket-level size and MIME limit.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('project-images', 'project-images', true, 10485760,
   array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('enquiry-files', 'enquiry-files', false, 5242880,
   array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do update set
  name = excluded.name,
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy project_images_staff_upload on storage.objects
for insert to authenticated
with check (bucket_id = 'project-images' and (select private.is_staff_or_admin()));
create policy project_images_staff_read on storage.objects
for select to authenticated
using (bucket_id = 'project-images' and (select private.is_staff_or_admin()));
create policy project_images_staff_update on storage.objects
for update to authenticated
using (bucket_id = 'project-images' and (select private.is_staff_or_admin()))
with check (bucket_id = 'project-images' and (select private.is_staff_or_admin()));
create policy project_images_staff_delete on storage.objects
for delete to authenticated
using (bucket_id = 'project-images' and (select private.is_staff_or_admin()));

create policy enquiry_files_public_upload on storage.objects
for insert to anon
with check (bucket_id = 'enquiry-files');
create policy enquiry_files_staff_read on storage.objects
for select to authenticated
using (bucket_id = 'enquiry-files' and (select private.is_staff_or_admin()));
create policy enquiry_files_staff_upload on storage.objects
for insert to authenticated
with check (bucket_id = 'enquiry-files' and (select private.is_staff_or_admin()));
create policy enquiry_files_staff_update on storage.objects
for update to authenticated
using (bucket_id = 'enquiry-files' and (select private.is_staff_or_admin()))
with check (bucket_id = 'enquiry-files' and (select private.is_staff_or_admin()));
create policy enquiry_files_staff_delete on storage.objects
for delete to authenticated
using (bucket_id = 'enquiry-files' and (select private.is_staff_or_admin()));

-- Starter content
insert into public.projects (
  title, slug, category, location, year, size, status, summary, description,
  challenge, solution, cover_image_url, is_published, is_featured, sort_order
)
values
  (
    'Kololo Ridge Residence', 'kololo-ridge-residence', 'Residential', 'Kololo, Kampala', 2025,
    '560 m²', 'completed', 'A contemporary family home shaped around light, privacy, and the hillside view.',
    'A tailored family residence combining generous shared spaces with quieter private rooms.',
    'The sloping site called for careful planning to preserve the views while making every level practical.',
    'A stepped plan, durable local materials, and close coordination between design and construction.',
    'https://lh3.googleusercontent.com/aida/ALJJyrCiP238VyDOi9Yk-F1OjZQyjcKnXN7f6v2VR1ibHmFGwc9mDLIABHgo5kVkSjSxZFazIqssIgAsvzyWdTKONYw9Q-RGIia22V00HsgNgq_ImXVmtr_V24BpFfzGmR_mX4x5Tc9EKXMwBW4tUmTZMLjG9sw55etgdEhv1axzMwv6fDLxqqyYi5Tt8lducco0yL_owc78mUD75e_4giqpL_NyAIjjmAyzjp-ow_ySXvn6uOfQugGdj0XPPQ',
    true, true, 1
  ),
  (
    'Entebbe Commercial Plaza', 'entebbe-commercial-plaza', 'Commercial', 'Entebbe, Uganda', 2024,
    '1,800 m²', 'completed', 'A welcoming mixed-use destination with flexible retail and office spaces.',
    'A contemporary commercial building planned for everyday convenience and long-term flexibility.',
    'The brief required clear circulation and adaptable floor plates for several kinds of tenants.',
    'We paired a legible public frontage with flexible interior layouts and efficient services.',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
    true, true, 2
  ),
  (
    'Munyonyo Garden Villas', 'munyonyo-garden-villas', 'Residential', 'Munyonyo, Kampala', 2026,
    'Eight homes', 'ongoing', 'A small collection of garden homes designed for calm, connected living.',
    'A residential development with shaded outdoor areas, shared green space, and efficient layouts.',
    'The site needed to balance privacy for each home with a strong sense of community.',
    'Landscape-led planning creates individual outdoor rooms and a shared garden at the heart of the site.',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    true, false, 3
  )
on conflict (slug) do nothing;

insert into public.project_images (project_id, image_url, caption, sort_order)
select p.id, gallery.image_url, gallery.caption, gallery.sort_order
from (values
  ('kololo-ridge-residence', 'https://lh3.googleusercontent.com/aida/ALJJyrCiP238VyDOi9Yk-F1OjZQyjcKnXN7f6v2VR1ibHmFGwc9mDLIABHgo5kVkSjSxZFazIqssIgAsvzyWdTKONYw9Q-RGIia22V00HsgNgq_ImXVmtr_V24BpFfzGmR_mX4x5Tc9EKXMwBW4tUmTZMLjG9sw55etgdEhv1axzMwv6fDLxqqyYi5Tt8lducco0yL_owc78mUD75e_4giqpL_NyAIjjmAyzjp-ow_ySXvn6uOfQugGdj0XPPQ', 'Kololo Ridge Residence', 1),
  ('entebbe-commercial-plaza', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80', 'Entebbe Commercial Plaza', 1),
  ('munyonyo-garden-villas', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80', 'Munyonyo Garden Villas', 1)
) as gallery(slug, image_url, caption, sort_order)
join public.projects p on p.slug = gallery.slug
on conflict (project_id, image_url) do nothing;

insert into public.services (title, slug, description, icon, sort_order, is_published)
values
  ('Architectural Design', 'architectural-design', 'Thoughtful residential and commercial architecture, developed around your brief, site, and budget.', 'architecture', 1, true),
  ('Project Management', 'project-management', 'Practical planning, coordination, and oversight to keep your project moving with clarity.', 'event_note', 2, true),
  ('Turnkey Construction', 'turnkey-construction', 'End-to-end construction with careful workmanship, clear communication, and a reliable handover.', 'construction', 3, true),
  ('Interior Design', 'interior-design', 'Comfortable, considered interiors that bring together materials, light, and daily use.', 'chair', 4, true)
on conflict (slug) do nothing;

insert into public.site_settings (key, value, is_public)
values
  ('hero', '{"eyebrow":"Architecture & Turnkey Construction · Uganda","headline":"We Build Your Dream","subtext":"Precision architectural design, structural engineering, and full-cycle construction for residential and commercial landmarks across Kampala and East Africa.","primaryCta":"Get a Free Quote","secondaryCta":"View Our Projects"}'::jsonb, true),
  ('contacts', '{"phone":"","email":"","address":"Kampala, Uganda","whatsapp":""}'::jsonb, true),
  ('social_links', '{"facebook":"","instagram":"","linkedin":""}'::jsonb, true),
  ('stats', '{"yearsExperience":12,"projectsDelivered":48,"teamMembers":32,"clientCommitment":100}'::jsonb, true)
on conflict (key) do nothing;

commit;
