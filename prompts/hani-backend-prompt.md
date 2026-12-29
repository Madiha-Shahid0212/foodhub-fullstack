# Backend prompt for Muhammad Hani (Menu CRUD)

Copy everything below into Copilot Chat / Claude. Pull `main` first (it has server/server.js and server/db.js). You push directly to `main`: run `git pull` before you start and again before every push.

---

I'm working on a group project: a food ordering app "Angaar BBQ & Grill".
Frontend: React (in frontend/). Database: MySQL "foodhub" (script in database/database.sql).
We are building the backend with Node.js + Express in the server/ folder. I push directly to `main` (always `git pull` first).

## My file (edit ONLY this)
- server/routes/menuAdmin.js  (it already exists as an empty router with OWNER and TODO notes)

Do NOT edit any other file. My teammate Madiha owns server/server.js and server/db.js:
- server/db.js exports a mysql2 promise pool: `const pool = require("../db");`
- server/server.js already uses `express.json()` and mounts my router with
  `app.use("/api/menu", require("./routes/menuAdmin"));`
  So inside my file the paths are "/" and "/:id" (not "/api/menu").

## Code style
- CommonJS: `const express = require("express");`, `const router = express.Router();`, `module.exports = router;`
- Double quotes, semicolons, 2-space indentation, async/await with try/catch
- Short, simple English comments above each step (I must explain every line in a viva)
- ALWAYS use `?` placeholders in SQL: `pool.query("... WHERE id = ?", [id])`. Never put values into the SQL string directly (SQL injection).
- On a database error: `res.status(500).json({ error: "Database error. Is MySQL running?" })` and never crash the server.
- Query with `const [result] = await pool.query(sql, params);`

## dishes table
id INT AUTO_INCREMENT, name VARCHAR(100), category VARCHAR(50), price INT, description VARCHAR(255),
image VARCHAR(255), is_available BOOLEAN (0/1 in MySQL)

## Routes to build (the React frontend already calls them exactly like this)

1. POST "/"  -> add a dish (CREATE)
   Body: { name, category, price, description, is_available }
   - Validate: name not empty, category not empty, price is a number > 0. If invalid: 400 { error: "..." }
   - description defaults to "", is_available defaults to true
   - INSERT, then respond 201 with the new dish: { id: result.insertId, name, category, price, description, image: "", is_available: true }

2. PUT "/:id"  -> edit a dish (UPDATE)
   Body: { price, is_available } (the frontend sends both)
   - Validate: price is a number > 0, is_available is true/false. If invalid: 400 { error: "..." }
   - UPDATE dishes SET price = ?, is_available = ? WHERE id = ?
   - If result.affectedRows === 0: 404 { error: "Dish not found" }
   - Otherwise: SELECT the dish again and respond 200 with it (convert is_available to a real boolean: Boolean(dish.is_available))

3. DELETE "/:id"  -> delete a dish (DELETE)
   - DELETE FROM dishes WHERE id = ?
   - If result.affectedRows === 0: 404 { error: "Dish not found" }
   - Otherwise: 200 { message: "Dish deleted" }
   - (The database already keeps old orders when a dish is deleted: order_items.dish_id becomes NULL.)

## When done
- Run `node --check server/routes/menuAdmin.js` to check the syntax.
- Start MySQL in XAMPP, then run the server (`npm start` inside server/) and test all 3 routes with
  Thunder Client / Postman (POST with a JSON body, PUT, DELETE, and a wrong id for 404). Then test from the React admin
  portal: add, edit, sold out, delete. Check the change shows in the user portal too.
- Explain to me, in short: why POST vs PUT vs DELETE are different methods, and what each line of the PUT route does.
