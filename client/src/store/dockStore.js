import { create } from 'zustand';

// panel: what the dock has opened into ('search', 'bag', 'account' or null).
// offer: the product whose buy button has scrolled away.
const useDockStore = create((set) => ({
  panel: null,
  offer: null,
  open: (name) => set({ panel: name }),
  toggle: (name) => set(({ panel }) => ({ panel: panel === name ? null : name })),
  close: () => set({ panel: null }),
  setOffer: (offer) => set({ offer })
}));

export default useDockStore;
