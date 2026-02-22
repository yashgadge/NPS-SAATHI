/**
 * NPS Saathi - About Page JS
 * Architecture diagram animation and interactions
 */

(function () {
  'use strict';

  function initArchDiagram() {
    const layers = document.querySelectorAll('.arch-layer');
    if (!layers.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, index * 120);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    layers.forEach((layer, i) => {
      layer.style.opacity = '0';
      layer.style.transform = 'translateY(20px)';
      layer.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
      observer.observe(layer);
    });
  }

  function initTechStack() {
    const techItems = document.querySelectorAll('.tech-item');
    techItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        item.style.transform = 'scale(1.05)';
      });
      item.addEventListener('mouseleave', () => {
        item.style.transform = 'scale(1)';
      });
    });
  }

  function initConsentModal() {
    const consentBtn = document.getElementById('consentBtn');
    if (consentBtn) {
      consentBtn.addEventListener('click', () => {
        const saved = localStorage.getItem('nps_consent');
        if (!saved) {
          localStorage.setItem('nps_consent', 'true');
          consentBtn.textContent = '✅ Consent Given';
          consentBtn.disabled = true;
          consentBtn.className = 'btn btn-secondary';
          if (window.showToast) window.showToast('Thank you for your consent! 🎉');
        }
      });

      // Check if already consented
      if (localStorage.getItem('nps_consent') === 'true') {
        consentBtn.textContent = '✅ Consent Already Given';
        consentBtn.disabled = true;
        consentBtn.className = 'btn btn-secondary';
      }
    }
  }

  function init() {
    initArchDiagram();
    initTechStack();
    initConsentModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
