// OWNER: Madiha Shahid
// menu.js: READ routes for the menu (Task 1.3).
//   GET /api/menu       -> all dishes
//   GET /api/menu/:id   -> one dish (404 if the id does not exist)

const express = require("express");
const pool = require("../db");

const router = express.Router();

// MySQL stores true/false as 1/0. React needs real booleans, so convert them.
function formatDish(row) {
  return { ...row, is_available: Boolean(row.is_available) };
}

// GET /api/menu: all dishes
router.get("/", async (req, res) => {
  try {
    // "[rows]" takes the first item of the result: the list of rows
    const [rows] = await pool.query("SELECT * FROM dishes ORDER BY id");
    res.json(rows.map(formatDish));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error. Is MySQL running?" });
  }
});

// GET /api/menu/:id: one dish
router.get("/:id", async (req, res) => {
  try {
    // The "?" is filled with the id safely (this prevents SQL injection)
    const [rows] = await pool.query("SELECT * FROM dishes WHERE id = ?", [req.params.id]);

    // No row found: the id does not exist
    if (rows.length === 0) {
      return res.status(404).json({ error: "Dish not found" });
    }

    res.json(formatDish(rows[0]));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error. Is MySQL running?" });
  }
});

module.exports = router;
