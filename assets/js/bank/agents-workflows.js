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
            "From the PRD, Joule generates the specification and then the agent (e.g., trade impact analyst) in standard Python, using familiar frameworks and open source.",
            "From the PRD, Joule generates an ABAP Cloud class and a CAP service for the agent, which developers then extend, test and deploy in SAP Business Application Studio.",
            "Joule generates a prompt template and a tool list, and developers write the agent's Python logic from the specification before the preview step.",
            "Joule assembles the agent from prebuilt SAP skills in a proprietary format that runs in the Joule runtime and is not exported as source code.",
            "Joule Studio generates agents in standard Python from specifications — developers use familiar frameworks, open-source ecosystem, and the LLM handles planning/reasoning."
          ],
          pt: [
            "Como o Joule Studio gera um agente de IA para análise de impacto de negócio?",
            "A partir do PRD, o Joule gera a especificação e depois o agente (ex: analista de impacto comercial) em Python padrão, com frameworks familiares e open source.",
            "A partir do PRD, o Joule gera uma classe ABAP Cloud e um serviço CAP para o agente, que os desenvolvedores depois estendem no SAP Business Application Studio.",
            "O Joule gera um modelo de prompt e uma lista de ferramentas, e os desenvolvedores escrevem a lógica Python do agente a partir da especificação antes da prévia.",
            "O Joule monta o agente a partir de skills SAP pré-construídas em formato proprietário, que roda no runtime do Joule e não é exportado como código-fonte.",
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
            "Processes event inputs, queries SAP S/4HANA for purchase orders, supplier and product data, and calculates margin impact — the LLM plans and reasons.",
            "Sends the tariff event to the procurement team through SAP Task Center and waits for a buyer to select which purchase orders should be analyzed first.",
            "Cancels the affected purchase orders in S/4HANA and creates replacement orders with alternative suppliers ranked by the LLM by lowest landed cost.",
            "Exports open purchase orders to SAP Analytics Cloud so that analysts can compute the margin impact with predefined planning formulas.",
            "The agent autonomously processes events, queries live SAP data (POs, suppliers, products), computes margin impact — LLM drives planning/reasoning."
          ],
          pt: [
            "Quando ocorre um choque tarifário, o que faz o agente analista de impacto comercial gerado?",
            "Processa entradas de eventos, consulta o SAP S/4HANA para OCs, dados de fornecedores e produtos, e calcula o impacto na margem — o LLM planeja e raciocina.",
            "Envia o evento tarifário à equipe de compras pelo SAP Task Center e aguarda que um comprador escolha quais ordens de compra devem ser analisadas primeiro pelo agente.",
            "Cancela as ordens de compra afetadas no S/4HANA e cria novas ordens com fornecedores alternativos classificados pelo LLM pelo menor custo total.",
            "Exporta as ordens de compra abertas para o SAP Analytics Cloud para que analistas calculem o impacto na margem com fórmulas de planejamento predefinidas.",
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
            "They extend the agent's reach beyond SAP — MCP is an open protocol, so you aren't limited to a pre-approved catalog and can connect external data.",
            "They take over the OData connections to S/4HANA, so ERP data reaches the agent through MCP instead of through the standard SAP APIs.",
            "They handle authentication between the agent and SAP systems by issuing tokens, while data access goes through SAP Integration Suite.",
            "They expose SAP-certified partner tools to agents through a curated catalog that SAP maintains and that IT must approve in AI Agent Hub before first use.",
            "MCP (open protocol) extends agents beyond SAP — not a closed catalog, enables pulling external data like active purchase orders from any MCP server."
          ],
          pt: [
            "Qual o papel dos servidores MCP (Model Context Protocol) nos agentes do Joule Studio?",
            "Eles estendem o alcance do agente além da SAP — o MCP é um protocolo aberto, então você não fica limitado a um catálogo pré-aprovado e conecta fontes externas.",
            "Eles assumem as conexões OData com o S/4HANA, de modo que os dados do ERP chegam ao agente via MCP em vez das APIs padrão da SAP.",
            "Eles cuidam da autenticação entre o agente e os sistemas SAP emitindo tokens, enquanto o acesso a dados passa pelo SAP Integration Suite.",
            "Eles expõem ferramentas de parceiros certificadas pela SAP por meio de um catálogo curado que a SAP mantém e que a TI governa no AI Agent Hub antes do primeiro uso.",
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
            "The LLM plans and reasons — it decides which tools to call (e.g., S/4HANA queries, MCP servers) and orchestrates the flow per the agent's specification.",
            "The LLM produces the natural-language answer, while tool calls are triggered by the N8n workflow engine according to predefined node sequences.",
            "The specification hardcodes the order of tool calls, and the LLM is consulted when a call fails so that it can choose a retry strategy or a fallback tool.",
            "The LLM generates the Python code at design time; at runtime the agent executes that code deterministically, with no model in the loop.",
            "At runtime, the LLM is the planner/reasoner: it decides tool calls (S/4HANA queries, MCP servers) based on the agent spec — not hardcoded, not just code-gen."
          ],
          pt: [
            "Como o LLM interage com as ferramentas e dados do agente no Joule Studio?",
            "O LLM planeja e raciocina — decide quais ferramentas chamar (ex: consultas ao S/4HANA, servidores MCP) e orquestra o fluxo a partir da especificação do agente.",
            "O LLM produz a resposta em linguagem natural, enquanto as chamadas de ferramenta são disparadas pelo motor N8n segundo sequências de nós predefinidas.",
            "A especificação fixa a ordem das chamadas de ferramenta, e o LLM é consultado quando uma chamada falha para escolher uma estratégia de retentativa ou alternativa.",
            "O LLM gera o código Python em design time; em runtime o agente executa esse código de forma determinística, sem modelo no circuito.",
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
            "Your team uses frameworks it already knows plus whatever the open source community builds next — no vendor lock-in, full flexibility.",
            "Agents are restricted to an SAP-curated set of Python packages, which keeps them compatible with the managed runtime and AI Agent Hub.",
            "Developers adopt the SAP Cloud SDK for AI as the agent framework, since open-source agent frameworks are not supported by the runtime.",
            "Python agents are portable across SAP tenants but run in the Joule Studio runtime alone, so CLI and external environments are not supported.",
            "Standard Python = familiar frameworks, open-source ecosystem, no vendor lock-in — team uses what they know, benefits from community innovation."
          ],
          pt: [
            "Qual o impacto de usar Python padrão para desenvolvimento de agentes no Joule Studio?",
            "Sua equipe usa frameworks que já conhece e o que a comunidade open source construir a seguir — sem vendor lock-in, com flexibilidade total.",
            "Os agentes ficam restritos a um conjunto de pacotes Python curado pela SAP, o que os mantém compatíveis com o runtime gerenciado e o AI Agent Hub.",
            "Os desenvolvedores adotam o SAP Cloud SDK for AI como framework de agentes, já que frameworks open source de agentes não são suportados pelo runtime.",
            "Agentes Python são portáveis entre tenants SAP, mas rodam exclusivamente no runtime do Joule Studio, então CLI e ambientes externos não são suportados.",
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
            "SAP Build Process Automation — SAP's workflow engine reused inside the Joule Studio canvas.",
            "Camunda — an open-source BPMN engine embedded as the workflow layer of the Joule Studio canvas.",
            "Apache Airflow — an open-source orchestrator that runs Joule Studio workflows as DAGs.",
            "Joule Studio embeds N8n for workflows — open-source, visual canvas, natural language generation, code view for developers."
          ],
          pt: [
            "Qual motor de fluxo de trabalho o Joule Studio incorpora para a camada de workflows?",
            "N8n — ferramenta open source de automação de fluxos incorporada diretamente no canvas do Joule Studio.",
            "SAP Build Process Automation — o motor de workflow da SAP reaproveitado dentro do canvas do Joule Studio.",
            "Camunda — motor BPMN open source incorporado como camada de workflow do canvas do Joule Studio.",
            "Apache Airflow — orquestrador open source que executa os workflows do Joule Studio como DAGs.",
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
            "Most platforms offer an agent builder OR a workflow engine — Joule Studio puts agents, automations and human-in-the-loop approvals in the same canvas.",
            "It is a drag-and-drop canvas for business users, while developers work in a separate code editor that syncs with the canvas through a GitHub repository.",
            "It is code-first: workflows are defined in Python next to the agent, and the canvas renders a non-editable diagram of the generated logic.",
            "Agents are built in Joule Studio and workflows in SAP Build Process Automation, linked through events so that each tool stays specialized.",
            "Unique: single canvas for agents + workflows + human-in-the-loop — visual design OR natural language generation, plus code view for developers."
          ],
          pt: [
            "Como o canvas de workflow do Joule Studio difere da maioria das plataformas?",
            "A maioria oferece construtor de agentes OU motor de workflow — o Joule Studio reúne agentes, automações e aprovações human-in-the-loop no mesmo canvas.",
            "É um canvas drag-and-drop para usuários de negócio, enquanto desenvolvedores usam um editor de código separado que sincroniza com o canvas por um repositório GitHub.",
            "É code-first: workflows são definidos em Python junto ao agente, e o canvas exibe um diagrama da lógica gerada, bloqueado para edição.",
            "Agentes são construídos no Joule Studio e workflows no SAP Build Process Automation, ligados por eventos para que cada ferramenta continue especializada.",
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
            "Identity, access and audit trails are built in, giving end-to-end workflows across systems built for real execution with retries, exceptions and scale.",
            "Step-level execution logging, while identity, access and audit trails are configured separately in SAP Cloud Identity Services for each individual workflow.",
            "Production-grade scaling and retries in the N8n cloud service, with SAP systems connected through community nodes maintained by the N8n project.",
            "Audit trails and approvals for SAP systems, while third-party tools are called through N8n webhooks that run outside the governed execution path.",
            "Enterprise-grade: built-in identity/access/audit trails, end-to-end across systems, real execution with retries/exceptions/scale — not just dev toys."
          ],
          pt: [
            "Quais capacidades enterprise-grade são integradas nos workflows do Joule Studio com N8n?",
            "Identidade, acesso e trilhas de auditoria são integrados, com workflows ponta a ponta entre sistemas feitos para execução real com retentativas, exceções e escala.",
            "Log de execução por etapa, enquanto identidade, acesso e trilhas de auditoria são configurados à parte no SAP Cloud Identity Services para cada workflow.",
            "Escala e retentativas de nível produtivo no serviço de nuvem do N8n, com sistemas SAP conectados por nós da comunidade mantidos pelo projeto N8n.",
            "Trilhas de auditoria e aprovações para sistemas SAP, enquanto ferramentas de terceiros são chamadas por webhooks N8n que rodam fora do caminho de execução governado.",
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
            "Design in the visual canvas or generate with natural language, then fine-tune visually or in code — developers open code view to inspect each node's logic.",
            "Generate the workflow with natural language and adjust it by editing the prompt; the canvas displays the result, but node logic cannot be edited in the canvas.",
            "Write YAML or JSON definitions in the CLI and import them into the canvas, which renders the flow and lets business users approve the changes.",
            "Start from a prebuilt template and configure node parameters through forms, while code view is reserved for the SAP-delivered standard nodes.",
            "Dual mode: visual canvas OR natural language generation, then fine-tune visually or in code — developers inspect node logic in code view."
          ],
          pt: [
            "Como os usuários podem criar e modificar workflows no Joule Studio?",
            "Desenhe no canvas visual ou gere com linguagem natural, depois ajuste visualmente ou em código — desenvolvedores abrem a visão de código para inspecionar cada nó.",
            "Gere o workflow com linguagem natural e ajuste-o editando o prompt; o canvas exibe o resultado, mas a lógica dos nós não pode ser editada nele.",
            "Escreva definições YAML ou JSON no CLI e importe-as no canvas, que renderiza o fluxo e permite que usuários de negócio aprovem as alterações.",
            "Comece de um modelo pré-construído e configure os parâmetros dos nós por formulários, enquanto a visão de código fica reservada aos nós padrão entregues pela SAP.",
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
            "SAP S/4HANA and SAP Task Center directly, many third-party tools out-of-the-box, and custom integrations via SAP Integration Suite.",
            "SAP S/4HANA Cloud and SAP SuccessFactors directly, with third-party tools reachable once they are published as APIs in SAP API Management.",
            "SAP cloud systems through SAP Integration Suite, with on-premise SAP ECC and third-party tools each requiring a custom MCP server.",
            "Third-party tools through N8n's built-in nodes, while SAP systems are reached through Joule's agent layer instead of from the workflow itself.",
            "Connects to SAP S/4HANA, SAP Task Center, 3rd-party tools out-of-the-box, AND custom integrations via SAP Integration Suite — not limited to SAP."
          ],
          pt: [
            "A que sistemas os workflows do Joule Studio podem se conectar?",
            "SAP S/4HANA e SAP Task Center diretamente, muitas ferramentas de terceiros out-of-the-box e integrações customizadas via SAP Integration Suite.",
            "SAP S/4HANA Cloud e SAP SuccessFactors diretamente, com ferramentas de terceiros acessíveis depois de publicadas como APIs no SAP API Management.",
            "Sistemas SAP em nuvem pelo SAP Integration Suite, com SAP ECC on-premise e ferramentas de terceiros exigindo cada um um servidor MCP customizado.",
            "Ferramentas de terceiros pelos nós nativos do N8n, enquanto os sistemas SAP são acessados pela camada de agentes do Joule e não pelo próprio workflow.",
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
            "They enable governed automation where critical decisions require human review — built into the same canvas as agents and automations.",
            "They pause the workflow until an IT administrator approves each agent action in AI Agent Hub, which centralizes review for every workflow.",
            "They are inbox items in SAP Task Center created by a separate SAP Build Process Automation project that is linked to the workflow.",
            "They validate agent output during preview and are removed when the workflow is deployed, so that production runs stay fully automated.",
            "Human-in-the-loop approvals are first-class citizens in the canvas — governed automation with human review at critical points, not a separate tool."
          ],
          pt: [
            "Qual a significância das aprovações human-in-the-loop nos workflows do Joule Studio?",
            "Elas permitem automação governada em que decisões críticas exigem revisão humana — integradas no mesmo canvas de agentes e automações.",
            "Elas pausam o workflow até que um administrador de TI aprove cada ação do agente no AI Agent Hub, que centraliza a revisão de todos os workflows.",
            "Elas são itens de caixa de entrada no SAP Task Center criados por um projeto separado do SAP Build Process Automation vinculado ao workflow.",
            "Elas validam a saída do agente durante a prévia e são removidas no deploy do workflow, para que as execuções em produção rodem sem intervenção humana.",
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
            "Used to take 3-5 days; now delivered in minutes with full traceability.",
            "Used to take 3-5 days; now delivered within a day, after a buyer reviews each order.",
            "Used to take several hours; now minutes, with traceability added later in AI Agent Hub.",
            "Used to take 2-3 weeks; now delivered in 3-5 days with full traceability per order.",
            "Before: 3-5 days for impact assessment. With Joule Studio agent: minutes, with full traceability — dramatic acceleration."
          ],
          pt: [
            "Quanto tempo levava uma avaliação de impacto tarifário antes dos agentes do Joule Studio, e quanto leva agora?",
            "Levava de 3 a 5 dias; agora é entregue em minutos com rastreabilidade total.",
            "Levava de 3 a 5 dias; agora sai em até um dia, depois que um comprador revisa cada ordem.",
            "Levava algumas horas; agora minutos, com rastreabilidade adicionada depois no AI Agent Hub.",
            "Levava de 2 a 3 semanas; agora é entregue em 3 a 5 dias com rastreabilidade por ordem.",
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
            "The repository becomes the deployment source: each commit to the main branch is promoted to production by the Joule Studio runtime.",
            "The project leaves Joule Studio, so further iterations happen in your IDE while the canvas keeps a non-editable snapshot of the agent.",
            "GitHub stores the PRD and specification for versioning, while the generated code stays in the Joule Studio tenant and is edited there by developers.",
            "GitHub push enables CLI usage, any environment, rapid iteration — idea to working agent in minutes, not a one-way deployment."
          ],
          pt: [
            "O que acontece quando você envia sua solução do Joule Studio para o GitHub?",
            "Você pode rodar o Joule Studio direto no CLI, trabalhar em qualquer ambiente que preferir e iterar — de ideia a agente funcional em minutos.",
            "O repositório vira a origem do deploy: cada commit na branch principal é promovido para produção pelo runtime do Joule Studio.",
            "O projeto sai do Joule Studio, então novas iterações acontecem na sua IDE enquanto o canvas guarda um snapshot do agente bloqueado para edição.",
            "O GitHub guarda o PRD e a especificação para versionamento, enquanto o código gerado fica no tenant do Joule Studio e é editado lá.",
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
            "Joule generates a PRD grounded in your context, then a specification developers can verify, then the agent (e.g., trade impact analyst) in standard Python.",
            "Joule generates the agent directly from the prompt and derives the PRD and specification from the code afterwards, documenting what was built.",
            "The PRD and specification are generated in parallel from the prompt; the agent is generated from the PRD, and the spec is kept as reference documentation for reviewers.",
            "The user writes the PRD, Joule converts it into a specification, and developers implement the agent in Python following that specification.",
            "Flow: Prompt → PRD (grounded) → Spec (verifiable) → Agent code (standard Python) — each step builds on the previous, developers verify at each stage."
          ],
          pt: [
            "Qual a relação entre PRD, especificação e agente gerado no Joule Studio?",
            "O Joule gera um PRD fundamentado no seu contexto, depois uma especificação verificável pelos devs, e então o agente (ex: analista de impacto) em Python padrão.",
            "O Joule gera o agente diretamente do prompt e depois deriva o PRD e a especificação a partir do código, documentando o que foi construído.",
            "O PRD e a especificação são gerados em paralelo a partir do prompt; o agente é gerado do PRD e a especificação fica como documentação de referência para revisores.",
            "O usuário escreve o PRD, o Joule o converte em especificação e os desenvolvedores implementam o agente em Python seguindo essa especificação.",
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
            "Turn the response into a reusable agentic solution — next time, start from it instead of from scratch, so your team gets better at handling disruption.",
            "The agent is cloned for each new tariff event and its PRD is regenerated, so that every disruption gets a dedicated solution tuned to that specific scenario.",
            "The solution is published as a template in SAP Store, where other tenants can reuse it once SAP certifies the agent for that business scenario.",
            "The solution is saved in the author's personal workspace, and colleagues reuse it by requesting a copy through the AI Agent Hub approval flow.",
            "Joule Studio turns solutions into reusable assets — start from existing agentic solutions next time, team builds disruption-handling capability, not just one-off survival."
          ],
          pt: [
            "Como o Joule Studio permite reutilização de soluções como a resposta a disrupção tarifária?",
            "Transforme a resposta em uma solução agêntica reutilizável — da próxima vez, comece dela em vez do zero, e sua equipe fica melhor em lidar com disrupções.",
            "O agente é clonado para cada novo evento tarifário e seu PRD é regenerado, para que cada disrupção receba uma solução dedicada ajustada àquele cenário.",
            "A solução é publicada como modelo na SAP Store, onde outros tenants podem reutilizá-la depois que a SAP certifica o agente para aquele cenário de negócio.",
            "A solução é salva no espaço pessoal do autor, e os colegas a reutilizam solicitando uma cópia pelo fluxo de aprovação do AI Agent Hub.",
            "O Joule Studio transforma soluções em ativos reutilizáveis — comece de soluções agenticas existentes da próxima vez, equipe constrói capacidade de lidar com disrupção, não apenas sobreviver."
          ]
        }
      }
    ]
  };
})(this);