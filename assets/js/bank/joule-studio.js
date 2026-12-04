/* Question Bank: Joule Studio Fundamentals */
(function (root) {
  'use strict';

  root.CC_BANKS = root.CC_BANKS || {};

  root.CC_BANKS.jouleStudio = {
    id: 'jouleStudio',
    concepts: [
      {
        id: 'js01',
        scenario: 'jouleStudio',
        domain: 'jouleStudio',
        multi: false,
        t: {
          en: [
            "What is Joule Studio, and how does it differ from traditional development environments?",
            "SAP's AI development environment for agents, apps and workflows, spanning no-code to pro-code, grounded in business context and governed from the start.",
            "An AI-assisted extension of SAP Business Application Studio for pro-code developers, generating CAP and ABAP artifacts from natural-language business prompts.",
            "SAP Build's low-code canvas rebranded for Joule, where business experts assemble Fiori apps and process automations from predefined templates.",
            "The governance console where IT registers, monitors and decommissions the agents, models and MCP servers built across the SAP landscape.",
            "Joule Studio is a unified AI development environment spanning no-code to pro-code, grounded in SAP domain models and knowledge graph, with built-in governance — not just an IDE or low-code tool."
          ],
          pt: [
            "O que é o Joule Studio e como ele difere de ambientes de desenvolvimento tradicionais?",
            "Ambiente de desenvolvimento de IA da SAP para agentes, apps e fluxos de trabalho, do no-code ao pro-code, fundamentado no contexto do negócio e governado desde o início.",
            "Uma extensão do SAP Business Application Studio com IA para desenvolvedores pro-code, que gera artefatos CAP e ABAP a partir de prompts em linguagem natural.",
            "O canvas low-code do SAP Build renomeado para o Joule, onde especialistas de negócio montam apps Fiori e automações de processos a partir de modelos predefinidos do catálogo SAP.",
            "O console de governança onde a TI registra, monitora e descomissiona os agentes, modelos e servidores MCP construídos em toda a paisagem SAP.",
            "O Joule Studio é um ambiente unificado de desenvolvimento de IA que vai do no-code ao pro-code, fundamentado em modelos de domínio e grafo de conhecimento da SAP, com governança integrada — não é apenas uma IDE ou ferramenta low-code."
          ]
        }
      },
      {
        id: 'js02',
        scenario: 'jouleStudio',
        domain: 'jouleStudio',
        multi: false,
        t: {
          en: [
            "How does Joule Studio ensure that generated solutions fit your business context?",
            "Every prompt runs through SAP domain models and the knowledge graph, and Joule reads your process documentation and system landscape from Lean IX.",
            "Prompts are enriched with SAP Help Portal content and public best practices, then refined by a general-purpose LLM fine-tuned on SAP terminology.",
            "Joule reads the landscape from SAP Business Data Cloud and asks a functional consultant to map each business rule into the PRD before generation starts.",
            "Generation is restricted to SAP Best Practices scope items, so solutions match standard processes and customer variations are added after deployment.",
            "Joule Studio grounds every prompt in your specific business context via SAP domain models, knowledge graph, and Lean IX integration — not generic training data."
          ],
          pt: [
            "Como o Joule Studio garante que as soluções geradas se ajustem ao seu contexto de negócio?",
            "Cada prompt passa pelos modelos de domínio e pelo grafo de conhecimento da SAP, e o Joule lê sua documentação de processos e paisagem de sistemas no Lean IX.",
            "Os prompts são enriquecidos com conteúdo do SAP Help Portal e boas práticas públicas, depois refinados por um LLM genérico ajustado à terminologia SAP.",
            "O Joule lê a paisagem no SAP Business Data Cloud e pede a um consultor funcional que mapeie cada regra de negócio no PRD antes de a geração começar.",
            "A geração fica restrita aos scope items do SAP Best Practices, para que as soluções sigam processos padrão e as variações do cliente entrem após o deploy em produção.",
            "O Joule Studio fundamenta cada prompt no seu contexto de negócio específico via modelos de domínio, grafo de conhecimento da SAP e integração com Lean IX — não em dados de treinamento genéricos."
          ]
        }
      },
      {
        id: 'js03',
        scenario: 'jouleStudio',
        domain: 'jouleStudio',
        multi: false,
        t: {
          en: [
            "What role does the intent analysis skill play when you provide a prompt to Joule Studio?",
            "It runs live analysis across core systems to decide whether you need an agent, a workflow or an application, and recommends one for your business objectives.",
            "It classifies the prompt's sentiment and urgency so the LLM can prioritize the request queue before the PRD and the specification are generated.",
            "It converts the prompt into a specification and a Python code skeleton, skipping the recommendation step when the business objective is already clear.",
            "It checks the prompt against AI Agent Hub policies to decide whether the requesting business user is authorized to build an agent, a workflow or an application.",
            "The intent analysis skill is Joule's first step: it analyzes your request across systems to recommend the right solution type (agent, workflow, or app) for your business objectives."
          ],
          pt: [
            "Qual o papel da skill de análise de intenção quando você fornece um prompt ao Joule Studio?",
            "Ela executa análise em tempo real nos sistemas centrais para decidir se você precisa de um agente, um fluxo ou uma aplicação, e recomenda um para seus objetivos.",
            "Ela classifica o sentimento e a urgência do prompt para que o LLM priorize a fila de solicitações antes de gerar o PRD e a especificação.",
            "Ela converte o prompt em uma especificação e um esqueleto de código Python, pulando a etapa de recomendação quando o objetivo de negócio já está claro.",
            "Ela verifica o prompt contra as políticas do AI Agent Hub para decidir se o usuário solicitante tem autorização para construir um agente, um fluxo ou uma aplicação.",
            "A skill de análise de intenção é o primeiro passo do Joule: analisa sua solicitação nos sistemas para recomendar o tipo certo de solução (agente, fluxo de trabalho ou app) para seus objetivos de negócio."
          ]
        }
      },
      {
        id: 'js04',
        scenario: 'jouleStudio',
        domain: 'jouleStudio',
        multi: false,
        t: {
          en: [
            "Before generating any solution, what does Joule Studio do to align objectives?",
            "Asks clarifying questions to surface gaps and confirm details such as the primary data source (e.g., SAP S/4HANA Cloud).",
            "Generates a first draft of the agent and asks the user to correct it in preview, inferring the primary data source from that feedback.",
            "Requests a completed PRD and specification from the user, then validates both against the SAP knowledge graph before generating anything.",
            "Selects the closest prebuilt template from SAP Business Accelerator Hub and asks the user to approve it before adjusting the data sources.",
            "Joule Studio asks clarifying questions first — confirming data sources, surfacing gaps, and aligning objectives — before generating anything."
          ],
          pt: [
            "Antes de gerar qualquer solução, o que o Joule Studio faz para alinhar objetivos?",
            "Faz perguntas de esclarecimento para identificar lacunas e confirmar detalhes como a fonte de dados primária (ex: SAP S/4HANA Cloud).",
            "Gera um primeiro rascunho do agente e pede ao usuário que o corrija na prévia, inferindo a fonte de dados primária a partir desse feedback.",
            "Solicita ao usuário um PRD e uma especificação prontos e depois valida ambos contra o grafo de conhecimento da SAP antes de gerar qualquer coisa.",
            "Seleciona o modelo pré-construído mais próximo no SAP Business Accelerator Hub e pede aprovação do usuário antes de ajustar as fontes de dados.",
            "O Joule Studio faz perguntas de esclarecimento primeiro — confirmando fontes de dados, identificando lacunas e alinhando objetivos — antes de gerar qualquer coisa."
          ]
        }
      },
      {
        id: 'js05',
        scenario: 'jouleStudio',
        domain: 'jouleStudio',
        multi: false,
        t: {
          en: [
            "What is the end-to-end flow from idea to working solution in Joule Studio?",
            "Prompt → Intent analysis → Clarifying questions → PRD → Specification → Code generation → Preview → GitHub/CLI → Deploy → Govern in AI Agent Hub.",
            "Prompt → Clarifying questions → Code generation → PRD → Specification → Preview → Deploy → Register in AI Agent Hub → GitHub push for versioning.",
            "Prompt → Intent analysis → Specification → PRD → Preview → Code generation → Deploy → Govern in Lean IX → GitHub push for later iteration.",
            "Template selection → Intent analysis → PRD → Code generation → Deploy via SAP Build Work Zone → Monitor in SAP Cloud ALM → Optional GitHub export.",
            "Joule Studio covers the full lifecycle: from a single prompt through PRD, spec, generation, preview, GitHub, CLI deployment, runtime observability, and AI Agent Hub governance."
          ],
          pt: [
            "Qual é o fluxo ponta a ponta da ideia à solução funcional no Joule Studio?",
            "Prompt → Análise de intenção → Perguntas de esclarecimento → PRD → Especificação → Geração de código → Prévia → GitHub/CLI → Deploy → Governança no AI Agent Hub.",
            "Prompt → Perguntas de esclarecimento → Geração de código → PRD → Especificação → Prévia → Deploy → Registro no AI Agent Hub → Push no GitHub para versionamento.",
            "Prompt → Análise de intenção → Especificação → PRD → Prévia → Geração de código → Deploy → Governança no Lean IX → Push no GitHub para iterações futuras.",
            "Seleção de modelo → Análise de intenção → PRD → Geração de código → Deploy via SAP Build Work Zone → Monitoramento no SAP Cloud ALM → Exportação opcional ao GitHub.",
            "O Joule Studio cobre o ciclo de vida completo: de um único prompt através de PRD, especificação, geração, prévia, GitHub, deploy via CLI, observabilidade em runtime e governança via AI Agent Hub."
          ]
        }
      },
      {
        id: 'js06',
        scenario: 'jouleStudio',
        domain: 'jouleStudio',
        multi: false,
        t: {
          en: [
            "How does Joule Studio support both business experts and professional developers?",
            "Business experts (functional consultants, analysts) guide creation in no-code, while developers take over in pro-code with familiar frameworks.",
            "Each role gets its own edition — Joule Studio for no-code and SAP Business Application Studio for pro-code — kept in sync through a shared GitHub repository.",
            "Developers create the specification in pro-code first, and business experts then configure prompts and approve the generated agent during preview.",
            "Both roles work in the same no-code canvas; code can be exported, but generated logic is maintained through prompts rather than in Python or React.",
            "Joule Studio spans no-code to pro-code: business experts start with guided creation, developers continue with standard frameworks (Python, React, Next.js) in their preferred environment."
          ],
          pt: [
            "Como o Joule Studio suporta tanto especialistas de negócio quanto desenvolvedores profissionais?",
            "Especialistas de negócio (consultores funcionais, analistas) guiam a criação em no-code, enquanto desenvolvedores assumem em pro-code com frameworks familiares.",
            "Cada papel tem sua própria edição — Joule Studio para no-code e SAP Business Application Studio para pro-code — sincronizadas por um repositório GitHub compartilhado.",
            "Os desenvolvedores criam a especificação em pro-code primeiro, e os especialistas de negócio depois configuram prompts e aprovam o agente gerado na prévia.",
            "Os dois papéis trabalham no mesmo canvas no-code; o código pode ser exportado, mas a lógica gerada é mantida por prompts e não em Python ou React.",
            "O Joule Studio vai do no-code ao pro-code: especialistas de negócio começam com criação guiada, desenvolvedores continuam com frameworks padrão (Python, React, Next.js) em seu ambiente preferido."
          ]
        }
      },
      {
        id: 'js07',
        scenario: 'jouleStudio',
        domain: 'jouleStudio',
        multi: false,
        t: {
          en: [
            "What happens after you preview your solution in Joule Studio?",
            "Push to GitHub, run Joule Studio in your CLI, work in any environment, tweak what doesn't fit, and go from idea to working agent in minutes.",
            "The preview is promoted to production once AI Agent Hub approves it, and later changes are made by regenerating the solution from an updated prompt.",
            "You export the project as an MTA archive to SAP Business Application Studio, where changes are made before deploying it to Cloud Foundry.",
            "The preview becomes a locked baseline; adjustments go into a new PRD version and Joule regenerates the whole solution from that version.",
            "After preview: push to GitHub, run in CLI, work in any environment, iterate quickly — from idea to working agent in minutes."
          ],
          pt: [
            "O que acontece depois que você pré-visualiza sua solução no Joule Studio?",
            "Envie para o GitHub, rode o Joule Studio no CLI, trabalhe em qualquer ambiente, ajuste o que não couber e vá de ideia a agente funcional em minutos.",
            "A prévia é promovida para produção quando o AI Agent Hub a aprova, e mudanças posteriores são feitas regenerando a solução a partir de um prompt atualizado.",
            "Você exporta o projeto como arquivo MTA para o SAP Business Application Studio, onde as mudanças são feitas antes do deploy no Cloud Foundry.",
            "A prévia vira uma baseline bloqueada; ajustes entram em uma nova versão do PRD e o Joule regenera a solução inteira a partir dessa versão.",
            "Após a prévia: push para GitHub, rode no CLI, trabalhe em qualquer ambiente, itere rápido — de ideia a agente funcional em minutos."
          ]
        }
      },
      {
        id: 'js08',
        scenario: 'jouleStudio',
        domain: 'jouleStudio',
        multi: false,
        t: {
          en: [
            "What makes Joule Studio solutions 'enterprise-grade' compared to generic AI tools?",
            "Built with SAP best practices, deployed to a managed runtime, grounded in your processes and data, and governed from definition to decommission in AI Agent Hub.",
            "They run on the most recent frontier LLMs in the generative AI hub, so reasoning quality and compliance coverage improve automatically with each new model release.",
            "They are generated as ABAP Cloud extensions inside S/4HANA, inheriting the ERP's authorizations and transport management for every agent.",
            "They are certified by SAP partners before release and distributed through SAP Store, which provides support and compliance for each solution.",
            "Enterprise-grade means: SAP best practices, managed runtime, business-grounded, full governance lifecycle — not just the latest models, ABAP-only extensions, or partner certification."
          ],
          pt: [
            "O que torna as soluções do Joule Studio 'enterprise-grade' comparadas a ferramentas de IA genéricas?",
            "Construídas com melhores práticas da SAP, implantadas em runtime gerenciado, fundamentadas nos seus processos e dados e governadas da definição à descomissão no AI Agent Hub.",
            "Elas rodam nos LLMs de fronteira mais recentes do generative AI hub, de modo que a qualidade do raciocínio e a cobertura de conformidade melhoram automaticamente a cada novo modelo.",
            "Elas são geradas como extensões ABAP Cloud dentro do S/4HANA, herdando as autorizações e o gerenciamento de transportes do ERP para cada agente.",
            "Elas são certificadas por parceiros SAP antes do lançamento e distribuídas pela SAP Store, que fornece suporte e conformidade para cada solução.",
            "Enterprise-grade significa: melhores práticas SAP, runtime gerenciado, fundamentado no negócio, ciclo de vida de governança completo — não é questão de modelos mais recentes, extensões ABAP ou certificação de parceiros."
          ]
        }
      }
    ]
  };
})(this);