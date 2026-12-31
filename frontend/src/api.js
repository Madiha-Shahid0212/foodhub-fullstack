// All URLs in one place.
//
// READ (GET): both come from the Express server, which reads MySQL.
//   MENU_URL   -> all dishes
//   ORDERS_URL -> all orders (newest first, with dish names)
// (public/menu.json and public/orders.json are only old mock data and are no longer used.)
// BASE is empty locally (Vite proxy handles /api). On Vercel, set VITE_API_URL
// to the deployed backend address, e.g. https://angaar-api.onrender.com
const BASE = import.meta.env.VITE_API_URL || "";
export const MENU_URL = `${BASE}/api/menu`;
export const ORDERS_URL = `${BASE}/api/orders`;

// WRITE (POST / PUT / DELETE): these always go to the Express server.
// If the server is down the fetch fails: show a friendly error message.
//   POST   MENU_API            -> add a new dish
//   PUT    MENU_API/:id        -> edit a dish (price, is_available)
//   DELETE MENU_API/:id        -> delete a dish
//   POST   ORDERS_API          -> place an order
//   PUT    ORDERS_API/:id      -> update order status (bonus)
export const MENU_API = MENU_URL;
export const ORDERS_API = ORDERS_URL;
