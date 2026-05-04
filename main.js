/* ════════════════════════════════════════
   main.js — Social Media Research Website
════════════════════════════════════════ */

// ── THREE.JS BACKGROUND ──────────────────
(function initThree() {
  const canvas = document.getElementById('bg-c');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 5;

  // Particle system
  const N = 1500;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos[i * 3]     = (Math.random() - 0.5) * 34;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 34;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    const c = Math.random();
    if (c < 0.45) { col[i*3]=0;   col[i*3+1]=1;    col[i*3+2]=0.53; } // green
    else if (c<0.78){ col[i*3]=0; col[i*3+1]=0.83; col[i*3+2]=1;    } // blue
    else            { col[i*3]=0.66;col[i*3+1]=0.33;col[i*3+2]=0.97;} // purple
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pg.setAttribute('color',    new THREE.BufferAttribute(col, 3));
  const pm = new THREE.PointsMaterial({
    size: 0.035, vertexColors: true,
    transparent: true, opacity: 0.5,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const pts = new THREE.Points(pg, pm);
  scene.add(pts);

  // Grid floor
  const gl = [];
  for (let i = -18; i <= 18; i += 2.5) {
    gl.push(-18,-8,i, 18,-8,i, i,-8,-18, i,-8,18);
  }
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(gl), 3));
  scene.add(new THREE.LineSegments(gg,
    new THREE.LineBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.05 })
  ));

  // Floating orbs
  const orbColors = [0x00ff88, 0x00d4ff, 0xa855f7, 0xffd700];
  const orbs = [];
  for (let i = 0; i < 16; i++) {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 12, 12),
      new THREE.MeshBasicMaterial({ color: orbColors[i % 4], transparent: true, opacity: 0.2 })
    );
    m.position.set((Math.random()-0.5)*24, (Math.random()-0.5)*16, (Math.random()-0.5)*12);
    m.userData = {
      ox: m.position.x, oy: m.position.y,
      s: Math.random()*0.5 + 0.2,
      ph: Math.random()*Math.PI*2
    };
    scene.add(m);
    orbs.push(m);
  }

  let mx = 0, my = 0;
  window.addEventListener('mousemove', e => {
    mx = (e.clientX / window.innerWidth  - 0.5) * 2;
    my = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  let t = 0;
  (function anim() {
    requestAnimationFrame(anim);
    t += 0.004;
    pts.rotation.y += 0.00018;
    pts.rotation.x += 0.00007;
    camera.position.x += (mx * 1.3 - camera.position.x) * 0.022;
    camera.position.y += (my * 0.7 - camera.position.y) * 0.022;
    camera.lookAt(scene.position);
    orbs.forEach(o => {
      o.position.y = o.userData.oy + Math.sin(t * o.userData.s + o.userData.ph) * 1.4;
      o.position.x = o.userData.ox + Math.cos(t * o.userData.s * 0.7 + o.userData.ph) * 0.8;
      o.material.opacity = 0.12 + Math.sin(t * 2 + o.userData.ph) * 0.08;
    });
    renderer.render(scene, camera);
  })();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();


// ── GSAP + SCROLLTRIGGER ─────────────────
gsap.registerPlugin(ScrollTrigger);


// ── LOADER ───────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const ld = document.getElementById('loader');
    ld.style.opacity = '0';
    setTimeout(() => { ld.style.display = 'none'; }, 800);

    // Hero entrance
    const heroRevs = document.querySelectorAll('#s-cover .rev');
    heroRevs.forEach((el, i) => {
      setTimeout(() => el.classList.add('on'), 300 + i * 180);
    });
  }, 2100);
});


// ── SCROLL REVEAL ────────────────────────
const revObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseFloat(entry.target.dataset.d || 0);
      setTimeout(() => entry.target.classList.add('on'), delay);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.rev').forEach((el, i) => {
  if (!el.closest('#s-cover')) {
    el.dataset.d = (i % 6) * 90;
    revObs.observe(el);
  }
});


// ── BAR CHART ANIMATION ──────────────────
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bf').forEach(bar => {
        const w = bar.dataset.w;
        if (w) setTimeout(() => { bar.style.width = w + '%'; }, 350);
      });
      barObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.25 });

document.querySelectorAll('.bar-wrap').forEach(c => barObs.observe(c));


// ── COUNTER ANIMATION ────────────────────
const cntObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-n').forEach(el => {
        const tgt = parseFloat(el.dataset.target);
        if (isNaN(tgt)) return;
        const dur = 2000, step = 16;
        const inc = tgt / (dur / step);
        let cur = 0;
        const tm = setInterval(() => {
          cur += inc;
          if (cur >= tgt) { cur = tgt; clearInterval(tm); }
          el.textContent = Number.isInteger(tgt) ? Math.floor(cur) : cur.toFixed(1);
        }, step);
      });
      cntObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.stats-row').forEach(g => cntObs.observe(g));


// ── NAVIGATION PROGRESS ──────────────────
window.addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  const pct = Math.round((window.scrollY / h) * 100);
  const fill = document.getElementById('nFill');
  const pctEl = document.getElementById('nPct');
  if (fill) fill.style.width = pct + '%';
  if (pctEl) pctEl.textContent = pct + '%';
});


// ── CUSTOM CURSOR ────────────────────────
const cur  = document.getElementById('cur');
const curR = document.getElementById('curR');
let cx = 0, cy = 0, rx = 0, ry = 0;

window.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });

(function moveCur() {
  cur.style.left  = cx + 'px';
  cur.style.top   = cy + 'px';
  rx += (cx - rx) * 0.1;
  ry += (cy - ry) * 0.1;
  curR.style.left = rx + 'px';
  curR.style.top  = ry + 'px';
  requestAnimationFrame(moveCur);
})();

const hoverEls = 'a, button, .ef-card, .rec-item, .tool-card, .oc-item, .toc-item, .glos-item, .ref-item, .pg-item, .method-item, .hyp-item';
document.querySelectorAll(hoverEls).forEach(el => {
  el.addEventListener('mouseenter', () => {
    cur.style.width = '22px'; cur.style.height = '22px';
    curR.style.width = '62px'; curR.style.height = '62px';
  });
  el.addEventListener('mouseleave', () => {
    cur.style.width = '14px'; cur.style.height = '14px';
    curR.style.width = '44px'; curR.style.height = '44px';
  });
});


// ── PARALLAX ORBS ON SECTION HOVER ───────
document.querySelectorAll('section').forEach(sec => {
  sec.addEventListener('mousemove', e => {
    const r  = sec.getBoundingClientRect();
    const rx2 = (e.clientX - r.left) / r.width  - 0.5;
    const ry2 = (e.clientY - r.top)  / r.height - 0.5;
    const orb = sec.querySelector('.orb');
    if (orb) {
      orb.style.transform = `translate(${rx2 * 32}px, ${ry2 * 32}px)`;
      orb.style.transition = 'transform 0.4s ease';
    }
  });
});


// ── MOBILE MENU TOGGLE ───────────────────
function toggleMenu() {
  const links = document.getElementById('navLinks');
  if (links) links.classList.toggle('open');
}

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    const links = document.getElementById('navLinks');
    if (links) links.classList.remove('open');
  });
});


// ── ACTIVE NAV LINK ──────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const activeObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) {
        active.classList.add('active');
        active.style.borderColor = 'var(--green)';
        active.style.color = 'var(--green)';
      }
      navLinks.forEach(a => {
        if (!a.classList.contains('active')) {
          a.style.borderColor = '';
          a.style.color = '';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeObs.observe(s));


// ── SECTION BG GLOW ──────────────────────
const bgColors = {
  's-cover':      'rgba(0,212,255,.07)',
  's-toc':        'rgba(255,215,0,.04)',
  's-intro':      'rgba(255,215,0,.05)',
  's-problem':    'rgba(255,68,102,.04)',
  's-method':     'rgba(168,85,247,.05)',
  's-theory':     'rgba(0,212,255,.06)',
  's-positive':   'rgba(0,255,136,.05)',
  's-negative':   'rgba(255,68,102,.06)',
  's-results':    'rgba(0,212,255,.05)',
  's-recommend':  'rgba(0,255,136,.05)',
  's-conclusion': 'rgba(0,212,255,.06)',
  's-glossary':   'rgba(255,215,0,.04)',
  's-refs':       'rgba(0,212,255,.04)',
  's-outro':      'rgba(0,255,136,.08)',
};
Object.entries(bgColors).forEach(([id, color]) => {
  const el = document.getElementById(id);
  if (el) el.style.background = `radial-gradient(ellipse at 50% 50%, ${color}, transparent 70%)`;
});
