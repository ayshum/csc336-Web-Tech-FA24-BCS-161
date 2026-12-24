const express = require("express");
const requireAdmin = require("../middleware/requireAdmin");
const Product = require("../models/Product");

const router = express.Router();

// GET /admin/login  -> the login form
router.get("/login", function (req, res) {
  if (req.session.isAdmin) return res.redirect("/admin/products");
  res.render("admin/login");
});

// POST /admin/login  -> check the password
router.post("/login", function (req, res) {
  const password = req.body && req.body.password;

  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).render("admin/login", { error: ["Wrong password"] });
  }

  req.session.isAdmin = true;
  res.redirect("/admin/products");
});

// ---- everything below this line needs a login ----
router.use(requireAdmin);

// show the logout button on admin pages
router.use(function (req, res, next) {
  res.locals.showLogout = true;
  next();
});

// POST /admin/logout  -> destroy the session on the server
router.post("/logout", function (req, res, next) {
  req.session.destroy(function (error) {
    if (error) return next(error);
    res.clearCookie("connect.sid");
    res.redirect("/admin/login");
  });
});

// GET /admin/products  -> the table
router.get("/products", async function (req, res) {
  const products = await Product.find().sort({ createdAt: -1, _id: -1 });
  res.render("admin/list", { products });
});

module.exports = router;
