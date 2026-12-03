/* Question Bank: SAP Clean Core & Best Practices */
(function (root) {
  'use strict';

  root.CC_BANKS = root.CC_BANKS || {};

  root.CC_BANKS.bestPractices = {
    id: 'bestPractices',
    concepts: [
      {
        id: 'bp01',
        scenario: 'bestPractices',
        domain: 'bestPractices',
        multi: false,
        t: {
          en: [
            "What does 'SAP Clean Core' mean in the context of Joule Studio generated applications?",
            "Extensions and customizations are built side-by-side with the core — no modification of SAP standard code, enabling seamless upgrades and cloud compliance.",
            "The core SAP code is cleaned of all customizations before each upgrade.",
            "Only SAP-standard functionality is allowed — no custom code at all.",
            "Clean core means removing all comments and formatting from generated code.",
            "Clean Core = side-by-side extensibility, no core modification, seamless upgrades, cloud-compliant — not core cleaning, not zero-customization."
          ],
          pt: [
            "O que significa 'SAP Clean Core' no contexto de aplicações geradas pelo Joule Studio?",
            "Extensões e customizações são construídas lado a lado com o core — sem modificação do código padrão da SAP, permitindo upgrades seamless e conformidade com cloud."
          ]
        }
      },
      {
        id: 'bp02',
        scenario: 'bestPractices',
        domain: 'bestPractices',
        multi: false,
        t: {
          en: [
            "How does Joule Studio ensure generated React/Next.js applications follow clean core principles?",
            "Generation templates embed clean core patterns: side-by-side extensions, proper API usage, no direct database access, standardized error handling — built into the generated code.",
            "Developers must manually refactor generated code to be clean core compliant.",
            "Clean core compliance is validated only at deployment time.",
            "Joule Studio generates ABAP code for clean core, not React/Next.js.",
            "Templates embed clean core patterns (side-by-side, proper APIs, no direct DB, standardized errors) — compliance at generation time, not post-generation refactoring."
          ],
          pt: [
            "Como o Joule Studio garante que aplicações React/Next.js geradas sigam princípios de clean core?",
            "Templates de geração incorporam padrões de clean core: extensões lado a lado, uso adequado de APIs, sem acesso direto a banco, tratamento padronizado de erros — incorporados no código gerado."
          ]
        }
      },
      {
        id: 'bp03',
        scenario: 'bestPractices',
        domain: 'bestPractices',
        multi: false,
        t: {
          en: [
            "What is the recommended approach for extending SAP S/4HANA functionality in a Joule Studio solution?",
            "Use side-by-side extensibility on SAP BTP — build extensions as separate apps/services that consume S/4HANA APIs, never modify S/4HANA core.",
            "Modify S/4HANA core code directly for maximum performance.",
            "Create custom tables in the S/4HANA database for extension data.",
            "Use only SAP-provided extension points with no custom logic.",
            "Side-by-side on BTP: extensions as separate apps consuming S/4HANA APIs — no core modification, clean core compliant."
          ],
          pt: [
            "Qual a abordagem recomendada para estender funcionalidade do SAP S/4HANA em uma solução Joule Studio?",
            "Use extensibilidade lado a lado no SAP BTP — construa extensões como apps/serviços separados que consomem APIs do S/4HANA, nunca modifique o core do S/4HANA."
          ]
        }
      },
      {
        id: 'bp04',
        scenario: 'bestPractices',
        domain: 'bestPractices',
        multi: false,
        t: {
          en: [
            "Why does Joule Studio generate solutions using standard Python, React, and Next.js instead of proprietary frameworks?",
            "No vendor lock-in — your team uses familiar frameworks, benefits from open-source ecosystem, and can run anywhere (CLI, any cloud, on-prem).",
            "Proprietary frameworks are more secure and performant.",
            "Standard frameworks are required by SAP licensing.",
            "It reduces the size of generated code.",
            "Standard frameworks = no vendor lock-in, familiar tools, open-source ecosystem, run anywhere — not proprietary, not licensing requirement."
          ],
          pt: [
            "Por que o Joule Studio gera soluções usando Python, React e Next.js padrão em vez de frameworks proprietários?",
            "Sem vendor lock-in — sua equipe usa frameworks familiares, beneficia-se do ecossistema open source, e roda em qualquer lugar (CLI, qualquer cloud, on-prem)."
          ]
        }
      },
      {
        id: 'bp05',
        scenario: 'bestPractices',
        domain: 'bestPractices',
        multi: false,
        t: {
          en: [
            "What is the significance of 'governance from the start' in Joule Studio?",
            "Security policies, identity, access, and audit trails are designed into the solution from the beginning — not bolted on after development.",
            "Governance is only applied after the solution is in production.",
            "Only IT can define governance rules; developers have no input.",
            "Governance means restricting what developers can build.",
            "Governance from start = policies/identity/access/audit designed in from day one — not post-production bolt-on, not IT-only, not restriction."
          ],
          pt: [
            "Qual a significância de 'governança desde o início' no Joule Studio?",
            "Políticas de segurança, identidade, acesso e trilhas de auditoria são projetadas na solução desde o começo — não adicionadas depois do desenvolvimento."
          ]
        }
      }
    ]
  };
})(this);