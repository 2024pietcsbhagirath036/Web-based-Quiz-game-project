document.addEventListener("DOMContentLoaded", function() {
  const logoutLink = document.getElementById("logoutLink");
  const leaderboardBody = document.getElementById("leaderboardBody");
  const clearScores = document.getElementById("clearScores");

  const user = JSON.parse(localStorage.getItem("quiz_current_user") || "null");
  if (!user) {
    alert("Please login first!");
    window.location.href = "login.html";
    return;
  }

  // Fetch leaderboard data
  let leaderboard = JSON.parse(localStorage.getItem("quiz_leaderboard") || "[]");

  // Sort by score (descending)
  leaderboard.sort((a, b) => b.score - a.score);

  // Display leaderboard
  leaderboardBody.innerHTML = leaderboard.length
    ? leaderboard.map((item, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td>${item.score}</td>
      </tr>
    `).join("")
    : `<tr><td colspan="4">No scores available yet.</td></tr>`;

  // Logout
  logoutLink.addEventListener("click", () => {
    localStorage.removeItem("quiz_current_user");
    alert("You have been logged out.");
    window.location.href = "index.html";
  });

  // Clear leaderboard
  clearScores.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all scores?")) {
      localStorage.removeItem("quiz_leaderboard");
      leaderboardBody.innerHTML = `<tr><td colspan="4">Leaderboard cleared.</td></tr>`;
    }
  });
});
