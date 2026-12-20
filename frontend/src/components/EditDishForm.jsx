// OWNER: Muhammad Hani  (Assignment 2)
// EditDishForm: ek dish ki price aur availability badalne ka chhota form / modal.
// Props: dish, onSave(updatedDish), onCancel()

import { useState } from "react";

export function EditDishForm({ dish, onSave, onCancel }) {
  // Price ka local state (shuru mein dish ki current price)
  const [price, setPrice] = useState(dish.price);
  // Available checkbox ka state
  const [isAvailable, setIsAvailable] = useState(dish.is_available);
  // Validation error message
  const [formError, setFormError] = useState("");

  // Save button par form ki check karo aur save karo
  const handleSubmit = () => {
    // Price 0 se bada hona chahiye
    if (Number(price) <= 0) {
      setFormError("Price 0 se zyada hona chahiye.");
      return;
    }

    // Sab theek hai: updated dish parent ko bhejo
    onSave({ ...dish, price: Number(price), is_available: isAvailable });
  };

  return (
    <div className="bg-surface border border-line rounded-xl p-6">
      {/* Dish ka naam heading mein */}
      <h3 className="font-display text-2xl text-ink mb-5">Edit: {dish.name}</h3>

      {/* Price input */}
      <label className="block text-xs uppercase tracking-widest text-muted mb-2">
        Price (Rs.)
      </label>
      <input
        type="number"
        min="1"
        value={price}
        // Jaise likhein, state update ho
        onChange={(e) => {
          setPrice(e.target.value);
          setFormError("");
        }}
        className="w-full bg-section border border-line text-ink rounded-sm px-4 py-2 mb-4 focus:border-primary outline-none"
      />

      {/* Available checkbox */}
      <label className="flex items-center gap-3 text-ink mb-5">
        <input
          type="checkbox"
          checked={isAvailable}
          onChange={(e) => setIsAvailable(e.target.checked)}
          className="accent-primary"
        />
        Available
      </label>

      {/* Validation error, agar ho */}
      {formError && <p className="text-sm text-primary mb-4">{formError}</p>}

      {/* Save aur Cancel buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          className="bg-primary hover:bg-primary-hover text-page text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition"
        >
          Save
        </button>
        <button
          onClick={onCancel}
          className="border border-primary text-primary hover:bg-primary hover:text-page text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
