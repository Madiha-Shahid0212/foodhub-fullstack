// All URLs in one place.
//
// READ (GET):
//   MENU_URL   -> the Express server (menu comes from MySQL).
//   ORDERS_URL -> still a JSON file in "public" because GET /api/orders is not built yet.
//                 Once Hussain's orders route works, change it to "/api/orders".
export const MENU_URL = "/api/menu";
export const ORDERS_URL = "/orders.json";

// WRITE (POST / PUT / DELETE): these always go to the Express server.
// If the server is down the fetch fails: show a friendly error message.
//   POST   MENU_API            -> add a new dish
//   PUT    MENU_API/:id        -> edit a dish (price, is_available)
//   DELETE MENU_API/:id        -> delete a dish
//   POST   ORDERS_API          -> place an order
//   PUT    ORDERS_API/:id      -> update order status (bonus)
export const MENU_API = "/api/menu";
export const ORDERS_API = "/api/orders";
