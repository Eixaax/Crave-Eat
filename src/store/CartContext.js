import { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  // Add item or increase quantity if already in cart
  const addItem = useCallback((dish, options = {}) => {
    const { size = 'medium', addons = [], quantity = 1 } = options;

    // Build a unique key from dish + size + addons combo
    const key = `${dish.id}-${size}-${addons.sort().join(',')}`;

    setItems(prev => {
      const existing = prev.find(i => i.key === key);

      if (existing) {
        // Already in cart — just increase quantity
        return prev.map(i =>
          i.key === key
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }

      // New item
      return [
        ...prev,
        {
          key,
          dish,
          size,
          addons,
          quantity,
          unitPrice: dish.price,
        },
      ];
    });
  }, []);

  // Remove item completely
  const removeItem = useCallback((key) => {
    setItems(prev => prev.filter(i => i.key !== key));
  }, []);

  // Change quantity — removes item if quantity hits 0
  const updateQuantity = useCallback((key, delta) => {
    setItems(prev =>
      prev
        .map(i => i.key === key ? { ...i, quantity: i.quantity + delta } : i)
        .filter(i => i.quantity > 0)
    );
  }, []);

  // Clear everything (after successful order)
  const clearCart = useCallback(() => setItems([]), []);

  // Derived values — computed, not stored
  const itemCount    = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal     = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const deliveryFee  = items.length > 0 ? 299 : 0;   // $2.99
  const serviceFee   = items.length > 0 ? 199 : 0;   // $1.99
  const total        = subtotal + deliveryFee + serviceFee;

  return (
    <CartContext.Provider value={{
      items,
      itemCount,
      subtotal,
      deliveryFee,
      serviceFee,
      total,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}