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
  addToCart: (productId: number, quantity?: number) => Promise<boolean>; // true if it was added
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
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
    let worked = true;
    try {
      await action();
      setMessage(successMessage);
    } catch (err) {
      worked = false;
      setMessage((err as Error).message);
    }
    await loadCart();
    return worked;
  };

  const addToCart = async (productId: number, quantity = 1) => {
    if (!user) {
      navigate('/login', { state: { from: location.pathname } });
      return false;
    }
    return change(() => cartService.addToCart(productId, quantity), 'Successfully added to cart!');
  };

  const updateQuantity = async (productId: number, quantity: number) => {
    await change(() => cartService.updateQuantity(productId, quantity), '');
  };

  const removeFromCart = async (productId: number) => {
    await change(() => cartService.removeFromCart(productId), 'Removed from cart!');
  };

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
