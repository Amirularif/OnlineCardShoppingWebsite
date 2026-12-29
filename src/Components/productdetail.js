import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { getCardImage } from '../utils/cardImage';
import { getDetailRows, getHeading, getStockStatus } from '../utils/productText';
import '../styles-product-detail.css';

// The big panel on the detail page, for cards and booster boxes
function ProductDetail({ product }) {
  const { id, type, description, stock, price, image } = product;
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [shareText, setShareText] = useState('');
  const status = getStockStatus(stock);
  const soldOut = stock === 0;

  const handleAdd = async () => {
    setAdding(true);
    const added = await addToCart(id, quantity);
    setAdding(false);
    return added;
  };

  // There is no checkout yet, so this goes to the cart
  const handleBuyNow = async () => {
    if (await handleAdd()) navigate('/cart');
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareText('Link copied');
    } catch {
      setShareText('Could not copy the link');
    }
    setTimeout(() => setShareText(''), 2000);
  };

  return (
    <section className="product-detail">
      <div className="product-detail-media">
        <img src={getCardImage(type, image)} alt="" />
      </div>
      <div className="product-detail-info">
        <div className="product-detail-top">
          <p className="product-detail-generation">{description}</p>
          <span className="product-detail-share-text" role="status">{shareText}</span>
          <button type="button" className="product-detail-icon" aria-label="Add to favourites">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />
            </svg>
          </button>
          <button type="button" className="product-detail-icon" aria-label="Copy the link" onClick={handleShare}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 15V4M8 7.5 12 3.5l4 4M6 11.5v8h12v-8" />
            </svg>
          </button>
        </div>
        <h1 className="product-detail-name">{getHeading(product)}</h1>
        <div className="product-detail-price-row">
          <span className="product-detail-price">${price.toFixed(2)}</span>
          <span className={`product-detail-stock ${status.level}`}>{status.text}</span>
        </div>
        <dl className="product-detail-rows">
          {getDetailRows(product).map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="product-detail-actions">
          <div className="quantity-picker" role="group" aria-label="Quantity">
            <button type="button" aria-label="One less" disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)}>−</button>
            <span aria-live="polite">{quantity}</span>
            <button type="button" aria-label="One more" disabled={quantity >= stock} onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
          <button type="button" className="product-detail-add" disabled={soldOut || adding} onClick={handleAdd}>
            {soldOut ? 'Sold out' : 'Add to cart'}
          </button>
          <button type="button" className="product-detail-buy" disabled={soldOut || adding} onClick={handleBuyNow}>
            Buy now
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
