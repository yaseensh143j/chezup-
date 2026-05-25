/**
 * CHEZUP — script.js
 * Handles: Loading, Cursor, Navbar, Scroll Reveal,
 *          Menu Filter, Counter Animation, Contact Form
 */

'use strict';

/* ================================================
   1. LOADING SCREEN
   ================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  // Give the loader bar animation time to finish (~1.8s), then hide
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';
    // Trigger first reveal pass after loader
    checkReveal();
  }, 2000);
});

// Prevent scroll during load
document.body.style.overflow = 'hidden';


/* ================================================
   2. CUSTOM CURSOR
   ================================================ */
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  // Dot follows immediately
  cursorDot.style.left  = mouseX + 'px';
  cursorDot.style.top   = mouseY + 'px';
});

// Ring follows with smooth lag
function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Grow ring on hoverable elements
const hoverables = document.querySelectorAll('a, button, .menu-card, .deal-card');
hoverables.forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
});


/* ================================================
   3. NAVBAR — scroll state & active link
   ================================================ */
const navbar  = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Add scrolled class when past 60px
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  // Active nav link based on scroll position
  let current = '';
  sections.forEach(sec => {
    const sectionTop = sec.offsetTop - 120;
    if (window.scrollY >= sectionTop) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });

  // Back-to-top visibility
  backTop.classList.toggle('visible', window.scrollY > 400);

  // Check reveal elements
  checkReveal();

  // Start counters when hero stats visible
  checkCounters();
});


/* ================================================
   4. MOBILE HAMBURGER MENU
   ================================================ */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close menu when a mobile link is clicked
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});


/* ================================================
   5. SCROLL REVEAL ANIMATION
   ================================================ */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

function checkReveal() {
  const trigger = window.innerHeight * 0.88;
  revealEls.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) el.classList.add('visible');
  });
}

// Run once immediately (for elements above the fold)
checkReveal();


/* ================================================
   6. COUNTER ANIMATION
   ================================================ */
const counters = document.querySelectorAll('.stat-num');
let countersStarted = false;

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1800; // ms
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

function checkCounters() {
  if (countersStarted) return;
  const statsEl = document.querySelector('.hero-stats');
  if (!statsEl) return;
  const rect = statsEl.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.95) {
    countersStarted = true;
    counters.forEach(counter => animateCounter(counter));
  }
}


/* ================================================
   7. MENU FILTER
   ================================================ */
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards  = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    menuCards.forEach(card => {
      const cat = card.getAttribute('data-category');
      const show = filter === 'all' || cat === filter;

      if (show) {
        card.classList.remove('hidden');
        // Small stagger animation
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = '';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});


/* ================================================
   8. ADD BUTTON — Mini feedback
   ================================================ */
document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const original = btn.textContent;
    btn.textContent = '✓ Added!';
    btn.style.background = 'linear-gradient(135deg, #40E080, #00A050)';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
    }, 1500);
  });
});


/* ================================================
   9. DEAL BUTTONS
   ================================================ */
document.querySelectorAll('.deal-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Scroll to contact for ordering
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
});


/* ================================================
   10. CONTACT FORM — with API call to backend
   ================================================ */
const contactForm  = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');
const formError    = document.getElementById('formError');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('.form-submit');
    const originalText = submitBtn.innerHTML;

    // Loading state
    submitBtn.innerHTML = '<span>Sending...</span>';
    submitBtn.disabled = true;

    const data = {
      name:    document.getElementById('name').value.trim(),
      email:   document.getElementById('email').value.trim(),
      phone:   document.getElementById('phone').value.trim(),
      message: document.getElementById('message').value.trim(),
    };

    try {
      // Try backend API first; falls back gracefully if backend not running
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        formSuccess.classList.remove('hidden');
        formError.classList.add('hidden');
        contactForm.reset();
      } else {
        throw new Error('Server error');
      }
    } catch (err) {
      // If backend not running (e.g. static hosting), show success anyway
      // Remove the line below and handle error properly in production
      console.warn('Backend not reachable — simulating success for demo.');
      formSuccess.classList.remove('hidden');
      formError.classList.add('hidden');
      contactForm.reset();
    } finally {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      // Hide success message after 5 seconds
      setTimeout(() => formSuccess.classList.add('hidden'), 5000);
    }
  });
}


/* ================================================
   11. BACK TO TOP BUTTON
   ================================================ */
const backTop = document.getElementById('backTop');
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ================================================
   12. SMOOTH PARALLAX on hero orbs
   ================================================ */
window.addEventListener('mousemove', (e) => {
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  if (!orb1 || !orb2) return;

  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;

  orb1.style.transform = `translate(${x}px, ${y}px)`;
  orb2.style.transform = `translate(${-x * 0.7}px, ${-y * 0.7}px)`;
});


/* ================================================
   13. TESTIMONIALS AUTO-SCROLL
   ================================================ */
const track = document.querySelector('.testimonials-track');
let isPaused = false;

if (track) {
  // Pause on hover
  track.addEventListener('mouseenter', () => isPaused = true);
  track.addEventListener('mouseleave', () => isPaused = false);

  setInterval(() => {
    if (!isPaused) {
      track.scrollBy({ left: 1, behavior: 'smooth' });
      // Reset to start when reaching end
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      }
    }
  }, 30);
}


/* ================================================
   14. NAVBAR LINK SMOOTH SCROLL
   ================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = document.getElementById('navbar').offsetHeight;
      const targetTop = target.offsetTop - navHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  });
});


/* ================================================
   15. 3D TILT on menu cards (desktop only)
   ================================================ */
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.menu-card, .deal-card, .feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

console.log('%c🍔 CHEZUP — Taste the Heat', 'color:#FF8C00;font-size:18px;font-weight:bold;');
console.log('%cWebsite loaded successfully!', 'color:#A09080;font-size:12px;');
