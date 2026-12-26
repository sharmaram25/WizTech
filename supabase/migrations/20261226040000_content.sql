-- Blog, careers, community, saved carts and store figures.

-- Storefront pictures ------------------------------------------------------------

alter table public.store_settings
  add column hero_url text
  default 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1200&q=75&auto=format&fit=crop'
  check (hero_url ~ '^https://' and char_length(hero_url) <= 500);

alter table public.categories
  add column image_url text check (image_url ~ '^https://' and char_length(image_url) <= 500);

grant update (hero_url) on public.store_settings to authenticated;
grant insert (image_url), update (image_url) on public.categories to authenticated;

-- Blog -----------------------------------------------------------------------------

create table public.blog_posts (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null check (char_length(title) between 1 and 200),
  excerpt      text not null default '' check (char_length(excerpt) <= 300),
  content      text not null check (char_length(content) between 1 and 50000),
  category     text not null check (char_length(category) between 1 and 60),
  tags         text[] not null default '{}',
  image_url    text check (image_url ~ '^https://' and char_length(image_url) <= 500),
  author_name  text not null default '',
  is_published boolean not null default true,
  published_at timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index blog_posts_published_idx on public.blog_posts (published_at desc) where is_published;

create function public.prepare_blog_post()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    if new.slug is null then
      new.slug := coalesce(
        nullif(trim(both '-' from regexp_replace(lower(new.title), '[^a-z0-9]+', '-', 'g')), ''),
        'post'
      );
      if exists (select 1 from public.blog_posts where slug = new.slug) then
        new.slug := new.slug || '-' || left(new.id::text, 8);
      end if;
    end if;
    if (select auth.uid()) is not null then
      new.author_name := coalesce((select name from public.profiles where id = (select auth.uid())), '');
    end if;
  else
    new.updated_at := now();
    -- A draft takes the date it goes live, not the date it was started.
    if new.is_published and not old.is_published then
      new.published_at := now();
    end if;
  end if;
  return new;
end;
$$;

create trigger blog_posts_prepare
  before insert or update on public.blog_posts
  for each row execute function public.prepare_blog_post();

-- Careers ----------------------------------------------------------------------------

create table public.jobs (
  id               uuid primary key default gen_random_uuid(),
  title            text not null check (char_length(title) between 1 and 120),
  department       text not null check (char_length(department) between 1 and 60),
  location         text not null check (char_length(location) between 1 and 120),
  type             text not null check (type in ('Full-time', 'Part-time', 'Contract', 'Internship')),
  description      text not null check (char_length(description) between 1 and 5000),
  requirements     text[] not null default '{}',
  is_active        boolean not null default true,
  created_at       timestamptz not null default now()
);

create table public.job_applications (
  id           uuid primary key default gen_random_uuid(),
  job_id       uuid not null references public.jobs (id) on delete cascade,
  name         text not null check (char_length(name) between 1 and 100),
  email        text not null check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  phone        text not null default '' check (char_length(phone) <= 40),
  cover_letter text not null check (char_length(cover_letter) between 1 and 5000),
  resume_url   text check (resume_url ~ '^https://' and char_length(resume_url) <= 500),
  created_at   timestamptz not null default now()
);

create unique index job_applications_once_idx on public.job_applications (job_id, lower(email));

-- Community ----------------------------------------------------------------------------
-- user_id is empty on sample posts and comments.

create table public.posts (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid default auth.uid() references auth.users (id) on delete cascade,
  author_name   text not null default '',
  title         text not null check (char_length(title) between 1 and 200),
  caption       text not null default '' check (char_length(caption) <= 2000),
  image_path    text check (char_length(image_path) <= 300),
  is_visible    boolean not null default true,
  like_count    integer not null default 0,
  comment_count integer not null default 0,
  created_at    timestamptz not null default now()
);

create index posts_created_idx on public.posts (created_at desc);
create index posts_user_idx on public.posts (user_id);

create table public.post_likes (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  primary key (post_id, user_id)
);

create index post_likes_user_idx on public.post_likes (user_id);

create table public.comments (
  id          uuid primary key default gen_random_uuid(),
  post_id     uuid not null references public.posts (id) on delete cascade,
  parent_id   uuid,
  user_id     uuid default auth.uid() references auth.users (id) on delete cascade,
  author_name text not null default '',
  body        text not null check (char_length(body) between 1 and 1000),
  created_at  timestamptz not null default now(),
  unique (id, post_id),
  -- A reply always belongs to the same post as the comment it answers.
  foreign key (parent_id, post_id) references public.comments (id, post_id) on delete cascade
);

create index comments_post_idx on public.comments (post_id, created_at);
create index comments_parent_idx on public.comments (parent_id, post_id);
create index comments_user_idx on public.comments (user_id);

create function public.set_author_name()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.user_id is not null then
    new.author_name := coalesce(
      (select nullif(name, '') from public.profiles where id = new.user_id),
      'Member'
    );
  end if;
  return new;
end;
$$;

create trigger posts_set_author
  before insert on public.posts
  for each row execute function public.set_author_name();

create trigger comments_set_author
  before insert on public.comments
  for each row execute function public.set_author_name();

-- Threads are one level deep: a reply to a reply joins the same thread.
create function public.flatten_reply()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.parent_id is not null then
    new.parent_id := coalesce(
      (select c.parent_id from public.comments c where c.id = new.parent_id),
      new.parent_id
    );
  end if;
  return new;
end;
$$;

create trigger comments_flatten_reply
  before insert on public.comments
  for each row execute function public.flatten_reply();

create function public.count_likes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  target uuid := case when tg_op = 'DELETE' then old.post_id else new.post_id end;
begin
  update public.posts
  set like_count = (select count(*) from public.post_likes where post_id = target)
  where id = target;
  return null;
end;
$$;

create trigger post_likes_count
  after insert or delete on public.post_likes
  for each row execute function public.count_likes();

create function public.count_comments()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  target uuid := case when tg_op = 'DELETE' then old.post_id else new.post_id end;
begin
  update public.posts
  set comment_count = (select count(*) from public.comments where post_id = target)
  where id = target;
  return null;
end;
$$;

create trigger comments_count
  after insert or delete on public.comments
  for each row execute function public.count_comments();

-- Saved carts ----------------------------------------------------------------------------
-- Holds products and quantities. Prices always come out of the products table.

create table public.cart_items (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  quantity   integer not null check (quantity between 1 and 10),
  added_at   timestamptz not null default now(),
  primary key (user_id, product_id)
);

create index cart_items_product_idx on public.cart_items (product_id);

-- Who can do what ----------------------------------------------------------------------------

revoke execute on function
  public.prepare_blog_post(),
  public.set_author_name(),
  public.flatten_reply(),
  public.count_likes(),
  public.count_comments()
from public, anon, authenticated;

alter table public.blog_posts enable row level security;
alter table public.jobs enable row level security;
alter table public.job_applications enable row level security;
alter table public.posts enable row level security;
alter table public.post_likes enable row level security;
alter table public.comments enable row level security;
alter table public.cart_items enable row level security;

create policy "Everyone reads published posts, editors read all"
  on public.blog_posts for select to anon, authenticated
  using (is_published or (select public.has_permission('content.manage')));

create policy "Editors add posts" on public.blog_posts for insert to authenticated
  with check ((select public.has_permission('content.manage')));

create policy "Editors change posts" on public.blog_posts for update to authenticated
  using ((select public.has_permission('content.manage')))
  with check ((select public.has_permission('content.manage')));

create policy "Editors delete posts" on public.blog_posts for delete to authenticated
  using ((select public.has_permission('content.manage')));

create policy "Everyone reads open jobs, editors read all"
  on public.jobs for select to anon, authenticated
  using (is_active or (select public.has_permission('content.manage')));

create policy "Editors add jobs" on public.jobs for insert to authenticated
  with check ((select public.has_permission('content.manage')));

create policy "Editors change jobs" on public.jobs for update to authenticated
  using ((select public.has_permission('content.manage')))
  with check ((select public.has_permission('content.manage')));

create policy "Editors delete jobs" on public.jobs for delete to authenticated
  using ((select public.has_permission('content.manage')));

create policy "Anyone applies for an open job"
  on public.job_applications for insert to anon, authenticated
  with check (exists (select 1 from public.jobs j where j.id = job_id and j.is_active));

create policy "Editors read applications" on public.job_applications for select to authenticated
  using ((select public.has_permission('content.manage')));

create policy "Editors delete applications" on public.job_applications for delete to authenticated
  using ((select public.has_permission('content.manage')));

create policy "Everyone reads visible posts, authors and editors read theirs"
  on public.posts for select to anon, authenticated
  using (
    is_visible
    or user_id = (select auth.uid())
    or (select public.has_permission('content.manage'))
  );

-- A photo has to sit in its author's own folder.
create policy "Members post as themselves"
  on public.posts for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (image_path is null or split_part(image_path, '/', 1) = (select auth.uid())::text)
  );

create policy "Editors hide and show posts" on public.posts for update to authenticated
  using ((select public.has_permission('content.manage')))
  with check ((select public.has_permission('content.manage')));

create policy "Authors and editors delete posts" on public.posts for delete to authenticated
  using (user_id = (select auth.uid()) or (select public.has_permission('content.manage')));

create policy "Members see their own likes" on public.post_likes for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Members like posts they can see" on public.post_likes for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.posts p where p.id = post_id)
  );

create policy "Members remove their own likes" on public.post_likes for delete to authenticated
  using (user_id = (select auth.uid()));

create policy "Everyone reads comments on posts they can see"
  on public.comments for select to anon, authenticated
  using (exists (select 1 from public.posts p where p.id = post_id));

create policy "Members comment as themselves" on public.comments for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.posts p where p.id = post_id)
  );

create policy "Authors and editors delete comments" on public.comments for delete to authenticated
  using (user_id = (select auth.uid()) or (select public.has_permission('content.manage')));

create policy "Shoppers manage their own cart" on public.cart_items for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

revoke all on
  public.blog_posts, public.jobs, public.job_applications, public.posts,
  public.post_likes, public.comments, public.cart_items
from anon, authenticated;

grant all on
  public.blog_posts, public.jobs, public.job_applications, public.posts,
  public.post_likes, public.comments, public.cart_items
to service_role;

grant select on public.blog_posts, public.jobs, public.posts, public.comments to anon, authenticated;
grant select, delete on public.job_applications to authenticated;

-- The policies on these tables ask has_permission(), so guests have to be able to call
-- it. It answers false for them.
grant execute on function public.has_permission(text) to anon;

grant
  insert (title, excerpt, content, category, tags, image_url, is_published),
  update (title, excerpt, content, category, tags, image_url, is_published),
  delete
  on public.blog_posts to authenticated;

grant
  insert (title, department, location, type, description, requirements, is_active),
  update (title, department, location, type, description, requirements, is_active),
  delete
  on public.jobs to authenticated;

grant insert (job_id, name, email, phone, cover_letter, resume_url)
  on public.job_applications to anon, authenticated;

grant insert (title, caption, image_path), update (is_visible), delete on public.posts to authenticated;
grant select, insert (post_id), delete on public.post_likes to authenticated;
grant insert (post_id, parent_id, body), delete on public.comments to authenticated;
grant select, insert (product_id, quantity), update (product_id, quantity), delete on public.cart_items to authenticated;

-- Community photos -------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('community', 'community', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do nothing;

create policy "Members add photos to their own folder"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'community' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Members and editors find community photos"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'community'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or (select public.has_permission('content.manage'))
    )
  );

create policy "Members and editors delete community photos"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'community'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or (select public.has_permission('content.manage'))
    )
  );

-- Store figures ------------------------------------------------------------------------------
-- One call for the whole admin overview. Only counts leave this function.

create function public.store_figures(days integer)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  since timestamptz := date_trunc('day', now()) - (least(greatest(days, 1), 365) - 1) * interval '1 day';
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
        select to_char(created_at at time zone 'utc', 'YYYY-MM-DD') as day, count(*) as views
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

revoke execute on function public.store_figures(integer) from public, anon;
grant execute on function public.store_figures(integer) to authenticated, service_role;

-- Pictures for the sample catalogue that is already loaded -----------------------------------------
-- The first flagship phone photo showed other companies' apps.

update public.products
set images = array['https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=900&q=75&auto=format&fit=crop']
where slug = 'wizphone-pro-x' and images[1] like '%photo-1511707171634-%';
