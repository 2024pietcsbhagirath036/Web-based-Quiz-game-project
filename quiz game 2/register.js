document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;

  if (!name || !email || !password) {
    alert('Please fill all the fields.');
    return;
  }

  let users = JSON.parse(localStorage.getItem('quiz_users') || '[]');

  // Check if email already exists
  if (users.find(u => u.email === email)) {
    alert('Email already registered. Please login instead.');
    return;
  }

  // Save new user
  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem('quiz_users', JSON.stringify(users));

  alert('Registration successful! Please login now.');
  window.location.href = 'login.html';
});
