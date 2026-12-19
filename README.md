# urmusclemate web (Cloudflare Pages)

Small Vite + React site for `urmusclemate.com`:

- read-only landing page
- public opt-in Worldwide map with profile pictures and weekly ranks
- `/delete-account` — email OTP + permanent account deletion
- `/api/delete-account` — Cloudflare Pages Function; requests the OTP, verifies it,
  and calls the Supabase `delete-account` edge function with the user's token

The website has no sign-in, Google, Apple, or purchase flow. Those stay in the
mobile app. The map is public and shows only users who opt in inside the app.

## Local build

```bash
cd web
npm install
npm run build
```

## Cloudflare Pages

1. Cloudflare Dashboard → Workers & Pages → Create → Pages → connect the Git
   repository.
2. Build settings:
   - Root directory: `web`
   - Build command: `npm install && npm run build`
   - Build output: `dist`
3. Environment variables (Production and Preview):
   - `SUPABASE_URL=https://gpvithryqrakejjppvdp.supabase.co`
   - `SUPABASE_ANON_KEY=<the project anon key>`
   - `VITE_SUPABASE_URL=https://gpvithryqrakejjppvdp.supabase.co`
   - `VITE_SUPABASE_ANON_KEY=<the project anon key>`
4. After the first deploy, Pages → Custom domains → add `urmusclemate.com` and
   `www.urmusclemate.com`. Cloudflare DNS is already on the zone, so it creates
   the records automatically.
5. In Supabase → Authentication → URL Configuration:
   - Site URL: `https://urmusclemate.com`
   - No website OAuth redirect is required.
6. Test:
   - `https://urmusclemate.com/`
   - `https://urmusclemate.com/auth-callback?code=TEST` (should offer to open the app)
   - `https://urmusclemate.com/delete-account` with a test account.
7. Google Cloud OAuth redirect URI stays
   `https://gpvithryqrakejjppvdp.supabase.co/auth/v1/callback`; the web app is
   not the OAuth callback. To put the domain on Google's callback itself, add a
   Supabase custom domain (`auth.urmusclemate.com`).

The function requires no service-role key: verified users are deleted by the
existing `delete-account` edge function.

## Download analytics and admin dashboard

`/download` records an anonymous visit and store click: event type, platform and
an optional campaign slug. It stores no IP address, user agent, cookie or account
id. Share campaign links as `https://urmusclemate.com/download?src=<slug>`, with
a slug of 1-32 characters from `a-z 0-9 _ -` (for example `?src=tiktok`). The
dashboard Downloads tab lists views and clicks per slug. A view is one browser
session, not one person.

Deploy order. Run each step once.

1. Apply the migration `mobile/supabase/migrations/20261209120000_download_events.sql`.
2. Store the shared secret in Supabase Vault:
   `select vault.create_secret('<random 32+ characters>', 'DOWNLOAD_EVENT_SECRET');`
3. Add the same value to Cloudflare Pages as the environment variable
   `DOWNLOAD_EVENT_SECRET` (Production and Preview). Without it,
   `/api/download-event` answers 503.
4. Deploy the edge functions `admin-download-stats`, `admin-users` and
   `admin-delete-user`.
5. In Cloudflare, add a rate-limit rule for `/api/download-event`.
6. Deploy the site.

The admin gate accepts a confirmed email that is the owner address or carries
`app_metadata.admin = true`. Sign in at `/admin`: choose "Email me a code", then
enter the 6-digit code.
