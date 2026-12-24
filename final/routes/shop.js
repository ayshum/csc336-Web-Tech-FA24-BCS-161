const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { L } = require("../config");

const router = express.Router();

// GET /  -> home page with all products
router.get("/", async function (req, res) {
  const products = await Product.find().sort({ createdAt: -1, _id: -1 });
  res.render("index", { products: products, L: L });
});

// GET /products/:id  -> one product
router.get("/products/:id", async function (req, res) {
  // "abc" is not a real id, do not even ask the database
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).render("404", { message: "Product not found" });
  }

  const product = await Product.findById(req.params.id);

  // right shape of id but nothing there
  if (!product) {
    return res.status(404).render("404", { message: "Product not found" });
  }

  res.render("product", { product: product, L: L, title: product.name + " - Crumble" });
});

module.exports = router;
