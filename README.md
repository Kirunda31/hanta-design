# Hanta Design & Construction

Website and admin workspace for Hanta Design & Construction, built with React, Vite, TypeScript, Tailwind CSS, and Supabase.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set the Supabase project URL and publishable key.
3. Start the app with `npm run dev`.

The public website runs at `http://localhost:5173`; the admin sign-in is at `/admin/login`.

The admin **Website content** section lets authorized staff update the home page hero and statistics, About page story and mission/vision, and Contact page introduction and studio details. Saved changes appear on the public site through Supabase.

## Supabase setup

The schema and starter content are in `supabase/schema.sql`. Apply it in the Supabase SQL Editor. Keep **Allow new users to sign up** disabled in the hosted project's Auth settings. Admin-created accounts receive a staff profile; promote the first administrator with the SQL in `supabase/README.md`.

See `supabase/README.md` for migration and access details.

## Commands

- `npm run dev` starts the Vite development server.
- `npm run lint` checks the code with ESLint.
- `npm run build` runs TypeScript checks and creates the production build.
