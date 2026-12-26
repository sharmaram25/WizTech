import { db, run } from './query';

const CARD = 'id, slug, name, description, price, compare_at_price, stock, images, tone, rating, review_count, categories!inner(name, slug)';
const FULL = `${CARD}, features, specifications, category_id, is_featured, is_active`;

const toProduct = (row) => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  description: row.description,
  category: row.categories.name,
  categorySlug: row.categories.slug,
  price: row.price,
  priceBefore: row.compare_at_price,
  stock: row.stock,
  image: row.images[0] ?? null,
  images: row.images,
  tone: row.tone,
  rating: row.rating,
  reviewCount: row.review_count,
  // Missing until the full product has loaded.
  features: row.features,
  specifications: row.specifications,
  categoryId: row.category_id,
  isFeatured: row.is_featured,
  isActive: row.is_active
});

const SORTS = {
  featured: [['is_featured', false], ['rating', false], ['review_count', false]],
  'price-low': [['price', true]],
  'price-high': [['price', false]],
  rating: [['rating', false], ['review_count', false]],
  newest: [['created_at', false]],
  name: []
};

const listQuery = (fields, options, { category, search = '', sort = 'featured', onSale, featured, excludeId, ids, slugs, hidden }) => {
  let query = db().from('products').select(fields, options);

  if (!hidden) query = query.eq('is_active', true);
  if (category) query = query.eq('categories.slug', category);
  if (onSale) query = query.not('compare_at_price', 'is', null);
  if (featured) query = query.eq('is_featured', true);
  if (excludeId) query = query.neq('id', excludeId);
  if (ids) query = query.in('id', ids);
  if (slugs) query = query.in('slug', slugs);

  // Every word has to appear in the name or the description. Letters, digits and hyphens
  // are the only characters kept, so what a shopper types cannot alter the filter.
  const words = search.split(/\s+/).map((word) => word.replace(/[^\p{L}\p{N}-]/gu, '')).filter(Boolean);
  for (const word of words) query = query.or(`name.ilike.%${word}%,description.ilike.%${word}%`);

  for (const [column, ascending] of SORTS[sort] ?? SORTS.featured) query = query.order(column, { ascending });
  return query.order('name');
};

export const listCategories = () =>
  run(db().from('categories').select('id, name, slug, image_url, tone').order('sort_order').order('name'));

export const listProducts = async ({ limit = 100, ...filters } = {}) =>
  (await run(listQuery(CARD, undefined, filters).limit(limit))).map(toProduct);

// The shop: the first `limit` matches, and how many there are in total.
export const browseProducts = async ({ limit, ...filters }) => {
  const { data, count, error } = await listQuery(CARD, { count: 'exact' }, filters).range(0, limit - 1);
  if (error) throw new Error(error.message);
  return { products: data.map(toProduct), total: count };
};

export const listAllProducts = async () =>
  (await run(listQuery(FULL, undefined, { sort: 'newest', hidden: true }))).map(toProduct);

export const getProduct = async (slug) => {
  const row = await run(db().from('products').select(FULL).eq('slug', slug).maybeSingle());
  return row && toProduct(row);
};

export const saveProduct = async (id, values) => {
  const products = db().from('products');
  return run((id ? products.update(values).eq('id', id) : products.insert(values)).select('id').single());
};

export const deleteProduct = (id) => run(db().from('products').delete().eq('id', id).select('id').single());

const REVIEW = 'id, user_id, author_name, rating, comment, created_at';
const REVIEW_WITH_PRODUCT = `${REVIEW}, products!inner(name, slug, tone, images)`;

export const listReviews = (productId) =>
  run(db().from('reviews').select(REVIEW).eq('product_id', productId).order('created_at', { ascending: false }));

export const listTopReviews = (limit) =>
  run(
    db()
      .from('reviews')
      .select(REVIEW_WITH_PRODUCT)
      .eq('rating', 5)
      .neq('comment', '')
      .order('created_at', { ascending: false })
      .limit(limit)
  );

export const listReviewsBy = (userId) =>
  run(db().from('reviews').select(REVIEW_WITH_PRODUCT).eq('user_id', userId).order('created_at', { ascending: false }));

export const addReview = (productId, { rating, comment }) =>
  run(db().from('reviews').insert({ product_id: productId, rating, comment }));

export const deleteReview = (id) => run(db().from('reviews').delete().eq('id', id).select('id').single());
