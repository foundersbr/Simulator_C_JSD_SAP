/* Engine — Core exam logic for SAP C_JSD Simulator */
(function (root) {
  'use strict';

  const I18N = root.I18N;
  const CJSDSIM = root.CJSDSIM;

  // State
  const state = {
    questions: [],
    currentIndex: 0,
    answers: {},      // qid -> { answer: [], flagged: bool, timeSpent: ms }
    startTime: null,
    elapsedBeforePause: 0,
    timerInterval: null,
    durationMs: I18N.examConfig.examDurationMinutes * 60 * 1000,
    finished: false,
    examId: 'c_jsd_' + Date.now()
  };

  // DOM references
  const els = {};

  function cacheElements() {
    els.startScreen = document.getElementById('startScreen');
    els.examScreen = document.getElementById('examScreen');
    els.resultScreen = document.getElementById('resultScreen');
    els.timer = document.getElementById('timer');
    els.timerValue = document.getElementById('timerValue');
    els.navGrid = document.getElementById('navGrid');
    els.navProgress = document.getElementById('navProgress');
    els.qNumber = document.getElementById('qNumber');
    els.qScenario = document.getElementById('qScenario');
    els.qScenarioDesc = document.getElementById('qScenarioDesc');
    els.qContext = document.getElementById('qContext');
    els.qFallback = document.getElementById('qFallback');
    els.qText = document.getElementById('qText');
    els.qSelectHint = document.getElementById('qSelectHint');
    els.qOptions = document.getElementById('qOptions');
    els.qLegend = document.getElementById('qLegend');
    els.qCredit = document.getElementById('qCredit');
    els.prevBtn = document.getElementById('prevBtn');
    els.nextBtn = document.getElementById('nextBtn');
    els.flagBtn = document.getElementById('flagBtn');
    els.finishBtn = document.getElementById('finishBtn');
    els.resultHead = document.getElementById('resultHead');
    els.byScenario = document.getElementById('byScenario');
    els.byDomain = document.getElementById('byDomain');
    els.reviewList = document.getElementById('reviewList');
    els.reviewFilters = document.getElementById('reviewFilters');
    els.printBtn = document.getElementById('printBtn');
    els.newExamBtn = document.getElementById('newExamBtn');
    els.confirmDialog = document.getElementById('confirmDialog');
    els.confirmText = document.getElementById('confirmText');
    els.confirmWarn = document.getElementById('confirmWarn');
    els.confirmQuestion = document.getElementById('confirmQuestion');
    els.facts = document.getElementById('facts');
    els.bankChoice = document.getElementById('bankChoice');
    els.startBtn = document.getElementById('startBtn');
    els.resumeBtn = document.getElementById('resumeBtn');
    els.discardBtn = document.getElementById('discardBtn');
  }

  // Persistence
  const STORAGE_KEY = 'cjsd_sim_exam_state';

  function saveState() {
    const toSave = {
      questions: state.questions.map(q => q.id),
      currentIndex: state.currentIndex,
      answers: state.answers,
      elapsedBeforePause: state.elapsedBeforePause + (state.startTime ? Date.now() - state.startTime : 0),
      finished: state.finished,
      examId: state.examId,
      timestamp: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  }

  function loadState() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function clearState() {
    localStorage.removeItem(STORAGE_KEY);
  }

  // Question rendering
  function renderQuestion(idx) {
    if (idx < 0 || idx >= state.questions.length) return;
    const q = state.questions[idx];
    const ans = state.answers[q.id] || { answer: [], flagged: false };

    // Meta
    els.qNumber.textContent = `${idx + 1} / ${state.questions.length}`;
    const scenarioMeta = CJSDSIM.scenarioMeta[q.scenario] || {};
    els.qScenario.textContent = I18N.t(scenarioMeta.labelKey || q.scenario);
    els.qScenario.className = 'badge';
    els.qScenario.style.backgroundColor = scenarioMeta.color || 'var(--sap-teal)';
    els.qScenarioDesc.textContent = CJSDSIM.getScenarioDesc(q.scenario);

    // Context (domain)
    const domainMeta = CJSDSIM.domainMeta[q.domain] || {};
    els.qContext.textContent = I18N.t(domainMeta.labelKey || q.domain);

    // Fallback (original English)
    if (I18N.currentLang === 'pt' && q.t?.en) {
      els.qFallback.hidden = false;
      els.qFallback.textContent = I18N.t('originalEnglish') + ' ' + q.t.en[0];
    } else {
      els.qFallback.hidden = true;
    }

    // Question text
    const lang = I18N.currentLang;
    const qText = q.t?.[lang]?.[0] || q.t?.en?.[0] || '';
    els.qText.textContent = qText;

    // Options
    const isMulti = q.multi || false;
    els.qSelectHint.hidden = !isMulti;
    if (isMulti) els.qSelectHint.textContent = I18N.currentLang === 'pt' ? 'Selecione todas que se aplicam' : 'Select all that apply';
    els.qLegend.textContent = isMulti
      ? (I18N.currentLang === 'pt' ? 'Escolha as opções corretas:' : 'Choose correct options:')
      : (I18N.currentLang === 'pt' ? 'Escolha a opção correta:' : 'Choose the correct option:');

    const options = q.t?.[lang]?.slice(1, 5) || q.t?.en?.slice(1, 5) || [];
    const correctIdx = 0; // First option after question is always correct in our bank format

    els.qOptions.innerHTML = options.map((opt, i) => {
      const checked = ans.answer.includes(i);
      const inputType = isMulti ? 'checkbox' : 'radio';
      const name = isMulti ? `opt_${q.id}_${i}` : `opt_${q.id}`;
      return `
        <label class="option ${checked ? 'selected' : ''}" data-idx="${i}">
          <input type="${inputType}" name="${name}" value="${i}" ${checked ? 'checked' : ''} ${state.finished ? 'disabled' : ''}>
          <span class="option-text">${opt}</span>
          ${state.finished ? renderOptionFeedback(i, correctIdx, isMulti, ans.answer) : ''}
        </label>
      `;
    }).join('');

    // Credit
    els.qCredit.hidden = !q.source;

    // Flag button
    els.flagBtn.textContent = ans.flagged ? '🚩' : '🏳️';
    els.flagBtn.setAttribute('aria-pressed', ans.flagged);
    els.flagBtn.title = ans.flagged
      ? (I18N.currentLang === 'pt' ? 'Desmarcar questão' : 'Unflag question')
      : (I18N.currentLang === 'pt' ? 'Marcar para revisão' : 'Flag for review');

    // Navigation buttons
    els.prevBtn.disabled = idx === 0;
    els.nextBtn.textContent = idx === state.questions.length - 1
      ? I18N.t('finish')
      : I18N.t('next');

    // Update navigator
    updateNavigator();
  }

  function renderOptionFeedback(optIdx, correctIdx, isMulti, userAnswers) {
    if (isMulti) {
      const isCorrect = userAnswers.includes(optIdx);
      const isCorrectAnswer = correctIdx === optIdx; // Simplified for now
      if (isCorrect && isCorrectAnswer) return '<span class="feedback correct" aria-label="Correto">✓</span>';
      if (isCorrect && !isCorrectAnswer) return '<span class="feedback incorrect" aria-label="Incorreto">✗</span>';
      if (!isCorrect && isCorrectAnswer) return '<span class="feedback missed" aria-label="Não selecionado">✓</span>';
      return '';
    } else {
      if (optIdx === correctIdx) return '<span class="feedback correct" aria-label="Correto">✓</span>';
      if (userAnswers.includes(optIdx)) return '<span class="feedback incorrect" aria-label="Incorreto">✗</span>';
      return '';
    }
  }

  // Navigator
  function buildNavigator() {
    els.navGrid.innerHTML = state.questions.map((q, i) => {
      const ans = state.answers[q.id] || {};
      let cls = 'nav-btn';
      if (ans.flagged) cls += ' flagged';
      else if (ans.answer && ans.answer.length) cls += ' answered';
      const scenarioMeta = CJSDSIM.scenarioMeta[q.scenario] || {};
      return `<button class="${cls}" data-idx="${i}" title="${I18N.t(scenarioMeta.labelKey || q.scenario)}: Q${i+1}" style="--dot-color: ${scenarioMeta.color || 'var(--sap-teal)'}">${i + 1}</button>`;
    }).join('');

    els.navGrid.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => goToQuestion(parseInt(btn.dataset.idx, 10)));
    });

    updateNavigator();
  }

  function updateNavigator() {
    const answered = Object.values(state.answers).filter(a => a.answer && a.answer.length).length;
    const flagged = Object.values(state.answers).filter(a => a.flagged).length;
    const pct = (answered / state.questions.length) * 100;
    els.navProgress.style.width = `${pct}%`;
    els.navProgress.setAttribute('aria-valuenow', answered);
  }

  function goToQuestion(idx) {
    if (idx < 0 || idx >= state.questions.length) return;
    saveAnswerForCurrent();
    state.currentIndex = idx;
    renderQuestion(idx);
    saveState();
  }

  function saveAnswerForCurrent() {
    const q = state.questions[state.currentIndex];
    if (!q) return;
    const inputs = els.qOptions.querySelectorAll('input:checked');
    const answer = Array.from(inputs).map(i => parseInt(i.value, 10));
    const ans = state.answers[q.id] || { answer: [], flagged: false, timeSpent: 0 };
    ans.answer = answer;
    state.answers[q.id] = ans;
  }

  // Timer
  function startTimer() {
    state.startTime = Date.now();
    els.timer.hidden = false;
    updateTimerDisplay();
    state.timerInterval = setInterval(updateTimerDisplay, 1000);
  }

  function updateTimerDisplay() {
    const elapsed = state.elapsedBeforePause + (state.startTime ? Date.now() - state.startTime : 0);
    const remaining = Math.max(0, state.durationMs - elapsed);
    const h = Math.floor(remaining / 3600000);
    const m = Math.floor((remaining % 3600000) / 60000);
    const s = Math.floor((remaining % 60000) / 1000);
    els.timerValue.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;

    // Warning colors
    els.timerValue.classList.remove('warn', 'danger');
    if (remaining <= 5 * 60 * 1000) els.timerValue.classList.add('danger');
    else if (remaining <= 15 * 60 * 1000) els.timerValue.classList.add('warn');

    if (remaining <= 0 && !state.finished) {
      finishExam();
    }
  }

  function pauseTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
      state.elapsedBeforePause += Date.now() - state.startTime;
      state.startTime = null;
    }
  }

  // Exam flow
  function startExam(questions) {
    state.questions = questions;
    state.currentIndex = 0;
    state.answers = {};
    state.elapsedBeforePause = 0;
    state.finished = false;
    state.examId = 'c_jsd_' + Date.now();

    buildNavigator();
    renderQuestion(0);
    showScreen('exam');
    startTimer();
    saveState();
  }

  function resumeExam(saved, questions) {
    state.questions = questions;
    state.currentIndex = saved.currentIndex;
    state.answers = saved.answers;
    state.elapsedBeforePause = saved.elapsedBeforePause;
    state.finished = false;

    buildNavigator();
    renderQuestion(state.currentIndex);
    showScreen('exam');
    startTimer();
    saveState();
  }

  function showScreen(name) {
    ['startScreen', 'examScreen', 'resultScreen'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.hidden = id !== name + 'Screen';
    });
  }

  function nextQuestion() {
    saveAnswerForCurrent();
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex++;
      renderQuestion(state.currentIndex);
    } else {
      finishExam();
    }
    saveState();
  }

  function prevQuestion() {
    saveAnswerForCurrent();
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderQuestion(state.currentIndex);
    }
    saveState();
  }

  function toggleFlag() {
    const q = state.questions[state.currentIndex];
    if (!q) return;
    const ans = state.answers[q.id] || { answer: [], flagged: false };
    ans.flagged = !ans.flagged;
    state.answers[q.id] = ans;
    renderQuestion(state.currentIndex);
    saveState();
  }

  // Scoring
  function scoreExam() {
    let correct = 0;
    const byScenario = {};
    const byDomain = {};

    state.questions.forEach(q => {
      const ans = state.answers[q.id] || { answer: [] };
      const userAns = ans.answer || [];
      const correctIdx = 0; // First option after question is correct
      const isCorrect = q.multi
        ? arraysEqual(userAns.sort(), [correctIdx].sort()) // Simplified
        : userAns.includes(correctIdx);

      if (isCorrect) correct++;

      // By scenario
      if (!byScenario[q.scenario]) byScenario[q.scenario] = { total: 0, correct: 0 };
      byScenario[q.scenario].total++;
      if (isCorrect) byScenario[q.scenario].correct++;

      // By domain
      if (!byDomain[q.domain]) byDomain[q.domain] = { total: 0, correct: 0 };
      byDomain[q.domain].total++;
      if (isCorrect) byDomain[q.domain].correct++;
    });

    const scorePct = Math.round((correct / state.questions.length) * 100);
    const passed = scorePct >= I18N.examConfig.passScore;

    return { correct, total: state.questions.length, scorePct, passed, byScenario, byDomain };
  }

  function arraysEqual(a, b) {
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }

  // Results
  function showResults(results) {
    state.finished = true;
    pauseTimer();
    clearState();

    // Header
    const passedText = results.passed
      ? (I18N.currentLang === 'pt' ? 'APROVADO' : 'PASSED')
      : (I18N.currentLang === 'pt' ? 'REPROVADO' : 'FAILED');
    const passedClass = results.passed ? 'pass' : 'fail';
    els.resultHead.innerHTML = `
      <div class="result-score ${passedClass}">
        <span class="score-value">${results.scorePct}%</span>
        <span class="score-status">${passedText}</span>
      </div>
      <p class="result-summary">${I18N.currentLang === 'pt'
        ? `Você acertou ${results.correct} de ${results.total} questões.`
        : `You answered ${results.correct} of ${results.total} questions correctly.`}</p>
      <p class="result-meta">${I18N.currentLang === 'pt' ? 'Pontuação mínima para aprovação' : 'Passing score'}: ${I18N.examConfig.passScore}%</p>
    `;

    // By scenario
    els.byScenario.innerHTML = Object.entries(results.byScenario).map(([scenario, data]) => {
      const meta = CJSDSIM.scenarioMeta[scenario] || {};
      const pct = Math.round((data.correct / data.total) * 100);
      return `
        <div class="breakdown-item">
          <div class="breakdown-label">
            <span class="dot" style="background:${meta.color || 'var(--sap-teal)'}"></span>
            ${I18N.t(meta.labelKey || scenario)}
          </div>
          <div class="breakdown-score ${pct >= 70 ? 'good' : pct >= 50 ? 'fair' : 'poor'}">${pct}%</div>
          <div class="breakdown-detail">${data.correct}/${data.total}</div>
        </div>
      `;
    }).join('');

    // By domain
    els.byDomain.innerHTML = Object.entries(results.byDomain).map(([domain, data]) => {
      const meta = CJSDSIM.domainMeta[domain] || {};
      const pct = Math.round((data.correct / data.total) * 100);
      return `
        <div class="breakdown-item">
          <div class="breakdown-label">${I18N.t(meta.labelKey || domain)}</div>
          <div class="breakdown-score ${pct >= 70 ? 'good' : pct >= 50 ? 'fair' : 'poor'}">${pct}%</div>
          <div class="breakdown-detail">${data.correct}/${data.total}</div>
        </div>
      `;
    }).join('');

    // Review list
    buildReviewList(results);

    // Filters
    buildReviewFilters();

    showScreen('results');
    I18N.apply(document.getElementById('resultScreen'));
  }

  function buildReviewList(results) {
    els.reviewList.innerHTML = state.questions.map((q, i) => {
      const ans = state.answers[q.id] || { answer: [], flagged: false };
      const userAns = ans.answer || [];
      const correctIdx = 0;
      const isCorrect = q.multi
        ? arraysEqual(userAns.sort(), [correctIdx].sort())
        : userAns.includes(correctIdx);
      const scenarioMeta = CJSDSIM.scenarioMeta[q.scenario] || {};

      const options = q.t?.[I18N.currentLang]?.slice(1, 5) || q.t?.en?.slice(1, 5) || [];

      return `
        <li class="review-item ${isCorrect ? 'correct' : 'incorrect'} ${ans.flagged ? 'flagged' : ''}" data-scenario="${q.scenario}" data-domain="${q.domain}">
          <div class="review-header">
            <span class="review-number">Q${i + 1}</span>
            <span class="review-scenario" style="background:${scenarioMeta.color || 'var(--sap-teal)'}">${I18N.t(scenarioMeta.labelKey || q.scenario)}</span>
            <span class="review-result ${isCorrect ? 'correct' : 'incorrect'}">${isCorrect ? '✓' : '✗'}</span>
            ${ans.flagged ? '<span class="review-flag">🚩</span>' : ''}
          </div>
          <p class="review-question">${q.t?.[I18N.currentLang]?.[0] || q.t?.en?.[0] || ''}</p>
          <div class="review-options">
            ${options.map((opt, oi) => {
              const userSelected = userAns.includes(oi);
              const isCorrectOpt = oi === correctIdx;
              let cls = 'review-opt';
              if (userSelected && isCorrectOpt) cls += ' user-correct';
              else if (userSelected && !isCorrectOpt) cls += ' user-incorrect';
              else if (!userSelected && isCorrectOpt) cls += ' correct-answer';
              return `<div class="${cls}">${oi === userAns[0] && !q.multi ? '→ ' : ''}${opt}${isCorrectOpt ? ' ✓' : ''}</div>`;
            }).join('')}
          </div>
          <p class="review-explanation">${q.t?.[I18N.currentLang]?.[5] || q.t?.en?.[5] || ''}</p>
        </li>
      `;
    }).join('');
  }

  function buildReviewFilters() {
    const scenarios = [...new Set(state.questions.map(q => q.scenario))];
    const domains = [...new Set(state.questions.map(q => q.domain))];

    const scenarioMeta = CJSDSIM.scenarioMeta;
    const domainMeta = CJSDSIM.domainMeta;

    els.reviewFilters.innerHTML = `
      <button type="button" class="filter-btn active" data-filter="all" data-type="all">${I18N.currentLang === 'pt' ? 'Todas' : 'All'}</button>
      ${scenarios.map(s => {
        const meta = scenarioMeta[s] || {};
        return `<button type="button" class="filter-btn" data-filter="${s}" data-type="scenario" style="--filter-color: ${meta.color || 'var(--sap-teal)'}">${I18N.t(meta.labelKey || s)}</button>`;
      }).join('')}
      ${domains.map(d => {
        const meta = domainMeta[d] || {};
        return `<button type="button" class="filter-btn" data-filter="${d}" data-type="domain">${I18N.t(meta.labelKey || d)}</button>`;
      }).join('')}
    `;

    els.reviewFilters.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        els.reviewFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterReviewList(btn.dataset.filter, btn.dataset.type);
      });
    });
  }

  function filterReviewList(filter, type) {
    els.reviewList.querySelectorAll('.review-item').forEach(item => {
      if (filter === 'all') {
        item.style.display = '';
      } else if (type === 'scenario') {
        item.style.display = item.dataset.scenario === filter ? '' : 'none';
      } else if (type === 'domain') {
        item.style.display = item.dataset.domain === filter ? '' : 'none';
      }
    });
  }

  function finishExam() {
    if (state.finished) return;
    const results = scoreExam();
    showResults(results);
  }

  function discardExam() {
    clearState();
    state.questions = [];
    state.currentIndex = 0;
    state.answers = {};
    state.elapsedBeforePause = 0;
    state.finished = false;
    pauseTimer();
    showScreen('start');
    renderStartScreen();
  }

  function newExam() {
    clearState();
    state.questions = [];
    state.currentIndex = 0;
    state.answers = {};
    state.elapsedBeforePause = 0;
    state.finished = false;
    pauseTimer();
    showScreen('start');
    renderStartScreen();
  }

  // Start screen
  function renderStartScreen() {
    const saved = loadState();
    const hasSaved = saved && saved.examId && saved.questions?.length;

    els.facts.innerHTML = `
      <div><dt>${I18N.currentLang === 'pt' ? 'Questões' : 'Questions'}</dt><dd>${I18N.examConfig.totalQuestions}</dd></div>
      <div><dt>${I18N.currentLang === 'pt' ? 'Tempo' : 'Time'}</dt><dd>${I18N.examConfig.examDurationMinutes} ${I18N.currentLang === 'pt' ? 'minutos' : 'minutes'}</dd></div>
      <div><dt>${I18N.currentLang === 'pt' ? 'Pontuação para aprovação' : 'Passing score'}</dt><dd>${I18N.examConfig.passScore}%</dd></div>
      <div><dt>${I18N.currentLang === 'pt' ? 'Idiomas' : 'Languages'}</dt><dd>PT / EN</dd></div>
    `;

    // Bank choice (single bank for C_JSD - all combined)
    els.bankChoice.innerHTML = `
      <label>
        <input type="radio" name="bank" value="full" checked>
        <span>${I18N.currentLang === 'pt' ? 'Exame completo (todos os domínios)' : 'Full exam (all domains)'}</span>
      </label>
    `;

    els.resumeBtn.hidden = !hasSaved;
    els.discardBtn.hidden = !hasSaved;

    if (hasSaved) {
      els.resumeBtn.textContent = I18N.t('resume');
      els.discardBtn.textContent = I18N.t('discard');
    }
  }

  // Event bindings
  function bindEvents() {
    els.startBtn.addEventListener('click', () => {
      const questions = CJSDSIM.buildQuestionPool(CJSDSIM.examPlan);
      startExam(questions);
    });

    els.resumeBtn.addEventListener('click', () => {
      const saved = loadState();
      if (saved) {
        const questions = CJSDSIM.buildQuestionPool(CJSDSIM.examPlan);
        // Restore original question order by matching IDs
        const questionMap = new Map(questions.map(q => [q.id, q]));
        const orderedQuestions = saved.questions.map(id => questionMap.get(id)).filter(Boolean);
        resumeExam(saved, orderedQuestions);
      }
    });

    els.discardBtn.addEventListener('click', () => {
      if (confirm(I18N.t('discardConfirm'))) {
        discardExam();
      }
    });

    els.nextBtn.addEventListener('click', () => {
      if (state.currentIndex === state.questions.length - 1) {
        if (confirm(I18N.t('finishConfirm'))) finishExam();
      } else {
        nextQuestion();
      }
    });

    els.prevBtn.addEventListener('click', prevQuestion);
    els.flagBtn.addEventListener('click', toggleFlag);
    els.finishBtn.addEventListener('click', () => {
      if (confirm(I18N.t('finishConfirm'))) finishExam();
    });

    els.newExamBtn.addEventListener('click', newExam);
    els.printBtn.addEventListener('click', () => window.print());

    // Keyboard navigation
    document.addEventListener('keydown', e => {
      if (els.examScreen.hidden) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      switch (e.key) {
        case 'ArrowRight':
        case ' ': nextQuestion(); break;
        case 'ArrowLeft': prevQuestion(); break;
        case 'f': case 'F': toggleFlag(); break;
        case '1': case '2': case '3': case '4':
          selectOption(parseInt(e.key, 10) - 1);
          break;
      }
    });

    // Option selection via click on label
    els.qOptions.addEventListener('click', e => {
      const label = e.target.closest('.option');
      if (!label || state.finished) return;
      const input = label.querySelector('input');
      if (input) {
        input.checked = !input.checked;
        input.dispatchEvent(new Event('change'));
      }
    });

    els.qOptions.addEventListener('change', e => {
      if (e.target.type === 'radio') {
        // Radio: uncheck others
        els.qOptions.querySelectorAll('input[type="radio"]').forEach(r => {
          r.closest('.option').classList.toggle('selected', r.checked);
        });
      } else if (e.target.type === 'checkbox') {
        e.target.closest('.option').classList.toggle('selected', e.target.checked);
      }
    });
  }

  function selectOption(idx) {
    const inputs = els.qOptions.querySelectorAll('input');
    if (inputs[idx]) {
      inputs[idx].checked = true;
      inputs[idx].dispatchEvent(new Event('change'));
    }
  }

  // Confirm dialog
  function showConfirm(messageKey, warnKey, onConfirm) {
    els.confirmText.textContent = I18N.t(messageKey);
    els.confirmWarn.textContent = I18N.t(warnKey);
    els.confirmDialog.returnValue = '';
    els.confirmDialog.showModal();

    const handleClose = () => {
      if (els.confirmDialog.returnValue === 'confirm') onConfirm();
      els.confirmDialog.removeEventListener('close', handleClose);
    };
    els.confirmDialog.addEventListener('close', handleClose);
  }

  // Init
  function init() {
    cacheElements();
    bindEvents();
    renderStartScreen();

    // Check for saved exam on load
    const saved = loadState();
    if (saved && saved.examId) {
      els.resumeBtn.hidden = false;
      els.discardBtn.hidden = false;
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  // Expose for debugging
  root.CJSDSIM.engine = { state, finishExam, saveState, loadState };
})(this);