// Read the id from the address, like product.html?id=3
const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id")) || 1;

let currentProduct = null;

fetch("http://localhost:3000/api/products/" + productId)
  .then(function (response) {
    if (!response.ok) {
      throw new Error("Product not found");
    }
    return response.json();
  })
  .then(function (product) {
    currentProduct = product;

    document.title = currentProduct.name + " - Crumble";
    document.getElementById("crumb-name").textContent = currentProduct.name;
    document.getElementById("product-name").textContent = currentProduct.name;
    document.getElementById("product-description").textContent = currentProduct.description;
    document.getElementById("product-price").textContent = "Rs. " + currentProduct.price.toFixed(2);

    const img = document.getElementById("product-image");
    img.src = currentProduct.image;
    img.alt = currentProduct.name;
  })
  .catch(function (error) {
    document.getElementById("product-name").textContent = "Product not found";
    console.log("Could not load product:", error);
  });
  document.getElementById("add-btn").addEventListener("click", function () {
  const quantity = Number(document.getElementById("quantity").value);
  if (currentProduct && quantity >= 1) {
    addToCart(currentProduct, quantity);
  }
});