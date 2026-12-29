# Copilot prompt for Syed Hussain Askari Naqvi

Neeche wala poora text copy kar ke VS Code Copilot Chat (Agent mode) mein paste karo.
Pehle `main` se latest code pull karo aur apni branch `hussain` par ho.
**CartContext sab se pehle khatam kar ke push karna**, kyunke Hani aur Madiha ka kaam us par chalta hai.

---

You are helping me build my part of a university group project: a food ordering web app called
"Angaar BBQ & Grill" (React + Vite + Tailwind CSS v4 + Context API; an Express + MySQL backend comes later).
The React app is in the `frontend/` folder. Read `README.md`, `frontend/src/index.css`, `frontend/src/api.js`,
`frontend/src/context/CartContext.jsx`, `frontend/src/components/AdminPortal.jsx` and `frontend/public/orders.json` first.

## My files (edit ONLY these)
- `frontend/src/context/CartContext.jsx`
- `frontend/src/components/MyOrder.jsx`
- `frontend/src/components/AddDishForm.jsx`
- `frontend/src/components/OrdersPage.jsx`

Do NOT edit any other file (App.jsx, UserPortal.jsx, AdminPortal.jsx, index.css, api.js, Navbar.jsx, DishCard.jsx,
Loader.jsx, ErrorBox.jsx belong to teammates). If you think another file needs a change, tell me instead of
editing it. Each of my files already has an `OWNER` comment, the props it receives, and `TODO` notes: keep
the props and exported names exactly as written there and remove the `Placeholder` import once the component is real.

## Code style (must match our class labs exactly)
- Function components with named exports: `export function MyOrder() { ... }`
- Double quotes, semicolons, 2-space indentation
- Styling ONLY with Tailwind classes using our theme tokens from `index.css`
  (`bg-page`, `bg-section`, `bg-surface`, `border-line`, `text-ink`, `text-muted`, `bg-primary`, `text-primary`,
  `hover:bg-primary-hover`, `text-success`, `bg-soft`, `font-display`, `font-script`).
  Never use default Tailwind colors like `bg-red-500` or `text-white`. Use the ready classes in the README style guide.
- Short, simple comments above each step explaining what it does (students must explain the code in a viva)
- ALL code comments and ALL text shown on screen (labels, buttons, messages) must be in English
- Keep it simple: plain `useState`, `useEffect`, `useContext`, `fetch`, `.map()`, `.filter()`, `.reduce()`.
  No extra libraries, no TypeScript, no React Router, no axios.
- Always import URLs from `../api` (`ORDERS_URL`, `MENU_API`, `ORDERS_API`) and never hard-code them.
- Data fetching MUST follow this exact pattern from our lab:

```jsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  let isMounted = true;

  const fetchOrders = async () => {
    try {
      const response = await fetch(ORDERS_URL);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const json = await response.json();

      if (isMounted) {
        setData(json);
      }
    } catch (err) {
      if (isMounted) {
        setError("Could not load orders. Please check the server.");
      }
    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  };

  fetchOrders();

  return () => {
    isMounted = false;
  };
}, []);
```

Then render `<Loader text="..." />` while loading, `<ErrorBox message={error} />` on error, and the data otherwise.

## What to build

### 1. CartContext.jsx (DO THIS FIRST, Assignment 1)
Keep the existing exports `CartProvider` and `useCart`, and keep exactly these values in the context:
`cartItems, addToCart, removeFromCart, clearCart, isInCart, total, count`. Teammates already use these names.
- A cart item is `{ id, name, price }`. Each dish can be added only once (no quantity), so the card button becomes "Added".
- `addToCart(dish)`: if the dish is not already in the cart (`isInCart`), add `{ id, name, price }` using the
  functional update `setCartItems((prev) => [...prev, item])`.
- `removeFromCart(id)`: `setCartItems((prev) => prev.filter((item) => item.id !== id))`
- `clearCart()`: empty the array.
- `total`: `cartItems.reduce((sum, item) => sum + item.price, 0)`. The assignment explicitly requires `.reduce()`.
- `count`: `cartItems.length`
- Explain in comments that the cart lives only in browser memory (lost on refresh), while the menu and orders live in MySQL.

### 2. MyOrder.jsx (user portal, Assignment 1)
- `const { cartItems, removeFromCart, clearCart, total } = useCart();`
- A sticky side panel (`lg:sticky lg:top-24 bg-surface border border-line rounded-xl p-6`) titled "My Order" (`font-display text-2xl`).
- Empty cart: a muted message like "Your order is empty. Add something delicious!"
- Each item row: name, `Rs. {price}` in gold, and a small "Remove" text button.
- A divider, then "Total" with `Rs. {total}` in `font-display text-xl text-primary`.
- Input for the customer name (dark input: `bg-section border border-line rounded-sm px-4 py-3 text-ink focus:border-primary outline-none`).
- "Place Order" gold main button, disabled when the cart is empty or a request is in progress.
- On Place Order:
  - Validate: the name must not be empty, otherwise show a small error.
  - `fetch(ORDERS_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ customer_name: name, items: cartItems.map((item) => ({ dish_id: item.id, price: item.price, quantity: 1 })), total }) })`
  - Check `response.ok`, read the JSON (the server will return `{ id }`), then `clearCart()`, clear the name, and show
    a success message `Order #${json.id} placed!` in `text-success`.
  - On failure show "Could not place the order. Is the server running?" and do NOT clear the cart. Never crash.
  - Note: the backend is not ready yet, so this currently shows the error. That is expected.

### 3. AddDishForm.jsx (admin portal, Assignment 2)
- Props: `{ onAdded }` (AdminPortal passes it, and calling it makes MenuTable refetch).
- Fields: name (text), category (`<select>` from `restaurant.categories` in `../data/restaurant`), price (number), and an
  optional short description.
- Validation: the name is required, a category is selected, and price > 0. Show the errors under the form.
- Submit: `fetch(MENU_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, category, price: Number(price), description, is_available: true }) })`
  then check `response.ok`, reset the form, show "Dish added!" in `text-success`, and call `onAdded()`.
- On failure show a friendly error and never crash.
- Style: `bg-surface border border-line rounded-xl p-6 mb-6`, a heading "Add New Dish", and the inputs in a responsive grid.

### 4. OrdersPage.jsx (admin portal, Assignment 2)
- Fetch `ORDERS_URL` with the pattern above.
- Sort newest first: `[...data].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))`
- Each order is a card showing "Order #id", the customer name, the date formatted with
  `new Date(o.created_at).toLocaleString("en-PK")`, the list of dishes (name x quantity with the price), and the total in gold.
- Empty list: a "No orders yet" message.
- BONUS (+1): a status chip (`pending` = `bg-soft text-primary`, `delivered` = `text-success border border-success`) and a
  button to toggle it with `fetch(\`${ORDERS_API}/${o.id}\`, { method: "PUT", headers: {...}, body: JSON.stringify({ status }) })`.
  On success update the order in local state, and on failure show an inline error.

## When done
- Run `npm run build` and `npm run lint` inside `frontend/` and fix any errors.
- Check in the browser (`npm run dev`): add 3 dishes and check the badge and total by hand, remove one, and check again.
  Empty name gives an error. If I rename `public/orders.json` the Orders page shows the ErrorBox, not a blank page.
- Give me a short summary of what each file does and trace one Place Order click step by step
  (button → fetch → Express → MySQL → response → message) so I can explain it in the viva.
