# Uncle T Media Standard

---

### Built with creativity by Uncle T Media

Thank you for downloading this project!

We create modern, creative, and customizable website templates to help businesses and individuals establish their online presence.

**Need help customizing this template or building something unique? We'd love to hear from you!**

**Website:** https://www.uncletmedia.com

**Email:** info@uncletmedia.com

**Telegram:** @uncletmedia747

If you use this template, have questions, or need a custom website, feel free to get in touch. We'd be happy to work with you!

**Uncle T Media — You Choose. We Create. Everyone Grows.**

*Let's build something great together.*

© 2026 Uncle T Media. All rights reserved.

A reusable website starter built on the same core stack as the Uncle T Media reference project: TanStack Start, React, TypeScript, Vite, Tailwind CSS, shadcn/ui conventions, and Supabase. It is intentionally a neutral foundation, not a business website.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Start developing

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. TanStack Start uses file-based routes in `src/routes`; the starter home component is in `src/index.tsx`. There is no separate `App.tsx` or manual React mount because TanStack Start owns the application entry and routing.

## Validate

```powershell
npm run typecheck
npm run lint
npm run build
```

Use `npm run format` to format files and `npm run preview` to preview a production build.

## Supabase setup (optional)

The site can run without Supabase credentials. Supabase is initialized lazily, so the starter UI does not attempt a connection or crash when variables are absent. Auth helpers report an actionable setup error if called before configuration.

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from your Supabase project's API settings.
3. Restart the dev server.
4. Configure the matching redirect URLs in Supabase Auth for the project’s local and deployed origins.

Only the project's public URL and publishable/anon key belong in client-side `VITE_` variables. Never put a service-role key, database password, or other secret in a `VITE_` variable. `supabase/migrations` and `supabase/functions` are ready for project-specific backend work.

## Reusing this starter

- Replace the starter content in `src/index.tsx`; add page routes under `src/routes`.
- Put shared presentation components in `src/components`, hooks in `src/hooks`, and application helpers in `src/lib`.
- Use `src/index.css` for design tokens and global styles, and extend `src/types/database.ts` with generated Supabase types when you add a schema.
- Update the app title and description in `src/routes/__root.tsx`.
- Keep credentials in local environment files or your deployment platform's secret manager.

TanStack Start and the Vite config follow the reference project's Cloudflare/Nitro-capable setup. Choose and configure the deployment target when a new site is created.
