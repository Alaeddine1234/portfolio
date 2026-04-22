/* ============================================
   ALAEDDINE JEMILI — PORTFOLIO SCRIPTS
   ============================================ */

// ── Typing Effect ──────────────────────────────────────────────────────────────

const titles = [
  'Data Scientist',
  'Data Engineer',
  'AI Engineer',
  'ML Developer',
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typedText');

function type() {
  const current = titles[titleIndex];

  if (isDeleting) {
    typedEl.textContent = current.slice(0, --charIndex);
  } else {
    typedEl.textContent = current.slice(0, ++charIndex);
  }

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    setTimeout(type, 1800);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
  }

  setTimeout(type, isDeleting ? 55 : 95);
}

type();


// ── Terminal Clock ─────────────────────────────────────────────────────────────

function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  const el = document.getElementById('termClock');
  if (el) el.textContent = `SYNC ${h}:${m}:${s}`;
}

updateClock();
setInterval(updateClock, 1000);


// ── Navbar Scroll Behaviour ────────────────────────────────────────────────────

const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function onScroll() {
  const y = window.scrollY;

  // Navbar shadow
  navbar.style.boxShadow = y > 80
    ? '0 4px 30px rgba(0,0,0,0.5)'
    : 'none';

  // Scroll-top button
  scrollTopBtn.classList.toggle('visible', y > 400);

  // Active nav link
  let current = '';
  sections.forEach(section => {
    if (y >= section.offsetTop - 100) current = section.id;
  });

  navLinks.forEach(link => {
    const href = link.getAttribute('href').slice(1);
    link.classList.toggle('active', href === current);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });


// ── Scroll To Top ──────────────────────────────────────────────────────────────

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ── Hamburger Menu ─────────────────────────────────────────────────────────────

const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
  }
});


// ── Intersection Observer (fade-in) ───────────────────────────────────────────

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 90);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));


// ── Contact Form ───────────────────────────────────────────────────────────────

const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  // Build mailto link and open it
  const body = encodeURIComponent(
    `Nom: ${name}\n\n${message}`
  );
  const subjectEnc = encodeURIComponent(subject || 'Contact depuis portfolio');
  window.location.href = `mailto:jemiliala08@gmail.com?subject=${subjectEnc}&body=${body}`;

  // Visual feedback
  submitBtn.textContent = 'Message prêt ✓';
  submitBtn.style.background = '#22c55e';
  submitBtn.style.color = '#fff';

  setTimeout(() => {
    submitBtn.textContent = 'Envoyer le Message';
    submitBtn.style.background = '';
    submitBtn.style.color = '';
    contactForm.reset();
  }, 3500);
});


// ── Smooth hover parallax on project cards (subtle) ───────────────────────────

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 6;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 6;
    card.style.transform = `translateY(-4px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
