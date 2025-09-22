const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const customerRoutes = require("./routes/customers");
const addressRoutes = require("./routes/addresses");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/customers", customerRoutes);
app.use("/api/addresses", addressRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("Customer Management API is running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
