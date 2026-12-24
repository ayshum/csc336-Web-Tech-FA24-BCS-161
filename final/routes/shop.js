const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { S, L } = require("../config");

const router = express.Router();

// put a \ before special characters so "(" is just text
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// the 3 ways to sort, newest is the default
const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: 1 }
};

// GET /  -> home page with search, filter, sort and pages
router.get("/", async function (req, res) {
  // read the query string (anything weird becomes empty)
  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const category = typeof req.query.category === "string" ? req.query.category : "";
  const sort = ["price_asc", "price_desc"].includes(req.query.sort) ? req.query.sort : "newest";

  // build the MongoDB filter
  const filter = {};
  if (q) filter.name = { $regex: escapeRegex(q), $options: "i" }; // i = ignore case
  if (category) filter.category = category;

  // count first, so we know how many pages there are
  const total = await Product.countDocuments(filter);
  const totalPages = Math.max(1, Math.ceil(total / S));

  // bad page numbers fall back to a real page
  let page = Number(req.query.page);
  if (!Number.isInteger(page) || page < 1) page = 1;
  if (page > totalPages) page = totalPages;

  // MongoDB does the sorting, skipping and limiting
  const products = await Product.find(filter)
    .sort(SORTS[sort])
    .skip((page - 1) * S)
    .limit(S);

  const categories = await Product.distinct("category"); // for the dropdown
  const allCount = await Product.countDocuments();       // is the shop empty?

  // keeps q, category and sort inside every page link
  function pageLink(number) {
    return "/?" + new URLSearchParams({ q, category, sort, page: number }).toString();
  }

  res.render("index", {
    products, L, q, category, sort, page, totalPages, total,
    categories, allCount, pageLink, currentCategory: category
  });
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
