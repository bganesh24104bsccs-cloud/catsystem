// ================================================================
//  app.js  — College Assignment Portal Login
//  Handles: role tabs, form validation, demo fill, card swap, toasts
// ================================================================

// ─── Mock user database initialized from localStorage ───────────
const USER_STORAGE_KEY = 'cat_users';

const DEFAULT_USERS = [
  {
    email: 'student@college.edu',
    password: 'student123',
    role: 'student',
    name: 'Rohan Mehta',
  },
  {
    email: 'professor@college.edu',
    password: 'prof456',
    role: 'professor',
    name: 'Dr. Priya Sharma',
  },
  {
    email: 'admin@college.edu',
    password: 'admin789',
    role: 'admin',
    name: 'Alok Verma',
  },
];

function getUsers() {
  const stored = localStorage.getItem(USER_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  }
  return JSON.parse(stored);
}

// Demo credentials keyed by role
const DEMO = {
  student:   { email: 'student@college.edu',   password: 'student123' },
  professor: { email: 'professor@college.edu', password: 'prof456'    },
  admin:     { email: 'admin@college.edu',      password: 'admin789'   },
};

// ─── State ───────────────────────────────────────────────────────
let activeRole = 'student';
let currentUser = null;

// ─── Element refs ────────────────────────────────────────────────
const loginCard    = document.getElementById('login-card');
const successCard  = document.getElementById('success-card');

const loginForm    = document.getElementById('login-form');
const emailInput   = document.getElementById('email');
const passwordInput= document.getElementById('password');

const btnSubmit    = document.getElementById('btn-submit');
const btnText      = document.getElementById('btn-text');
const btnSpinner   = document.getElementById('btn-spinner');

const loginError   = document.getElementById('login-error');
const loginErrorText=document.getElementById('login-error-text');

const sessionName  = document.getElementById('session-name');
const sessionRole  = document.getElementById('session-role');
const btnLogout    = document.getElementById('btn-logout');

const passwordToggle = document.getElementById('password-toggle');
const eyeOpen      = document.getElementById('eye-open');
const eyeClosed    = document.getElementById('eye-closed');

const toastContainer = document.getElementById('toast-container');

// ─── Role Tabs ───────────────────────────────────────────────────
document.querySelectorAll('.role-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.role-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    activeRole = tab.dataset.role;
    hideError();
  });
});

// ─── Password toggle ─────────────────────────────────────────────
passwordToggle.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  eyeOpen.classList.toggle('hidden', isPassword);
  eyeClosed.classList.toggle('hidden', !isPassword);
});

// ─── Demo quick-fill ─────────────────────────────────────────────
function fillDemo(role) {
  // Switch the role tab visually
  document.querySelectorAll('.role-tab').forEach(t => {
    const isMatch = t.dataset.role === role;
    t.classList.toggle('active', isMatch);
    t.setAttribute('aria-selected', isMatch ? 'true' : 'false');
  });
  activeRole = role;

  emailInput.value    = DEMO[role].email;
  passwordInput.value = DEMO[role].password;
  hideError();
}

document.getElementById('demo-student')  .addEventListener('click', () => fillDemo('student'));
document.getElementById('demo-professor').addEventListener('click', () => fillDemo('professor'));
document.getElementById('demo-admin')    .addEventListener('click', () => fillDemo('admin'));

// ─── Forgot password link ────────────────────────────────────────
document.getElementById('forgot-link').addEventListener('click', e => {
  e.preventDefault();
  showToast('Password reset instructions sent to your registered email.', 'info');
});

// ─── Validation helpers ──────────────────────────────────────────
function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function showError(msg) {
  loginErrorText.textContent = msg;
  loginError.classList.remove('hidden');
  emailInput.classList.add('error');
  passwordInput.classList.add('error');
}

function hideError() {
  loginError.classList.add('hidden');
  emailInput.classList.remove('error');
  passwordInput.classList.remove('error');
}

// ─── Login handler ───────────────────────────────────────────────
loginForm.addEventListener('submit', async e => {
  e.preventDefault();
  hideError();

  const email    = emailInput.value.trim();
  const password = passwordInput.value;

  // Basic field validation
  if (!email) {
    showError('Email address is required.');
    emailInput.focus();
    return;
  }
  if (!isValidEmail(email)) {
    showError('Please enter a valid email address.');
    emailInput.focus();
    return;
  }
  if (!password) {
    showError('Password is required.');
    passwordInput.focus();
    return;
  }

  // Show loading state
  btnText.classList.add('hidden');
  btnSpinner.classList.remove('hidden');
  btnSubmit.disabled = true;

  // Simulate network delay
  await new Promise(r => setTimeout(r, 900));

  // Authenticate
  const user = getUsers().find(u =>
    u.email.toLowerCase() === email.toLowerCase() &&
    u.password === password &&
    u.role === activeRole
  );

  btnText.classList.remove('hidden');
  btnSpinner.classList.add('hidden');
  btnSubmit.disabled = false;

  if (!user) {
    showError('Invalid credentials or role mismatch. Please try again.');
    return;
  }

  // Success — redirect to role-specific dashboard
  currentUser = user;

  // Persist session for all roles
  sessionStorage.setItem('session_name', user.name);
  sessionStorage.setItem('session_role', user.role);
  sessionStorage.setItem('session_email', user.email);

  const ROLE_PAGES = {
    student:   'student.html',
    professor: 'professor.html',
    admin:     'admin.html',
  };

  showToast(`Welcome back, ${user.name.split(' ')[0]}! Redirecting…`, 'success');
  setTimeout(() => { window.location.href = ROLE_PAGES[user.role]; }, 700);
});

// ─── Show success card ───────────────────────────────────────────
function showSuccessCard(user) {
  // Populate session info
  sessionName.textContent         = user.name;
  sessionRole.textContent         = user.role;
  sessionRole.dataset.role        = user.role;

  // Card transition
  loginCard.classList.add('hidden');
  successCard.classList.remove('hidden');
  successCard.style.animation = 'none';

  showToast(`Welcome back, ${user.name.split(' ')[0]}!`, 'success');
}

// ─── Logout ──────────────────────────────────────────────────────
btnLogout.addEventListener('click', () => {
  currentUser = null;

  successCard.classList.add('hidden');
  loginCard.classList.remove('hidden');

  // Reset form
  loginForm.reset();
  hideError();

  // Reset role tab to student
  document.querySelectorAll('.role-tab').forEach(t => {
    const isStudent = t.dataset.role === 'student';
    t.classList.toggle('active', isStudent);
    t.setAttribute('aria-selected', isStudent ? 'true' : 'false');
  });
  activeRole = 'student';

  showToast('You have been signed out.', 'info');
});

// ─── Toast notifications ─────────────────────────────────────────
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;

  // Icon per type
  const icons = {
    success: '✓',
    error:   '✕',
    info:    'ℹ',
  };

  toast.innerHTML = `<span style="font-size:1rem">${icons[type] || 'ℹ'}</span> ${message}`;
  toastContainer.appendChild(toast);

  // Remove after animation (3 s)
  setTimeout(() => toast.remove(), 3000);
}
