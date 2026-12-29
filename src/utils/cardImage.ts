import { SERVER_URL } from '../config';
import { CardType } from '../interfaces/card';

// Card pictures live on the backend, in one folder per type
const FOLDERS: Record<CardType, string> = {
  single: 'singles',
  graded: 'graded',
  booster: 'booster-box',
};

export function getCardImage(type: CardType, image: string): string {
  return `${SERVER_URL}/images/${FOLDERS[type]}/${encodeURIComponent(image)}`;
}
