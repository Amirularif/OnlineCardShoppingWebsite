import { SERVER_URL } from '../config';
import { Card, CardFilters } from '../interfaces/card';

const API_URL = `${SERVER_URL}/api`;

// GET /api/products, with optional filters
export async function getCards(filters: CardFilters = {}): Promise<Card[]> {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined) params.set(key, String(value));
  });

  const response = await fetch(`${API_URL}/products?${params}`);
  if (!response.ok) throw new Error('Could not load cards');
  return response.json();
}

// GET /api/products/:id, or null if the card does not exist
export async function getCard(id: string): Promise<Card | null> {
  const response = await fetch(`${API_URL}/products/${encodeURIComponent(id)}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Could not load this card');
  return response.json();
}
