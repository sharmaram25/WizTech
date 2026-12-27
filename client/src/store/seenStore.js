import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const KEPT = 7;

// The products looked at last, newest first. Only their addresses are kept, on this device.
// Prices and stock are always read afresh.
const useSeenStore = create(
  persist(
    (set) => ({
      slugs: [],
      see: (slug) => set(({ slugs }) => ({ slugs: [slug, ...slugs.filter((other) => other !== slug)].slice(0, KEPT) }))
    }),
    { name: 'seen', partialize: ({ slugs }) => ({ slugs }) }
  )
);

export default useSeenStore;
