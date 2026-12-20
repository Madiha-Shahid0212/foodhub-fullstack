// OWNER: Muhammad Hani
// DishCard: ek dish ka card: naam, description, "Rs. 650", aur Add to Order button.
// Button ke 3 states:
//   - normal:            "Add to Order"
//   - cart mein hai:     "Added ✓"   (disabled)
//   - is_available false: "Sold out" (disabled)
// Props: dish  ({ id, name, category, price, description, image, is_available })

import { useCart } from "../context/CartContext";

export function DishCard({ dish }) {
  // CartContext se add function aur "cart mein hai?" check lo
  const { addToCart, isInCart } = useCart();

  // Dish cart mein hai to true
  const inCart = isInCart(dish.id);

  return (
    <div
      // Sold out ho to card halka faded dikhao
      className={`bg-surface border border-line rounded-xl overflow-hidden hover:border-primary transition ${
        !dish.is_available ? "opacity-60" : ""
      }`}
    >
      {/* Image area: image ho to photo, warna pehla harf placeholder */}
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

        {/* Dish ka naam */}
        <h3 className="font-display text-xl text-ink mt-3">{dish.name}</h3>

        {/* Chhoti description */}
        <p className="text-sm text-muted leading-relaxed mt-2">{dish.description}</p>

        <div className="flex items-center justify-between mt-5">
          {/* Price gold mein */}
          <span className="font-display text-xl text-primary">Rs. {dish.price}</span>

          {/* Button: 3 states mein se ek */}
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
              // Click par dish cart mein daalo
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
