-- VAYORA DINING — Supabase Database Schema
-- Run this SQL inside your Supabase project's SQL Editor.

create extension if not exists "pgcrypto";

-- 1. Table Reservations
create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  confirmation_code text not null unique,
  guest_name text not null check (char_length(guest_name) between 2 and 120),
  phone text not null check (char_length(phone) between 7 and 25),
  email text not null check (position('@' in email) > 1),
  reservation_date date not null,
  reservation_time text not null,
  guests integer not null check (guests between 1 and 20),
  seating_preference text default 'Main Dining Room',
  occasion text,
  special_requests text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'seated', 'cancelled')),
  created_at timestamptz not null default now()
);

-- 2. Private Dining & Catering Inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  inquiry_type text not null default 'general' check (inquiry_type in ('general', 'private_dining', 'catering', 'feedback')),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (position('@' in email) > 1),
  phone text,
  event_date date,
  guest_count integer check (guest_count is null or guest_count between 1 and 2000),
  package_interest text,
  message text not null check (char_length(message) between 5 and 2000),
  status text not null default 'new' check (status in ('new', 'reviewed', 'responded', 'archived')),
  created_at timestamptz not null default now()
);

-- 3. VAYORA AI Concierge Chat Audit (optional, anonymized)
create table if not exists public.ai_chat_logs (
  id uuid primary key default gen_random_uuid(),
  session_id text,
  user_message text not null,
  assistant_reply text not null,
  model_used text,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_reservations_date on public.reservations (reservation_date);
create index if not exists idx_reservations_code on public.reservations (confirmation_code);
create index if not exists idx_inquiries_type_created on public.inquiries (inquiry_type, created_at desc);

-- Row Level Security (RLS)
alter table public.reservations enable row level security;
alter table public.inquiries enable row level security;
alter table public.ai_chat_logs enable row level security;

-- Lock down direct public reads; server API routes use the Service Role Key
-- (never expose SUPABASE_SERVICE_ROLE_KEY in NEXT_PUBLIC_* variables).
create policy "No public read on reservations"
  on public.reservations for select
  using (false);

create policy "No public read on inquiries"
  on public.inquiries for select
  using (false);

create policy "No public read on ai_chat_logs"
  on public.ai_chat_logs for select
  using (false);
