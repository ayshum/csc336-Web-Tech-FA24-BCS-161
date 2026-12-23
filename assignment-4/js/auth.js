function updateAuthNav() {
  const slot = document.getElementById("auth-area");
  if (!slot) return;

  if (localStorage.getItem("token")) {
    slot.innerHTML = '<button id="logout-btn" class="btn btn-outline-secondary">Logout</button>';
    document.getElementById("logout-btn").addEventListener("click", function () {
      localStorage.removeItem("token");
      localStorage.removeItem("userName");
      window.location.href = "login.html";
    });
  } else {
    slot.innerHTML = '<a class="btn btn-outline-primary" href="login.html">Login</a>';
  }
}

updateAuthNav();