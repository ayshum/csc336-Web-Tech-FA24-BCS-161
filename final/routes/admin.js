const express = require("express");
const mongoose = require("mongoose");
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

// take only the fields we expect from the form
function readForm(body) {
  const { name, price, category, image, description, stock } = body || {};
  const data = { name, price, category, image, description, stock };
  if (data.stock === "") delete data.stock; // blank = default of 10
  return data;
}

// turn a mongoose error into a list of messages
function errorList(error) {
  if (error.errors) return Object.values(error.errors).map((e) => e.message);
  return ["Please check the " + error.path + " field"];
}

// show the form (used for new, edit and failed saves)
function showForm(res, status, product, action, errors) {
  res.status(status).render("admin/form", {
    product, action, errors, categories: Product.CATEGORIES
  });
}

// bad or unknown id -> 404 page
function notFound(res) {
  res.status(404).render("404", { message: "Product not found" });
}

// GET /admin/products/new  -> empty form
router.get("/products/new", function (req, res) {
  showForm(res, 200, {}, "/admin/products", []);
});

// POST /admin/products  -> create
router.post("/products", async function (req, res) {
  try {
    await Product.create(readForm(req.body));
    req.flash("success", "Product created");
    res.redirect("/admin/products"); // post/redirect/get
  } catch (error) {
    if (error.name !== "ValidationError") throw error;
    // 422 and keep what the user typed
    showForm(res, 422, req.body || {}, "/admin/products", errorList(error));
  }
});

// GET /admin/products/:id/edit  -> filled form
router.get("/products/:id/edit", async function (req, res) {
  const id = req.params.id;
  const product = mongoose.isValidObjectId(id) && await Product.findById(id);
  if (!product) return notFound(res);
  showForm(res, 200, product, "/admin/products/" + id, []);
});

// POST /admin/products/:id  -> update
router.post("/products/:id", async function (req, res) {
  const id = req.params.id;
  if (!mongoose.isValidObjectId(id)) return notFound(res);

  // unknown id -> 404, even if the form is bad
  if (!(await Product.exists({ _id: id }))) return notFound(res);

  try {
    const data = readForm(req.body);
    await new Product(data).validate(); // checks every field, so all errors show (saves nothing)
    await Product.findByIdAndUpdate(id, data, { runValidators: true });
    req.flash("success", "Product updated");
    res.redirect("/admin/products");
  } catch (error) {
    if (error.name !== "ValidationError" && error.name !== "CastError") throw error;
    showForm(res, 422, req.body || {}, "/admin/products/" + id, errorList(error));
  }
});

// POST /admin/products/:id/delete  -> remove
router.post("/products/:id/delete", async function (req, res) {
  const id = req.params.id;
  const product = mongoose.isValidObjectId(id) && await Product.findByIdAndDelete(id);
  if (!product) return notFound(res);
  req.flash("success", "Product deleted");
  res.redirect("/admin/products");
});

module.exports = router;
