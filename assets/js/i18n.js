/* i18n — Portuguese / English for SAP C_JSD Simulator */
(function (root) {
  'use strict';

  const strings = {
    pt: {
      // Home
      homeTitle: 'Simulado SAP C_JSD',
      homeIntro: 'Prepare-se para a certificação SAP Certified Associate — Joule Studio Developer com simulados fiéis ao exame oficial e flashcards de estudo.',
      language: 'Idioma',
      allCerts: 'Todas as certificações',
      disclaimer: 'Simulado não oficial. Não afiliado à SAP SE. Baseado em conteúdo público do Joule Studio.',

      // Certification cards
      cardSimuladoTitle: 'Simulado C_JSD',
      cardSimuladoDesc: 'Exame completo cronometrado com questões baseadas no conteúdo oficial do Joule Studio.',
      cardSimuladoMeta1: '~50 questões · 90 minutos',
      cardSimuladoMeta2: 'Bilíngue PT/EN · Pontuação escalonada',
      cardFlashcardsTitle: 'Flashcards C_JSD',
      cardFlashcardsDesc: 'Modo de estudo com cartões de repetição espaçada cobrindo todos os domínios do exame.',
      cardFlashcardsMeta1: 'Todos os tópicos do Joule Studio',
      cardFlashcardsMeta2: 'Virar · Marcar · Acompanhar progresso',

      // Exam UI
      appTitle: 'Simulado SAP C_JSD',
      appSubtitle: 'Joule Studio Developer — Certificação Oficial',
      timeLeft: 'Tempo restante',
      introTitle: 'Simulado SAP C_JSD — Joule Studio Developer',
      introText: 'Este simulado replica o formato da prova oficial SAP C_JSD. As questões são baseadas no conteúdo dos transcritos oficiais do Joule Studio (português/inglês), cobrindo agentes, fluxos de trabalho, MCP, AI Agent Hub, deployment e governança.',
      bankLabel: 'Banco de questões',
      rules: 'Apenas uma resposta correta por questão, salvo indicação de "Selecione todas que se aplicam". Não há penalidade por chutes. O tempo é de 90 minutos.',
      start: 'Iniciar simulado',
      resume: 'Retomar simulado',
      discard: 'Descartar progresso',
      navigator: 'Navegador de questões',
      answered: 'Respondida',
      flagged: 'Marcada',
      unanswered: 'Não respondida',
      finish: 'Finalizar exame',
      scenario: 'Cenário',
      context: 'Contexto',
      originalEnglish: 'Texto original em inglês:',
      prev: 'Anterior',
      next: 'Próxima',
      confirmQuestion: 'Tem certeza?',
      cancel: 'Cancelar',
      confirm: 'Confirmar',

      // Results
      byScenario: 'Desempenho por cenário',
      byDomain: 'Desempenho por domínio',
      review: 'Revisar questões',
      printResult: 'Imprimir resultado',
      newExam: 'Novo simulado',

      // Domains (SAP C_JSD specific)
      domainJouleStudio: 'Joule Studio Fundamentals',
      domainAgents: 'AI Agents Development',
      domainWorkflows: 'Workflows & N8n Integration',
      domainMCP: 'MCP Servers & Integration',
      domainAIAgentHub: 'AI Agent Hub & Governance',
      domainDeployment: 'Deployment & Runtime',
      domainBestPractices: 'Clean Core & Best Practices',

      // Scenarios (mapped to Joule Studio content areas)
      scenarioJouleStudio: 'Joule Studio Overview',
      scenarioAgents: 'Building AI Agents',
      scenarioWorkflows: 'Workflows with N8n',
      scenarioMCP: 'MCP Server Integration',
      scenarioAIAgentHub: 'AI Agent Hub Governance',
      scenarioDeployment: 'Deployment & Observability',
      scenarioBestPractices: 'SAP Clean Core Practices',

      // Exam config
      examDurationMinutes: 90,
      totalQuestions: 50,
      passScore: 65, // percentage

      // Flashcards
      flashcardsTitle: 'Flashcards SAP C_JSD',
      flashcardsSubtitle: 'Modo de estudo — Joule Studio Developer',
      flipCard: 'Virar cartão',
      markKnown: 'Sei isso',
      markUnknown: 'Revisar depois',
      nextCard: 'Próximo cartão',
      prevCard: 'Cartão anterior',
      progress: 'Progresso',
      resetProgress: 'Resetar progresso',
      allCards: 'Todos os cartões',
      flaggedCards: 'Marcados para revisão',
      studyMode: 'Modo estudo',
      quizMode: 'Modo quiz',
      tapToFlip: 'Clique ou toque para virar',
      explanation: 'Explicação',
      noCardsMatch: 'Nenhum card corresponde aos filtros atuais',
      filterScenario: 'Cenário',
      filterStatus: 'Status',
      filterDomain: 'Domínio',
      all: 'Todos',
      new: 'Novo',
      learning: 'Aprendendo',
      mastered: 'Dominado',
      cardsShuffled: 'Cards embaralhados',
      progressReset: 'Progresso reiniciado',
      confirmResetText: 'Isso apagará todo seu progresso de revisão (status, intervalos, revisões).',
      confirmResetWarn: 'Esta ação não pode ser desfeita.',
      progressTitle: 'Progresso por cenário',
      filters: 'Filtros',
      confirmReset: 'Confirmar reset do progresso?',

      // Toast messages
      toastSaved: 'Progresso salvo automaticamente.',
      toastResumed: 'Simulado retomado.',
      toastDiscarded: 'Progresso descartado.',
      toastFinished: 'Exame finalizado. Resultados salvos.',
      toastLangChanged: 'Idioma alterado.',

      // Confirm dialog
      confirmText: 'Esta ação não pode ser desfeita.',
      confirmWarn: 'Todo o progresso deste simulado será perdido.',
      discardConfirm: 'Descartar progresso e recomeçar?',
      finishConfirm: 'Finalizar o exame agora?',
      resumeConfirm: 'Retomar o simulado salvo?',

      // Accessibility
      srOnly: 'visualmente oculto',
      langSelectLabel: 'Selecionar idioma',
      themeToggleLabel: 'Alternar tema',
      flagBtnLabel: 'Marcar/desmarcar questão',
      timerLabel: 'Cronômetro do exame'
    },

    en: {
      // Home
      homeTitle: 'SAP C_JSD Practice Exam',
      homeIntro: 'Prepare for the SAP Certified Associate — Joule Studio Developer certification with exam-faithful practice tests and study flashcards.',
      language: 'Language',
      allCerts: 'All certifications',
      disclaimer: 'Unofficial practice exam. Not affiliated with SAP SE. Based on public Joule Studio content.',

      // Certification cards
      cardSimuladoTitle: 'C_JSD Practice Exam',
      cardSimuladoDesc: 'Full timed exam with questions based on official Joule Studio content.',
      cardSimuladoMeta1: '~50 questions · 90 minutes',
      cardSimuladoMeta2: 'Bilingual PT/EN · Scaled scoring',
      cardFlashcardsTitle: 'C_JSD Flashcards',
      cardFlashcardsDesc: 'Spaced repetition study mode covering all exam domains.',
      cardFlashcardsMeta1: 'All Joule Studio topics',
      cardFlashcardsMeta2: 'Flip · Mark · Track progress',

      // Exam UI
      appTitle: 'SAP C_JSD Practice Exam',
      appSubtitle: 'Joule Studio Developer — Official Certification',
      timeLeft: 'Time remaining',
      introTitle: 'SAP C_JSD Practice Exam — Joule Studio Developer',
      introText: 'This practice exam replicates the official SAP C_JSD format. Questions are based on official Joule Studio transcripts (Portuguese/English), covering agents, workflows, MCP, AI Agent Hub, deployment, and governance.',
      bankLabel: 'Question bank',
      rules: 'Single correct answer per question unless marked "Select all that apply". No penalty for guessing. Time limit: 90 minutes.',
      start: 'Start exam',
      resume: 'Resume exam',
      discard: 'Discard progress',
      navigator: 'Question navigator',
      answered: 'Answered',
      flagged: 'Flagged',
      unanswered: 'Unanswered',
      finish: 'Finish exam',
      scenario: 'Scenario',
      context: 'Context',
      originalEnglish: 'Original English text:',
      prev: 'Previous',
      next: 'Next',
      confirmQuestion: 'Are you sure?',
      cancel: 'Cancel',
      confirm: 'Confirm',

      // Results
      byScenario: 'Performance by scenario',
      byDomain: 'Performance by domain',
      review: 'Review questions',
      printResult: 'Print result',
      newExam: 'New exam',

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

      // Exam config
      examDurationMinutes: 90,
      totalQuestions: 50,
      passScore: 65,

      // Flashcards
      flashcardsTitle: 'SAP C_JSD Flashcards',
      flashcardsSubtitle: 'Study mode — Joule Studio Developer',
      flipCard: 'Flip card',
      markKnown: 'I know this',
      markUnknown: 'Review later',
      nextCard: 'Next card',
      prevCard: 'Previous card',
      progress: 'Progress',
      resetProgress: 'Reset progress',
      allCards: 'All cards',
      flaggedCards: 'Flagged for review',
      studyMode: 'Study mode',
      quizMode: 'Quiz mode',
      tapToFlip: 'Click or tap to flip',
      explanation: 'Explanation',
      noCardsMatch: 'No cards match current filters',
      filterScenario: 'Scenario',
      filterStatus: 'Status',
      filterDomain: 'Domain',
      all: 'All',
      new: 'New',
      learning: 'Learning',
      mastered: 'Mastered',
      cardsShuffled: 'Cards shuffled',
      progressReset: 'Progress reset',
      confirmResetText: 'This will erase all your review progress (status, intervals, reviews).',
      confirmResetWarn: 'This action cannot be undone.',
      progressTitle: 'Progress by scenario',
      filters: 'Filters',
      confirmReset: 'Confirm progress reset?',

      // Toast messages
      toastSaved: 'Progress auto-saved.',
      toastResumed: 'Exam resumed.',
      toastDiscarded: 'Progress discarded.',
      toastFinished: 'Exam completed. Results saved.',
      toastLangChanged: 'Language changed.',

      // Confirm dialog
      confirmText: 'This action cannot be undone.',
      confirmWarn: 'All progress for this exam will be lost.',
      discardConfirm: 'Discard progress and restart?',
      finishConfirm: 'Finish the exam now?',
      resumeConfirm: 'Resume saved exam?',

      // Accessibility
      srOnly: 'visually hidden',
      langSelectLabel: 'Select language',
      themeToggleLabel: 'Toggle theme',
      flagBtnLabel: 'Flag/unflag question',
      timerLabel: 'Exam timer'
    }
  };

  // Domains and scenarios configuration for the exam engine
  const examConfig = {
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

  // Expose
  root.I18N = {
    strings,
    examConfig,
    currentLang: 'pt',
    t(key, lang) {
      const l = lang || this.currentLang;
      return (strings[l] && strings[l][key]) || strings.en[key] || key;
    },
    apply(scope) {
      const rootEl = scope || document;
      rootEl.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = this.t(key);
        if (el.tagName === 'SELECT') return; // handled separately
        if (el.tagName === 'INPUT' && el.type === 'placeholder') {
          el.placeholder = val;
        } else {
          el.textContent = val;
        }
      });
    },
    setLang(lang) {
      if (strings[lang]) {
        this.currentLang = lang;
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
        document.documentElement.dir = 'ltr';
        this.apply(document);
        this.updateLangSelect();
        this.showToast(this.t('toastLangChanged'));
      }
    },
    updateLangSelect() {
      const select = document.getElementById('langSelect');
      if (!select) return;
      select.innerHTML = `
        <option value="pt" ${this.currentLang === 'pt' ? 'selected' : ''}>Português</option>
        <option value="en" ${this.currentLang === 'en' ? 'selected' : ''}>English</option>
      `;
      select.value = this.currentLang;
    },
    showToast(msg) {
      const toast = document.getElementById('toast');
      if (!toast) return;
      toast.textContent = msg;
      toast.hidden = false;
      setTimeout(() => { toast.hidden = true; }, 3000);
    },
    init() {
      this.updateLangSelect();
      const select = document.getElementById('langSelect');
      if (select) {
        select.addEventListener('change', e => this.setLang(e.target.value));
      }
      // Theme toggle
      const themeBtn = document.getElementById('themeToggle');
      if (themeBtn) {
        themeBtn.addEventListener('click', () => {
          const pressed = themeBtn.getAttribute('aria-pressed') === 'true';
          themeBtn.setAttribute('aria-pressed', !pressed);
          document.documentElement.setAttribute('data-theme', pressed ? 'light' : 'dark');
          localStorage.setItem('theme', pressed ? 'light' : 'dark');
        });
        // Restore theme
        const saved = localStorage.getItem('theme');
        if (saved) {
          document.documentElement.setAttribute('data-theme', saved);
          themeBtn.setAttribute('aria-pressed', saved === 'dark');
        } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
          document.documentElement.setAttribute('data-theme', 'dark');
          themeBtn.setAttribute('aria-pressed', 'true');
        }
      }
    }
  };

  // Initialize on DOM ready
  document.addEventListener('DOMContentLoaded', () => root.I18N.init());
})(this);