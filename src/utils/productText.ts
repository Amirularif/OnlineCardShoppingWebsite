import { Card } from '../interfaces/card';

// "Pokemon Card Mew Holo Rare 011/025 Celebrations", skipping what a product doesn't have
export function getFullName({ title, name, rarity, code, set }: Card): string {
  const setName = set === name ? null : set; // a booster box is named after its set
  return [title, name, rarity, code, setName].filter(Boolean).join(' ');
}

// Cards show their condition, and booster boxes how many packs are inside
export function getDetail({ condition, packs }: Card): string {
  return packs !== null ? `${packs} booster packs` : `Condition ${condition}`;
}

// The small line under the name on a product card
export function getSubtitle({ type, description, code, set, condition, packs }: Card): string {
  if (type === 'booster') return `${packs} booster packs · ${description}`;
  const grade = type === 'graded' ? condition?.trim() : null; // buyers of graded cards need the grade
  return [grade, code, set].filter(Boolean).join(' · ');
}

const LOW_STOCK = 3;

export function getStockStatus(stock: number): { level: 'ok' | 'low' | 'out'; text: string } {
  if (stock === 0) return { level: 'out', text: 'Out of stock' };
  if (stock <= LOW_STOCK) return { level: 'low', text: `Only ${stock} left` };
  return { level: 'ok', text: `${stock} in stock` };
}

// The big name on the detail page: "Arceus VSTAR" or "Elite Trainer Box Black Bolt"
export function getHeading({ type, title, name }: Card): string {
  return type === 'booster' ? `${title} ${name}` : name;
}

// The table on the detail page, skipping what a product doesn't have
export function getDetailRows({ type, set, code, rarity, condition, packs }: Card): [string, string][] {
  if (type === 'booster') return [['Inside', `${packs} booster packs`]];
  const rows: [string, string | null | undefined][] = [
    ['Set', set],
    ['Number', code],
    ['Rarity', rarity],
    ['Condition', condition?.trim()],
  ];
  return rows.filter((row): row is [string, string] => Boolean(row[1]));
}
