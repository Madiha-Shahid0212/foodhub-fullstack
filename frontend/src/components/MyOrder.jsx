// OWNER: Syed Hussain Askari Naqvi
// MyOrder: cart panel: items list (har item par Remove), "Total: Rs. X",
// customer name input, aur Place Order button.
// Place Order -> POST /api/orders  { customer_name, items, total }
//   -> server "Order #N" wapas bhejega -> cart clear -> "Order #N placed!" dikhao.
// (Backend se pehle: sirf message dikha kar cart clear kar do.)

import { useState } from "react";
import { ORDERS_API } from "../api";
import { useCart } from "../context/CartContext";

export function MyOrder() {
  const { cartItems, removeFromCart, clearCart, total } = useCart();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate the name and send the order to the backend.
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(ORDERS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name.trim(),
          items: cartItems.map((item) => ({
            dish_id: item.id,
            price: item.price,
            quantity: 1,
          })),
          total,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const json = await response.json();
      clearCart();
      setName("");
      setSuccess(`Order #${json.id} placed!`);
    } catch {
      setError("Order place nahi ho saka. Server chal raha hai?");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <aside className="lg:sticky lg:top-24 bg-surface border border-line rounded-xl p-6 h-fit">
      <h2 className="font-display text-2xl text-ink mb-5">My Order</h2>

      {cartItems.length === 0 ? (
        <p className="text-muted">Your order is empty. Add something delicious!</p>
      ) : (
        <ul className="space-y-4">
          {cartItems.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-3 border-b border-line pb-3"
            >
              <div>
                <p className="text-ink">{item.name}</p>
                <p className="text-primary">Rs. {item.price}</p>
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                className="text-sm text-muted hover:text-primary"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="flex justify-between items-center border-t border-line mt-5 pt-4">
        <span className="text-muted">Total</span>
        <span className="font-display text-xl text-primary">Rs. {total}</span>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <label htmlFor="customer-name" className="block text-sm text-muted">
          Your name
        </label>
        <input
          id="customer-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full bg-section border border-line rounded-sm px-4 py-3 text-ink focus:border-primary outline-none"
        />

        {error && <p className="text-sm text-primary">{error}</p>}
        {success && <p className="text-sm text-success">{success}</p>}

        <button
          type="submit"
          disabled={cartItems.length === 0 || isSubmitting}
          className="w-full bg-primary hover:bg-primary-hover text-page text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </aside>
  );
}
