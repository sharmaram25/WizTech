-- Phase 0: accounts, roles and first-party analytics.
-- Grants are written out in full so the result does not depend on project defaults.

-- Profiles -------------------------------------------------------------------

create table public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  name       text not null default '' check (char_length(name) <= 100),
  avatar_url text,
  bio        text not null default '' check (char_length(bio) <= 500),
  location   text not null default '' check (char_length(location) <= 100),
  website    text not null default '' check (char_length(website) <= 200),
  role       text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Security definer so that policies on profiles can call it without recursing.
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Every new account gets a profile. Role is never read from signup metadata,
-- because the person signing up controls it.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, name, avatar_url)
  values (
    new.id,
    left(coalesce(
      new.raw_user_meta_data ->> 'name',
      new.raw_user_meta_data ->> 'full_name',
      split_part(new.email, '@', 1),
      ''
    ), 100),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

revoke execute on function public.is_admin() from public, anon;
revoke execute on function public.set_updated_at() from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.is_admin() to authenticated, service_role;

alter table public.profiles enable row level security;

create policy "Read own profile, admins read all"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));

create policy "Update own profile, admins update all"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()))
  with check (id = (select auth.uid()) or (select public.is_admin()));

-- Column grants keep role out of reach, even for a user editing their own row.
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (name, avatar_url, bio, location, website) on public.profiles to authenticated;
grant all on public.profiles to service_role;

-- Analytics events -----------------------------------------------------------

create table public.analytics_events (
  id         bigint generated always as identity primary key,
  name       text not null check (char_length(name) between 1 and 64),
  params     jsonb not null default '{}' check (pg_column_size(params) <= 4096),
  path       text check (char_length(path) <= 300),
  user_id    uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index analytics_events_name_created_idx on public.analytics_events (name, created_at desc);
create index analytics_events_user_idx on public.analytics_events (user_id);

alter table public.analytics_events enable row level security;

create policy "Anyone can record an event as themselves"
  on public.analytics_events for insert to anon, authenticated
  with check (user_id is not distinct from (select auth.uid()));

create policy "Admins read events"
  on public.analytics_events for select to authenticated
  using ((select public.is_admin()));

revoke all on public.analytics_events from anon, authenticated;
grant insert (name, params, path) on public.analytics_events to anon, authenticated;
grant select on public.analytics_events to authenticated;
grant all on public.analytics_events to service_role;
