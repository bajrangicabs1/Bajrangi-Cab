/* ============================================
   BAJRANGI CABS — Premium JavaScript
   ============================================ */

// ─── Loader ───────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.body.style.overflow = 'auto';
  }, 2000);
});
document.body.style.overflow = 'hidden';

// ─── Theme Toggle ─────────────────────────────
const themeToggle = document.getElementById('themeToggle');
let isDark = true;
themeToggle?.addEventListener('click', () => {
  isDark = !isDark;
  document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
});

// ─── Navigation ───────────────────────────────
const nav = document.querySelector('nav');
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

menuToggle?.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  mobileNav.classList.toggle('open');
  document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : 'auto';
});

document.querySelectorAll('#mobileNav a').forEach(a => {
  a.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    mobileNav.classList.remove('open');
    document.body.style.overflow = 'auto';
  });
});

// ─── Scroll Reveal ────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  observer.observe(el);
});

// ─── Counter Animation ─────────────────────────
function animateCounter(el, target, suffix = '', duration = 2000) {
  let start = 0;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
      entry.target.classList.add('counted');
      const target = parseInt(entry.target.dataset.target);
      const suffix = entry.target.dataset.suffix || '';
      animateCounter(entry.target, target, suffix);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => statsObserver.observe(el));

// ─── Booking Tabs ─────────────────────────────
const bookingTabs = document.querySelectorAll('.booking-tab');
const bookingPanels = document.querySelectorAll('.booking-panel');

bookingTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    bookingTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    bookingPanels.forEach(p => {
      p.style.display = p.dataset.panel === target ? 'flex' : 'none';
    });
  });
});

// ─── WhatsApp Booking ─────────────────────────
document.querySelectorAll('[data-book]').forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.book;
    const msg = `Hello Bajrangi Cabs! I'd like to book a ${type}. Please share availability and pricing.`;
    window.open(`https://wa.me/919714952004?text=${encodeURIComponent(msg)}`, '_blank');
  });
});

// Form WhatsApp submit
const bookingForm = document.getElementById('bookingFormHero');
bookingForm?.addEventListener('click', (e) => {
  if (e.target.id === 'sendWhatsApp') {
    const pickup = document.getElementById('pickup')?.value;
    const drop = document.getElementById('drop')?.value;
    const date = document.getElementById('pickupDate')?.value;
    const car = document.getElementById('carType')?.value;
    if (!pickup || !drop) {
      alert('Please fill in pickup and drop locations.');
      return;
    }
    const msg = `🚗 *Bajrangi Cabs Booking Request*\n\n📍 From: ${pickup}\n📍 To: ${drop}\n📅 Date: ${date || 'Flexible'}\n🚗 Car: ${car || 'Not selected'}\n\nPlease confirm availability!`;
    window.open(`https://wa.me/919714952004?text=${encodeURIComponent(msg)}`, '_blank');
  }
});

// Contact form
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cName')?.value;
  const phone = document.getElementById('cPhone')?.value;
  const msg = document.getElementById('cMsg')?.value;
  const waMsg = `*New Inquiry from Website*\n\nName: ${name}\nPhone: ${phone}\nMessage: ${msg}`;
  window.open(`https://wa.me/919714952004?text=${encodeURIComponent(waMsg)}`, '_blank');
});

// ─── Parallax ─────────────────────────────────
const parallaxEls = document.querySelectorAll('[data-parallax]');
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  parallaxEls.forEach(el => {
    const speed = parseFloat(el.dataset.parallax) || 0.3;
    const rect = el.getBoundingClientRect();
    const offset = (rect.top + sy) * speed;
    el.style.transform = `translateY(${offset * -0.1}px)`;
  });
}, { passive: true });

// ─── 3D Card Tilt ─────────────────────────────
document.querySelectorAll('.fleet-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const cx = r.width / 2, cy = r.height / 2;
    const rx = (y - cy) / cy * -8;
    const ry = (x - cx) / cx * 8;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ─── Smooth Anchor ────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});