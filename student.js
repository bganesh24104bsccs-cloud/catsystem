// ================================================================
//  student.js  — Student Assignment Submission Portal
// ================================================================

// ─── Auth guard ──────────────────────────────────────────────────
const SESSION_NAME  = sessionStorage.getItem('session_name')  || 'Rohan Mehta';
const SESSION_ROLE  = sessionStorage.getItem('session_role')  || '';
const SESSION_EMAIL = sessionStorage.getItem('session_email') || '';

// If someone tries to open this page directly without logging in
// as student, send them back to login
if (SESSION_ROLE && SESSION_ROLE !== 'student') {
  window.location.href = 'index.html';
}

// Patch the displayed name/initials from session
const nameParts    = SESSION_NAME.trim().split(' ');
const initials     = (nameParts[0]?.[0] || '') + (nameParts[1]?.[0] || '');
const firstName    = nameParts[0] || 'Student';

// Update DOM once loaded
document.addEventListener('DOMContentLoaded', () => {
  const avatarEl = document.querySelector('.student-card__avatar');
  const nameEl   = document.querySelector('.student-card__name');
  const h1El     = document.querySelector('#section-dashboard .page-header h1');

  if (avatarEl) avatarEl.textContent = initials.toUpperCase();
  if (nameEl)   nameEl.textContent   = SESSION_NAME;
  if (h1El)     h1El.textContent     = `Welcome back, ${firstName} 👋`;
});


const ASSIGNMENTS = [
  {
    id: 'a1',
    name: 'Data Structures – Lab Report',
    course: 'CS301',
    professor: 'Dr. Priya Sharma',
    due: '2026-06-21',
    status: 'pending',
  },
  {
    id: 'a2',
    name: 'OS Concepts – Chapter Summary',
    course: 'CS302',
    professor: 'Prof. Suresh Iyer',
    due: '2026-06-23',
    status: 'pending',
  },
  {
    id: 'a3',
    name: 'DBMS – ER Diagram',
    course: 'CS303',
    professor: 'Dr. Kavita Rao',
    due: '2026-06-26',
    status: 'pending',
  },
  {
    id: 'a4',
    name: 'CN – TCP/IP Assignment',
    course: 'CS304',
    professor: 'Prof. Anita Nair',
    due: '2026-06-28',
    status: 'pending',
  },
  {
    id: 'a5',
    name: 'Sorting Algorithms Analysis',
    course: 'CS301',
    professor: 'Dr. Priya Sharma',
    due: '2026-06-18',
    status: 'graded',
  },
  {
    id: 'a6',
    name: 'Process Scheduling Report',
    course: 'CS302',
    professor: 'Prof. Suresh Iyer',
    due: '2026-06-15',
    status: 'graded',
  },
  {
    id: 'a7',
    name: 'Mini Project – Library System',
    course: 'CS303',
    professor: 'Dr. Kavita Rao',
    due: '2026-06-10',
    status: 'graded',
  },
  {
    id: 'a8',
    name: 'Network Topology Comparison',
    course: 'CS304',
    professor: 'Prof. Anita Nair',
    due: '2026-06-08',
    status: 'submitted',
  },
];

// ─── Navigation ──────────────────────────────────────────────────
const SECTION_LABELS = {
  dashboard:   'Dashboard',
  assignments: 'Assignments',
  submit:      'Submit Assignment',
  grades:      'My Grades',
  schedule:    'Class Schedule',
};

function navigateTo(section) {
  // Hide all sections
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('nav-item--active', 'active'));

  // Show target
  const el = document.getElementById(`section-${section}`);
  if (el) el.classList.add('active');

  // Activate nav item
  const nav = document.querySelector(`.nav-item[data-section="${section}"]`);
  if (nav) nav.classList.add('nav-item--active', 'active');

  // Update topbar breadcrumb
  document.getElementById('topbar-section-label').textContent = SECTION_LABELS[section] || section;

  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(item.dataset.section);
  });
});

// Card links (view all / view grades)
document.querySelectorAll('.card-link[data-nav]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(link.dataset.nav);
  });
});

// Submit action buttons in assignment table
document.addEventListener('click', e => {
  if (e.target.classList.contains('action-btn') && e.target.dataset.id) {
    const id = e.target.dataset.id;
    navigateTo('submit');
    // Pre-select assignment in the submit form
    const asgn = ASSIGNMENTS.find(a => a.id === id);
    if (asgn) {
      document.getElementById('sel-assignment').value = id;
      // Try to match course
      const courseMap = { CS301:'cs301', CS302:'cs302', CS303:'cs303', CS304:'cs304', CS305:'cs305' };
      document.getElementById('sel-course').value = courseMap[asgn.course] || '';
    }
    validateSubmitForm();
  }
});

// Sidebar mobile toggle
document.getElementById('sidebar-toggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// ─── Topbar date ─────────────────────────────────────────────────
function updateDate() {
  const now = new Date();
  const opts = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  document.getElementById('topbar-date').textContent = now.toLocaleDateString('en-IN', opts);
}

updateDate();

// ─── Assignment table ─────────────────────────────────────────────
function formatDate(str) {
  const d = new Date(str);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function isDueStatus(dateStr) {
  const due = new Date(dateStr);
  const now = new Date();
  if (now > due) return 'overdue';
  return null;
}

function renderAssignments(filter = 'all') {
  const tbody = document.getElementById('assignment-tbody');
  const filtered = filter === 'all'
    ? ASSIGNMENTS
    : ASSIGNMENTS.filter(a => a.status === filter);

  tbody.innerHTML = filtered.map(a => {
    const effectiveStatus = (a.status === 'pending' && isDueStatus(a.due)) ? 'overdue' : a.status;
    const statusLabel = { pending:'Pending', submitted:'Submitted', graded:'Graded', overdue:'Overdue' }[effectiveStatus];
    const canSubmit = effectiveStatus === 'pending' || effectiveStatus === 'overdue';

    return `
      <tr>
        <td><strong>${a.name}</strong></td>
        <td>${a.course}</td>
        <td>${a.professor}</td>
        <td>${formatDate(a.due)}</td>
        <td><span class="status-badge status-badge--${effectiveStatus}">${statusLabel}</span></td>
        <td>
          <button class="action-btn" data-id="${a.id}" ${canSubmit ? '' : 'disabled'}>
            ${canSubmit ? 'Submit' : 'Submitted'}
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

renderAssignments();

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderAssignments(btn.dataset.filter);
  });
});

// ─── File drop zone ───────────────────────────────────────────────
const dropZone    = document.getElementById('drop-zone');
const fileInput   = document.getElementById('file-input');
const filePreview = document.getElementById('file-preview');
const fileRemove  = document.getElementById('file-remove');

let selectedFile = null;

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function showFilePreview(file) {
  selectedFile = file;
  document.getElementById('file-name').textContent = file.name;
  document.getElementById('file-size').textContent = formatBytes(file.size);
  filePreview.classList.remove('hidden');
  dropZone.style.display = 'none';
  validateSubmitForm();
}

function clearFile() {
  selectedFile = null;
  fileInput.value = '';
  filePreview.classList.add('hidden');
  dropZone.style.display = '';
  validateSubmitForm();
}

fileInput.addEventListener('change', e => {
  if (e.target.files[0]) showFilePreview(e.target.files[0]);
});

fileRemove.addEventListener('click', clearFile);

// Drag events
dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('drag-over'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
dropZone.addEventListener('drop', e => {
  e.preventDefault();
  dropZone.classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file) showFilePreview(file);
});

// ─── Submit form validation ───────────────────────────────────────
const chkAgree   = document.getElementById('chk-agree');
const selCourse  = document.getElementById('sel-course');
const selAssign  = document.getElementById('sel-assignment');
const btnSubmitA = document.getElementById('btn-submit-assignment');

function validateSubmitForm() {
  const ok = selCourse.value && selAssign.value && selectedFile && chkAgree.checked;
  btnSubmitA.disabled = !ok;
}

[selCourse, selAssign, chkAgree].forEach(el => el.addEventListener('change', validateSubmitForm));

// ─── Submit handler ───────────────────────────────────────────────
document.getElementById('submit-form').addEventListener('submit', async e => {
  e.preventDefault();

  const btnText    = document.getElementById('submit-btn-text');
  const spinner    = document.getElementById('submit-spinner');
  const successBnr = document.getElementById('submit-success');

  btnText.classList.add('hidden');
  spinner.classList.remove('hidden');
  btnSubmitA.disabled = true;

  // Simulate upload
  await new Promise(r => setTimeout(r, 1500));

  // Mark assignment as submitted in data
  const assignId = selAssign.value;
  const asgn = ASSIGNMENTS.find(a => a.id === assignId);
  if (asgn) asgn.status = 'submitted';
  renderAssignments(); // refresh table

  // Reset form
  document.getElementById('submit-form').reset();
  clearFile();

  btnText.classList.remove('hidden');
  spinner.classList.add('hidden');
  btnSubmitA.disabled = true;

  // Show success
  successBnr.classList.remove('hidden');
  setTimeout(() => successBnr.classList.add('hidden'), 5000);

  validateSubmitForm();
});

// ─── Countdown timer ─────────────────────────────────────────────
function updateCountdown() {
  // Target: tomorrow 23:59:59
  const now     = new Date();
  const target  = new Date();
  target.setDate(target.getDate() + 1);
  target.setHours(23, 59, 59, 0);

  const diff = Math.max(0, target - now);
  const h    = Math.floor(diff / 3600000);
  const m    = Math.floor((diff % 3600000) / 60000);
  const s    = Math.floor((diff % 60000) / 1000);

  const pad = n => String(n).padStart(2, '0');
  document.getElementById('cd-hours').textContent = pad(h);
  document.getElementById('cd-mins').textContent  = pad(m);
  document.getElementById('cd-secs').textContent  = pad(s);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ─── Sign out ────────────────────────────────────────────────────
document.querySelector('.logout-link').addEventListener('click', e => {
  e.preventDefault();
  sessionStorage.clear();
  window.location.href = 'index.html';
});

// ─── Kick off ────────────────────────────────────────────────────
navigateTo('dashboard');
