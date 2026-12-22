// The cart is an array. We also save it in localStorage so it
// does not disappear when we change pages.
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Add a product to the cart
function addToCart(product, quantity) {
  // is it already in the cart?
  const existing = cart.find(function (item) {
    return item.id === product.id;
  });

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }

  saveCart();
}

// Show the total number of items in the header
function updateCartCount() {
  const total = cart.reduce(function (sum, item) {
    return sum + item.quantity;
  }, 0);

  const countSpan = document.getElementById("cart-count");
  if (countSpan) {
    countSpan.textContent = total;
  }
}

updateCartCount();