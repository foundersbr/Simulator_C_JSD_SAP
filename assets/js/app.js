/* Main Application Initialization */
(function () {
  'use strict';

  // ==========================================================================
  // Application Bootstrap
  // ==========================================================================
  document.addEventListener('DOMContentLoaded', function () {
    // Initialize i18n first
    if (window.I18N) {
      window.I18N.init();
    }

    // Detect which page we're on
    const isHome = document.getElementById('certGrid') !== null;
    const isExam = document.getElementById('examScreen') !== null;
    const isFlashcards = document.getElementById('flashcardArea') !== null;

    if (isHome) {
      initHomePage();
    } else if (isExam) {
      initExamPage();
    } else if (isFlashcards) {
      initFlashcardsPage();
    }

    // Shared: Theme toggle
    initThemeToggle();

    // Shared: Language selector (handled by i18n.js)
  });

  // ==========================================================================
  // Home Page Initialization
  // ==========================================================================
  function initHomePage() {
    // Home page is handled by home.js
    // Just ensure cert cards are clickable
    const certCards = document.querySelectorAll('.cert-card');
    certCards.forEach(function (card) {
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  // ==========================================================================
  // Exam Page Initialization
  // ==========================================================================
  function initExamPage() {
    // Engine is initialized in engine.js
    // This just ensures everything is wired up
    if (window.ExamEngine) {
      window.ExamEngine.init();
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', function (e) {
      // Only handle shortcuts when exam screen is active
      const examScreen = document.getElementById('examScreen');
      if (!examScreen || examScreen.hidden) return;

      // Ignore if typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.key) {
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          const prevBtn = document.getElementById('prevBtn');
          if (prevBtn && !prevBtn.disabled) prevBtn.click();
          break;
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault();
          const nextBtn = document.getElementById('nextBtn');
          if (nextBtn && !nextBtn.disabled) nextBtn.click();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          const flagBtn = document.getElementById('flagBtn');
          if (flagBtn) flagBtn.click();
          break;
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
          // Quick select option 1-5
          const options = document.querySelectorAll('.options .option');
          const idx = parseInt(e.key, 10) - 1;
          if (options[idx]) {
            const input = options[idx].querySelector('input');
            if (input && !input.disabled) {
              input.click();
            }
          }
          break;
      }
    });
  }

  // ==========================================================================
  // Flashcards Page Initialization
  // ==========================================================================
  function initFlashcardsPage() {
    if (window.FlashcardsApp) {
      window.FlashcardsApp.init();
    }
  }

  // ==========================================================================
  // Theme Toggle (Shared)
  // ==========================================================================
  function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    // Load saved theme
    const savedTheme = localStorage.getItem('cjsd-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    toggle.addEventListener('click', function () {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('cjsd-theme', newTheme);
      updateThemeIcon(newTheme);

      // Notify i18n if it has theme-aware strings
      if (window.I18N && window.I18N.onThemeChange) {
        window.I18N.onThemeChange(newTheme);
      }
    });

    function updateThemeIcon(theme) {
      const isDark = theme === 'dark';
      toggle.setAttribute('aria-pressed', isDark);
      toggle.innerHTML = isDark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  // ==========================================================================
  // Utility: Toast Notifications (Shared)
  // ==========================================================================
  window.showToast = function (message, type) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = 'toast';
    if (type) toast.classList.add('toast-' + type);
    toast.hidden = false;

    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 3000);
  };

})();