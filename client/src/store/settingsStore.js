import { useMemo } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '../utils/supabase';

const FIELDS = 'name, tagline, logo_url, accent, currency, locale';

const toSettings = (row) => ({
  name: row.name,
  tagline: row.tagline,
  logoUrl: row.logo_url,
  accent: row.accent,
  currency: row.currency,
  locale: row.locale
});

const useSettingsStore = create(
  persist(
    (set) => ({
      settings: {
        name: 'WizTech',
        tagline: 'Technology that works together',
        logoUrl: null,
        accent: '#ff4a1c',
        currency: 'INR',
        locale: 'en-IN'
      },

      load: async () => {
        if (!supabase) return;
        const { data, error } = await supabase.from('store_settings').select(FIELDS).single();
        if (error) console.error('Could not load store settings:', error.message);
        else set({ settings: toSettings(data) });
      },

      save: async ({ name, tagline, logoUrl, accent, currency, locale }) => {
        const { data, error } = await supabase
          .from('store_settings')
          .update({ name, tagline, logo_url: logoUrl || null, accent, currency, locale })
          .eq('id', true)
          .select(FIELDS)
          .single();
        if (error) return { success: false, message: error.message };
        set({ settings: toSettings(data) });
        return { success: true };
      }
    }),
    // Remembered so a returning visitor never sees the default name flash by.
    {
      name: 'store-settings',
      partialize: ({ settings }) => ({ settings }),
      merge: (saved, current) => ({ ...current, settings: { ...current.settings, ...saved?.settings } })
    }
  )
);

export const useStoreName = () => useSettingsStore((state) => state.settings.name);

export const useFormatPrice = () => {
  const { currency, locale } = useSettingsStore((state) => state.settings);

  return useMemo(() => {
    const formatter = new Intl.NumberFormat(locale, { style: 'currency', currency, trailingZeroDisplay: 'stripIfInteger' });
    return (amount) => formatter.format(amount ?? 0);
  }, [currency, locale]);
};

export default useSettingsStore;
