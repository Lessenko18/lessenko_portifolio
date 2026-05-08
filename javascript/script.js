// ===== ANO NO FOOTER =====
const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

// ===== TOPBAR SCROLL =====
const topbar = document.getElementById('topbar');
window.addEventListener('scroll', () => {
  topbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// ===== MENU MOBILE =====
const menuToggle = document.getElementById('menuToggle');
const mainMenu   = document.getElementById('mainMenu');
menuToggle?.addEventListener('click', () => {
  mainMenu.classList.toggle('open');
  const isOpen = mainMenu.classList.contains('open');
  menuToggle.innerHTML = isOpen
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// ===== ACTIVE MENU ITEM =====
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach(item => {
  item.addEventListener('click', () => {
    menuItems.forEach(l => l.classList.remove('active'));
    item.classList.add('active');
    mainMenu.classList.remove('open');
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// ===== ACTIVE ITEM ON SCROLL =====
const sections = document.querySelectorAll('section[id], div[id]');
const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      menuItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => observerNav.observe(s));

// ===== REVEAL ON SCROLL =====
const reveals = document.querySelectorAll('.project-card, .cert-card, .skill-pill, .soft-skill-item, .about-layout, .contact-layout, .section-header');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => {
  el.classList.add('reveal');
  revealObs.observe(el);
});

// ===== ANIMATE SKILL BARS =====
const skillFills = document.querySelectorAll('.skill-fill');
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      barObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
skillFills.forEach(el => barObs.observe(el));

// ===== ELECTRIC BORDER =====
function initElectricBorder(el) {
  const color = getComputedStyle(el).getPropertyValue('--electric-border-color').trim() || '#5227FF';
  const speed = 1, chaos = 0.06, borderRadius = 16, borderOffset = 20, displacement = 10;

  const canvasContainer = document.createElement('div');
  canvasContainer.className = 'eb-canvas-container';
  const canvas = document.createElement('canvas');
  canvas.className = 'eb-canvas';
  canvasContainer.appendChild(canvas);

  const layers = document.createElement('div');
  layers.className = 'eb-layers';
  layers.innerHTML = '<div class="eb-glow-1"></div><div class="eb-glow-2"></div><div class="eb-background-glow"></div>';

  el.insertBefore(layers, el.firstChild);
  el.insertBefore(canvasContainer, el.firstChild);

  const ctx = canvas.getContext('2d');
  let time = 0, lastFrame = 0, animId;
  let cw, ch;

  function rand(x) { return ((Math.sin(x * 12.9898) * 43758.5453) % 1 + 1) % 1; }

  function noise2D(x, y) {
    const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
    const a = rand(i + j * 57), b = rand(i + 1 + j * 57);
    const c = rand(i + (j + 1) * 57), d = rand(i + 1 + (j + 1) * 57);
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    return a*(1-ux)*(1-uy) + b*ux*(1-uy) + c*(1-ux)*uy + d*ux*uy;
  }

  function octNoise(x, t, seed) {
    let y = 0, amp = chaos, freq = 10;
    for (let i = 0; i < 10; i++) {
      y += (i === 0 ? 0 : amp) * noise2D(freq * x + seed * 100, t * freq * 0.3);
      freq *= 1.6; amp *= 0.7;
    }
    return y;
  }

  function cornerPt(cx, cy, r, sa, arc, p) {
    const a = sa + p * arc;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  }

  function rectPt(t, l, top, w, h, r) {
    const sw = w - 2*r, sh = h - 2*r, ca = Math.PI*r/2;
    const perim = 2*sw + 2*sh + 4*ca;
    let d = t * perim, acc = 0;
    if (d <= acc+sw) return { x: l+r+(d-acc)/sw*sw, y: top };                                          acc+=sw;
    if (d <= acc+ca) return cornerPt(l+w-r, top+r,   r, -Math.PI/2, Math.PI/2, (d-acc)/ca);            acc+=ca;
    if (d <= acc+sh) return { x: l+w, y: top+r+(d-acc)/sh*sh };                                        acc+=sh;
    if (d <= acc+ca) return cornerPt(l+w-r, top+h-r, r, 0,          Math.PI/2, (d-acc)/ca);            acc+=ca;
    if (d <= acc+sw) return { x: l+w-r-(d-acc)/sw*sw, y: top+h };                                      acc+=sw;
    if (d <= acc+ca) return cornerPt(l+r,   top+h-r, r, Math.PI/2,  Math.PI/2, (d-acc)/ca);            acc+=ca;
    if (d <= acc+sh) return { x: l, y: top+h-r-(d-acc)/sh*sh };                                        acc+=sh;
    return cornerPt(l+r, top+r, r, Math.PI, Math.PI/2, (d-acc)/ca);
  }

  function resize() {
    const rect = el.getBoundingClientRect();
    cw = rect.width + borderOffset * 2;
    ch = rect.height + borderOffset * 2;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = cw * dpr; canvas.height = ch * dpr;
    canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px';
    ctx.scale(dpr, dpr);
  }

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(el);

  function draw(now) {
    const delta = (now - lastFrame) / 1000;
    time += delta * speed; lastFrame = now;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(dpr, dpr);
    ctx.strokeStyle = color; ctx.lineWidth = 1.5;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const l = borderOffset, top = borderOffset;
    const bw = cw - 2*borderOffset, bh = ch - 2*borderOffset;
    const r = Math.min(borderRadius, Math.min(bw,bh)/2);
    const samples = Math.floor((2*(bw+bh) + 2*Math.PI*r) / 2);
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const p = i / samples;
      const pt = rectPt(p, l, top, bw, bh, r);
      const dx = pt.x + octNoise(p*8, time, 0) * displacement;
      const dy = pt.y + octNoise(p*8, time, 1) * displacement;
      i === 0 ? ctx.moveTo(dx, dy) : ctx.lineTo(dx, dy);
    }
    ctx.closePath(); ctx.stroke();
    animId = requestAnimationFrame(draw);
  }

  animId = requestAnimationFrame(draw);
}

document.querySelectorAll('.electric-border').forEach(initElectricBorder);

// ===== FORM SUBMIT =====
const form = document.getElementById('contactForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.innerHTML = '<i class="fas fa-check"></i> Mensagem enviada!';
  btn.style.background = 'linear-gradient(135deg, #2ecc9a, #1a9a6a)';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Mensagem';
    btn.style.background = '';
    btn.disabled = false;
    form.reset();
  }, 3500);
});
