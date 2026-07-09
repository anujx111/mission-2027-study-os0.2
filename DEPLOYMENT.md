# Mission 2027 Study OS — Deployment Guide (for Anuj)

The app is designed to run in **three modes**, and it automatically detects
which mode it is in based on which environment variables are present:

| Mode | What works | Required keys |
|---|---|---|
| **Demo (default)** | Full Study OS with local (device-only) storage, marketing site, print sheets | none |
| **Accounts** | Everything above + sign-in/sign-up and cloud sync across devices | Clerk + Supabase |
| **Full SaaS** | Everything above + paid plans, premium gating, admin revenue panel | Clerk + Supabase + Razorpay |

You never need to change code to switch modes — just add the keys below.
Copy `.env.example` to `.env.local` for local dev, or add each variable in
**Vercel → your project → Settings → Environment Variables** for production.

> **Never commit `.env.local` or paste secret keys into the code.** Only
> variables prefixed `NEXT_PUBLIC_` are safe to expose to the browser.

---

## 1. Clerk (authentication) — free tier is enough

1. Go to <https://dashboard.clerk.com> and create an application
   (name: `Mission 2027`, enable **Email** sign-in).
2. In **API Keys**, copy:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` → starts with `pk_test_` / `pk_live_`
   - `CLERK_SECRET_KEY` → starts with `sk_test_` / `sk_live_`
3. Paste both into Vercel env vars (all environments).
4. That's it — the sign-in/sign-up pages at `/sign-in` and `/sign-up`,
   route protection for `/app`, and the account button activate automatically.

## 2. Supabase (cloud sync + admin data) — free tier is enough

1. Go to <https://supabase.com/dashboard> and create a project.
2. In **Project Settings → API**, copy:
   - `NEXT_PUBLIC_SUPABASE_URL` → `https://xxxx.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` → the `anon` `public` key
   - `SUPABASE_SERVICE_ROLE_KEY` → the `service_role` key (**secret — server only**)
3. Open **SQL Editor**, paste the entire contents of
   [`scripts/001_saas_schema.sql`](scripts/001_saas_schema.sql) and run it once.
   - This creates `user_state`, `payments`, `subscriptions`,
     `support_tickets`, `announcements` with RLS locked down
     (no public access; the app's server routes use the service key).
4. Add the three variables to Vercel.

## 3. Razorpay (payments) — needs KYC for live mode

1. Go to <https://dashboard.razorpay.com> and finish account activation.
2. In **Settings → API Keys**, generate a key pair and copy:
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID` → starts with `rzp_test_` / `rzp_live_`
   - `RAZORPAY_KEY_SECRET` → the secret half (**server only**)
3. In **Settings → Webhooks**, add a webhook:
   - URL: `https://YOUR-DOMAIN/api/webhooks/razorpay`
   - Events: `payment.captured`, `payment.failed`
   - Set a strong secret and copy it into `RAZORPAY_WEBHOOK_SECRET`.
4. Add all three variables to Vercel.
5. Pricing is defined in one place: `lib/saas-config.ts` (`PLANS`).
   Edit prices/features there only.

**Test mode:** use `rzp_test_` keys and Razorpay's test card
(`4111 1111 1111 1111`, any future expiry, any CVV) before going live.

## 4. Admin panel

- Set `ADMIN_EMAILS` to a comma-separated list of admin email addresses,
  e.g. `ADMIN_EMAILS=anuj@example.com`.
- Sign in with that email, then open `/admin` for users, revenue,
  subscriptions, support tickets and announcements.

## 5. Optional

- `NEXT_PUBLIC_SITE_URL` — your canonical production URL
  (e.g. `https://mission2027.in`). Used for Open Graph tags.
  On Vercel this is auto-detected, so you usually don't need it.

---

## Environment variable checklist

```
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_..........
CLERK_SECRET_KEY=sk_..........                  # secret

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ..........
SUPABASE_SERVICE_ROLE_KEY=eyJ..........         # secret

# Razorpay
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_..........
RAZORPAY_KEY_SECRET=..........                  # secret
RAZORPAY_WEBHOOK_SECRET=..........              # secret

# Admin
ADMIN_EMAILS=you@example.com
```

## How the fallbacks behave (so nothing ever breaks)

- **No Clerk keys** → no sign-in UI; Study OS runs with local storage and
  shows a "Local" chip; `/admin` explains what to configure.
- **Clerk but no Supabase** → sign-in works; sync silently stays off.
- **Clerk + Supabase but no Razorpay** → cloud sync is free for all
  signed-in users; pricing page buttons become "contact us" links.
- **All keys** → cloud sync becomes a premium feature, checkout goes live,
  webhook keeps the ledger consistent.

## Deploy

1. Push this project to GitHub (or use v0's Publish button).
2. Import into Vercel, add the env vars, deploy.
3. Run through the smoke test: sign up, complete a chapter, open the site
   on a second device and confirm the progress synced, make a test payment,
   check it appears in `/admin`.
