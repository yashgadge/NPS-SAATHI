/**
 * NPS Saathi - Settings JS
 * Language toggle, accessibility, preferences
 */

(function () {
  'use strict';

  // ─── Translation Data ──────────────────────────────────────────────
  const translations = {
    en: {
      nav_home: 'Home',
      nav_chat: 'Chat',
      nav_dashboard: 'Dashboard',
      nav_optimizer: 'Optimizer',
      nav_risk: 'Risk Sim',
      nav_insights: 'Insights',
      nav_settings: 'Settings',
      nav_about: 'About',
      hero_title: 'Your Personal AI Pension Companion',
      hero_subtitle: 'Understand your NPS journey, optimize contributions, and secure your retirement future.',
      btn_start_chat: 'Start Talking to NPS Saathi',
      btn_view_dashboard: 'View Dashboard',
      footer_copy: '© 2026 NPS Saathi · Built for PFRDA Hackathon',
      settings_title: 'Settings',
      settings_language: 'Language Settings',
      settings_display: 'Display Settings',
      settings_font_size: 'Font Size',
      settings_high_contrast: 'High Contrast Mode',
      settings_reduced_motion: 'Reduced Motion',
      settings_notifications: 'Notifications',
      settings_session: 'Session',
      settings_clear_session: 'Clear All Session Data',
      settings_your_name: 'Your Name',
      settings_save: 'Save Settings',
    },
    hi: {
      nav_home: 'होम',
      nav_chat: 'चैट',
      nav_dashboard: 'डैशबोर्ड',
      nav_optimizer: 'ऑप्टिमाइज़र',
      nav_risk: 'जोखिम सिम',
      nav_insights: 'अंतर्दृष्टि',
      nav_settings: 'सेटिंग्स',
      nav_about: 'परिचय',
      hero_title: 'आपका व्यक्तिगत AI पेंशन साथी',
      hero_subtitle: 'अपनी NPS यात्रा को समझें, योगदान बढ़ाएं और अपने भविष्य को सुरक्षित करें।',
      btn_start_chat: 'NPS साथी से बात करें',
      btn_view_dashboard: 'डैशबोर्ड देखें',
      footer_copy: '© 2026 NPS साथी · PFRDA हैकाथॉन के लिए बनाया गया',
      settings_title: 'सेटिंग्स',
      settings_language: 'भाषा सेटिंग्स',
      settings_display: 'प्रदर्शन सेटिंग्स',
      settings_font_size: 'फ़ॉन्ट आकार',
      settings_high_contrast: 'उच्च कंट्रास्ट मोड',
      settings_reduced_motion: 'कम गति',
      settings_notifications: 'सूचनाएं',
      settings_session: 'सत्र',
      settings_clear_session: 'सभी सत्र डेटा मिटाएं',
      settings_your_name: 'आपका नाम',
      settings_save: 'सेटिंग्स सहेजें',
    },
    mr: {
      nav_home: 'मुखपृष्ठ',
      nav_chat: 'चॅट',
      nav_dashboard: 'डॅशबोर्ड',
      nav_optimizer: 'ऑप्टिमायझर',
      nav_risk: 'जोखीम सिम',
      nav_insights: 'अंतर्दृष्टी',
      nav_settings: 'सेटिंग्ज',
      nav_about: 'आमच्याबद्दल',
      hero_title: 'तुमचा वैयक्तिक AI पेन्शन साथी',
      hero_subtitle: 'तुमची NPS यात्रा समजून घ्या, योगदान वाढवा आणि निवृत्तीचे भविष्य सुरक्षित करा.',
      btn_start_chat: 'NPS साथीशी बोला',
      btn_view_dashboard: 'डॅशबोर्ड पहा',
      footer_copy: '© 2026 NPS साथी · PFRDA हॅकेथॉनसाठी बनवले',
      settings_title: 'सेटिंग्ज',
      settings_language: 'भाषा सेटिंग्ज',
      settings_display: 'प्रदर्शन सेटिंग्ज',
      settings_font_size: 'फॉन्ट आकार',
      settings_high_contrast: 'उच्च कॉन्ट्रास्ट मोड',
      settings_reduced_motion: 'कमी गती',
      settings_notifications: 'सूचना',
      settings_session: 'सत्र',
      settings_clear_session: 'सर्व सत्र डेटा साफ करा',
      settings_your_name: 'तुमचे नाव',
      settings_save: 'सेटिंग्ज जतन करा',
    }
  };

  let currentLang = 'en';

  // ─── Apply Translations ────────────────────────────────────────────
  function applyTranslations(lang) {
    currentLang = lang;
    const t = translations[lang] || translations.en;

    // Nav links
    const navLinks = document.querySelectorAll('.nav-links a');
    const navKeys = ['nav_home', 'nav_chat', 'nav_dashboard', 'nav_optimizer', 'nav_risk', 'nav_insights', 'nav_settings', 'nav_about'];
    navLinks.forEach((link, i) => {
      if (navKeys[i] && t[navKeys[i]]) link.textContent = t[navKeys[i]];
    });

    // Elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });

    // Save language preference
    try { localStorage.setItem('nps_language', lang); } catch (e) {}
  }

  // ─── Font Size ─────────────────────────────────────────────────────
  function applyFontSize(size) {
    const fontSizes = { small: '14px', medium: '16px', large: '18px', xlarge: '20px' };
    document.documentElement.style.fontSize = fontSizes[size] || '16px';
    try { localStorage.setItem('nps_fontSize', size); } catch (e) {}

    // Update active button state
    document.querySelectorAll('.font-size-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.size === size);
    });
  }

  // ─── High Contrast ─────────────────────────────────────────────────
  function applyHighContrast(enabled) {
    document.body.classList.toggle('high-contrast', enabled);
    try { localStorage.setItem('nps_highContrast', enabled); } catch (e) {}
  }

  // ─── Reduced Motion ────────────────────────────────────────────────
  function applyReducedMotion(enabled) {
    document.body.classList.toggle('reduce-motion', enabled);
    try { localStorage.setItem('nps_reducedMotion', enabled); } catch (e) {}
  }

  // ─── Load saved settings ───────────────────────────────────────────
  function loadSavedSettings() {
    try {
      const lang = localStorage.getItem('nps_language') || 'en';
      const fontSize = localStorage.getItem('nps_fontSize') || 'medium';
      const highContrast = localStorage.getItem('nps_highContrast') === 'true';
      const reducedMotion = localStorage.getItem('nps_reducedMotion') === 'true';

      applyTranslations(lang);
      applyFontSize(fontSize);
      applyHighContrast(highContrast);
      applyReducedMotion(reducedMotion);

      // Update UI controls if on settings page
      updateSettingsUI(lang, fontSize, highContrast, reducedMotion);
    } catch (e) {}
  }

  function updateSettingsUI(lang, fontSize, highContrast, reducedMotion) {
    // Language options
    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });

    // Font size buttons
    document.querySelectorAll('.font-size-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.size === fontSize);
    });

    // Toggles
    const hcToggle = document.getElementById('highContrastToggle');
    if (hcToggle) hcToggle.checked = highContrast;

    const rmToggle = document.getElementById('reducedMotionToggle');
    if (rmToggle) rmToggle.checked = reducedMotion;

    // User name
    const nameInput = document.getElementById('settingsName');
    if (nameInput) {
      try { nameInput.value = JSON.parse(localStorage.getItem('nps_userName') || '""'); } catch (e) {}
    }
  }

  // ─── Init Settings Page ────────────────────────────────────────────
  function initSettingsPage() {
    // Language options
    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.addEventListener('click', () => {
        const lang = opt.dataset.lang;
        document.querySelectorAll('.lang-option').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        applyTranslations(lang);
        showToast('Language updated to ' + opt.querySelector('.lang-name').textContent);
      });
    });

    // Font size buttons
    document.querySelectorAll('.font-size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyFontSize(btn.dataset.size);
        showToast('Font size updated');
      });
    });

    // High contrast toggle
    const hcToggle = document.getElementById('highContrastToggle');
    if (hcToggle) {
      hcToggle.addEventListener('change', () => {
        applyHighContrast(hcToggle.checked);
        showToast(hcToggle.checked ? 'High contrast mode enabled' : 'High contrast mode disabled');
      });
    }

    // Reduced motion toggle
    const rmToggle = document.getElementById('reducedMotionToggle');
    if (rmToggle) {
      rmToggle.addEventListener('change', () => {
        applyReducedMotion(rmToggle.checked);
        showToast(rmToggle.checked ? 'Reduced motion enabled' : 'Reduced motion disabled');
      });
    }

    // Save name
    const saveNameBtn = document.getElementById('saveNameBtn');
    if (saveNameBtn) {
      saveNameBtn.addEventListener('click', () => {
        const nameInput = document.getElementById('settingsName');
        if (nameInput && nameInput.value.trim()) {
          Utils.saveSession('userName', nameInput.value.trim());
          showToast('Name saved: ' + nameInput.value.trim());
        }
      });
    }

    // Clear session button
    const clearBtn = document.getElementById('clearSessionBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (confirm('Are you sure? All your saved data will be deleted.')) {
          Utils.clearAllSession();
          showToast('Session data cleared');
          setTimeout(() => window.location.reload(), 1000);
        }
      });
    }

    // Notification toggles (mock)
    document.querySelectorAll('.notif-toggle').forEach(toggle => {
      toggle.addEventListener('change', () => {
        showToast(toggle.checked ? '🔔 Notifications enabled (demo)' : '🔕 Notifications disabled');
      });
    });
  }

  // ─── Toast notification ────────────────────────────────────────────
  function showToast(message) {
    let toast = document.getElementById('settingsToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'settingsToast';
      toast.style.cssText = `
        position: fixed; bottom: 2rem; right: 2rem; z-index: 9999;
        background: var(--accent-teal); color: white;
        padding: 0.75rem 1.5rem; border-radius: 10px;
        font-size: 0.9rem; font-weight: 600;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        transform: translateY(100px); opacity: 0;
        transition: all 0.3s ease;
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
    setTimeout(() => {
      toast.style.transform = 'translateY(100px)';
      toast.style.opacity = '0';
    }, 2500);
  }

  // Make showToast globally available
  window.showToast = showToast;

  // ─── Init ──────────────────────────────────────────────────────────
  function init() {
    loadSavedSettings();
    // Only init settings page interactions if on settings page
    if (document.body.getAttribute('data-page') === 'settings' ||
        document.querySelector('.settings-page')) {
      initSettingsPage();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose
  window.AppSettings = { applyTranslations, applyFontSize, applyHighContrast, showToast, translations };
})();
