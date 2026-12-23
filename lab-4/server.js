const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

const products = [
  { id: 1, name: "Snickers Crunch", price: 650 },
  { id: 2, name: "Chocolate Chip", price: 450 },
  { id: 3, name: "Chocolate Filled Hazelnut", price: 600 },
  { id: 4, name: "Red Velvet", price: 500 },
  { id: 5, name: "Lotus Biscoff", price: 600 }
];

app.get("/api/products", function (req, res) {
  res.status(200).json(products);
});

// Shows the HTML page at http://localhost:3000
app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, function () {
  console.log("Server running at http://localhost:" + PORT);
});
