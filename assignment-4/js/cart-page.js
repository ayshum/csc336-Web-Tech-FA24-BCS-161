// Draw the cart on the page
function showCart() {
  const container = document.getElementById("cart-items");
  const totalBox = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkout-btn");

  // empty cart
  if (cart.length === 0) {
    container.innerHTML = `<p class="text-muted">Your cart is empty.</p>`;
    totalBox.textContent = "Rs. 0.00";
    checkoutBtn.classList.add("disabled");
    return;
  }

  checkoutBtn.classList.remove("disabled");

  // one row for each item (map)
  container.innerHTML = cart.map(function (item) {
    return `
      <div class="row align-items-center g-2 border-bottom py-3">
        <div class="col-3 col-md-2">
          <img src="${item.image}" alt="${item.name}" class="img-fluid rounded">
        </div>
        <div class="col-9 col-md-4">
          <h5 class="mb-1">${item.name}</h5>
          <span class="text-muted">Rs. ${item.price.toFixed(2)} each</span>
        </div>
        <div class="col-6 col-md-3">
          <button class="btn btn-outline-secondary btn-sm" data-action="minus" data-id="${item.id}">-</button>
          <span class="mx-2">${item.quantity}</span>
          <button class="btn btn-outline-secondary btn-sm" data-action="plus" data-id="${item.id}">+</button>
        </div>
        <div class="col-6 col-md-3 text-end">
          <strong>Rs. ${(item.price * item.quantity).toFixed(2)}</strong>
          <button class="btn btn-danger btn-sm ms-2" data-action="remove" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `;
  }).join("");

  // total price (reduce)
  const total = cart.reduce(function (sum, item) {
    return sum + item.price * item.quantity;
  }, 0);

  totalBox.textContent = "Rs. " + total.toFixed(2);
}

// Listen for clicks on +, - and Remove
document.getElementById("cart-items").addEventListener("click", function (event) {
  const action = event.target.dataset.action;
  const id = Number(event.target.dataset.id);

  if (!action) {
    return;
  }

  if (action === "plus") {
    const item = cart.find(function (i) {
      return i.id === id;
    });
    item.quantity += 1;
  }

  if (action === "minus") {
    const item = cart.find(function (i) {
      return i.id === id;
    });
    if (item.quantity > 1) {
      item.quantity -= 1;
    }
  }

  if (action === "remove") {
    cart = cart.filter(function (i) {
      return i.id !== id;
    });
  }

  saveCart();   // saves and updates the header count
  showCart();   // draws the page again
});

showCart();