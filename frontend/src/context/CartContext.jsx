import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import API from '../utils/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart,    setCart]    = useState({ items: [], totalPrice: 0, totalItems: 0 });
  const [loading, setLoading] = useState(false);

  // Fetch cart from server when user logs in
  useEffect(() => {
    if (user) fetchCart();
    else      setCart({ items: [], totalPrice: 0, totalItems: 0 });
  }, [user]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await API.get('/cart');
      setCart(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = useCallback(async (productId, quantity = 1) => {
    const res = await API.post('/cart/add', { productId, quantity });
    setCart(res.data);
    return res.data;
  }, []);

  const updateQuantity = useCallback(async (productId, quantity) => {
    const res = await API.put('/cart/update', { productId, quantity });
    setCart(res.data);
    return res.data;
  }, []);

  const removeItem = useCallback(async (productId) => {
    const res = await API.delete(`/cart/remove/${productId}`);
    setCart(res.data);
    return res.data;
  }, []);

  const clearCart = useCallback(async () => {
    await API.delete('/cart/clear');
    setCart({ items: [], totalPrice: 0, totalItems: 0 });
  }, []);

  const itemCount = cart.items?.reduce((a, i) => a + i.quantity, 0) || 0;

  return (
    <CartContext.Provider value={{ cart, loading, addToCart, updateQuantity, removeItem, clearCart, itemCount, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
