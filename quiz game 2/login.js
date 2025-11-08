document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;

  const users = JSON.parse(localStorage.getItem('quiz_users') || '[]');
  const found = users.find(u => u.email === email && u.password === password);

  if (found) {
    localStorage.setItem('quiz_current_user', JSON.stringify(found));
    alert('Login successful!');
    window.location.href = 'index.html'; // Redirect to home or category page
  } else {
    alert("Invalid credentials. Please register first if you don't have an account.");
  }
});
