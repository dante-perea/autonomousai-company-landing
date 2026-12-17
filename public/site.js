// The Autonomous AI Company — motion layer.
// Plain DOM + IntersectionObserver. No animation libraries.
const root = document.documentElement;
root.classList.remove('no-js');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const isReduced = () => reduced.matches;
if (isReduced()) root.classList.add('rm');

/* ---------- theme (light default, data-theme attribute) ---------- */
const THEME_KEY = 'taic-theme';
function setTheme(theme, animate) {
  if (animate && !isReduced()) {
    root.classList.add('theme-anim');
    window.setTimeout(() => root.classList.remove('theme-anim'), 700);
  }
  root.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0B0B0B' : '#FFFFFF');
  document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
    b.setAttribute('aria-pressed', String(theme === 'dark'));
    b.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  });
}
let saved = 'light';
try { saved = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; } catch {}
setTheme(saved, false);
document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next, true);
    try { localStorage.setItem(THEME_KEY, next); } catch {}
  });
});

/* ---------- split-word headlines ---------- */
function splitWords(el) {
  if (el.dataset.splitDone) return;
  el.dataset.splitDone = '1';
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = child.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
          const w = document.createElement('span');
          w.className = 'w';
          w.style.setProperty('--i', String(i++));
          w.textContent = p;
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && !child.classList.contains('w')) {
        walk(child);
      }
    });
  };
  if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  walk(el);
  el.querySelectorAll('.w').forEach((w) => w.setAttribute('aria-hidden', 'true'));
}
document.querySelectorAll('.split').forEach(splitWords);

/* ---------- counters ---------- */
function runCounter(el) {
  const to = Number(el.dataset.count);
  const from = Number(el.dataset.from ?? 0);
  const pad = el.dataset.pad ? Number(el.dataset.pad) : 0;
  const fmt = (n) => String(Math.round(n)).padStart(pad, '0');
  if (isReduced()) { el.textContent = fmt(to); return; }
  const dur = 1400 + Math.abs(to - from) * 40;
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - k, 4);
    el.textContent = fmt(from + (to - from) * e);
    if (k < 1) requestAnimationFrame(step);
  };
  el.textContent = fmt(from);
  requestAnimationFrame(step);
}

/* ---------- scroll reveals ---------- */
const targets = document.querySelectorAll('.reveal, .split, .mode, .loop, [data-count]');
if (isReduced() || !('IntersectionObserver' in window)) {
  targets.forEach((el) => { el.classList.add('in'); if (el.dataset.count) runCounter(el); });
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('in');
      if (el.dataset.count !== undefined && !el.dataset.counted) { el.dataset.counted = '1'; runCounter(el); }
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  targets.forEach((el) => io.observe(el));
  // hero headline plays on load
  requestAnimationFrame(() => document.querySelectorAll('.hero .split, .paper-hero .split').forEach((el) => el.classList.add('in')));
}

/* ---------- magnetic CTAs ---------- */
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (finePointer && !isReduced()) {
  document.querySelectorAll('.magnetic').forEach((el) => {
    const strength = Number(el.dataset.strength || 0.28);
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  /* grid shimmer follows the pointer */
  document.querySelectorAll('.grid-bg').forEach((sec) => {
    let raf = 0;
    sec.addEventListener('pointermove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = sec.getBoundingClientRect();
        sec.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        sec.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    });
  });
}

/* ---------- nav hides on scroll down, returns on scroll up ---------- */
const nav = document.querySelector('.nav');
if (nav) {
  let lastY = window.scrollY;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const down = y > lastY && y > 240;
      nav.classList.toggle('is-hidden', down && !nav.contains(document.activeElement));
      lastY = y;
      ticking = false;
    });
  }, { passive: true });
}

/* ---------- hero loop figure: step through the value loop ---------- */
const fig = document.querySelector('[data-loopfig]');
if (fig) {
  const nodes = [...fig.querySelectorAll('.node')];
  const label = fig.querySelector('[data-loop-label]');
  let k = 0;
  const tick = () => {
    nodes.forEach((n, i) => n.classList.toggle('on', i === k));
    if (label && nodes[k]) label.textContent = nodes[k].dataset.name;
    k = (k + 1) % nodes.length;
  };
  tick();
  if (!isReduced()) {
    let timer = window.setInterval(tick, 1500);
    document.addEventListener('visibilitychange', () => {
      window.clearInterval(timer);
      if (!document.hidden) timer = window.setInterval(tick, 1500);
    });
  }
}
