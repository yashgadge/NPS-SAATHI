/**
 * NPS Saathi - Main JS
 * App initialization, nav, theme toggle, localStorage
 */

(function () {
  'use strict';

  // ─── Theme Management ─────────────────────────────────────────────
  const THEME_KEY = 'nps_theme';

  function getStoredTheme() {
    try { return localStorage.getItem(THEME_KEY) || 'light'; } catch (e) { return 'light'; }
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    // Also update body class for high-contrast check
    document.body.classList.toggle('dark-mode', theme === 'dark');
  }

  function initTheme() {
    const saved = getStoredTheme();
    setTheme(saved);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    setTheme(current === 'dark' ? 'light' : 'dark');
  }

  // ─── Mobile Nav ────────────────────────────────────────────────────
  function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      hamburger.textContent = isOpen ? '✕' : '☰';
    });

    // Close nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.textContent = '☰';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger.textContent = '☰';
      }
    });
  }

  // ─── Active Nav Link ───────────────────────────────────────────────
  function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === currentPage || 
        (currentPage === '' && href === 'index.html'));
    });
  }

  // ─── Personalized Greeting ─────────────────────────────────────────
  function loadPersonalization() {
    const nameEl = document.getElementById('userName');
    const greetingEl = document.getElementById('greeting');
    const name = Utils && Utils.loadSession ? Utils.loadSession('userName', '') : '';

    if (nameEl) nameEl.textContent = name || 'Friend';
    if (greetingEl) {
      const hour = new Date().getHours();
      let timeGreeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
      greetingEl.textContent = name ? `${timeGreeting}, ${name}!` : `${timeGreeting}!`;
    }
  }

  // ─── Page Animations ───────────────────────────────────────────────
  function initPageAnimations() {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.observe-animate').forEach(el => observer.observe(el));
  }

  // ─── Navbar scroll shadow ──────────────────────────────────────────
  function initNavScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
      navbar.style.boxShadow = window.scrollY > 10
        ? 'var(--shadow-lg)'
        : 'var(--shadow)';
    }, { passive: true });
  }

  // ─── Load accessibility settings ──────────────────────────────────
  function loadAccessibility() {
    try {
      const fontSize = localStorage.getItem('nps_fontSize') || 'medium';
      const fontSizes = { small: '14px', medium: '16px', large: '18px', xlarge: '20px' };
      document.documentElement.style.fontSize = fontSizes[fontSize] || '16px';

      if (localStorage.getItem('nps_highContrast') === 'true') {
        document.body.classList.add('high-contrast');
      }
      if (localStorage.getItem('nps_reducedMotion') === 'true') {
        document.body.classList.add('reduce-motion');
      }
    } catch (e) {}
  }

  // ─── Init ──────────────────────────────────────────────────────────
  function init() {
    initTheme();
    loadAccessibility();

    // Theme toggle button
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    initMobileNav();
    setActiveNav();

    // Wait for Utils to be available
    if (typeof Utils !== 'undefined') {
      loadPersonalization();
    } else {
      document.addEventListener('DOMContentLoaded', loadPersonalization);
    }

    initPageAnimations();
    initNavScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose for other scripts
  window.AppMain = { setTheme, toggleTheme, getStoredTheme };
})();
