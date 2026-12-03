/* Home page: stats, last attempt, study modes and exam blueprint */
(function (root) {
  'use strict';

  const I18N = root.I18N;
  const SIM = root.CJSDSIM;
  const HISTORY_KEY = 'cjsd_sim_history';
  const MAX_WEIGHT = 0.25;

  const ICONS = {
    exam: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    cards: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="13" height="15" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h10"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  const modes = [
    { href: 'c_jsd.html', icon: 'exam', titleKey: 'cardSimuladoTitle', descKey: 'cardSimuladoDesc', meta: ['cardSimuladoMeta1', 'cardSimuladoMeta2'] },
    { href: 'flashcards.html', icon: 'cards', titleKey: 'cardFlashcardsTitle', descKey: 'cardFlashcardsDesc', meta: ['cardFlashcardsMeta1', 'cardFlashcardsMeta2'] }
  ];

  function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function readHistory() {
    try {
      const list = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function renderStats() {
    const cfg = I18N.examConfig;
    const stats = [
      [cfg.totalQuestions, 'statQuestions'],
      [cfg.examDurationMinutes, 'statMinutes'],
      [cfg.passScore + '%', 'statPass'],
      [cfg.domains.length, 'statDomains']
    ];
    document.getElementById('statStrip').innerHTML = stats
      .map(([v, k]) => '<div><dt>' + esc(I18N.t(k)) + '</dt><dd>' + esc(v) + '</dd></div>')
      .join('');
  }

  function renderLastAttempt() {
    const box = document.getElementById('lastAttempt');
    const last = readHistory()[0];
    if (!last) {
      box.innerHTML = '<p class="muted">' + esc(I18N.t('noAttempts')) + '</p>';
      return;
    }
    const pass = I18N.examConfig.passScore;
    const pct = Number(last.scorePct) || 0;
    const locale = I18N.currentLang === 'pt' ? 'pt-BR' : 'en';
    const date = new Date(last.date).toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric' });
    box.innerHTML =
      '<div class="last-score ' + (last.passed ? 'is-pass' : 'is-fail') + '">' +
        '<span class="last-pct">' + pct + '%</span>' +
        '<span class="status-pill">' + esc(I18N.t(last.passed ? 'passed' : 'failed')) + '</span>' +
      '</div>' +
      '<div class="meter" aria-hidden="true"><span style="transform:scaleX(' + pct / 100 + ')"></span><i style="left:' + pass + '%"></i></div>' +
      '<p class="muted">' + Number(last.correct) + '/' + Number(last.total) + ' · ' + esc(date) + '</p>';
  }

  function renderModes() {
    document.getElementById('certGrid').innerHTML = modes.map(m =>
      '<li class="mode-card">' +
        '<a class="mode-link" href="' + m.href + '">' +
          '<span class="mode-icon">' + ICONS[m.icon] + '</span>' +
          '<span class="mode-body">' +
            '<span class="mode-title">' + esc(I18N.t(m.titleKey)) + '</span>' +
            '<span class="mode-desc">' + esc(I18N.t(m.descKey)) + '</span>' +
            '<span class="mode-meta">' + m.meta.map(k => '<span>' + esc(I18N.t(k)) + '</span>').join('') + '</span>' +
          '</span>' +
          '<span class="mode-arrow">' + ICONS.arrow + '</span>' +
        '</a>' +
      '</li>'
    ).join('');
  }

  function renderBlueprint() {
    document.getElementById('blueprintList').innerHTML = I18N.examConfig.domains.map(d => {
      const color = (SIM.scenarioMeta[d.id] || {}).color || 'var(--accent)';
      return '<li class="blueprint-row" style="--chip:' + color + '">' +
        '<span class="blueprint-name">' + esc(I18N.t(d.labelKey)) + '</span>' +
        '<span class="blueprint-bar" aria-hidden="true"><span style="transform:scaleX(' + d.weight / MAX_WEIGHT + ')"></span></span>' +
        '<span class="blueprint-pct">' + Math.round(d.weight * 100) + '%<span class="sr-only"> ' + esc(I18N.t('weight')) + '</span></span>' +
      '</li>';
    }).join('');
  }

  function render() {
    renderStats();
    renderLastAttempt();
    renderModes();
    renderBlueprint();
  }

  document.addEventListener('DOMContentLoaded', render);
  document.addEventListener('cjsd:langchange', render);
})(this);
