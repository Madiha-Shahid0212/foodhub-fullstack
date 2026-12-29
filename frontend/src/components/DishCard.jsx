// OWNER: Muhammad Hani
// DishCard: one dish card: name, description, "Rs. 650", and the Add to Order button.
// The button has 3 states:
//   - normal:             "Add to Order"
//   - already in cart:    "Added ✓"   (disabled)
//   - is_available false: "Sold out"  (disabled)
// Props: dish  ({ id, name, category, price, description, image, is_available })

import { useCart } from "../context/CartContext";

export function DishCard({ dish }) {
  // Get the add function and the "is it in the cart?" check from CartContext
  const { addToCart, isInCart } = useCart();

  // True if this dish is already in the cart
  const inCart = isInCart(dish.id);

  return (
    <div
      // If the dish is sold out, show the card slightly faded
      className={`bg-surface border border-line rounded-xl overflow-hidden hover:border-primary transition ${
        !dish.is_available ? "opacity-60" : ""
      }`}
    >
      {/* Image area: show the photo, or the first letter if there is no image */}
      {dish.image ? (
        <img src={dish.image} alt={dish.name} className="w-full h-48 object-cover" />
      ) : (
        <div className="w-full h-48 bg-section flex items-center justify-center">
          <span className="font-display text-5xl text-primary">{dish.name.charAt(0)}</span>
        </div>
      )}

      <div className="p-5">
        {/* Category badge */}
        <span className="bg-soft text-primary text-xs px-3 py-1 rounded-sm">{dish.category}</span>

        {/* Dish name */}
        <h3 className="font-display text-xl text-ink mt-3">{dish.name}</h3>

        {/* Short description */}
        <p className="text-sm text-muted leading-relaxed mt-2">{dish.description}</p>

        <div className="flex items-center justify-between mt-5">
          {/* Price in gold */}
          <span className="font-display text-xl text-primary">Rs. {dish.price}</span>

          {/* Button: show one of the 3 states */}
          {!dish.is_available ? (
            <button
              disabled
              className="border border-line text-muted text-xs uppercase tracking-widest px-6 py-3 rounded-sm cursor-not-allowed"
            >
              Sold out
            </button>
          ) : inCart ? (
            <button
              disabled
              className="border border-line text-muted text-xs uppercase tracking-widest px-6 py-3 rounded-sm cursor-not-allowed"
            >
              Added ✓
            </button>
          ) : (
            <button
              // On click, add this dish to the cart
              onClick={() => addToCart(dish)}
              className="bg-primary hover:bg-primary-hover text-page text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition"
            >
              Add to Order
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
