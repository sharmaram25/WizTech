import { fetchOnce } from './cache';
import { preloadPage } from './pages';
import { articleRequest, articlesRequest, postsRequest, productRequest, shopRequest } from './requests';

const requestFor = ({ pathname, search }) => {
  const [, first, slug] = pathname.split('/');
  if (first === 'product' && slug) return productRequest(slug);
  if (first === 'blog') return slug ? articleRequest(slug) : articlesRequest();
  if (first === 'shop') return shopRequest(new URLSearchParams(search));
  if (first === 'social') return postsRequest();
  return null;
};

// Asks early. If it fails, the page itself asks again and says what went wrong.
export const prefetch = ([key, load]) => {
  fetchOnce(key, load).catch(() => {});
};

// Gets a page and its data ready as soon as someone shows interest in a link: a pointer over
// it, a finger landing on it, or keyboard focus. One listener covers every link in the store.
export const watchLinks = () => {
  let last = null;
  const handle = (event) => {
    const link = event.target.closest?.('a[href^="/"]');
    if (!link || link === last) return;
    last = link;
    preloadPage(link.pathname).catch(() => {});
    const request = requestFor(link);
    if (request) prefetch(request);
  };
  const events = ['pointerover', 'pointerdown', 'focusin'];
  for (const name of events) document.addEventListener(name, handle, { passive: true });
  return () => {
    for (const name of events) document.removeEventListener(name, handle);
  };
};
