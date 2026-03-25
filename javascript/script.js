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
