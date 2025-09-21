// db.js
const Database = require("better-sqlite3");

// Connect to database.db in your sqlite folder
const db = new Database("C:/sqlite/database.db", { verbose: console.log });

// Export the connection
module.exports = db;
