/* ============================================
   DESTINO ITÁLIA — Interactions (optimized)
   ============================================ */

const ROUTE_MS = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 600 : 2400;
const PHRASE_MS = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 800 : 1800;
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const IS_MOBILE = window.matchMedia('(max-width: 768px), (hover: none)').matches;
const LOW_POWER = (navigator.hardwareConcurrency || 8) <= 4;

document.addEventListener('DOMContentLoaded', () => {
  initCinemaIntro();
  initNavigation();
  initScrollReveal();
  initContactForm();
  initActiveNav();
  initLazyBackgrounds();
  if (!REDUCED_MOTION && !IS_MOBILE && !LOW_POWER) {
    initParallax();
    initCardEffects();
  }
});

/* ---- Intro: rota Guarulhos → Mondovì ---- */
function initCinemaIntro() {
  const intro = document.getElementById('cinema-intro');
  const mainContent = document.getElementById('main-content');
  const startBtn = document.getElementById('start-journey');
  const cinemaContent = document.querySelector('.cinema-content');
  const journeyScene = document.getElementById('journey-scene');
  const journeyPhrase = document.getElementById('journey-phrase');
  const routePath = document.getElementById('route-path');
  const plane = document.getElementById('journey-plane');
  const mapWrap = document.getElementById('journey-map-wrap');

  if (!intro) return;

  const hasSeenIntro = sessionStorage.getItem('destinoItaliaIntroSeen') === 'true';
  if (hasSeenIntro || REDUCED_MOTION) {
    intro.classList.add('hidden');
    document.body.classList.remove('intro-active');
    if (mainContent) mainContent.classList.add('visible');
    triggerRevealAnimations();
    return;
  }

  document.body.classList.add('intro-active');

  if (!startBtn) return;

  startBtn.addEventListener('click', () => {
    startBtn.disabled = true;
    if (cinemaContent) cinemaContent.classList.add('hide');

    if (journeyScene) {
      journeyScene.classList.add('active');
      journeyScene.setAttribute('aria-hidden', 'false');
    }

    if (!REDUCED_MOTION && routePath && plane && mapWrap) {
      animatePlaneAlongRoute(routePath, plane, mapWrap, IS_MOBILE ? 2000 : ROUTE_MS);
    }

    setTimeout(() => {
      if (journeyScene) journeyScene.classList.add('dim');
      if (journeyPhrase) journeyPhrase.classList.add('visible');
    }, IS_MOBILE ? 2100 : ROUTE_MS);

    setTimeout(() => {
      intro.classList.add('exit', 'hidden');
      sessionStorage.setItem('destinoItaliaIntroSeen', 'true');
      document.body.classList.remove('intro-active');
      if (mainContent) mainContent.classList.add('visible');
      triggerRevealAnimations();
    }, (IS_MOBILE ? 2100 : ROUTE_MS) + PHRASE_MS);
  });
}

function animatePlaneAlongRoute(path, plane, wrap, duration) {
  const svg = path.closest('svg');
  if (!svg) return;

  plane.style.opacity = '1';
  const len = path.getTotalLength();
  const start = performance.now();

  const frame = now => {
    const t = Math.min((now - start) / duration, 1);
    const eased = easeInOutCubic(t);
    const at = len * eased;
    const pt = path.getPointAtLength(at);
    const ptAhead = path.getPointAtLength(Math.min(at + 3, len));
    const angle = (Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x) * 180) / Math.PI;

    const svgRect = svg.getBoundingClientRect();
    const wrapRect = wrap.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;

    const x = ((pt.x - vb.x) / vb.width) * svgRect.width + svgRect.left - wrapRect.left;
    const y = ((pt.y - vb.y) / vb.height) * svgRect.height + svgRect.top - wrapRect.top;

    plane.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${angle + 90}deg)`;

    if (t < 1) requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/* ---- Lazy load background images ---- */
function initLazyBackgrounds() {
  const lazyEls = document.querySelectorAll('.lazy-bg[data-bg]');
  if (!lazyEls.length) return;

  const loadBg = el => {
    const url = el.dataset.bg;
    if (!url || el.classList.contains('is-loaded')) return;
    const img = new Image();
    img.onload = () => {
      el.style.backgroundImage = `url('${url}')`;
      el.classList.add('is-loaded');
    };
    img.src = url;
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            loadBg(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '120px' }
    );
    lazyEls.forEach(el => observer.observe(el));
  } else {
    lazyEls.forEach(loadBg);
  }
}

/* ---- Card tilt (desktop only) ---- */
function initCardEffects() {
  document.querySelectorAll('.premium-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -3;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 3;
      card.style.setProperty('--tilt-x', `${rotateX}deg`);
      card.style.setProperty('--tilt-y', `${rotateY}deg`);
      card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}

/* ---- Navigation ---- */
function initNavigation() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (nav) {
    const updateNav = () => nav.classList.toggle('scrolled', window.scrollY > 20);
    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
  }

  if (toggle && navLinks) {
    const setMenuOpen = isOpen => {
      toggle.classList.toggle('active', isOpen);
      navLinks.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      if (nav) nav.classList.toggle('menu-open', isOpen);
      document.body.classList.toggle('intro-active', isOpen);
    };

    toggle.addEventListener('click', () => {
      setMenuOpen(!navLinks.classList.contains('open'));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenuOpen(false);
        toggle.focus();
      }
    });
  }
}

/* ---- Scroll Reveal ---- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach(el => observer.observe(el));
}

function triggerRevealAnimations() {
  document.querySelectorAll('.reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), REDUCED_MOTION ? 0 : i * 40);
  });
}

/* ---- Parallax leve (hero apenas) ---- */
function initParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  let ticking = false;
  const update = () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBg.style.transform = `translate3d(0, ${scrolled * 0.15}px, 0) scale(1.05)`;
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
}

/* ---- Active Nav ---- */
function initActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ---- Contact Form ---- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const success = document.getElementById('form-success');
    if (success) {
      success.classList.add('show');
      form.reset();
      setTimeout(() => success.classList.remove('show'), 5000);
    }
  });
}

/* ---- Smooth anchor scroll ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
    }
  });
});
