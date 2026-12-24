const mongoose = require("mongoose");

// only these categories are allowed
const CATEGORIES = ["Monthly Drop", "Crumble Cold", "Cookies", "Ice Cream Shakes"];

// what one product looks like in the database
const productSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Name is required"], trim: true },
  price: {
    type: Number,
    required: [true, "Price is required"],
    min: [0, "Price cannot be below 0"],
    cast: "Price must be a number"
  },
  category: {
    type: String,
    required: [true, "Category is required"],
    enum: { values: CATEGORIES, message: "Pick a category from the list" }
  },
  image: String,
  description: String,
  stock: { type: Number, default: 10, min: [0, "Stock cannot be below 0"], cast: "Stock must be a number" }
}, { timestamps: true }); // adds createdAt and updatedAt

const Product = mongoose.model("Product", productSchema);
Product.CATEGORIES = CATEGORIES;

module.exports = Product;
