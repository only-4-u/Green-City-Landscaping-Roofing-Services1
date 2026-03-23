// ===== STICKY HEADER =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== MOBILE NAV =====
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
  });
});

// ===== TESTIMONIALS SLIDER =====
const track = document.getElementById('track');
const dotsContainer = document.getElementById('dots');
const cards = track.querySelectorAll('.testimonial-card');
let current = 0;
let perView = getPerView();
let total = Math.ceil(cards.length / perView);
let autoTimer;

function getPerView() {
  return window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
}

function buildDots() {
  dotsContainer.innerHTML = '';
  total = Math.ceil(cards.length / perView);
  for (let i = 0; i < total; i++) {
    const btn = document.createElement('button');
    btn.className = 'dot' + (i === current ? ' active' : '');
    btn.setAttribute('aria-label', `Slide ${i + 1}`);
    btn.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(btn);
  }
}

function goTo(index) {
  current = Math.max(0, Math.min(index, total - 1));
  const cardWidth = cards[0].offsetWidth + 24;
  track.style.transform = `translateX(-${current * perView * cardWidth}px)`;
  dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
}

function startAuto() {
  autoTimer = setInterval(() => goTo((current + 1) % total), 4500);
}

function stopAuto() { clearInterval(autoTimer); }

buildDots();
startAuto();
track.addEventListener('mouseenter', stopAuto);
track.addEventListener('mouseleave', startAuto);

window.addEventListener('resize', () => {
  const newPer = getPerView();
  if (newPer !== perView) {
    perView = newPer;
    current = 0;
    buildDots();
    goTo(0);
  }
});

// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const service = form.service.value;
  if (!name || !phone || !service) {
    alert('Please fill in your name, phone, and service needed.');
    return;
  }
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
  setTimeout(() => {
    form.reset();
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Request Free Estimate';
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1200);
});

// ===== SMOOTH SCROLL OFFSET FOR FIXED HEADER =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.card, .why-box, .testimonial-card, .contact-form, .contact-info');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});
