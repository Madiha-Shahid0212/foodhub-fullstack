// OWNER: Muhammad Hani
// DishCard: ek dish ka card: naam, description, "Rs. 650", aur Add to Order button.
// Button ke 3 states:
//   - normal:            "Add to Order"
//   - cart mein hai:     "Added ✓"   (disabled)
//   - is_available false: "Sold out" (disabled)
// Props: dish  ({ id, name, category, price, description, image, is_available })

import { Placeholder } from "./Placeholder";
// import { useCart } from "../context/CartContext";

export function DishCard({ dish }) {
  // TODO (Hani): const { addToCart, isInCart } = useCart();
  return <Placeholder name={`DishCard: ${dish?.name}`} owner="Hani" />;
}
