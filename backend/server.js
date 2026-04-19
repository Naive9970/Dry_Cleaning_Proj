const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();

connectDB(); // ✅ connect MongoDB

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
app.use("/api/auth", authRoutes);
app.use("/api", orderRoutes);
require("dotenv").config();


app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});