const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
const portfolioRoutes = require("./routes/portfolioRoutes");

app.use("/api/portfolio", portfolioRoutes);
app.get("/api/test", (req, res) => {
  res.json({
    message: "API routes are working"
  });
});
// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Hemavati Portfolio API is running 🚀"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});