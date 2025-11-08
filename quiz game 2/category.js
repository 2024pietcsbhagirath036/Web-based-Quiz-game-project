document.addEventListener("DOMContentLoaded", function() {
  const user = JSON.parse(localStorage.getItem("quiz_current_user") || "null");
  const logoutLink = document.getElementById("logoutLink");
  const categoryCards = document.querySelectorAll(".cat-card");

  // Agar user login nahi hai to redirect back
  if (!user) {
    alert("Please login first!");
    window.location.href = "login.html";
    return;
  }

  // Logout functionality
  logoutLink.addEventListener("click", () => {
    localStorage.removeItem("quiz_current_user");
    alert("You have been logged out.");
    window.location.href = "index.html";
  });

  // On selecting category
  categoryCards.forEach(card => {
    card.addEventListener("click", () => {
      const selectedCategory = card.getAttribute("data-category");
      localStorage.setItem("selected_category", selectedCategory);
      window.location.href = "quiz.html"; // move to quiz page
    });
  });
});
