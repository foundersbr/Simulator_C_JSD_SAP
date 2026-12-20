/* Question Bank: AI Agent Hub & Governance */
(function (root) {
  'use strict';

  root.CC_BANKS = root.CC_BANKS || {};

  root.CC_BANKS.aiAgentHub = {
    id: 'aiAgentHub',
    concepts: [
      {
        id: 'hub01',
        scenario: 'aiAgentHub',
        domain: 'aiAgentHub',
        multi: false,
        t: {
          en: [
            "What is the AI Agent Hub in Joule Studio, and what problem does it solve?",
            "A single place for IT to govern every agent at scale, managing agents, models and MCP servers as assets with lifecycle tracking while developers build.",
            "A marketplace inside Joule Studio where teams discover and subscribe to prebuilt agents from SAP and its partners, with usage-based licensing for each agent.",
            "An observability dashboard for the Joule Studio runtime that traces each agent call and reports latency, failures and completion rates per agent.",
            "A self-service space where business users create and publish agents without IT, while Lean IX documents the resulting landscape changes.",
            "AI Agent Hub = centralized governance for all agents at scale: IT manages agents/models/MCP servers as assets with lifecycle (definition → decommission), developers focus on building."
          ],
          pt: [
            "O que é o AI Agent Hub no Joule Studio e qual problema ele resolve?",
            "Um único lugar para a TI governar todos os agentes em escala, gerenciando agentes, modelos e servidores MCP como ativos com ciclo de vida enquanto devs constroem.",
            "Um marketplace dentro do Joule Studio onde equipes descobrem e assinam agentes pré-construídos da SAP e de parceiros, com licenciamento baseado no uso de cada agente.",
            "Um dashboard de observabilidade do runtime do Joule Studio que rastreia cada chamada de agente e reporta latência, falhas e taxas de conclusão por agente.",
            "Um espaço self-service onde usuários de negócio criam e publicam agentes sem a TI, enquanto o Lean IX documenta as mudanças resultantes na paisagem.",
            "AI Agent Hub = governança centralizada para todos os agentes em escala: TI gerencia agentes/modelos/servidores MCP como ativos com ciclo de vida (definição → descomissão), devs focam em construir."
          ]
        }
      },
      {
        id: 'hub02',
        scenario: 'aiAgentHub',
        domain: 'aiAgentHub',
        multi: false,
        t: {
          en: [
            "What lifecycle stages does the AI Agent Hub track for each agent?",
            "From definition to decommission — full lifecycle tracking for agents, models and MCP servers as deployed or managed assets.",
            "From deployment to production monitoring — tracking the runtime status of deployed agents, while design-time definitions stay in Joule Studio.",
            "From PRD to preview — tracking the generation stages of each agent in Joule Studio until it is pushed to GitHub for release.",
            "From registration to security certification — tracking the scans each agent passes before SAP approves it for productive use.",
            "Full lifecycle: definition → deployment → management → decommission — tracked for agents, models, and MCP servers as assets."
          ],
          pt: [
            "Quais estágios de ciclo de vida o AI Agent Hub rastreia para cada agente?",
            "Da definição à descomissão — rastreamento completo do ciclo de vida de agentes, modelos e servidores MCP como ativos implantados ou gerenciados.",
            "Do deploy ao monitoramento em produção — rastreando o status de runtime dos agentes implantados, enquanto as definições de design time ficam no Joule Studio.",
            "Do PRD à prévia — rastreando as etapas de geração de cada agente no Joule Studio até que ele seja enviado ao GitHub para release.",
            "Do registro à certificação de segurança — rastreando as varreduras que cada agente passa antes de a SAP aprová-lo para uso produtivo.",
            "Ciclo de vida completo: definição → deploy → gerenciamento → descomissão — rastreado para agentes, modelos e servidores MCP como ativos."
          ]
        }
      },
      {
        id: 'hub03',
        scenario: 'aiAgentHub',
        domain: 'aiAgentHub',
        multi: false,
        t: {
          en: [
            "How does the AI Agent Hub enable developers to stay focused on building?",
            "IT handles governance (identity, access, audit, policies) centrally in the Hub — developers don't embed governance in each agent, they just build.",
            "Developers embed a governance SDK in each agent, and the Hub collects the resulting audit logs so that IT can review compliance across all agents.",
            "The Hub generates agent code from the PRD on behalf of developers, who then focus on reviewing the generated output before deployment.",
            "The Hub lets developers skip governance during development and apply policies in a batch after go-live, when IT reviews the agents.",
            "Hub centralizes governance (identity, access, audit, policies) — developers build agents without embedding governance logic in each one."
          ],
          pt: [
            "Como o AI Agent Hub permite que desenvolvedores foquem em construir?",
            "A TI cuida da governança (identidade, acesso, auditoria, políticas) de forma centralizada no Hub — os devs não embutem governança em cada agente, só constroem.",
            "Os desenvolvedores embutem um SDK de governança em cada agente, e o Hub coleta os logs de auditoria resultantes para que a TI revise a conformidade de todos os agentes.",
            "O Hub gera o código do agente a partir do PRD em nome dos desenvolvedores, que então se concentram em revisar a saída gerada antes do deploy.",
            "O Hub permite que os devs pulem a governança durante o desenvolvimento e apliquem políticas em lote após o go-live, quando a TI revisa os agentes.",
            "Hub centraliza governança (identidade, acesso, auditoria, políticas) — devs constroem agentes sem embutir lógica de governança em cada um."
          ]
        }
      },
      {
        id: 'hub04',
        scenario: 'aiAgentHub',
        domain: 'aiAgentHub',
        multi: false,
        t: {
          en: [
            "What types of assets are visible and manageable in the AI Agent Hub?",
            "All your agents, models and MCP servers — visible as deployed or managed assets with governance lifecycle tracking.",
            "Agents built in Joule Studio and their deployments, while models are managed in the generative AI hub and MCP servers in Integration Suite.",
            "Agents and the MCP servers they call, while models are governed separately in SAP AI Core and are not visible as Hub assets.",
            "Third-party agents subscribed from SAP Store plus the models they use, while custom agents are tracked inside Joule Studio.",
            "Agents + Models + MCP servers — all visible as deployed/managed assets with full lifecycle tracking in one place."
          ],
          pt: [
            "Quais tipos de ativos são visíveis e gerenciáveis no AI Agent Hub?",
            "Todos os seus agentes, modelos e servidores MCP — visíveis como ativos implantados ou gerenciados com rastreamento de ciclo de vida de governança.",
            "Agentes construídos no Joule Studio e seus deploys, enquanto os modelos são gerenciados no generative AI hub e os servidores MCP no Integration Suite.",
            "Agentes e os servidores MCP que eles chamam, enquanto os modelos são governados à parte no SAP AI Core e não aparecem como ativos do Hub.",
            "Agentes de terceiros assinados na SAP Store e os modelos que eles usam, enquanto os agentes customizados são rastreados no próprio Joule Studio.",
            "Agentes + Modelos + Servidores MCP — todos visíveis como ativos implantados/gerenciados com rastreamento de ciclo de vida completo em um só lugar."
          ]
        }
      },
      {
        id: 'hub05',
        scenario: 'aiAgentHub',
        domain: 'aiAgentHub',
        multi: false,
        t: {
          en: [
            "How does the AI Agent Hub connect to Joule Studio?",
            "You connect to AI Agent Hub from Joule Studio — IT gets one place to govern every agent at scale while developers keep building in Joule Studio.",
            "Agents are exported from Joule Studio as packages and imported into the Hub by IT, which registers them before they can be deployed.",
            "The Hub reads agent metadata from the GitHub repository Joule Studio pushes to, so there is no direct connection between the two products.",
            "The Hub acts as the runtime of Joule Studio: agents built in the Studio are executed in the Hub, which also takes over the Studio's preview and test runs.",
            "Direct connection: from Joule Studio → AI Agent Hub — IT governs at scale, developers build in Studio, seamless integration."
          ],
          pt: [
            "Como o AI Agent Hub se conecta ao Joule Studio?",
            "Você conecta ao AI Agent Hub a partir do Joule Studio — a TI ganha um só lugar para governar todos os agentes em escala, e os devs seguem no Studio.",
            "Os agentes são exportados do Joule Studio como pacotes e importados no Hub pela TI, que os registra antes que possam ser implantados.",
            "O Hub lê os metadados dos agentes no repositório GitHub para o qual o Joule Studio envia o código, sem conexão direta entre os dois produtos da SAP.",
            "O Hub atua como runtime do Joule Studio: agentes construídos no Studio executam no Hub, que também assume a prévia e as execuções de teste do Studio.",
            "Conexão direta: Joule Studio → AI Agent Hub — a TI governa em escala, os desenvolvedores constroem no Studio, com integração contínua."
          ]
        }
      },
      {
        id: 'hub06',
        scenario: 'aiAgentHub',
        domain: 'aiAgentHub',
        multi: false,
        t: {
          en: [
            "What governance capabilities does the AI Agent Hub provide for enterprise compliance?",
            "Identity, access, audit trails and security policies enforced on every request, built into the execution path, with centralized policy management.",
            "Activity logging and usage reports per agent, with security policies enforced by each agent's own code and reviewed by IT during periodic compliance audits.",
            "Policy enforcement in the execution path for SAP-delivered agents, while custom agents built in Joule Studio are governed through Lean IX.",
            "A catalog of approved agents and models, where policies are documented for compliance and enforced by the underlying cloud provider.",
            "Enterprise governance: identity/access/audit trails, security policies on every request, built into execution path, centralized policy management — not just logging."
          ],
          pt: [
            "Quais capacidades de governança o AI Agent Hub fornece para conformidade empresarial?",
            "Identidade, acesso, trilhas de auditoria e políticas de segurança aplicadas em cada requisição, no caminho de execução, com gestão centralizada de políticas.",
            "Log de atividades e relatórios de uso por agente, com políticas de segurança aplicadas pelo próprio código de cada agente e revisadas pela TI em auditorias periódicas.",
            "Aplicação de políticas no caminho de execução para agentes entregues pela SAP, enquanto agentes customizados do Joule Studio são governados pelo Lean IX.",
            "Um catálogo de agentes e modelos aprovados, onde as políticas são documentadas para conformidade e aplicadas pelo provedor de nuvem subjacente.",
            "Governança enterprise: identidade/acesso/auditoria, políticas de segurança em cada requisição, no caminho de execução, gerenciamento centralizado de políticas — não apenas logging."
          ]
        }
      }
    ]
  };

  // Why each wrong option is wrong, by original option index (empty = correct option).
  const WHY = {
    hub01: {
      pt: ["","O Hub governa agentes; descobrir e assinar agentes prontos é função de um catálogo ou loja.","Observabilidade é só uma parte; o Hub cobre o ciclo de vida inteiro, incluindo aprovação, acesso e políticas.","O Hub dá controle à TI; não é um espaço para publicar agentes sem passar por ela."],
      en: ["","The Hub governs agents; discovering and subscribing to ready-made agents is the role of a catalog or store.","Observability is only one part; the Hub covers the whole lifecycle, including approval, access and policies.","The Hub gives IT control; it is not a space for publishing agents without IT."]
    },
    hub02: {
      pt: ["","A cobertura começa na definição e vai até a descomissão, e não só do deploy ao monitoramento.","PRD e prévia são etapas de construção no Joule Studio; o Hub acompanha o ativo até ser desativado.","O Hub não é um processo de certificação da SAP; é a sua TI que governa os ativos até a descomissão."],
      en: ["","Coverage starts at definition and runs to decommissioning, not only from deployment to monitoring.","PRD and preview are build steps in Joule Studio; the Hub tracks the asset until it is retired.","The Hub is not an SAP certification process; your own IT governs the assets until decommissioning."]
    },
    hub03: {
      pt: ["","A governança é centralizada no Hub; os desenvolvedores não precisam embutir um SDK em cada agente.","Gerar código a partir do PRD é papel do Joule Studio, não do Hub.","As políticas valem desde o início; aplicá-las em lote após o go-live deixaria a produção sem controle."],
      en: ["","Governance is centralized in the Hub; developers do not have to embed an SDK in each agent.","Generating code from the PRD is the role of Joule Studio, not of the Hub.","Policies apply from the start; applying them in bulk after go-live would leave production uncontrolled."]
    },
    hub04: {
      pt: ["","O Hub gerencia também modelos e servidores MCP, e não só agentes do Joule Studio.","Os modelos também aparecem como ativos no Hub; não ficam fora dele, no SAP AI Core.","Agentes customizados também são governados no Hub, e os servidores MCP ficaram de fora desta lista."],
      en: ["","The Hub also manages models and MCP servers, not only Joule Studio agents.","Models also appear as assets in the Hub; they are not left outside it in SAP AI Core.","Custom agents are also governed in the Hub, and this list leaves out MCP servers."]
    },
    hub05: {
      pt: ["","A conexão é direta; a TI não precisa exportar e importar pacotes para registrar agentes.","O Studio se conecta diretamente ao Hub; a integração não passa pelo repositório GitHub.","O Hub governa, não executa: os agentes rodam no runtime gerenciado do Joule Studio."],
      en: ["","The connection is direct; IT does not need to export and import packages to register agents.","The Studio connects directly to the Hub; the integration does not go through the GitHub repository.","The Hub governs, it does not execute: agents run in the managed Joule Studio runtime."]
    },
    hub06: {
      pt: ["","As políticas são aplicadas em cada requisição, de forma central, e não pelo código de cada agente.","A governança vale também para agentes customizados; o Lean IX trata da arquitetura, não da execução.","As políticas são aplicadas no caminho de execução, e não só documentadas e deixadas ao provedor de nuvem."],
      en: ["","Policies are enforced centrally on every request, not by each agent's own code.","Governance also covers custom agents; Lean IX deals with architecture, not with execution.","Policies are enforced in the execution path, not just documented and left to the cloud provider."]
    }
  };

  const bank = root.CC_BANKS.aiAgentHub;
  root.CC_BANKS.aiAgentHub = Object.assign({}, bank, {
    concepts: bank.concepts.map(item => Object.assign({}, item, { why: WHY[item.id] }))
  });
})(this);