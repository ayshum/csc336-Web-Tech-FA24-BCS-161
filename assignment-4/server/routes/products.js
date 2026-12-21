const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

// GET /api/products  -> all products
router.get("/", async function (req, res) {
  try {
    const products = await Product.find().sort({ id: 1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/products/:id  -> one product
router.get("/:id", async function (req, res) {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ message: "Id must be a number" });
    }

    const product = await Product.findOne({ id: id });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;