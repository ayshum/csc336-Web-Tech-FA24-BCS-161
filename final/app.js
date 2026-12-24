// load the secret stuff from .env
require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const shopRoutes = require("./routes/shop");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 3000;

// ejs templates live in views/
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// css and images are served straight from public/
app.use(express.static(path.join(__dirname, "public")));

// reads form data into req.body
app.use(express.urlencoded({ extended: false }));

// session = how the server remembers the admin
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true } // page scripts cannot read the cookie
}));

// one-time messages (needs session above it)
app.use(flash());

// hand the messages to every view
app.use(function (req, res, next) {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// home page + product page
app.use("/", shopRoutes);

// admin panel
app.use("/admin", adminRoutes);

// no route matched -> 404 page
app.use(function (req, res) {
  res.status(404).render("404", { message: "Page not found" });
});

// error handler (4 parameters), must stay last
app.use(function (error, req, res, next) {
  console.error(error); // full error only in the terminal
  res.status(500).render("500");
});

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
