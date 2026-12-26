import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// null until client/.env is filled in, so the storefront still loads without a project.
export const supabase =
  url && publishableKey
    ? createClient(url, publishableKey)
    : null;

if (!supabase) {
  console.warn('Supabase is not configured. Copy client/.env.example to client/.env and add your project keys.');
}
