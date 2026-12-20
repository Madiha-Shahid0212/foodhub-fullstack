// Saare URLs ek jagah.
//
// READ (GET): abhi backend nahi bana, is liye data "public" folder ki JSON files se
// aa raha hai. Express server ready ho jaye to sirf yahan URL badalna:
//   MENU_URL   -> "/api/menu"
//   ORDERS_URL -> "/api/orders"
export const MENU_URL = "/menu.json";
export const ORDERS_URL = "/orders.json";

// WRITE (POST / PUT / DELETE): ye hamesha Express server par jayenge.
// Server band ho to fetch fail hogi: us waqt friendly error message dikhana hai.
//   POST   MENU_API            -> nayi dish
//   PUT    MENU_API/:id        -> dish edit (price, is_available)
//   DELETE MENU_API/:id        -> dish delete
//   POST   ORDERS_API          -> order place
//   PUT    ORDERS_API/:id      -> order status (bonus)
export const MENU_API = "/api/menu";
export const ORDERS_API = "/api/orders";
