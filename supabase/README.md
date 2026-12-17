# Supabase database

The initial schema is in `migrations/20261217110822_initial_hanta_schema.sql`; repeatable example content is in `seed.sql`.

## Apply directly in Supabase Studio

Open `schema.sql`, copy its full contents into the project's SQL Editor, and run it as one query. It includes both the schema migration and starter data.

If you plan to use the Supabase CLI for future changes, first link the project, then record this migration as already applied so the CLI does not try to create the schema a second time:

```sh
supabase link --project-ref <project-ref>
supabase migration repair --status applied 20261217110822 --remote
```

Only run the repair command after `schema.sql` completes successfully. Migration repair records history; it does not execute the SQL.

## Apply to a new Supabase project

1. Install the Supabase CLI and sign in with `supabase login`.
2. Link this folder to the target project with `supabase link --project-ref <project-ref>`.
3. Review the migration and seed rows, then run `supabase db push --remote`.
4. To include the sample content on the remote project, use `supabase db push --include-seed --remote` instead.

For local development, start the Supabase stack and run `supabase db reset`. This applies the migrations and the configured seed file.

## First administrator and account access

Public self-registration must be disabled in the hosted Supabase Auth settings. The profile trigger creates a staff profile for accounts created by an administrator. To create a user directly, open **Authentication → Users → Add user → Create user** and enter their email and password. Do not insert rows directly into `auth.users`. The first account should then be promoted to admin from the SQL editor:

```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'admin@example.com');
```

Other accounts created directly in the Dashboard or invited through Supabase Auth receive the `staff` role. Only an admin can change profile roles. In the hosted project's Auth settings, keep **Allow new users to sign up** disabled before applying the trigger migration. The local `config.toml` does not change project dashboard settings.

For password reset emails, add the local and deployed admin reset pages to the hosted project's Auth redirect URL allow list, for example `http://localhost:5173/admin/reset-password` and `https://your-domain.example/admin/reset-password`.

## Access model

- Anonymous visitors can read published projects, project images whose project is published, published services, testimonials, team members, and public site settings.
- Anonymous visitors can insert enquiries and upload an image or PDF (up to 5 MB) to the private `enquiry-files` bucket. They cannot read enquiries or download those files.
- Authenticated staff and admins can manage content, enquiries, and storage files. Admins manage profile roles.
- `project-images` is a public-read bucket with authenticated staff/admin writes. `enquiry-files` is private and readable only by staff/admin.

The enquiry `file_url` field stores the object's path in the private bucket. Generate a short-lived signed URL after authorizing the admin/staff request; do not store a long-lived public URL there.
