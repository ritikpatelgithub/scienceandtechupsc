/* ============================================================
   UPSC Science & Technology Portal — Shared JavaScript
   ============================================================ */

'use strict';

/* ── Theme ── */
const THEME_KEY = 'scitech_theme';

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  document.querySelectorAll('.theme-icon').forEach(el => {
    el.className = `fa-solid ${dark ? 'fa-sun' : 'fa-moon'} theme-icon`;
  });
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved ? saved === 'dark' : prefersDark);
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  document.querySelectorAll('.theme-icon').forEach(el => {
    el.className = `fa-solid ${isDark ? 'fa-sun' : 'fa-moon'} theme-icon`;
  });
}

/* ── Navbar ── */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Active link
  const links = document.querySelectorAll('.nav-links a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Mobile menu
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const icon = hamburger.querySelector('i');
      icon.className = mobileMenu.classList.contains('open') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => { mobileMenu.classList.remove('open'); });
    });
  }
}

/* ── Search ── */
const SEARCH_INDEX = [
  { title: 'Space Technology — ISRO Missions', url: 'space.html', tags: 'isro chandrayaan mangalyaan gaganyaan satellite' },
  { title: 'Space Technology — Launch Vehicles', url: 'space.html', tags: 'pslv gslv lvm3 rocket launch' },
  { title: 'Biotechnology — DNA & RNA', url: 'biotech.html', tags: 'dna rna gene genetics heredity' },
  { title: 'Biotechnology — CRISPR', url: 'biotech.html', tags: 'crispr cas9 gene editing genetic engineering' },
  { title: 'Biotechnology — Vaccines', url: 'biotech.html', tags: 'vaccine mrna covid immunization' },
  { title: 'IT — Artificial Intelligence', url: 'it.html', tags: 'ai artificial intelligence machine learning deep learning neural network' },
  { title: 'IT — Blockchain & Cybersecurity', url: 'it.html', tags: 'blockchain bitcoin cyber security encryption' },
  { title: 'Defence Technology — Missiles', url: 'defence.html', tags: 'agni brahmos prithvi missile drdo' },
  { title: 'Defence Technology — Nuclear', url: 'defence.html', tags: 'nuclear bomb reactor fission fusion' },
  { title: 'Energy Technology — Renewable', url: 'energy.html', tags: 'solar wind hydro renewable green energy' },
  { title: 'Energy Technology — Hydrogen', url: 'energy.html', tags: 'hydrogen fuel cell green hydrogen' },
  { title: 'Nanotechnology — Basics', url: 'nano.html', tags: 'nano nanomaterial nanoparticle graphene' },
  { title: 'Health & Medicine — mRNA Vaccines', url: 'health.html', tags: 'mrna vaccine covid health medicine' },
  { title: 'Environmental Technology — Clean Tech', url: 'environment.html', tags: 'clean tech pollution waste management sustainable' },
  { title: 'Robotics & Automation', url: 'robotics.html', tags: 'robot automation humanoid cobot industry' },
  { title: 'Basics of Science — Physics', url: 'basics.html', tags: 'physics force motion energy thermodynamics' },
  { title: 'Basics of Science — Chemistry', url: 'basics.html', tags: 'chemistry atom molecule element periodic table' },
  { title: 'Basics of Science — Biology', url: 'basics.html', tags: 'biology cell organism evolution photosynthesis' },
  { title: 'Current S&T — Government Initiatives', url: 'current.html', tags: 'digital india make in india startup policy' },
  { title: 'Quiz — Science & Technology MCQs', url: 'quiz.html', tags: 'quiz mcq question answer upsc prelims' },
];

function initSearch() {
  const overlay = document.getElementById('search-overlay');
  const input = document.getElementById('search-input');
  const resultsEl = document.getElementById('search-results');
  const triggers = document.querySelectorAll('.search-trigger');
  const closeBtns = document.querySelectorAll('.search-close');

  if (!overlay || !input) return;

  triggers.forEach(t => t.addEventListener('click', (e) => {
    e.preventDefault();
    overlay.classList.add('open');
    input.focus();
  }));

  closeBtns.forEach(b => b.addEventListener('click', () => overlay.classList.remove('open')));

  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('open'); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') overlay.classList.remove('open');
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); overlay.classList.add('open'); input.focus(); }
  });

  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    if (!q) { resultsEl.innerHTML = ''; return; }
    const matches = SEARCH_INDEX.filter(item =>
      item.title.toLowerCase().includes(q) || item.tags.includes(q)
    ).slice(0, 8);
    resultsEl.innerHTML = matches.length
      ? matches.map(item => `
          <div class="search-result-item" onclick="location.href='${item.url}'">
            <i class="fa-solid fa-arrow-right" style="color:var(--accent-light)"></i>
            <span>${item.title}</span>
          </div>`).join('')
      : `<p style="text-align:center;padding:1rem;color:var(--text-muted)">No results found.</p>`;
  });
}

/* ── Bookmarks ── */
const BM_KEY = 'scitech_bookmarks';

function getBookmarks() {
  try { return JSON.parse(localStorage.getItem(BM_KEY)) || []; } catch { return []; }
}

function saveBookmarks(bms) {
  localStorage.setItem(BM_KEY, JSON.stringify(bms));
}

function toggleBookmark(id, title, url) {
  let bms = getBookmarks();
  const idx = bms.findIndex(b => b.id === id);
  if (idx >= 0) {
    bms.splice(idx, 1);
    showToast('Bookmark removed', 'warning');
  } else {
    bms.push({ id, title, url, date: Date.now() });
    showToast('Bookmarked!', 'success');
  }
  saveBookmarks(bms);
  document.querySelectorAll(`[data-bm="${id}"]`).forEach(btn => {
    const icon = btn.querySelector('i');
    if (icon) icon.className = bms.find(b => b.id === id) ? 'fa-solid fa-bookmark' : 'fa-regular fa-bookmark';
  });
}

function initBookmarks() {
  const bms = getBookmarks();
  document.querySelectorAll('[data-bm]').forEach(btn => {
    const id = btn.dataset.bm;
    const icon = btn.querySelector('i');
    if (icon && bms.find(b => b.id === id)) {
      icon.className = 'fa-solid fa-bookmark';
    }
    btn.addEventListener('click', () => {
      const title = btn.dataset.bmTitle || document.title;
      const url = btn.dataset.bmUrl || window.location.href;
      toggleBookmark(id, title, url);
    });
  });
}

/* ── Progress Tracking ── */
const PROGRESS_KEY = 'scitech_progress';

function getProgress() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; } catch { return {}; }
}

function markRead(topicId) {
  const prog = getProgress();
  prog[topicId] = { done: true, date: Date.now() };
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(prog));
  document.querySelectorAll(`[data-topic="${topicId}"]`).forEach(el => el.classList.add('completed'));
  updateProgressUI();
  showToast('Topic marked as read!', 'success');
}

function updateProgressUI() {
  const prog = getProgress();
  const total = document.querySelectorAll('[data-topic]').length;
  const done = Object.keys(prog).filter(k => prog[k].done).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  document.querySelectorAll('.progress-pct').forEach(el => { el.textContent = pct + '%'; });
  document.querySelectorAll('.progress-done').forEach(el => { el.textContent = done; });
  document.querySelectorAll('.progress-total').forEach(el => { el.textContent = total; });
  document.querySelectorAll('.page-progress-fill').forEach(el => { el.style.width = pct + '%'; });
}

/* ── Quiz Engine ── */
let quizState = { questions: [], current: 0, score: 0, answered: false };

function initQuiz(questions) {
  quizState.questions = questions;
  quizState.current = 0;
  quizState.score = 0;
  renderQuestion();
}

function renderQuestion() {
  const container = document.getElementById('quiz-container');
  if (!container || quizState.current >= quizState.questions.length) {
    showQuizResults();
    return;
  }
  const q = quizState.questions[quizState.current];
  quizState.answered = false;
  container.innerHTML = `
    <div class="quiz-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem">
        <span class="badge badge-purple">Q ${quizState.current + 1} / ${quizState.questions.length}</span>
        <span style="font-size:0.85rem;color:var(--text-muted)">Score: ${quizState.score}</span>
      </div>
      <p class="quiz-question">${q.question}</p>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-option" onclick="selectOption(this, ${i}, ${q.correct})">${opt}</button>
        `).join('')}
      </div>
      <div id="quiz-explanation" style="display:none;margin-top:1.25rem" class="info-box note">
        <div class="info-box-title"><i class="fa-solid fa-lightbulb"></i> Explanation</div>
        <p style="font-size:0.9rem">${q.explanation || ''}</p>
      </div>
      <div style="display:flex;gap:0.75rem;margin-top:1.5rem;justify-content:flex-end">
        <button class="btn btn-outline btn-sm" id="quiz-next-btn" onclick="nextQuestion()" style="display:none">
          ${quizState.current < quizState.questions.length - 1 ? 'Next Question' : 'View Results'} <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>`;
}

function selectOption(btn, selected, correct) {
  if (quizState.answered) return;
  quizState.answered = true;
  const options = document.querySelectorAll('.quiz-option');
  options.forEach((o, i) => {
    o.disabled = true;
    if (i === correct) o.classList.add('correct');
    if (i === selected && selected !== correct) o.classList.add('wrong');
  });
  if (selected === correct) quizState.score++;
  document.getElementById('quiz-explanation').style.display = 'block';
  document.getElementById('quiz-next-btn').style.display = 'inline-flex';
}

function nextQuestion() {
  quizState.current++;
  renderQuestion();
}

function showQuizResults() {
  const container = document.getElementById('quiz-container');
  if (!container) return;
  const pct = Math.round((quizState.score / quizState.questions.length) * 100);
  const grade = pct >= 80 ? 'Excellent!' : pct >= 60 ? 'Good Job!' : 'Keep Practicing!';
  container.innerHTML = `
    <div class="quiz-card" style="text-align:center">
      <div style="font-size:3.5rem;margin-bottom:1rem">${pct >= 80 ? '🏆' : pct >= 60 ? '✅' : '📚'}</div>
      <h2 class="gradient-text" style="margin-bottom:0.5rem">${grade}</h2>
      <p style="margin-bottom:2rem">You scored <strong>${quizState.score}</strong> out of <strong>${quizState.questions.length}</strong> (${pct}%)</p>
      <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="initQuiz(quizState.questions)">
          <i class="fa-solid fa-rotate-right"></i> Retry Quiz
        </button>
        <a href="progress.html" class="btn btn-outline">View Progress <i class="fa-solid fa-chart-bar"></i></a>
      </div>
    </div>`;
  // Save score to localStorage
  const scores = JSON.parse(localStorage.getItem('scitech_scores') || '[]');
  scores.push({ score: quizState.score, total: quizState.questions.length, pct, date: Date.now() });
  localStorage.setItem('scitech_scores', JSON.stringify(scores.slice(-20)));
}

/* ── Toast Notifications ── */
function showToast(message, type = 'info') {
  let toast = document.getElementById('toast-container');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-container';
    toast.style.cssText = 'position:fixed;bottom:2rem;right:2rem;z-index:9999;display:flex;flex-direction:column;gap:0.5rem';
    document.body.appendChild(toast);
  }
  const colors = { success: 'var(--success)', warning: 'var(--warning)', error: 'var(--danger)', info: 'var(--accent)' };
  const icons = { success: 'fa-check-circle', warning: 'fa-exclamation-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
  const t = document.createElement('div');
  t.style.cssText = `background:var(--surface-solid);border:1.5px solid ${colors[type]};border-radius:10px;padding:0.85rem 1.25rem;display:flex;align-items:center;gap:0.6rem;font-size:0.88rem;font-weight:500;box-shadow:var(--shadow-md);animation:fadeInUp 0.3s ease;min-width:200px;`;
  t.innerHTML = `<i class="fa-solid ${icons[type]}" style="color:${colors[type]}"></i> ${message}`;
  toast.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.3s'; setTimeout(() => t.remove(), 300); }, 3000);
}

/* ── Scroll Reveal ── */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left').forEach(el => observer.observe(el));
}

/* ── Counter Animation ── */
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target.toLocaleString(); clearInterval(timer); return; }
    el.textContent = Math.floor(start).toLocaleString();
  }, 16);
}

function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
}

/* ── Topic Tabs ── */
function initTopicTabs() {
  document.querySelectorAll('.topic-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const group = tab.dataset.group;
      document.querySelectorAll(`.topic-tab[data-group="${group}"]`).forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.target;
      document.querySelectorAll(`[data-panel-group="${group}"]`).forEach(panel => {
        panel.style.display = panel.dataset.panel === target ? 'block' : 'none';
      });
    });
  });
}

/* ── Mark Complete Buttons ── */
function initMarkComplete() {
  document.querySelectorAll('.mark-complete-btn').forEach(btn => {
    const topicId = btn.dataset.topic;
    const prog = getProgress();
    if (prog[topicId]?.done) {
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Completed';
      btn.classList.add('completed-btn');
      btn.style.background = 'var(--success)';
      btn.style.color = '#fff';
    }
    btn.addEventListener('click', () => {
      markRead(topicId);
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Completed';
      btn.style.background = 'var(--success)';
      btn.style.color = '#fff';
    });
  });
}

/* ── Init All ── */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initSearch();
  initScrollReveal();
  initCounters();
  initBookmarks();
  initTopicTabs();
  initMarkComplete();
  updateProgressUI();

  // Theme toggle buttons
  document.querySelectorAll('.theme-toggle').forEach(btn =>
    btn.addEventListener('click', toggleTheme)
  );
});
