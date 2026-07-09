-- ============================================================
-- MISSION 2027 STUDY OS — Supabase schema
-- Run this once in the Supabase SQL editor (Dashboard -> SQL).
--
-- Security model: users authenticate with Clerk (not Supabase
-- Auth), so ALL access goes through the app's server API routes
-- using the service-role key. RLS is enabled with NO public
-- policies, which means the anon key can read/write NOTHING.
-- ============================================================

-- User study state (one row per Clerk user)
create table if not exists public.user_state (
  user_id text primary key,
  email text,
  name text,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Payments ledger (every Razorpay payment attempt/capture)
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  email text,
  plan text not null check (plan in ('monthly','yearly','lifetime')),
  order_id text not null,
  payment_id text,
  amount integer not null, -- paise
  status text not null default 'created' check (status in ('created','captured','failed','refunded')),
  created_at timestamptz not null default now()
);

-- Active entitlements (what the user currently has)
create table if not exists public.subscriptions (
  user_id text primary key,
  plan text not null check (plan in ('monthly','yearly','lifetime')),
  status text not null default 'active' check (status in ('active','cancelled','expired')),
  current_period_end timestamptz, -- null for lifetime
  updated_at timestamptz not null default now()
);

-- Support tickets from the contact form
create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id text,
  name text not null,
  email text not null,
  topic text not null,
  message text not null,
  status text not null default 'open' check (status in ('open','in_progress','resolved')),
  created_at timestamptz not null default now()
);

-- Announcements shown in the app (managed from admin panel)
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

-- Helpful indexes
create index if not exists payments_user_idx on public.payments (user_id, created_at desc);
create index if not exists tickets_status_idx on public.support_tickets (status, created_at desc);

-- Enable RLS everywhere; intentionally add NO policies so the anon
-- key has zero access. The app server uses the service-role key.
alter table public.user_state enable row level security;
alter table public.payments enable row level security;
alter table public.subscriptions enable row level security;
alter table public.support_tickets enable row level security;
alter table public.announcements enable row level security;
