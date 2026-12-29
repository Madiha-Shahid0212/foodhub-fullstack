# Backend prompt for Syed Hussain Askari Naqvi (Orders)

Copy everything below into Copilot Chat / Claude. Pull `main` first (it has server/server.js and server/db.js). You push directly to `main`: run `git pull` before you start and again before every push.

---

I'm working on a group project: a food ordering app "Angaar BBQ & Grill".
Frontend: React (in frontend/). Database: MySQL "foodhub" (script in database/database.sql).
We are building the backend with Node.js + Express in the server/ folder. I push directly to `main` (always `git pull` first).

## My file (edit ONLY this)
- server/routes/orders.js  (it already exists as an empty router with OWNER and TODO notes)

Do NOT edit any other file. My teammate Madiha owns server/server.js and server/db.js:
- server/db.js exports a mysql2 promise pool: `const pool = require("../db");`
- server/server.js already uses `express.json()` and mounts my router with
  `app.use("/api/orders", require("./routes/orders"));`
  So inside my file the paths are "/" and "/:id" (not "/api/orders").

## Code style
- CommonJS: `const express = require("express");`, `const router = express.Router();`, `module.exports = router;`
- Double quotes, semicolons, 2-space indentation, async/await with try/catch
- Short, simple English comments above each step (I must explain every line in a viva)
- ALWAYS use `?` placeholders in SQL. Never put values into the SQL string directly (SQL injection).
- On a database error: `res.status(500).json({ error: "Database error. Is MySQL running?" })` and never crash the server.
- Query with `const [rows] = await pool.query(sql, params);`

## Tables
orders:      id INT AUTO_INCREMENT, customer_name VARCHAR(100), total INT,
             status ENUM('pending','delivered') DEFAULT 'pending', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
order_items: id, order_id (FK orders.id), dish_id (FK dishes.id, can be NULL if the dish was deleted), price INT, quantity INT
dishes:      id, name, category, price INT, description, image, is_available BOOLEAN

## Routes to build (the React frontend already calls them exactly like this)

1. POST "/"  -> place an order (Assignment 1)
   Body from React: { customer_name, items: [{ dish_id, price, quantity }], total }
   - Validate: customer_name not empty, items is a non-empty array. If invalid: 400 { error: "..." }
   - Do NOT trust the prices from the browser. Look up the dishes in the database:
     SELECT id, price, is_available FROM dishes WHERE id IN (?)   (pass the array of dish ids)
     If any dish is missing or not available: 400 { error: "Some dishes are no longer available." }
   - Calculate the total on the server with the database prices: sum of price * quantity.
   - Save inside a TRANSACTION (so we never save an order without its items):
       const connection = await pool.getConnection();
       await connection.beginTransaction();
       INSERT INTO orders (customer_name, total) VALUES (?, ?)   -> orderId = result.insertId
       INSERT INTO order_items (order_id, dish_id, price, quantity) VALUES ?   (bulk insert, array of rows)
       await connection.commit();
     On error: await connection.rollback(). Always connection.release() in finally.
   - Respond 201 { id: orderId, total }. The React app shows "Order #<id> placed!".
     (The order number comes from MySQL AUTO_INCREMENT, not from React or Express.)

2. GET "/"  -> all orders for the admin Orders page (Assignment 2)
   - Newest first. Each order must look EXACTLY like this (the React page already uses this shape):
     { id, customer_name, created_at, total, status,
       items: [{ dish_id, name, price, quantity }] }
   - Query 1: SELECT * FROM orders ORDER BY created_at DESC, id DESC
   - Query 2: SELECT oi.order_id, oi.dish_id, oi.price, oi.quantity, COALESCE(d.name, '(deleted dish)') AS name
              FROM order_items oi LEFT JOIN dishes d ON d.id = oi.dish_id
   - In JavaScript, attach each order's items to it (filter by order_id). Respond 200 with the array.
   - The dish NAMES are attached here on the server with a JOIN (the order only stores dish ids).

3. PUT "/:id"  -> change order status (BONUS)
   Body: { status }
   - Validate: status must be "pending" or "delivered". If invalid: 400 { error: "..." }
   - UPDATE orders SET status = ? WHERE id = ?
   - If result.affectedRows === 0: 404 { error: "Order not found" }
   - Otherwise: 200 { id, status }

## When done
- Run `node --check server/routes/orders.js` to check the syntax.
- Start MySQL in XAMPP, then run the server (`npm start` inside server/) and test with Thunder Client / Postman:
  place an order, check it in MySQL (SELECT * FROM orders; SELECT * FROM order_items;), get all orders, change a status.
  Then test from React: place an order in the user portal, and see it at the top of the admin Orders page.
- Explain to me, in short: trace one Place Order click step by step (React -> Express -> MySQL -> back to React),
  why we use a transaction, and why the server uses database prices instead of the prices from the browser.
