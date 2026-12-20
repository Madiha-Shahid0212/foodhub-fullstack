// OWNER: Muhammad Hani  (Assignment 2)
// EditDishForm: small form / modal to change a dish's price and availability.
// Props: dish, onSave(updatedDish), onCancel()

import { useState } from "react";

export function EditDishForm({ dish, onSave, onCancel }) {
  // Local price state (starts with the dish's current price)
  const [price, setPrice] = useState(dish.price);
  // Local state for the Available checkbox
  const [isAvailable, setIsAvailable] = useState(dish.is_available);
  // Validation error message
  const [formError, setFormError] = useState("");

  // When Save is clicked, check the form and save it
  const handleSubmit = () => {
    // Price must be greater than 0
    if (Number(price) <= 0) {
      setFormError("Price must be greater than zero.");
      return;
    }

    // All good: send the updated dish to the parent component
    onSave({ ...dish, price: Number(price), is_available: isAvailable });
  };

  return (
    <div className="bg-surface border border-line rounded-xl p-6">
      {/* Dish name in the heading */}
      <h3 className="font-display text-2xl text-ink mb-5">Edit: {dish.name}</h3>

      {/* Price input */}
      <label className="block text-xs uppercase tracking-widest text-muted mb-2">
        Price (Rs.)
      </label>
      <input
        type="number"
        min="1"
        value={price}
        // Update the state as the user types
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

      {/* Validation error, if any */}
      {formError && <p className="text-sm text-primary mb-4">{formError}</p>}

      {/* Save and Cancel buttons */}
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
