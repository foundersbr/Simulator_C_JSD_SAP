/* Flashcards — study mode with SM-2 spaced repetition */
(function (root) {
  'use strict';

  const I18N = root.I18N;
  const SIM = root.CJSDSIM;
  const PROGRESS_KEY = 'cjsd-flashcards-progress-v2';
  const DAY_MS = 24 * 60 * 60 * 1000;
  const MASTERED_AFTER = 3;
  const STATUS_KEYS = { new: 'new', learning: 'learning', mastered: 'masteredStatus' };
  const QUALITY = { again: 1, good: 4 };

  // ------------------------------------------------------------ SM-2 (pure)
  const EMPTY_PROGRESS = Object.freeze({ status: 'new', reviews: 0, lastReview: 0, easeFactor: 2.5, interval: 0, due: 0 });

  /** Returns a new progress record after a review of `quality` (0-5). Never mutates `prev`. */
  function reviewCard(prev, quality, now) {
    const p = Object.assign({}, EMPTY_PROGRESS, prev);
    const ease = Math.max(1.3, p.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
    if (quality < 3) {
      return Object.assign({}, p, { reviews: 0, interval: 0, easeFactor: ease, status: 'learning', lastReview: now, due: now });
    }
    const reviews = p.reviews + 1;
    const interval = reviews === 1 ? 1 : reviews === 2 ? 6 : Math.round(p.interval * p.easeFactor);
    return Object.assign({}, p, {
      reviews,
      interval,
      easeFactor: ease,
      status: reviews >= MASTERED_AFTER ? 'mastered' : 'learning',
      lastReview: now,
      due: now + interval * DAY_MS
    });
  }

  SIM.flashcards = { reviewCard, EMPTY_PROGRESS };

  if (!root.document || !root.document.getElementById) return;

  // ------------------------------------------------------------------ state
  const state = {
    cards: [],
    order: [],          // card ids in study order (after filters)
    index: 0,
    flipped: false,
    filters: { domain: 'all', status: 'all' },
    progress: {}
  };
  const els = {};

  function esc(str) {
    return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function progressOf(id) {
    return state.progress[id] || EMPTY_PROGRESS;
  }

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      state.progress = saved && typeof saved === 'object' ? saved : {};
    } catch (e) {
      state.progress = {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.progress));
    } catch (e) {
      I18N.showToast('localStorage indisponível / unavailable', 'warn');
    }
  }

  // ------------------------------------------------------------------ cards
  function buildCards() {
    state.cards = [];
    Object.keys(root.CC_BANKS).forEach(bankId => {
      root.CC_BANKS[bankId].concepts.forEach(c => {
        if (!c.t || !(c.t.en || c.t.pt)) return;
        state.cards.push({ id: c.id, scenario: c.scenario, domain: c.domain, t: c.t, correct: SIM.correctOptions(c) });
      });
    });
  }

  function cardText(card) {
    const t = card.t[I18N.currentLang] || card.t.en;
    return {
      question: t[0],
      answer: card.correct.map(i => t[i + 1]).filter(Boolean).join(' / '),
      explanation: t[5] || (card.t.en && card.t.en[5]) || ''
    };
  }

  function domainLabel(id) {
    const meta = SIM.domainMeta[id];
    return meta ? I18N.t(meta.labelKey) : id;
  }

  function domainColor(id) {
    const meta = SIM.scenarioMeta[id];
    return meta ? meta.color : 'var(--accent)';
  }

  function applyFilters() {
    const { domain, status } = state.filters;
    state.order = state.cards
      .filter(c => (domain === 'all' || c.domain === domain) && (status === 'all' || progressOf(c.id).status === status))
      .sort((a, b) => progressOf(a.id).due - progressOf(b.id).due)
      .map(c => c.id);
    state.index = 0;
    state.flipped = false;
    render();
  }

  function currentCard() {
    const id = state.order[state.index];
    return state.cards.find(c => c.id === id) || null;
  }

  // ----------------------------------------------------------------- render
  function populateFilters() {
    const domains = I18N.examConfig.domains.map(d => d.id).filter(id => state.cards.some(c => c.domain === id));
    els.filterDomain.innerHTML = '<option value="all">' + esc(I18N.t('all')) + '</option>' +
      domains.map(d => '<option value="' + d + '">' + esc(domainLabel(d)) + '</option>').join('');
    els.filterDomain.value = state.filters.domain;
    els.filterStatus.innerHTML = ['all', 'new', 'learning', 'mastered']
      .map(s => '<option value="' + s + '">' + esc(I18N.t(s === 'all' ? 'all' : STATUS_KEYS[s])) + '</option>').join('');
    els.filterStatus.value = state.filters.status;
  }

  function chipsFor(card) {
    const status = progressOf(card.id).status;
    return '<span class="chip" style="--chip:' + domainColor(card.domain) + '">' + esc(domainLabel(card.domain)) + '</span>' +
      '<span class="status-tag status-' + status + '">' + esc(I18N.t(STATUS_KEYS[status])) + '</span>';
  }

  function render() {
    const card = currentCard();
    const empty = !card;
    els.flashcard.hidden = empty;
    els.fcEmpty.hidden = !empty;
    els.fcPrevBtn.disabled = empty || state.order.length < 2;
    els.fcNextBtn.disabled = empty || state.order.length < 2;
    els.fcFlipBtn.disabled = empty;
    els.fcRate.hidden = empty || !state.flipped;
    els.fcCounter.textContent = empty ? '' : I18N.t('cardCounter', { n: state.index + 1, total: state.order.length });

    if (!empty) {
      const text = cardText(card);
      els.fcQuestion.textContent = text.question;
      els.fcAnswer.textContent = text.answer;
      els.fcExplanation.innerHTML = text.explanation
        ? '<strong>' + esc(I18N.t('explanation')) + '.</strong> ' + esc(text.explanation)
        : '';
      els.fcMetaFront.innerHTML = chipsFor(card);
      els.fcMetaBack.innerHTML = chipsFor(card);
    }

    els.flashcard.classList.toggle('is-flipped', state.flipped);
    els.flashcard.setAttribute('aria-pressed', String(state.flipped));
    els.fcFront.setAttribute('aria-hidden', String(state.flipped));
    els.fcBack.setAttribute('aria-hidden', String(!state.flipped));
    renderStats();
  }

  function renderStats() {
    let reviewed = 0;
    let mastered = 0;
    state.cards.forEach(c => {
      const p = progressOf(c.id);
      if (p.lastReview) reviewed++;
      if (p.status === 'mastered') mastered++;
    });
    els.statTotal.textContent = state.cards.length;
    els.statReviewed.textContent = reviewed;
    els.statMastered.textContent = mastered;

    const domains = I18N.examConfig.domains.map(d => d.id).filter(id => state.cards.some(c => c.domain === id));
    els.progressGrid.innerHTML = domains.map(id => {
      const cards = state.cards.filter(c => c.domain === id);
      const done = cards.filter(c => progressOf(c.id).status === 'mastered').length;
      const seen = cards.filter(c => progressOf(c.id).lastReview).length;
      return '<li class="progress-row" style="--chip:' + domainColor(id) + '">' +
        '<span class="progress-name">' + esc(domainLabel(id)) + '</span>' +
        '<span class="progress-value">' + done + '/' + cards.length + '</span>' +
        '<span class="progress-bar" aria-hidden="true">' +
          '<span class="progress-seen" style="transform:scaleX(' + seen / cards.length + ')"></span>' +
          '<span class="progress-done" style="transform:scaleX(' + done / cards.length + ')"></span>' +
        '</span></li>';
    }).join('');
  }

  // ---------------------------------------------------------------- actions
  function flip() {
    if (!currentCard()) return;
    state.flipped = !state.flipped;
    render();
  }

  function move(step) {
    if (!state.order.length) return;
    state.index = (state.index + step + state.order.length) % state.order.length;
    state.flipped = false;
    render();
  }

  function rate(kind) {
    const card = currentCard();
    if (!card || !state.flipped) return;
    state.progress = Object.assign({}, state.progress, { [card.id]: reviewCard(progressOf(card.id), QUALITY[kind], Date.now()) });
    saveProgress();
    move(1);
  }

  function shuffle() {
    state.order = SIM.shuffled(state.order);
    state.index = 0;
    state.flipped = false;
    render();
    I18N.showToast(I18N.t('cardsShuffled'));
  }

  function resetProgress() {
    state.progress = {};
    saveProgress();
    applyFilters();
    I18N.showToast(I18N.t('progressReset'));
  }

  // ----------------------------------------------------------------- events
  function onKeydown(e) {
    if (els.confirmDialog.open || e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = e.target.tagName;
    if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;
    const onButton = tag === 'BUTTON' || tag === 'A';

    if ((e.key === ' ' || e.key === 'Enter') && !onButton) { e.preventDefault(); flip(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    else if (e.key === '1') rate('again');
    else if (e.key === '2') rate('good');
  }

  function bindEvents() {
    els.flashcard.addEventListener('click', flip);
    els.fcFlipBtn.addEventListener('click', flip);
    els.fcNextBtn.addEventListener('click', () => move(1));
    els.fcPrevBtn.addEventListener('click', () => move(-1));
    els.rateAgainBtn.addEventListener('click', () => rate('again'));
    els.rateGoodBtn.addEventListener('click', () => rate('good'));
    els.shuffleBtn.addEventListener('click', shuffle);
    els.filterDomain.addEventListener('change', e => { state.filters = Object.assign({}, state.filters, { domain: e.target.value }); applyFilters(); });
    els.filterStatus.addEventListener('change', e => { state.filters = Object.assign({}, state.filters, { status: e.target.value }); applyFilters(); });
    els.clearFiltersBtn.addEventListener('click', () => {
      state.filters = { domain: 'all', status: 'all' };
      populateFilters();
      applyFilters();
    });
    els.resetProgressBtn.addEventListener('click', () => {
      els.confirmDialog.returnValue = '';
      els.confirmDialog.showModal();
    });
    els.confirmDialog.addEventListener('close', () => {
      if (els.confirmDialog.returnValue === 'confirm') resetProgress();
    });
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('cjsd:langchange', () => { populateFilters(); render(); });
  }

  function init() {
    [
      'flashcard', 'fcFront', 'fcBack', 'fcQuestion', 'fcAnswer', 'fcExplanation', 'fcMetaFront', 'fcMetaBack',
      'fcEmpty', 'clearFiltersBtn', 'fcRate', 'rateAgainBtn', 'rateGoodBtn', 'fcCounter',
      'fcPrevBtn', 'fcNextBtn', 'fcFlipBtn', 'filterDomain', 'filterStatus', 'resetProgressBtn', 'shuffleBtn',
      'statTotal', 'statReviewed', 'statMastered', 'progressGrid', 'confirmDialog'
    ].forEach(id => {
      els[id] = document.getElementById(id);
      if (!els[id]) throw new Error('flashcards.html is missing #' + id);
    });
    buildCards();
    loadProgress();
    populateFilters();
    bindEvents();
    applyFilters();
  }

  document.addEventListener('DOMContentLoaded', init);
})(this);
