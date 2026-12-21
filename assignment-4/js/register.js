const form = document.getElementById("register-form");
const messageBox = document.getElementById("message-box");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const body = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value
  };

  try {
    const response = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    if (response.ok) {
      messageBox.className = "alert alert-success";
      messageBox.textContent = "Account created! Taking you to login...";
      setTimeout(function () {
        window.location.href = "login.html";
      }, 1500);
    } else {
      messageBox.className = "alert alert-danger";
      messageBox.textContent = data.message;
    }
  } catch (error) {
    messageBox.className = "alert alert-danger";
    messageBox.textContent = "Could not reach the server.";
  }
});