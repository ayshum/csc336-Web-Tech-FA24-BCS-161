var API_BASE = "http://localhost:3000";

function getToken() {
  return localStorage.getItem("token");
}

function setToken(token) {
  localStorage.setItem("token", token);
}

function clearAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("userEmail");
}

function updateAuthNav() {
  var navSlot = document.getElementById("auth-nav");
  if (!navSlot) {
    return;
  }

  if (getToken()) {
    navSlot.innerHTML = '<button id="logout-btn" class="btn btn-outline-light btn-sm" type="button">Logout</button>';
    var logoutBtn = document.getElementById("logout-btn");
    logoutBtn.addEventListener("click", function() {
      clearAuth();
      window.location.href = "login.html";
    });
  } else {
    navSlot.innerHTML = '<a class="nav-link" href="login.html">Login</a>';
  }
}

document.addEventListener("DOMContentLoaded", function() {
  updateAuthNav();

  var registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
      event.preventDefault();
      var name = document.getElementById("reg-name").value.trim();
      var email = document.getElementById("reg-email").value.trim();
      var password = document.getElementById("reg-password").value;
      var msgBox = document.getElementById("auth-msg");

      fetch(API_BASE + "/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, email: email, password: password })
      })
        .then(function(res) {
          return res.json().then(function(data) {
            return { status: res.status, data: data };
          });
        })
        .then(function(result) {
          if (result.status === 201) {
            msgBox.className = "alert alert-success mt-3";
            msgBox.textContent = "Account created. Go to Login.";
            registerForm.reset();
          } else {
            msgBox.className = "alert alert-danger mt-3";
            msgBox.textContent = result.data.message || "Register failed.";
          }
        })
        .catch(function() {
          msgBox.className = "alert alert-danger mt-3";
          msgBox.textContent = "Cannot reach server.";
        });
    });
  }

  var loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
      event.preventDefault();
      var email = document.getElementById("login-email").value.trim();
      var password = document.getElementById("login-password").value;
      var msgBox = document.getElementById("auth-msg");

      fetch(API_BASE + "/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password: password })
      })
        .then(function(res) {
          return res.json().then(function(data) {
            return { status: res.status, data: data };
          });
        })
        .then(function(result) {
          if (result.status === 200 && result.data.token) {
            setToken(result.data.token);
            localStorage.setItem("userEmail", email);
            window.location.href = "index.html";
          } else {
            msgBox.className = "alert alert-danger mt-3";
            msgBox.textContent = result.data.message || "Login failed.";
          }
        })
        .catch(function() {
          msgBox.className = "alert alert-danger mt-3";
          msgBox.textContent = "Cannot reach server.";
        });
    });
  }
});