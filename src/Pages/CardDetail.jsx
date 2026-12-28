import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '../Components/header';
import Card from '../Components/card';
import Footer from '../Components/footer';
import { useCard } from '../hooks/useCard';
import { useCards } from '../hooks/useCards';
import { useCart } from '../hooks/useCart';
import { getCardImage } from '../utils/cardImage';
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

  const handleBuyNow = () => {
    // Future implement
  };

  // Recommend 5 cards of the same type: same generation first, then others
  const otherCards = cards.filter((other) => other.type === card.type && other.id !== card.id);
  const similarCards = otherCards.filter((other) => other.description === card.description);
  const remainingCards = otherCards.filter((other) => other.description !== card.description);
  const displayCards = [...similarCards, ...remainingCards].slice(0, 5);

  return (
    <div className="card-detail">
      <Header/>
      <div className="card-detail-container">
        <div className="card-detail-left-container">
          <img src={getCardImage(card.type, card.image)} alt={card.name} className="card-detail-image" />
        </div>
        <div className="card-detail-right-container">
          <p className="card-detail-name">{card.title} {card.name} {card.rarity} {card.code} {card.set}</p>
          <div className="card-detail-description-and-buttons-container">
            <p className="card-detail-description">{card.description}</p>
            <button className="like-button">LIKE</button>
            <button className="share-button">SHARE</button>
          </div>
          <p className="card-detail-stock">Stock: {card.stock}</p>
          <p className="card-detail-condition">Condition {card.condition}</p>
          <p className="card-detail-price">Price: ${card.price.toFixed(2)}</p>
          <div className="buttons-container">
            <button className="card-detail-addtocart-btn" onClick={() => handleAddToCart(card)}>Add to Cart</button>
            <button className="card-detail-buynow-btn" onClick={handleBuyNow}>Buy Now</button>
          </div>
        </div>
      </div>
      <div className="recommend-card-container">
        <div className="recommend-card-title-container">
          <p className="recommend-card-title">
            You might also like
          </p>
        </div>
        <div className="recommend-card-content-container">
        {displayCards.map((card) => (
          <Card
            key={card.id}
            id={card.id}
            type={card.type}
            title={card.title}
            name={card.name}
            description={card.description}
            stock={card.stock}
            price={card.price}
            image={card.image}
            rarity={card.rarity}
            code={card.code}
            set={card.set}
            onAddToCart={handleAddToCart}
          />
        ))}
        </div>
      </div>
      <Footer/>
    </div>
  );
}

export default CardDetail;
