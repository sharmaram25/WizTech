import { supabase } from './supabase';

// Fire and forget: a failed event must never affect the shopper.
export const trackEvent = (name, params = {}) => {
  supabase
    ?.from('analytics_events')
    .insert({ name, params, path: window.location.pathname })
    .then(({ error }) => {
      if (error) console.warn('Event not saved:', error.message);
    });
};
