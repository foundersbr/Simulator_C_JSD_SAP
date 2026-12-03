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
})(this);