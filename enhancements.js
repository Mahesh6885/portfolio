/* =============================================
   ENHANCEMENTS.JS — Premium UI/UX Additions
   Maheshwaran D Portfolio
   ============================================= */

'use strict';

/* ─── 1. LOADING SCREEN ─────────────────────── */
(function initLoader() {
  const screen = document.getElementById('loaderScreen');
  const fill   = document.getElementById('loaderFill');
  const text   = document.getElementById('loaderText');
  if (!screen) return;

  const steps = [
    { pct: 20,  msg: 'Loading assets...'   },
    { pct: 50,  msg: 'Building UI...'      },
    { pct: 75,  msg: 'Animating skills...' },
    { pct: 95,  msg: 'Almost ready...'     },
    { pct: 100, msg: 'Welcome!'            },
  ];

  let i = 0;
  const tick = () => {
    if (i >= steps.length) {
      setTimeout(() => {
        screen.classList.add('hidden');
        document.body.style.overflow = '';
        // Kick off section reveals after loader
        triggerInitialReveal();
      }, 350);
      return;
    }
    const { pct, msg } = steps[i++];
    fill.style.width = pct + '%';
    text.textContent = msg;
    setTimeout(tick, pct === 100 ? 400 : 320);
  };

  document.body.style.overflow = 'hidden';
  setTimeout(tick, 200);
})();


/* ─── 2. CUSTOM CURSOR ──────────────────────── */
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  // Only on desktop
  if (window.matchMedia('(hover: none)').matches) return;

  let mx = -200, my = -200;  // start off-screen
  let rx = -200, ry = -200;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  }, { passive: true });

  // Smooth ring follow via rAF
  function followRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(followRing);
  }
  followRing();

  // Grow on interactive elements
  const interactive = 'a, button, .project-card, .skill-pill, .contact-item, .btn, .social-btn, label';
  document.querySelectorAll(interactive).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-grow'),    { passive: true });
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-grow'), { passive: true });
  });

  // Hide when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  }, { passive: true });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  }, { passive: true });
})();


/* ─── 3. DARK / LIGHT MODE TOGGLE ───────────── */
(function initThemeToggle() {
  const btn     = document.getElementById('themeToggle');
  const moonSvg = btn && btn.querySelector('.icon-moon');
  const sunSvg  = btn && btn.querySelector('.icon-sun');
  if (!btn) return;

  const saved = localStorage.getItem('portfolio-theme');
  if (saved === 'light') applyLight();

  btn.addEventListener('click', () => {
    if (document.body.classList.contains('light-mode')) {
      applyDark();
    } else {
      applyLight();
    }
  });

  function applyLight() {
    document.body.classList.add('light-mode');
    localStorage.setItem('portfolio-theme', 'light');
    if (moonSvg) moonSvg.style.display = 'none';
    if (sunSvg)  sunSvg.style.display  = 'block';
  }
  function applyDark() {
    document.body.classList.remove('light-mode');
    localStorage.setItem('portfolio-theme', 'dark');
    if (moonSvg) moonSvg.style.display = 'block';
    if (sunSvg)  sunSvg.style.display  = 'none';
  }
})();


/* ─── 4. SCROLL PROGRESS BAR ────────────────── */
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scrollProgress';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total    = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
  }, { passive: true });
})();


/* ─── 5. PARTICLE CANVAS ────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    const hero = canvas.parentElement;
    W = canvas.width  = hero ? hero.offsetWidth  : window.innerWidth;
    H = canvas.height = hero ? hero.offsetHeight : window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const PARTICLE_COUNT = window.innerWidth < 768 ? 35 : 70;

  function createParticle() {
    return {
      x:    Math.random() * W,
      y:    Math.random() * H,
      r:    Math.random() * 1.5 + 0.4,
      vx:   (Math.random() - 0.5) * 0.4,
      vy:   (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.15,
      hue:  Math.random() > 0.5 ? 195 : 270,  // cyan or violet
    };
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(createParticle());

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Draw connection lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.12;
          ctx.beginPath();
          ctx.strokeStyle = `hsla(195, 100%, 70%, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw dots
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 100%, 75%, ${p.alpha})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    requestAnimationFrame(draw);
  }
  draw();
})();


/* ─── 6. BUTTON RIPPLE EFFECT ───────────────── */
(function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect   = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size   = Math.max(rect.width, rect.height);
      ripple.classList.add('ripple');
      ripple.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top:  ${e.clientY - rect.top  - size / 2}px;
      `;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
})();


/* ─── 7. SKILL PROGRESS BARS ────────────────── */
(function initSkillBars() {
  // Skill proficiency map (percentage)
  const proficiency = {
    'Python':              92,
    'SQL':                 82,
    'Django':              88,
    'REST APIs':           85,
    'Django REST Framework': 80,
    'HTML':                90,
    'CSS':                 88,
    'JavaScript':          84,
    'MySQL':               80,
    'PostgreSQL':          75,
    'SQLite3':             78,
    'Git':                 88,
    'GitHub':              86,
    'VS Code':             95,
    'Bootstrap':           82,
    'Responsive Design':   85,
    'Full-Stack Development': 80,
    'OOP Principles':      83,
    'Database Design':     78,
    'API Integration':     82,
  };

  document.querySelectorAll('.skill-category').forEach(cat => {
    const pills = cat.querySelectorAll('.skill-pill');
    // Build a wrapper for bars
    const wrap = document.createElement('div');
    wrap.className = 'skill-progress-wrap';

    pills.forEach(pill => {
      const name = pill.textContent.trim();
      const pct  = proficiency[name];
      if (!pct) return;

      const row = document.createElement('div');
      row.className = 'skill-bar-row';
      row.innerHTML = `<span>${name}</span><span>${pct}%</span>`;
      const bg   = document.createElement('div');
      bg.className = 'skill-bar-bg';
      const fill = document.createElement('div');
      fill.className   = 'skill-bar-fill';
      fill.dataset.pct = pct;
      bg.appendChild(fill);
      wrap.appendChild(row);
      wrap.appendChild(bg);
    });

    if (wrap.children.length) cat.appendChild(wrap);
  });

  // Animate bars when in view
  const barObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-bar-fill').forEach((fill, i) => {
          setTimeout(() => {
            fill.style.width = fill.dataset.pct + '%';
          }, i * 80);
        });
      } else {
        entry.target.querySelectorAll('.skill-bar-fill').forEach(fill => {
          fill.style.width = '0%';
        });
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-category').forEach(cat => barObserver.observe(cat));
})();


/* ─── 8. SCROLL REVEAL ANIMATIONS ───────────── */
(function initRevealAnimations() {
  // Reveal skill categories with stagger
  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const cats = document.querySelectorAll('.skill-category');
      if (entry.isIntersecting) {
        cats.forEach((cat, i) => {
          setTimeout(() => cat.classList.add('in-view'), i * 90);
        });
      } else {
        cats.forEach(cat => cat.classList.remove('in-view'));
      }
    });
  }, { threshold: 0.1 });

  const skillSection = document.getElementById('skills');
  if (skillSection) skillObserver.observe(skillSection);

  // Reveal timeline items
  const tlObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const items = document.querySelectorAll('.timeline-item');
      if (entry.isIntersecting) {
        items.forEach((item, i) => {
          setTimeout(() => item.classList.add('in-view'), i * 150);
        });
      } else {
        items.forEach(item => item.classList.remove('in-view'));
      }
    });
  }, { threshold: 0.1 });

  const expSection = document.getElementById('experience');
  if (expSection) tlObserver.observe(expSection);

  // Reveal contact items
  const ciObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const items = document.querySelectorAll('.contact-item');
      if (entry.isIntersecting) {
        items.forEach((item, i) => {
          setTimeout(() => item.classList.add('in-view'), i * 80);
        });
      } else {
        items.forEach(item => item.classList.remove('in-view'));
      }
    });
  }, { threshold: 0.15 });

  const contactSection = document.getElementById('contact');
  if (contactSection) ciObserver.observe(contactSection);

  // Reveal project cards
  const pcObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      } else {
        entry.target.style.opacity = '0';
        entry.target.style.transform = 'translateY(32px)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(32px)';
    card.style.transition = `opacity 0.65s ease ${i * 0.12}s, transform 0.65s ease ${i * 0.12}s,
                              border-color 0.35s ease, box-shadow 0.35s ease`;
    pcObserver.observe(card);
  });
})();


/* ─── 9. POST-LOADER INITIAL REVEAL ─────────── */
function triggerInitialReveal() {
  // Section headers fade in
  document.querySelectorAll('.section-header').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    setTimeout(() => {
      el.style.opacity  = '1';
      el.style.transform = 'translateY(0)';
    }, 100 + i * 50);
  });

  // Re-fire intersection observers once page is visible
  window.dispatchEvent(new Event('scroll'));
}


/* ─── 10. BACK TO TOP BUTTON ─────────────────── */
(function initBackToTop() {
  const btn = document.createElement('button');
  btn.id = 'backToTop';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="2.5">
    <polyline points="18 15 12 9 6 15"/>
  </svg>`;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ─── 11. HERO TYPING ENHANCEMENT ───────────── */
(function enhanceTypingTitle() {
  // The existing script.js already handles typewriter for role rotator.
  // This adds a blinking cursor element after the typed span.
  const rotator = document.getElementById('roleRotator');
  if (!rotator) return;
  // Remove the CSS blink border and add an explicit cursor element instead
  rotator.style.borderRight = 'none';
  const cursor = document.createElement('span');
  cursor.className = 'typed-cursor';
  cursor.style.height = '1.2em';
  cursor.style.width  = '2px';
  rotator.after(cursor);
})();


/* ─── 12. SMOOTH NAV CLICK ───────────────────── */
(function smoothNavClick() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 72; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ─── 13. HERO PARALLAX ──────────────────────── */
(function heroParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroBg.style.transform = `translateY(${y * 0.3}px)`;
  }, { passive: true });
})();


/* ─── 14. STAGGER ABOUT HIGHLIGHTS ──────────── */
(function revealHighlights() {
  const cards = document.querySelectorAll('.highlight-card');
  cards.forEach((card, i) => {
    card.style.opacity   = '0';
    card.style.transform = 'translateX(-16px)';
    card.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s, border-color 0.3s ease, background 0.3s ease`;
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cards.forEach(card => {
          card.style.opacity   = '1';
          card.style.transform = 'translateX(0)';
        });
      } else {
        cards.forEach(card => {
          card.style.opacity   = '0';
          card.style.transform = 'translateX(-16px)';
        });
      }
    });
  }, { threshold: 0.2 });

  const aboutSection = document.getElementById('about');
  if (aboutSection) obs.observe(aboutSection);
})();


console.log('%c✨ Enhancements Loaded — Premium UX Active',
  'color: #7c3aed; font-size: 12px; font-weight: bold; font-family: monospace;');
