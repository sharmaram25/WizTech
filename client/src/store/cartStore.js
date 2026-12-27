import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';
import { supabase } from '../utils/supabase';
import { clearSavedCart, loadCartProducts, loadSavedCart, removeCartItem, saveCartItem } from '../services/cart';

export const MAX_PER_ITEM = 10;

const toLine = ({ id, slug, name, price, image, tone, stock }, quantity) => ({
  id,
  slug,
  name,
  price,
  image,
  tone,
  stock,
  quantity: Math.min(quantity, MAX_PER_ITEM, stock)
});

// Saves run one after another, so quick taps on plus and minus cannot arrive out of order.
let saving = Promise.resolve();
const save = (work) => {
  saving = saving.then(work).catch((error) => {
    console.error('Could not save the bag:', error.message);
    toast.error('Your bag could not be saved. It is still on this device.', { id: 'bag' });
  });
};

const useCartStore = create(
  persist(
    (set, get) => ({
      lines: [],
      // Whose bag this is. Empty while shopping as a guest.
      ownerId: null,

      // `at` puts a new line back where it was, after an undo.
      setQuantity: (product, quantity, at = Infinity) => {
        const { lines, ownerId } = get();
        const line = toLine(product, quantity);
        const exists = lines.some((item) => item.id === line.id);

        if (line.quantity < 1) {
          set({ lines: lines.filter((item) => item.id !== line.id) });
          if (ownerId) save(() => removeCartItem(ownerId, line.id));
          return;
        }

        set({ lines: exists ? lines.map((item) => (item.id === line.id ? line : item)) : [...lines.slice(0, at), line, ...lines.slice(at)] });
        if (ownerId) save(() => saveCartItem(line.id, line.quantity));
      },

      // Returns how many were added. That can be fewer than asked for, or none.
      add: (product, quantity = 1) => {
        const inBag = get().lines.find((item) => item.id === product.id)?.quantity ?? 0;
        const added = Math.min(quantity, Math.min(product.stock, MAX_PER_ITEM) - inBag);
        if (added > 0) get().setQuantity(product, inBag + added);
        return Math.max(added, 0);
      },

      clear: () => {
        const { ownerId } = get();
        set({ lines: [] });
        if (ownerId) save(() => clearSavedCart(ownerId));
      },

      // Runs whenever someone arrives, signs in or signs out. A guest's bag is added to the
      // saved one at sign-in, and never left behind for the next person on this device.
      sync: async (userId) => {
        if (!supabase) return;

        const { lines, ownerId } = get();
        if (!userId && ownerId) {
          set({ lines: [], ownerId: null });
          return;
        }

        try {
          const wanted = new Map();
          if (userId) for (const item of await loadSavedCart()) wanted.set(item.id, item.quantity);

          const added = ownerId === userId ? [] : lines;
          const kept = userId ? added : lines;
          for (const line of kept) wanted.set(line.id, Math.max(wanted.get(line.id) ?? 0, line.quantity));

          const products = new Map((await loadCartProducts([...wanted.keys()])).map((product) => [product.id, product]));
          // Something was tapped while we were loading. Start again with that included.
          if (get().lines !== lines) {
            await get().sync(userId);
            return;
          }

          set({
            ownerId: userId,
            lines: [...wanted]
              .filter(([id]) => products.has(id))
              .map(([id, quantity]) => toLine(products.get(id), quantity))
              .filter((line) => line.quantity > 0)
          });
          if (userId) for (const line of added) save(() => saveCartItem(line.id, wanted.get(line.id)));
        } catch (error) {
          console.error('Could not load the bag:', error.message);
        }
      }
    }),
    {
      name: 'bag',
      version: 1,
      partialize: ({ lines, ownerId }) => ({ lines, ownerId })
    }
  )
);

// Another tab changed the bag.
window.addEventListener('storage', (event) => event.key === 'bag' && useCartStore.persist.rehydrate());

export const countItems = (lines) => lines.reduce((count, line) => count + line.quantity, 0);
export const sumPrices = (lines) => lines.reduce((total, line) => total + line.price * line.quantity, 0);

export default useCartStore;
