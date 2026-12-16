-- MEXORY 2.0 — Supabase schema
-- Run the ENTIRE file in Supabase Dashboard > SQL Editor.
-- Security model: every business record belongs to auth.uid().
-- Never expose the Supabase service_role key in browser code.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'user' check (role in ('user','admin','owner')),
  created_at timestamptz not null default now()
);

create table if not exists public.licenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  plan text not null check (plan in ('starter','pro','business')),
  status text not null default 'active' check (status in ('pending','active','revoked')),
  note text,
  activated_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  description text not null,
  kind text not null check (kind in ('income','expense')),
  category text,
  entry_date date not null default current_date,
  amount numeric(12,2) not null check (amount > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  email text,
  company text,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  sku text,
  price numeric(12,2) not null default 0 check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  order_number text not null default upper(substr(replace(gen_random_uuid()::text,'-',''),1,8)),
  customer_name text not null,
  order_date date not null default current_date,
  amount numeric(12,2) not null check (amount >= 0),
  status text not null default 'pending' check (status in ('pending','paid','completed','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  due_date date,
  priority text not null default 'medium' check (priority in ('low','medium','high')),
  status text not null default 'pending' check (status in ('pending','completed')),
  created_at timestamptz not null default now()
);

create index if not exists transactions_user_created_idx on public.transactions(user_id, created_at desc);
create index if not exists customers_user_created_idx on public.customers(user_id, created_at desc);
create index if not exists products_user_created_idx on public.products(user_id, created_at desc);
create index if not exists orders_user_created_idx on public.orders(user_id, created_at desc);
create index if not exists tasks_user_created_idx on public.tasks(user_id, created_at desc);

-- Create profile automatically when a user signs up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name',''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Security-definer helper prevents recursive profile RLS.
create or replace function public.is_mexory_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role in ('owner','admin')
  );
$$;

-- RLS: users can read their own profile; only admins can view all profiles.
alter table public.profiles enable row level security;
drop policy if exists "profile read self or admin" on public.profiles;
create policy "profile read self or admin" on public.profiles
for select to authenticated using (id = (select auth.uid()) or public.is_mexory_admin());
-- No browser-side UPDATE policy is granted on profiles.
-- This prevents users from changing their own role or other protected profile fields.
-- Profile role changes happen only through the guarded admin function below.

-- Users can only see their own license; admins can manage all licenses.
alter table public.licenses enable row level security;
drop policy if exists "license read self or admin" on public.licenses;
create policy "license read self or admin" on public.licenses
for select to authenticated using (user_id = (select auth.uid()) or public.is_mexory_admin());
drop policy if exists "license admin manage" on public.licenses;
create policy "license admin manage" on public.licenses
for all to authenticated using (public.is_mexory_admin()) with check (public.is_mexory_admin());

-- Per-user private data policies.
do $$
declare t text;
begin
  foreach t in array array['transactions','customers','products','orders','tasks'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists %I on public.%I', t || '_select_own', t);
    execute format('create policy %I on public.%I for select to authenticated using (user_id = (select auth.uid()))', t || '_select_own', t);
    execute format('drop policy if exists %I on public.%I', t || '_insert_own', t);
    execute format('create policy %I on public.%I for insert to authenticated with check (user_id = (select auth.uid()))', t || '_insert_own', t);
    execute format('drop policy if exists %I on public.%I', t || '_update_own', t);
    execute format('create policy %I on public.%I for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t || '_update_own', t);
    execute format('drop policy if exists %I on public.%I', t || '_delete_own', t);
    execute format('create policy %I on public.%I for delete to authenticated using (user_id = (select auth.uid()))', t || '_delete_own', t);
  end loop;
end $$;

-- Admin directory view. It exposes only the columns required by the admin UI.
create or replace view public.admin_user_directory
with (security_barrier = true)
as
select p.id, p.full_name, p.role, u.email, u.created_at,
       l.plan, l.status as license_status
from public.profiles p
join auth.users u on u.id = p.id
left join public.licenses l on l.user_id = p.id
where public.is_mexory_admin();

grant select on public.admin_user_directory to authenticated;

-- Only an existing owner/admin can promote an already registered user by email.
create or replace function public.promote_user_to_admin(target_email text)
returns void language plpgsql security definer set search_path = ''
as $$
declare target_id uuid;
begin
  if not public.is_mexory_admin() then
    raise exception 'Not authorized';
  end if;
  select id into target_id from auth.users where lower(email) = lower(target_email);
  if target_id is null then raise exception 'No registered account found for that email'; end if;
  update public.profiles set role = 'admin' where id = target_id and role <> 'owner';
end;
$$;
revoke all on function public.promote_user_to_admin(text) from public;
grant execute on function public.promote_user_to_admin(text) to authenticated;

-- IMPORTANT FIRST ADMIN SETUP:
-- After you create your own account, run this query once, replacing the email.
-- It is intentionally not exposed to normal browser users.
-- update public.profiles p set role = 'owner'
-- from auth.users u where p.id = u.id and lower(u.email) = lower('YOUR-EMAIL@example.com');

-- Optional: add the profile table to Supabase Realtime only if you later need live updates.
