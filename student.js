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

// ─── LocalStorage Database Initialization ────────────────────────
const LOCAL_STORAGE_KEY = 'cat_assignments';

const DEFAULT_ASSIGNMENTS = [
  {
    id: 'a1',
    name: 'Data Structures – Lab Report',
    course: 'CS301',
    professor: 'Dr. Priya Sharma',
    due: '2026-06-21',
    status: 'pending',
    submittedAt: null,
    submittedFile: null,
    notes: null,
    marks: null,
    feedback: null,
    studentName: 'Rohan Mehta',
    studentId: 'CS2024-1042',
    maxMarks: 100
  },
  {
    id: 'a2',
    name: 'OS Concepts – Chapter Summary',
    course: 'CS302',
    professor: 'Prof. Suresh Iyer',
    due: '2026-06-23',
    status: 'pending',
    submittedAt: null,
    submittedFile: null,
    notes: null,
    marks: null,
    feedback: null,
    studentName: 'Rohan Mehta',
    studentId: 'CS2024-1042',
    maxMarks: 100
  },
  {
    id: 'a3',
    name: 'DBMS – ER Diagram',
    course: 'CS303',
    professor: 'Dr. Kavita Rao',
    due: '2026-06-26',
    status: 'pending',
    submittedAt: null,
    submittedFile: null,
    notes: null,
    marks: null,
    feedback: null,
    studentName: 'Rohan Mehta',
    studentId: 'CS2024-1042',
    maxMarks: 100
  },
  {
    id: 'a4',
    name: 'CN – TCP/IP Assignment',
    course: 'CS304',
    professor: 'Prof. Anita Nair',
    due: '2026-06-28',
    status: 'pending',
    submittedAt: null,
    submittedFile: null,
    notes: null,
    marks: null,
    feedback: null,
    studentName: 'Rohan Mehta',
    studentId: 'CS2024-1042',
    maxMarks: 100
  },
  {
    id: 'a5',
    name: 'Sorting Algorithms Analysis',
    course: 'CS301',
    professor: 'Dr. Priya Sharma',
    due: '2026-06-18',
    status: 'graded',
    submittedAt: '2026-06-18T14:30:00Z',
    submittedFile: 'sorting_analysis.pdf',
    notes: 'Please find attached my report.',
    marks: 92,
    feedback: 'Excellent analysis with correct complexity proofs.',
    studentName: 'Rohan Mehta',
    studentId: 'CS2024-1042',
    maxMarks: 100
  },
  {
    id: 'a6',
    name: 'Process Scheduling Report',
    course: 'CS302',
    professor: 'Prof. Suresh Iyer',
    due: '2026-06-15',
    status: 'graded',
    submittedAt: '2026-06-15T10:15:00Z',
    submittedFile: 'scheduling_report.pdf',
    notes: 'OS scheduling algorithms report.',
    marks: 85,
    feedback: 'Good, but the Gantt chart in Q3 needed more detail.',
    studentName: 'Rohan Mehta',
    studentId: 'CS2024-1042',
    maxMarks: 100
  },
  {
    id: 'a7',
    name: 'Mini Project – Library System',
    course: 'CS303',
    professor: 'Dr. Kavita Rao',
    due: '2026-06-10',
    status: 'graded',
    submittedAt: '2026-06-10T18:00:00Z',
    submittedFile: 'library_system.zip',
    notes: 'Fully functional project.',
    marks: 98,
    feedback: 'Outstanding. Best submission in the batch!',
    studentName: 'Rohan Mehta',
    studentId: 'CS2024-1042',
    maxMarks: 100
  },
  {
    id: 'a8',
    name: 'Network Topology Comparison',
    course: 'CS304',
    professor: 'Prof. Anita Nair',
    due: '2026-06-08',
    status: 'submitted',
    submittedAt: '2026-06-08T09:45:00Z',
    submittedFile: 'network_topology.pdf',
    notes: 'Comparison of different network topologies.',
    marks: null,
    feedback: null,
    studentName: 'Rohan Mehta',
    studentId: 'CS2024-1042',
    maxMarks: 100
  }
];

const COURSE_STORAGE_KEY = 'cat_courses';

const DEFAULT_COURSES = [
  { code: 'CS301', title: 'Data Structures', professor: 'Dr. Priya Sharma' },
  { code: 'CS302', title: 'Operating Systems', professor: 'Prof. Suresh Iyer' },
  { code: 'CS303', title: 'Database Management', professor: 'Dr. Kavita Rao' },
  { code: 'CS304', title: 'Computer Networks', professor: 'Prof. Anita Nair' },
  { code: 'CS305', title: 'Software Engineering', professor: 'Dr. Priya Sharma' }
];

function getCourses() {
  const stored = localStorage.getItem(COURSE_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(COURSE_STORAGE_KEY, JSON.stringify(DEFAULT_COURSES));
    return DEFAULT_COURSES;
  }
  return JSON.parse(stored);
}

function getAssignments() {
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_ASSIGNMENTS));
    return DEFAULT_ASSIGNMENTS;
  }
  return JSON.parse(stored);
}

function saveAssignments(assignments) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(assignments));
}

let ASSIGNMENTS = getAssignments();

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

// ─── Date Formatting helpers ──────────────────────────────────────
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

// Calculate relative time display for dashboard
function getRelativeDue(dateStr) {
  const due = new Date(dateStr);
  const now = new Date();
  const diffMs = due - now;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays <= 0) return 'Overdue';
  if (diffDays <= 5) return `${diffDays} days`;
  
  return due.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

// Get grade letter from marks
function getGradeLetter(marks) {
  if (marks === null || marks === undefined) return 'Pending';
  if (marks >= 95) return 'A+';
  if (marks >= 90) return 'A';
  if (marks >= 85) return 'B+';
  if (marks >= 80) return 'B';
  if (marks >= 70) return 'C';
  return 'D';
}

// ─── Stats Computation ───────────────────────────────────────────
function refreshDashboardStats() {
  const activeCount = ASSIGNMENTS.filter(a => a.status === 'pending' || isDueStatus(a.due) === 'overdue').length;
  document.getElementById('stat-active').textContent = activeCount;

  // Due this week: pending assignments due in next 7 days
  const now = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(now.getDate() + 7);
  const dueThisWeek = ASSIGNMENTS.filter(a => {
    if (a.status !== 'pending') return false;
    const due = new Date(a.due);
    return due >= now && due <= nextWeek;
  }).length;
  document.getElementById('stat-due').textContent = dueThisWeek;

  const submittedCount = ASSIGNMENTS.filter(a => a.status === 'submitted' || a.status === 'graded').length;
  document.getElementById('stat-submitted').textContent = submittedCount;

  // Calculate Avg CGPA based on graded assignments
  const graded = ASSIGNMENTS.filter(a => a.status === 'graded' && a.marks !== null);
  if (graded.length > 0) {
    const totalPoints = graded.reduce((sum, a) => {
      const marks = a.marks;
      if (marks >= 95) return sum + 10;
      if (marks >= 90) return sum + 9;
      if (marks >= 85) return sum + 8;
      if (marks >= 80) return sum + 7;
      if (marks >= 70) return sum + 6;
      return sum + 5;
    }, 0);
    const avgCGPA = (totalPoints / graded.length).toFixed(1);
    document.getElementById('stat-cgpa').textContent = avgCGPA;
  } else {
    document.getElementById('stat-cgpa').textContent = '–';
  }
}

// ─── Render Dashboard Sections ───────────────────────────────────
function renderDashboardLists() {
  // 1. Upcoming Deadlines
  const deadlineList = document.getElementById('deadline-list');
  const pending = ASSIGNMENTS.filter(a => a.status === 'pending')
    .sort((a, b) => new Date(a.due) - new Date(b.due));

  if (pending.length === 0) {
    deadlineList.innerHTML = '<li class="deadline-item"><span class="deadline-name text-muted">No pending deadlines!</span></li>';
  } else {
    deadlineList.innerHTML = pending.slice(0, 4).map(a => {
      const rel = getRelativeDue(a.due);
      const isUrgent = rel === 'Tomorrow' || rel === 'Overdue';
      const badgeClass = isUrgent ? 'urgent' : (rel.includes('days') ? 'soon' : 'normal');
      const dotClass = isUrgent ? 'red' : (rel.includes('days') ? 'amber' : 'blue');

      return `
        <li class="deadline-item">
          <div class="deadline-dot deadline-dot--${dotClass}"></div>
          <div class="deadline-info">
            <span class="deadline-name">${a.name}</span>
            <span class="deadline-sub">${a.course} · ${a.professor.split(' ').pop()}</span>
          </div>
          <span class="deadline-badge deadline-badge--${badgeClass}">${rel}</span>
        </li>
      `;
    }).join('');
  }

  // 2. Recent Submissions
  const submissionList = document.getElementById('submission-list');
  const submissions = ASSIGNMENTS.filter(a => a.status === 'submitted' || a.status === 'graded')
    .sort((a, b) => new Date(b.submittedAt || b.due) - new Date(a.submittedAt || a.due));

  if (submissions.length === 0) {
    submissionList.innerHTML = '<li class="submission-item"><span class="submission-name text-muted">No submissions yet.</span></li>';
  } else {
    submissionList.innerHTML = submissions.slice(0, 4).map(a => {
      let ext = 'pdf';
      if (a.submittedFile) {
        ext = a.submittedFile.split('.').pop().toLowerCase();
      }
      const grade = getGradeLetter(a.marks);
      const gradeClass = a.status === 'graded' ? (grade.startsWith('A') ? 'a' : 'b') : 'pending';
      const iconClass = ext === 'zip' ? 'zip' : (ext === 'doc' || ext === 'docx' ? 'doc' : 'pdf');

      return `
        <li class="submission-item">
          <div class="submission-icon submission-icon--${iconClass}">${ext.toUpperCase()}</div>
          <div class="submission-info">
            <span class="submission-name">${a.name}</span>
            <span class="submission-sub">Submitted ${formatDate(a.submittedAt || a.due)} · ${a.course}</span>
          </div>
          <span class="grade-pill grade-pill--${gradeClass}">${grade}</span>
        </li>
      `;
    }).join('');
  }
}

// ─── Render Assignment Table ─────────────────────────────────────
function renderAssignmentsTable(filter = 'all') {
  const tbody = document.getElementById('assignment-tbody');
  
  const filtered = filter === 'all'
    ? ASSIGNMENTS
    : ASSIGNMENTS.filter(a => {
        if (filter === 'pending') return a.status === 'pending';
        if (filter === 'submitted') return a.status === 'submitted';
        if (filter === 'graded') return a.status === 'graded';
        return true;
      });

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

// ─── Render Grades Table ─────────────────────────────────────────
function renderGradesTable() {
  const tbody = document.getElementById('grades-tbody');
  const gradedAndSub = ASSIGNMENTS.filter(a => a.status === 'submitted' || a.status === 'graded');

  if (gradedAndSub.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center" class="text-muted">No graded or submitted assignments yet.</td></tr>';
    return;
  }

  tbody.innerHTML = gradedAndSub.map(a => {
    const marksObtained = a.marks !== null ? a.marks : '–';
    const grade = getGradeLetter(a.marks);
    const gradeClass = a.status === 'graded' ? (grade.startsWith('A') ? 'a' : 'b') : 'pending';
    const feedbackText = a.feedback || 'Awaiting evaluation';
    const muteClass = a.status === 'submitted' ? 'text-muted' : '';

    return `
      <tr>
        <td>${a.course} – ${a.professor.split('. ').pop()}</td>
        <td>${a.name}</td>
        <td>${a.maxMarks || 100}</td>
        <td class="${muteClass}">${marksObtained}</td>
        <td><span class="grade-pill grade-pill--${gradeClass}">${grade}</span></td>
        <td class="feedback-cell ${muteClass}">${feedbackText}</td>
      </tr>
    `;
  }).join('');
}

// ─── Dynamic Dropdown population in Submit Form ──────────────────
const selCourse  = document.getElementById('sel-course');
const selAssign  = document.getElementById('sel-assignment');
const chkAgree   = document.getElementById('chk-agree');
const btnSubmitA = document.getElementById('btn-submit-assignment');

function populateCoursesDropdown() {
  if (!selCourse) return;
  const courses = getCourses();
  selCourse.innerHTML = '<option value="">-- Choose a course --</option>';
  courses.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.code.toLowerCase();
    opt.textContent = `${c.code} – ${c.title}`;
    selCourse.appendChild(opt);
  });
}

function populateAssignmentsDropdown() {
  const courseCode = selCourse.value.toUpperCase(); // e.g. "CS301"
  selAssign.innerHTML = '<option value="">-- Choose an assignment --</option>';
  
  if (!courseCode) return;
  
  // Show all assignments that the student needs to submit or has submitted
  const filtered = ASSIGNMENTS.filter(a => a.course === courseCode);
  filtered.forEach(a => {
    const opt = document.createElement('option');
    opt.value = a.id;
    let label = a.name;
    if (a.status === 'submitted') label += ' (Submitted)';
    if (a.status === 'graded') label += ' (Graded)';
    opt.textContent = label;
    selAssign.appendChild(opt);
  });
}

selCourse.addEventListener('change', populateAssignmentsDropdown);

// Pre-fill fields when coming from assignments table "Submit" action
document.addEventListener('click', e => {
  if (e.target.classList.contains('action-btn') && e.target.dataset.id) {
    const id = e.target.dataset.id;
    navigateTo('submit');
    
    const asgn = ASSIGNMENTS.find(a => a.id === id);
    if (asgn) {
      selCourse.value = asgn.course.toLowerCase();
      
      // Populate assignments select first
      populateAssignmentsDropdown();
      selAssign.value = id;
    }
    validateSubmitForm();
  }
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

  // Update in localStorage
  const assignId = selAssign.value;
  ASSIGNMENTS = getAssignments(); // reload fresh copy just in case
  const asgn = ASSIGNMENTS.find(a => a.id === assignId);
  if (asgn) {
    asgn.status = 'submitted';
    asgn.submittedAt = new Date().toISOString();
    asgn.submittedFile = selectedFile.name;
    asgn.notes = document.getElementById('txt-notes').value.trim();
    saveAssignments(ASSIGNMENTS);
  }

  // Reload lists and UI
  renderAssignmentsTable();
  renderDashboardLists();
  renderGradesTable();
  refreshDashboardStats();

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

// ─── Filter buttons for Assignments Table ────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderAssignmentsTable(btn.dataset.filter);
  });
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

// ─── Initialize UI ───────────────────────────────────────────────
populateCoursesDropdown();
refreshDashboardStats();
renderDashboardLists();
renderAssignmentsTable();
renderGradesTable();

navigateTo('dashboard');
