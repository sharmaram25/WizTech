import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import useCartStore, { MAX_PER_ITEM } from '../store/cartStore';
import { flyToBag } from '../utils/motion';

// Adds to the bag, and lets the button say so for a moment. Says why when it cannot.
export const useAdd = () => {
  const add = useCartStore((state) => state.add);
  const [isAdded, setIsAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const addToBag = (product, photo, quantity = 1) => {
    const added = add(product, quantity);
    if (added < quantity) {
      const limit =
        product.stock < MAX_PER_ITEM ? `We only have ${product.stock} of these` : `${MAX_PER_ITEM} of one thing is the most per order`;
      toast(added > 0 ? `${limit}, so we added ${added}` : `${limit}. They are all in your bag`, { id: 'limit' });
    }
    if (added === 0) return;

    flyToBag(photo);
    navigator.vibrate?.(10);
    setIsAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setIsAdded(false), 1400);
  };

  return [isAdded, addToBag];
};
