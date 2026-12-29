import { CartItem } from '../interfaces/cart';
import { authFetch, readJson } from './apiClient';

const jsonHeaders = { 'Content-Type': 'application/json' };

// GET /api/cart
export async function getCart(): Promise<CartItem[]> {
  const data = await readJson<{ items: CartItem[] }>(await authFetch('/cart'));
  return data.items;
}

// POST /api/cart/items
export async function addToCart(productId: number, quantity = 1): Promise<void> {
  await readJson(
    await authFetch('/cart/items', { method: 'POST', headers: jsonHeaders, body: JSON.stringify({ productId, quantity }) })
  );
}

// PATCH /api/cart/items/:productId (quantity is the new total)
export async function updateQuantity(productId: number, quantity: number): Promise<void> {
  await readJson(
    await authFetch(`/cart/items/${productId}`, { method: 'PATCH', headers: jsonHeaders, body: JSON.stringify({ quantity }) })
  );
}

// DELETE /api/cart/items/:productId
export async function removeFromCart(productId: number): Promise<void> {
  await readJson(await authFetch(`/cart/items/${productId}`, { method: 'DELETE' }));
}
