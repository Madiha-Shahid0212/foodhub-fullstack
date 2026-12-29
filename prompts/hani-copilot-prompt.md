# Copilot prompt for Muhammad Hani

Neeche wala poora text copy kar ke VS Code Copilot Chat (Agent mode) mein paste karo.
Pehle `main` se latest code pull karo aur apni branch `hani` par ho.

---

You are helping me build my part of a university group project: a food ordering web app called
"Angaar BBQ & Grill" (React + Vite + Tailwind CSS v4 + Context API; an Express + MySQL backend comes later).
The React app is in the `frontend/` folder. Read `README.md`, `frontend/src/index.css`, `frontend/src/api.js`,
`frontend/src/context/CartContext.jsx` and `frontend/public/menu.json` first.

## My files (edit ONLY these)
- `frontend/src/components/MenuList.jsx`
- `frontend/src/components/CategoryFilter.jsx`
- `frontend/src/components/DishCard.jsx`
- `frontend/src/components/MenuTable.jsx`
- `frontend/src/components/EditDishForm.jsx`

Do NOT edit any other file (App.jsx, UserPortal.jsx, AdminPortal.jsx, index.css, api.js, CartContext.jsx,
Loader.jsx, ErrorBox.jsx belong to teammates). If you think another file needs a change, tell me instead of
editing it. Each of my files already has an `OWNER` comment, the props it receives, and `TODO` notes: keep
the props exactly as written there and remove the `Placeholder` import once the component is real.

## Code style (must match our class labs exactly)
- Function components with named exports: `export function DishCard({ dish }) { ... }`
- Double quotes, semicolons, 2-space indentation
- Styling ONLY with Tailwind classes using our theme tokens from `index.css`
  (`bg-page`, `bg-section`, `bg-surface`, `border-line`, `text-ink`, `text-muted`, `bg-primary`, `text-primary`,
  `hover:bg-primary-hover`, `text-success`, `bg-soft`, `font-display`, `font-script`).
  Never use default Tailwind colors like `bg-red-500` or `text-white`. Use the ready classes in the README style guide.
- Short, simple comments above each step explaining what it does (students must explain the code in a viva)
- ALL code comments and ALL text shown on screen (labels, buttons, messages) must be in English
- Keep it simple: plain `useState`, `useEffect`, `fetch`, `.map()`, `.filter()`. No extra libraries,
  no TypeScript, no React Router, no axios.
- Data fetching MUST follow this exact pattern from our lab:

```jsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  let isMounted = true;

  const fetchMenu = async () => {
    try {
      const response = await fetch(MENU_URL);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const json = await response.json();

      if (isMounted) {
        setData(json);
      }
    } catch (err) {
      if (isMounted) {
        setError("Could not load the menu. Please check the server.");
      }
    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  };

  fetchMenu();

  return () => {
    isMounted = false;
  };
}, []);
```

Then render: `{loading && <Loader text="Loading menu..." />}`, `{error && <ErrorBox message={error} />}`,
and the data only when not loading and no error. Always import URLs from `../api` and never hard-code them.

## Data shape (one dish)
`{ id, name, category, price, description, image, is_available }`. The price is a number, so show it as `Rs. {price}`.
`image` may be an empty string: show a nice dark placeholder block (for example the dish's first letter in
`font-display text-primary` on `bg-section`) instead of a broken image.
Categories come from `restaurant.categories` in `src/data/restaurant.js`.

## What to build

### 1. MenuList.jsx (user portal, Assignment 1)
- Fetch `MENU_URL` with the pattern above. Show a Loader, an ErrorBox and the data.
- A section header in our style: a script label (`font-script text-2xl text-primary`, e.g. "Straight from the coals"),
  then the heading "Our Menu" (`font-display text-4xl`), then a short muted line.
- `selectedCategory` state (default "All") and `<CategoryFilter categories={restaurant.categories} selected={selectedCategory} onSelect={setSelectedCategory} />`
- Filter the dishes by category, then `.map((dish) => <DishCard key={dish.id} dish={dish} />)` in a responsive grid
  (`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6`).
- If no dishes match, show a friendly "No dishes in this category" message.
- Keep `<section id="menu">` so the Hero button can scroll to it.

### 2. CategoryFilter.jsx
- `["All", ...categories].map(...)` into buttons. The selected one uses the gold main button style and the others
  use the outline style (classes in the README).

### 3. DishCard.jsx
- `const { addToCart, isInCart } = useCart();` from `../context/CartContext`
- A card with the image area on top, a category badge, name (`font-display`), muted description, and the price in gold.
- The button has 3 states:
  - `!dish.is_available`: "Sold out", disabled (disabled style), and the card slightly faded (`opacity-60`)
  - `isInCart(dish.id)`: "Added ✓", disabled
  - otherwise: "Add to Order" (gold main button), `onClick={() => addToCart(dish)}`
- Subtle hover: `hover:border-primary transition`.
- Note: `addToCart` may still be a stub until Hussain finishes CartContext. That is fine: just call it.

### 4. MenuTable.jsx (admin portal, Assignment 2)
- Props: `{ refreshKey }`. Fetch `MENU_URL` with the same pattern, but put `refreshKey` in the useEffect
  dependency array so the table refetches when a dish is added.
- Also keep a local `reload` counter state in the dependency array and bump it after every edit/delete.
- A table (`bg-surface border border-line rounded-xl`) with columns: Name, Category, Price, Status
  ("Available" in `text-success` / "Sold out" in `text-muted`), Actions.
- Each row has an Edit button (outline) and a Delete button.
- Delete: `if (window.confirm(\`Delete "${dish.name}"?\`))` then `fetch(\`${MENU_API}/${dish.id}\`, { method: "DELETE" })`,
  check `response.ok`, then bump `reload`. On failure show an inline error message such as
  "Could not delete the dish. Is the server running?". Never crash.
- Edit: `editingDish` state. When it is set, render `<EditDishForm dish={editingDish} onSave={handleSave} onCancel={() => setEditingDish(null)} />`
- `handleSave(updated)`: `fetch(\`${MENU_API}/${updated.id}\`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ price: updated.price, is_available: updated.is_available }) })`,
  check `response.ok`, close the form, bump `reload`. Show an inline error on failure.
- Note: the backend is not ready yet, so PUT/DELETE will currently fail. Make sure the failure is handled nicely.

### 5. EditDishForm.jsx
- Props: `{ dish, onSave, onCancel }`. Local state for `price` (number input, min 1) and `isAvailable` (checkbox).
- Validation: price must be greater than 0, otherwise show a small error and do not call onSave.
- Save calls `onSave({ ...dish, price: Number(price), is_available: isAvailable })`. Cancel calls `onCancel()`.
- Style it as a panel/modal: `bg-surface border border-line rounded-xl p-6`, with gold Save and outline Cancel buttons.

## When done
- Run `npm run build` and `npm run lint` inside `frontend/` and fix any errors.
- Check in the browser (`npm run dev`): filter buttons work, Sold out and Added states show, and if I rename
  `public/menu.json` the ErrorBox appears instead of a blank page.
- Give me a short summary of what each file does so I can explain it in the viva.
