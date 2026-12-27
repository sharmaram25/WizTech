import { createElement, lazy, useState } from 'react';

// A page that downloads on demand. Unlike React.lazy alone, it draws at once if it was
// fetched ahead of time, which page transitions rely on.
const page = (load) => {
  let Loaded = null;
  const preload = () =>
    load().then((module) => {
      Loaded = module.default;
      return module;
    });
  const Pending = lazy(preload);
  const Page = () => {
    const [Current] = useState(() => Loaded ?? Pending);
    return createElement(Current);
  };
  Page.preload = preload;
  return Page;
};

export const pages = {
  '/shop': page(() => import('../pages/Shop')),
  '/product': page(() => import('../pages/ProductDetail')),
  '/checkout': page(() => import('../pages/Checkout')),
  '/social': page(() => import('../pages/Community')),
  '/blog': page(() => import('../pages/Blog')),
  '/article': page(() => import('../pages/BlogPost')),
  '/about': page(() => import('../pages/About')),
  '/help': page(() => import('../pages/Help')),
  '/saved': page(() => import('../pages/Saved')),
  '/careers': page(() => import('../pages/Careers')),
  '/declaration': page(() => import('../pages/Declaration')),
  '/login': page(() => import('../pages/Login')),
  '/register': page(() => import('../pages/Register')),
  '/forgot-password': page(() => import('../pages/ForgotPassword')),
  '/reset-password': page(() => import('../pages/ResetPassword')),
  '/profile': page(() => import('../pages/Profile')),
  '/admin': page(() => import('../pages/admin/AdminDashboard'))
};

const pageFor = (pathname) => {
  const [, first, second] = pathname.split('/');
  return pages[first === 'blog' && second ? '/article' : `/${first}`];
};

// Resolves when the page behind a path is ready to draw.
export const preloadPage = (pathname) => pageFor(pathname)?.preload() ?? Promise.resolve();

// Fetches the shopper's pages while nothing else is going on, so that opening one never waits
// for a download.
export const preloadAll = () => {
  if (navigator.connection?.saveData) return;
  for (const [path, { preload }] of Object.entries(pages)) if (path !== '/admin') preload().catch(() => {});
};
