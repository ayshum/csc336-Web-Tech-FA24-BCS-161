const form = document.getElementById("login-form");
const messageBox = document.getElementById("message-box");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const body = {
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value
  };

  try {
    const response = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    if (response.ok) {
      // save the token and the name
      localStorage.setItem("token", data.token);
      localStorage.setItem("userName", data.name);
      window.location.href = "index.html";
    } else {
      messageBox.className = "alert alert-danger";
      messageBox.textContent = data.message;
    }
  } catch (error) {
    messageBox.className = "alert alert-danger";
    messageBox.textContent = "Could not reach the server.";
  }
});