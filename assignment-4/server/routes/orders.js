const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const auth = require("../middleware/auth");

const router = express.Router();

// POST /api/orders  (login needed)
router.post("/", auth, async function (req, res) {
  try {
    const cartItems = req.body.items;

    // the cart must not be empty
    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // get the products from the database
    const ids = cartItems.map(function (item) {
      return item.id;
    });
    const products = await Product.find({ id: { $in: ids } });

    // build the order items
    const orderItems = [];
    for (const item of cartItems) {
      const product = products.find(function (p) {
        return p.id === item.id;
      });

      if (!product || !(item.quantity >= 1)) {
        return res.status(400).json({ message: "Bad item in cart" });
      }

      orderItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity
      });
    }

    // total price (reduce)
    const total = orderItems.reduce(function (sum, item) {
      return sum + item.price * item.quantity;
    }, 0);

    const order = await Order.create({
      user: req.userId,
      items: orderItems,
      total: total
    });

    res.status(201).json({ message: "Order placed", orderId: order._id, total: total });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;