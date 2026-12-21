require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const products = require("./products.json");

mongoose.connect(process.env.MONGO_URI)
  .then(function () {
    return Product.deleteMany({});
  })
  .then(function () {
    return Product.insertMany(products);
  })
  .then(function () {
    console.log("Products added: " + products.length);
    return mongoose.disconnect();
  })
  .catch(function (error) {
    console.log("Seed failed:", error.message);
  });