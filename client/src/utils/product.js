import { vividness } from './colour';

// What a product looks like in the database and in the app. The build uses this file too, to
// put the first products inside the page itself. See vite.config.js.
export const CARD =
  'id, slug, name, description, price, compare_at_price, stock, images, tone, rating, review_count, categories!inner(name, slug)';
export const FULL = `${CARD}, features, specifications, category_id, is_featured, is_active`;

export const toProduct = (row) => ({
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

// The home page opens with the most colourful of the featured products.
export const toStage = (products) =>
  products.filter((product) => product.image).sort((a, b) => vividness(b.tone) - vividness(a.tone)).slice(0, 7);
