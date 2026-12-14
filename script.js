// Save as script.js
function showModule(id) {
  document.querySelectorAll('.module').forEach(mod => mod.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function addAssignment() {
  const title = document.getElementById('assignmentTitle').value;
  const date = document.getElementById('assignmentDate').value;
  if (title && date) {
    const div = document.createElement('div');
    div.innerText = `📌 ${title} - Due: ${date}`;
    document.getElementById('assignmentsList').appendChild(div);
    setTimeout(() => alert(`Reminder: ${title} is due soon!`), 3000); // Simulated reminder
  }
}

function uploadNote() {
  const fileInput = document.getElementById('noteFile');
  const subject = document.getElementById('noteSubject').value;
  if (fileInput.files.length > 0 && subject) {
    const file = fileInput.files[0].name;
    const div = document.createElement('div');
    div.innerText = `📄 ${file} [${subject}]`;
    document.getElementById('notesList').appendChild(div);
    alert(`Note uploaded: ${file}`);
  }
}

function addEvent() {
  const title = document.getElementById('eventTitle').value;
  const date = document.getElementById('eventDate').value;
  if (title && date) {
    const div = document.createElement('div');
    div.innerText = `🎯 ${title} on ${date}`;
    document.getElementById('eventsList').appendChild(div);
    alert(`Event added: ${title}`);
  }
}

// Toggle login & register forms
function toggleAuth() {
  const register = document.getElementById('registerContainer');
  const login = document.querySelector('#auth-container .card');
  if (register.style.display === 'none') {
    register.style.display = 'block';
    login.style.display = 'none';
  } else {
    register.style.display = 'none';
    login.style.display = 'block';
  }
}

// Register new user
function register() {
  const username = document.getElementById('registerUsername').value;
  const password = document.getElementById('registerPassword').value;
  if (username && password) {
    localStorage.setItem(`user_${username}`, password);
    alert('Registration successful! Please login.');
    toggleAuth();
  } else {
    alert('Please fill in all fields.');
  }
}

// Login existing user
function login() {
  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;
  const storedPassword = localStorage.getItem(`user_${username}`);
  if (storedPassword && password === storedPassword) {
    localStorage.setItem('currentUser', username);
    showDashboard();
  } else {
    alert('Invalid username or password.');
  }
}

// Show dashboard after login
function showDashboard() {
  document.getElementById('auth-container').style.display = 'none';
  document.getElementById('dashboard').style.display = 'block';
}

// Logout current user
function logout() {
  localStorage.removeItem('currentUser');
  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('auth-container').style.display = 'flex';
}

// Auto-login if already logged in
window.onload = function() {
  if (localStorage.getItem('currentUser')) {
    showDashboard();
  }
};
