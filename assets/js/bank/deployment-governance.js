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
            "You stop being the infrastructure team — you direct agent logic at design time, and the Joule Studio runtime executes it.",
            "Developers provision a Kyma cluster on SAP BTP for each agent, and Joule Studio generates the Helm charts used to deploy and scale it.",
            "You download the generated code from GitHub and deploy it to your own servers, using deployment scripts that Joule Studio provides.",
            "Basis administrators deploy agents to SAP Cloud Platform Neo, which hosts the runtime and handles scaling for each subaccount.",
            "Joule Studio = managed runtime: you direct design-time logic, runtime executes — no developer-managed clusters, no self-hosted deployment, no Basis-operated hosting."
          ],
          pt: [
            "Como funciona o deployment no Joule Studio — quem gerencia a infraestrutura?",
            "Você deixa de ser a equipe de infraestrutura — você direciona a lógica do agente em design time, e o runtime do Joule Studio a executa.",
            "Os desenvolvedores provisionam um cluster Kyma na SAP BTP para cada agente, e o Joule Studio gera os Helm charts usados para implantar e escalar.",
            "Você baixa o código gerado do GitHub e o implanta nos seus próprios servidores, usando scripts de deploy fornecidos pelo Joule Studio.",
            "Administradores Basis implantam os agentes na SAP Cloud Platform Neo, que hospeda o runtime e cuida da escala de cada subconta.",
            "Joule Studio = runtime gerenciado: você direciona a lógica em design time e o runtime executa — sem clusters gerenciados pelos devs, sem deploy em servidores próprios, sem hospedagem operada pelo Basis."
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
            "Every call is traced automatically — you see failures, latency and completion rates with no additional instrumentation.",
            "Structured logs for each agent run, while tracing and latency metrics require adding OpenTelemetry instrumentation to the generated code.",
            "Tracing through SAP Cloud ALM once you install its data collector, which then reports failures and latency for agents in production.",
            "Full tracing for agents deployed in production, while preview runs show the final output without failure or latency details.",
            "Out-of-the-box: automatic tracing of every call, failures, latency, completion rates — no extra instrumentation needed."
          ],
          pt: [
            "Quais recursos de observabilidade estão disponíveis out-of-the-box no runtime do Joule Studio?",
            "Toda chamada é rastreada automaticamente — você vê falhas, latência e taxas de conclusão sem instrumentação adicional.",
            "Logs estruturados para cada execução do agente, enquanto tracing e métricas de latência exigem adicionar instrumentação OpenTelemetry ao código gerado.",
            "Tracing pelo SAP Cloud ALM depois que você instala o coletor de dados dele, que então reporta falhas e latência dos agentes em produção.",
            "Tracing completo para agentes implantados em produção, enquanto as execuções de prévia mostram a saída final sem detalhes de falhas ou latência.",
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
            "Policies you define are enforced on every request and built into the agents' execution path — not optional, not external.",
            "Policies you define are validated when the agent is deployed, and agents that pass the check then run without per-request evaluation.",
            "Developers implement policy checks in each agent's Python code, and the runtime verifies that those checks exist before deployment.",
            "Policies are delegated to the cloud provider's firewall and IAM, which filter traffic before it reaches the agent runtime.",
            "Policies defined by you → enforced on EVERY request → built into agent execution path — not a deploy-time check, not hand-coded per agent, not delegated to the cloud provider."
          ],
          pt: [
            "Como as políticas de segurança são aplicadas no runtime do Joule Studio?",
            "As políticas que você define são aplicadas em cada requisição e incorporadas ao caminho de execução dos agentes — não opcionais, não externas.",
            "As políticas que você define são validadas no deploy do agente, e os agentes aprovados nessa checagem rodam depois sem avaliação por requisição.",
            "Os desenvolvedores implementam as checagens de política no código Python de cada agente, e o runtime confirma que elas existem antes do deploy.",
            "As políticas são delegadas ao firewall e ao IAM do provedor de nuvem, que filtram o tráfego antes de ele chegar ao runtime dos agentes.",
            "Políticas definidas por você → aplicadas a CADA requisição → embutidas no caminho de execução do agente — não é checagem no deploy, não é código por agente, não é delegado ao provedor de nuvem."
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
            "Yes, but tests run in a separate staging subaccount that you provision on SAP BTP before deploying the agent.",
            "Yes, through unit tests generated with the code; integration behavior becomes visible once the agent runs in production.",
            "No — preview shows the generated code, and agent behavior can be observed after deployment through AI Agent Hub.",
            "Pre-production testing: run agent in Joule Studio with full tracing/observability before production deploy."
          ],
          pt: [
            "Você pode testar seu agente antes de deployar para produção no Joule Studio?",
            "Sim — antes de ir para produção, veja seu agente rodar no próprio Joule Studio com rastreamento e observabilidade completos.",
            "Sim, mas os testes rodam em uma subconta de staging separada que você provisiona na SAP BTP antes de implantar o agente.",
            "Sim, por testes unitários gerados com o código; o comportamento de integração fica visível quando o agente roda em produção.",
            "Não — a prévia mostra o código gerado, e o comportamento do agente pode ser observado depois do deploy pelo AI Agent Hub.",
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
            "IT gets one place to govern every agent at scale — agents, models and MCP servers become managed assets tracked from definition to decommission.",
            "Agents are published to the SAP Store catalog so that other customers can subscribe to them, with the Hub handling licensing and usage-based billing.",
            "Operation of the agents moves to SAP, which runs and updates them in the Hub while your developers lose edit access to the agent code.",
            "IT receives a monitoring view of agent latency and failures, while policies, access and lifecycle stay managed inside Joule Studio.",
            "Connection → IT governs all agents at scale (identity, access, audit, policies) → assets tracked from definition to decommission → developers keep building."
          ],
          pt: [
            "O que acontece quando você conecta o Joule Studio ao AI Agent Hub?",
            "A TI ganha um só lugar para governar todos os agentes em escala — agentes, modelos e servidores MCP viram ativos gerenciados da definição à descomissão.",
            "Os agentes são publicados no catálogo da SAP Store para que outros clientes os assinem, com o Hub cuidando do licenciamento e da cobrança baseada no uso de cada agente.",
            "A operação dos agentes passa para a SAP, que os executa e atualiza no Hub enquanto seus desenvolvedores perdem acesso de edição ao código.",
            "A TI recebe uma visão de monitoramento de latência e falhas dos agentes, enquanto políticas, acesso e ciclo de vida continuam no Joule Studio.",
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
            "React and Next.js — bringing in your data model and generating the services and API calls your agent needs, following SAP clean core practices.",
            "SAPUI5 with Fiori elements — generating OData V4 annotations and CAP services from your data model, following the SAP Fiori and Horizon design guidelines.",
            "Angular with TypeScript — generating services and API calls from your data model, packaged as a micro-frontend for SAP Build Work Zone.",
            "Vue.js with Vite — scaffolding components from your data model and calling the agent through REST endpoints exposed by the runtime.",
            "React + Next.js: data model, services, API calls generated, following SAP clean core best practices — not SAPUI5/Fiori elements, Angular or Vue."
          ],
          pt: [
            "Qual stack tecnológica o Joule Studio usa para construir dashboards de aplicação web?",
            "React e Next.js — trazendo seu modelo de dados e gerando os serviços e chamadas de API que o agente precisa, seguindo práticas de clean core da SAP.",
            "SAPUI5 com Fiori elements — gerando anotações OData V4 e serviços CAP a partir do seu modelo de dados, seguindo as diretrizes de design SAP Fiori.",
            "Angular com TypeScript — gerando serviços e chamadas de API a partir do seu modelo de dados, empacotado como micro-frontend para o SAP Build Work Zone.",
            "Vue.js com Vite — criando componentes a partir do seu modelo de dados e chamando o agente por endpoints REST expostos pelo runtime.",
            "React + Next.js: modelo de dados, serviços e chamadas de API gerados seguindo as boas práticas de clean core da SAP — não SAPUI5/Fiori elements, Angular ou Vue."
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
            "Generated React/Next.js apps follow SAP clean core best practices — data model, services and API calls aligned with clean core principles.",
            "Developers run a clean core check after generation and refactor the flagged services before pushing the app to the GitHub repository.",
            "Apps are generated as ABAP Cloud extensions, because clean core rules are defined for ABAP and enforced through released APIs in SAP S/4HANA Cloud.",
            "The managed runtime checks clean core rules at deployment and blocks apps that call unreleased APIs until the code is corrected.",
            "Generation-time compliance: React/Next.js apps generated with clean core best practices built-in (data model, services, APIs) — not post-generation, not ABAP-only."
          ],
          pt: [
            "Como o Joule Studio garante conformidade com clean core para aplicações geradas?",
            "Apps React/Next.js gerados seguem boas práticas de clean core da SAP — modelo de dados, serviços e chamadas de API alinhados aos princípios de clean core.",
            "Os desenvolvedores rodam uma checagem de clean core após a geração e refatoram os serviços sinalizados antes de enviar o app ao repositório GitHub do projeto.",
            "Os apps são gerados como extensões ABAP Cloud, porque as regras de clean core são definidas para ABAP e aplicadas por APIs liberadas no S/4HANA.",
            "O runtime gerenciado verifica as regras de clean core no deploy e bloqueia apps que chamam APIs não liberadas até que o código seja corrigido.",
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
            "The managed runtime handles execution, scaling, observability and security — developers focus on agent logic at design time.",
            "Infrastructure operations move from developers to a dedicated SAP Basis team, which runs the agent runtime on customer-managed servers.",
            "Agents run as serverless functions on the hyperscaler of your choice, and developers configure scaling and security policies per function.",
            "Developers own both design time and operations, using Joule Studio to generate the infrastructure-as-code that provisions each agent.",
            "Managed runtime = execution/scaling/observability/security handled → developers own design-time logic — not a Basis team on customer servers, not self-configured serverless functions, not developer-owned infrastructure-as-code."
          ],
          pt: [
            "Qual a significância de 'você para de ser a equipe de infraestrutura' no deployment do Joule Studio?",
            "O runtime gerenciado cuida de execução, escalabilidade, observabilidade e segurança — os devs focam na lógica do agente em design time.",
            "As operações de infraestrutura passam dos desenvolvedores para uma equipe SAP Basis dedicada, que roda o runtime dos agentes em servidores do cliente.",
            "Os agentes rodam como funções serverless no hyperscaler de sua escolha, e os desenvolvedores configuram escala e políticas de segurança por função.",
            "Os desenvolvedores cuidam de design time e operações, usando o Joule Studio para gerar a infraestrutura como código que provisiona cada agente.",
            "Runtime gerenciado = execução, escala, observabilidade e segurança tratadas → os desenvolvedores cuidam da lógica de design time — não é uma equipe Basis em servidores do cliente, nem funções serverless configuradas por você, nem infraestrutura como código mantida pelos devs."
          ]
        }
      }
    ]
  };

  // Why each wrong option is wrong, by original option index (empty = correct option).
  const WHY = {
    dg01: {
      pt: ["","O runtime é gerenciado pela SAP; ninguém precisa provisionar clusters Kyma nem manter Helm charts.","Não é preciso hospedar em servidores próprios: o runtime do Joule Studio executa o agente.","Não há equipe Basis operando o runtime, e o Neo é um ambiente antigo que não cumpre esse papel."],
      en: ["","The runtime is managed by SAP; nobody has to provision Kyma clusters or maintain Helm charts.","You do not need to host on your own servers: the Joule Studio runtime executes the agent.","No Basis team operates the runtime, and Neo is an older environment that does not play this role."]
    },
    dg02: {
      pt: ["","Tracing e latência vêm prontos com o runtime; não é preciso instrumentar o código com OpenTelemetry.","O tracing faz parte do runtime; não depende de instalar um coletor do Cloud ALM.","As execuções de prévia também mostram tracing, falhas e latência, e não só a saída final."],
      en: ["","Tracing and latency come with the runtime; you do not have to instrument the code with OpenTelemetry.","Tracing is part of the runtime; it does not depend on installing a Cloud ALM collector.","Preview runs also show tracing, failures and latency, not just the final output."]
    },
    dg03: {
      pt: ["","As políticas são avaliadas em cada requisição, e não só uma vez no deploy.","Quem aplica as políticas é o runtime; elas não são programadas no código de cada agente.","As políticas ficam no caminho de execução do agente, e não só no firewall do provedor de nuvem."],
      en: ["","Policies are evaluated on every request, not just once at deployment.","The runtime enforces the policies; they are not programmed into each agent's code.","Policies sit in the agent's execution path, not only in the cloud provider's firewall."]
    },
    dg04: {
      pt: ["","O teste acontece no próprio Joule Studio; não exige provisionar uma subconta de staging.","A prévia executa o agente de verdade, com tracing, antes da produção, e não só testes unitários.","A prévia mostra o agente rodando, com observabilidade completa, e não apenas o código gerado."],
      en: ["","Testing happens in Joule Studio itself; it does not require provisioning a staging subaccount.","The preview actually runs the agent, with tracing, before production, not only unit tests.","The preview shows the agent running, with full observability, not just the generated code."]
    },
    dg05: {
      pt: ["","Conectar ao Hub serve para governar os seus agentes, não para vendê-los a outros clientes.","Sua empresa mantém o controle e seus devs continuam com o código; a SAP não assume os agentes.","O Hub cobre políticas, acesso e ciclo de vida, e não só uma visão de monitoramento."],
      en: ["","Connecting to the Hub is for governing your agents, not for selling them to other customers.","Your company keeps control and your developers keep the code; SAP does not take over the agents.","The Hub covers policies, access and lifecycle, not just a monitoring view."]
    },
    dg06: {
      pt: ["","Os web apps gerados usam React e Next.js, e não SAPUI5 com Fiori elements.","Angular não é o framework gerado; o Joule Studio usa React e Next.js.","Vue.js com Vite não é a stack gerada; o Joule Studio usa React e Next.js."],
      en: ["","The generated web apps use React and Next.js, not SAPUI5 with Fiori elements.","Angular is not the generated framework; Joule Studio uses React and Next.js.","Vue.js with Vite is not the generated stack; Joule Studio uses React and Next.js."]
    },
    dg07: {
      pt: ["","As práticas já entram na geração; não são uma checagem posterior seguida de refatoração.","Clean core não vale só para ABAP: os apps gerados são React/Next.js e também seguem os princípios.","A conformidade vem do código gerado, e não de um bloqueio aplicado pelo runtime no deploy."],
      en: ["","The practices are applied at generation; they are not a later check followed by refactoring.","Clean core is not only for ABAP: the generated apps are React/Next.js and follow the principles too.","Compliance comes from the generated code, not from a block applied by the runtime at deployment."]
    },
    dg08: {
      pt: ["","A infraestrutura passa para o runtime gerenciado pela SAP, e não para uma equipe Basis em servidores do cliente.","Não é preciso configurar funções serverless nem escala por função; o runtime cuida disso.","Os devs ficam com a lógica de design time; operar infraestrutura como código não é papel deles aqui."],
      en: ["","Infrastructure moves to the SAP-managed runtime, not to a Basis team on customer servers.","There is no need to configure serverless functions or per-function scaling; the runtime handles it.","Developers keep the design-time logic; operating infrastructure as code is not their job here."]
    }
  };

  const bank = root.CC_BANKS.deploymentGovernance;
  root.CC_BANKS.deploymentGovernance = Object.assign({}, bank, {
    concepts: bank.concepts.map(item => Object.assign({}, item, { why: WHY[item.id] }))
  });
})(this);