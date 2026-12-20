// OWNER: Syed Hussain Askari Naqvi
// MyOrder: cart panel: items list (har item par Remove), "Total: Rs. X",
// customer name input, aur Place Order button.
// Place Order -> POST /api/orders  { customer_name, items, total }
//   -> server "Order #N" wapas bhejega -> cart clear -> "Order #N placed!" dikhao.
// (Backend se pehle: sirf message dikha kar cart clear kar do.)

import { Placeholder } from "./Placeholder";
// import { useState } from "react";
// import { useCart } from "../context/CartContext";

export function MyOrder() {
  // TODO (Hussain): const { cartItems, removeFromCart, clearCart, total } = useCart();
  return (
    <aside>
      <Placeholder name="MyOrder panel" owner="Hussain" />
    </aside>
  );
}
