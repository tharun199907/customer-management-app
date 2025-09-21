// server/index.js
const path = require("path");
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, "database.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("❌ Error opening database:", err.message);
  } else {
    console.log("✅ Connected to SQLite database at", dbPath);
  }
});

/* ----------------- STUDENTS ----------------- */
// GET all
app.get("/students", (req, res) => {
  db.all("SELECT * FROM students", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST create
app.post("/students", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email)
    return res.status(400).json({ error: "name and email required" });

  db.run(
    "INSERT INTO students (name, email) VALUES (?, ?)",
    [name, email],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, email });
    }
  );
});

// PUT update
app.put("/students/:id", (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  db.run(
    "UPDATE students SET name = ?, email = ? WHERE id = ?",
    [name, email, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0)
        return res.status(404).json({ error: "Student not found" });
      res.json({ id: Number(id), name, email });
    }
  );
});

// DELETE
app.delete("/students/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM students WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0)
      return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student deleted", id: Number(id) });
  });
});

/* ----------------- CUSTOMERS ----------------- */
// GET all
app.get("/customers", (req, res) => {
  db.all("SELECT * FROM customers", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST create
app.post("/customers", (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email)
    return res.status(400).json({ error: "name and email required" });

  db.run(
    "INSERT INTO customers (name, email, phone) VALUES (?, ?, ?)",
    [name, email || null, phone || null],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, email, phone });
    }
  );
});

// PUT update
app.put("/customers/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, phone } = req.body;
  db.run(
    "UPDATE customers SET name = ?, email = ?, phone = ? WHERE id = ?",
    [name, email, phone, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0)
        return res.status(404).json({ error: "Customer not found" });
      res.json({ id: Number(id), name, email, phone });
    }
  );
});

// DELETE
app.delete("/customers/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM customers WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0)
      return res.status(404).json({ error: "Customer not found" });
    res.json({ message: "Customer deleted", id: Number(id) });
  });
});

/* ----------------- COURSES ----------------- */
// GET all
app.get("/courses", (req, res) => {
  db.all("SELECT * FROM courses", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST create
app.post("/courses", (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: "title required" });

  db.run(
    "INSERT INTO courses (title, description) VALUES (?, ?)",
    [title, description || null],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, title, description });
    }
  );
});

// PUT update
app.put("/courses/:id", (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  db.run(
    "UPDATE courses SET title = ?, description = ? WHERE id = ?",
    [title, description, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0)
        return res.status(404).json({ error: "Course not found" });
      res.json({ id: Number(id), title, description });
    }
  );
});

// DELETE
app.delete("/courses/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM courses WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0)
      return res.status(404).json({ error: "Course not found" });
    res.json({ message: "Course deleted", id: Number(id) });
  });
});

/* ----------------- ENROLLMENTS ----------------- */
// GET enrollments (returns ids + human-friendly names)
app.get("/enrollments", (req, res) => {
  const sql = `
    SELECT e.id, e.student_id, e.course_id, s.name AS student_name, c.title AS course_title
    FROM enrollments e
    LEFT JOIN students s ON e.student_id = s.id
    LEFT JOIN courses c ON e.course_id = c.id
  `;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST create enrollment
app.post("/enrollments", (req, res) => {
  const { student_id, course_id } = req.body;
  if (!student_id || !course_id)
    return res.status(400).json({ error: "student_id and course_id required" });

  db.run(
    "INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)",
    [student_id, course_id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, student_id, course_id });
    }
  );
});

// PUT update enrollment
app.put("/enrollments/:id", (req, res) => {
  const { id } = req.params;
  const { student_id, course_id } = req.body;
  db.run(
    "UPDATE enrollments SET student_id = ?, course_id = ? WHERE id = ?",
    [student_id, course_id, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0)
        return res.status(404).json({ error: "Enrollment not found" });
      res.json({ id: Number(id), student_id, course_id });
    }
  );
});

// DELETE
app.delete("/enrollments/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM enrollments WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0)
      return res.status(404).json({ error: "Enrollment not found" });
    res.json({ message: "Enrollment deleted", id: Number(id) });
  });
});

/* ----------------- (Optional) ORDERS & USERS - read only ----------------- */
app.get("/orders", (req, res) => {
  const sql = `
    SELECT o.id, o.product, o.amount, c.id AS customer_id, c.name AS customer_name
    FROM orders o
    LEFT JOIN customers c ON o.customer_id = c.id
  `;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get("/users", (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
