import { CartItem } from '../interfaces/cart';
import { authFetch, readJson } from './apiClient';

const jsonHeaders = { 'Content-Type': 'application/json' };

// GET /api/cart
export async function getCart(): Promise<CartItem[]> {
  const data = await readJson<{ items: CartItem[] }>(await authFetch('/cart'));
  return data.items;
}

// POST /api/cart/items
export async function addToCart(cardId: number): Promise<void> {
  await readJson(
    await authFetch('/cart/items', { method: 'POST', headers: jsonHeaders, body: JSON.stringify({ cardId }) })
  );
}

// PATCH /api/cart/items/:cardId (quantity is the new total)
export async function updateQuantity(cardId: number, quantity: number): Promise<void> {
  await readJson(
    await authFetch(`/cart/items/${cardId}`, { method: 'PATCH', headers: jsonHeaders, body: JSON.stringify({ quantity }) })
  );
}

// DELETE /api/cart/items/:cardId
export async function removeFromCart(cardId: number): Promise<void> {
  await readJson(await authFetch(`/cart/items/${cardId}`, { method: 'DELETE' }));
}
