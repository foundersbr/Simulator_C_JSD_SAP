/* Home page: builds the certification cards grid for Simulado and Flashcards */
(function (root) {
  'use strict';

  const I18N = root.I18N;
  const state = root.CJSDSIM = root.CJSDSIM || {};

  const cards = [
    {
      id: 'simulado',
      href: 'c_jsd.html',
      icon: '📝',
      titleKey: 'cardSimuladoTitle',
      descKey: 'cardSimuladoDesc',
      meta: ['cardSimuladoMeta1', 'cardSimuladoMeta2']
    },
    {
      id: 'flashcards',
      href: 'flashcards.html',
      icon: '🗂️',
      titleKey: 'cardFlashcardsTitle',
      descKey: 'cardFlashcardsDesc',
      meta: ['cardFlashcardsMeta1', 'cardFlashcardsMeta2']
    }
  ];

  function renderCards() {
    const grid = document.getElementById('certGrid');
    if (!grid) return;

    grid.innerHTML = cards.map(card => `
      <li class="cert-card" data-cert="${card.id}">
        <a class="card-link" href="${card.href}">
          <span class="card-icon" aria-hidden="true">${card.icon}</span>
          <div class="card-body">
            <h2 class="card-title" data-i18n="${card.titleKey}"></h2>
            <p class="card-desc" data-i18n="${card.descKey}"></p>
            <ul class="card-meta">
              ${card.meta.map(key => `<li data-i18n="${key}"></li>`).join('')}
            </ul>
          </div>
          <span class="card-arrow" aria-hidden="true">→</span>
        </a>
      </li>
    `).join('');

    if (typeof I18N !== 'undefined' && I18N.apply) {
      I18N.apply(grid);
    }
  }

  document.addEventListener('DOMContentLoaded', renderCards);
})(this);