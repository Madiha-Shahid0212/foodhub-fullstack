// OWNER: Madiha Shahid
// db.js: the connection to MySQL (the "foodhub" database from database/database.sql).
// Every route file does:  const pool = require("../db");

const mysql = require("mysql2");

// A pool keeps a few connections open and reuses them, which is faster than
// opening a new connection for every request.
const pool = mysql
  .createPool({
    // Defaults = local XAMPP. On a hosting site, set the DB_* environment variables.
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || "root", // XAMPP default user
    password: process.env.DB_PASSWORD || "", // XAMPP default: no password
    database: process.env.DB_NAME || "foodhub",
    ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : undefined,
    waitForConnections: true,
    connectionLimit: 10,
  })
  .promise(); // .promise() lets us use async/await instead of callbacks

module.exports = pool;
