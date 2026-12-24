
const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.send("TaskFlow Backend is running!");
});

// GET: View all tasks
app.get("/api/tasks", (req, res) => {
  db.all("SELECT * FROM tasks ORDER BY id DESC", [], (error, rows) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json(rows);
  });
});

// POST: Add a new task
app.post("/api/tasks", (req, res) => {
  const { title, description, priority } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Task title is required" });
  }

  const sql = `
    INSERT INTO tasks (title, description, status, priority)
    VALUES (?, ?, 'Pending', ?)
  `;

  db.run(
    sql,
    [title.trim(), description || "", priority || "Medium"],
    function (error) {
      if (error) {
        return res.status(500).json({ error: error.message });
      }

      res.status(201).json({
        id: this.lastID,
        title: title.trim(),
        description: description || "",
        status: "Pending",
        priority: priority || "Medium"
      });
    }
  );
});

// PUT: Update a task
app.put("/api/tasks/:id", (req, res) => {
  const { title, description, status, priority } = req.body;
  const { id } = req.params;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Task title is required" });
  }

  const sql = `
    UPDATE tasks
    SET title = ?, description = ?, status = ?, priority = ?
    WHERE id = ?
  `;

  db.run(
    sql,
    [title.trim(), description || "", status || "Pending", priority || "Medium", id],
    function (error) {
      if (error) {
        return res.status(500).json({ error: error.message });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: "Task not found" });
      }

      res.json({ message: "Task updated successfully!" });
    }
  );
});

// DELETE: Delete a task
app.delete("/api/tasks/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM tasks WHERE id = ?", [id], function (error) {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted successfully!" });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`TaskFlow backend running at http://localhost:${PORT}`);
});
