require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const { P } = require("./config");

// my 9 products from assignment 2 (stock is mixed so the labels show up)
const products = [
  { name: "Snickers Crunch", price: 430, category: "Monthly Drop", image: "/images/snickers.jpg", stock: 12,
    description: "A rich chocolate cookie loaded with peanuts, caramel and nougat, stacked with gooey Snickers pieces." },
  { name: "Happy Camper", price: 590, category: "Crumble Cold", image: "/images/happy-camper.jpg", stock: 8,
    description: "Bold root beer served ice cold over crushed ice." },
  { name: "Sunshine Sipper", price: 590, category: "Crumble Cold", image: "/images/sunshine-sipper.jpg", stock: 2,
    description: "Lemon-lime fizz with fresh orange slices and a splash of sunshine." },
  { name: "EZ Breezy", price: 590, category: "Crumble Cold", image: "/images/ez-breezy.jpg", stock: 0,
    description: "Smooth cola over ice with a fresh lime wedge for an easy sip." },
  { name: "Chocolate Filled Hazelnut", price: 430, category: "Cookies", image: "/images/hazelnut.jpg", stock: 10,
    description: "Hazelnut filled center inside a soft, gooey chocolate chunk cookie." },
  { name: "Red Velvet", price: 340, category: "Cookies", image: "/images/red-velvet.jpg", stock: 1,
    description: "A bold red velvet cookie with a cream cheese center." },
  { name: "Lotus Lava", price: 460, category: "Cookies", image: "/images/lotus-lava.jpg", stock: 15,
    description: "A rich Lotus-filled cookie." },
  { name: "Cookies N Cream Shake", price: 630, category: "Ice Cream Shakes", image: "/images/cookies-and-cream-shake.jpg", stock: 6,
    description: "Crushed Oreos mixed into vanilla ice cream, topped with whipped cream." },
  { name: "Strawberry Shake", price: 600, category: "Ice Cream Shakes", image: "/images/strawberry-shake.jpg", stock: 9,
    description: "Fresh strawberry puree blended with ice cream." }
];

// wipe first, then insert, so running it twice never makes duplicates
async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    // reversed so Snickers is the newest one and shows first
    await Product.insertMany(products.slice(0, P).reverse());
    console.log("Products added: " + P);
  } catch (error) {
    console.log("Seed failed:", error.message);
    process.exitCode = 1;
  }
  await mongoose.disconnect();
}

seed();
