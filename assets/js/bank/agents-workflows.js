/* Question Bank: AI Agents Development & Workflows with N8n */
(function (root) {
  'use strict';

  root.CC_BANKS = root.CC_BANKS || {};

  root.CC_BANKS.agentsWorkflows = {
    id: 'agentsWorkflows',
    concepts: [
      {
        id: 'aw01',
        scenario: 'agents',
        domain: 'agents',
        multi: false,
        t: {
          en: [
            "How does Joule Studio generate an AI agent for business impact analysis?",
            "Based on the PRD, Joule generates the specification, then generates the agent (e.g., trade impact analyst) using standard Python — your team works with familiar frameworks and open-source tools.",
            "It only generates agents in proprietary SAP languages like ABAP.",
            "It requires manual coding of all agent logic from scratch.",
            "It generates agents that can only run in SAP Cloud Platform.",
            "Joule Studio generates agents in standard Python from specifications — developers use familiar frameworks, open-source ecosystem, and the LLM handles planning/reasoning."
          ],
          pt: [
            "Como o Joule Studio gera um agente de IA para análise de impacto de negócio?",
            "Baseado no PRD, o Joule gera a especificação e então o agente (ex: analista de impacto comercial) usando Python padrão — sua equipe trabalha com frameworks familiares e ferramentas open source.",
            "Ele só gera agentes em linguagens proprietárias da SAP como ABAP.",
            "Exige codificação manual de toda a lógica do agente do zero.",
            "Gera agentes que só rodam no SAP Cloud Platform.",
            "O Joule Studio gera agentes em Python padrão a partir de especificações — desenvolvedores usam frameworks familiares, ecossistema open source, e o LLM cuida do planejamento/raciocínio."
          ]
        }
      },
      {
        id: 'aw02',
        scenario: 'agents',
        domain: 'agents',
        multi: false,
        t: {
          en: [
            "When a tariff shock occurs, what does the generated trade impact analyst agent do?",
            "Processes event inputs, queries SAP S/4HANA for purchase orders, supplier and product data, and calculates margin impact — the LLM handles planning and reasoning.",
            "Only sends an email notification to the procurement team.",
            "Automatically cancels all affected purchase orders without human review.",
            "Generates a static report that must be manually analyzed.",
            "The agent autonomously processes events, queries live SAP data (POs, suppliers, products), computes margin impact — LLM drives planning/reasoning."
          ],
          pt: [
            "Quando ocorre um choque tarifário, o que faz o agente analista de impacto comercial gerado?",
            "Processa entradas de eventos, consulta o SAP S/4HANA para ordens de compra, dados de fornecedores e produtos, e calcula impacto na margem — o LLM cuida do planejamento e raciocínio.",
            "Apenas envia notificação por e-mail para a equipe de compras.",
            "Cancela automaticamente todas as ordens de compra afetadas sem revisão humana.",
            "Gera um relatório estático que deve ser analisado manualmente.",
            "O agente processa eventos autonomamente, consulta dados SAP ao vivo (OCs, fornecedores, produtos), calcula impacto na margem — LLM impulsiona planejamento/raciocínio."
          ]
        }
      },
      {
        id: 'aw03',
        scenario: 'agents',
        domain: 'agents',
        multi: false,
        t: {
          en: [
            "What is the role of MCP (Model Context Protocol) servers in Joule Studio agents?",
            "MCP servers extend the agent's reach beyond SAP — because MCP is an open protocol, you're not limited to a pre-approved catalog and can connect to external data sources.",
            "MCP servers replace the need for SAP S/4HANA connections.",
            "MCP servers are only used for authentication and have no data access role.",
            "MCP servers are proprietary SAP protocols for internal use only.",
            "MCP (open protocol) extends agents beyond SAP — not a closed catalog, enables pulling external data like active purchase orders from any MCP server."
          ],
          pt: [
            "Qual o papel dos servidores MCP (Model Context Protocol) nos agentes do Joule Studio?",
            "Servidores MCP estendem o alcance do agente além da SAP — como MCP é um protocolo aberto, você não fica limitado a um catálogo pré-aprovado e pode conectar fontes de dados externas.",
            "Servidores MCP substituem a necessidade de conexões com SAP S/4HANA.",
            "Servidores MCP são usados apenas para autenticação e não têm papel de acesso a dados.",
            "Servidores MCP são protocolos proprietários da SAP para uso interno apenas.",
            "MCP (protocolo aberto) estende agentes além da SAP — não é catálogo fechado, permite puxar dados externos como ordens de compra ativas de qualquer servidor MCP."
          ]
        }
      },
      {
        id: 'aw04',
        scenario: 'agents',
        domain: 'agents',
        multi: false,
        t: {
          en: [
            "How does the LLM interact with the agent's tools and data in Joule Studio?",
            "The LLM handles planning and reasoning — it decides which tools to call (e.g., query SAP S/4HANA, call MCP servers) and orchestrates the workflow based on the agent's specification.",
            "The LLM only generates natural language responses and cannot call tools.",
            "All tool calls are hardcoded in the agent specification and the LLM has no decision role.",
            "The LLM is only used for code generation, not at runtime.",
            "At runtime, the LLM is the planner/reasoner: it decides tool calls (S/4HANA queries, MCP servers) based on the agent spec — not hardcoded, not just code-gen."
          ],
          pt: [
            "Como o LLM interage com as ferramentas e dados do agente no Joule Studio?",
            "O LLM cuida do planejamento e raciocínio — decide quais ferramentas chamar (ex: consultar SAP S/4HANA, chamar servidores MCP) e orquestra o fluxo baseado na especificação do agente.",
            "O LLM só gera respostas em linguagem natural e não pode chamar ferramentas.",
            "Todas as chamadas de ferramenta são fixadas na especificação do agente e o LLM não tem papel de decisão.",
            "O LLM é usado apenas para geração de código, não em runtime.",
            "Em runtime, o LLM é o planejador/raciocinador: decide chamadas de ferramenta (consultas S/4HANA, servidores MCP) baseando-se na spec do agente — não fixado, não só code-gen."
          ]
        }
      },
      {
        id: 'aw05',
        scenario: 'agents',
        domain: 'agents',
        multi: false,
        t: {
          en: [
            "What is the impact of using standard Python for agent development in Joule Studio?",
            "Your team works with frameworks they already know, and anything the open source community builds next — no vendor lock-in, full flexibility.",
            "It limits you to only SAP-provided Python libraries.",
            "It requires learning a new proprietary framework.",
            "Python agents can only run in the Joule Studio cloud environment.",
            "Standard Python = familiar frameworks, open-source ecosystem, no vendor lock-in — team uses what they know, benefits from community innovation."
          ],
          pt: [
            "Qual o impacto de usar Python padrão para desenvolvimento de agentes no Joule Studio?",
            "Sua equipe trabalha com frameworks que já conhece, e qualquer coisa que a comunidade open source construir a seguir — sem vendor lock-in, flexibilidade total.",
            "Limita você apenas a bibliotecas Python fornecidas pela SAP.",
            "Exige aprender um novo framework proprietário.",
            "Agentes Python só rodam no ambiente de nuvem do Joule Studio.",
            "Python padrão = frameworks familiares, ecossistema open source, sem vendor lock-in — equipe usa o que conhece, beneficia-se da inovação da comunidade."
          ]
        }
      },
      {
        id: 'aw06',
        scenario: 'workflows',
        domain: 'workflows',
        multi: false,
        t: {
          en: [
            "What workflow engine does Joule Studio embed for the workflow layer?",
            "N8n — an open-source workflow automation tool embedded directly in Joule Studio's canvas.",
            "SAP Workflow Management (legacy).",
            "A proprietary SAP-only workflow engine.",
            "Microsoft Power Automate.",
            "Joule Studio embeds N8n for workflows — open-source, visual canvas, natural language generation, code view for developers."
          ],
          pt: [
            "Qual motor de fluxo de trabalho o Joule Studio incorpora para a camada de workflows?",
            "N8n — ferramenta open-source de automação de fluxos de trabalho incorporada diretamente no canvas do Joule Studio.",
            "SAP Workflow Management (legado).",
            "Um motor de workflow proprietário apenas para SAP.",
            "Microsoft Power Automate.",
            "O Joule Studio incorpora N8n para workflows — open-source, canvas visual, geração por linguagem natural, visão de código para desenvolvedores."
          ]
        }
      },
      {
        id: 'aw07',
        scenario: 'workflows',
        domain: 'workflows',
        multi: false,
        t: {
          en: [
            "How does Joule Studio's workflow canvas differ from most platforms?",
            "Most platforms offer either an agent builder OR a workflow engine — Joule Studio gives you agents, automations, and human-in-the-loop approvals all in the same canvas.",
            "It only supports visual drag-and-drop with no code access.",
            "It only supports code-based workflow definition with no visual canvas.",
            "It separates agents and workflows into completely different tools.",
            "Unique: single canvas for agents + workflows + human-in-the-loop — visual design OR natural language generation, plus code view for developers."
          ],
          pt: [
            "Como o canvas de workflow do Joule Studio difere da maioria das plataformas?",
            "A maioria oferece ou construtor de agentes OU motor de workflow — Joule Studio dá agentes, automações e aprovações human-in-the-loop tudo no mesmo canvas.",
            "Suporta apenas drag-and-drop visual sem acesso a código.",
            "Suporta apenas definição de workflow baseada em código sem canvas visual.",
            "Separa agentes e workflows em ferramentas completamente diferentes.",
            "Único: canvas único para agentes + workflows + human-in-the-loop — design visual OU geração por linguagem natural, mais visão de código para devs."
          ]
        }
      },
      {
        id: 'aw08',
        scenario: 'workflows',
        domain: 'workflows',
        multi: false,
        t: {
          en: [
            "What enterprise-grade capabilities are built into Joule Studio workflows with N8n?",
            "Identity, access, and audit trails are built in — you get end-to-end workflows across your systems built for real execution with retries, exceptions, and scale.",
            "Only basic workflow execution without monitoring.",
            "Workflows run only in development, not production.",
            "No integration with SAP systems — only external tools.",
            "Enterprise-grade: built-in identity/access/audit trails, end-to-end across systems, real execution with retries/exceptions/scale — not just dev toys."
          ],
          pt: [
            "Quais capacidades enterprise-grade são integradas nos workflows do Joule Studio com N8n?",
            "Identidade, acesso e trilhas de auditoria são integrados — você obtém workflows ponta a ponta através dos seus sistemas, construídos para execução real com retentativas, exceções e escala.",
            "Apenas execução básica de workflow sem monitoramento.",
            "Workflows rodam apenas em desenvolvimento, não em produção.",
            "Sem integração com sistemas SAP — apenas ferramentas externas.",
            "Enterprise-grade: identidade/acesso/auditoria integrados, ponta a ponta nos sistemas, execução real com retentativas/exceções/escala — não brinquedos de dev."
          ]
        }
      },
      {
        id: 'aw09',
        scenario: 'workflows',
        domain: 'workflows',
        multi: false,
        t: {
          en: [
            "How can users create and modify workflows in Joule Studio?",
            "Design in the visual canvas OR generate with natural language, then fine-tune with visual controls or code — developers open code view to inspect logic behind each node.",
            "Only through visual drag-and-drop — no code access.",
            "Only by writing YAML/JSON configuration files.",
            "Only through pre-built templates with no customization.",
            "Dual mode: visual canvas OR natural language generation, then fine-tune visually or in code — developers inspect node logic in code view."
          ],
          pt: [
            "Como os usuários podem criar e modificar workflows no Joule Studio?",
            "Desenham no canvas visual OU geram com linguagem natural, depois afinam com controles visuais ou código — desenvolvedores abrem visão de código para inspecionar a lógica por trás de cada nó.",
            "Apenas através de drag-and-drop visual — sem acesso a código.",
            "Apenas escrevendo arquivos de configuração YAML/JSON.",
            "Apenas através de modelos pré-construídos sem personalização.",
            "Modo duplo: canvas visual OU geração por linguagem natural, depois afinamento visual ou em código — devs inspecionam lógica dos nós na visão de código."
          ]
        }
      },
      {
        id: 'aw10',
        scenario: 'workflows',
        domain: 'workflows',
        multi: false,
        t: {
          en: [
            "What systems can Joule Studio workflows connect to?",
            "Directly to SAP S/4HANA and SAP Task Center, plus many third-party tools out-of-the-box, and custom integrations via SAP Integration Suite for anything in your landscape.",
            "Only SAP S/4HANA Cloud.",
            "Only on-premise SAP ECC systems.",
            "Only non-SAP third-party tools.",
            "Connects to SAP S/4HANA, SAP Task Center, 3rd-party tools out-of-the-box, AND custom integrations via SAP Integration Suite — not limited to SAP."
          ],
          pt: [
            "A que sistemas os workflows do Joule Studio podem se conectar?",
            "Diretamente ao SAP S/4HANA e SAP Task Center, além de muitas ferramentas de terceiros out-of-the-box, e integrações customizadas via SAP Integration Suite para qualquer coisa na sua paisagem.",
            "Apenas SAP S/4HANA Cloud.",
            "Apenas sistemas SAP ECC on-premise.",
            "Apenas ferramentas de terceiros não-SAP.",
            "Conecta ao SAP S/4HANA, SAP Task Center, ferramentas 3rd-party out-of-the-box, E integrações customizadas via SAP Integration Suite — não limitado à SAP."
          ]
        }
      },
      {
        id: 'aw11',
        scenario: 'workflows',
        domain: 'workflows',
        multi: false,
        t: {
          en: [
            "What is the significance of human-in-the-loop approvals in Joule Studio workflows?",
            "They enable governed automation where critical decisions require human review — built into the same canvas as agents and automations for seamless flow.",
            "They slow down all workflows and should be avoided.",
            "They are only available for non-SAP workflows.",
            "They require separate tools outside Joule Studio.",
            "Human-in-the-loop approvals are first-class citizens in the canvas — governed automation with human review at critical points, not a separate tool."
          ],
          pt: [
            "Qual a significância das aprovações human-in-the-loop nos workflows do Joule Studio?",
            "Elas permitem automação governada onde decisões críticas exigem revisão humana — integradas no mesmo canvas de agentes e automações para fluxo contínuo.",
            "Elas desaceleram todos os workflows e devem ser evitadas.",
            "Estão disponíveis apenas para workflows não-SAP.",
            "Exigem ferramentas separadas fora do Joule Studio.",
            "Aprovações human-in-the-loop são cidadãos de primeira classe no canvas — automação governada com revisão humana em pontos críticos, não ferramenta separada."
          ]
        }
      },
      {
        id: 'aw12',
        scenario: 'agents',
        domain: 'agents',
        multi: false,
        t: {
          en: [
            "How long did a tariff impact assessment take before Joule Studio agents, and how long now?",
            "Used to take 3-5 days, now delivered in minutes with full traceability.",
            "Used to take hours, now takes weeks.",
            "No change — still takes 3-5 days.",
            "Used to take minutes, now takes days due to AI overhead.",
            "Before: 3-5 days for impact assessment. With Joule Studio agent: minutes, with full traceability — dramatic acceleration."
          ],
          pt: [
            "Quanto tempo levava uma avaliação de impacto tarifário antes dos agentes do Joule Studio, e quanto leva agora?",
            "Levava de 3 a 5 dias, agora é entregue em minutos com rastreabilidade total.",
            "Levava horas, agora leva semanas.",
            "Sem mudança — ainda leva 3 a 5 dias.",
            "Levava minutos, agora leva dias devido à sobrecarga de IA.",
            "Antes: 3-5 dias para avaliação de impacto. Com agente Joule Studio: minutos, com rastreabilidade total — aceleração dramática."
          ]
        }
      },
      {
        id: 'aw13',
        scenario: 'agents',
        domain: 'agents',
        multi: false,
        t: {
          en: [
            "What happens when you push your Joule Studio solution to GitHub?",
            "You can run Joule Studio directly in your CLI, work in any environment you prefer, and iterate — from idea to working agent in minutes.",
            "The code becomes read-only and cannot be modified.",
            "It automatically deploys to production without further testing.",
            "You lose access to the Joule Studio visual editor.",
            "GitHub push enables CLI usage, any environment, rapid iteration — idea to working agent in minutes, not a one-way deployment."
          ],
          pt: [
            "O que acontece quando você envia sua solução do Joule Studio para o GitHub?",
            "Você pode rodar o Joule Studio direto no CLI, trabalhar em qualquer ambiente que preferir, e iterar — de ideia a agente funcional em minutos.",
            "O código torna-se somente leitura e não pode ser modificado.",
            "Deploya automaticamente para produção sem mais testes.",
            "Você perde acesso ao editor visual do Joule Studio.",
            "Push para GitHub habilita uso via CLI, qualquer ambiente, iteração rápida — ideia a agente funcional em minutos, não deploy de mão única."
          ]
        }
      },
      {
        id: 'aw14',
        scenario: 'agents',
        domain: 'agents',
        multi: false,
        t: {
          en: [
            "What is the relationship between the PRD, specification, and generated agent in Joule Studio?",
            "Joule generates a full PRD grounded in your context → from the PRD, generates the specification developers can verify → from the spec, generates the agent (e.g., trade impact analyst) in standard Python.",
            "The PRD is optional — Joule generates agents directly from prompts.",
            "The specification is only for documentation, not used for generation.",
            "Agents are generated first, then PRD and spec are created retroactively.",
            "Flow: Prompt → PRD (grounded) → Spec (verifiable) → Agent code (standard Python) — each step builds on the previous, developers verify at each stage."
          ],
          pt: [
            "Qual a relação entre PRD, especificação e agente gerado no Joule Studio?",
            "O Joule gera um PRD completo fundamentado no seu contexto → do PRD, gera a especificação que desenvolvedores podem verificar → da spec, gera o agente (ex: analista de impacto comercial) em Python padrão.",
            "O PRD é opcional — o Joule gera agentes diretamente de prompts.",
            "A especificação é apenas para documentação, não usada para geração.",
            "Agentes são gerados primeiro, depois PRD e spec são criados retroativamente.",
            "Fluxo: Prompt → PRD (fundamentado) → Spec (verificável) → Código do agente (Python padrão) — cada etapa constrói sobre a anterior, devs verificam em cada estágio."
          ]
        }
      },
      {
        id: 'aw15',
        scenario: 'workflows',
        domain: 'workflows',
        multi: false,
        t: {
          en: [
            "How does Joule Studio enable reusability of solutions like the tariff disruption response?",
            "Turn your response into a reusable agentic solution — next time, start from the existing solution instead of scratch. Your team gets better at handling disruption, not just surviving it.",
            "Each solution is single-use and must be rebuilt for every new scenario.",
            "Reusability only works within the same tenant.",
            "Solutions can only be reused by the original author.",
            "Joule Studio turns solutions into reusable assets — start from existing agentic solutions next time, team builds disruption-handling capability, not just one-off survival."
          ],
          pt: [
            "Como o Joule Studio permite reutilização de soluções como a resposta a disrupção tarifária?",
            "Transforme sua resposta em uma solução agentica reutilizável — da próxima vez, comece da solução existente em vez do zero. Sua equipe fica melhor em lidar com disrupção, não apenas em sobreviver a ela.",
            "Cada solução é de uso único e deve ser reconstruída para cada novo cenário.",
            "Reutilização só funciona dentro do mesmo tenant.",
            "Soluções só podem ser reutilizadas pelo autor original.",
            "O Joule Studio transforma soluções em ativos reutilizáveis — comece de soluções agenticas existentes da próxima vez, equipe constrói capacidade de lidar com disrupção, não apenas sobreviver."
          ]
        }
      }
    ]
  };
})(this);