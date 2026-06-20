// ================================================================
//  professor.js  — Professor Dashboard Logic
// ================================================================

// ─── Auth guard ──────────────────────────────────────────────────
const SESSION_NAME  = sessionStorage.getItem('session_name')  || 'Dr. Priya Sharma';
const SESSION_ROLE  = sessionStorage.getItem('session_role')  || '';
const SESSION_EMAIL = sessionStorage.getItem('session_email') || '';

// Guard redirect
if (SESSION_ROLE && SESSION_ROLE !== 'professor') {
  window.location.href = 'index.html';
}

// Initials and display welcome
const nameParts = SESSION_NAME.trim().split(' ');
const initials = (nameParts[0]?.[0] || '') + (nameParts[nameParts.length - 1]?.[0] || '');
const firstName = nameParts[0] || 'Professor';

document.addEventListener('DOMContentLoaded', () => {
  const avatarEl = document.getElementById('sidebar-avatar');
  const nameEl   = document.getElementById('sidebar-name');
  const welcomeH1= document.getElementById('welcome-h1');

  if (avatarEl) avatarEl.textContent = initials.toUpperCase();
  if (nameEl)   nameEl.textContent   = SESSION_NAME;
  
  // Set welcome message dynamically based on time of day
  const hour = new Date().getHours();
  let greeting = 'Good Morning';
  if (hour >= 12 && hour < 17) greeting = 'Good Afternoon';
  if (hour >= 17) greeting = 'Good Evening';
  if (welcomeH1) welcomeH1.textContent = `${greeting}, ${nameParts[0] || 'Professor'} 👋`;
  
  populateProfessorCoursesDropdown();
  updateDate();
  refreshAll();
});

// ─── LocalStorage Sync ───────────────────────────────────────────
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

function populateProfessorCoursesDropdown() {
  const selectEl = document.getElementById('ca-course');
  if (!selectEl) return;
  const courses = getCourses();
  selectEl.innerHTML = '<option value="">-- Select course --</option>';
  courses.forEach(c => {
    const opt = document.createElement('option');
    opt.value = `${c.code} – ${c.title}`;
    opt.textContent = `${c.code} – ${c.title}`;
    selectEl.appendChild(opt);
  });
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
  submissions: 'Student Submissions',
  assignments: 'Manage Assignments',
  courses:     'My Courses',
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
  document.getElementById('topbar-label').textContent = SECTION_LABELS[section] || section;

  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
  
  // Refresh section data when entering
  refreshAll();
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(item.dataset.section);
  });
});

// Breadcrumbs / dashboard cards links
document.querySelectorAll('.card-link[data-nav]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(link.dataset.nav);
  });
});

// Mobile toggle
document.getElementById('sidebar-toggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// ─── Topbar Date ─────────────────────────────────────────────────
function updateDate() {
  const now = new Date();
  const opts = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  document.getElementById('topbar-date').textContent = now.toLocaleDateString('en-IN', opts);
}

// ─── Relative Date display helper ────────────────────────────────
function timeAgo(dateString) {
  if (!dateString) return 'Yesterday';
  const submitted = new Date(dateString);
  const now = new Date();
  const diffMs = now - submitted;
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  
  if (diffHrs < 1) {
    const mins = Math.floor(diffMs / (1000 * 60));
    return mins <= 1 ? 'Just now' : `${mins} mins ago`;
  }
  if (diffHrs < 24) return `${diffHrs} hrs ago`;
  
  const days = Math.floor(diffHrs / 24);
  return days === 1 ? 'Yesterday' : `${days} days ago`;
}

function formatDate(str) {
  const d = new Date(str);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ─── Refresh stats & listings ────────────────────────────────────
function refreshAll() {
  ASSIGNMENTS = getAssignments();
  
  // 1. Refresh counters
  const totalStudents = 124; // Static base
  const pendingCount = ASSIGNMENTS.filter(a => a.status === 'submitted').length;
  const gradedCount  = ASSIGNMENTS.filter(a => a.status === 'graded').length;
  const coursesCount = 4;

  const statsNums = document.querySelectorAll('.stats-grid .stat-num');
  if (statsNums.length >= 4) {
    statsNums[0].textContent = totalStudents;
    statsNums[1].textContent = pendingCount;
    statsNums[2].textContent = gradedCount;
    statsNums[3].textContent = coursesCount;
  }

  // 2. Refresh pending reviews list in Dashboard
  const reviewList = document.querySelector('.review-list');
  if (reviewList) {
    const pendingReviews = ASSIGNMENTS.filter(a => a.status === 'submitted')
      .sort((a, b) => new Date(a.submittedAt) - new Date(b.submittedAt)); // Oldest first

    if (pendingReviews.length === 0) {
      reviewList.innerHTML = '<li class="review-item"><span class="review-sub">No pending reviews. Good job!</span></li>';
    } else {
      reviewList.innerHTML = pendingReviews.slice(0, 4).map(a => {
        const studentInitials = a.studentName.trim().split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();
        return `
          <li class="review-item">
            <div class="review-avatar">${studentInitials}</div>
            <div class="review-info">
              <span class="review-name">${a.studentName}</span>
              <span class="review-sub">${a.name} · ${a.course}</span>
            </div>
            <span class="review-time">${timeAgo(a.submittedAt)}</span>
          </li>
        `;
      }).join('');
    }
  }

  // 3. Refresh Submissions page table
  renderSubmissionsTable();
}

// ─── Submissions Table ───────────────────────────────────────────
let activeFilter = 'all';

function renderSubmissionsTable() {
  const tbody = document.getElementById('submissions-tbody');
  if (!tbody) return;

  const filtered = ASSIGNMENTS.filter(a => {
    // Show only submitted or graded assignments
    if (a.status !== 'submitted' && a.status !== 'graded') return false;
    
    if (activeFilter === 'pending') return a.status === 'submitted';
    if (activeFilter === 'graded') return a.status === 'graded';
    return true;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center" class="text-muted">No submissions found.</td></tr>';
    return;
  }

  // Sort submissions: submitted first, then by date
  filtered.sort((a, b) => {
    if (a.status !== b.status) {
      return a.status === 'submitted' ? -1 : 1; // Submitted first
    }
    return new Date(b.submittedAt) - new Date(a.submittedAt); // Newest first
  });

  tbody.innerHTML = filtered.map(a => {
    const statusLabel = a.status === 'submitted' ? 'Submitted' : `Graded (${a.marks}/${a.maxMarks || 100})`;
    const buttonText = a.status === 'submitted' ? 'Grade' : 'Edit Grade';
    const submittedDate = formatDate(a.submittedAt);
    
    return `
      <tr>
        <td><strong>${a.studentName}</strong><br/><small class="text-muted">${a.studentId}</small></td>
        <td>${a.name}</td>
        <td>${a.course}</td>
        <td>${submittedDate}</td>
        <td><span class="status-badge status-badge--${a.status}">${statusLabel}</span></td>
        <td>
          <button class="grade-btn" data-id="${a.id}">${buttonText}</button>
        </td>
      </tr>
    `;
  }).join('');
}

// Filter button clicks
document.querySelectorAll('#section-submissions .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#section-submissions .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderSubmissionsTable();
  });
});

// ─── Modal Grading Operations ────────────────────────────────────
const backdrop = document.getElementById('grade-backdrop');
const inputMarks = document.getElementById('grade-marks');
const textareaFeedback = document.getElementById('grade-feedback');
const btnSaveGrade = document.getElementById('modal-save');

let gradingAssignmentId = null;

// Open modal
document.addEventListener('click', e => {
  if (e.target.classList.contains('grade-btn') && e.target.dataset.id) {
    const id = e.target.dataset.id;
    const asgn = ASSIGNMENTS.find(a => a.id === id);
    if (!asgn) return;

    gradingAssignmentId = id;
    
    // Populate fields
    document.getElementById('modal-student').textContent = asgn.studentName;
    document.getElementById('modal-assignment').textContent = `${asgn.name} · ${asgn.course}`;
    document.getElementById('modal-max').textContent = `(Max: ${asgn.maxMarks || 100})`;
    
    const initials = asgn.studentName.trim().split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();
    document.getElementById('modal-avatar').textContent = initials;

    inputMarks.value = asgn.marks !== null ? asgn.marks : '';
    textareaFeedback.value = asgn.feedback || '';

    // Show modal
    backdrop.classList.remove('hidden');
    inputMarks.focus();
  }
});

// Close modal
function closeModal() {
  backdrop.classList.add('hidden');
  gradingAssignmentId = null;
  inputMarks.value = '';
  textareaFeedback.value = '';
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-cancel').addEventListener('click', closeModal);

// Click on backdrop closes modal
backdrop.addEventListener('click', e => {
  if (e.target === backdrop) closeModal();
});

// Save Grade
btnSaveGrade.addEventListener('click', () => {
  if (!gradingAssignmentId) return;

  const marks = parseFloat(inputMarks.value);
  const feedback = textareaFeedback.value.trim();
  const asgn = ASSIGNMENTS.find(a => a.id === gradingAssignmentId);

  if (!asgn) return;

  // Validation
  const max = asgn.maxMarks || 100;
  if (isNaN(marks) || marks < 0 || marks > max) {
    showToast(`Please enter a valid mark between 0 and ${max}.`, 'error');
    inputMarks.focus();
    return;
  }

  // Update record
  asgn.status = 'graded';
  asgn.marks = marks;
  asgn.feedback = feedback;

  saveAssignments(ASSIGNMENTS);
  showToast(`Grade saved successfully for ${asgn.studentName}!`, 'success');
  closeModal();
  refreshAll();
});

// ─── Assignment Creation Form ────────────────────────────────────
const createForm = document.getElementById('create-form');

if (createForm) {
  createForm.addEventListener('submit', e => {
    e.preventDefault();

    const title = document.getElementById('ca-title').value.trim();
    const courseOption = document.getElementById('ca-course').value;
    const dueDate = document.getElementById('ca-due').value;
    const maxMarks = parseInt(document.getElementById('ca-marks').value) || 100;
    const desc = document.getElementById('ca-desc').value.trim();

    if (!title || !courseOption || !dueDate) {
      showToast('Please fill out all required fields (Title, Course, Due Date).', 'error');
      return;
    }

    // Extract course code, e.g. "CS301 – Data Structures" -> "CS301"
    const courseCode = courseOption.split(' ')[0].trim();

    // Find course professor dynamically
    const coursesList = getCourses();
    const courseObj = coursesList.find(c => c.code === courseCode);
    const professorName = courseObj ? courseObj.professor : SESSION_NAME;

    // Create a new assignment object for Rohan Mehta
    const newAsgn = {
      id: 'a' + (Date.now()),
      name: title,
      course: courseCode,
      professor: professorName,
      due: dueDate,
      status: 'pending',
      submittedAt: null,
      submittedFile: null,
      notes: null,
      marks: null,
      feedback: null,
      studentName: 'Rohan Mehta',
      studentId: 'CS2024-1042',
      maxMarks: maxMarks,
      description: desc
    };

    ASSIGNMENTS = getAssignments();
    ASSIGNMENTS.push(newAsgn);
    saveAssignments(ASSIGNMENTS);

    showToast('Assignment created successfully!', 'success');
    createForm.reset();
    
    // Add row to assignments section table
    refreshAll();
    
    // Also redirect professor to submissions or keep them on page
    // Let's reload table row list
    setTimeout(() => {
      // Find the assignments table inside section-assignments and append the new assignment row
      renderAssignmentsListTable();
    }, 100);
  });
}

// Render the assignments list table inside Manage Assignments section
function renderAssignmentsListTable() {
  const table = document.querySelector('#section-assignments .data-table');
  if (!table) return;

  const tbody = table.querySelector('tbody');
  if (!tbody) return;

  // Let's filter unique assignment definitions by Course & Name
  const uniqueDefsMap = {};
  
  ASSIGNMENTS.forEach(a => {
    const key = `${a.course}-${a.name}`;
    if (!uniqueDefsMap[key]) {
      uniqueDefsMap[key] = {
        name: a.name,
        course: a.course,
        due: a.due,
        status: isDueStatus(a.due) ? 'Closed' : 'Active',
        total: 0,
        submitted: 0
      };
    }
    uniqueDefsMap[key].total++;
    if (a.status === 'submitted' || a.status === 'graded') {
      uniqueDefsMap[key].submitted++;
    }
  });

  const list = Object.values(uniqueDefsMap);

  tbody.innerHTML = list.map(item => {
    const badgeClass = item.status === 'Closed' ? 'graded' : 'pending';
    // Format submission ratio
    // If it's the student view, the total registered is 42 or 38. Let's multiply to match original numbers:
    const mockTotal = item.course === 'CS301' ? 42 : (item.course === 'CS302' ? 38 : (item.course === 'CS401' ? 30 : 14));
    // Let's mock submitted count accordingly: if Rohan submitted -> add some base count
    const baseSubmitted = Math.floor(mockTotal * 0.7);
    const submittedCount = item.submitted > 0 ? baseSubmitted + item.submitted : baseSubmitted;
    
    return `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td>${item.course}</td>
        <td>${formatDate(item.due)}</td>
        <td>${submittedCount} / ${mockTotal}</td>
        <td><span class="status-badge status-badge--${badgeClass}">${item.status}</span></td>
      </tr>
    `;
  }).join('');
}

// Override original load list
document.addEventListener('DOMContentLoaded', () => {
  renderAssignmentsListTable();
});

// Helper: Check if date is in the past
function isDueStatus(dateStr) {
  const due = new Date(dateStr);
  const now = new Date();
  return now > due;
}

// ─── Toast Notifications ─────────────────────────────────────────
const toastContainer = document.getElementById('toast-container');

function showToast(message, type = 'info') {
  if (!toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;

  const icons = {
    success: '✓',
    error:   '✕',
    info:    'ℹ',
  };

  toast.innerHTML = `<span style="font-size:1rem; font-weight:700;">${icons[type] || 'ℹ'}</span> ${message}`;
  toastContainer.appendChild(toast);

  // Remove after animation (3 s)
  setTimeout(() => toast.remove(), 3000);
}

// ─── Logout button click ─────────────────────────────────────────
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', e => {
    e.preventDefault();
    sessionStorage.clear();
    window.location.href = 'index.html';
  });
}

// ─── Default initialization ──────────────────────────────────────
navigateTo('dashboard');
