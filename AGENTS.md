# Hanta Design & Construction

Project: website and admin panel for an architecture and construction firm in Uganda. Tagline: “We Build Your Dream”.

## Stack

React, Vite, TypeScript, Tailwind CSS, React Router, Supabase (Postgres, Auth, Storage), TanStack Query, React Hook Form, Zod. Deploy on Vercel.

## Product and design

- Treat `Hanta desigs prompt codex.odt` as the staged build plan and `Hanta designs stitch.odt` as the source of UI designs.
- Match the Stitch layouts, spacing, colors, and typography closely; do not invent a different visual style.
- Brand colors: maroon `#8E1F1F`, charcoal `#2D2D2D`, white, warm grey `#F5F3F2`, border `#E2DEDC`.
- Headings use Playfair Display; body text uses Poppins.
- Build mobile-first and account for slow connections. Lazy-load images, use WebP, and code-split admin routes.
- Never expose secrets in the frontend. Only the Supabase publishable key (or legacy anon key) belongs client-side. Use local environment files and provide `.env.example`.
- Keep components small and reusable. Use `src/components`, `src/pages`, `src/admin`, `src/lib`, and `src/hooks`.
- Work in small steps; ask before major product decisions.

## Build workflow

After each task, run lint and build, fix errors, and summarize what changed.
