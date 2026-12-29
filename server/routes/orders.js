// Load Express and the shared MySQL connection pool.
const express = require("express");
const pool = require("../db");

// Create the router mounted at /api/orders by server.js.
const router = express.Router();

// Place an order using dish prices stored in MySQL.
router.post("/", async (req, res) => {
  const { customer_name, items } = req.body || {};

  // Check that the customer name and at least one valid item were provided.
  if (typeof customer_name !== "string" || !customer_name.trim()) {
    return res.status(400).json({ error: "Customer name is required." });
  }

  if (customer_name.trim().length > 100) {
    return res.status(400).json({ error: "Customer name must be 100 characters or fewer." });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "At least one item is required." });
  }

  const orderItems = [];

  for (const item of items) {
    if (!item || typeof item !== "object") {
      return res.status(400).json({
        error: "Each item must have a valid dish_id and positive quantity.",
      });
    }

    const dishId = Number(item.dish_id);
    const quantity = Number(item.quantity);

    if (
      !Number.isInteger(dishId) ||
      dishId <= 0 ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return res.status(400).json({
        error: "Each item must have a valid dish_id and positive quantity.",
      });
    }

    orderItems.push({ dishId, quantity });
  }

  let connection;
  let transactionStarted = false;

  try {
    // Load the current prices and availability for every requested dish.
    const dishIds = orderItems.map((item) => item.dishId);
    const [dishes] = await pool.query(
      "SELECT id, price, is_available FROM dishes WHERE id IN (?)",
      [dishIds],
    );

    // Stop if any requested dish is missing or unavailable.
    const dishesById = new Map(dishes.map((dish) => [dish.id, dish]));

    if (
      orderItems.some((item) => {
        const dish = dishesById.get(item.dishId);
        return !dish || !dish.is_available;
      })
    ) {
      return res
        .status(400)
        .json({ error: "Some dishes are no longer available." });
    }

    // Calculate the total and item prices using database values only.
    const total = orderItems.reduce((sum, item) => {
      const dish = dishesById.get(item.dishId);
      return sum + dish.price * item.quantity;
    }, 0);

    // Save the order and all its items together in one transaction.
    connection = await pool.getConnection();
    await connection.beginTransaction();
    transactionStarted = true;

    const [result] = await connection.query(
      "INSERT INTO orders (customer_name, total) VALUES (?, ?)",
      [customer_name.trim(), total],
    );
    const orderId = result.insertId;

    const orderItemRows = orderItems.map((item) => [
      orderId,
      item.dishId,
      dishesById.get(item.dishId).price,
      item.quantity,
    ]);

    await connection.query(
      "INSERT INTO order_items (order_id, dish_id, price, quantity) VALUES ?",
      [orderItemRows],
    );

    await connection.commit();
    transactionStarted = false;

    return res.status(201).json({ id: orderId, total });
  } catch (error) {
    // Undo partial database changes if the transaction did not finish.
    if (connection && transactionStarted) {
      try {
        await connection.rollback();
      } catch (rollbackError) {
        console.error("Could not roll back the order transaction:", rollbackError);
      }
    }

    console.error("Could not place order:", error);
    return res
      .status(500)
      .json({ error: "Database error. Is MySQL running?" });
  } finally {
    // Release the database connection for the next request.
    if (connection) {
      connection.release();
    }
  }
});

// Get orders and attach their dish details for the admin page.
router.get("/", async (req, res) => {
  try {
    // Load orders with the newest order first.
    const [orders] = await pool.query(
      "SELECT * FROM orders ORDER BY created_at DESC, id DESC",
    );

    // Load each order item and its dish name, including deleted dishes.
    const [items] = await pool.query(
      "SELECT oi.order_id, oi.dish_id, oi.price, oi.quantity, COALESCE(d.name, '(deleted dish)') AS name FROM order_items oi LEFT JOIN dishes d ON d.id = oi.dish_id",
    );

    // Attach the matching items to each order.
    const ordersWithItems = orders.map((order) => ({
      ...order,
      items: items
        .filter((item) => item.order_id === order.id)
        .map(({ order_id, ...item }) => item),
    }));

    return res.status(200).json(ordersWithItems);
  } catch (error) {
    // Log the database error and return a safe message to the client.
    console.error("Could not load orders:", error);
    return res
      .status(500)
      .json({ error: "Database error. Is MySQL running?" });
  }
});

// Change an order between pending and delivered.
router.put("/:id", async (req, res) => {
  const { status } = req.body || {};

  // Accept only the two statuses supported by the database.
  if (status !== "pending" && status !== "delivered") {
    return res
      .status(400)
      .json({ error: "Status must be pending or delivered." });
  }

  try {
    // Update the requested order using a parameterized query.
    const [result] = await pool.query(
      "UPDATE orders SET status = ? WHERE id = ?",
      [status, req.params.id],
    );

    // Return 404 when the order id does not exist.
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Order not found" });
    }

    return res.status(200).json({ id: Number(req.params.id), status });
  } catch (error) {
    // Log the database error and return a safe message to the client.
    console.error("Could not update order status:", error);
    return res
      .status(500)
      .json({ error: "Database error. Is MySQL running?" });
  }
});

// Export the router for server.js.
module.exports = router;
