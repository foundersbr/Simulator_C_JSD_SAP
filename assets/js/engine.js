/* Engine — exam flow, timer, persistence, results for the SAP C_JSD simulator */
(function (root) {
  'use strict';

  const I18N = root.I18N;
  const SIM = root.CJSDSIM;

  const STORAGE_KEY = 'cjsd_sim_exam_state';
  const HISTORY_KEY = 'cjsd_sim_history';
  const HISTORY_LIMIT = 8;
  const WARN_MINUTES = [15, 5];
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  const state = {
    questions: [],
    currentIndex: 0,
    answers: {},          // qid -> { answer: number[] (original option indices), flagged: boolean }
    startTime: null,
    elapsedBeforePause: 0,
    timerInterval: null,
    durationMs: I18N.examConfig.examDurationMinutes * 60 * 1000,
    finished: false,
    warned: {},
    examId: null,
    results: null,
    reviewFilter: 'all'
  };

  const els = {};

  // ---------------------------------------------------------------- helpers
  function $(id) { return document.getElementById(id); }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function texts(q) {
    return (q.t && (q.t[I18N.currentLang] || q.t.en)) || [];
  }

  function optionText(q, original) {
    return texts(q)[original + 1] || (q.t.en && q.t.en[original + 1]) || '';
  }

  function answerOf(q) {
    return state.answers[q.id] || { answer: [], flagged: false };
  }

  function isAnswered(q) {
    return answerOf(q).answer.length > 0;
  }

  function formatClock(ms) {
    const total = Math.max(0, Math.round(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return [h, m, s].map(n => String(n).padStart(2, '0')).join(':');
  }

  function formatDuration(ms) {
    const mins = Math.round(ms / 60000);
    return mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h ' + String(mins % 60).padStart(2, '0') + ' min';
  }

  function elapsedMs() {
    return state.elapsedBeforePause + (state.startTime ? Date.now() - state.startTime : 0);
  }

  function scenarioLabel(id) {
    const meta = SIM.scenarioMeta[id];
    return meta ? I18N.t(meta.labelKey) : id;
  }

  function scenarioColor(id) {
    const meta = SIM.scenarioMeta[id];
    return meta ? meta.color : 'var(--accent)';
  }

  function domainLabel(id) {
    const meta = SIM.domainMeta[id];
    return meta ? I18N.t(meta.labelKey) : id;
  }

  function announce(msg) {
    if (!els.srStatus) return;
    els.srStatus.textContent = '';
    setTimeout(() => { els.srStatus.textContent = msg; }, 50);
  }

  // ------------------------------------------------------------ persistence
  function readJSON(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      I18N.showToast('localStorage indisponível / unavailable', 'warn');
    }
  }

  function saveState() {
    if (!state.questions.length) return;
    writeJSON(STORAGE_KEY, {
      version: 2,
      examId: state.examId,
      questions: state.questions.map(q => ({ id: q.id, order: q.order })),
      currentIndex: state.currentIndex,
      answers: state.answers,
      elapsedBeforePause: elapsedMs(),
      finished: state.finished,
      warned: state.warned,
      timestamp: Date.now()
    });
  }

  function loadState() {
    const saved = readJSON(STORAGE_KEY);
    if (!saved || !Array.isArray(saved.questions) || !saved.questions.length) return null;
    return saved;
  }

  function clearState() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* nothing to clear */ }
  }

  function loadHistory() {
    const list = readJSON(HISTORY_KEY);
    return Array.isArray(list) ? list : [];
  }

  function pushHistory(results) {
    const entry = {
      examId: state.examId,
      date: Date.now(),
      scorePct: results.scorePct,
      correct: results.correct,
      total: results.total,
      passed: results.passed,
      durationMs: results.durationMs
    };
    const next = [entry].concat(loadHistory().filter(h => h.examId !== state.examId)).slice(0, HISTORY_LIMIT);
    writeJSON(HISTORY_KEY, next);
  }

  // ------------------------------------------------------------- screens
  function showScreen(name) {
    const ids = { start: 'startScreen', exam: 'examScreen', results: 'resultScreen' };
    Object.keys(ids).forEach(key => { $(ids[key]).hidden = key !== name; });
    els.timer.hidden = name !== 'exam';
    document.body.dataset.screen = name;
    root.scrollTo({ top: 0 });
  }

  // --------------------------------------------------------- start screen
  function renderStartScreen() {
    const cfg = I18N.examConfig;
    els.facts.innerHTML = [
      ['factQuestions', cfg.totalQuestions],
      ['factTime', cfg.examDurationMinutes + ' ' + I18N.t('minutes')],
      ['factPass', cfg.passScore + '%'],
      ['factLanguages', 'PT · EN']
    ].map(([k, v]) => '<div><dt>' + esc(I18N.t(k)) + '</dt><dd>' + esc(v) + '</dd></div>').join('');

    const saved = loadState();
    const inProgress = saved && !saved.finished;
    els.resumeBtn.hidden = !inProgress;
    els.discardBtn.hidden = !inProgress;
    els.startBtn.hidden = !!inProgress;
    els.savedNotice.hidden = !inProgress;
    if (inProgress) {
      const answered = Object.values(saved.answers || {}).filter(a => a.answer && a.answer.length).length;
      els.savedNotice.textContent = I18N.t('savedExam', {
        answered,
        total: saved.questions.length,
        time: formatClock(state.durationMs - (saved.elapsedBeforePause || 0))
      });
    }
    renderHistory();
  }

  function renderHistory() {
    const history = loadHistory();
    els.historyBox.hidden = history.length === 0;
    if (!history.length) return;
    const locale = I18N.currentLang === 'pt' ? 'pt-BR' : 'en';
    els.historyList.innerHTML = history.map(h => {
      const date = new Date(h.date).toLocaleDateString(locale, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
      return '<li class="history-item ' + (h.passed ? 'is-pass' : 'is-fail') + '">' +
        '<span class="history-score">' + Number(h.scorePct) + '%</span>' +
        '<span class="history-meta">' + Number(h.correct) + '/' + Number(h.total) + ' · ' + esc(formatDuration(h.durationMs || 0)) + '</span>' +
        '<span class="history-date">' + esc(date) + '</span></li>';
    }).join('');
  }

  // ------------------------------------------------------------ question
  function renderQuestion() {
    const idx = state.currentIndex;
    const q = state.questions[idx];
    if (!q) return;
    const ans = answerOf(q);
    const t = texts(q);
    const total = state.questions.length;

    els.qNumber.textContent = I18N.t('questionOf', { n: idx + 1, total });
    els.qScenario.textContent = scenarioLabel(q.scenario);
    els.qScenario.style.setProperty('--chip', scenarioColor(q.scenario));
    els.qScenarioDesc.textContent = SIM.getScenarioDesc(q.scenario);
    els.qContext.textContent = domainLabel(q.domain);
    els.qText.textContent = t[0] || '';

    const showOriginal = I18N.currentLang !== 'en' && q.t.en && q.t.en[0] && q.t.en[0] !== t[0];
    els.qFallback.hidden = !showOriginal;
    if (showOriginal) {
      els.qFallback.innerHTML = '<span>' + esc(I18N.t('originalEnglish')) + '</span> ' + esc(q.t.en[0]);
    }

    const multi = !!q.multi;
    els.qSelectHint.hidden = !multi;
    els.qSelectHint.textContent = I18N.t('selectAll');
    els.qLegend.textContent = I18N.t(multi ? 'chooseMany' : 'chooseOne');

    renderOptions(q, ans);
    renderFeedback(q, ans);

    els.qCredit.hidden = !q.source;

    els.flagBtn.setAttribute('aria-pressed', String(ans.flagged));
    els.flagBtn.classList.toggle('is-active', ans.flagged);
    els.flagLabel.textContent = I18N.t(ans.flagged ? 'unflag' : 'flag');

    els.prevBtn.disabled = idx === 0;
    const last = idx === total - 1;
    els.nextLabel.textContent = I18N.t(last ? 'finish' : 'next');
    els.nextBtn.classList.toggle('is-finish', last);

    updateNavigator();
  }

  // ----------------------------------------------------- options/feedback
  function optionStateClass(ans, fb, original) {
    const chosen = ans.answer.indexOf(original) !== -1;
    if (!ans.checked) return chosen ? ' is-selected' : '';
    if (fb.correct.indexOf(original) !== -1) return ' is-correct' + (chosen ? ' is-selected' : ' is-missed');
    return chosen ? ' is-wrong' : ' is-dimmed';
  }

  function renderOptions(q, ans) {
    const type = q.multi ? 'checkbox' : 'radio';
    const fb = SIM.answerFeedback(q, ans.answer);
    const locked = !!ans.checked;
    els.qOptionsList.classList.toggle('is-locked', locked);
    els.qOptionsList.innerHTML = q.order.map((original, pos) => {
      const checked = ans.answer.indexOf(original) !== -1;
      return '<label class="option' + optionStateClass(ans, fb, original) + '">' +
        '<input type="' + type + '" name="q_' + esc(q.id) + '" value="' + Number(original) + '"' +
          (checked ? ' checked' : '') + (locked ? ' disabled' : '') + '>' +
        '<span class="option-key" aria-hidden="true">' + LETTERS[pos] + '</span>' +
        '<span class="option-text">' + esc(optionText(q, original)) + '</span></label>';
    }).join('');
    updateCheckButton(q, ans);
  }

  function letterOf(q, original) {
    return LETTERS[q.order.indexOf(original)] || '?';
  }

  function feedbackOptionItem(q, original, tone, rationale) {
    return '<li class="fb-opt fb-' + tone + '">' +
      '<span class="option-key" aria-hidden="true">' + letterOf(q, original) + '</span>' +
      '<div><p class="fb-opt-text">' + esc(optionText(q, original)) + '</p>' +
      (rationale ? '<p class="fb-why">' + esc(rationale) + '</p>' : '') + '</div></li>';
  }

  function renderFeedback(q, ans) {
    if (!ans.checked) {
      els.qFeedback.hidden = true;
      els.qFeedback.innerHTML = '';
      return;
    }
    const lang = I18N.currentLang;
    const fb = SIM.answerFeedback(q, ans.answer);
    const explanation = texts(q)[5] || (q.t.en && q.t.en[5]) || '';
    const correctItems = fb.correct.map(o => feedbackOptionItem(q, o, 'correct', SIM.optionRationale(q, o, lang))).join('');
    const wrongItems = fb.wrongChosen.map(o => feedbackOptionItem(q, o, 'wrong', SIM.optionRationale(q, o, lang) || I18N.t('wrongGeneric'))).join('');
    const missedItems = fb.missed.length && fb.wrongChosen.length === 0 && !fb.ok
      ? '<p class="fb-note">' + esc(I18N.t('missedOptions')) + ' ' + fb.missed.map(o => letterOf(q, o)).join(', ') + '</p>'
      : '';

    els.qFeedback.className = 'q-feedback ' + (fb.ok ? 'is-correct' : 'is-wrong');
    els.qFeedback.innerHTML =
      '<p class="fb-verdict">' + esc(I18N.t(fb.ok ? 'feedbackCorrect' : 'feedbackWrong')) + '</p>' +
      '<div class="fb-block"><h3>' + esc(I18N.t('whyCorrect')) + '</h3>' +
        '<ul class="fb-list">' + correctItems + '</ul>' +
        '<p class="fb-explanation"><strong>' + esc(I18N.t('explanation')) + '.</strong> ' + esc(explanation) + '</p>' +
      '</div>' +
      (fb.ok ? '' :
        '<div class="fb-block"><h3>' + esc(I18N.t('whyWrong')) + '</h3>' +
          (wrongItems ? '<ul class="fb-list">' + wrongItems + '</ul>' : '') + missedItems +
        '</div>');
    els.qFeedback.hidden = false;
  }

  function updateCheckButton(q, ans) {
    els.checkBtn.hidden = !!ans.checked;
    els.checkBtn.disabled = ans.answer.length === 0;
    els.checkLabel.textContent = I18N.t('checkAnswer');
  }

  function checkAnswer() {
    const q = state.questions[state.currentIndex];
    if (!q || state.finished) return;
    const ans = answerOf(q);
    if (ans.checked) { I18N.showToast(I18N.t('checkedLocked')); return; }
    if (!ans.answer.length) { I18N.showToast(I18N.t('checkNeedAnswer'), 'warn'); return; }
    const needed = SIM.correctOptions(q).length;
    if (q.multi && ans.answer.length < needed) {
      I18N.showToast(I18N.t('checkNeedMore', { n: needed }), 'warn');
      return;
    }
    state.answers = Object.assign({}, state.answers, { [q.id]: Object.assign({}, ans, { checked: true }) });
    renderQuestion();
    saveState();
    const ok = SIM.isAnswerCorrect(q, ans.answer);
    announce(I18N.t(ok ? 'feedbackCorrect' : 'feedbackWrong'));
    els.qFeedback.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    els.nextBtn.focus({ preventScroll: true });
  }

  // ----------------------------------------------------------- navigator
  function buildNavigator() {
    els.navGrid.innerHTML = state.questions.map((q, i) =>
      '<button type="button" class="nav-btn" data-idx="' + i + '" style="--chip:' + scenarioColor(q.scenario) + '">' + (i + 1) + '</button>'
    ).join('');
    updateNavigator();
  }

  function updateNavigator() {
    const total = state.questions.length;
    let answered = 0;
    let flagged = 0;
    els.navGrid.querySelectorAll('.nav-btn').forEach(btn => {
      const i = Number(btn.dataset.idx);
      const q = state.questions[i];
      const ans = answerOf(q);
      const done = ans.answer.length > 0;
      if (done) answered++;
      if (ans.flagged) flagged++;
      const ok = ans.checked && SIM.isAnswerCorrect(q, ans.answer);
      btn.classList.toggle('is-answered', done);
      btn.classList.toggle('is-flagged', ans.flagged);
      btn.classList.toggle('is-right', !!ans.checked && ok);
      btn.classList.toggle('is-wrong', !!ans.checked && !ok);
      const current = i === state.currentIndex;
      btn.classList.toggle('is-current', current);
      if (current) btn.setAttribute('aria-current', 'step'); else btn.removeAttribute('aria-current');
      const status = [I18N.t(done ? 'answered' : 'unanswered')];
      if (ans.checked) status.push(I18N.t(ok ? 'feedbackCorrect' : 'feedbackWrong'));
      if (ans.flagged) status.push(I18N.t('flagged'));
      btn.setAttribute('aria-label', (i + 1) + ' — ' + scenarioLabel(q.scenario) + ' — ' + status.join(', '));
    });
    const ratio = total ? answered / total : 0;
    els.navProgressBar.style.transform = 'scaleX(' + ratio + ')';
    els.navProgress.setAttribute('aria-valuenow', String(answered));
    els.navProgress.setAttribute('aria-valuemax', String(total));
    els.navCount.textContent = I18N.t('answeredCount', { n: answered, total });
    els.navToggleCount.textContent = answered + '/' + total;
    els.navFlagCount.textContent = String(flagged);
    els.navFlagCount.hidden = !flagged;
  }

  function goToQuestion(idx) {
    if (idx < 0 || idx >= state.questions.length || state.finished) return;
    state.currentIndex = idx;
    renderQuestion();
    saveState();
    els.questionPanel.focus({ preventScroll: true });
    if (root.matchMedia('(max-width: 768px)').matches) {
      setNavOpen(false);
      els.questionPanel.scrollIntoView({ block: 'start' });
    }
  }

  function setNavOpen(open) {
    els.navigator.classList.toggle('is-open', open);
    els.navToggle.setAttribute('aria-expanded', String(open));
  }

  // -------------------------------------------------------------- answers
  function recordAnswerFromDom() {
    const q = state.questions[state.currentIndex];
    if (!q || state.finished || answerOf(q).checked) return;
    const answer = Array.from(els.qOptionsList.querySelectorAll('input:checked')).map(i => Number(i.value));
    state.answers = Object.assign({}, state.answers, { [q.id]: Object.assign({}, answerOf(q), { answer }) });
    els.qOptionsList.querySelectorAll('.option').forEach(label => {
      label.classList.toggle('is-selected', label.querySelector('input').checked);
    });
    updateCheckButton(q, answerOf(q));
    updateNavigator();
    saveState();
  }

  function selectByPosition(pos) {
    const input = els.qOptionsList.querySelectorAll('input')[pos];
    if (!input || input.disabled) return;
    input.checked = input.type === 'checkbox' ? !input.checked : true;
    recordAnswerFromDom();
    input.focus({ preventScroll: true });
  }

  function toggleFlag() {
    const q = state.questions[state.currentIndex];
    if (!q || state.finished) return;
    const ans = answerOf(q);
    state.answers = Object.assign({}, state.answers, { [q.id]: Object.assign({}, ans, { flagged: !ans.flagged }) });
    renderQuestion();
    saveState();
  }

  // ---------------------------------------------------------------- timer
  function startTimer() {
    stopTimer();
    state.startTime = Date.now();
    tick();
    state.timerInterval = setInterval(tick, 1000);
  }

  function stopTimer() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    if (state.startTime) state.elapsedBeforePause += Date.now() - state.startTime;
    state.timerInterval = null;
    state.startTime = null;
  }

  function tick() {
    const remaining = Math.max(0, state.durationMs - elapsedMs());
    els.timerValue.textContent = formatClock(remaining);
    els.timer.classList.toggle('is-warn', remaining <= 15 * 60000 && remaining > 5 * 60000);
    els.timer.classList.toggle('is-danger', remaining <= 5 * 60000);

    WARN_MINUTES.forEach(min => {
      if (remaining <= min * 60000 && remaining > 0 && !state.warned[min]) {
        state.warned = Object.assign({}, state.warned, { [min]: true });
        const msg = I18N.t(min === 15 ? 'timeWarn15' : 'timeWarn5');
        I18N.showToast(msg, 'warn');
        announce(msg);
      }
    });

    if (remaining <= 0 && !state.finished) {
      I18N.showToast(I18N.t('timeUp'), 'warn');
      announce(I18N.t('timeUp'));
      finishExam();
    }
  }

  // ------------------------------------------------------------ exam flow
  function startExam() {
    let questions;
    try {
      questions = SIM.buildQuestionPool(SIM.examPlan);
    } catch (err) {
      I18N.showToast(err.message, 'danger');
      return;
    }
    Object.assign(state, {
      questions,
      currentIndex: 0,
      answers: {},
      elapsedBeforePause: 0,
      finished: false,
      warned: {},
      results: null,
      examId: 'c_jsd_' + Date.now()
    });
    enterExam();
  }

  function resumeExam() {
    const saved = loadState();
    if (!saved) return;
    const questions = SIM.restoreQuestions(saved.questions);
    if (!questions.length) {
      clearState();
      renderStartScreen();
      return;
    }
    Object.assign(state, {
      questions,
      currentIndex: Math.min(saved.currentIndex || 0, questions.length - 1),
      answers: saved.answers || {},
      elapsedBeforePause: saved.elapsedBeforePause || 0,
      finished: !!saved.finished,
      warned: saved.warned || {},
      examId: saved.examId || 'c_jsd_' + Date.now()
    });
    if (state.finished) {
      showResults(scoreExam());
      return;
    }
    enterExam();
    I18N.showToast(I18N.t('toastResumed'));
  }

  function enterExam() {
    buildNavigator();
    setNavOpen(false);
    showScreen('exam');
    renderQuestion();
    startTimer();
    saveState();
    els.questionPanel.focus({ preventScroll: true });
  }

  function nextQuestion() {
    // A selected but unchecked answer is checked first, so its feedback is never skipped.
    const q = state.questions[state.currentIndex];
    if (q && isAnswered(q) && !answerOf(q).checked) { checkAnswer(); return; }
    if (state.currentIndex < state.questions.length - 1) goToQuestion(state.currentIndex + 1);
    else requestFinish();
  }

  function prevQuestion() {
    if (state.currentIndex > 0) goToQuestion(state.currentIndex - 1);
  }

  function requestFinish() {
    const total = state.questions.length;
    const answered = state.questions.filter(isAnswered).length;
    const flagged = state.questions.filter(q => answerOf(q).flagged).length;
    const lines = [I18N.t('finishSummary', { answered, total })];
    if (flagged) lines.push(I18N.t('finishFlagged', { n: flagged }));
    showConfirm({
      title: I18N.t('finishConfirm'),
      text: lines.join(' '),
      warn: total - answered ? I18N.t('finishUnanswered', { n: total - answered }) : '',
      onConfirm: finishExam
    });
  }

  function finishExam() {
    if (state.finished && state.results) return;
    stopTimer();
    state.finished = true;
    const results = scoreExam();
    saveState();
    pushHistory(results);
    showResults(results);
  }

  function resetToStart() {
    clearState();
    stopTimer();
    state.questions = [];
    state.results = null;
    renderStartScreen();
    showScreen('start');
  }

  function discardExam() {
    showConfirm({
      title: I18N.t('discardConfirm'),
      text: '',
      warn: I18N.t('discardWarn'),
      onConfirm: () => {
        resetToStart();
        I18N.showToast(I18N.t('toastDiscarded'));
      }
    });
  }

  // -------------------------------------------------------------- scoring
  function scoreExam() {
    const byDomain = {};
    let correct = 0;
    state.questions.forEach(q => {
      const ok = SIM.isAnswerCorrect(q, answerOf(q).answer);
      if (ok) correct++;
      const d = byDomain[q.domain] || { total: 0, correct: 0 };
      byDomain[q.domain] = { total: d.total + 1, correct: d.correct + (ok ? 1 : 0) };
    });
    const total = state.questions.length;
    const scorePct = total ? Math.round((correct / total) * 100) : 0;
    return {
      correct,
      total,
      scorePct,
      passed: scorePct >= I18N.examConfig.passScore,
      byDomain,
      durationMs: Math.min(elapsedMs(), state.durationMs)
    };
  }

  // -------------------------------------------------------------- results
  function showResults(results) {
    state.results = results;
    state.reviewFilter = 'all';
    renderResults();
    showScreen('results');
    els.resultHead.focus({ preventScroll: true });
  }

  function renderResultHead(r, weakest) {
    const pass = I18N.examConfig.passScore;
    const c = 2 * Math.PI * 52;
    els.resultHead.className = 'result-head ' + (r.passed ? 'is-pass' : 'is-fail');
    els.resultHead.innerHTML =
      '<div class="score-ring" role="img" aria-label="' + r.scorePct + '%">' +
        '<svg viewBox="0 0 120 120" aria-hidden="true">' +
          '<circle class="ring-track" cx="60" cy="60" r="52"/>' +
          '<circle class="ring-value" cx="60" cy="60" r="52" style="stroke-dasharray:' + (c * r.scorePct / 100) + ' ' + c + '"/>' +
          '<circle class="ring-pass" cx="60" cy="60" r="52" style="stroke-dasharray:1.5 ' + c + ';stroke-dashoffset:' + (-c * pass / 100) + '"/>' +
        '</svg>' +
        '<span class="ring-label">' + r.scorePct + '<small>%</small></span>' +
      '</div>' +
      '<div class="result-copy">' +
        '<span class="status-pill">' + esc(I18N.t(r.passed ? 'passed' : 'failed')) + '</span>' +
        '<h1>' + esc(I18N.t('scoreSummary', { correct: r.correct, total: r.total })) + '</h1>' +
        '<ul class="result-facts">' +
          '<li>' + esc(I18N.t('passingScore', { pass })) + '</li>' +
          '<li>' + esc(I18N.t('timeUsed', { time: formatClock(r.durationMs) })) + '</li>' +
          (weakest ? '<li class="result-focus">' + esc(I18N.t('weakestDomain', { domain: domainLabel(weakest) })) + '</li>' : '') +
        '</ul>' +
      '</div>';
  }

  function renderResults() {
    const r = state.results;
    if (!r) return;
    const pass = I18N.examConfig.passScore;
    const pctOf = id => r.byDomain[id].correct / r.byDomain[id].total;
    const domainOrder = I18N.examConfig.domains.map(d => d.id).filter(id => r.byDomain[id]);
    const weakest = domainOrder.slice().sort((a, b) => pctOf(a) - pctOf(b))[0];

    renderResultHead(r, weakest && pctOf(weakest) * 100 < pass ? weakest : null);

    els.byDomain.innerHTML = domainOrder.map(id => {
      const d = r.byDomain[id];
      const pct = Math.round(pctOf(id) * 100);
      const tone = pct >= pass ? 'good' : pct >= 50 ? 'fair' : 'poor';
      return '<li class="domain-row tone-' + tone + '" style="--chip:' + scenarioColor(id) + '">' +
        '<span class="domain-name">' + esc(domainLabel(id)) + '</span>' +
        '<span class="domain-bar" aria-hidden="true"><span style="transform:scaleX(' + pct / 100 + ')"></span><i style="left:' + pass + '%"></i></span>' +
        '<span class="domain-pct">' + pct + '%</span>' +
        '<span class="domain-count">' + d.correct + '/' + d.total + '</span></li>';
    }).join('');

    renderReviewFilters();
    renderReviewList();
  }

  function reviewMatches(q, filter) {
    const ans = answerOf(q);
    if (filter === 'incorrect') return ans.answer.length > 0 && !SIM.isAnswerCorrect(q, ans.answer);
    if (filter === 'flagged') return ans.flagged;
    if (filter === 'unanswered') return ans.answer.length === 0;
    return true;
  }

  function renderReviewFilters() {
    const keys = { all: 'filterAll', incorrect: 'filterIncorrect', flagged: 'filterFlagged', unanswered: 'filterUnanswered' };
    els.reviewFilters.innerHTML = Object.keys(keys).map(f => {
      const count = state.questions.filter(q => reviewMatches(q, f)).length;
      const active = state.reviewFilter === f;
      return '<button type="button" class="filter-btn' + (active ? ' is-active' : '') + '" data-filter="' + f + '" aria-pressed="' + active + '">' +
        esc(I18N.t(keys[f])) + ' <span class="filter-count">' + count + '</span></button>';
    }).join('');
  }

  function renderReviewOption(q, ans, correctSet, original, pos) {
    const chosen = ans.answer.indexOf(original) !== -1;
    const right = correctSet.indexOf(original) !== -1;
    let cls = 'review-opt';
    let tag = '';
    if (right) { cls += ' is-correct'; tag = I18N.t('correctAnswer'); }
    if (chosen && !right) { cls += ' is-wrong'; tag = I18N.t('yourAnswer'); }
    if (chosen && right) tag = I18N.t('yourAnswer') + ' · ' + I18N.t('correctAnswer');
    return '<li class="' + cls + '"><span class="option-key">' + LETTERS[pos] + '</span>' +
      '<span class="review-opt-text">' + esc(optionText(q, original)) + '</span>' +
      (tag ? '<span class="review-tag">' + esc(tag) + '</span>' : '') + '</li>';
  }

  function renderReviewList() {
    const items = state.questions.map((q, i) => ({ q, i })).filter(({ q }) => reviewMatches(q, state.reviewFilter));
    if (!items.length) {
      els.reviewList.innerHTML = '<li class="review-empty">' + esc(I18N.t('filterNone')) + '</li>';
      return;
    }
    els.reviewList.innerHTML = items.map(({ q, i }) => {
      const ans = answerOf(q);
      const ok = SIM.isAnswerCorrect(q, ans.answer);
      const correctSet = SIM.correctOptions(q);
      const blank = ans.answer.length === 0;
      const status = blank ? 'is-blank' : ok ? 'is-correct' : 'is-wrong';
      const statusText = blank ? I18N.t('notAnswered') : I18N.t(ok ? 'correctAnswer' : 'filterIncorrect');
      const explanation = texts(q)[5] || (q.t.en && q.t.en[5]) || '';
      return '<li class="review-item ' + status + '">' +
        '<div class="review-header">' +
          '<span class="review-number">' + (i + 1) + '</span>' +
          '<span class="chip" style="--chip:' + scenarioColor(q.scenario) + '">' + esc(scenarioLabel(q.scenario)) + '</span>' +
          (ans.flagged ? '<span class="review-flag">' + esc(I18N.t('flagged')) + '</span>' : '') +
          '<span class="review-status">' + esc(statusText) + '</span>' +
        '</div>' +
        '<p class="review-question">' + esc(texts(q)[0]) + '</p>' +
        '<ol class="review-options">' + q.order.map((o, pos) => renderReviewOption(q, ans, correctSet, o, pos)).join('') + '</ol>' +
        '<div class="review-explanation"><strong>' + esc(I18N.t('explanation')) + '.</strong> ' + esc(explanation) + '</div>' +
      '</li>';
    }).join('');
  }

  // --------------------------------------------------------------- dialog
  function showConfirm(opts) {
    els.confirmQuestion.textContent = opts.title;
    els.confirmText.textContent = opts.text || '';
    els.confirmText.hidden = !opts.text;
    els.confirmWarn.textContent = opts.warn || '';
    els.confirmWarn.hidden = !opts.warn;
    els.confirmDialog.returnValue = '';
    els.confirmDialog.addEventListener('close', () => {
      if (els.confirmDialog.returnValue === 'confirm') opts.onConfirm();
    }, { once: true });
    els.confirmDialog.showModal();
  }

  // --------------------------------------------------------------- events
  function onKeydown(e) {
    if (els.examScreen.hidden || els.confirmDialog.open) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = e.target.tagName;
    const isChoice = tag === 'INPUT' && (e.target.type === 'radio' || e.target.type === 'checkbox');
    if (tag === 'TEXTAREA' || tag === 'SELECT' || (tag === 'INPUT' && !isChoice)) return;

    if (e.key === 'ArrowRight' && !isChoice) { e.preventDefault(); nextQuestion(); }
    else if (e.key === 'ArrowLeft' && !isChoice) { e.preventDefault(); prevQuestion(); }
    else if (e.key === 'Enter' && (isChoice || e.target === document.body || e.target === els.questionPanel)) { e.preventDefault(); checkAnswer(); }
    else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFlag(); }
    else if (/^[1-6]$/.test(e.key)) { e.preventDefault(); selectByPosition(Number(e.key) - 1); }
  }

  function bindEvents() {
    els.startBtn.addEventListener('click', startExam);
    els.resumeBtn.addEventListener('click', resumeExam);
    els.discardBtn.addEventListener('click', discardExam);
    els.nextBtn.addEventListener('click', nextQuestion);
    els.prevBtn.addEventListener('click', prevQuestion);
    els.flagBtn.addEventListener('click', toggleFlag);
    els.checkBtn.addEventListener('click', checkAnswer);
    els.finishBtn.addEventListener('click', requestFinish);
    els.newExamBtn.addEventListener('click', resetToStart);
    els.printBtn.addEventListener('click', () => root.print());
    els.navToggle.addEventListener('click', () => setNavOpen(!els.navigator.classList.contains('is-open')));

    els.navGrid.addEventListener('click', e => {
      const btn = e.target.closest('.nav-btn');
      if (btn) goToQuestion(Number(btn.dataset.idx));
    });

    els.qOptionsList.addEventListener('change', recordAnswerFromDom);

    els.reviewFilters.addEventListener('click', e => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      state.reviewFilter = btn.dataset.filter;
      renderReviewFilters();
      renderReviewList();
    });

    document.addEventListener('keydown', onKeydown);

    document.addEventListener('cjsd:langchange', () => {
      if (!els.startScreen.hidden) renderStartScreen();
      if (!els.examScreen.hidden) { buildNavigator(); renderQuestion(); }
      if (!els.resultScreen.hidden) renderResults();
    });

    root.addEventListener('pagehide', () => { if (state.questions.length && !state.finished) saveState(); });
  }

  function cacheElements() {
    [
      'startScreen', 'examScreen', 'resultScreen', 'timer', 'timerValue', 'facts', 'savedNotice',
      'historyBox', 'historyList', 'startBtn', 'resumeBtn', 'discardBtn',
      'navigator', 'navToggle', 'navToggleCount', 'navFlagCount', 'navGrid', 'navProgress', 'navProgressBar', 'navCount', 'finishBtn',
      'questionPanel', 'qNumber', 'qScenario', 'qScenarioDesc', 'qContext', 'qFallback', 'qText', 'qSelectHint',
      'qOptionsList', 'qLegend', 'qCredit', 'qFeedback', 'checkBtn', 'checkLabel',
      'prevBtn', 'nextBtn', 'nextLabel', 'flagBtn', 'flagLabel',
      'resultHead', 'byDomain', 'reviewFilters', 'reviewList', 'printBtn', 'newExamBtn',
      'confirmDialog', 'confirmText', 'confirmWarn', 'confirmQuestion', 'srStatus'
    ].forEach(id => {
      els[id] = $(id);
      if (!els[id]) throw new Error('c_jsd.html is missing #' + id);
    });
  }

  function init() {
    cacheElements();
    bindEvents();
    const saved = loadState();
    if (saved && saved.finished) {
      resumeExam();
      return;
    }
    renderStartScreen();
    showScreen('start');
  }

  document.addEventListener('DOMContentLoaded', init);

  SIM.engine = { state, scoreExam, finishExam };
})(this);
