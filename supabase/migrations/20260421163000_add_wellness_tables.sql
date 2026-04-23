create extension if not exists "pgcrypto";

create table if not exists public.mood_entries (
  id uuid primary key default gen_random_uuid(),
  mood_score int not null check (mood_score between 1 and 10),
  created_at timestamptz not null default now()
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  date date not null,
  time time not null,
  created_at timestamptz not null default now()
);
