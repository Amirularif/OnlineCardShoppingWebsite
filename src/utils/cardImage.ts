import { SERVER_URL } from '../config';
import { CardType } from '../interfaces/card';

// Card pictures live on the backend, in images/singles and images/graded
export function getCardImage(type: CardType, image: string): string {
  const folder = type === 'graded' ? 'graded' : 'singles';
  return `${SERVER_URL}/images/${folder}/${encodeURIComponent(image)}`;
}
