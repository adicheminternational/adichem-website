# Adichem Website

E-commerce site for Adichem International (fuel additives), built with Vite + React + TypeScript.

## Develop

```bash
npm install
cp .env.example .env
npm run dev
```

### Env

Synckerja (browser SDK only):

- `VITE_SYNCKERJA_API_BASE`
- `VITE_SYNCKERJA_SDK_TOKEN`
- `VITE_WHATSAPP_PHONE`

CMS (Adichem Supabase project — publishable/anon only):

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Never put Synckerja Server token or Supabase `service_role` / `sb_secret_*` in `VITE_*`.

### Production Synckerja checklist

1. Set the two Synckerja `VITE_*` vars in Vercel and redeploy.
2. Add production (and preview) origins on the SDK token allowed origins.
3. Smoke: live site → Network `traffic-logs` → HTTP 201.

## CMS (Batch B)

1. Apply SQL migrations in the **Adichem** Supabase project SQL editor (in order):
   - [`supabase/migrations/20261202100000_cms_blog_schema.sql`](supabase/migrations/20261202100000_cms_blog_schema.sql)
   - [`supabase/migrations/20261202120000_posts_monolingual_vialdi.sql`](supabase/migrations/20261202120000_posts_monolingual_vialdi.sql)
2. Bootstrap first admin (service role locally only):

```bash
$env:SUPABASE_URL="https://YOUR_ADICHEM_PROJECT.supabase.co"
$env:SUPABASE_SERVICE_ROLE_KEY="sb_secret_…"
$env:CMS_ADMIN_EMAIL="you@example.com"
$env:CMS_ADMIN_PASSWORD="strong-password"
npm run cms:bootstrap-admin
```

3. Open `/admin/login`, create posts, publish. Public list: `/news`, detail: `/news/:slug`.

## Structure

- `src/features/<page>` — one folder per route (`home`, `news`, `admin`, …)
- `src/shared` — AppShell, header/footer, i18n, Synckerja, Supabase/CMS helpers
- `src/app` — app entry, router, design tokens

Desktop and mobile views are separate files. Business logic lives in each feature hook.
