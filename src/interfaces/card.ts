export type CardType = 'single' | 'graded' | 'booster';

// The shape of one card, as sent by the backend
export interface Card {
  id: number;
  type: CardType;
  title: string;
  name: string;
  description: string;
  stock: number;
  price: number;
  image: string;
  rarity: string;
  code: string;
  set: string;
  condition: string;
}

// The optional filters of GET /api/cards
export interface CardFilters {
  name?: string;
  minPrice?: number;
  maxPrice?: number;
  type?: CardType;
}
