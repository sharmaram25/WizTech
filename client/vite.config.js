import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Opens the connection to the database while the app is still downloading.
const preconnect = (origin) => ({
  name: 'preconnect',
  transformIndexHtml: () =>
    origin ? [{ tag: 'link', attrs: { rel: 'preconnect', href: origin, crossorigin: '' }, injectTo: 'head-prepend' }] : []
});

export default defineConfig(({ mode }) => {
  const { VITE_SUPABASE_URL } = { ...loadEnv(mode, process.cwd()), ...process.env };

  return {
    plugins: [react(), preconnect(VITE_SUPABASE_URL)],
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
