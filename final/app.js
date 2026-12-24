// load the secret stuff from .env
require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const shopRoutes = require("./routes/shop");

const app = express();
const PORT = process.env.PORT || 3000;

// ejs templates live in views/
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// css and images are served straight from public/
app.use(express.static(path.join(__dirname, "public")));

// home page + product page
app.use("/", shopRoutes);

// connect to MongoDB first, only then start the server
mongoose.connect(process.env.MONGO_URI)
  .then(function () {
    console.log("Connected to MongoDB");
    app.listen(PORT, function () {
      console.log("Server running on http://localhost:" + PORT);
    });
  })
  .catch(function (error) {
    console.log("Could not connect to MongoDB:", error.message);
    process.exit(1); // stop, no point running without a database
  });
