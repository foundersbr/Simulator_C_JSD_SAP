/* i18n — Portuguese / English strings, exam config, theme + language controls, toast */
(function (root) {
  'use strict';

  const LANG_KEY = 'cjsd-lang';
  const THEME_KEY = 'cjsd-theme';

  const strings = {
    pt: {
      // Shell
      language: 'Idioma',
      home: 'Início',
      allCerts: 'Início',
      disclaimer: 'Simulado não oficial. Não afiliado à SAP SE. Baseado em conteúdo público do Joule Studio.',
      themeToDark: 'Ativar tema escuro',
      themeToLight: 'Ativar tema claro',
      skipToContent: 'Pular para o conteúdo',

      // Home
      homeTitle: 'Simulado SAP C_JSD',
      homeEyebrow: 'SAP Certified Associate · Joule Studio Developer',
      homeHeadline: 'Treine para o C_JSD no mesmo ritmo da prova real.',
      homeIntro: 'Simulado cronometrado com 50 questões nos sete domínios do exame, correção comentada e flashcards com repetição espaçada para fixar o que você errou.',
      ctaExam: 'Iniciar simulado',
      ctaStudy: 'Estudar com flashcards',
      statQuestions: 'questões',
      statMinutes: 'minutos',
      statPass: 'para aprovar',
      statDomains: 'domínios',
      modesTitle: 'Dois modos de preparação',
      cardSimuladoTitle: 'Simulado cronometrado',
      cardSimuladoDesc: 'Condições de prova: 90 minutos, navegador de questões, marcação para revisão e relatório por domínio ao final.',
      cardSimuladoMeta1: '50 questões · 90 min',
      cardSimuladoMeta2: 'Correção comentada',
      cardFlashcardsTitle: 'Flashcards de estudo',
      cardFlashcardsDesc: 'Revise conceito por conceito, avalie se sabia a resposta e acompanhe o domínio de cada tópico.',
      cardFlashcardsMeta1: 'Repetição espaçada',
      cardFlashcardsMeta2: 'Progresso por domínio',
      blueprintTitle: 'Blueprint do exame',
      blueprintIntro: 'Distribuição de peso por domínio usada para montar cada simulado.',
      weight: 'peso',
      lastAttempt: 'Última tentativa',
      noAttempts: 'Nenhuma tentativa ainda. Seu histórico aparece aqui.',

      // Exam shell
      appTitle: 'Simulado SAP C_JSD',
      appSubtitle: 'Joule Studio Developer',
      flashcardsSubtitle: 'Flashcards de estudo',
      timeLeft: 'Tempo restante',
      introTitle: 'Simulado SAP C_JSD — Joule Studio Developer',
      introText: 'Este simulado replica o formato da prova oficial SAP C_JSD. As questões cobrem Joule Studio, agentes, fluxos de trabalho, MCP, AI Agent Hub, deployment e boas práticas de Clean Core.',
      bankLabel: 'Banco de questões',
      fullExam: 'Exame completo (todos os domínios)',
      rules: 'Uma resposta correta por questão, salvo indicação “Selecione todas que se aplicam”. Questões sem resposta contam como erradas; não há penalidade por chute. O progresso é salvo automaticamente neste navegador.',
      shortcuts: 'Atalhos: ← → navegar · 1–4 responder · F marcar para revisão',
      factQuestions: 'Questões',
      factTime: 'Duração',
      factPass: 'Nota mínima',
      factLanguages: 'Idiomas',
      minutes: 'min',
      start: 'Iniciar simulado',
      resume: 'Retomar simulado',
      discard: 'Descartar e recomeçar',
      historyTitle: 'Tentativas recentes',
      savedExam: 'Você tem um simulado em andamento: {answered} de {total} respondidas, {time} restantes.',

      // Exam
      navigator: 'Questões',
      answered: 'Respondida',
      flagged: 'Marcada',
      unanswered: 'Em branco',
      current: 'Atual',
      answeredCount: '{n} de {total} respondidas',
      finish: 'Finalizar exame',
      scenario: 'Sobre este cenário',
      context: 'Domínio',
      questionOf: 'Questão {n} de {total}',
      originalEnglish: 'Texto original em inglês:',
      selectAll: 'Selecione todas que se aplicam',
      chooseOne: 'Escolha a opção correta',
      chooseMany: 'Escolha as opções corretas',
      flag: 'Marcar para revisão',
      unflag: 'Remover marcação',
      prev: 'Anterior',
      next: 'Próxima',
      review: 'Revisar questões',
      checkAnswer: 'Confirmar resposta',
      checkNeedAnswer: 'Selecione uma alternativa antes de confirmar.',
      checkNeedMore: 'Esta questão pede {n} alternativas. Selecione todas antes de confirmar.',
      feedbackCorrect: 'Correto!',
      feedbackWrong: 'Incorreto',
      whyCorrect: 'Por que esta é a resposta correta',
      whyWrong: 'Por que a sua escolha está errada',
      wrongGeneric: 'Esta alternativa não atende ao que a questão pede. Compare com a resposta correta e a explicação acima.',
      missedOptions: 'Você deixou de marcar uma alternativa correta:',
      checkedLocked: 'Resposta já conferida.',
      timeWarn15: 'Restam 15 minutos.',
      timeWarn5: 'Restam 5 minutos.',
      timeUp: 'Tempo esgotado. O exame foi finalizado.',

      // Confirm dialog
      confirmQuestion: 'Tem certeza?',
      cancel: 'Cancelar',
      confirm: 'Confirmar',
      finishConfirm: 'Finalizar o exame agora?',
      finishSummary: 'Você respondeu {answered} de {total} questões.',
      finishUnanswered: '{n} sem resposta serão contadas como erradas.',
      finishFlagged: '{n} ainda marcadas para revisão.',
      discardConfirm: 'Descartar o simulado em andamento?',
      discardWarn: 'Respostas e tempo deste simulado serão perdidos.',

      // Results
      passed: 'Aprovado',
      failed: 'Reprovado',
      scoreSummary: 'Você acertou {correct} de {total} questões.',
      passingScore: 'Nota mínima: {pass}%',
      timeUsed: 'Tempo utilizado: {time}',
      byScenario: 'Desempenho por cenário',
      byDomain: 'Desempenho por domínio',
      weakestDomain: 'Ponto a reforçar: {domain}',
      filterAll: 'Todas',
      filterIncorrect: 'Erradas',
      filterFlagged: 'Marcadas',
      filterUnanswered: 'Em branco',
      filterNone: 'Nenhuma questão neste filtro.',
      yourAnswer: 'Sua resposta',
      correctAnswer: 'Resposta correta',
      notAnswered: 'Não respondida',
      explanation: 'Explicação',
      printResult: 'Imprimir resultado',
      newExam: 'Novo simulado',
      studyMistakes: 'Estudar com flashcards',

      // Domains
      domainJouleStudio: 'Joule Studio Fundamentals',
      domainAgents: 'AI Agents Development',
      domainWorkflows: 'Workflows & N8n Integration',
      domainMCP: 'MCP Servers & Integration',
      domainAIAgentHub: 'AI Agent Hub & Governance',
      domainDeployment: 'Deployment & Runtime',
      domainBestPractices: 'Clean Core & Best Practices',

      // Scenarios
      scenarioJouleStudio: 'Joule Studio Overview',
      scenarioAgents: 'Building AI Agents',
      scenarioWorkflows: 'Workflows with N8n',
      scenarioMCP: 'MCP Server Integration',
      scenarioAIAgentHub: 'AI Agent Hub Governance',
      scenarioDeployment: 'Deployment & Observability',
      scenarioBestPractices: 'SAP Clean Core Practices',

      // Flashcards
      flashcardsTitle: 'Flashcards SAP C_JSD',
      totalCards: 'cartões',
      reviewed: 'revisados',
      mastered: 'dominados',
      cardCounter: 'Cartão {n} de {total}',
      flipCard: 'Virar',
      markKnown: 'Eu sabia',
      markUnknown: 'Revisar de novo',
      rateHint: 'Você sabia a resposta?',
      tapToFlip: 'Clique, toque ou pressione Espaço para ver a resposta',
      answerLabel: 'Resposta',
      noCardsMatch: 'Nenhum cartão corresponde aos filtros atuais.',
      clearFilters: 'Limpar filtros',
      progressTitle: 'Progresso por domínio',
      filters: 'Filtros',
      filterScenario: 'Cenário',
      filterStatus: 'Status',
      filterDomain: 'Domínio',
      all: 'Todos',
      new: 'Novo',
      learning: 'Aprendendo',
      masteredStatus: 'Dominado',
      shuffle: 'Embaralhar',
      resetProgress: 'Zerar progresso',
      cardsShuffled: 'Cartões embaralhados.',
      progressReset: 'Progresso zerado.',
      confirmReset: 'Zerar todo o progresso?',
      confirmResetText: 'Isso apaga o status e o histórico de revisão de todos os cartões.',
      confirmResetWarn: 'Esta ação não pode ser desfeita.',
      fcShortcuts: 'Atalhos: Espaço virar · ← → navegar · 1 revisar de novo · 2 eu sabia',
      prevCard: 'Cartão anterior',
      nextCard: 'Próximo cartão',

      // Toasts
      toastLangChanged: 'Idioma alterado para português.',
      toastResumed: 'Simulado retomado.',
      toastDiscarded: 'Simulado descartado.'
    },

    en: {
      // Shell
      language: 'Language',
      home: 'Home',
      allCerts: 'Home',
      disclaimer: 'Unofficial practice exam. Not affiliated with SAP SE. Based on public Joule Studio content.',
      themeToDark: 'Switch to dark theme',
      themeToLight: 'Switch to light theme',
      skipToContent: 'Skip to content',

      // Home
      homeTitle: 'SAP C_JSD Practice Exam',
      homeEyebrow: 'SAP Certified Associate · Joule Studio Developer',
      homeHeadline: 'Train for C_JSD at the pace of the real exam.',
      homeIntro: 'A timed exam with 50 questions across the seven exam domains, explained answers, and spaced-repetition flashcards to lock in what you missed.',
      ctaExam: 'Start practice exam',
      ctaStudy: 'Study with flashcards',
      statQuestions: 'questions',
      statMinutes: 'minutes',
      statPass: 'to pass',
      statDomains: 'domains',
      modesTitle: 'Two ways to prepare',
      cardSimuladoTitle: 'Timed practice exam',
      cardSimuladoDesc: 'Exam conditions: 90 minutes, question navigator, flag for review and a per-domain report at the end.',
      cardSimuladoMeta1: '50 questions · 90 min',
      cardSimuladoMeta2: 'Explained answers',
      cardFlashcardsTitle: 'Study flashcards',
      cardFlashcardsDesc: 'Review concept by concept, rate whether you knew the answer and track mastery of each topic.',
      cardFlashcardsMeta1: 'Spaced repetition',
      cardFlashcardsMeta2: 'Progress by domain',
      blueprintTitle: 'Exam blueprint',
      blueprintIntro: 'Weight per domain used to assemble every practice exam.',
      weight: 'weight',
      lastAttempt: 'Last attempt',
      noAttempts: 'No attempts yet. Your history will show up here.',

      // Exam shell
      appTitle: 'SAP C_JSD Practice Exam',
      appSubtitle: 'Joule Studio Developer',
      flashcardsSubtitle: 'Study flashcards',
      timeLeft: 'Time remaining',
      introTitle: 'SAP C_JSD Practice Exam — Joule Studio Developer',
      introText: 'This practice exam replicates the official SAP C_JSD format. Questions cover Joule Studio, agents, workflows, MCP, AI Agent Hub, deployment and Clean Core best practices.',
      bankLabel: 'Question bank',
      fullExam: 'Full exam (all domains)',
      rules: 'One correct answer per question unless marked “Select all that apply”. Unanswered questions count as wrong; there is no penalty for guessing. Progress is saved automatically in this browser.',
      shortcuts: 'Shortcuts: ← → navigate · 1–4 answer · F flag for review',
      factQuestions: 'Questions',
      factTime: 'Duration',
      factPass: 'Passing score',
      factLanguages: 'Languages',
      minutes: 'min',
      start: 'Start exam',
      resume: 'Resume exam',
      discard: 'Discard and restart',
      historyTitle: 'Recent attempts',
      savedExam: 'You have an exam in progress: {answered} of {total} answered, {time} left.',

      // Exam
      navigator: 'Questions',
      answered: 'Answered',
      flagged: 'Flagged',
      unanswered: 'Blank',
      current: 'Current',
      answeredCount: '{n} of {total} answered',
      finish: 'Finish exam',
      scenario: 'About this scenario',
      context: 'Domain',
      questionOf: 'Question {n} of {total}',
      originalEnglish: 'Original English text:',
      selectAll: 'Select all that apply',
      chooseOne: 'Choose the correct option',
      chooseMany: 'Choose the correct options',
      flag: 'Flag for review',
      unflag: 'Remove flag',
      prev: 'Previous',
      next: 'Next',
      review: 'Review questions',
      checkAnswer: 'Check answer',
      checkNeedAnswer: 'Select an option before checking.',
      checkNeedMore: 'This question needs {n} options. Select all of them before checking.',
      feedbackCorrect: 'Correct!',
      feedbackWrong: 'Incorrect',
      whyCorrect: 'Why this is the correct answer',
      whyWrong: 'Why your choice is wrong',
      wrongGeneric: 'This option does not match what the question asks. Compare it with the correct answer and the explanation above.',
      missedOptions: 'You missed a correct option:',
      checkedLocked: 'Answer already checked.',
      timeWarn15: '15 minutes left.',
      timeWarn5: '5 minutes left.',
      timeUp: 'Time is up. The exam has been submitted.',

      // Confirm dialog
      confirmQuestion: 'Are you sure?',
      cancel: 'Cancel',
      confirm: 'Confirm',
      finishConfirm: 'Finish the exam now?',
      finishSummary: 'You answered {answered} of {total} questions.',
      finishUnanswered: '{n} unanswered will be counted as wrong.',
      finishFlagged: '{n} still flagged for review.',
      discardConfirm: 'Discard the exam in progress?',
      discardWarn: 'Answers and time for this exam will be lost.',

      // Results
      passed: 'Passed',
      failed: 'Failed',
      scoreSummary: 'You answered {correct} of {total} questions correctly.',
      passingScore: 'Passing score: {pass}%',
      timeUsed: 'Time used: {time}',
      byScenario: 'Performance by scenario',
      byDomain: 'Performance by domain',
      weakestDomain: 'Focus area: {domain}',
      filterAll: 'All',
      filterIncorrect: 'Wrong',
      filterFlagged: 'Flagged',
      filterUnanswered: 'Blank',
      filterNone: 'No questions in this filter.',
      yourAnswer: 'Your answer',
      correctAnswer: 'Correct answer',
      notAnswered: 'Not answered',
      explanation: 'Explanation',
      printResult: 'Print result',
      newExam: 'New exam',
      studyMistakes: 'Study with flashcards',

      // Domains
      domainJouleStudio: 'Joule Studio Fundamentals',
      domainAgents: 'AI Agents Development',
      domainWorkflows: 'Workflows & N8n Integration',
      domainMCP: 'MCP Servers & Integration',
      domainAIAgentHub: 'AI Agent Hub & Governance',
      domainDeployment: 'Deployment & Runtime',
      domainBestPractices: 'Clean Core & Best Practices',

      // Scenarios
      scenarioJouleStudio: 'Joule Studio Overview',
      scenarioAgents: 'Building AI Agents',
      scenarioWorkflows: 'Workflows with N8n',
      scenarioMCP: 'MCP Server Integration',
      scenarioAIAgentHub: 'AI Agent Hub Governance',
      scenarioDeployment: 'Deployment & Observability',
      scenarioBestPractices: 'SAP Clean Core Practices',

      // Flashcards
      flashcardsTitle: 'SAP C_JSD Flashcards',
      totalCards: 'cards',
      reviewed: 'reviewed',
      mastered: 'mastered',
      cardCounter: 'Card {n} of {total}',
      flipCard: 'Flip',
      markKnown: 'I knew it',
      markUnknown: 'Review again',
      rateHint: 'Did you know the answer?',
      tapToFlip: 'Click, tap or press Space to reveal the answer',
      answerLabel: 'Answer',
      noCardsMatch: 'No cards match the current filters.',
      clearFilters: 'Clear filters',
      progressTitle: 'Progress by domain',
      filters: 'Filters',
      filterScenario: 'Scenario',
      filterStatus: 'Status',
      filterDomain: 'Domain',
      all: 'All',
      new: 'New',
      learning: 'Learning',
      masteredStatus: 'Mastered',
      shuffle: 'Shuffle',
      resetProgress: 'Reset progress',
      cardsShuffled: 'Cards shuffled.',
      progressReset: 'Progress reset.',
      confirmReset: 'Reset all progress?',
      confirmResetText: 'This erases the status and review history of every card.',
      confirmResetWarn: 'This action cannot be undone.',
      fcShortcuts: 'Shortcuts: Space flip · ← → navigate · 1 review again · 2 I knew it',
      prevCard: 'Previous card',
      nextCard: 'Next card',

      // Toasts
      toastLangChanged: 'Language switched to English.',
      toastResumed: 'Exam resumed.',
      toastDiscarded: 'Exam discarded.'
    }
  };

  const examConfig = {
    examDurationMinutes: 90,
    totalQuestions: 50,
    passScore: 65,
    domains: [
      { id: 'jouleStudio', labelKey: 'domainJouleStudio', weight: 0.15 },
      { id: 'agents', labelKey: 'domainAgents', weight: 0.25 },
      { id: 'workflows', labelKey: 'domainWorkflows', weight: 0.20 },
      { id: 'mcp', labelKey: 'domainMCP', weight: 0.15 },
      { id: 'aiAgentHub', labelKey: 'domainAIAgentHub', weight: 0.10 },
      { id: 'deployment', labelKey: 'domainDeployment', weight: 0.10 },
      { id: 'bestPractices', labelKey: 'domainBestPractices', weight: 0.05 }
    ],
    scenarios: [
      { id: 'jouleStudio', labelKey: 'scenarioJouleStudio', domain: 'jouleStudio', descriptionKey: 'scenarioDescJouleStudio' },
      { id: 'agents', labelKey: 'scenarioAgents', domain: 'agents', descriptionKey: 'scenarioDescAgents' },
      { id: 'workflows', labelKey: 'scenarioWorkflows', domain: 'workflows', descriptionKey: 'scenarioDescWorkflows' },
      { id: 'mcp', labelKey: 'scenarioMCP', domain: 'mcp', descriptionKey: 'scenarioDescMCP' },
      { id: 'aiAgentHub', labelKey: 'scenarioAIAgentHub', domain: 'aiAgentHub', descriptionKey: 'scenarioDescAIAgentHub' },
      { id: 'deployment', labelKey: 'scenarioDeployment', domain: 'deployment', descriptionKey: 'scenarioDescDeployment' },
      { id: 'bestPractices', labelKey: 'scenarioBestPractices', domain: 'bestPractices', descriptionKey: 'scenarioDescBestPractices' }
    ],
    scenarioDescriptions: {
      pt: {
        scenarioDescJouleStudio: 'Visão geral do Joule Studio: ambiente de desenvolvimento de IA da SAP para agentes, aplicações e fluxos de trabalho. Do no-code ao pro-code, fundamentado no seu negócio e governado desde o início.',
        scenarioDescAgents: 'Desenvolvimento de agentes de IA com Python padrão. O LLM cuida do planejamento e raciocínio. Agentes consultam SAP S/4HANA para dados de pedidos, fornecedores e produtos, calculando impacto de margem.',
        scenarioDescWorkflows: 'Fluxos de trabalho empresariais com N8n incorporado. Canvas visual ou geração por linguagem natural. Conectam diretamente ao SAP S/4HANA e SAP Task Center, com identidade, acesso e trilhas de auditoria integradas.',
        scenarioDescMCP: 'Servidores MCP (Model Context Protocol) estendem o alcance do agente além da SAP. Protocolo aberto — não limitado a catálogo pré-aprovado. Permitem puxar ordens de compra ativas e dados externos.',
        scenarioDescAIAgentHub: 'Governança centralizada de todos os agentes em escala. TI gerencia agentes, modelos e servidores MCP como ativos implantados/gerenciados. Ciclo de vida da definição à descomissão.',
        scenarioDescDeployment: 'Runtime gerenciado do Joule Studio executa a lógica do agente. Deploy sem ser equipe de infraestrutura. Rastreamento automático de chamadas, falhas, latência e taxas de conclusão. Políticas de segurança aplicadas em cada requisição.',
        scenarioDescBestPractices: 'SAP Clean Core: React/Next.js com modelo de dados, serviços e chamadas de API seguindo melhores práticas. Soluções reutilizáveis, enterprise-grade, mantendo você no controle.'
      },
      en: {
        scenarioDescJouleStudio: 'Joule Studio overview: SAP\'s AI development environment for agents, apps, and workflows. From no-code for business experts to pro-code for developers, grounded in your business and governed from the start.',
        scenarioDescAgents: 'AI agent development with standard Python. LLM handles planning and reasoning. Agents query SAP S/4HANA for purchase orders, supplier and product data, calculating margin impact.',
        scenarioDescWorkflows: 'Enterprise workflows with embedded N8n. Visual canvas or natural language generation. Connect directly to SAP S/4HANA and SAP Task Center, with built-in identity, access, and audit trails.',
        scenarioDescMCP: 'MCP (Model Context Protocol) servers extend agent reach beyond SAP. Open protocol — not limited to pre-approved catalog. Enable pulling active purchase orders and external data.',
        scenarioDescAIAgentHub: 'Centralized governance of all agents at scale. IT manages agents, models, and MCP servers as deployed/managed assets. Lifecycle from definition to decommission.',
        scenarioDescDeployment: 'Joule Studio managed runtime executes agent logic. Deploy without being the infrastructure team. Automatic call tracing, failures, latency, completion rates. Security policies enforced on every request.',
        scenarioDescBestPractices: 'SAP Clean Core: React/Next.js with data model, services, and API calls following best practices. Reusable, enterprise-grade solutions keeping you in control.'
      }
    }
  };

  const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';

  function storageGet(key) {
    try { return root.localStorage ? root.localStorage.getItem(key) : null; } catch (e) { return null; }
  }

  function storageSet(key, value) {
    try { if (root.localStorage) root.localStorage.setItem(key, value); } catch (e) { /* storage blocked: preference is session-only */ }
  }

  function initialLang() {
    const saved = storageGet(LANG_KEY);
    if (saved && strings[saved]) return saved;
    const nav = root.navigator && root.navigator.language;
    return nav && nav.toLowerCase().indexOf('pt') !== 0 ? 'en' : 'pt';
  }

  let toastTimer = null;

  const I18N = {
    strings,
    examConfig,
    currentLang: initialLang(),

    /** Translate a key; `{name}` placeholders are replaced from params. */
    t(key, params) {
      const table = strings[this.currentLang] || strings.pt;
      let val = table[key] != null ? table[key] : (strings.en[key] != null ? strings.en[key] : key);
      if (params && typeof val === 'string') {
        val = val.replace(/\{(\w+)\}/g, (m, p) => (params[p] != null ? params[p] : m));
      }
      return val;
    },

    apply(scope) {
      const rootEl = scope || root.document;
      rootEl.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = this.t(el.getAttribute('data-i18n'));
      });
      rootEl.querySelectorAll('[data-i18n-aria]').forEach(el => {
        el.setAttribute('aria-label', this.t(el.getAttribute('data-i18n-aria')));
      });
      rootEl.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.setAttribute('title', this.t(el.getAttribute('data-i18n-title')));
      });
    },

    setLang(lang, silent) {
      if (!strings[lang]) return;
      this.currentLang = lang;
      storageSet(LANG_KEY, lang);
      const doc = root.document;
      doc.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
      this.apply(doc);
      this.updateLangSelect();
      this.updateThemeButton();
      doc.dispatchEvent(new CustomEvent('cjsd:langchange', { detail: { lang } }));
      if (!silent) this.showToast(this.t('toastLangChanged'));
    },

    updateLangSelect() {
      const select = root.document.getElementById('langSelect');
      if (!select) return;
      if (!select.options.length) {
        select.innerHTML = '<option value="pt">Português</option><option value="en">English</option>';
      }
      select.value = this.currentLang;
    },

    currentTheme() {
      return root.document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    },

    setTheme(theme) {
      root.document.documentElement.setAttribute('data-theme', theme);
      storageSet(THEME_KEY, theme);
      this.updateThemeButton();
    },

    updateThemeButton() {
      const btn = root.document.getElementById('themeToggle');
      if (!btn) return;
      const dark = this.currentTheme() === 'dark';
      btn.innerHTML = dark ? ICON_SUN : ICON_MOON;
      btn.setAttribute('aria-label', this.t(dark ? 'themeToLight' : 'themeToDark'));
      btn.setAttribute('title', this.t(dark ? 'themeToLight' : 'themeToDark'));
    },

    showToast(msg, tone) {
      const toast = root.document.getElementById('toast');
      if (!toast) return;
      toast.textContent = msg;
      toast.className = 'toast' + (tone ? ' toast-' + tone : '');
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
    },

    init() {
      const doc = root.document;
      doc.documentElement.lang = this.currentLang === 'pt' ? 'pt-BR' : 'en';
      this.apply(doc);
      this.updateLangSelect();
      this.updateThemeButton();
      const select = doc.getElementById('langSelect');
      if (select) select.addEventListener('change', e => this.setLang(e.target.value));
      const themeBtn = doc.getElementById('themeToggle');
      if (themeBtn) {
        themeBtn.addEventListener('click', () => this.setTheme(this.currentTheme() === 'dark' ? 'light' : 'dark'));
      }
    }
  };

  root.I18N = I18N;
  root.showToast = (msg, tone) => I18N.showToast(msg, tone);

  if (root.document && root.document.addEventListener) {
    root.document.addEventListener('DOMContentLoaded', () => I18N.init());
  }
})(this);
