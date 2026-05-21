const API = 'http://127.0.0.1:8000/api';

// ===== تسجيل الدخول =====
async function handleLogin() {
  const email    = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  if (!email || !password) {
    showAuthToast('❌ أدخل البريد وكلمة المرور', 'error');
    return;
  }

  const res  = await fetch(`${API}/login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (res.ok) {
    localStorage.setItem('user', JSON.stringify({ email, name: data.name }));
    showAuthToast(`✅ أهلاً ${data.name}!`, 'success');
    setTimeout(() => window.location.href = 'index.html', 1500);
  } else {
    showAuthToast(`❌ ${data.error}`, 'error');
  }
}

// ===== إنشاء حساب =====
async function handleRegister() {
  const fname    = document.getElementById('reg-fname').value.trim();
  const lname    = document.getElementById('reg-lname').value.trim();
  const email    = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const confirm  = document.getElementById('reg-confirm').value;
  const terms    = document.getElementById('terms').checked;

  if (!fname || !email || !password) {
    showAuthToast('❌ أكمل جميع الحقول', 'error');
    return;
  }

  if (password !== confirm) {
    showAuthToast('❌ كلمتا المرور غير متطابقتين', 'error');
    return;
  }

  if (!terms) {
    showAuthToast('❌ وافق على الشروط والأحكام', 'error');
    return;
  }

  const res  = await fetch(`${API}/register/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name: `${fname} ${lname}` })
  });

  const data = await res.json();

  if (res.ok) {
    showAuthToast('✅ تم إنشاء الحساب!', 'success');
    setTimeout(() => window.location.href = 'index.html', 1500);
  } else {
    showAuthToast(`❌ ${data.error}`, 'error');
  }
}

// ===== باقي الدوال =====
function showTab(tab) {
  const loginForm    = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const tabs         = document.querySelectorAll('.auth-tab');

  if (tab === 'login') {
    loginForm.style.display    = 'block';
    registerForm.style.display = 'none';
    tabs[0].classList.add('active');
    tabs[1].classList.remove('active');
  } else {
    loginForm.style.display    = 'none';
    registerForm.style.display = 'block';
    tabs[0].classList.remove('active');
    tabs[1].classList.add('active');
  }
}

function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  input.type  = input.type === 'password' ? 'text' : 'password';
  btn.textContent = input.type === 'password' ? '👁️' : '🙈';
}

function checkStrength(value) {
  const fill  = document.getElementById('strength-fill');
  const label = document.getElementById('strength-label');
  let score   = 0;
  if (value.length >= 8)           score++;
  if (/[A-Z]/.test(value))        score++;
  if (/[0-9]/.test(value))        score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  const levels = [
    { pct: '0%',   color: '',        text: '' },
    { pct: '25%',  color: '#e74c3c', text: '⚠️ ضعيفة' },
    { pct: '50%',  color: '#e67e22', text: '🔶 مقبولة' },
    { pct: '75%',  color: '#f1c40f', text: '🔷 جيدة' },
    { pct: '100%', color: '#2ecc71', text: '✅ قوية' },
  ];
  fill.style.width      = levels[score].pct;
  fill.style.background = levels[score].color;
  label.textContent     = levels[score].text;
}

function handleGoogle() {
  showAuthToast('🌐 غير متاح حالياً', 'info');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showAuthToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent     = message;
  const colors = { success: '#c9a84c', error: '#e74c3c', info: '#3498db' };
  toast.style.background = colors[type] || colors.success;
  toast.style.color      = type === 'success' ? '#0c0b09' : '#fff';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}