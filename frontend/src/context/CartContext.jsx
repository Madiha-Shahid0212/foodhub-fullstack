// OWNER: Syed Hussain Askari Naqvi
// CartContext: cart ka data poori app mein share karta hai (Navbar badge,
// DishCard ka Add button, MyOrder panel sab isi se cart lete hain).
// Cart sirf browser ki memory mein hai: page refresh karo to khaali ho jata hai.

import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // cartItems ka har item: { id, name, price }
  const [cartItems, setCartItems] = useState([]);

  // TODO (Hussain): dish ko cart mein add karo (agar pehle se na ho)
  function addToCart(dish) {
    console.log("addToCart abhi bana nahi:", dish);
  }

  // TODO (Hussain): id wali dish cart se nikalo
  function removeFromCart(id) {
    console.log("removeFromCart abhi bana nahi:", id);
  }

  // TODO (Hussain): order place hone ke baad cart khaali karo
  function clearCart() {
    setCartItems([]);
  }

  // TODO (Hussain): ye dish cart mein hai ya nahi (DishCard ka "Added" state)
  function isInCart(id) {
    return cartItems.some((item) => item.id === id);
  }

  // TODO (Hussain): total .reduce() se nikalo
  const total = 0;

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    isInCart,
    total,
    count: cartItems.length,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Kisi bhi component mein: const { cartItems, addToCart } = useCart();
export function useCart() {
  return useContext(CartContext);
}
