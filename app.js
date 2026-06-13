/* ─── NAV SCROLL ────────────────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── BURGER MENU ───────────────────────────────────────────────── */
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav__links');
const navActions = document.querySelector('.nav__actions');
burger.addEventListener('click', () => {
  const open = navLinks.style.display === 'flex';
  navLinks.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:absolute;top:72px;left:0;right:0;background:rgba(5,8,16,.97);padding:1.5rem 2rem;gap:1rem;border-bottom:1px solid rgba(255,106,0,.15)';
  navActions.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:absolute;top:calc(72px + 180px);left:0;right:0;background:rgba(5,8,16,.97);padding:0 2rem 1.5rem;gap:.75rem';
});

/* ─── PARTICLES ─────────────────────────────────────────────────── */
function spawnParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 3 + 1;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      bottom:${Math.random() * 40}%;
      animation-duration:${3 + Math.random() * 5}s;
      animation-delay:${Math.random() * 4}s;
    `;
    container.appendChild(p);
  }
}
spawnParticles();

/* ─── COUNTER ANIMATION ─────────────────────────────────────────── */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(el => {
    const target = parseFloat(el.dataset.target);
    const isDecimal = target % 1 !== 0;
    const duration = 2000;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

/* ─── INTERSECTION OBSERVER ─────────────────────────────────────── */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const statsSection = document.querySelector('.stats');
let countersDone = false;
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersDone) {
    countersDone = true;
    animateCounters();
  }
}, { threshold: 0.3 });
if (statsSection) statsObserver.observe(statsSection);

/* ─── REVEAL CLASSES ON SECTIONS ───────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const targets = [
    '.fleet-card', '.svc-card', '.testi-card', '.process-step',
    '.about__content', '.fleet__header'
  ];
  targets.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      if (i < 4) el.classList.add(`reveal-delay-${i + 1}`);
      io.observe(el);
    });
  });
});

/* ─── NEWSLETTER SUBSCRIBE ──────────────────────────────────────── */
function handleSubscribe(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const input = e.target.querySelector('input');
  btn.textContent = 'Subscribed!';
  btn.style.background = '#22c55e';
  input.value = '';
  setTimeout(() => {
    btn.innerHTML = 'Subscribe <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
    btn.style.background = '';
  }, 3000);
}

/* ─── SMOOTH ANCHOR SCROLL ──────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── WHEEL ROTATION ANIMATION ──────────────────────────────────── */
const truckWheels = document.querySelectorAll('.truck-svg circle');
let angle = 0;
function spinWheels() {
  angle += 2;
  truckWheels.forEach(c => {
    const r = parseFloat(c.getAttribute('r') || '0');
    if (r >= 18 && r <= 32) {
      const cx = parseFloat(c.getAttribute('cx'));
      const cy = parseFloat(c.getAttribute('cy'));
      c.setAttribute('transform', `rotate(${angle}, ${cx}, ${cy})`);
    }
  });
  requestAnimationFrame(spinWheels);
}
spinWheels();
