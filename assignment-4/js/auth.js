// Get the saved token (null if not logged in)
function getToken() {
  return localStorage.getItem("token");
}

// Log out: remove the saved data and go home
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("userName");
  window.location.href = "index.html";
}

// Show Login/Register or Hello/Logout in the header
function showAuthArea() {
  const area = document.getElementById("auth-area");

  if (!area) {
    return;
  }

  if (getToken()) {
    area.innerHTML = `
      <span class="me-2" id="hello-text"></span>
      <button class="btn btn-outline-primary" id="logout-btn">Logout</button>
    `;
    document.getElementById("hello-text").textContent = "Hi, " + localStorage.getItem("userName");
    document.getElementById("logout-btn").addEventListener("click", logout);
  } else {
    area.innerHTML = `
      <a href="login.html" class="btn btn-outline-primary me-1">Login</a>
      <a href="register.html" class="btn btn-outline-primary">Register</a>
    `;
  }
}

showAuthArea();