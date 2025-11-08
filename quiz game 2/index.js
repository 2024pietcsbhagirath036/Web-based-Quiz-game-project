document.addEventListener("DOMContentLoaded", function() {
  const user = JSON.parse(localStorage.getItem("quiz_current_user") || "null");
  const startBtn = document.getElementById("startBtn");
  const loginLink = document.getElementById("loginLink");
  const registerLink = document.getElementById("registerLink");
  const logoutLink = document.getElementById("logoutLink");

  // Agar user logged in hai
  if (user) {
    startBtn.textContent = "Start Quiz";
    startBtn.href = "category.html";
    startBtn.classList.add("activeBtn");

    // Navbar update
    loginLink.style.display = "none";
    registerLink.style.display = "none";
    logoutLink.style.display = "inline-block";
  }

  // Logout button
  logoutLink.addEventListener("click", () => {
    localStorage.removeItem("quiz_current_user");
    alert("You have been logged out.");
    window.location.reload();
  });
});
