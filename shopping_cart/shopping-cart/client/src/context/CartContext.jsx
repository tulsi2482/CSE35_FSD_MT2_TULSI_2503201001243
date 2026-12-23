import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api.js';

const CartContext = createContext(null);
const emptySummary = { uniqueItems: 0, totalItems: 0, subtotal: 0, discount: 0, total: 0 };

export function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [], summary: emptySummary });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Run a cart request, then store whatever the server says the cart now is
  async function run(action) {
    setBusy(true);
    setError('');
    try {
      await action();
      const [{ items }, summary] = await Promise.all([api.getCart(), api.getSummary()]);
      setCart({ items, summary });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    run(() => Promise.resolve());
  }, []);

  const value = {
    ...cart,
    error,
    busy,
    dismissError: () => setError(''),
    addItem: (id) => run(() => api.addItem(id)),
    updateItem: (id, quantity) => run(() => api.updateItem(id, quantity)),
    deleteItem: (id) => run(() => api.deleteItem(id)),
    clearCart: () => run(() => api.clearCart()),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
