// OWNER: Muhammad Hani
// MenuList: fetches the menu and shows each dish with DishCard using .map().
// Three states matter: loading (Loader), error (ErrorBox), and data (cards).
// Same pattern as the Lab 10 SkillsSection: useState + useEffect + fetch + try/catch/finally.

import { useState, useEffect } from "react";
import { MENU_URL } from "../api";
import { restaurant } from "../data/restaurant";
import { Loader } from "./Loader";
import { ErrorBox } from "./ErrorBox";
import { CategoryFilter } from "./CategoryFilter";
import { DishCard } from "./DishCard";

export function MenuList() {
  // The dishes from the menu (empty list at first)
  const [dishes, setDishes] = useState([]);
  // Stays true until the data arrives
  const [loading, setLoading] = useState(true);
  // Error message if the fetch fails
  const [error, setError] = useState(null);
  // Currently selected category ("All" at first)
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Fetch the menu as soon as the component loads
  useEffect(() => {
    // Stop state updates if the component is removed (prevents memory leaks)
    let isMounted = true;

    const fetchMenu = async () => {
      try {
        // Get the menu from the file/server
        const response = await fetch(MENU_URL);

        // If the server returned an error, throw it
        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        // Convert the JSON into a JavaScript array
        const json = await response.json();

        if (isMounted) {
          setDishes(json);
        }
      } catch {
        if (isMounted) {
          setError("Could not load the menu. Please check the server.");
        }
      } finally {
        // Loading is finished whether the fetch worked or failed
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMenu();

    // Cleanup: when the component is removed, set isMounted to false
    return () => {
      isMounted = false;
    };
  }, []);

  // Filter the dishes by the selected category ("All" shows everything)
  const filteredDishes =
    selectedCategory === "All"
      ? dishes
      : dishes.filter((dish) => dish.category === selectedCategory);

  return (
    <section id="menu" className="scroll-mt-8">
      {/* Section header: script label, heading, and muted subtitle */}
      <div className="text-center mb-8">
        <p className="font-script text-2xl text-primary">Straight from the coals</p>
        <h2 className="font-display text-4xl text-ink mt-1">Our Menu</h2>
        <p className="text-sm text-muted mt-2">
          Every dish fresh, slow-cooked over live charcoal.
        </p>
      </div>

      {/* Show the spinner while loading */}
      {loading && <Loader text="Loading menu..." />}

      {/* Show a friendly error box if something failed */}
      {error && <ErrorBox message={error} />}

      {/* Show the data only when loading is done and there is no error */}
      {!loading && !error && (
        <>
          {/* Category buttons */}
          <CategoryFilter
            categories={restaurant.categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />

          {/* Dish grid, or a message if nothing matches the filter */}
          {filteredDishes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredDishes.map((dish) => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted py-10">No dishes in this category</p>
          )}
        </>
      )}
    </section>
  );
}
