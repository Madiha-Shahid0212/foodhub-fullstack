// OWNER: Madiha Shahid
// server.js: starts the Express app on port 4000 and connects the route files.
// Run it with:  npm start   (or  npm run dev  to restart automatically on changes)

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 4000; // hosting sites set PORT themselves

// ---------- Middleware (runs on every request, before the routes) ----------
// Allow the React app to call this server from the browser.
app.use(cors());
// Read JSON sent in the request body (needed for POST and PUT) into req.body.
app.use(express.json());

// ---------- Routes ----------
// Each file handles one part of the API. The path here is the START of the URL,
// so inside the files the paths are just "/" and "/:id".
app.use("/api/menu", require("./routes/menu")); // GET one or all dishes (Madiha)
app.use("/api/menu", require("./routes/menuAdmin")); // POST, PUT, DELETE dishes (Hani)
app.use("/api/orders", require("./routes/orders")); // orders (Hussain)

// ---------- Unknown URL ----------
// No route matched: answer with JSON instead of Express's default HTML page.
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ---------- Error handler ----------
// Catches bad JSON in the request body and any error we did not handle,
// so the server never crashes.
app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }
  res.status(500).json({ error: "Something went wrong on the server" });
});

// Locally (npm start) we listen on a port. On Vercel the file is imported by
// api/index.js instead, so we only export the app.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
