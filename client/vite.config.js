import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { STAGE_SIZES, photoProps } from './src/utils/photo';
import { CARD, toProduct, toStage } from './src/utils/product';

// Opens the connection to the database while the app is still downloading.
const preconnect = (origin) => ({
  name: 'preconnect',
  transformIndexHtml: () =>
    origin ? [{ tag: 'link', attrs: { rel: 'preconnect', href: origin, crossorigin: '' }, injectTo: 'head-prepend' }] : []
});

// Reads what the home page opens with, and leaves it in the page, so that the first screen
// does not wait for the database. The app checks it for changes straight away (see
// src/utils/firstData.js). Without a database, the page is built without it.
const firstData = (origin, key) => ({
  name: 'first-data',
  apply: 'build',
  transformIndexHtml: async () => {
    if (!origin || !key) return [];

    const read = async (table, query) => {
      const response = await fetch(`${origin}/rest/v1/${table}?${new URLSearchParams(query)}`, {
        headers: { apikey: key },
        signal: AbortSignal.timeout(8000)
      });
      if (!response.ok) throw new Error(`${table} answered ${response.status}`);
      return response.json();
    };

    try {
      const [products, categories] = await Promise.all([
        // The same question as listStage in src/services/catalogue.js.
        read('products', {
          select: CARD.replaceAll(' ', ''),
          is_active: 'eq.true',
          is_featured: 'eq.true',
          order: 'rating.desc,review_count.desc,name.asc',
          limit: 20
        }),
        read('categories', { select: 'id,name,slug,image_url,tone', order: 'sort_order.asc,name.asc' })
      ]);
      const stage = toStage(products.map(toProduct));
      const { srcSet } = photoProps(stage[0]?.image, STAGE_SIZES);

      const tags = [
        {
          tag: 'script',
          attrs: { type: 'application/json', id: 'first-data' },
          // "<" is escaped so that no text from the database can end the script early.
          children: JSON.stringify({ 'home:stage': stage, categories }).replaceAll('<', '\\u003c'),
          injectTo: 'body-prepend'
        }
      ];
      if (srcSet) {
        // Every address gets the same page, so only the home page asks for its first photo early.
        const link = JSON.stringify({ rel: 'preload', as: 'image', fetchPriority: 'high', imageSizes: STAGE_SIZES, imageSrcset: srcSet }).replaceAll('<', '\\u003c');
        tags.push({
          tag: 'script',
          children: `if (location.pathname === '/') document.head.append(Object.assign(document.createElement('link'), ${link}))`,
          injectTo: 'head'
        });
      }
      return tags;
    } catch (error) {
      console.warn(`\nThe home page was built without its first products: ${error.message}`);
      return [];
    }
  }
});

export default defineConfig(({ mode }) => {
  const { VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY } = { ...loadEnv(mode, process.cwd()), ...process.env };

  return {
    plugins: [react(), preconnect(VITE_SUPABASE_URL), firstData(VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY)],
    server: { port: 5173 },
    build: {
      rollupOptions: {
        output: {
          // These change rarely, so returning visitors keep them cached between releases.
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            supabase: ['@supabase/supabase-js']
          }
        }
      }
    }
  };
});
