-- Role-based access control.
-- A role is a set of permissions, and every policy checks a permission, never a
-- role name. Giving a client a new role means adding rows here, not code.

create table public.roles (
  name  text primary key,
  label text not null
);

create table public.permissions (
  name        text primary key,
  description text not null
);

create table public.role_permissions (
  role       text not null references public.roles (name) on update cascade on delete cascade,
  permission text not null references public.permissions (name) on update cascade on delete cascade,
  primary key (role, permission)
);

insert into public.roles (name, label) values
  ('user', 'Customer'),
  ('staff', 'Staff'),
  ('admin', 'Administrator');

insert into public.permissions (name, description) values
  ('catalogue.manage', 'Add, edit and remove products, categories and reviews'),
  ('content.manage', 'Manage the blog, careers and community posts'),
  ('analytics.read', 'See analytics and logs'),
  ('settings.manage', 'Change the store name, logo and currency'),
  ('users.manage', 'See every account and change roles');

insert into public.role_permissions (role, permission)
select 'admin', name from public.permissions
union all
values ('staff', 'catalogue.manage'), ('staff', 'content.manage');

alter table public.profiles
  drop constraint profiles_role_check,
  add constraint profiles_role_fkey foreign key (role) references public.roles (name) on update cascade;

create index profiles_role_idx on public.profiles (role);

-- Security definer so that policies on profiles can call it without recursing.
create function public.has_permission(requested text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    join public.role_permissions rp on rp.role = p.role
    where p.id = (select auth.uid()) and rp.permission = requested
  );
$$;

-- What the signed-in person may do. The app and the API use this to decide what to
-- show and accept. The policies below still have the final say.
create function public.my_permissions()
returns text[]
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(array_agg(rp.permission order by rp.permission), '{}')
  from public.profiles p
  join public.role_permissions rp on rp.role = p.role
  where p.id = (select auth.uid());
$$;

-- Email addresses live in auth.users, which the browser cannot read.
create function public.list_users()
returns table (id uuid, email text, name text, role text, created_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  select p.id, u.email::text, p.name, p.role, p.created_at
  from public.profiles p
  join auth.users u on u.id = p.id
  where (select public.has_permission('users.manage'))
  order by p.created_at desc;
$$;

-- The only way to change a role from the app. Nobody can change their own, so an
-- administrator cannot lock everyone out by mistake.
create function public.set_user_role(target uuid, new_role text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.has_permission('users.manage') then
    raise exception 'You do not have permission to change roles' using errcode = '42501';
  end if;
  if target = (select auth.uid()) then
    raise exception 'You cannot change your own role' using errcode = '42501';
  end if;

  update public.profiles set role = new_role where id = target;

  if not found then
    raise exception 'User not found' using errcode = 'P0002';
  end if;
end;
$$;

revoke execute on function
  public.has_permission(text),
  public.my_permissions(),
  public.list_users(),
  public.set_user_role(uuid, text)
from public, anon;
grant execute on function
  public.has_permission(text),
  public.my_permissions(),
  public.list_users(),
  public.set_user_role(uuid, text)
to authenticated, service_role;

-- Move the foundation policies from "is an admin" to permissions.
drop policy "Read own profile, admins read all" on public.profiles;
drop policy "Update own profile, admins update all" on public.profiles;
drop policy "Admins read events" on public.analytics_events;
drop function public.is_admin();

create policy "Read own profile, user managers read all"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.has_permission('users.manage')));

create policy "Update own profile, user managers update all"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()) or (select public.has_permission('users.manage')))
  with check (id = (select auth.uid()) or (select public.has_permission('users.manage')));

create policy "Analytics readers read events"
  on public.analytics_events for select to authenticated
  using ((select public.has_permission('analytics.read')));

-- Signed-in people can see which roles exist. Only a migration can change them.
alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;

create policy "Read roles" on public.roles for select to authenticated using (true);
create policy "Read permissions" on public.permissions for select to authenticated using (true);
create policy "Read role permissions" on public.role_permissions for select to authenticated using (true);

revoke all on public.roles, public.permissions, public.role_permissions from anon, authenticated;
grant select on public.roles, public.permissions, public.role_permissions to authenticated;
grant all on public.roles, public.permissions, public.role_permissions to service_role;
