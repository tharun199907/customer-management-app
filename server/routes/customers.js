const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all customers
router.get("/", (req, res) => {
  db.all("SELECT * FROM customers", [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json(rows);
  });
});

// Add new customer
router.post("/", (req, res) => {
  const { first_name, last_name, phone, city, state, pincode } = req.body;
  db.run(
    "INSERT INTO customers (first_name, last_name, phone, city, state, pincode) VALUES (?, ?, ?, ?, ?, ?)",
    [first_name, last_name, phone, city, state, pincode],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({
        id: this.lastID,
        first_name,
        last_name,
        phone,
        city,
        state,
        pincode,
      });
    }
  );
});

module.exports = router;
