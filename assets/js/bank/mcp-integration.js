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
            "An open protocol that extends agent reach beyond SAP — you aren't limited to a pre-approved catalog and can connect any MCP server for data and tools.",
            "An SAP-defined protocol for agent-to-agent communication that lets Joule agents delegate tasks to agents from other vendors through a certified catalog.",
            "A protocol that replaces OData and REST APIs in S/4HANA, so agents read and write ERP data through MCP instead of calling the services directly.",
            "The authentication layer of SAP BTP that issues tokens to agents, so each call to SAP and non-SAP systems is checked against Identity Services.",
            "MCP = open protocol (not SAP-proprietary), extends agents beyond SAP, no pre-approved catalog limitation, connects to any MCP server for external data/tools."
          ],
          pt: [
            "O que é MCP (Model Context Protocol) e por que é significativo para agentes do Joule Studio?",
            "Um protocolo aberto que estende o alcance do agente além da SAP — você não fica limitado a um catálogo pré-aprovado e pode conectar qualquer servidor MCP.",
            "Um protocolo definido pela SAP para comunicação entre agentes, que permite aos agentes Joule delegar tarefas a agentes de outros fornecedores via catálogo certificado.",
            "Um protocolo que substitui as APIs OData e REST do S/4HANA, de modo que os agentes leem e gravam dados do ERP via MCP em vez de chamar os serviços.",
            "A camada de autenticação da SAP BTP que emite tokens aos agentes, para que cada chamada a sistemas SAP e não SAP seja verificada no Identity Services.",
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
            "It pulls active purchase orders from MCP servers to identify which ones are affected by new tariffs, extending data access beyond SAP S/4HANA.",
            "It uses MCP servers to publish margin-impact results to external procurement portals, while purchase order data is read from S/4HANA alone.",
            "It routes every S/4HANA query through an MCP server, which takes over the direct ERP connection and holds the purchase order and supplier data.",
            "It queries MCP servers for the current tariff rates published by customs authorities, then reads the affected purchase orders from S/4HANA.",
            "Agent uses MCP to pull active POs from external sources, identifying tariff-affected orders — extends reach beyond S/4HANA to any MCP-accessible data; MCP is not used for tariff rates, publishing results, or replacing the ERP connection."
          ],
          pt: [
            "Como o agente analista de impacto comercial usa servidores MCP no cenário de disrupção tarifária?",
            "Ele busca ordens de compra ativas em servidores MCP para identificar quais são afetadas pelas novas tarifas, estendendo o acesso a dados além do SAP S/4HANA.",
            "Ele usa servidores MCP para publicar os resultados de impacto na margem em portais de compras externos, enquanto as ordens de compra são lidas do próprio S/4HANA.",
            "Ele encaminha todas as consultas ao S/4HANA por um servidor MCP, que assume a conexão direta com o ERP e guarda os dados de OCs e fornecedores.",
            "Ele consulta servidores MCP para obter as alíquotas tarifárias publicadas pelas alfândegas e depois lê as ordens de compra afetadas no S/4HANA.",
            "Agente usa MCP para buscar OCs ativas de fontes externas e identificar OCs afetadas por tarifas — estende o alcance além do S/4HANA para qualquer dado acessível via MCP; o MCP não serve para alíquotas, publicação de resultados ou substituição da conexão com o ERP."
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
            "You can build custom integrations with any system exposing an MCP server — not locked into SAP's pre-approved catalog or specific vendor tools.",
            "MCP connections carry no extra license cost on SAP BTP, so integrations with external systems do not consume Integration Suite message credits.",
            "Because the protocol is open, MCP servers are trusted by default and bypass the security policies the runtime enforces on other tool calls.",
            "Any MCP server listed in the SAP partner catalog can be added to an agent, while servers outside that list must first be certified by SAP.",
            "Open protocol = build custom integrations with any MCP-exposed system, no vendor lock-in, no pre-approved catalog limitation."
          ],
          pt: [
            "Qual a vantagem-chave do MCP ser um protocolo aberto para usuários do Joule Studio?",
            "Você pode criar integrações customizadas com qualquer sistema que exponha um servidor MCP — sem ficar preso ao catálogo pré-aprovado da SAP ou a fornecedores.",
            "Conexões MCP não têm custo extra de licença na SAP BTP, então integrações com sistemas externos não consomem créditos de mensagens do Integration Suite.",
            "Por ser um protocolo aberto, servidores MCP são confiáveis por padrão e ignoram as políticas de segurança que o runtime aplica às outras chamadas de ferramentas.",
            "Qualquer servidor MCP listado no catálogo de parceiros SAP pode ser adicionado a um agente, enquanto servidores fora dessa lista precisam de certificação da SAP.",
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
            "S/4HANA provides core ERP data (POs, suppliers, products); MCP servers add external sources such as market data, regulatory feeds and third-party APIs.",
            "MCP servers cache S/4HANA purchase orders and supplier data, so the agent reads ERP data through MCP and avoids calling S/4HANA at runtime.",
            "S/4HANA serves production data while MCP servers provide mock data for preview and testing, and those servers are switched off once the agent is deployed to production.",
            "An agent connects to either S/4HANA or MCP servers; combining both requires splitting the logic into two agents linked through an N8n workflow.",
            "S/4HANA = core ERP data; MCP = external data (market, regulatory, 3rd-party APIs); combined = complete picture for agent reasoning."
          ],
          pt: [
            "Como os servidores MCP complementam a conexão do agente com SAP S/4HANA?",
            "O S/4HANA fornece os dados de ERP (OCs, fornecedores, produtos); servidores MCP somam fontes externas como dados de mercado, feeds regulatórios e APIs de terceiros.",
            "Servidores MCP armazenam em cache as OCs e os dados de fornecedores do S/4HANA, de modo que o agente lê o ERP via MCP e evita chamar o S/4HANA diretamente em runtime.",
            "O S/4HANA fornece dados de produção e os servidores MCP fornecem dados simulados para prévia e testes, sendo desligados quando o agente vai para deploy.",
            "Um agente conecta ao S/4HANA ou a servidores MCP; combinar os dois exige dividir a lógica em dois agentes ligados por um workflow N8n.",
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
            "The LLM plans and reasons — it decides when to call MCP servers, which tools to invoke, and how to use the returned data in its analysis.",
            "The LLM formats MCP responses for the user, while a rules engine in the runtime decides which MCP tools to call based on the incoming event type.",
            "MCP calls follow a fixed sequence defined in the specification, and the LLM summarizes the results once every configured server has responded.",
            "The MCP server hosts its own model that reasons over the request, so the agent's LLM is bypassed for tool selection and data interpretation.",
            "LLM = planner/reasoner: decides when to call MCP tools, which to invoke, how to use returned data — not hardcoded, not bypassed."
          ],
          pt: [
            "Qual o papel do LLM quando um agente usa servidores MCP?",
            "O LLM planeja e raciocina — decide quando chamar servidores MCP, quais ferramentas invocar e como usar os dados retornados em sua análise.",
            "O LLM formata as respostas MCP para o usuário, enquanto um motor de regras no runtime decide quais ferramentas MCP chamar conforme o tipo de evento recebido.",
            "As chamadas MCP seguem uma sequência fixa definida na especificação, e o LLM resume os resultados depois que todos os servidores configurados respondem.",
            "O servidor MCP hospeda seu próprio modelo que raciocina sobre a solicitação, e assim o LLM do agente é contornado na escolha de ferramentas e na interpretação.",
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
            "MCP is an open standard — anyone can build an MCP server, and Joule Studio agents can connect to any compliant server without SAP's approval.",
            "SAP reviews MCP servers automatically when they are registered in AI Agent Hub, so a listing in the SAP partner catalog is not required for agents.",
            "There is no catalog because agents discover MCP servers at runtime by scanning the network and then select tools based on their descriptions.",
            "Pre-approved catalogs apply to SAP Integration Suite adapters, and MCP servers inherit that approval because they run on top of Integration Suite.",
            "Open standard = anyone builds MCP servers, Joule agents connect to any compliant server without SAP gatekeeping — unlike closed partner catalogs."
          ],
          pt: [
            "Por que o MCP é descrito como 'não limitado a um catálogo pré-aprovado' no Joule Studio?",
            "MCP é um padrão aberto — qualquer um pode construir um servidor MCP, e agentes do Joule Studio conectam a qualquer servidor compatível sem aprovação da SAP.",
            "A SAP revisa servidores MCP automaticamente quando são registrados no AI Agent Hub, então a listagem no catálogo de parceiros SAP não é exigida para agentes.",
            "Não há catálogo porque os agentes descobrem servidores MCP em runtime varrendo a rede e depois escolhem ferramentas com base nas suas descrições.",
            "Catálogos pré-aprovados valem para adaptadores do SAP Integration Suite, e os servidores MCP herdam essa aprovação por rodarem sobre o Integration Suite.",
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
            "Active purchase orders, to identify which are affected by new tariffs — data that may live outside S/4HANA in procurement networks or supplier portals.",
            "Updated tariff schedules from government trade databases, which the agent matched against the customs classification codes of each product stored in S/4HANA.",
            "Currency exchange rates from a market data provider, used to convert supplier prices before calculating the margin impact for each product.",
            "Alternative supplier offers from SAP Business Network, used to propose replacement sourcing for products affected by the new tariffs.",
            "Demo: MCP pulled active POs from external sources (procurement networks, supplier portals) to identify tariff-affected orders — complementing S/4HANA data."
          ],
          pt: [
            "Na demo de disrupção tarifária, que dado externo específico o servidor MCP forneceu?",
            "Ordens de compra ativas, para identificar as afetadas pelas novas tarifas — dados que podem estar fora do S/4HANA, em redes de compras ou portais de fornecedores.",
            "Tabelas tarifárias atualizadas de bases governamentais de comércio, que o agente cruzou com os códigos de classificação aduaneira de cada produto guardados no S/4HANA.",
            "Taxas de câmbio de um provedor de dados de mercado, usadas para converter preços de fornecedores antes de calcular o impacto na margem de cada produto.",
            "Ofertas de fornecedores alternativos da SAP Business Network, usadas para propor novas fontes de suprimento para produtos afetados pelas tarifas.",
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
            "You define MCP connections in the agent specification, Joule generates the integration code, and at runtime the LLM calls MCP tools as needed.",
            "Joule generates the agent logic, while developers write an MCP client per server in Python and register it in the specification before preview.",
            "MCP connections are added at deployment in the runtime configuration, so the specification and generated code stay independent of external tools.",
            "MCP servers are configured in SAP Integration Suite as iFlows, and Joule Studio imports them as fixed API calls executed in a predefined order.",
            "Design-time: define MCP connections in spec → Joule generates integration code → Runtime: LLM autonomously calls MCP tools — no manual API coding."
          ],
          pt: [
            "Como a integração MCP afeta o fluxo de desenvolvimento no Joule Studio?",
            "Você define as conexões MCP na especificação do agente, o Joule gera o código de integração e, em runtime, o LLM chama as ferramentas MCP conforme necessário.",
            "O Joule gera a lógica do agente, enquanto os desenvolvedores escrevem um cliente MCP em Python para cada servidor e o registram na especificação antes da prévia.",
            "As conexões MCP são adicionadas no deploy, na configuração do runtime, de modo que a especificação e o código gerado ficam independentes das ferramentas externas.",
            "Servidores MCP são configurados no SAP Integration Suite como iFlows, e o Joule Studio os importa como chamadas de API fixas executadas em ordem predefinida.",
            "Design time: definir conexões MCP na especificação → o Joule gera o código de integração → Runtime: o LLM chama ferramentas MCP autonomamente — sem codificação manual de API."
          ]
        }
      }
    ]
  };

  // Why each wrong option is wrong, by original option index (empty = correct option).
  const WHY = {
    mcp01: {
      pt: ["","O MCP é aberto, não da SAP, e liga agentes a ferramentas; a comunicação entre agentes é o A2A.","O MCP não substitui OData e REST: ele acrescenta alcance, e as APIs do S/4HANA continuam em uso.","O MCP não é uma camada de autenticação; identidade e tokens ficam com os serviços de identidade."],
      en: ["","MCP is open, not SAP's, and links agents to tools; communication between agents is A2A.","MCP does not replace OData and REST: it adds reach, and the S/4HANA APIs stay in use.","MCP is not an authentication layer; identity and tokens belong to the identity services."]
    },
    mcp02: {
      pt: ["","O MCP foi usado para buscar ordens de compra, e não para publicar resultados em portais externos.","A conexão direta com o S/4HANA continua existindo; o MCP soma fontes em vez de intermediar o ERP.","O MCP trouxe ordens de compra ativas, e não as alíquotas publicadas pelas alfândegas."],
      en: ["","MCP was used to fetch purchase orders, not to publish results to external portals.","The direct S/4HANA connection remains; MCP adds sources instead of standing between the agent and the ERP.","MCP brought in active purchase orders, not the rates published by customs authorities."]
    },
    mcp03: {
      pt: ["","O benefício é a liberdade de integração, e não uma economia de licença ou de créditos.","Aberto não quer dizer confiável por padrão: as políticas do runtime valem também para chamadas MCP.","Não é preciso estar em catálogo nem ter certificação da SAP; qualquer servidor compatível serve."],
      en: ["","The benefit is freedom of integration, not savings on licences or credits.","Open does not mean trusted by default: runtime policies also apply to MCP calls.","No catalog listing or SAP certification is needed; any compatible server works."]
    },
    mcp04: {
      pt: ["","O agente lê o ERP direto no S/4HANA; o papel do MCP é somar dados externos, não fazer cache.","Servidores MCP fornecem dados reais em produção, e não apenas dados simulados para testes.","O mesmo agente pode usar as duas fontes ao mesmo tempo; não é preciso dividi-lo em dois."],
      en: ["","The agent reads the ERP directly in S/4HANA; MCP's role is adding external data, not caching.","MCP servers provide real data in production, not just simulated data for tests.","The same agent can use both sources at once; there is no need to split it into two."]
    },
    mcp05: {
      pt: ["","Quem escolhe as ferramentas é o LLM, e não um motor de regras que reage ao tipo de evento.","A sequência não é fixa: o LLM decide quando e quais ferramentas chamar conforme o caso.","O servidor MCP só expõe ferramentas; o raciocínio continua com o LLM do agente."],
      en: ["","The LLM chooses the tools, not a rules engine reacting to the event type.","The sequence is not fixed: the LLM decides when and which tools to call for each case.","The MCP server only exposes tools; the reasoning stays with the agent's LLM."]
    },
    mcp06: {
      pt: ["","Não há revisão automática da SAP como condição; o padrão aberto permite conectar qualquer servidor compatível.","Os agentes não varrem a rede atrás de servidores; as conexões são definidas na especificação.","O MCP não roda sobre o Integration Suite nem herda aprovação dele; é um padrão aberto independente."],
      en: ["","There is no automatic SAP review as a condition; the open standard lets you connect any compatible server.","Agents do not scan the network for servers; the connections are defined in the specification.","MCP does not run on Integration Suite or inherit its approval; it is an independent open standard."]
    },
    mcp07: {
      pt: ["","Os dados buscados via MCP eram ordens de compra ativas, e não tabelas tarifárias do governo.","A demo não usou o MCP para câmbio; o objetivo era achar as ordens de compra afetadas.","A demo buscou ordens já ativas para medir o impacto, e não ofertas de novos fornecedores."],
      en: ["","The data fetched through MCP was active purchase orders, not government tariff tables.","The demo did not use MCP for exchange rates; the goal was to find the affected purchase orders.","The demo fetched already active orders to measure impact, not offers from new suppliers."]
    },
    mcp08: {
      pt: ["","O Joule gera também o código de integração MCP; não é preciso escrever um cliente para cada servidor.","As conexões são definidas na especificação, em design time, e não acrescentadas no deploy.","As ferramentas MCP são chamadas pelo LLM conforme a necessidade, e não como iFlows em ordem fixa."],
      en: ["","Joule also generates the MCP integration code; you do not have to write a client for each server.","Connections are defined in the specification at design time, not added at deployment.","The LLM calls MCP tools as needed, not as iFlows in a fixed order."]
    }
  };

  const bank = root.CC_BANKS.mcpIntegration;
  root.CC_BANKS.mcpIntegration = Object.assign({}, bank, {
    concepts: bank.concepts.map(item => Object.assign({}, item, { why: WHY[item.id] }))
  });
})(this);