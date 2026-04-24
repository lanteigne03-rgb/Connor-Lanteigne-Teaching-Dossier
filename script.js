/* ═══════════════════════════════════════════════════════════
   TEACHING DOSSIER — Jordan M. Callahan
   script.js
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── STICKY NAVBAR SHADOW ON SCROLL ─────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });


  /* ─── MOBILE NAV TOGGLE ───────────────────────────────── */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    // Animate hamburger to X
    const spans = navToggle.querySelectorAll('span');
    navLinks.classList.contains('open')
      ? spans.forEach((s, i) => {
          if (i === 0) s.style.transform = 'rotate(45deg) translate(5px, 5px)';
          if (i === 1) s.style.opacity = '0';
          if (i === 2) s.style.transform = 'rotate(-45deg) translate(5px, -5px)';
        })
      : spans.forEach(s => {
          s.style.transform = '';
          s.style.opacity   = '';
        });
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity   = '';
      });
    });
  });


  /* ─── ACTIVE NAV LINK HIGHLIGHT ON SCROLL ─────────────── */
  const sections  = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // Add active style via JS (minimal — just colour)
  const style = document.createElement('style');
  style.textContent = `.nav-links a.active { color: var(--teal) !important; background: var(--teal-pale) !important; }`;
  document.head.appendChild(style);


  /* ─── SCROLL REVEAL ───────────────────────────────────── */
  // Add .reveal class to all major cards and content blocks
  const revealSelectors = [
    '.lesson-card',
    '.assess-card',
    '.doc-card',
    '.sample-card',
    '.ref-card',
    '.qual-card',
    '.udl-pillar',
    '.timeline-item',
    '.lead-item',
    '.testimonial',
    '.unit-goal',
    '.philosophy-text p',
    '.pull-quote',
    '.pillar',
    '.inclusion-note',
  ];

  revealSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      // Stagger sibling elements
      el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    });
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // animate once only
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


  /* ─── SMOOTH SCROLL OFFSET FOR FIXED NAV ──────────────── */
  // Override default anchor behaviour to account for 60px navbar
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ─── BACK TO TOP ON LOGO CLICK ───────────────────────── */
  document.querySelector('.nav-brand').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
