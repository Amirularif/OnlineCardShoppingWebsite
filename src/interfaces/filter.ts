// What the shopper picked in the filter. Empty means "show everything".
export interface FilterOptions {
  generations: string[];
  stock: string[];
  conditions: string[];
  price: [number, number] | null;
}
