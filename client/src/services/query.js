import { supabase } from '../utils/supabase';

export const db = () => {
  if (!supabase) throw new Error('The store is not connected to its database yet.');
  return supabase;
};

// Supabase reports failures in the result. Turn them into exceptions.
export const run = async (query) => {
  const { data, error } = await query;
  if (error) throw Object.assign(new Error(error.message), { code: error.code });
  return data;
};
