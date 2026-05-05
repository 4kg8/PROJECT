/* =======================================
   SOCIAL MEDIA RESEARCH - MAIN JS
   Three.js 3D + GSAP-like Scroll Animations
======================================= */

'use strict';

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) { loader.classList.add('hidden'); }
    initAll();
  }, 2200);
});

function initAll() {
  initProgressBar();
  initRevealObserver();
  initCounters();
  initParticles();
  initThreeJS();
  initParallaxPhone();
  initImpactBars();
  initChartBars();
  initGlitch();
  initScrollNav();
  init3DCards();
}

/* =======================================
   PROGRESS BAR
======================================= */
function initProgressBar() {
  const bar = document.getElementById('progressBar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (scrollTop / docHeight) * 100;
    bar.style.width = pct + '%';
  });
}

/* =======================================
   SCROLL NAV HIGHLIGHT
======================================= */
function initScrollNav() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.style.background = 'rgba(2,8,22,0.97)';
      navbar.style.boxShadow = '0 2px 40px rgba(0,0,0,0.5)';
    } else {
      navbar.style.background = 'rgba(2,8,22,0.85)';
      navbar.style.boxShadow = 'none';
    }
  });
}

/* =======================================
   REVEAL ON SCROLL (IntersectionObserver)
======================================= */
function initRevealObserver() {
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger based on index among siblings
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = (idx * 0.1) + 's';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  items.forEach(el => observer.observe(el));
}

/* =======================================
   ANIMATED COUNTERS
======================================= */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const isDecimal = target % 1 !== 0;
  const duration = 2000;
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = target * ease;
    el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = isDecimal ? target.toFixed(1) : target;
  }
  requestAnimationFrame(tick);
}

/* =======================================
   IMPACT BARS (animate width)
======================================= */
function initImpactBars() {
  const bars = document.querySelectorAll('.impact-fill');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = el.style.getPropertyValue('--w');
        el.style.width = target;
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => obs.observe(b));
}

/* =======================================
   CHART BARS (animate width)
======================================= */
function initChartBars() {
  const bars = document.querySelectorAll('.old-bar, .new-bar');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.style.getPropertyValue('--w') || '100%';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  bars.forEach(b => {
    b.style.width = '0';
    b.style.transition = 'width 1.4s cubic-bezier(0.4,0,0.2,1)';
    obs.observe(b);
  });
}

/* =======================================
   GLITCH EFFECT
======================================= */
function initGlitch() {
  const el = document.querySelector('.glitch');
  if (!el) return;
  setInterval(() => {
    el.classList.add('glitching');
    setTimeout(() => el.classList.remove('glitching'), 200);
  }, 4000);
}

/* =======================================
   FLOATING PARTICLES
======================================= */
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 3 + 1;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 10;
    const colors = ['#00FF88', '#00BFFF', '#00FFFF', '#FFD700'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      background: ${color};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      box-shadow: 0 0 ${size * 4}px ${color};
    `;
    container.appendChild(p);
  }
}

/* =======================================
   PARALLAX PHONE
======================================= */
function initParallaxPhone() {
  const phone = document.getElementById('phone3d');
  if (!phone) return;
  window.addEventListener('mousemove', (e) => {
    const mx = (e.clientX / window.innerWidth - 0.5) * 20;
    const my = (e.clientY / window.innerHeight - 0.5) * 15;
    phone.style.transform = `perspective(1000px) rotateY(${mx}deg) rotateX(${-my}deg)`;
  });
}

/* =======================================
   3D HOVER CARDS
======================================= */
function init3DCards() {
  const cards = document.querySelectorAll('.obj-card, .pos-card, .future-card, .def-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
      card.style.transform = `perspective(600px) rotateY(${x}deg) rotateX(${y}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
    });
  });
}

/* =======================================
   THREE.JS 3D BACKGROUND SCENE
======================================= */
function initThreeJS() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 0, 30);

  // ---- LIGHTS ----
  const ambientLight = new THREE.AmbientLight(0x001122, 2);
  scene.add(ambientLight);

  const greenLight = new THREE.PointLight(0x00FF88, 2, 60);
  greenLight.position.set(-15, 15, 10);
  scene.add(greenLight);

  const blueLight = new THREE.PointLight(0x0088FF, 1.5, 60);
  blueLight.position.set(15, -10, 10);
  scene.add(blueLight);

  const purpleLight = new THREE.PointLight(0x8800FF, 1, 40);
  purpleLight.position.set(0, -20, 5);
  scene.add(purpleLight);

  // ---- GRID / NETWORK NODES ----
  const nodeGroup = new THREE.Group();
  scene.add(nodeGroup);

  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0x00FF88,
    emissive: 0x003322,
    roughness: 0.3,
    metalness: 0.8
  });

  const nodes = [];
  for (let i = 0; i < 60; i++) {
    const geo = new THREE.SphereGeometry(Math.random() * 0.25 + 0.08, 8, 8);
    const mat = nodeMat.clone();
    const colors = [0x00FF88, 0x0088FF, 0x00FFFF, 0xFFD700, 0xFF4488];
    mat.color.setHex(colors[Math.floor(Math.random() * colors.length)]);
    mat.emissive.setHex(colors[Math.floor(Math.random() * colors.length)]);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 70,
      (Math.random() - 0.5) * 50,
      (Math.random() - 0.5) * 20
    );
    mesh.userData = {
      origX: mesh.position.x,
      origY: mesh.position.y,
      origZ: mesh.position.z,
      speed: Math.random() * 0.5 + 0.2,
      phase: Math.random() * Math.PI * 2
    };
    nodeGroup.add(mesh);
    nodes.push(mesh);
  }

  // ---- CONNECTION LINES ----
  const lineMat = new THREE.LineBasicMaterial({ color: 0x00FF88, transparent: true, opacity: 0.07 });
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dist = nodes[i].position.distanceTo(nodes[j].position);
      if (dist < 15) {
        const points = [nodes[i].position, nodes[j].position];
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        const line = new THREE.Line(geo, lineMat.clone());
        line.material.opacity = 0.04 + (1 - dist / 15) * 0.08;
        scene.add(line);
      }
    }
  }

  // ---- FLOATING DATA CUBES ----
  const cubeGroup = new THREE.Group();
  scene.add(cubeGroup);
  const cubes = [];
  const cubeMat = new THREE.MeshStandardMaterial({
    color: 0x0033AA,
    emissive: 0x001144,
    roughness: 0.2,
    metalness: 0.9,
    transparent: true,
    opacity: 0.6,
    wireframe: false
  });

  for (let i = 0; i < 18; i++) {
    const size = Math.random() * 1.2 + 0.3;
    let geo;
    const type = i % 4;
    if (type === 0) geo = new THREE.BoxGeometry(size, size, size);
    else if (type === 1) geo = new THREE.TetrahedronGeometry(size * 0.8);
    else if (type === 2) geo = new THREE.OctahedronGeometry(size * 0.7);
    else geo = new THREE.IcosahedronGeometry(size * 0.6);

    const mat = cubeMat.clone();
    const cubeColors = [0x0055FF, 0x00AAFF, 0x00FF88, 0xFF4488, 0xFFAA00];
    mat.color.setHex(cubeColors[i % cubeColors.length]);
    mat.emissive.setHex(cubeColors[i % cubeColors.length]);
    mat.emissiveIntensity = 0.15;

    const cube = new THREE.Mesh(geo, mat);
    cube.position.set(
      (Math.random() - 0.5) * 60,
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 15
    );
    cube.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    cube.userData = {
      rotX: (Math.random() - 0.5) * 0.012,
      rotY: (Math.random() - 0.5) * 0.015,
      rotZ: (Math.random() - 0.5) * 0.008,
      floatSpeed: Math.random() * 0.3 + 0.15,
      floatPhase: Math.random() * Math.PI * 2,
      origY: cube.position.y
    };
    cubeGroup.add(cube);
    cubes.push(cube);
  }

  // ---- WIREFRAME SPHERE (globe) ----
  const globeGeo = new THREE.SphereGeometry(8, 24, 24);
  const globeMat = new THREE.MeshBasicMaterial({
    color: 0x00FF88,
    wireframe: true,
    transparent: true,
    opacity: 0.04
  });
  const globe = new THREE.Mesh(globeGeo, globeMat);
  globe.position.set(18, -5, -5);
  scene.add(globe);

  // ---- TORUS RINGS ----
  const rings = [];
  const ringConfigs = [
    { radius: 6, tube: 0.04, color: 0x00FF88, pos: [-20, 8, -8], rot: [0.5, 0, 0.3] },
    { radius: 4, tube: 0.03, color: 0x0088FF, pos: [22, -10, -5], rot: [0.8, 0.5, 0] },
    { radius: 9, tube: 0.05, color: 0xFF4488, pos: [0, 15, -10], rot: [1.2, 0.2, 0.5] },
  ];
  ringConfigs.forEach(cfg => {
    const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 60);
    const mat = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.2 });
    const torus = new THREE.Mesh(geo, mat);
    torus.position.set(...cfg.pos);
    torus.rotation.set(...cfg.rot);
    torus.userData = { rotSpeed: (Math.random() - 0.5) * 0.005 };
    scene.add(torus);
    rings.push(torus);
  });

  // ---- GLOWING PARTICLES (Point Cloud) ----
  const pCount = 300;
  const pPositions = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPositions[i * 3] = (Math.random() - 0.5) * 100;
    pPositions[i * 3 + 1] = (Math.random() - 0.5) * 80;
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 40;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x00FF88, size: 0.12, transparent: true, opacity: 0.5,
    sizeAttenuation: true
  });
  const pointCloud = new THREE.Points(pGeo, pMat);
  scene.add(pointCloud);

  // ---- MOUSE INTERACTION ----
  let mouseX = 0, mouseY = 0;
  let targetX = 0, targetY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // ---- RESIZE ----
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ---- SCROLL TRACKING ----
  let scrollY = 0;
  window.addEventListener('scroll', () => { scrollY = window.scrollY; });

  // ---- ANIMATION LOOP ----
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Smooth mouse follow
    targetX += (mouseX - targetX) * 0.04;
    targetY += (mouseY - targetY) * 0.04;

    // Camera gentle drift
    camera.position.x += (targetX * 3 - camera.position.x) * 0.03;
    camera.position.y += (-targetY * 2 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);

    // Scroll camera Z shift
    const scrollFactor = scrollY / (document.body.scrollHeight - window.innerHeight);
    camera.position.z = 30 - scrollFactor * 8;

    // Animate nodes
    nodes.forEach(n => {
      n.position.y = n.userData.origY + Math.sin(t * n.userData.speed + n.userData.phase) * 1.5;
      n.position.x = n.userData.origX + Math.cos(t * n.userData.speed * 0.7 + n.userData.phase) * 0.8;
      n.scale.setScalar(0.9 + Math.sin(t * n.userData.speed * 2) * 0.15);
    });

    // Animate cubes
    cubes.forEach(c => {
      c.rotation.x += c.userData.rotX;
      c.rotation.y += c.userData.rotY;
      c.rotation.z += c.userData.rotZ;
      c.position.y = c.userData.origY + Math.sin(t * c.userData.floatSpeed + c.userData.floatPhase) * 1.5;
    });

    // Animate rings
    rings.forEach(r => {
      r.rotation.z += r.userData.rotSpeed;
      r.rotation.x += r.userData.rotSpeed * 0.5;
    });

    // Globe rotation
    globe.rotation.y += 0.002;
    globe.rotation.x += 0.0005;

    // Node group slow rotation
    nodeGroup.rotation.y += 0.0008;

    // Cube group drift
    cubeGroup.rotation.y += 0.0004;

    // Point cloud rotation
    pointCloud.rotation.y += 0.0003;
    pointCloud.rotation.x += 0.0001;

    // Green light pulsing
    greenLight.intensity = 2 + Math.sin(t * 1.5) * 0.8;
    blueLight.intensity = 1.5 + Math.cos(t * 1.2) * 0.5;

    renderer.render(scene, camera);
  }
  animate();
}

/* =======================================
   GLITCH CSS INJECTION
======================================= */
const glitchStyle = document.createElement('style');
glitchStyle.textContent = `
.glitch { position: relative; }
.glitch::before, .glitch::after {
  content: attr(data-text);
  position: absolute;
  top: 0; left: 0;
  width: 100%;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
  pointer-events: none;
}
.glitch.glitching::before {
  color: #00FF88;
  clip-path: polygon(0 20%, 100% 20%, 100% 40%, 0 40%);
  transform: translateX(-4px);
  opacity: 0.7;
}
.glitch.glitching::after {
  color: #0088FF;
  clip-path: polygon(0 60%, 100% 60%, 100% 80%, 0 80%);
  transform: translateX(4px);
  opacity: 0.7;
}
`;
document.head.appendChild(glitchStyle);
