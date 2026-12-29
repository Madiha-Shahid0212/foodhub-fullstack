// Admin menu routes: add, edit and delete dishes.
// server.js mounts this router at "/api/menu", so "/" here means "/api/menu".
const express = require("express");
const pool = require("../db");

const router = express.Router();

// POST /api/menu -> add a new dish (CREATE)
router.post("/", async (req, res) => {
  // Read the values from the JSON body (use defaults if they are missing)
  const { name, category, price, description = "", is_available = true } = req.body || {};

  // Name must be text and not empty
  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ error: "Dish name is required" });
  }

  // Category must be text and not empty
  if (typeof category !== "string" || category.trim() === "") {
    return res.status(400).json({ error: "Category is required" });
  }

  // Price must be a real number greater than 0
  if (!Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: "Price must be a number greater than 0" });
  }

  // Optional values must still have the correct type
  if (typeof description !== "string" || typeof is_available !== "boolean") {
    return res.status(400).json({ error: "Description must be text and is_available must be true or false" });
  }

  try {
    // Insert the dish: each ? is replaced safely by a value from the array
    const [result] = await pool.query(
      "INSERT INTO dishes (name, category, price, description, image, is_available) VALUES (?, ?, ?, ?, ?, ?)",
      [name.trim(), category.trim(), price, description, "", is_available]
    );

    // 201 = Created. insertId is the id that MySQL gave to the new dish
    res.status(201).json({
      id: result.insertId,
      name: name.trim(),
      category: category.trim(),
      price,
      description,
      image: "",
      is_available,
    });
  } catch (err) {
    // Show the real error in the terminal, send a simple one to the frontend
    console.error(err);
    res.status(500).json({ error: "Database error. Is MySQL running?" });
  }
});

// PUT /api/menu/:id -> edit price and availability of a dish (UPDATE)
router.put("/:id", async (req, res) => {
  // The id comes from the URL, the new values come from the JSON body
  const { id } = req.params;
  const { price, is_available } = req.body || {};

  // Price must be a real number greater than 0
  if (!Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: "Price must be a number greater than 0" });
  }

  // is_available must be exactly true or false
  if (typeof is_available !== "boolean") {
    return res.status(400).json({ error: "is_available must be true or false" });
  }

  try {
    // Update only the dish with this id
    const [result] = await pool.query(
      "UPDATE dishes SET price = ?, is_available = ? WHERE id = ?",
      [price, is_available, id]
    );

    // No row matched, so this dish does not exist
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Dish not found" });
    }

    // Read the updated dish (query returns a list of rows, we take the first)
    const [rows] = await pool.query("SELECT * FROM dishes WHERE id = ?", [id]);
    const dish = rows[0];

    // MySQL stores booleans as 0/1, so convert to true/false for React
    res.status(200).json({ ...dish, is_available: Boolean(dish.is_available) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error. Is MySQL running?" });
  }
});

// DELETE /api/menu/:id -> delete a dish (DELETE)
router.delete("/:id", async (req, res) => {
  // The id comes from the URL
  const { id } = req.params;

  try {
    // Delete only the dish with this id
    const [result] = await pool.query("DELETE FROM dishes WHERE id = ?", [id]);

    // No row was deleted, so this dish does not exist
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Dish not found" });
    }

    res.status(200).json({ message: "Dish deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error. Is MySQL running?" });
  }
});

// Export the router so server.js can use it
module.exports = router;
