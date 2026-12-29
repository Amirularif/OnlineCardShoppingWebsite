import React from 'react';
import { Link } from 'react-router-dom';
import { getCardImage } from '../utils/cardImage';
import { getStockStatus, getSubtitle } from '../utils/productText';
import '../styles-card.css';

// One product in a list: a single, a graded card or a booster box
function Card({ onAddToCart, ...product }) {
  const { id, type, name, stock, price, image } = product;
  const status = getStockStatus(stock);

  return (
    <article className="product-card">
      <Link to={`/card/${id}`} className="product-card-link">
        <div className="product-card-media">
          <img src={getCardImage(type, image)} alt="" loading="lazy" />
        </div>
        <h3 className="product-card-name">{name}</h3>
      </Link>
      <p className="product-card-subtitle">{getSubtitle(product)}</p>
      <p className={`product-card-stock ${status.level}`}>{status.text}</p>
      <div className="product-card-footer">
        <span className="product-card-price">${price.toFixed(2)}</span>
        <button
          type="button"
          className="product-card-button"
          aria-label={stock === 0 ? `${name} is sold out` : `Add ${name} to cart`}
          disabled={stock === 0}
          onClick={() => onAddToCart(product)}
        >
          {stock === 0 ? 'Sold out' : 'Add to cart'}
        </button>
      </div>
    </article>
  );
}

export default Card;
