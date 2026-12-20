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
})(this);