import React from 'react';
import { Navigate } from 'react-router-dom';
import emptycarticon from '../icons/new cart.png'
import TotalPrice from '../Components/totalprice';
import Header from '../Components/header';
import Footer from '../Components/footer';
import { getCardImage } from '../utils/cardImage';
import { getDetail, getFullName } from '../utils/productText';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import '../styles-cart.css';
import '../styles-header.css'; 

function Cart() {
  const { user, loading: checkingLogin } = useAuth();
  const { items: cartItems, count, loading, error, updateQuantity, removeFromCart } = useCart();
  const ShoppingCartText = "Shopping Cart";
  const cartItemCount = count + " items";

  // The cart belongs to a user, so visitors need to log in first
  if (!checkingLogin && !user) return <Navigate to="/login" replace state={{ from: '/cart' }} />;

  if (cartItems.length === 0) {
    return (
      <div className="App">
        <Header />
        <div className="cart-container">
          <div className="cart-container-header">
            <div className="cart-container-shoppingtext">{ShoppingCartText}</div>
            <div className="cart-container-itemcounttext">{cartItemCount}</div>
          </div>
          <div className="empty-cart-container">
            <img  src={emptycarticon} alt="Cart Icon" className="empty-cart-icon"/>
            <p>{checkingLogin || loading ? 'Loading your cart...' : error || 'Add item to view them in cart'}</p>
          </div>
          <div className="cart-total-price-container">
            <div className="total-price">
              <TotalPrice totalPrice={0} />
            </div>
            <button className="cart-total-checkout-btn">Checkout</button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const calculatePrice = (item) => (item.price * item.quantity).toFixed(2);

  const totalPrice = cartItems
    .reduce((total, item) => total + item.price * item.quantity, 0)
    .toFixed(2);

  // Offer 1 to 10, but never more than the stock
  const quantityOptions = (item) => {
    const max = Math.max(Math.min(10, item.stock), item.quantity);
    return Array.from({ length: max }, (_, index) => index + 1);
  };

  return (
    <div className="App">
      <Header/>
      <div className="cart-container">
        <div className="cart-container-header">
          <div className="cart-container-shoppingtext">
            {ShoppingCartText}
          </div>
          <div className="cart-container-itemcounttext">
            {cartItemCount}
          </div>
        </div>
        <div className="cart-items-container">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-left-container">
                <img src={getCardImage(item.type, item.image)} alt={item.name} className="cart-item-image" />
              </div>
              <div className="cart-item-middleleft-container">
                <div className="cart-items-name-description">
                  <p className="name">{getFullName(item)}</p>
                  <p className="description">{item.description}</p>
                  <p className="condition">{getDetail(item)}</p>
                  <p className="price">${item.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="cart-item-middleright-container">
              <div className="cart-item-dropdown-container">
                <select
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                  className="cart-item-dropdown"
                  >
                  {quantityOptions(item).map((number) => (
                    <option key={number} value={number}>
                      {number}
                    </option>
                  ))}
                </select>
                </div>
              </div>
              <div className="cart-items-right-container">
                <button className="cart-item-remove-button" onClick={() => removeFromCart(item.id)}>
                  X
                </button>
                <div className="cart-item-price">${calculatePrice(item)}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="cart-total-price-container">
          <div className="total-price">
            <TotalPrice totalPrice = {totalPrice} />
          </div>
          <button className="cart-total-checkout-btn">Checkout</button>
        </div>
      </div>
      <Footer />
    </div> 
  );
}

export default Cart;
