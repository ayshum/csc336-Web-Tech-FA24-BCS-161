const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  category: String,
  price: { type: Number, required: true },
  image: String,
  description: String
});

module.exports = mongoose.model("Product", productSchema);