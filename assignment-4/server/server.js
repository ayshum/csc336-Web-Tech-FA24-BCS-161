require("dotenv").config();
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/orders");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const logger = require("./middleware/logger");
const productRoutes = require("./routes/products");

const app = express();

app.use(cors());          // lets our frontend (Live Server) call this server
app.use(express.json());  // lets us read JSON from req.body
app.use(logger);

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// connect to MongoDB, then start the server
mongoose.connect(process.env.MONGO_URI)
  .then(function () {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, function () {
      console.log("Server running on http://localhost:" + process.env.PORT);
    });
  })
  .catch(function (error) {
    console.log("MongoDB connection failed:", error.message);
  });