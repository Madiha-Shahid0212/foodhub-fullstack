// OWNER: Muhammad Hani  (Assignment 2)
// MenuTable: admin ke liye saari dishes ki table: Name, Category, Price, Available, Actions.
// Har row par:
//   - Edit   -> EditDishForm kholo (price + availability)  -> PUT /api/menu/:id
//   - Delete -> window.confirm("Delete?") ke baad         -> DELETE /api/menu/:id
// Change ke baad menu dobara fetch karo, taake table update ho.
// Props: refreshKey  -> ye badle to menu dobara fetch karo (useEffect dependency)

import { Placeholder } from "./Placeholder";

export function MenuTable({ refreshKey }) {
  // TODO (Hani)
  return <Placeholder name="MenuTable (Edit / Delete)" owner="Hani" />;
}
