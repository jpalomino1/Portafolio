/* ═══════════════════════════════════════════════════════
   JUANA PALOMINO — PORTFOLIO SCRIPTS
═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── SIDEBAR MOBILE TOGGLE ──────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const sidebar   = document.getElementById('sidebar');
  const overlay   = document.getElementById('overlay');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('open');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
  });

  overlay.addEventListener('click', closeSidebar);

  // Close sidebar on nav link click (mobile)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 720) closeSidebar();
    });
  });


  /* ── ACTIVE NAV LINK ON SCROLL ──────────────────────── */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const observerOpts = {
    root: null,
    rootMargin: '-40% 0px -55% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('data-section') === id);
        });
      }
    });
  }, observerOpts);

  sections.forEach(s => sectionObserver.observe(s));


  /* ── REVEAL SECTIONS ON SCROLL ─────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.section:not(.hero-section)').forEach(s => {
    revealObserver.observe(s);
  });

  // Hero always visible
  const hero = document.querySelector('.hero-section');
  if (hero) hero.classList.add('visible');


  /* ── STAGGERED SKILL CARDS ──────────────────────────── */
  const skillCards = document.querySelectorAll('.skill-category');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${entry.target.dataset.delay || 0}ms`;
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  skillCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    card.dataset.delay = i * 80;
    skillObserver.observe(card);
  });


  /* ── STAGGERED PROJECT CARDS ────────────────────────── */
  const projectCards = document.querySelectorAll('.project-card');
  const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${entry.target.dataset.delay || 0}ms`;
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        projectObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  projectCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.55s ease, transform 0.55s ease, border-color 0.35s ease, box-shadow 0.35s ease';
    card.dataset.delay = i * 100;
    projectObserver.observe(card);
  });


  /* ── EDUCATION TIMELINE STAGGER ─────────────────────── */
  const eduItems = document.querySelectorAll('.edu-item');
  const eduObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
        eduObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  eduItems.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-16px)';
    item.style.transition = `opacity 0.5s ${i * 0.08}s ease, transform 0.5s ${i * 0.08}s ease`;
    eduObserver.observe(item);
  });


  /* ── CONTACT ITEMS STAGGER ──────────────────────────── */
  const contactItems = document.querySelectorAll('.contact-item');
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        contactObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  contactItems.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(12px)';
    item.style.transition = `opacity 0.45s ${i * 0.1}s ease, transform 0.45s ${i * 0.1}s ease, border-color 0.35s ease, box-shadow 0.35s ease`;
    contactObserver.observe(item);
  });


  /* ── PHOTO UPLOAD PREVIEW ───────────────────────────── */
  const photoUpload   = document.getElementById('photoUpload');
  const heroPhoto     = document.getElementById('heroPhoto');
  const heroPlaceholder = document.getElementById('heroPlaceholder');

  if (photoUpload) {
    photoUpload.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        heroPhoto.src = ev.target.result;
        heroPhoto.style.display = 'block';
        heroPlaceholder.style.display = 'none';
      };
      reader.readAsDataURL(file);
    });
  }


  /* ── CV DOWNLOAD (placeholder handler) ─────────────── */
  const cvBtn = document.getElementById('downloadCV');
  if (cvBtn) {
    cvBtn.addEventListener('click', (e) => {
      // If href is '#', show a friendly message instead of navigating
      if (cvBtn.getAttribute('href') === '#') {
        e.preventDefault();
        const msg = document.createElement('div');
        msg.style.cssText = `
          position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%);
          background: #1a1916; color: #fff; font-family: 'DM Sans', sans-serif;
          font-size: 13px; padding: 12px 24px; border-radius: 10px;
          z-index: 999; box-shadow: 0 8px 32px rgba(0,0,0,.2);
          animation: fadeUp .3s ease;
        `;
        msg.textContent = '📄 Reemplazá el href del botón con la ruta a tu CV en PDF.';
        document.body.appendChild(msg);
        setTimeout(() => msg.remove(), 3500);
      }
    });
  }


  /* ── SMOOTH SCROLL FOR SAFARI FALLBACK ─────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
