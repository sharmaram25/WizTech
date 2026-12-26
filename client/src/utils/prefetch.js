import { getProduct } from '../services/catalogue';
import { fetchOnce } from './cache';
import { preloadPage } from './pages';

export const productKey = (slug) => `product:${slug}`;

// Called when a finger lands on a product or a pointer moves over it.
export const prefetchProduct = (slug) => {
  preloadPage('/product');
  fetchOnce(productKey(slug), () => getProduct(slug)).catch(() => {});
};
