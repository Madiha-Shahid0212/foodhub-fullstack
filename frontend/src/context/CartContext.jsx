// OWNER: Syed Hussain Askari Naqvi
// CartContext: cart ka data poori app mein share karta hai (Navbar badge,
// DishCard ka Add button, MyOrder panel sab isi se cart lete hain).
// Cart sirf browser ki memory mein hai: page refresh karo to khaali ho jata hai.

import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // cartItems ka har item: { id, name, price }
  const [cartItems, setCartItems] = useState([]);

  // Dish ko cart mein sirf ek baar add karo.
  function addToCart(dish) {
    if (!isInCart(dish.id)) {
      const item = { id: dish.id, name: dish.name, price: dish.price };
      setCartItems((prev) => [...prev, item]);
    }
  }

  // Di hui id wali dish ko cart se hatao.
  function removeFromCart(id) {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }

  // Order place hone ke baad cart khaali karo.
  function clearCart() {
    setCartItems([]);
  }

  // Check karo ke dish pehle se cart mein hai ya nahi.
  function isInCart(id) {
    return cartItems.some((item) => item.id === id);
  }

  // Cart ka total aur item count nikaalo.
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

  // Cart browser memory mein rehta hai; menu aur orders MySQL mein save honge.
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Kisi bhi component mein: const { cartItems, addToCart } = useCart();
export function useCart() {
  return useContext(CartContext);
}
