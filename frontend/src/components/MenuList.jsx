// OWNER: Muhammad Hani
// MenuList: menu fetch karta hai aur dishes ko DishCard mein .map() se dikhata hai.
// Teen states zaroori hain: loading (Loader), error (ErrorBox), data (cards).
// Pattern bilkul Lab 10 ke SkillsSection jaisa: useState + useEffect + fetch + try/catch/finally.

import { Placeholder } from "./Placeholder";
// import { useState, useEffect } from "react";
// import { MENU_URL } from "../api";
// import { Loader } from "./Loader";
// import { ErrorBox } from "./ErrorBox";
// import { CategoryFilter } from "./CategoryFilter";
// import { DishCard } from "./DishCard";

export function MenuList() {
  // TODO (Hani):
  // 1. const [dishes, setDishes] = useState([]); loading aur error states bhi
  // 2. useEffect mein fetch(MENU_URL)
  // 3. selectedCategory state + <CategoryFilter />
  // 4. dishes.filter(...).map((dish) => <DishCard key={dish.id} dish={dish} />)
  return (
    <section id="menu">
      <Placeholder name="MenuList (CategoryFilter + DishCards)" owner="Hani" />
    </section>
  );
}
