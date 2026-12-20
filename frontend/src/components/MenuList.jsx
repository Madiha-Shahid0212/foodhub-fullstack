// OWNER: Muhammad Hani
// MenuList: menu fetch karta hai aur dishes ko DishCard mein .map() se dikhata hai.
// Teen states zaroori hain: loading (Loader), error (ErrorBox), data (cards).
// Pattern bilkul Lab 10 ke SkillsSection jaisa: useState + useEffect + fetch + try/catch/finally.

import { useState, useEffect } from "react";
import { MENU_URL } from "../api";
import { restaurant } from "../data/restaurant";
import { Loader } from "./Loader";
import { ErrorBox } from "./ErrorBox";
import { CategoryFilter } from "./CategoryFilter";
import { DishCard } from "./DishCard";

export function MenuList() {
  // Menu ki dishes yahan aayengi (shuru mein khaali list)
  const [dishes, setDishes] = useState([]);
  // Jab tak data nahi aata loading true rahega
  const [loading, setLoading] = useState(true);
  // Agar fetch fail ho to error message
  const [error, setError] = useState(null);
  // Konsi category select hai (shuru mein "All")
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Component load hote hi menu fetch karo
  useEffect(() => {
    // Component band ho jaye to state update na ho (memory leak se bachao)
    let isMounted = true;

    const fetchMenu = async () => {
      try {
        // Menu file/server se mangwao
        const response = await fetch(MENU_URL);

        // Agar server ne error diya to error throw karo
        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        // JSON ko JavaScript array mein badlo
        const json = await response.json();

        if (isMounted) {
          setDishes(json);
        }
      } catch {
        if (isMounted) {
          setError("Menu load nahi ho saka. Server check karein.");
        }
      } finally {
        // Chahe kamyab ho ya fail, loading khatam
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMenu();

    // Cleanup: component chala jaye to isMounted false
    return () => {
      isMounted = false;
    };
  }, []);

  // Selected category ke hisaab se dishes chhano ("All" ho to sab)
  const filteredDishes =
    selectedCategory === "All"
      ? dishes
      : dishes.filter((dish) => dish.category === selectedCategory);

  return (
    <section id="menu" className="scroll-mt-8">
      {/* Section header: script label, heading, muted line */}
      <div className="text-center mb-8">
        <p className="font-script text-2xl text-primary">Straight from the coals</p>
        <h2 className="font-display text-4xl text-ink mt-1">Our Menu</h2>
        <p className="text-sm text-muted mt-2">Har dish taaza, dheemi aanch par pakayi hui.</p>
      </div>

      {/* Loading ke doran spinner */}
      {loading && <Loader text="Loading menu..." />}

      {/* Error aaye to friendly box */}
      {error && <ErrorBox message={error} />}

      {/* Data sirf tab dikhao jab loading khatam ho aur error na ho */}
      {!loading && !error && (
        <>
          {/* Category buttons */}
          <CategoryFilter
            categories={restaurant.categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />

          {/* Dishes ka grid, ya agar kuch na mile to message */}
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
