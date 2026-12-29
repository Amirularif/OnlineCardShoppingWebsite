import React from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from './header';
import Card from './card';
import Autobiography from './autobioheader';
import Filter from './filter';
import Footer from './footer';
import { useCards } from '../hooks/useCards';
import { useCardFilters } from '../hooks/useCardFilters';
import { useCart } from '../hooks/useCart';
import '../styles.css';
import '../styles-header.css';

// The shared layout of the singles, graded and booster pages
function ProductPage({ type, emptyMessage, showCondition }) {
  const { addToCart } = useCart();
  const { cards, loading, error } = useCards(type);
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const { filters, setFilters, clearFilters, priceRange, filteredCards } = useCardFilters(cards, search);

  const handleClear = () => {
    clearFilters();
    setSearchParams({});
  };

  let message = '';
  if (loading) message = 'Loading cards...';
  else if (error) message = error;
  else if (cards.length === 0) message = emptyMessage;
  else if (filteredCards.length === 0) message = 'No result';

  return (
    <div className="App">
      <Header />
      <Autobiography />
      <div className="content-container">
        <div className="filter-container">
          <Filter
            filters={filters}
            onChange={setFilters}
            onClear={handleClear}
            priceRange={priceRange}
            showCondition={showCondition}
          />
        </div>
        <div className="card-container">
          {message ? (
            <div className="no-result">{message}</div>
          ) : (
            filteredCards.map((card) => (
              <Card key={card.id} {...card} onAddToCart={(chosen) => addToCart(chosen.id)} />
            ))
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ProductPage;
