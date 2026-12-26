import { useEffect, useState } from 'react';
import { Card, CardType } from '../interfaces/card';
import { getCards } from '../services/cardService';

// Loads a list of cards. Leave out the type to get every card.
export function useCards(type?: CardType) {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false; // true once the page has moved on
    setLoading(true);
    setError('');

    getCards({ type })
      .then((data) => {
        if (!ignore) setCards(data);
      })
      .catch((err) => {
        console.error(err);
        if (!ignore) setError('Could not load cards. Please try again later.');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [type]);

  return { cards, loading, error };
}
