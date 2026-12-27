import { browseProducts, getProduct } from '../services/catalogue';
import { listPosts } from '../services/community';
import { getArticle, listArticles } from '../services/content';

// What a page asks for first, as [key, load]. Pages use these through useLoad, and links use
// them to get the answer ready before the tap is finished.
export const productRequest = (slug) => [`product:${slug}`, () => getProduct(slug)];
export const articleRequest = (slug) => [`article:${slug}`, () => getArticle(slug)];
export const articlesRequest = () => ['articles', () => listArticles()];

export const POSTS_AT_A_TIME = 18;
export const postsRequest = (limit = POSTS_AT_A_TIME) => [`posts:latest:${limit}`, () => listPosts(limit)];

// Five cards fill two rows of the mosaic, so the shop always ends in a full row.
export const PRODUCTS_AT_A_TIME = 20;
export const shopRequest = (params, limit = PRODUCTS_AT_A_TIME) => [
  `shop:${params}:${limit}`,
  () =>
    browseProducts({
      category: params.get('category') ?? '',
      search: params.get('search') ?? '',
      sort: params.get('sort') ?? 'featured',
      onSale: params.has('sale'),
      limit
    })
];
