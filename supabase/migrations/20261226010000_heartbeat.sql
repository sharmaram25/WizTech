-- Supabase pauses free projects that see too little database activity in a week.
-- .github/workflows/keep-alive.yml calls beat() several times a day.
-- last_beat_at shows when it last worked.

create table public.heartbeat (
  id           boolean primary key default true check (id),
  last_beat_at timestamptz not null default now()
);

insert into public.heartbeat default values;

create function public.beat()
returns timestamptz
language sql
security definer
set search_path = ''
as $$
  update public.heartbeat set last_beat_at = now() where id returning last_beat_at;
$$;

-- No policies: the table is only reachable through beat() and the dashboard.
alter table public.heartbeat enable row level security;
revoke all on public.heartbeat from anon, authenticated;
grant all on public.heartbeat to service_role;

revoke execute on function public.beat() from public;
grant execute on function public.beat() to anon, authenticated, service_role;
