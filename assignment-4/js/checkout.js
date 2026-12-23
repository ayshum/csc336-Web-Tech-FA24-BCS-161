// The patterns (regular expressions)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^03\d{9}$/;

const form = document.getElementById("checkout-form");

// Show an error under a field
function showError(fieldId, message) {
  document.getElementById(fieldId).classList.add("is-invalid");
  document.getElementById(fieldId + "-error").textContent = message;
}

// Remove the error from a field
function clearError(fieldId) {
  document.getElementById(fieldId).classList.remove("is-invalid");
  document.getElementById(fieldId + "-error").textContent = "";
}
form.addEventListener("submit", async function (event) {
  event.preventDefault(); // stop the form from sending

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();

  let isValid = true;

  // name
  if (name === "") {
    showError("name", "Please enter your name.");
    isValid = false;
  } else {
    clearError("name");
  }

  // email
  if (!emailPattern.test(email)) {
    showError("email", "Enter a valid email, like name@example.com");
    isValid = false;
  } else {
    clearError("email");
  }

  // phone
  if (!phonePattern.test(phone)) {
    showError("phone", "Enter a valid phone number, like 03001234567");
    isValid = false;
  } else {
    clearError("phone");
  }

  // address
  if (address === "") {
    showError("address", "Please enter your address.");
    isValid = false;
  } else {
    clearError("address");
  }

  // stop here if anything is wrong
  if (!isValid) {
    return;
  }

    // everything is fine, send the order
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "login.html";
    return;
  }

  const successBox = document.getElementById("success-box");

  try {
    const response = await fetch("http://localhost:3000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ items: cart })
    });
    const data = await response.json();

    if (response.ok) {
      successBox.className = "alert alert-success";
      successBox.textContent = "Thank you, " + name + "! Your order has been placed.";
      cart = [];
      saveCart();
      form.reset();
    } else {
      successBox.className = "alert alert-danger";
      successBox.textContent = data.message;
    }
  } catch (error) {
    successBox.className = "alert alert-danger";
    successBox.textContent = "Could not reach the server.";
  }
});