/* Question Bank: MCP Servers & Integration */
(function (root) {
  'use strict';

  root.CC_BANKS = root.CC_BANKS || {};

  root.CC_BANKS.mcpIntegration = {
    id: 'mcpIntegration',
    concepts: [
      {
        id: 'mcp01',
        scenario: 'mcp',
        domain: 'mcp',
        multi: false,
        t: {
          en: [
            "What is MCP (Model Context Protocol) and why is it significant for Joule Studio agents?",
            "MCP is an open protocol that extends agent reach beyond SAP — you're not limited to a pre-approved catalog and can connect to any MCP server for external data and tools.",
            "MCP is a proprietary SAP protocol for internal system communication only.",
            "MCP replaces the need for APIs and direct database connections.",
            "MCP is only used for authentication between SAP systems.",
            "MCP = open protocol (not SAP-proprietary), extends agents beyond SAP, no pre-approved catalog limitation, connects to any MCP server for external data/tools."
          ],
          pt: [
            "O que é MCP (Model Context Protocol) e por que é significativo para agentes do Joule Studio?",
            "MCP é um protocolo aberto que estende o alcance do agente além da SAP — você não fica limitado a um catálogo pré-aprovado e pode conectar a qualquer servidor MCP para dados e ferramentas externas.",
            "MCP é um protocolo proprietário da SAP para comunicação interna de sistemas apenas.",
            "MCP substitui a necessidade de APIs e conexões diretas de banco de dados.",
            "MCP é usado apenas para autenticação entre sistemas SAP.",
            "MCP = protocolo aberto (não proprietário SAP), estende agentes além da SAP, sem limitação de catálogo pré-aprovado, conecta a qualquer servidor MCP para dados/ferramentas externas."
          ]
        }
      },
      {
        id: 'mcp02',
        scenario: 'mcp',
        domain: 'mcp',
        multi: false,
        t: {
          en: [
            "How does the trade impact analyst agent use MCP servers in the tariff disruption scenario?",
            "It pulls active purchase orders from MCP servers to identify which ones are affected by new tariffs — extending data access beyond SAP S/4HANA.",
            "It uses MCP only for sending notifications to external systems.",
            "MCP servers replace the SAP S/4HANA connection entirely.",
            "The agent doesn't use MCP — it only queries SAP S/4HANA directly.",
            "Agent uses MCP to pull active POs from external sources, identifying tariff-affected orders — extends reach beyond S/4HANA to any MCP-accessible data."
          ],
          pt: [
            "Como o agente analista de impacto comercial usa servidores MCP no cenário de disrupção tarifária?",
            "Ele puxa ordens de compra ativas de servidores MCP para identificar quais são afetadas pelas novas tarifas — estendendo acesso a dados além do SAP S/4HANA.",
            "Ele usa MCP apenas para enviar notificações a sistemas externos.",
            "Servidores MCP substituem completamente a conexão com SAP S/4HANA.",
            "O agente não usa MCP — apenas consulta o SAP S/4HANA diretamente.",
            "Agente usa MCP para buscar OCs ativas de fontes externas, identificar OCs afetadas por tarifas — estende alcance além do S/4HANA para qualquer dado acessível via MCP."
          ]
        }
      },
      {
        id: 'mcp03',
        scenario: 'mcp',
        domain: 'mcp',
        multi: false,
        t: {
          en: [
            "What is the key advantage of MCP being an open protocol for Joule Studio users?",
            "You can build custom integrations with any system that exposes an MCP server — not locked into SAP's pre-approved catalog or specific vendor tools.",
            "It makes all integrations free of cost.",
            "It eliminates the need for any security review of integrations.",
            "It only works with SAP-approved partners.",
            "Open protocol = build custom integrations with any MCP-exposed system, no vendor lock-in, no pre-approved catalog limitation."
          ],
          pt: [
            "Qual a vantagem-chave do MCP ser um protocolo aberto para usuários do Joule Studio?",
            "Você pode construir integrações customizadas com qualquer sistema que exponha um servidor MCP — sem vendor lock-in, sem limitação de catálogo pré-aprovado da SAP.",
            "Torna todas as integrações gratuitas.",
            "Elimina a necessidade de revisão de segurança de integrações.",
            "Funciona apenas com parceiros aprovados pela SAP.",
            "Protocolo aberto = construa integrações customizadas com qualquer sistema que exponha MCP, sem vendor lock-in, sem limitação de catálogo pré-aprovado."
          ]
        }
      },
      {
        id: 'mcp04',
        scenario: 'mcp',
        domain: 'mcp',
        multi: false,
        t: {
          en: [
            "How do MCP servers complement the agent's connection to SAP S/4HANA?",
            "S/4HANA provides core ERP data (POs, suppliers, products); MCP servers extend reach to external data sources (market data, regulatory feeds, third-party APIs) — together giving the agent a complete picture.",
            "MCP servers replace S/4HANA for all data needs.",
            "MCP servers are only for non-production testing.",
            "S/4HANA and MCP servers cannot be used together in the same agent.",
            "S/4HANA = core ERP data; MCP = external data (market, regulatory, 3rd-party APIs); combined = complete picture for agent reasoning."
          ],
          pt: [
            "Como os servidores MCP complementam a conexão do agente com SAP S/4HANA?",
            "S/4HANA fornece dados core de ERP (OCs, fornecedores, produtos); servidores MCP estendem alcance a fontes externas (dados de mercado, feeds regulatórios, APIs de terceiros) — juntos dão imagem completa ao agente.",
            "Servidores MCP substituem S/4HANA para todas as necessidades de dados.",
            "Servidores MCP são apenas para testes fora de produção.",
            "S/4HANA e servidores MCP não podem ser usados juntos no mesmo agente.",
            "S/4HANA = dados core ERP; MCP = dados externos (mercado, regulatório, APIs 3rd-party); combinados = imagem completa para raciocínio do agente."
          ]
        }
      },
      {
        id: 'mcp05',
        scenario: 'mcp',
        domain: 'mcp',
        multi: false,
        t: {
          en: [
            "What role does the LLM play when an agent uses MCP servers?",
            "The LLM handles planning and reasoning — it decides when to call MCP servers, which tools to invoke, and how to incorporate the returned data into its analysis.",
            "The LLM only formats the MCP server responses for display.",
            "MCP server calls are hardcoded and the LLM has no control over them.",
            "The LLM is bypassed entirely when MCP servers are used.",
            "LLM = planner/reasoner: decides when to call MCP tools, which to invoke, how to use returned data — not hardcoded, not bypassed."
          ],
          pt: [
            "Qual o papel do LLM quando um agente usa servidores MCP?",
            "O LLM cuida do planejamento e raciocínio — decide quando chamar servidores MCP, quais ferramentas invocar, e como incorporar os dados retornados em sua análise.",
            "O LLM apenas formata respostas de servidores MCP para exibição.",
            "Chamadas a servidores MCP são fixadas e o LLM não tem controle sobre elas.",
            "O LLM é completamente bypassado quando servidores MCP são usados.",
            "LLM = planejador/raciocinador: decide quando chamar ferramentas MCP, quais invocar, como usar dados retornados — não fixado, não bypassado."
          ]
        }
      },
      {
        id: 'mcp06',
        scenario: 'mcp',
        domain: 'mcp',
        multi: false,
        t: {
          en: [
            "Why is MCP described as 'not limited to a pre-approved catalog' in Joule Studio?",
            "Because MCP is an open standard — anyone can build an MCP server, and Joule Studio agents can connect to any compliant server without SAP's approval.",
            "Because SAP approves all MCP servers automatically.",
            "Because there is no catalog — MCP servers are discovered automatically.",
            "Because pre-approved catalogs are only for non-MCP integrations.",
            "Open standard = anyone builds MCP servers, Joule agents connect to any compliant server without SAP gatekeeping — unlike closed partner catalogs."
          ],
          pt: [
            "Por que o MCP é descrito como 'não limitado a um catálogo pré-aprovado' no Joule Studio?",
            "Porque MCP é um padrão aberto — qualquer um pode construir um servidor MCP, e agentes do Joule Studio conectam a qualquer servidor compatível sem aprovação da SAP.",
            "Porque a SAP aprova todos os servidores MCP automaticamente.",
            "Porque não existe catálogo — servidores MCP são descobertos automaticamente.",
            "Porque catálogos pré-aprovados são apenas para integrações não-MCP.",
            "Padrão aberto = qualquer um constrói servidores MCP, agentes Joule conectam a qualquer servidor compatível sem gatekeeping da SAP — diferente de catálogos de parceiros fechados."
          ]
        }
      },
      {
        id: 'mcp07',
        scenario: 'mcp',
        domain: 'mcp',
        multi: false,
        t: {
          en: [
            "In the tariff disruption demo, what specific external data did the MCP server provide?",
            "Active purchase orders to identify which ones are affected by new tariffs — data that may reside outside S/4HANA in procurement networks or supplier portals.",
            "Historical tariff rates from government databases only.",
            "Currency exchange rates for international transactions.",
            "Weather data for supply chain routing.",
            "Demo: MCP pulled active POs from external sources (procurement networks, supplier portals) to identify tariff-affected orders — complementing S/4HANA data."
          ],
          pt: [
            "Na demo de disrupção tarifária, que dado externo específico o servidor MCP forneceu?",
            "Ordens de compra ativas para identificar quais são afetadas pelas novas tarifas — dados que podem residir fora do S/4HANA em redes de compras ou portais de fornecedores.",
            "Taxas tarifárias históricas de bancos de dados governamentais apenas.",
            "Taxas de câmbio para transações internacionais.",
            "Dados meteorológicos para roteamento de cadeia de suprimentos.",
            "Demo: MCP puxou OCs ativas de fontes externas (redes de compras, portais de fornecedores) para identificar OCs afetadas por tarifas — complementando dados do S/4HANA."
          ]
        }
      },
      {
        id: 'mcp08',
        scenario: 'mcp',
        domain: 'mcp',
        multi: false,
        t: {
          en: [
            "How does MCP integration affect the development workflow in Joule Studio?",
            "Developers define MCP server connections in the agent specification; Joule generates the integration code; at runtime the LLM autonomously calls MCP tools as needed — no manual API coding required.",
            "Developers must manually write all MCP client code for each server.",
            "MCP integration is only configured at deployment time, not design time.",
            "MCP servers require a separate development environment outside Joule Studio.",
            "Design-time: define MCP connections in spec → Joule generates integration code → Runtime: LLM autonomously calls MCP tools — no manual API coding."
          ],
          pt: [
            "Como a integração MCP afeta o fluxo de desenvolvimento no Joule Studio?",
            "Desenvolvedores definem conexões de servidores MCP na especificação do agente; o Joule gera o código de integração; em runtime o LLM chama ferramentas MCP autonomamente conforme necessário — sem codificação manual de API.",
            "Desenvolvedores precisam escrever manualmente todo o código cliente MCP para cada servidor.",
            "A integração MCP só é configurada no momento da implantação, não em design time.",
            "Servidores MCP exigem um ambiente de desenvolvimento separado, fora do Joule Studio.",
            "Design time: definir conexões MCP na especificação → o Joule gera o código de integração → Runtime: o LLM chama ferramentas MCP autonomamente — sem codificação manual de API."
          ]
        }
      }
    ]
  };

  /** Why each wrong option is wrong, by original option index (empty string = correct option). */
  const WHY = {
    mcp01: {
      pt: ["","O MCP é aberto e serve justamente para alcançar sistemas além da SAP.","O MCP padroniza o acesso a ferramentas, mas muitas vezes usa APIs por trás; não as elimina.","O MCP expõe ferramentas e dados ao agente; não é um mecanismo de autenticação."],
      en: ["","MCP is open and exists precisely to reach systems beyond SAP.","MCP standardizes tool access but often uses APIs underneath; it does not eliminate them.","MCP exposes tools and data to the agent; it is not an authentication mechanism."]
    },
    mcp02: {
      pt: ["","No cenário, o MCP é usado para obter ordens de compra, e não para notificar.","O MCP complementa a conexão com o S/4HANA, que continua em uso.","O agente usa as duas fontes: S/4HANA e servidores MCP."],
      en: ["","In this scenario MCP is used to obtain purchase orders, not to send notifications.","MCP complements the S/4HANA connection, which stays in use.","The agent uses both sources: S/4HANA and MCP servers."]
    },
    mcp03: {
      pt: ["","Protocolo aberto não significa custo zero: servidores e serviços podem ser pagos.","Integrações abertas continuam exigindo revisão de segurança.","A abertura permite conectar qualquer sistema compatível, não só parceiros aprovados."],
      en: ["","An open protocol does not mean zero cost: servers and services may be paid.","Open integrations still need a security review.","Openness lets you connect any compatible system, not just approved partners."]
    },
    mcp04: {
      pt: ["","O S/4HANA segue como fonte dos dados centrais de ERP.","Servidores MCP são usados também em produção.","O ganho vem justamente de combinar as duas fontes no mesmo agente."],
      en: ["","S/4HANA remains the source of core ERP data.","MCP servers are used in production too.","The benefit comes precisely from combining both sources in one agent."]
    },
    mcp05: {
      pt: ["","O LLM decide e interpreta; formatar a saída é só uma parte menor.","As chamadas são decididas pelo LLM em runtime, e não fixadas.","O LLM continua no comando: é ele que aciona as ferramentas MCP."],
      en: ["","The LLM decides and interprets; formatting output is only a minor part.","The LLM decides the calls at runtime; they are not hard-coded.","The LLM stays in charge: it is what triggers the MCP tools."]
    },
    mcp06: {
      pt: ["","Não há aprovação automática da SAP; ela simplesmente não é um pré-requisito do protocolo.","A frase fala de não haver limitação a um catálogo, não de descoberta automática; a conexão é definida por você.","A frase descreve a abertura do MCP, e não uma regra sobre outros tipos de integração."],
      en: ["","SAP does not approve automatically; its approval is simply not a protocol prerequisite.","The phrase is about not being limited to a catalog, not automatic discovery; you define the connection.","The phrase describes MCP's openness, not a rule about other integration types."]
    },
    mcp07: {
      pt: ["","Na demo, o MCP trouxe ordens de compra, e não o histórico de tarifas.","Câmbio não foi o dado obtido via MCP na demo.","Dados meteorológicos não fazem parte do cenário tarifário mostrado."],
      en: ["","In the demo MCP supplied purchase orders, not tariff history.","Exchange rates were not the data obtained through MCP in the demo.","Weather data is not part of the tariff scenario shown."]
    },
    mcp08: {
      pt: ["","O Joule gera o código de integração a partir da especificação.","As conexões são definidas em design time, na especificação do agente.","Tudo é definido no próprio Joule Studio, sem ambiente à parte."],
      en: ["","Joule generates the integration code from the specification.","Connections are defined at design time, in the agent specification.","Everything is defined within Joule Studio, with no separate environment."]
    }
  };

  const bank = root.CC_BANKS.mcpIntegration;
  root.CC_BANKS.mcpIntegration = Object.assign({}, bank, {
    concepts: bank.concepts.map(item => Object.assign({}, item, { why: WHY[item.id] }))
  });
})(this);