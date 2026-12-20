// OWNER: Muhammad Hani
// DishCard: one dish card: name, description, "Rs. 650", and the Add to Order button.
// The button has 3 states:
//   - normal:             "Add to Order"
//   - already in cart:    "Added ✓"   (disabled)
//   - is_available false: "Sold out"  (disabled)
// Props: dish  ({ id, name, category, price, description, image, is_available })

import { Placeholder } from "./Placeholder";
// import { useCart } from "../context/CartContext";

export function DishCard({ dish }) {
  // TODO (Hani): const { addToCart, isInCart } = useCart();
  return <Placeholder name={`DishCard: ${dish?.name}`} owner="Hani" />;
}
