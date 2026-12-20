-- KREO initial schema. Apply only to a new Supabase project after review.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'creator' check (role in ('creator','organizer','foodtruck','customer','admin')),
  bio text,
  city text,
  country_code text default 'SK',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  organizer_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  starts_at timestamptz,
  ends_at timestamptz,
  city text,
  country_code text default 'SK',
  status text not null default 'draft' check (status in ('draft','published','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.foodtrucks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  description text,
  menu jsonb not null default '[]'::jsonb,
  service_area text,
  public_contact text,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  price numeric(12,2),
  currency char(3) default 'EUR',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.events enable row level security;
alter table public.foodtrucks enable row level security;
alter table public.products enable row level security;

create policy "Profiles are publicly readable" on public.profiles for select using (true);
create policy "Users create own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Published events are public" on public.events for select using (status = 'published' or organizer_id = auth.uid());
create policy "Organizers manage own events" on public.events for all using (organizer_id = auth.uid()) with check (organizer_id = auth.uid());

create policy "Food truck profiles are public" on public.foodtrucks for select using (true);
create policy "Owners manage own foodtrucks" on public.foodtrucks for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy "Published products are public" on public.products for select using (status = 'published' or owner_id = auth.uid());
create policy "Owners manage own products" on public.products for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());

-- NOTE: Revisit public profile fields and all RLS policies before production.
-- Never grant anon/authenticated access to service-role secrets or payment tables.
