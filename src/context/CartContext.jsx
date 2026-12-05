// src/context/CartContext.jsx
import { createContext, useState, useEffect, useContext } from 'react';

// Create the context
export const CartContext = createContext();

// Create the provider component
export function CartProvider({ children }) {
  // Lazy-load initial state from Local Storage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('battechno_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Sync to Local Storage whenever the cart changes
  useEffect(() => {
    localStorage.setItem('battechno_cart', JSON.stringify(cart));
  }, [cart]);

  // Add item or increment quantity if it already exists, respecting stock limits
  const addToCart = (product, quantity) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      
      if (existingItem) {
        // Calculate new quantity without exceeding stock
        const newQuantity = Math.min(existingItem.quantity + quantity, product.stockQuantity);
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: newQuantity } : item
        );
      }
      
      // Add new item, ensuring initial quantity doesn't exceed stock
      return [...prevCart, { ...product, quantity: Math.min(quantity, product.stockQuantity) }];
    });
  };

  // Update quantity directly (for cart page inputs), respecting stock limits
  const updateQuantity = (id, newQuantity) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id) {
          // Ensure quantity is at least 1 and at most the available stock
          const validQuantity = Math.max(1, Math.min(newQuantity, item.stockQuantity));
          return { ...item, quantity: validQuantity };
        }
        return item;
      })
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Dynamically calculate derived totals
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        addToCart, 
        updateQuantity, 
        removeFromCart, 
        clearCart, 
        itemCount, 
        cartTotal 
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook for easier consumption in components
export const useCart = () => {
  return useContext(CartContext);
};