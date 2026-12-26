import { useEffect, useState } from 'react';
import { Card } from '../interfaces/card';
import { getCard } from '../services/cardService';

// Loads one card. card is null if it does not exist.
export function useCard(id: string) {
  const [card, setCard] = useState<Card | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false; // true once the page has moved on
    setCard(null);
    setLoading(true);
    setError('');

    getCard(id)
      .then((data) => {
        if (!ignore) setCard(data);
      })
      .catch((err) => {
        console.error(err);
        if (!ignore) setError('Could not load this card. Please try again later.');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  return { card, loading, error };
}
