// OWNER: Syed Hussain Askari Naqvi  (Assignment 2)
// AddDishForm: name, category (dropdown), price -> POST /api/menu
// Validation: name is required, price > 0. On success: reset the form + show a success message.
// Props: onAdded()  -> call it after a dish is added so MenuTable refreshes

import { useState } from "react";
import { MENU_API } from "../api";
import { restaurant } from "../data/restaurant";

export function AddDishForm({ onAdded }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate fields and save the new dish.
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const trimmedName = name.trim();
    const numericPrice = Number(price);

    if (!trimmedName) {
      setError("Dish name is required.");
      return;
    }

    if (!category) {
      setError("Please choose a category.");
      return;
    }

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError("Price must be greater than zero.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(MENU_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          category,
          price: numericPrice,
          description: description.trim(),
          is_available: true,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      setName("");
      setCategory("");
      setPrice("");
      setDescription("");
      setSuccess("Dish added!");
      onAdded();
    } catch {
      setError("Could not add the dish. Is the server running?");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-surface border border-line rounded-xl p-6 mb-6">
      <h2 className="font-display text-2xl text-ink mb-5">Add New Dish</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="space-y-2 text-sm text-muted">
            Dish name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full bg-section border border-line rounded-sm px-4 py-3 text-ink focus:border-primary outline-none"
            />
          </label>

          <label className="space-y-2 text-sm text-muted">
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full bg-section border border-line rounded-sm px-4 py-3 text-ink focus:border-primary outline-none"
            >
              <option value="">Choose a category</option>
              {restaurant.categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm text-muted">
            Price
            <input
              type="number"
              min="0"
              step="any"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              className="w-full bg-section border border-line rounded-sm px-4 py-3 text-ink focus:border-primary outline-none"
            />
          </label>

          <label className="space-y-2 text-sm text-muted">
            Description (optional)
            <input
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="w-full bg-section border border-line rounded-sm px-4 py-3 text-ink focus:border-primary outline-none"
            />
          </label>
        </div>

        {error && <p className="text-sm text-primary">{error}</p>}
        {success && <p className="text-sm text-success">{success}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary hover:bg-primary-hover text-page text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Adding Dish..." : "Add Dish"}
        </button>
      </form>
    </section>
  );
}
