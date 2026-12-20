// OWNER: Muhammad Hani  (Assignment 2)
// MenuTable: admin table of all dishes: Name, Category, Price, Available, Actions.
// On each row:
//   - Edit   -> open EditDishForm (price + availability)   -> PUT /api/menu/:id
//   - Delete -> after window.confirm("Delete?")            -> DELETE /api/menu/:id
// After any change, fetch the menu again so the table updates.
// Props: refreshKey  -> when it changes, fetch the menu again (useEffect dependency)

import { Placeholder } from "./Placeholder";

export function MenuTable({ refreshKey }) {
  // TODO (Hani)
  return <Placeholder name="MenuTable (Edit / Delete)" owner="Hani" />;
}
