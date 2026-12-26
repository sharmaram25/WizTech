-- Phase 1: store settings, categories, products and reviews.

-- Store settings ---------------------------------------------------------------
-- One row. Changing it rebrands the storefront.

create table public.store_settings (
  id         boolean primary key default true check (id),
  name       text not null default 'WizTech' check (char_length(name) between 1 and 60),
  tagline    text not null default 'Technology that works together' check (char_length(tagline) <= 140),
  logo_url   text check (logo_url ~ '^https://' and char_length(logo_url) <= 500),
  currency   text not null default 'USD' check (currency ~ '^[A-Z]{3}$'),
  locale     text not null default 'en-US' check (locale ~ '^[a-z]{2,3}(-[A-Z]{2})?$'),
  updated_at timestamptz not null default now()
);

insert into public.store_settings default values;

create trigger store_settings_set_updated_at
  before update on public.store_settings
  for each row execute function public.set_updated_at();

-- Categories and products --------------------------------------------------------

create table public.categories (
  id         uuid primary key default gen_random_uuid(),
  name       text not null unique check (char_length(name) between 1 and 60),
  slug       text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  sort_order integer not null default 0
);

create table public.products (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  name             text not null check (char_length(name) between 1 and 120),
  description      text not null default '' check (char_length(description) <= 4000),
  category_id      uuid not null references public.categories (id) on delete restrict,
  price            numeric(10, 2) not null check (price >= 0),
  compare_at_price numeric(10, 2) check (compare_at_price > price),
  stock            integer not null default 0 check (stock >= 0),
  images           text[] not null default '{}',
  features         text[] not null default '{}',
  specifications   jsonb not null default '{}' check (jsonb_typeof(specifications) = 'object'),
  is_featured      boolean not null default false,
  is_active        boolean not null default true,
  rating           numeric(2, 1) not null default 0,
  review_count     integer not null default 0,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index products_category_idx on public.products (category_id);

create function public.set_product_slug()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.slug is null then
    new.slug := coalesce(
      nullif(trim(both '-' from regexp_replace(lower(new.name), '[^a-z0-9]+', '-', 'g')), ''),
      'product'
    );
    if exists (select 1 from public.products where slug = new.slug) then
      new.slug := new.slug || '-' || left(new.id::text, 8);
    end if;
  end if;
  return new;
end;
$$;

create trigger products_set_slug
  before insert on public.products
  for each row execute function public.set_product_slug();

create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- Reviews ------------------------------------------------------------------------
-- author_name is copied from the profile, because customers cannot read each
-- other's profiles. Sample reviews have no user_id.

create table public.reviews (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references public.products (id) on delete cascade,
  user_id     uuid default auth.uid() references public.profiles (id) on delete cascade,
  author_name text not null default '',
  rating      smallint not null check (rating between 1 and 5),
  comment     text not null default '' check (char_length(comment) <= 2000),
  created_at  timestamptz not null default now(),
  unique (product_id, user_id)
);

create index reviews_user_idx on public.reviews (user_id);

create function public.set_review_author()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.user_id is not null then
    select name into new.author_name from public.profiles where id = new.user_id;
  end if;
  return new;
end;
$$;

create trigger reviews_set_author
  before insert on public.reviews
  for each row execute function public.set_review_author();

-- Security definer: reviewers cannot update products themselves.
create function public.refresh_product_rating()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  target uuid := coalesce(new.product_id, old.product_id);
begin
  update public.products
  set (rating, review_count) = (
    select coalesce(round(avg(r.rating), 1), 0), count(*)
    from public.reviews r
    where r.product_id = target
  )
  where id = target;
  return null;
end;
$$;

create trigger reviews_refresh_rating
  after insert or update or delete on public.reviews
  for each row execute function public.refresh_product_rating();

revoke execute on function
  public.set_product_slug(),
  public.set_review_author(),
  public.refresh_product_rating()
from public, anon, authenticated;

-- Row level security ---------------------------------------------------------------

alter table public.store_settings enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.reviews enable row level security;

create policy "Everyone reads settings"
  on public.store_settings for select to anon, authenticated using (true);

create policy "Settings managers update settings"
  on public.store_settings for update to authenticated
  using ((select public.has_permission('settings.manage')))
  with check ((select public.has_permission('settings.manage')));

create policy "Everyone reads categories"
  on public.categories for select to anon, authenticated using (true);

create policy "Catalogue managers manage categories"
  on public.categories for all to authenticated
  using ((select public.has_permission('catalogue.manage')))
  with check ((select public.has_permission('catalogue.manage')));

create policy "Everyone reads active products"
  on public.products for select to anon, authenticated using (is_active);

create policy "Catalogue managers manage products"
  on public.products for all to authenticated
  using ((select public.has_permission('catalogue.manage')))
  with check ((select public.has_permission('catalogue.manage')));

create policy "Everyone reads reviews"
  on public.reviews for select to anon, authenticated using (true);

create policy "Customers add their own review"
  on public.reviews for insert to authenticated
  with check (user_id = (select auth.uid()));

create policy "Customers edit their own review"
  on public.reviews for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "Customers delete their own review, catalogue managers any"
  on public.reviews for delete to authenticated
  using (user_id = (select auth.uid()) or (select public.has_permission('catalogue.manage')));

-- Column grants keep computed values (slug, rating, review count, author) out of
-- reach of the browser.
revoke all on public.store_settings, public.categories, public.products, public.reviews from anon, authenticated;
grant select on public.store_settings, public.categories, public.products, public.reviews to anon, authenticated;
grant all on public.store_settings, public.categories, public.products, public.reviews to service_role;

grant update (name, tagline, logo_url, currency, locale) on public.store_settings to authenticated;

grant insert (name, slug, sort_order), update (name, slug, sort_order), delete
  on public.categories to authenticated;

grant
  insert (name, description, category_id, price, compare_at_price, stock, images, features, specifications, is_featured, is_active),
  update (name, description, category_id, price, compare_at_price, stock, images, features, specifications, is_featured, is_active),
  delete
  on public.products to authenticated;

grant insert (product_id, rating, comment), update (rating, comment), delete
  on public.reviews to authenticated;
