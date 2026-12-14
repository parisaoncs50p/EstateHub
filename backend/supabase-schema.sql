-- EstateHub schema for Supabase / PostgreSQL
-- Run this once in Supabase Dashboard -> SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  bio text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text not null default '',
  price numeric(18,2) not null default 0 check (price >= 0),
  city text not null,
  location text,
  latitude double precision,
  longitude double precision,
  bedrooms integer not null default 0 check (bedrooms >= 0),
  bathrooms integer not null default 0 check (bathrooms >= 0),
  parking integer not null default 0 check (parking >= 0),
  area numeric(12,2) not null default 0 check (area >= 0),
  features text[] not null default '{}',
  images text[] not null default '{}',
  property_type text not null check (property_type in ('apartment','villa','land','commercial')),
  transaction_type text not null check (transaction_type in ('sale','mortgage','rent')),
  status text not null default 'available' check (status in ('available','pending','sold','rented','inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Make this script safe to re-run on an existing early EstateHub schema.
alter table public.profiles add column if not exists full_name text not null default '';
alter table public.profiles add column if not exists bio text not null default '';
alter table public.profiles add column if not exists created_at timestamptz not null default now();
alter table public.profiles add column if not exists updated_at timestamptz not null default now();
alter table public.properties add column if not exists owner_id uuid references auth.users(id) on delete cascade;
alter table public.properties add column if not exists title text not null default '';
alter table public.properties add column if not exists description text not null default '';
alter table public.properties add column if not exists price numeric(18,2) not null default 0;
alter table public.properties add column if not exists city text not null default '';
alter table public.properties add column if not exists location text;
alter table public.properties add column if not exists latitude double precision;
alter table public.properties add column if not exists longitude double precision;
alter table public.properties add column if not exists bedrooms integer not null default 0;
alter table public.properties add column if not exists bathrooms integer not null default 0;
alter table public.properties add column if not exists parking integer not null default 0;
alter table public.properties add column if not exists area numeric(12,2) not null default 0;
alter table public.properties add column if not exists features text[] not null default '{}';
alter table public.properties add column if not exists images text[] not null default '{}';
alter table public.properties add column if not exists property_type text;
alter table public.properties add column if not exists transaction_type text;
alter table public.properties add column if not exists status text not null default 'available';
alter table public.properties add column if not exists updated_at timestamptz not null default now();

create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  property_id uuid not null references public.properties(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, property_id)
);

create index if not exists properties_status_created_idx on public.properties(status, created_at desc);
create index if not exists properties_owner_created_idx on public.properties(owner_id, created_at desc);
create index if not exists properties_city_idx on public.properties(city);
create index if not exists favorites_user_idx on public.favorites(user_id);

alter table public.profiles enable row level security;
alter table public.properties enable row level security;
alter table public.favorites enable row level security;

drop policy if exists "Profiles are readable by owner" on public.profiles;
create policy "Profiles are readable by owner" on public.profiles for select using (auth.uid() = id);
drop policy if exists "Profiles are insertable by owner" on public.profiles;
create policy "Profiles are insertable by owner" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "Profiles are updatable by owner" on public.profiles;
create policy "Profiles are updatable by owner" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Available properties are public" on public.properties;
create policy "Available properties are public" on public.properties for select using (status = 'available' or auth.uid() = owner_id);
drop policy if exists "Owners can insert properties" on public.properties;
create policy "Owners can insert properties" on public.properties for insert with check (auth.uid() = owner_id);
drop policy if exists "Owners can update properties" on public.properties;
create policy "Owners can update properties" on public.properties for update using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
drop policy if exists "Owners can delete properties" on public.properties;
create policy "Owners can delete properties" on public.properties for delete using (auth.uid() = owner_id);

drop policy if exists "Users manage their favorites" on public.favorites;
create policy "Users manage their favorites" on public.favorites for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();
