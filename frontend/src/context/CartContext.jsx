// OWNER: Syed Hussain Askari Naqvi
// CartContext: shares the cart across the whole app (the Navbar badge,
// the DishCard Add button and the MyOrder panel all read the cart from here).
// The cart lives only in browser memory: refreshing the page empties it.

import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // Each cart item: { id, name, price }
  const [cartItems, setCartItems] = useState([]);

  // Add a dish to the cart only once.
  function addToCart(dish) {
    if (!isInCart(dish.id)) {
      const item = { id: dish.id, name: dish.name, price: dish.price };
      setCartItems((prev) => [...prev, item]);
    }
  }

  // Remove the dish with the given id from the cart.
  function removeFromCart(id) {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }

  // Empty the cart after an order is placed.
  function clearCart() {
    setCartItems([]);
  }

  // Check whether the dish is already in the cart.
  function isInCart(id) {
    return cartItems.some((item) => item.id === id);
  }

  // Work out the cart total (and the item count below).
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    isInCart,
    total,
    count: cartItems.length,
  };

  // The cart lives in browser memory; the menu and orders are saved in MySQL.
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// In any component: const { cartItems, addToCart } = useCart();
export function useCart() {
  return useContext(CartContext);
}
