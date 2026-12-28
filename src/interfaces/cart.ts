import { Card } from './card';

// One line in the cart: a card and how many of it
export interface CartItem extends Card {
  quantity: number;
}
