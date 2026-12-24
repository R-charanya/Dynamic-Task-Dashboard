
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Create database file
const dbPath = path.join(__dirname, "tasks.db");

const db = new sqlite3.Database(dbPath, (error) => {
  if (error) {
    console.error("Database connection failed:", error.message);
  } else {
    console.log("Connected to SQLite database successfully!");
  }
});

// Create tasks table
db.run(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'Pending',
    priority TEXT DEFAULT 'Medium'
  )
`, (error) => {
  if (error) {
    console.error("Table creation failed:", error.message);
  } else {
    console.log("Tasks table is ready!");
  }
});

module.exports = db;
