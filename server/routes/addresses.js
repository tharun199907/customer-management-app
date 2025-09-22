const express = require("express");
const router = express.Router();
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// connect db
const dbPath = path.join(__dirname, "../database.db");
const db = new sqlite3.Database(dbPath);

// ✅ Get all addresses
router.get("/", (req, res) => {
  db.all("SELECT * FROM addresses", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// ✅ Get addresses for a customer
router.get("/customer/:customerId", (req, res) => {
  const { customerId } = req.params;
  db.all(
    "SELECT * FROM addresses WHERE customer_id = ?",
    [customerId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

// ✅ Add new address
router.post("/", (req, res) => {
  const { customer_id, street, city, state, pincode } = req.body;
  if (!customer_id || !street || !city || !state || !pincode) {
    return res.status(400).json({ error: "All fields are required" });
  }
  db.run(
    "INSERT INTO addresses (customer_id, street, city, state, pincode) VALUES (?, ?, ?, ?, ?)",
    [customer_id, street, city, state, pincode],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// ✅ Update address
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { street, city, state, pincode } = req.body;
  db.run(
    "UPDATE addresses SET street = ?, city = ?, state = ?, pincode = ? WHERE id = ?",
    [street, city, state, pincode, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
});

// ✅ Delete address
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM addresses WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

module.exports = router;
