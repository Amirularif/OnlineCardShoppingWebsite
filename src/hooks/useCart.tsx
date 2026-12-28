import { createContext, ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CartItem } from '../interfaces/cart';
import * as cartService from '../services/cartService';
import { useAuth } from './useAuth';

interface CartContextValue {
  items: CartItem[];
  count: number; // how many cards in total, for the header
  loading: boolean;
  error: string;
  addToCart: (cardId: number) => Promise<void>;
  updateQuantity: (cardId: number, quantity: number) => Promise<void>;
  removeFromCart: (cardId: number) => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

// Shares the logged-in user's cart with every page
export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id;
  const navigate = useNavigate();
  const location = useLocation();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const latestLoad = useRef(0); // so an older, slower reply can't replace a newer one

  const loadCart = useCallback(async () => {
    const thisLoad = ++latestLoad.current;
    try {
      const cart = await cartService.getCart();
      if (thisLoad !== latestLoad.current) return;
      setItems(cart);
      setError('');
    } catch (err) {
      if (thisLoad !== latestLoad.current) return;
      setError((err as Error).message);
    }
    setLoading(false);
  }, []);

  // Load the cart after login, and empty it after logout
  useEffect(() => {
    latestLoad.current++;
    setItems([]);
    setError('');
    setLoading(userId !== undefined);
    if (userId !== undefined) loadCart();
  }, [userId, loadCart]);

  // Hide the message after 3 seconds
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  // Make a change on the backend, then show the cart as the backend has it
  const change = async (action: () => Promise<void>, successMessage: string) => {
    try {
      await action();
      setMessage(successMessage);
    } catch (err) {
      setMessage((err as Error).message);
    }
    await loadCart();
  };

  const addToCart = async (cardId: number) => {
    if (!user) {
      navigate('/login', { state: { from: location.pathname } });
      return;
    }
    await change(() => cartService.addToCart(cardId), 'Successfully added to cart!');
  };

  const updateQuantity = (cardId: number, quantity: number) =>
    change(() => cartService.updateQuantity(cardId, quantity), '');

  const removeFromCart = (cardId: number) =>
    change(() => cartService.removeFromCart(cardId), 'Removed from cart!');

  const count = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, loading, error, addToCart, updateQuantity, removeFromCart }}>
      {children}
      {message && <div className="success-message" role="status">{message}</div>}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart must be used inside CartProvider');
  return cart;
}
