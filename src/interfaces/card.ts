export type CardType = 'single' | 'graded' | 'booster';

// The shape of one product, as sent by the backend.
// Booster boxes have no rarity, code or condition, and cards have no packs.
export interface Card {
  id: number;
  type: CardType;
  title: string;
  name: string;
  description: string;
  stock: number;
  price: number;
  image: string;
  set: string;
  rarity: string | null;
  code: string | null;
  condition: string | null;
  packs: number | null;
}

// The optional filters of GET /api/products
export interface CardFilters {
  name?: string;
  minPrice?: number;
  maxPrice?: number;
  type?: CardType;
}
