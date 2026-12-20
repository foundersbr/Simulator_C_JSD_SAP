/* Question Bank: Deployment & Runtime Governance */
(function (root) {
  'use strict';

  root.CC_BANKS = root.CC_BANKS || {};

  root.CC_BANKS.deploymentGovernance = {
    id: 'deploymentGovernance',
    concepts: [
      {
        id: 'dg01',
        scenario: 'deployment',
        domain: 'deployment',
        multi: false,
        t: {
          en: [
            "How does deployment work in Joule Studio — who manages the infrastructure?",
            "You stop being the infrastructure team — Joule Studio runtime executes the agent logic; you direct agent logic at design time, runtime runs it.",
            "Developers must provision and manage Kubernetes clusters for each agent.",
            "Deployment is manual — you download code and deploy to your own servers.",
            "Only SAP Cloud Platform is supported for deployment.",
            "Joule Studio = managed runtime: you direct design-time logic, runtime executes — no infrastructure team needed, not manual deployment, not limited to SAP Cloud Platform."
          ],
          pt: [
            "Como funciona o deployment no Joule Studio — quem gerencia a infraestrutura?",
            "Você para de ser a equipe de infraestrutura — o runtime do Joule Studio executa a lógica do agente; você direciona a lógica do agente no tempo de design, o runtime roda.",
            "Os desenvolvedores precisam provisionar e gerenciar clusters Kubernetes para cada agente.",
            "A implantação é manual — você baixa o código e implanta nos próprios servidores.",
            "Só a SAP Cloud Platform é suportada para implantação.",
            "Joule Studio = runtime gerenciado: você direciona a lógica em design time e o runtime executa — sem equipe de infraestrutura, sem implantação manual, sem limitação à SAP Cloud Platform."
          ]
        }
      },
      {
        id: 'dg02',
        scenario: 'deployment',
        domain: 'deployment',
        multi: false,
        t: {
          en: [
            "What observability features are available out-of-the-box in Joule Studio runtime?",
            "Every call is automatically traced — you see failures, latency, and completion rates without any additional instrumentation.",
            "Only basic logging — no tracing or metrics.",
            "Observability requires installing separate APM tools.",
            "Only available in production, not in preview.",
            "Out-of-the-box: automatic tracing of every call, failures, latency, completion rates — no extra instrumentation needed."
          ],
          pt: [
            "Quais recursos de observabilidade estão disponíveis out-of-the-box no runtime do Joule Studio?",
            "Toda chamada é rastreada automaticamente — você vê falhas, latência e taxas de conclusão sem instrumentação adicional.",
            "Apenas logs básicos — sem tracing nem métricas.",
            "A observabilidade exige instalar ferramentas de APM separadas.",
            "Disponível apenas em produção, não na prévia.",
            "Pronto para uso: tracing automático de cada chamada, falhas, latência e taxas de conclusão — sem instrumentação extra."
          ]
        }
      },
      {
        id: 'dg03',
        scenario: 'deployment',
        domain: 'deployment',
        multi: false,
        t: {
          en: [
            "How are security policies enforced in Joule Studio runtime?",
            "Security policies you define are enforced on every request and built into the execution path of the agents — not optional, not external.",
            "Security policies are only checked at deployment time.",
            "Developers must manually implement security checks in each agent.",
            "Security is handled by the underlying cloud provider only.",
            "Policies defined by you → enforced on EVERY request → built into agent execution path — not deployment-time only, not manual, not cloud-provider-only."
          ],
          pt: [
            "Como as políticas de segurança são aplicadas no runtime do Joule Studio?",
            "Políticas de segurança que você define são aplicadas em cada requisição e incorporadas no caminho de execução dos agentes — não opcional, não externo.",
            "As políticas de segurança só são verificadas na implantação.",
            "Os desenvolvedores precisam implementar verificações de segurança manualmente em cada agente.",
            "A segurança fica apenas a cargo do provedor de nuvem.",
            "Políticas definidas por você → aplicadas a CADA requisição → embutidas no caminho de execução do agente — não só na implantação, não manuais, não só do provedor de nuvem."
          ]
        }
      },
      {
        id: 'dg04',
        scenario: 'deployment',
        domain: 'deployment',
        multi: false,
        t: {
          en: [
            "Can you test your agent before deploying to production in Joule Studio?",
            "Yes — before going to production, watch your agent run right in Joule Studio with full tracing and observability.",
            "No — you must deploy to production to test.",
            "Only unit tests are available, no integration testing.",
            "Testing requires a separate staging environment.",
            "Pre-production testing: run agent in Joule Studio with full tracing/observability before production deploy."
          ],
          pt: [
            "Você pode testar seu agente antes de deployar para produção no Joule Studio?",
            "Sim — antes de ir para produção, veja seu agente rodar aqui mesmo no Joule Studio com rastreamento e observabilidade completos.",
            "Não — é preciso implantar em produção para testar.",
            "Só há testes unitários, sem testes de integração.",
            "Os testes exigem um ambiente de staging separado.",
            "Testes pré-produção: rodar o agente no Joule Studio com tracing e observabilidade completos antes de implantar em produção."
          ]
        }
      },
      {
        id: 'dg05',
        scenario: 'deployment',
        domain: 'deployment',
        multi: false,
        t: {
          en: [
            "What happens when you connect Joule Studio to the AI Agent Hub?",
            "IT gets a single place to govern every agent at scale — agents, models, and MCP servers become managed assets with lifecycle tracking from definition to decommission.",
            "Agents are automatically published to a public marketplace.",
            "You lose control over your agents to SAP.",
            "The Hub only provides monitoring, not governance.",
            "Connection → IT governs all agents at scale (identity, access, audit, policies) → assets tracked from definition to decommission → developers keep building."
          ],
          pt: [
            "O que acontece quando você conecta o Joule Studio ao AI Agent Hub?",
            "A TI obtém um único lugar para governar todos os agentes em escala — agentes, modelos e servidores MCP tornam-se ativos gerenciados com rastreamento de ciclo de vida da definição à descomissão.",
            "Os agentes são publicados automaticamente num marketplace público.",
            "Você perde o controle dos seus agentes para a SAP.",
            "O Hub oferece apenas monitoramento, não governança.",
            "Conexão → a TI governa todos os agentes em escala (identidade, acesso, auditoria, políticas) → ativos acompanhados da definição à desativação → os desenvolvedores continuam construindo."
          ]
        }
      },
      {
        id: 'dg06',
        scenario: 'deployment',
        domain: 'deployment',
        multi: false,
        t: {
          en: [
            "What technology stack does Joule Studio use for building web application dashboards?",
            "React and Next.js — brings in your data model, generates services and API calls your agent needs, all following SAP clean core best practices.",
            "SAP UI5 / Fiori only.",
            "Plain HTML/JavaScript with no framework.",
            "Angular with TypeScript only.",
            "React + Next.js: data model, services, API calls generated, following SAP clean core best practices — not UI5-only, not framework-less."
          ],
          pt: [
            "Qual stack tecnológica o Joule Studio usa para construir dashboards de aplicação web?",
            "React e Next.js — traz seu modelo de dados, gera serviços e chamadas de API que seu agente precisa, tudo seguindo melhores práticas de clean core da SAP.",
            "Apenas SAP UI5 / Fiori.",
            "HTML/JavaScript puro, sem framework.",
            "Apenas Angular com TypeScript.",
            "React + Next.js: modelo de dados, serviços e chamadas de API gerados seguindo as boas práticas de clean core da SAP — não apenas UI5, não sem framework."
          ]
        }
      },
      {
        id: 'dg07',
        scenario: 'deployment',
        domain: 'deployment',
        multi: false,
        t: {
          en: [
            "How does Joule Studio ensure clean core compliance for generated applications?",
            "Generated React/Next.js apps follow SAP clean core best practices — data model, services, API calls all aligned with clean core principles.",
            "Clean core compliance is the developer's responsibility after generation.",
            "Only ABAP applications can be clean core compliant.",
            "Clean core is only enforced at deployment time.",
            "Generation-time compliance: React/Next.js apps generated with clean core best practices built-in (data model, services, APIs) — not post-generation, not ABAP-only."
          ],
          pt: [
            "Como o Joule Studio garante conformidade com clean core para aplicações geradas?",
            "Apps React/Next.js gerados seguem melhores práticas de clean core da SAP — modelo de dados, serviços, chamadas de API alinhados com princípios de clean core.",
            "A conformidade com o clean core é responsabilidade do desenvolvedor após a geração.",
            "Apenas aplicações ABAP podem estar em conformidade com o clean core.",
            "O clean core só é aplicado na implantação.",
            "Conformidade na geração: apps React/Next.js gerados com boas práticas de clean core embutidas (modelo de dados, serviços, APIs) — não após a geração, não só ABAP."
          ]
        }
      },
      {
        id: 'dg08',
        scenario: 'deployment',
        domain: 'deployment',
        multi: false,
        t: {
          en: [
            "What is the significance of 'you stop being the infrastructure team' in Joule Studio deployment?",
            "The managed runtime handles execution, scaling, observability, and security — developers focus on agent logic (design time), not infrastructure operations.",
            "It means infrastructure teams are fired.",
            "It means no infrastructure exists — agents run serverless with no backend.",
            "It means developers must also be infrastructure experts.",
            "Managed runtime = execution/scaling/observability/security handled → developers own design-time logic only — not firing teams, not serverless-only, not requiring infra expertise."
          ],
          pt: [
            "Qual a significância de 'você para de ser a equipe de infraestrutura' no deployment do Joule Studio?",
            "O runtime gerenciado cuida de execução, escalabilidade, observabilidade e segurança — devs focam na lógica do agente (tempo de design), não em operações de infraestrutura.",
            "Significa que as equipes de infraestrutura são demitidas.",
            "Significa que não existe infraestrutura — os agentes rodam serverless, sem backend.",
            "Significa que os desenvolvedores também precisam ser especialistas em infraestrutura.",
            "Runtime gerenciado = execução, escala, observabilidade e segurança tratadas → os desenvolvedores cuidam apenas da lógica de design time — não é demitir equipes, não é só serverless, não exige especialização em infraestrutura."
          ]
        }
      }
    ]
  };

  /** Why each wrong option is wrong, by original option index (empty string = correct option). */
  const WHY = {
    dg01: {
      pt: ["","O runtime é gerenciado; provisionar clusters não é tarefa do desenvolvedor.","Não é preciso baixar o código e instalar em servidores próprios para implantar no runtime.","O foco é o runtime gerenciado, e o código padrão também pode ser usado em outros ambientes."],
      en: ["","The runtime is managed; provisioning clusters is not the developer's job.","You do not need to download code and install it on your own servers to deploy to the runtime.","The point is the managed runtime, and the standard code can also be used in other environments."]
    },
    dg02: {
      pt: ["","O runtime oferece tracing automático, latência e taxas de conclusão, não só logs.","A observabilidade já vem pronta, sem instalar um APM à parte.","O tracing também está disponível ao testar o agente antes da produção."],
      en: ["","The runtime offers automatic tracing, latency and completion rates, not just logs.","Observability comes built in, without installing a separate APM.","Tracing is also available when testing the agent before production."]
    },
    dg03: {
      pt: ["","A verificação ocorre em cada requisição, não só uma vez na implantação.","As políticas são aplicadas pelo runtime, sem código repetido em cada agente.","O provedor cuida da infraestrutura, mas as políticas do agente são definidas por você e aplicadas no runtime."],
      en: ["","Checks happen on every request, not just once at deployment.","The runtime enforces policies, with no repeated code in each agent.","The provider covers infrastructure, but you define the agent policies and the runtime enforces them."]
    },
    dg04: {
      pt: ["","Testar direto em produção é arriscado e desnecessário: dá para rodar o agente no próprio Studio.","É possível executar o agente completo com tracing, indo além de testes unitários.","A execução de teste ocorre no próprio Joule Studio, sem exigir staging à parte."],
      en: ["","Testing straight in production is risky and unnecessary: you can run the agent in the Studio itself.","You can run the full agent with tracing, which goes beyond unit tests.","The test run happens inside Joule Studio, with no separate staging required."]
    },
    dg05: {
      pt: ["","Conectar ao Hub serve para governar internamente, não para publicar os agentes.","O controle fica com a TI da sua empresa, e não é transferido à SAP.","O monitoramento existe, mas o Hub também cuida de aprovação, políticas e ciclo de vida."],
      en: ["","Connecting to the Hub is for internal governance, not for publishing agents.","Control stays with your company's IT and is not handed to SAP.","Monitoring exists, but the Hub also handles approval, policies and lifecycle."]
    },
    dg06: {
      pt: ["","A stack dos dashboards gerados aqui é React/Next.js; UI5/Fiori não é a única opção da SAP.","A geração usa frameworks, e não HTML/JavaScript puro.","Angular não é o framework usado na geração descrita."],
      en: ["","The stack for dashboards generated here is React/Next.js; UI5/Fiori is not the only option.","Generation uses frameworks, not plain HTML/JavaScript.","Angular is not the framework used in the generation described."]
    },
    dg07: {
      pt: ["","As boas práticas já são aplicadas na geração, e não deixadas para depois.","Clean core é um princípio de arquitetura, válido também para apps React/Next.js.","Esperar a implantação seria tarde; os padrões entram já no código gerado."],
      en: ["","Best practices are applied at generation, not left for afterwards.","Clean core is an architecture principle that also applies to React/Next.js apps.","Waiting for deployment would be too late; the patterns are in the generated code."]
    },
    dg08: {
      pt: ["","A frase fala de foco e responsabilidade técnica, não de demitir pessoas.","A infraestrutura existe, só que é operada pelo runtime gerenciado.","É o inverso: o desenvolvedor deixa de precisar cuidar da infraestrutura."],
      en: ["","The phrase is about focus and technical responsibility, not dismissing people.","Infrastructure still exists; it is operated by the managed runtime.","It is the reverse: developers no longer need to look after infrastructure."]
    }
  };

  const bank = root.CC_BANKS.deploymentGovernance;
  root.CC_BANKS.deploymentGovernance = Object.assign({}, bank, {
    concepts: bank.concepts.map(item => Object.assign({}, item, { why: WHY[item.id] }))
  });
})(this);