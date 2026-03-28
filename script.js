/* =============================================
   MAHESHWARAN D — PORTFOLIO JAVASCRIPT
   ============================================= */

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

/* ===== HAMBURGER MENU ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close menu when link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

/* ===== ROLE ROTATOR (Typewriter) ===== */
const roles = [
  'scalable backend systems',
  'intelligent AI applications',
  'full-stack web solutions',
  'secure REST APIs',
  'data-driven products',
];
let currentRole = 0;
let currentChar = 0;
let isDeleting = false;
const rotatorEl = document.getElementById('roleRotator');

function typeRole() {
  const target = roles[currentRole];

  if (isDeleting) {
    currentChar--;
  } else {
    currentChar++;
  }

  rotatorEl.textContent = target.substring(0, currentChar);

  let speed = isDeleting ? 40 : 70;

  if (!isDeleting && currentChar === target.length) {
    speed = 2200; // Pause at end
    isDeleting = true;
  } else if (isDeleting && currentChar === 0) {
    isDeleting = false;
    currentRole = (currentRole + 1) % roles.length;
    speed = 400;
  }

  setTimeout(typeRole, speed);
}

// Start after hero animation
setTimeout(typeRole, 1200);

/* ===== INTERSECTION OBSERVER — Scroll Animations ===== */
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger animations for children if it's a grid
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('aos-animate');
      }, Number(delay));
    } else {
      entry.target.classList.remove('aos-animate');
    }
  });
}, observerOptions);

// Observe all [data-aos] elements
document.querySelectorAll('[data-aos]').forEach((el, i) => {
  el.dataset.delay = i * 80;
  observer.observe(el);
});

// Also animate skill categories, project cards, etc.
const animatableSelectors = [
  '.skill-category',
  '.project-card',
  '.cert-item',
  '.highlight-card',
  '.contact-item',
];

animatableSelectors.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    el.dataset.animatable = 'true';
    el.dataset.delay = i * 80;
    observer.observe(el);
  });
});

// Extend observer to handle animatable elements
const observerExtended = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.target.dataset.animatable) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, Number(delay));
    } else if (!entry.isIntersecting && entry.target.dataset.animatable) {
      entry.target.style.opacity = '0';
      entry.target.style.transform = 'translateY(24px)';
    }
  });
}, observerOptions);

document.querySelectorAll('[data-animatable]').forEach(el => {
  observerExtended.observe(el);
});

/* =============================================
   CONTACT FORM — EmailJS Integration
   =============================================
   SETUP STEPS (one-time, free):
   1. Go to https://www.emailjs.com and sign up free
   2. Add a new Email Service → connect your Gmail
      (maheshdmahi740@gmail.com) → copy the Service ID
   3. Create an Email Template with these variables:
        {{from_name}}  {{reply_to}}  {{project_type}}  {{message}}
      Copy the Template ID
   4. Go to Account → API Keys → copy your Public Key
   5. Paste all three values into the EMAILJS CONFIG below
   ============================================= */

(function initContactForm() {

  /* ── EMAILJS CONFIG ── fill these in ─────── */
  const EMAILJS_PUBLIC_KEY  = 'n0KcsUcHSCn9sf51y';
  const EMAILJS_SERVICE_ID  = 'service_1cl5lgn';
  const EMAILJS_TEMPLATE_ID = 'template_pepzdz8';
  /* ─────────────────────────────────────────── */

  // Initialise EmailJS
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  /* ─── DOM refs ─────────────────────────────── */
  const form       = document.getElementById('contactForm');
  const successEl  = document.getElementById('formSuccess');
  const btn        = document.getElementById('submit-btn');
  const btnText    = document.getElementById('btnText');
  const btnSpinner = document.getElementById('btnSpinner');
  const btnIcon    = document.getElementById('btnIcon');
  const sendAgain  = document.getElementById('sendAnotherBtn');

  if (!form) return;

  /* ─── Validation helpers ─────────────────── */
  function getField(id)   { return document.getElementById(id); }
  function getError(id)   { return document.getElementById(id); }

  function showError(errId, msg) {
    const el = getError(errId);
    if (el) { el.textContent = msg; el.classList.add('visible'); }
    const input = form.querySelector(`#${errId.replace('err-', 'cf-')}`);
    if (input) input.classList.add('input-error');
  }
  function clearError(errId) {
    const el = getError(errId);
    if (el) { el.textContent = ''; el.classList.remove('visible'); }
    const input = form.querySelector(`#${errId.replace('err-', 'cf-')}`);
    if (input) input.classList.remove('input-error');
  }
  function clearAllErrors() {
    ['err-name', 'err-email', 'err-message'].forEach(clearError);
  }

  function validateForm() {
    clearAllErrors();
    let valid = true;

    const name    = getField('cf-name').value.trim();
    const email   = getField('cf-email').value.trim();
    const message = getField('cf-message').value.trim();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      showError('err-name', 'Please enter your name.');
      valid = false;
    } else if (name.length < 2) {
      showError('err-name', 'Name must be at least 2 characters.');
      valid = false;
    }

    if (!email) {
      showError('err-email', 'Please enter your email address.');
      valid = false;
    } else if (!emailRe.test(email)) {
      showError('err-email', 'Please enter a valid email address.');
      valid = false;
    }

    if (!message) {
      showError('err-message', 'Please write a message.');
      valid = false;
    } else if (message.length < 10) {
      showError('err-message', 'Message must be at least 10 characters.');
      valid = false;
    }

    return valid;
  }

  /* ─── Live validation (clear errors on input) */
  ['cf-name', 'cf-email', 'cf-message'].forEach(id => {
    const el = getField(id);
    if (el) {
      el.addEventListener('input', () => {
        const errId = id.replace('cf-', 'err-');
        clearError(errId);
      });
    }
  });

  /* ─── Button state helpers ──────────────── */
  function setLoading(on) {
    if (on) {
      btn.disabled = true;
      btnSpinner.style.display = 'inline-block';
      btnIcon.style.display    = 'none';
      btnText.textContent      = 'Sending...';
      btn.style.opacity        = '0.85';
    } else {
      btn.disabled = false;
      btnSpinner.style.display = 'none';
      btnIcon.style.display    = 'inline';
      btnText.textContent      = 'Send Message';
      btn.style.opacity        = '1';
    }
  }

  /* ─── Toast helper ──────────────────────── */
  function showToast(type, title, msg) {
    const toast     = document.getElementById('toastNotification');
    const toastIcon = document.getElementById('toastIcon');
    const toastTitle = document.getElementById('toastTitle');
    const toastMsg  = document.getElementById('toastMsg');
    if (!toast) return;

    toast.className = 'toast-notification toast-' + type;
    toastIcon.textContent  = type === 'success' ? '✅' : '❌';
    toastTitle.textContent = title;
    toastMsg.textContent   = msg;
    toast.classList.add('show');

    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => toast.classList.remove('show'), 5000);
  }

  /* ─── Toast close button ────────────────── */
  const toastClose = document.getElementById('toastClose');
  if (toastClose) {
    toastClose.addEventListener('click', () => {
      document.getElementById('toastNotification').classList.remove('show');
    });
  }

  /* ─── Form submit ───────────────────────── */
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    // EmailJS automatically pulls form field data based on the 'name' attributes
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
      showSuccessState();
      showToast('success', 'Message Sent!',
        'Thanks for reaching out! I\'ll reply within 24 hours.');
    } catch (err) {
      console.error('EmailJS error:', err);
      setLoading(false);
      showToast('error', 'Failed to Send',
        'Something went wrong. Please email me directly at maheshdmahi740@gmail.com');
    }
  });

  /* ─── Success state ─────────────────────── */
  function showSuccessState() {
    setLoading(false);
    form.style.display    = 'none';
    successEl.style.display = 'flex';
    successEl.style.flexDirection = 'column';
    successEl.style.alignItems = 'center';
  }

  /* ─── Send Another button ───────────────── */
  if (sendAgain) {
    sendAgain.addEventListener('click', () => {
      form.reset();
      clearAllErrors();
      successEl.style.display = 'none';
      form.style.display      = 'flex';
      getField('cf-name').focus();
    });
  }

})(); // end initContactForm

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link:not(.nav-cta)');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinkEls.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ===== SMOOTH PARALLAX ON HERO ===== */
const orbs = document.querySelectorAll('.hero-orb');
window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 0.5;
    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
}, { passive: true });

/* ===== Add active style to nav ===== */
const activeNavStyle = document.createElement('style');
activeNavStyle.textContent = `
  .nav-link.active {
    color: var(--accent-blue) !important;
  }
`;
document.head.appendChild(activeNavStyle);

/* ===== CGPA BAR ANIMATION ===== */
const cgpaFill = document.querySelector('.cgpa-fill');
if (cgpaFill) {
  const cgpaObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cgpaFill.style.animation = 'expandBar 1.5s ease forwards';
        cgpaObserver.unobserve(entry.target);
      }
    });
  });
  cgpaObserver.observe(cgpaFill);
}

console.log('%c🚀 Maheshwaran D — Portfolio Loaded', 
  'color: #00d4ff; font-size: 14px; font-weight: bold; font-family: monospace;');
