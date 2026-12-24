const express = require("express");
const router = express.Router();

// GET /  -> home page
router.get("/", function (req, res) {
  res.render("index");
});

// GET /products/:id  -> product page (database comes in task 3)
router.get("/products/:id", function (req, res) {
  res.render("product");
});

module.exports = router;
