/* Contexts — exam plan, scenario/domain metadata and pure exam helpers */
(function (root) {
  'use strict';

  root.CC_BANKS = root.CC_BANKS || {};

  // How many questions each scenario contributes to one exam (total 50).
  // Candidates come from every loaded bank whose questions carry that scenario.
  const examPlan = [
    { scenario: 'jouleStudio', count: 8 },
    { scenario: 'agents', count: 8 },
    { scenario: 'workflows', count: 7 },
    { scenario: 'mcp', count: 8 },
    { scenario: 'aiAgentHub', count: 6 },
    { scenario: 'deployment', count: 8 },
    { scenario: 'bestPractices', count: 5 }
  ];

  const scenarioMeta = {
    jouleStudio: { labelKey: 'scenarioJouleStudio', color: 'var(--c-joule)' },
    agents: { labelKey: 'scenarioAgents', color: 'var(--c-agents)' },
    workflows: { labelKey: 'scenarioWorkflows', color: 'var(--c-workflows)' },
    mcp: { labelKey: 'scenarioMCP', color: 'var(--c-mcp)' },
    aiAgentHub: { labelKey: 'scenarioAIAgentHub', color: 'var(--c-hub)' },
    deployment: { labelKey: 'scenarioDeployment', color: 'var(--c-deploy)' },
    bestPractices: { labelKey: 'scenarioBestPractices', color: 'var(--c-practices)' }
  };

  const domainMeta = {
    jouleStudio: { labelKey: 'domainJouleStudio' },
    agents: { labelKey: 'domainAgents' },
    workflows: { labelKey: 'domainWorkflows' },
    mcp: { labelKey: 'domainMCP' },
    aiAgentHub: { labelKey: 'domainAIAgentHub' },
    deployment: { labelKey: 'domainDeployment' },
    bestPractices: { labelKey: 'domainBestPractices' }
  };

  /** Fisher-Yates on a copy; never mutates the input. */
  function shuffled(arr, random) {
    const rnd = random || Math.random;
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  /** Number of answer options in a question (t[lang] = [question, ...options, explanation]). */
  function optionCount(q) {
    const t = (q.t && (q.t.en || q.t.pt)) || [];
    return Math.max(0, t.length - 2);
  }

  /** Original option indices (0-based, among options) that are correct. Bank format: first option is correct. */
  function correctOptions(q) {
    return Array.isArray(q.correct) ? q.correct.slice() : [0];
  }

  /**
   * answer: array of original option indices selected by the user.
   * Correct only when the selected set equals the correct set exactly.
   */
  function isAnswerCorrect(q, answer) {
    const expected = correctOptions(q).sort((a, b) => a - b);
    const given = Array.from(new Set(answer || [])).sort((a, b) => a - b);
    return expected.length === given.length && expected.every((v, i) => v === given[i]);
  }

  /**
   * Immediate-feedback breakdown for one answer (original option indices).
   * wrongChosen: picked but not correct; missed: correct but not picked.
   */
  function answerFeedback(q, answer) {
    const given = Array.from(new Set(answer || []));
    const correct = correctOptions(q);
    return {
      ok: isAnswerCorrect(q, given),
      blank: given.length === 0,
      correct,
      wrongChosen: given.filter(i => correct.indexOf(i) === -1),
      missed: correct.filter(i => given.indexOf(i) === -1)
    };
  }

  /** Optional per-option rationale: q.why = { en: [4 strings], pt: [4 strings] }. Empty string when absent. */
  function optionRationale(q, original, lang) {
    const why = q && q.why;
    if (!why) return '';
    const list = why[lang] || why.en || [];
    return typeof list[original] === 'string' ? list[original] : '';
  }

  function range(n) {
    return Array.from({ length: n }, (_, i) => i);
  }

  function withOrder(q, order) {
    return Object.assign({}, q, { order });
  }

  /** All loaded questions, each tagged with the bank it came from. */
  function allQuestions() {
    const out = [];
    Object.keys(root.CC_BANKS).forEach(bankId => {
      root.CC_BANKS[bankId].concepts.forEach(q => out.push(Object.assign({}, q, { bank: bankId })));
    });
    return out;
  }

  /** Builds the exam: draws `count` random questions per scenario, shuffles each option order, shuffles all. */
  function buildQuestionPool(plan, random) {
    const questions = allQuestions();
    const pool = [];
    plan.forEach(({ scenario, count }) => {
      const candidates = questions.filter(q => q.scenario === scenario);
      if (candidates.length < count) {
        throw new Error('Scenario "' + scenario + '" has ' + candidates.length + ' questions, needs ' + count);
      }
      shuffled(candidates, random).slice(0, count).forEach(q => {
        pool.push(withOrder(q, shuffled(range(optionCount(q)), random)));
      });
    });
    return shuffled(pool, random);
  }

  /** Rebuilds a saved exam ({id, order}[] or legacy id[]) from the loaded banks. Unknown ids are dropped. */
  function restoreQuestions(saved) {
    const byId = new Map(allQuestions().map(q => [q.id, q]));
    return (saved || []).map(entry => {
      const id = typeof entry === 'string' ? entry : entry && entry.id;
      const q = byId.get(id);
      if (!q) return null;
      const n = optionCount(q);
      const order = entry && Array.isArray(entry.order) && entry.order.length === n ? entry.order : range(n);
      return withOrder(q, order);
    }).filter(Boolean);
  }

  function getScenarioDesc(scenarioId) {
    const I18N = root.I18N;
    if (!I18N || !scenarioId) return '';
    const entry = I18N.examConfig.scenarios.find(s => s.id === scenarioId);
    const descKey = entry ? entry.descriptionKey : '';
    return (I18N.examConfig.scenarioDescriptions[I18N.currentLang] || {})[descKey] || '';
  }

  root.CJSDSIM = root.CJSDSIM || {};
  Object.assign(root.CJSDSIM, {
    examPlan,
    allQuestions,
    scenarioMeta,
    domainMeta,
    shuffled,
    optionCount,
    correctOptions,
    isAnswerCorrect,
    answerFeedback,
    optionRationale,
    buildQuestionPool,
    restoreQuestions,
    getScenarioDesc
  });
})(this);
