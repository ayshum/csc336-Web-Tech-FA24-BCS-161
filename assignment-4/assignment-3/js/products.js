// Load the products from the JSON file
let allProducts = [];
fetch("http://localhost:3000/api/products")
  .then(function (response) {
    return response.json();
  })
  .then(function (products) {
    allProducts = products;
    showCategory(products, "Monthly Drop", "monthly-drop-list");
    showCategory(products, "Crumble Cold", "crumble-cold-list");
    showCategory(products, "Cookies", "cookies-list");
    showCategory(products, "Ice Cream Shakes", "shakes-list");
  })
  .catch(function (error) {
    console.log("Could not load products:", error);
  });

// Pick products of one category and put them in a section
function showCategory(products, category, containerId) {
  const list = products.filter(function (p) {
    return p.category === category;
  });

  document.getElementById(containerId).innerHTML = list.map(makeCard).join("");
}

// Make the HTML for one product card
function makeCard(p) {
  return `
    <div class="col-12 col-md-6 col-lg-3">
      <div class="card h-100">
        <img src="${p.image}" class="card-img-top" alt="${p.name}">
        <div class="card-body">
          <h5 class="card-title">
            <a href="product.html?id=${p.id}" class="text-decoration-none text-dark">${p.name}</a>
          </h5>
          <p class="card-text text-muted">${p.description}</p>
          <span class="badge bg-primary mb-2">Rs. ${p.price.toFixed(2)}</span>
          <br>
          <button class="btn btn-info add-btn" data-id="${p.id}">Add To Cart</button>
        </div>
      </div>
    </div>
  `;
}// One listener for all "Add To Cart" buttons
document.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-btn")) {
    const id = Number(event.target.dataset.id);

    const product = allProducts.find(function (p) {
      return p.id === id;
    });

    addToCart(product, 1);
  }
});
