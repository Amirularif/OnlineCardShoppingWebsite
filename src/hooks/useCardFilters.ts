import { useMemo, useState } from 'react';
import { Card } from '../interfaces/card';
import { FilterOptions } from '../interfaces/filter';

const NO_FILTERS: FilterOptions = { generations: [], stock: [], conditions: [], price: null };

// "Gem Mint 10" -> "10"
const getGrade = (condition: string | null) => condition?.match(/\d+/)?.[0] ?? '';

// An empty group means the shopper did not use that filter
const matches = (chosen: string[], value: string) => chosen.length === 0 || chosen.includes(value);

// Filters a list of cards. A card must match the search and every group that is used.
export function useCardFilters(cards: Card[], search: string) {
  const [filters, setFilters] = useState<FilterOptions>(NO_FILTERS);

  // The cheapest and most expensive card, for the price slider
  const priceRange = useMemo<[number, number]>(() => {
    if (cards.length === 0) return [0, 0];
    const prices = cards.map((card) => card.price);
    return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
  }, [cards]);

  const filteredCards = useMemo(() => {
    const term = search.trim().toLowerCase();
    const [minPrice, maxPrice] = filters.price ?? priceRange;

    return cards.filter(
      (card) =>
        card.name.toLowerCase().includes(term) &&
        matches(filters.generations, card.description) &&
        matches(filters.stock, card.stock > 0 ? 'in' : 'out') &&
        matches(filters.conditions, getGrade(card.condition)) &&
        card.price >= minPrice &&
        card.price <= maxPrice
    );
  }, [cards, filters, priceRange, search]);

  const clearFilters = () => setFilters(NO_FILTERS);

  return { filters, setFilters, clearFilters, priceRange, filteredCards };
}
