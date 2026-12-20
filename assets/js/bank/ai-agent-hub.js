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
            "A single place for IT to govern every agent at scale — giving developers focus on building while IT manages agents, models, and MCP servers as deployed/managed assets with full lifecycle tracking.",
            "A marketplace for buying pre-built AI agents from SAP partners.",
            "A monitoring dashboard only for tracking agent performance metrics.",
            "A tool for business users to create agents without IT involvement.",
            "AI Agent Hub = centralized governance for all agents at scale: IT manages agents/models/MCP servers as assets with lifecycle (definition → decommission), developers focus on building."
          ],
          pt: [
            "O que é o AI Agent Hub no Joule Studio e qual problema ele resolve?",
            "Um único lugar para a TI governar todos os agentes em escala — dando foco aos desenvolvedores para construir enquanto a TI gerencia agentes, modelos e servidores MCP como ativos implantados/gerenciados com rastreamento de ciclo de vida completo.",
            "Um marketplace para comprar agentes de IA pré-construídos de parceiros SAP.",
            "Um dashboard de monitoramento apenas para rastrear métricas de performance de agentes.",
            "Uma ferramenta para usuários de negócio criarem agentes sem envolvimento da TI.",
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
            "From definition to decommission — full governance lifecycle tracking for agents, models, and MCP servers as deployed or managed assets.",
            "Only development and production stages.",
            "Only runtime performance metrics.",
            "Only security scanning results.",
            "Full lifecycle: definition → deployment → management → decommission — tracked for agents, models, and MCP servers as assets."
          ],
          pt: [
            "Quais estágios de ciclo de vida o AI Agent Hub rastreia para cada agente?",
            "Da definição à descomissão — rastreamento de governança de ciclo de vida completo para agentes, modelos e servidores MCP como ativos implantados ou gerenciados.",
            "Apenas estágios de desenvolvimento e produção.",
            "Apenas métricas de performance em runtime.",
            "Apenas resultados de varredura de segurança.",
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
            "IT handles governance (identity, access, audit, policies) centrally via the Hub — developers don't need to implement governance in each agent, they just build.",
            "Developers must implement all governance logic in every agent they build.",
            "The Hub automatically writes agent code for developers.",
            "Governance is optional and can be skipped for faster delivery.",
            "Hub centralizes governance (identity, access, audit, policies) — developers build agents without embedding governance logic in each one."
          ],
          pt: [
            "Como o AI Agent Hub permite que desenvolvedores foquem em construir?",
            "A TI lida com governança (identidade, acesso, auditoria, políticas) centralmente via Hub — devs não precisam implementar governança em cada agente, apenas constroem.",
            "Desenvolvedores devem implementar toda lógica de governança em cada agente que constroem.",
            "O Hub escreve automaticamente código de agente para desenvolvedores.",
            "Governança é opcional e pode ser pulada para entrega mais rápida.",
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
            "All your agents, models, and MCP servers — visible as deployed or managed assets with governance lifecycle tracking.",
            "Only agents created in Joule Studio.",
            "Only third-party agents purchased from the marketplace.",
            "Only models, not agents or MCP servers.",
            "Agents + Models + MCP servers — all visible as deployed/managed assets with full lifecycle tracking in one place."
          ],
          pt: [
            "Quais tipos de ativos são visíveis e gerenciáveis no AI Agent Hub?",
            "Todos os seus agentes, modelos e servidores MCP — visíveis como ativos implantados ou gerenciados com rastreamento de ciclo de vida de governança.",
            "Apenas agentes criados no Joule Studio.",
            "Apenas agentes de terceiros comprados no marketplace.",
            "Apenas modelos, não agentes ou servidores MCP.",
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
            "Connect to AI Agent Hub from Joule Studio — giving IT a single place to govern every agent at scale while developers build in Joule Studio.",
            "The Hub is a separate product with no integration to Joule Studio.",
            "Agents must be exported from Joule Studio and manually imported to the Hub.",
            "The Hub replaces Joule Studio entirely.",
            "Direct connection: from Joule Studio → AI Agent Hub — IT governs at scale, developers build in Studio, seamless integration."
          ],
          pt: [
            "Como o AI Agent Hub se conecta ao Joule Studio?",
            "Conecte ao AI Agent Hub a partir do Joule Studio — dando à TI um único lugar para governar todos os agentes em escala enquanto desenvolvedores constroem no Joule Studio.",
            "O Hub é um produto separado, sem integração com o Joule Studio.",
            "Os agentes precisam ser exportados do Joule Studio e importados manualmente no Hub.",
            "O Hub substitui totalmente o Joule Studio.",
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
            "Identity, access, audit trails, security policies enforced on every request, built into the execution path — centralized policy management for all agents.",
            "Only basic logging of agent activity.",
            "Governance only for SAP-built agents, not custom ones.",
            "No governance — it's just a catalog.",
            "Enterprise governance: identity/access/audit trails, security policies on every request, built into execution path, centralized policy management — not just logging."
          ],
          pt: [
            "Quais capacidades de governança o AI Agent Hub fornece para conformidade empresarial?",
            "Identidade, acesso, trilhas de auditoria, políticas de segurança aplicadas em cada requisição, incorporadas no caminho de execução — gerenciamento centralizado de políticas para todos os agentes.",
            "Apenas log básico de atividade de agentes.",
            "Governança apenas para agentes construídos pela SAP, não customizados.",
            "Sem governança — é apenas um catálogo.",
            "Governança enterprise: identidade/acesso/auditoria, políticas de segurança em cada requisição, no caminho de execução, gerenciamento centralizado de políticas — não apenas logging."
          ]
        }
      }
    ]
  };

  /** Why each wrong option is wrong, by original option index (empty string = correct option). */
  const WHY = {
    hub01: {
      pt: ["","O Hub governa agentes; não é uma loja para comprá-los.","O monitoramento é só uma parte; o Hub cobre também aprovação, responsáveis e ciclo de vida.","O Hub não serve para construir agentes, e a TI tem papel central nele."],
      en: ["","The Hub governs agents; it is not a store for buying them.","Monitoring is only one part; the Hub also covers approval, ownership and lifecycle.","The Hub is not for building agents, and IT plays a central role in it."]
    },
    hub02: {
      pt: ["","O rastreamento começa na definição e vai até a descomissão, passando por mais do que dois estágios.","Métricas de runtime são um dos dados, mas não representam o ciclo de vida inteiro.","Segurança é um aspecto da governança, não um ciclo de vida completo."],
      en: ["","Tracking starts at definition and ends at decommissioning, covering more than two stages.","Runtime metrics are one input, but they are not the whole lifecycle.","Security is one aspect of governance, not a complete lifecycle."]
    },
    hub03: {
      pt: ["","É o oposto: a governança centralizada evita repetir essa lógica em cada agente.","Gerar código é papel do Joule Studio; o Hub cuida da governança.","A governança não é pulada; ela é assumida de forma central pela TI."],
      en: ["","It is the opposite: central governance avoids repeating that logic in every agent.","Generating code is the role of Joule Studio; the Hub handles governance.","Governance is not skipped; IT takes care of it centrally."]
    },
    hub04: {
      pt: ["","Agentes criados fora do Joule Studio também podem ser governados.","O Hub cobre também agentes próprios e da SAP, além de modelos e servidores MCP.","Modelos são só um dos três tipos; agentes e servidores MCP também entram."],
      en: ["","Agents built outside Joule Studio can also be governed.","The Hub also covers your own and SAP agents, plus models and MCP servers.","Models are only one of three types; agents and MCP servers are included too."]
    },
    hub05: {
      pt: ["","Há conexão direta entre os dois: o Studio constrói e o Hub governa.","A conexão é feita a partir do Joule Studio, sem exportar e importar à mão.","Os papéis são complementares: o Hub não constrói soluções."],
      en: ["","The two connect directly: the Studio builds and the Hub governs.","You connect from within Joule Studio, with no manual export and import.","Their roles are complementary: the Hub does not build solutions."]
    },
    hub06: {
      pt: ["","Logs são só uma parte; há também identidade, acesso e políticas aplicadas a cada requisição.","Agentes customizados também são governados, não só os da SAP.","Um catálogo apenas lista; o Hub aplica políticas e controla o ciclo de vida."],
      en: ["","Logs are only one part; identity, access and per-request policies are included too.","Custom agents are governed as well, not only SAP ones.","A catalog only lists; the Hub enforces policies and controls the lifecycle."]
    }
  };

  const bank = root.CC_BANKS.aiAgentHub;
  root.CC_BANKS.aiAgentHub = Object.assign({}, bank, {
    concepts: bank.concepts.map(item => Object.assign({}, item, { why: WHY[item.id] }))
  });
})(this);