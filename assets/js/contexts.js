/* Contexts — Scenario & Domain configuration for SAP C_JSD exam */
(function (root) {
  'use strict';

  const I18N = root.I18N;

  // Question bank modules will register themselves here
  root.CC_BANKS = root.CC_BANKS || {};

  // Exam configuration: which banks, how many questions per scenario
  const examPlan = [
    { bank: 'jouleStudio', count: 8, scenario: 'jouleStudio' },
    { bank: 'agentsWorkflows', count: 15, scenario: 'agents' },
    { bank: 'mcpIntegration', count: 8, scenario: 'mcp' },
    { bank: 'aiAgentHub', count: 6, scenario: 'aiAgentHub' },
    { bank: 'deploymentGovernance', count: 8, scenario: 'deployment' },
    { bank: 'bestPractices', count: 5, scenario: 'bestPractices' }
  ];

  // Flatten all questions from selected banks into a single array for the exam engine
  function buildQuestionPool(selectedBanks) {
    const pool = [];
    selectedBanks.forEach(({ bank, count, scenario }) => {
      const bankData = root.CC_BANKS[bank];
      if (!bankData) {
        console.warn(`Bank "${bank}" not found`);
        return;
      }
      // Get questions for this scenario
      const questions = bankData.concepts
        .filter(q => q.scenario === scenario || !q.scenario)
        .map(q => ({ ...q, scenario, bank }));
      // Shuffle and take 'count' questions
      const shuffled = shuffleArray([...questions]);
      pool.push(...shuffled.slice(0, count));
    });
    // Final shuffle across all scenarios
    return shuffleArray(pool);
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Scenario metadata for UI
  const scenarioMeta = {
    jouleStudio: { labelKey: 'scenarioJouleStudio', color: 'var(--sap-teal)', icon: '◈' },
    agents: { labelKey: 'scenarioAgents', color: 'var(--sap-blue)', icon: '🤖' },
    workflows: { labelKey: 'scenarioWorkflows', color: 'var(--sap-purple)', icon: '⚡' },
    mcp: { labelKey: 'scenarioMCP', color: 'var(--sap-orange)', icon: '🔌' },
    aiAgentHub: { labelKey: 'scenarioAIAgentHub', color: 'var(--sap-red)', icon: '🏛️' },
    deployment: { labelKey: 'scenarioDeployment', color: 'var(--sap-green)', icon: '🚀' },
    bestPractices: { labelKey: 'scenarioBestPractices', color: 'var(--sap-indigo)', icon: '✨' }
  };

  // Domain metadata for results breakdown
  const domainMeta = {
    jouleStudio: { labelKey: 'domainJouleStudio' },
    agents: { labelKey: 'domainAgents' },
    workflows: { labelKey: 'domainWorkflows' },
    mcp: { labelKey: 'domainMCP' },
    aiAgentHub: { labelKey: 'domainAIAgentHub' },
    deployment: { labelKey: 'domainDeployment' },
    bestPractices: { labelKey: 'domainBestPractices' }
  };

  // Expose
  root.CJSDSIM = root.CJSDSIM || {};
  root.CJSDSIM.examPlan = examPlan;
  root.CJSDSIM.buildQuestionPool = buildQuestionPool;
  root.CJSDSIM.scenarioMeta = scenarioMeta;
  root.CJSDSIM.domainMeta = domainMeta;

  // Helper to get scenario description in current language
  root.CJSDSIM.getScenarioDesc = function(scenarioId) {
    const lang = I18N.currentLang;
    const descKey = `scenarioDesc${scenarioId.charAt(0).toUpperCase() + scenarioId.slice(1)}`;
    return I18N.examConfig.scenarioDescriptions[lang]?.[descKey] || '';
  };
})(this);