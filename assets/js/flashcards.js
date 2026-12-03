/* Flashcards Study Mode */
(function () {
  'use strict';

  // ==========================================================================
  // Flashcards Application State
  // ==========================================================================
  const state = {
    cards: [],
    filteredCards: [],
    currentIndex: 0,
    isFlipped: false,
    filters: {
      scenario: 'all',
      status: 'all',
      domain: 'all'
    },
    progress: {}
  };

  // ==========================================================================
  // DOM Elements
  // ==========================================================================
  let elements = {};

  function cacheElements() {
    elements = {
      flashcard: document.getElementById('flashcard'),
      fcQuestion: document.getElementById('fcQuestion'),
      fcAnswer: document.getElementById('fcAnswer'),
      fcExplanation: document.getElementById('fcExplanation'),
      fcMetaFront: document.getElementById('fcMetaFront'),
      fcMetaBack: document.getElementById('fcMetaBack'),
      fcPrevBtn: document.getElementById('fcPrevBtn'),
      fcNextBtn: document.getElementById('fcNextBtn'),
      fcFlipBtn: document.getElementById('fcFlipBtn'),
      filterScenario: document.getElementById('filterScenario'),
      filterStatus: document.getElementById('filterStatus'),
      filterDomain: document.getElementById('filterDomain'),
      resetProgressBtn: document.getElementById('resetProgressBtn'),
      shuffleBtn: document.getElementById('shuffleBtn'),
      statTotal: document.getElementById('statTotal'),
      statReviewed: document.getElementById('statReviewed'),
      statMastered: document.getElementById('statMastered'),
      progressGrid: document.getElementById('progressGrid'),
      toast: document.getElementById('toast'),
      confirmDialog: document.getElementById('confirmDialog'),
      confirmText: document.getElementById('confirmText'),
      confirmWarn: document.getElementById('confirmWarn')
    };
  }

  // ==========================================================================
  // Initialization
  // ==========================================================================
  window.FlashcardsApp = {
    init: function () {
      cacheElements();
      buildCards();
      loadProgress();
      populateFilters();
      applyFilters();
      renderCard();
      updateStats();
      updateProgressGrid();
      bindEvents();
    }
  };

  // ==========================================================================
  // Build Cards from Question Banks
  // ==========================================================================
  function buildCards() {
    const banks = window.CC_BANKS;
    if (!banks) return;

    let cardId = 0;
    Object.values(banks).forEach(function (bank) {
      if (!bank.concepts) return;
      bank.concepts.forEach(function (concept) {
        const lang = window.I18N ? window.I18N.getCurrentLang() : 'pt';
        const t = concept.t[lang] || concept.t.en || [];
        if (t.length < 2) return;

        state.cards.push({
          id: cardId++,
          bankId: bank.id,
          conceptId: concept.id,
          scenario: concept.scenario,
          domain: concept.domain,
          question: t[0],
          answer: t[1],
          explanation: t[5] || t[4] || '',
          options: t.slice(1, 5),
          multi: concept.multi || false
        });
      });
    });
  }

  // ==========================================================================
  // Progress Persistence
  // ==========================================================================
  const PROGRESS_KEY = 'cjsd-flashcards-progress';

  function loadProgress() {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) {
        state.progress = JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to load flashcard progress:', e);
      state.progress = {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.progress));
    } catch (e) {
      console.warn('Failed to save flashcard progress:', e);
    }
  }

  function getCardProgress(cardId) {
    return state.progress[cardId] || { status: 'new', reviews: 0, lastReview: 0, easeFactor: 2.5, interval: 0 };
  }

  function updateCardProgress(cardId, quality) {
    // SM-2 algorithm (simplified)
    const p = getCardProgress(cardId);
    const now = Date.now();

    if (quality >= 3) {
      // Correct answer
      if (p.reviews === 0) {
        p.interval = 1;
      } else if (p.reviews === 1) {
        p.interval = 6;
      } else {
        p.interval = Math.round(p.interval * p.easeFactor);
      }
      p.reviews++;
      p.easeFactor = Math.max(1.3, p.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
      p.status = p.reviews >= 3 ? 'mastered' : 'learning';
    } else {
      // Incorrect answer
      p.interval = 1;
      p.reviews = 0;
      p.easeFactor = Math.max(1.3, p.easeFactor - 0.2);
      p.status = 'new';
    }
    p.lastReview = now;
    state.progress[cardId] = p;
    saveProgress();
  }

  // ==========================================================================
  // Filter Population
  // ==========================================================================
  function populateFilters() {
    const scenarios = [...new Set(state.cards.map(c => c.scenario))].sort();
    const domains = [...new Set(state.cards.map(c => c.domain))].sort();

    const i18n = window.I18N;
    const getScenarioName = (key) => i18n ? i18n.t('scenario.' + key) || key : key;
    const getDomainName = (key) => i18n ? i18n.t('domain.' + key) || key : key;

    // Scenario filter
    elements.filterScenario.innerHTML = '<option value="all" data-i18n="all"></option>' +
      scenarios.map(s => '<option value="' + s + '">' + getScenarioName(s) + '</option>').join('');

    // Domain filter
    elements.filterDomain.innerHTML = '<option value="all" data-i18n="all"></option>' +
      domains.map(d => '<option value="' + d + '">' + getDomainName(d) + '</option>').join('');

    // Re-translate if i18n loaded
    if (i18n) i18n.translatePage();
  }

  // ==========================================================================
  // Filter Application
  // ==========================================================================
  function applyFilters() {
    state.filteredCards = state.cards.filter(function (card) {
      const prog = getCardProgress(card.id);

      if (state.filters.scenario !== 'all' && card.scenario !== state.filters.scenario) return false;
      if (state.filters.domain !== 'all' && card.domain !== state.filters.domain) return false;
      if (state.filters.status !== 'all' && prog.status !== state.filters.status) return false;

      return true;
    });

    // Reset to first card
    state.currentIndex = 0;
    state.isFlipped = false;
    renderCard();
    updateStats();
  }

  // ==========================================================================
  // Card Rendering
  // ==========================================================================
  function renderCard() {
    if (state.filteredCards.length === 0) {
      elements.fcQuestion.textContent = window.I18N ? window.I18N.t('noCardsMatch') : 'Nenhum card corresponde aos filtros';
      elements.fcAnswer.textContent = '';
      elements.fcExplanation.textContent = '';
      elements.fcMetaFront.textContent = '';
      elements.fcMetaBack.textContent = '';
      elements.flashcard.classList.remove('flipped');
      elements.fcPrevBtn.disabled = true;
      elements.fcNextBtn.disabled = true;
      elements.fcFlipBtn.disabled = true;
      return;
    }

    elements.fcPrevBtn.disabled = false;
    elements.fcNextBtn.disabled = false;
    elements.fcFlipBtn.disabled = false;

    const card = state.filteredCards[state.currentIndex];
    const prog = getCardProgress(card.id);
    const i18n = window.I18N;
    const lang = i18n ? i18n.getCurrentLang() : 'pt';

    // Determine scenario/domain display names
    const scenarioName = i18n ? i18n.t('scenario.' + card.scenario) || card.scenario : card.scenario;
    const domainName = i18n ? i18n.t('domain.' + card.domain) || card.domain : card.domain;
    const statusName = i18n ? i18n.t('status.' + prog.status) || prog.status : prog.status;

    // Front side
    elements.fcQuestion.textContent = card.question;
    elements.fcMetaFront.innerHTML = '<span class="badge" style="background: var(--sap-teal-light); color: var(--sap-teal);">' + scenarioName + '</span>' +
      '<span class="badge" style="background: var(--info-bg); color: var(--info);">' + domainName + '</span>' +
      '<span class="badge" style="background: var(--bg-subtle); color: var(--fg-muted);">' + statusName + '</span>';

    // Back side
    elements.fcAnswer.textContent = card.answer;
    if (card.explanation) {
      elements.fcExplanation.innerHTML = '<strong>' + (i18n ? i18n.t('explanation') : 'Explicação') + ':</strong> ' + card.explanation;
    } else {
      elements.fcExplanation.textContent = '';
    }
    elements.fcMetaBack.innerHTML = '<span class="badge" style="background: var(--sap-teal-light); color: var(--sap-teal);">' + scenarioName + '</span>' +
      '<span class="badge" style="background: var(--info-bg); color: var(--info);">' + domainName + '</span>';

    // Flip state
    if (state.isFlipped) {
      elements.flashcard.classList.add('flipped');
    } else {
      elements.flashcard.classList.remove('flipped');
    }
  }

  // ==========================================================================
  // Statistics & Progress Grid
  // ==========================================================================
  function updateStats() {
    const total = state.cards.length;
    let reviewed = 0;
    let mastered = 0;

    state.cards.forEach(function (card) {
      const prog = getCardProgress(card.id);
      if (prog.reviews > 0) reviewed++;
      if (prog.status === 'mastered') mastered++;
    });

    elements.statTotal.textContent = total;
    elements.statReviewed.textContent = reviewed;
    elements.statMastered.textContent = mastered;
  }

  function updateProgressGrid() {
    const scenarios = [...new Set(state.cards.map(c => c.scenario))].sort();
    const i18n = window.I18N;

    elements.progressGrid.innerHTML = scenarios.map(function (scenario) {
      const scenarioCards = state.cards.filter(c => c.scenario === scenario);
      const total = scenarioCards.length;
      let reviewed = 0;
      let mastered = 0;

      scenarioCards.forEach(function (card) {
        const prog = getCardProgress(card.id);
        if (prog.reviews > 0) reviewed++;
        if (prog.status === 'mastered') mastered++;
      });

      const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
      const scenarioName = i18n ? i18n.t('scenario.' + scenario) || scenario : scenario;

      return '<div class="progress-item">' +
        '<div class="progress-label">' + scenarioName + '</div>' +
        '<div class="progress-value">' + mastered + '/' + total + '</div>' +
        '<div class="progress-bar"><div class="progress-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div style="font-size:var(--text-xs);color:var(--fg-subtle)">' + pct + '% ' + (i18n ? i18n.t('mastered') : 'dominado') + '</div>' +
        '</div>';
    }).join('');
  }

  // ==========================================================================
  // Navigation
  // ==========================================================================
  function nextCard() {
    if (state.filteredCards.length === 0) return;
    state.currentIndex = (state.currentIndex + 1) % state.filteredCards.length;
    state.isFlipped = false;
    renderCard();
  }

  function prevCard() {
    if (state.filteredCards.length === 0) return;
    state.currentIndex = (state.currentIndex - 1 + state.filteredCards.length) % state.filteredCards.length;
    state.isFlipped = false;
    renderCard();
  }

  function flipCard() {
    if (state.filteredCards.length === 0) return;
    state.isFlipped = !state.isFlipped;
    renderCard();
  }

  function shuffleCards() {
    // Fisher-Yates shuffle
    for (let i = state.filteredCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [state.filteredCards[i], state.filteredCards[j]] = [state.filteredCards[j], state.filteredCards[i]];
    }
    state.currentIndex = 0;
    state.isFlipped = false;
    renderCard();
    showToast(window.I18N ? window.I18N.t('cardsShuffled') : 'Cards embaralhados');
  }

  // ==========================================================================
  // Event Binding
  // ==========================================================================
  function bindEvents() {
    // Navigation
    elements.fcNextBtn.addEventListener('click', nextCard);
    elements.fcPrevBtn.addEventListener('click', prevCard);
    elements.fcFlipBtn.addEventListener('click', flipCard);

    // Click card to flip
    elements.flashcard.addEventListener('click', function (e) {
      // Don't flip if clicking on interactive elements
      if (e.target.closest('button, select, a')) return;
      flipCard();
    });

    // Keyboard
    document.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.key) {
        case 'ArrowRight':
        case ' ':
        case 'Enter':
          e.preventDefault();
          if (!state.isFlipped) {
            flipCard();
          } else {
            nextCard();
          }
          break;
        case 'ArrowLeft':
          e.preventDefault();
          prevCard();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          flipCard();
          break;
      }
    });

    // Filters
    elements.filterScenario.addEventListener('change', function () {
      state.filters.scenario = this.value;
      applyFilters();
    });
    elements.filterStatus.addEventListener('change', function () {
      state.filters.status = this.value;
      applyFilters();
    });
    elements.filterDomain.addEventListener('change', function () {
      state.filters.domain = this.value;
      applyFilters();
    });

    // Actions
    elements.shuffleBtn.addEventListener('click', shuffleCards);

    elements.resetProgressBtn.addEventListener('click', function () {
      elements.confirmText.textContent = window.I18N ? window.I18N.t('confirmResetText') : 'Isso apagará todo seu progresso de revisão (status, intervalos, revisões).';
      elements.confirmWarn.textContent = window.I18N ? window.I18N.t('confirmResetWarn') : 'Esta ação não pode ser desfeita.';
      elements.confirmDialog.showModal();
    });

    elements.confirmDialog.addEventListener('close', function () {
      if (elements.confirmDialog.returnValue === 'confirm') {
        resetAllProgress();
      }
    });

    // Track review when card is flipped
    elements.flashcard.addEventListener('transitionend', function () {
      if (state.isFlipped && state.filteredCards.length > 0) {
        const card = state.filteredCards[state.currentIndex];
        const prog = getCardProgress(card.id);
        if (prog.reviews === 0) {
          // First time seeing this card - mark as reviewed with neutral quality
          updateCardProgress(card.id, 3);
          updateStats();
          updateProgressGrid();
        }
      }
    });
  }

  function resetAllProgress() {
    state.progress = {};
    saveProgress();
    updateStats();
    updateProgressGrid();
    renderCard();
    showToast(window.I18N ? window.I18N.t('progressReset') : 'Progresso reiniciado');
  }

  // ==========================================================================
  // Toast Helper
  // ==========================================================================
  function showToast(message) {
    if (window.showToast) {
      window.showToast(message);
    } else if (elements.toast) {
      elements.toast.textContent = message;
      elements.toast.hidden = false;
      setTimeout(function () { elements.toast.hidden = true; }, 3000);
    }
  }

  // ==========================================================================
  // Language Change Handler
  // ==========================================================================
  // Listen for language changes to rebuild UI
  if (window.I18N) {
    const originalSetLang = window.I18N.setLanguage;
    window.I18N.setLanguage = function (lang) {
      originalSetLang.call(this, lang);
      // Rebuild cards with new language
      buildCards();
      populateFilters();
      applyFilters();
      renderCard();
    };
  }

})();