// OWNER: Syed Hussain Askari Naqvi
// orders.js: routes for orders. server.js mounts this at /api/orders.
//   POST /api/orders       -> place an order (Task 1.6)       (path here: "/")
//   GET  /api/orders       -> all orders, newest first (2.5)  (path here: "/")
//   PUT  /api/orders/:id   -> change the status (bonus)       (path here: "/:id")
//
// Use the Copilot prompt in prompts/hussain-backend-prompt.md.
// Always use "?" placeholders in SQL, and answer database errors with
// res.status(500).json({ error: "..." }) so the server never crashes.

const express = require("express");
// const pool = require("../db");

const router = express.Router();

// TODO (Hussain): router.post("/", ...), router.get("/", ...), router.put("/:id", ...)

module.exports = router;
