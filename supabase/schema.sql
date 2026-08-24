-- Run this in the Supabase SQL editor (Project → SQL Editor → New query)
-- to create the leads table used by the landing page.

create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  source text not null default 'TikTok',
  campaign text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  created_at timestamptz not null default now()
);

create index if not exists leads_email_created_at_idx
  on public.leads (email, created_at desc);

create index if not exists leads_created_at_idx
  on public.leads (created_at desc);

-- Row Level Security: the app only ever writes/reads via the service
-- role key on the server, so no public policies are needed. Enabling
-- RLS with no policies blocks all client-side (anon key) access.
alter table public.leads enable row level security;
