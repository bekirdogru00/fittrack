/**
 * FitTrack — SPA Router & Uygulama Kontrolü
 * Hash-tabanlı navigasyon, view geçişleri ve global yardımcılar.
 */

// ─── Confetti ──────────────────────────────────────────────────────────────
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#6366f1','#8b5cf6','#22c55e','#f59e0b','#ef4444','#38bdf8','#fff'];

  for (let i = 0; i < 120; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: Math.random() * 10 + 4,
      h: Math.random() * 5 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3,
      vy: Math.random() * 4 + 2,
      angle: Math.random() * Math.PI * 2,
      va: (Math.random() - 0.5) * 0.2
    });
  }

  let frames = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.save();
      ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, 1 - frames / 120);
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      p.x += p.vx; p.y += p.vy; p.angle += p.va;
    });
    frames++;
    if (frames < 140) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

// ─── Toast ─────────────────────────────────────────────────────────────────
function showToast(msg, duration = 2200) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.add('hidden'), duration);
}

// ─── PR Celebration ─────────────────────────────────────────────────────────
function showPR(exerciseName, weight, reps) {
  const overlay = document.getElementById('pr-overlay');
  const msg     = document.getElementById('pr-message');
  if (!overlay || !msg) return;
  msg.textContent = `${exerciseName}: ${weight}kg × ${reps} tekrar`;
  overlay.classList.remove('hidden');
  launchConfetti();
}

// ─── View Renderer ──────────────────────────────────────────────────────────
const VIEWS = {
  home:     renderHome,
  history:  renderHistory,
  progress: renderProgress,
  program:  renderProgram,
  workout:  renderWorkout
};

let currentView = null;

function navigate(hash) {
  const view = hash.replace('#', '') || 'home';
  const validView = VIEWS[view] ? view : 'home';

  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.view === validView);
  });

  // Hide bottom nav during workout
  const nav = document.getElementById('bottom-nav');
  if (nav) nav.style.display = (validView === 'workout') ? 'none' : '';

  // Render view
  const container = document.getElementById('view-container');
  if (!container) return;
  container.innerHTML = '';
  const wrapper = document.createElement('div');
  wrapper.className = 'view';
  container.appendChild(wrapper);
  VIEWS[validView](wrapper);

  currentView = validView;
  window.scrollTo(0, 0);
}

// ─── Router ─────────────────────────────────────────────────────────────────
window.addEventListener('hashchange', () => navigate(location.hash));

// ─── Init ───────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Program versiyonu kontrolü — yeni DEFAULT_PROGRAM adı değiştiyse güncelle
  const stored = DB.getProgram();
  if (!stored || stored.name !== DEFAULT_PROGRAM.name) {
    DB.setProgram(JSON.parse(JSON.stringify(DEFAULT_PROGRAM)));
  }

  // If there's an active session, redirect to workout
  const active = DB.getActiveSession();
  if (active) {
    navigate('#workout');
  } else {
    navigate(location.hash || '#home');
  }
});

// Global expose for views
window.navigate = navigate;
window.showToast = showToast;
window.showPR = showPR;
window.launchConfetti = launchConfetti;
