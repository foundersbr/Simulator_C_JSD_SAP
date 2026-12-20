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
            "SAP's AI development environment for agents, apps, and workflows — from no-code for business experts to pro-code for developers, grounded in business context and governed from the start.",
            "A traditional IDE for writing ABAP code with AI-assisted autocomplete.",
            "A low-code platform only for building SAP Fiori applications.",
            "An AI chatbot for querying SAP documentation.",
            "Joule Studio is a unified AI development environment spanning no-code to pro-code, grounded in SAP domain models and knowledge graph, with built-in governance — not just an IDE or low-code tool."
          ],
          pt: [
            "O que é o Joule Studio e como ele difere de ambientes de desenvolvimento tradicionais?",
            "Ambiente de desenvolvimento de IA da SAP para agentes, aplicações e fluxos de trabalho — do no-code para especialistas de negócio ao pro-code para desenvolvedores, fundamentado no contexto do negócio e governado desde o início.",
            "Uma IDE tradicional para escrever código ABAP com autocomplete assistido por IA.",
            "Uma plataforma low-code apenas para construir aplicações SAP Fiori.",
            "Um chatbot de IA para consultar documentação da SAP.",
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
            "Every prompt runs through SAP domain models and knowledge graph, and Joule connects to Lean IX to read your actual process documentation and system landscape.",
            "By using generic LLMs trained on public internet data without any SAP-specific grounding.",
            "By requiring developers to manually map every business rule before generation.",
            "By only generating code for standard SAP scenarios with no customization.",
            "Joule Studio grounds every prompt in your specific business context via SAP domain models, knowledge graph, and Lean IX integration — not generic training data."
          ],
          pt: [
            "Como o Joule Studio garante que as soluções geradas se ajustem ao seu contexto de negócio?",
            "Cada prompt passa pelos modelos de domínio e grafo de conhecimento da SAP, e o Joule se conecta ao Lean IX para ler sua documentação de processos real e paisagem de sistemas.",
            "Usando LLMs genéricos treinados em dados públicos da internet sem fundamentação específica da SAP.",
            "Exigindo que desenvolvedores mapeiem manualmente cada regra de negócio antes da geração.",
            "Gerando código apenas para cenários padrão da SAP sem personalização.",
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
            "It runs live analysis across core systems to determine whether you need an agent, a workflow, or an application — and generates a recommendation for your specific business objectives.",
            "It simply forwards your prompt to an LLM without any analysis.",
            "It only works for technical developers, not business analysts.",
            "It generates the final production-ready code immediately.",
            "The intent analysis skill is Joule's first step: it analyzes your request across systems to recommend the right solution type (agent, workflow, or app) for your business objectives."
          ],
          pt: [
            "Qual o papel da skill de análise de intenção quando você fornece um prompt ao Joule Studio?",
            "Ela executa análise em tempo real nos sistemas centrais para determinar se você precisa de um agente, um fluxo de trabalho ou uma aplicação — e gera uma recomendação para seus objetivos de negócio específicos.",
            "Ela simplesmente encaminha seu prompt para um LLM sem qualquer análise.",
            "Ela só funciona para desenvolvedores técnicos, não para analistas de negócio.",
            "Ela gera o código final pronto para produção imediatamente.",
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
            "Asks clarifying questions to surface gaps and confirm details like the primary data source (e.g., SAP S/4HANA Cloud).",
            "Immediately generates a complete solution without any clarification.",
            "Requires a fully written PRD from the user before starting.",
            "Only works with pre-defined templates that cannot be modified.",
            "Joule Studio asks clarifying questions first — confirming data sources, surfacing gaps, and aligning objectives — before generating anything."
          ],
          pt: [
            "Antes de gerar qualquer solução, o que o Joule Studio faz para alinhar objetivos?",
            "Faz perguntas de esclarecimento para identificar lacunas e confirmar detalhes como a fonte de dados primária (ex: SAP S/4HANA Cloud).",
            "Gera imediatamente uma solução completa sem nenhum esclarecimento.",
            "Exige um PRD totalmente escrito pelo usuário antes de começar.",
            "Só funciona com modelos pré-definidos que não podem ser modificados.",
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
            "Prompt → Intent analysis → Clarifying questions → PRD → Specification → Code generation (agent/workflow/app) → Preview → GitHub push → CLI/any environment → Deploy → Govern via AI Agent Hub.",
            "Prompt → Immediate code generation → Manual deployment → No governance.",
            "Manual coding only → Code review → Deploy → No AI assistance.",
            "Template selection → Fill forms → Deploy → No customization possible.",
            "Joule Studio covers the full lifecycle: from a single prompt through PRD, spec, generation, preview, GitHub, CLI deployment, runtime observability, and AI Agent Hub governance."
          ],
          pt: [
            "Qual é o fluxo ponta a ponta da ideia à solução funcional no Joule Studio?",
            "Prompt → Análise de intenção → Perguntas de esclarecimento → PRD → Especificação → Geração de código (agente/fluxo de trabalho/app) → Prévia → Push para GitHub → CLI/qualquer ambiente → Deploy → Governança via AI Agent Hub.",
            "Prompt → Geração imediata de código → Deploy manual → Sem governança.",
            "Codificação manual apenas → Code review → Deploy → Sem assistência de IA.",
            "Seleção de modelo → Preencher formulários → Deploy → Sem personalização possível.",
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
            "It provides a no-code entry point for business experts (functional consultants, business analysts) to guide solution creation, while developers can take over in pro-code mode using familiar frameworks.",
            "It only supports professional developers with coding experience.",
            "It only supports business users with no technical background.",
            "It requires everyone to write Python code regardless of role.",
            "Joule Studio spans no-code to pro-code: business experts start with guided creation, developers continue with standard frameworks (Python, React, Next.js) in their preferred environment."
          ],
          pt: [
            "Como o Joule Studio suporta tanto especialistas de negócio quanto desenvolvedores profissionais?",
            "Oferece ponto de entrada no-code para especialistas de negócio (consultores funcionais, analistas de negócios) guiar a criação da solução, enquanto desenvolvedores assumem no modo pro-code com frameworks familiares.",
            "Suporta apenas desenvolvedores profissionais com experiência em codificação.",
            "Suporta apenas usuários de negócio sem formação técnica.",
            "Exige que todos escrevam código Python independentemente do papel.",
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
            "You can push to GitHub, run Joule Studio directly in your CLI, work in any environment, tweak what doesn't fit, and go from idea to working agent in minutes.",
            "The solution is automatically deployed to production without review.",
            "You must rewrite everything manually in a separate IDE.",
            "The preview is final — no changes allowed after preview.",
            "After preview: push to GitHub, run in CLI, work in any environment, iterate quickly — from idea to working agent in minutes."
          ],
          pt: [
            "O que acontece depois que você pré-visualiza sua solução no Joule Studio?",
            "Você pode enviar para o GitHub, rodar o Joule Studio direto no CLI, trabalhar em qualquer ambiente, ajustar o que não couber, e ir de ideia a agente funcional em minutos.",
            "A solução é automaticamente deployada para produção sem revisão.",
            "Você deve reescrever tudo manualmente em uma IDE separada.",
            "A prévia é final — nenhuma alteração permitida após a prévia.",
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
            "Built with SAP best practices, deployed to a managed runtime, grounded in your business processes and data, with governance from definition to decommission via AI Agent Hub.",
            "They use the latest LLM models regardless of compliance requirements.",
            "They are generated faster than hand-written code.",
            "They work only with SAP systems and no external integrations.",
            "Enterprise-grade means: SAP best practices, managed runtime, business-grounded, full governance lifecycle — not just fast generation or latest models."
          ],
          pt: [
            "O que torna as soluções do Joule Studio 'enterprise-grade' comparadas a ferramentas de IA genéricas?",
            "Construídas com melhores práticas da SAP, implantadas em runtime gerenciado, fundamentadas nos seus processos e dados de negócio, com governança da definição à descomissão via AI Agent Hub.",
            "Elas usam os modelos LLM mais recentes independentemente de requisitos de conformidade.",
            "Elas são geradas mais rápido que código escrito à mão.",
            "Elas funcionam apenas com sistemas SAP e sem integrações externas.",
            "Enterprise-grade significa: melhores práticas SAP, runtime gerenciado, fundamentado no negócio, ciclo de vida de governança completo — não apenas geração rápida ou modelos mais recentes."
          ]
        }
      }
    ]
  };

  /** Why each wrong option is wrong, by original option index (empty string = correct option). */
  const WHY = {
    js01: {
      pt: ["","O Joule Studio não é uma IDE de ABAP: ele cobre agentes, aplicações e workflows.","Ele vai do no-code ao pro-code e não se restringe a apps Fiori.","Ele constrói soluções; consultar documentação seria apenas um chatbot."],
      en: ["","Joule Studio is not an ABAP IDE: it covers agents, applications and workflows.","It ranges from no-code to pro-code and is not restricted to Fiori apps.","It builds solutions; looking up documentation would be just a chatbot."]
    },
    js02: {
      pt: ["","Um LLM genérico não conhece seus processos; o Joule Studio usa modelos de domínio e grafo de conhecimento.","O contexto vem do grafo de conhecimento e do LeanIX, sem mapear cada regra à mão.","As soluções são ajustadas ao seu contexto, não limitadas a cenários padrão."],
      en: ["","A generic LLM does not know your processes; Joule Studio uses domain models and a knowledge graph.","Context comes from the knowledge graph and LeanIX, without mapping every rule by hand.","Solutions are fitted to your context, not limited to standard scenarios."]
    },
    js03: {
      pt: ["","A skill existe justamente para analisar o pedido antes de seguir.","Ela trabalha com linguagem natural e atende também analistas de negócio.","Ela recomenda o tipo de solução; o código só vem depois do PRD e da especificação."],
      en: ["","The skill exists precisely to analyse the request before moving on.","It works with natural language and serves business analysts too.","It recommends the solution type; code only comes after the PRD and specification."]
    },
    js04: {
      pt: ["","Gerar sem esclarecer deixaria lacunas; primeiro vêm as perguntas.","O PRD é gerado pelo Joule com base nas suas respostas; você não precisa trazê-lo pronto.","A solução parte da sua intenção, sem ficar presa a modelos fixos."],
      en: ["","Generating without clarifying would leave gaps; the questions come first.","Joule generates the PRD from your answers; you do not need to bring one.","The solution starts from your intent and is not tied to fixed templates."]
    },
    js05: {
      pt: ["","Pula PRD, especificação e prévia, além da governança, que faz parte do fluxo.","Ignora a assistência de IA, que conduz o fluxo desde o prompt.","O fluxo parte de um prompt em linguagem natural e permite personalizar, não é preencher formulários."],
      en: ["","It skips PRD, specification and preview, as well as governance, which is part of the flow.","It ignores AI assistance, which drives the flow from the prompt onwards.","The flow starts from a natural-language prompt and allows customization; it is not form filling."]
    },
    js06: {
      pt: ["","Especialistas de negócio também são atendidos, pelo ponto de entrada no-code.","Desenvolvedores também são atendidos, com o modo pro-code.","Cada pessoa trabalha no nível adequado ao seu papel; escrever Python não é obrigatório."],
      en: ["","Business experts are served too, through the no-code entry point.","Developers are served too, with the pro-code mode.","Each person works at the level that suits their role; writing Python is not mandatory."]
    },
    js07: {
      pt: ["","A prévia não dispara implantação; você ainda revisa e ajusta.","O código gerado é aproveitado; não é preciso reescrevê-lo em outra IDE.","Depois da prévia, você pode continuar alterando a solução."],
      en: ["","The preview does not trigger deployment; you still review and adjust.","The generated code is kept; there is no need to rewrite it in another IDE.","After the preview you can keep changing the solution."]
    },
    js08: {
      pt: ["","Ignorar conformidade é o contrário de enterprise-grade, por mais novo que seja o modelo.","Velocidade ajuda, mas não garante governança, contexto nem operação segura.","As soluções também se integram a sistemas de terceiros."],
      en: ["","Ignoring compliance is the opposite of enterprise-grade, however new the model is.","Speed helps, but does not guarantee governance, context or secure operation.","Solutions also integrate with third-party systems."]
    }
  };

  const bank = root.CC_BANKS.jouleStudio;
  root.CC_BANKS.jouleStudio = Object.assign({}, bank, {
    concepts: bank.concepts.map(item => Object.assign({}, item, { why: WHY[item.id] }))
  });
})(this);