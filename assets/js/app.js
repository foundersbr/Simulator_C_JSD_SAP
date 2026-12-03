/* Main Application Initialization */
(function () {
  'use strict';

  // ==========================================================================
  // Application Bootstrap
  // ==========================================================================
  document.addEventListener('DOMContentLoaded', function () {
    // Detect which page we're on
    const isHome = document.getElementById('certGrid') !== null;
    const isFlashcards = document.getElementById('flashcardArea') !== null;

    if (isHome) {
      initHomePage();
    } else if (isFlashcards) {
      initFlashcardsPage();
    }

    // Language and theme controls are initialized by i18n.js.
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
  // Flashcards Page Initialization
  // ==========================================================================
  function initFlashcardsPage() {
    if (window.FlashcardsApp) {
      window.FlashcardsApp.init();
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