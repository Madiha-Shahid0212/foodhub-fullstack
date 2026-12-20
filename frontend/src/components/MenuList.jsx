// OWNER: Muhammad Hani
// MenuList: fetches the menu and renders each dish in a DishCard with .map().
// Three states are required: loading (Loader), error (ErrorBox), data (cards).
// Same pattern as Lab 10's SkillsSection: useState + useEffect + fetch + try/catch/finally.

import { Placeholder } from "./Placeholder";
// import { useState, useEffect } from "react";
// import { MENU_URL } from "../api";
// import { Loader } from "./Loader";
// import { ErrorBox } from "./ErrorBox";
// import { CategoryFilter } from "./CategoryFilter";
// import { DishCard } from "./DishCard";

export function MenuList() {
  // TODO (Hani):
  // 1. const [dishes, setDishes] = useState([]); plus loading and error states
  // 2. fetch(MENU_URL) inside useEffect
  // 3. selectedCategory state + <CategoryFilter />
  // 4. dishes.filter(...).map((dish) => <DishCard key={dish.id} dish={dish} />)
  return (
    <section id="menu">
      <Placeholder name="MenuList (CategoryFilter + DishCards)" owner="Hani" />
    </section>
  );
}
