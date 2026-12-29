// OWNER: Muhammad Hani  (Assignment 2)
// menuAdmin.js: WRITE routes for the menu. server.js mounts this at /api/menu.
//   POST   /api/menu       -> add a dish          (path here: "/")
//   PUT    /api/menu/:id   -> edit price/availability  (path here: "/:id")
//   DELETE /api/menu/:id   -> delete a dish       (path here: "/:id")
//
// Use the Copilot prompt in prompts/hani-backend-prompt.md.
// Always use "?" placeholders in SQL, and answer database errors with
// res.status(500).json({ error: "..." }) so the server never crashes.

const express = require("express");
// const pool = require("../db");

const router = express.Router();

// TODO (Hani): router.post("/", ...), router.put("/:id", ...), router.delete("/:id", ...)

module.exports = router;
