-- ZUBBA first milestone: passenger ride requests.
-- Run this in the Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.ride_requests (
  id uuid primary key default gen_random_uuid(),
  passenger_name text not null check (char_length(passenger_name) between 2 and 100),
  passenger_phone text not null check (char_length(passenger_phone) between 9 and 25),
  pickup text not null check (char_length(pickup) between 1 and 250),
  destination text not null check (char_length(destination) between 1 and 250),
  notes text check (notes is null or char_length(notes) <= 300),
  status text not null default 'pending'
    check (status in ('pending', 'accepted', 'declined', 'cancelled', 'completed')),
  created_at timestamptz not null default now()
);

-- Do not expose passenger data to anonymous clients.
alter table public.ride_requests enable row level security;
revoke all on public.ride_requests from anon, authenticated;
-- Inserts are performed by the server route using the anon key.
-- For production, replace this initial pattern with authenticated passenger
-- accounts and a narrowly scoped server-side insert policy / Edge Function.
