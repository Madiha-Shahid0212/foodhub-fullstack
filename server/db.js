// OWNER: Madiha Shahid
// db.js: the connection to MySQL (the "foodhub" database from database/database.sql).
// Every route file does:  const pool = require("../db");

const mysql = require("mysql2");

// A pool keeps a few connections open and reuses them, which is faster than
// opening a new connection for every request.
const pool = mysql
  .createPool({
    host: "localhost",
    user: "root", // XAMPP default user
    password: "", // XAMPP default: no password
    database: "foodhub",
    waitForConnections: true,
    connectionLimit: 10,
  })
  .promise(); // .promise() lets us use async/await instead of callbacks

module.exports = pool;
