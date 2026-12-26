import { db, run } from './query';
import { listProducts } from './catalogue';

export const loadSavedCart = async () =>
  (await run(db().from('cart_items').select('product_id, quantity').order('added_at'))).map((row) => ({
    id: row.product_id,
    quantity: row.quantity
  }));

export const saveCartItem = (productId, quantity) =>
  run(db().from('cart_items').upsert({ product_id: productId, quantity }, { onConflict: 'user_id,product_id' }));

export const removeCartItem = (userId, productId) =>
  run(db().from('cart_items').delete().eq('user_id', userId).eq('product_id', productId));

export const clearSavedCart = (userId) => run(db().from('cart_items').delete().eq('user_id', userId));

// Prices and stock always come from the shop, never from what the browser remembered.
export const loadCartProducts = (ids) => (ids.length ? listProducts({ ids }) : Promise.resolve([]));
