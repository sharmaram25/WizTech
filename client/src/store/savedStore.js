import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Products someone wants to come back to, newest first. Kept on this device.
const useSavedStore = create(
  persist(
    (set, get) => ({
      ids: [],
      // Returns whether the product is saved now.
      toggle: (id) => {
        const isSaved = !get().ids.includes(id);
        set({ ids: isSaved ? [id, ...get().ids] : get().ids.filter((other) => other !== id) });
        return isSaved;
      }
    }),
    { name: 'saved', partialize: ({ ids }) => ({ ids }) }
  )
);

window.addEventListener('storage', (event) => event.key === 'saved' && useSavedStore.persist.rehydrate());

export default useSavedStore;
