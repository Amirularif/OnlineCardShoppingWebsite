import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '../Components/header';
import Card from '../Components/card';
import ProductDetail from '../Components/productdetail';
import Footer from '../Components/footer';
import { useCard } from '../hooks/useCard';
import { useCards } from '../hooks/useCards';
import { useCart } from '../hooks/useCart';
import '../styles-header.css';
import '../styles-card-detail.css';

function CardDetail() {
  const { id } = useParams();
  const { card, loading, error } = useCard(id);
  const { cards } = useCards();
  const { addToCart } = useCart();

  if (loading || error || !card) {
    return (
      <div className="card-detail">
        <Header/>
        <div className="no-result">{loading ? 'Loading card...' : error || 'Card not found'}</div>
        <Footer/>
      </div>
    );
  }

  const handleAddToCart = (chosenCard) => {
    addToCart(chosenCard.id);
  };

  // Recommend 4 products of the same type: same generation first, then others
  const otherCards = cards.filter((other) => other.type === card.type && other.id !== card.id);
  const similarCards = otherCards.filter((other) => other.description === card.description);
  const remainingCards = otherCards.filter((other) => other.description !== card.description);
  const displayCards = [...similarCards, ...remainingCards].slice(0, 4);

  return (
    <div className="card-detail">
      <Header/>
      <ProductDetail key={card.id} product={card} />
      <div className="recommend-card-container">
        <div className="recommend-card-title-container">
          <p className="recommend-card-title">
            You might also like
          </p>
        </div>
        <div className="recommend-card-content-container">
        {displayCards.map((card) => (
          <Card key={card.id} {...card} onAddToCart={handleAddToCart} />
        ))}
        </div>
      </div>
      <Footer/>
    </div>
  );
}

export default CardDetail;
