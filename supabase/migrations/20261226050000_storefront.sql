-- The storefront: colours, posts about products, and prices in rupees.

-- Colours --------------------------------------------------------------------------
-- tone is the background colour of a photo. The storefront paints the product's card
-- and page with it. accent is the store's own colour.

alter table public.products
  add column tone text check (tone ~ '^#[0-9a-f]{6}$');

alter table public.categories
  add column tone text check (tone ~ '^#[0-9a-f]{6}$');

alter table public.store_settings
  drop column hero_url,
  add column accent text not null default '#ff4a1c' check (accent ~ '^#[0-9a-f]{6}$');

grant insert (tone), update (tone) on public.products to authenticated;
grant insert (tone), update (tone) on public.categories to authenticated;
grant update (accent) on public.store_settings to authenticated;

-- India ----------------------------------------------------------------------------

alter table public.store_settings
  alter column currency set default 'INR',
  alter column locale set default 'en-IN';

update public.store_settings set currency = 'INR', locale = 'en-IN' where currency = 'USD';

-- Community --------------------------------------------------------------------------
-- by_team marks what the store's own people write. A post can name the product it is
-- about, which puts it on that product's page.

alter table public.posts
  add column by_team boolean not null default false,
  add column product_id uuid references public.products (id) on delete set null,
  alter column user_id set not null;

alter table public.comments
  add column by_team boolean not null default false,
  alter column user_id set not null;

create index posts_product_idx on public.posts (product_id);

grant insert (product_id) on public.posts to authenticated;

create or replace function public.set_author_name()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  select coalesce(nullif(p.name, ''), 'Member'), p.role <> 'user'
  into new.author_name, new.by_team
  from public.profiles p
  where p.id = new.user_id;
  return new;
end;
$$;

-- Store figures ------------------------------------------------------------------------
-- As before, with days that start at midnight in India.

create or replace function public.store_figures(days integer)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  zone constant text := 'Asia/Kolkata';
  since timestamptz := (
    date_trunc('day', now() at time zone zone) - (least(greatest(days, 1), 365) - 1) * interval '1 day'
  ) at time zone zone;
begin
  if not public.has_permission('analytics.read') then
    raise exception 'You do not have permission to see store figures' using errcode = '42501';
  end if;

  return jsonb_build_object(
    'accounts', (select count(*) from public.profiles),
    'new_accounts', (select count(*) from public.profiles where created_at >= since),
    'products', (select count(*) from public.products where is_active),
    'sold_out', (select count(*) from public.products where is_active and stock = 0),
    'views', (select count(*) from public.analytics_events where name = 'page_view' and created_at >= since),
    'signed_in_visitors', (
      select count(distinct user_id) from public.analytics_events
      where name = 'page_view' and created_at >= since
    ),
    'community_posts', (select count(*) from public.posts where created_at >= since),
    'applications', (select count(*) from public.job_applications where created_at >= since),
    'views_by_day', (
      select coalesce(jsonb_object_agg(d.day, d.views), '{}')
      from (
        select to_char(created_at at time zone zone, 'YYYY-MM-DD') as day, count(*) as views
        from public.analytics_events
        where name = 'page_view' and created_at >= since
        group by 1
      ) d
    ),
    'top_products', (
      select coalesce(jsonb_agg(t order by t.views desc, t.name), '[]')
      from (
        select p.name, p.slug, count(*) as views
        from public.analytics_events e
        join public.products p on e.path = '/product/' || p.slug
        where e.name = 'page_view' and e.created_at >= since
        group by p.id
        order by views desc, p.name
        limit 8
      ) t
    ),
    'top_pages', (
      select coalesce(jsonb_agg(t order by t.views desc, t.path), '[]')
      from (
        select path, count(*) as views
        from public.analytics_events
        where name = 'page_view' and created_at >= since and path not like '/product/%' and path not like '/admin%'
        group by path
        order by views desc, path
        limit 8
      ) t
    )
  );
end;
$$;
