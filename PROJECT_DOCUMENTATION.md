# Documentação Completa do Projeto SAP C_JSD Simulator

## Visão Geral do Projeto

Este documento registra todo o desenvolvimento do **SAP C_JSD (Joule Studio Developer) Certification Simulator** — um simulador de exame completo e bilíngue (PT/EN) construído com arquitetura inspirada no simulador Anthropic CCAR-F.

**Objetivo:** Replicar fielmente o formato do exame oficial SAP C_JSD com 50 questões por tentativa (sorteadas de um banco de 450), 90 minutos, 65% de pontuação para aprovação, cobrindo 7 domínios baseados nos transcritos oficiais do Joule Studio.

---

## Histórico de Desenvolvimento

### Fase 1: Análise e Planejamento
- Análise do blueprint oficial SAP C_JSD (7 domínios, pesos, número de questões)
- Estudo da arquitetura de referência (Anthropic CCAR-F simulator)
- Definição da estrutura modular: 6 bancos de questões mapeados aos 7 domínios
- Design do sistema i18n bilíngue (PT/EN) completo

### Fase 2: Estrutura Base e Design System
**Arquivos criados:**
- `index.html` — Home page com 2 cards de certificação (Simulado 📝, Flashcards 🗂️)
- `c_jsd.html` — Página do simulado (3 telas: start, exam, results)
- `flashcards.html` — Página de estudo com flip cards
- `assets/css/style.css` — Design system completo (~1200 linhas)
  - CSS Custom Properties para theming dinâmico
  - Cores SAP (teal #0fa958, teal-light, teal-dark)
  - Breakpoints responsivos: 640px, 1024px, 1440px
  - Componentes: buttons, cards, navigator, flashcards, dialogs, toasts
  - Tema claro/escuro com persistência localStorage
  - Acessibilidade: focus-visible, ARIA labels, semantic HTML

### Fase 3: Sistema de Internacionalização (i18n)
**Arquivo: `assets/js/i18n.js`**
- Strings completas PT/EN para toda a interface
- Configuração do exame: `examConfig` (domínios, cenários, pesos, duração, passScore)
- Descrições detalhadas de 7 cenários em ambos idiomas
- Sistema `I18N.t(key, lang)` para tradução
- `I18N.apply(scope)` para tradução em lote via `data-i18n`
- Seletor de idioma no header com persistência
- Toggle tema integrado
- Toast notifications bilíngues

### Fase 4: Contextos e Metadados do Exame
**Arquivo: `assets/js/contexts.js`**
- `examPlan`: quantidade por cenário (8/8/7/8/6/8/5 = 50); `allQuestions()` junta todos os bancos de `CC_BANKS`
- `scenarioMeta`: 7 cenários com labelKey, domain, color, descriptionKey
- `domainMeta`: 7 domínios com labelKey, weight
- `buildQuestionPool(plan)` — sorteia questões por cenário entre todos os bancos e embaralha as opções
- `getScenarioDesc(scenario)` — retorna descrição localizada

### Fase 5: Motor do Exame (Exam Engine)
**Arquivo: `assets/js/engine.js`** (~680 linhas)

**Estado gerenciado:**
- `questions[]` — pool de questões da sessão
- `currentIndex` — questão atual
- `answers{}` — respostas por qid {answer: [], flagged, timeSpent}
- Timer: `startTime`, `elapsedBeforePause`, `durationMs` (90min), `timerInterval`
- `finished` flag, `examId` único

**Funcionalidades principais:**
- `renderQuestion(idx)` — renderiza questão com meta, opções, feedback visual
- `buildNavigator()` — grid 1-50 com cores por cenário, status icons
- `updateTimerDisplay()` — HH:MM:SS, warnings amarelo (≤15min) / vermelho (≤5min)
- `scoreExam()` — pontuação total + breakdown por cenário + domínio
- `showResults()` — tela final com score, status PASS/FAIL, breakdowns, review list
- `buildReviewList()` — lista filtrável com explicações, respostas certas/erradas
- Persistência LocalStorage: `saveState()`, `loadState()`, `clearState()`
- Navegação: `nextQuestion()`, `prevQuestion()`, `goToQuestion()`, `toggleFlag()`
- Atalhos teclado: ←/→ navegação, F flag, 1-4 seleção, Space next
- Confirmações modais para finish/discard/resume

### Fase 6: Bancos de Questões (13 bancos = 450 questões)
Todos seguem formato: `[question, correct, wrong1, wrong2, wrong3, explanation]` por idioma (pt/en)

| Arquivo | Domínio | Cenário | Questões |
|---------|---------|---------|----------|
| `joule-studio.js` | jouleStudio | jouleStudio | 8 |
| `agents-workflows.js` | agents + workflows | agents + workflows | 15 |
| `mcp-integration.js` | mcp | mcp | 8 |
| `ai-agent-hub.js` | aiAgentHub | aiAgentHub | 6 |
| `deployment-governance.js` | deployment | deployment | 8 |
| `best-practices.js` | bestPractices | bestPractices | 5 |
| `extra-joule-studio.js` | jouleStudio | jouleStudio | 70 |
| `extra-agents.js` | agents | agents | 75 |
| `extra-workflows.js` | workflows | workflows | 60 |
| `extra-mcp-context.js` | mcp | mcp | 55 |
| `extra-agent-hub.js` | aiAgentHub | aiAgentHub | 45 |
| `extra-deployment.js` | deployment | deployment | 55 |
| `extra-best-practices.js` | bestPractices | bestPractices | 40 |

Os bancos `extra-*` (dezembro/2026) foram escritos a partir dos documentos "O que é a plataforma SAP Business AI" (PT/EN e versão com descrições das imagens) e "Projeto joule certificate" (PT/EN). A opção correta é o índice 0, salvo quando `correct` lista várias (múltipla resposta, com "(Escolha duas.)"/"(Choose two.)"). Testes de integridade em `exam.regression.test.cjs` verificam total, ids únicos, 6 entradas por idioma, cenários válidos, índices corretos e opções sem repetição.

**Conteúdo baseado em transcritos oficiais Joule Studio:**
- Joule Studio Overview: ambiente IA SAP, no-code to pro-code
- Building AI Agents: Python padrão, LLM planning, consulta S/4HANA
- Workflows with N8n: canvas visual, natural language, Task Center
- MCP Server Integration: Model Context Protocol, protocolo aberto
- AI Agent Hub Governance: gestão centralizada, lifecycle agentes
- Deployment & Observability: runtime gerenciado, tracing, security policies
- SAP Clean Core: React/Next.js, data model, services, API calls

### Fase 7: Página Inicial (Home)
**Arquivo: `assets/js/home.js`**
- Renderiza grid de 2 certification cards
- Cards: Simulado C_JSD + Flashcards C_JSD
- Totalmente i18n via `data-i18n` keys
- Meta info: questões, tempo, passing score, idiomas

### Fase 8: Flashcards (Study Mode)
**Arquivos: `flashcards.html` + `assets/js/flashcards.js`**

**Funcionalidades:**
- Animação 3D flip CSS (preserve-3d, backface-visibility)
- Algoritmo SM-2 simplificado para repetição espaçada
  - quality ≥ 3: interval = 1 → 6 → interval × easeFactor
  - easeFactor ajustado: 2.5 base, min 1.3
  - status: new → learning (reviews < 3) → mastered (reviews ≥ 3)
- Filtros: cenário (7), status (new/learning/mastered), domínio (7)
- Grid de progresso por cenário com barras visuais %
- Controles: Previous, Flip, Next, Shuffle, Reset Progress
- Atalhos: Space/Enter flip, ←/→ navegar, F flip
- Click no card para virar (exceto botões/selects)
- Persistência LocalStorage: `cjsd-flashcards-progress`
- Rebuild automático ao trocar idioma
- Toast notifications para ações

### Fase 9: Bootstrap (removido)
`assets/js/app.js` não é mais carregado por nenhuma página. Tema, idioma e toast ficam em `i18n.js`
(evento `cjsd:langchange`); cada página inicializa o próprio script (`home.js`, `engine.js`, `flashcards.js`).

### Fase 10: Documentação e Deploy
**Arquivos criados:**
- `README.md` — Documentação completa com:
  - Visão geral, funcionalidades, arquitetura
  - Blueprint domínios (tabela)
  - Instruções execução (3 opções)
  - Checklist testes manuais
  - Deploy GitHub Pages passo a passo
  - Tecnologias, fontes, disclaimer, créditos
- `LICENSE` — MIT License
- `.gitignore` — Padrão Node/IDE/OS/Testing
- `git init` + commit inicial: `a4f0fd6`

---

## Especificações Técnicas

### Blueprint do Exame (SAP C_JSD Oficial)

| Domínio | ID | Peso | Questões | Cenário |
|---------|-----|------|----------|---------|
| Joule Studio Fundamentals | jouleStudio | 15% | 8 | Joule Studio Overview |
| AI Agents Development | agents | 25% | 12 | Building AI Agents |
| Workflows & N8n Integration | workflows | 20% | 10 | Workflows with N8n |
| MCP Servers & Integration | mcp | 15% | 8 | MCP Server Integration |
| AI Agent Hub & Governance | aiAgentHub | 10% | 5 | AI Agent Hub Governance |
| Deployment & Runtime | deployment | 10% | 5 | Deployment & Observability |
| Clean Core & Best Practices | bestPractices | 5% | 2 | SAP Clean Core Practices |
| **TOTAL** | | **100%** | **50** | |

### Configurações do Exame
- **Duração:** 90 minutos (5.400.000 ms)
- **Passing Score:** 65%
- **Questões:** 50 (single + multiple choice)
- **Idiomas:** PT-BR / EN
- **Persistência:** LocalStorage (exam state + flashcards progress)

### Estrutura de Dados — Questão
```javascript
{
  id: "bank_scenario_001",
  bank: "jouleStudio",
  scenario: "jouleStudio",
  domain: "jouleStudio",
  multi: false,  // true para "Select all that apply"
  t: {
    pt: ["Pergunta em PT", "Correta", "Errada1", "Errada2", "Errada3", "Explicação"],
    en: ["Question in EN", "Correct", "Wrong1", "Wrong2", "Wrong3", "Explanation"]
  },
  source: "Joule Studio Transcript - Section X"  // opcional
}
```

### Estrutura de Dados — Flashcard Progress (SM-2)
```javascript
{
  [cardId]: {
    status: "new" | "learning" | "mastered",
    reviews: 0,
    lastReview: timestamp,
    easeFactor: 2.5,
    interval: 0  // dias
  }
}
```

---

## Funcionalidades por Página

### index.html (Home)
- [x] Header com brand, theme toggle, language selector
- [x] Grid 2 cards: Simulado 📝 + Flashcards 🗂️
- [x] Cards com título, descrição, meta (questões/tempo, tópicos)
- [x] Footer com disclaimer
- [x] Totalmente responsivo e bilíngue

### c_jsd.html (Simulado)
**Tela Start:**
- [x] Intro com descrição do exame
- [x] Regras (single/multi choice, no penalty, 90min)
- [x] Facts panel: 50Q, 90min, 65%, PT/EN
- [x] Bank choice (full exam only)
- [x] Botões: Start / Resume / Discard (condicionais)

**Tela Exam:**
- [x] Topbar: timer (HH:MM:SS), navigator toggle
- [x] Sidebar navigator: 50 botões coloridos por cenário
- [x] Progress bar: % respondidas
- [x] Questão: número, badge cenário, descrição cenário, badge domínio
- [x] Fallback inglês quando em PT
- [x] Opções radio/checkbox com hint "Select all that apply"
- [x] Flag button (🚩/🏳️) com tooltip
- [x] Navigation: Prev / Next (Finish na última)
- [x] Finish button fixo
- [x] Atalhos teclado funcionais

**Tela Results:**
- [x] Score grande: XX% + PASSED/FAILED
- [x] Resumo: X de 50 corretas, passing 65%
- [x] Breakdown por cenário: label, % colorido, X/Y
- [x] Breakdown por domínio: label, % colorido, X/Y
- [x] Review list filtrável (All / Cenários / Domínios)
- [x] Review items: Q#, cenário, ✓/✗, flag, pergunta, opções marcadas, explicação
- [x] Print / New Exam buttons

### flashcards.html (Flashcards)
- [x] Header com stats: Total / Reviewed / Mastered
- [x] Card 3D flip: front (pergunta + meta badges) / back (resposta + explicação + meta)
- [x] Hint "Tap to flip"
- [x] Controls: Prev / Flip / Next (com SVGs)
- [x] Progress grid por cenário: label, X/Y, barra %, % mastered
- [x] Filters: Scenario dropdown, Status dropdown, Domain dropdown
- [x] Actions: Reset Progress (modal confirm), Shuffle
- [x] Empty state quando filtro não retorna cards
- [x] Atalhos teclado

---

## Testes Realizados (Checklist Manual)

### Home Page
- [x] Carrega com 2 cards visíveis
- [x] Troca PT/EN atualiza textos dos cards
- [x] Theme toggle altera cores corretamente
- [x] Links dos cards navegam para páginas corretas

### Simulado
- [x] Start screen exibe facts corretos
- [x] Start exam inicia timer 90:00
- [x] Timer conta regressivamente
- [x] Warnings: amarelo ≤15min, vermelho ≤5min
- [x] Navegação Next/Prev funciona
- [x] Navigator grid: clique vai para questão
- [x] Navigator cores por cenário corretas
- [x] Status icons: answered (check), flagged (flag), unanswered (circle)
- [x] Flag toggle funciona + navigator update
- [x] Radio (single) / Checkbox (multi) seleção
- [x] Atalhos: ←/→, F, 1-4, Space
- [x] Finish exam → Results screen
- [x] Score calculado corretamente
- [x] Breakdowns por cenário/domínio corretos
- [x] Review list mostra todas questões
- [x] Filtros review funcionam
- [x] Resposta correta marcada com ✓, errada com ✗
- [x] Explicação exibida
- [x] Resume exam restaura estado (questão atual, respostas, flags, timer)
- [x] Discard exam limpa tudo
- [x] Persistência sobrevive reload de página

### Flashcards
- [x] Card flip animação 3D suave
- [x] Front: pergunta + badges cenário/domínio/status
- [x] Back: resposta + explicação + badges
- [x] Navegação Prev/Next circular
- [x] Filtros: cenário, status, domínio funcionam independentemente
- [x] Grid progresso atualiza com filtros
- [x] Shuffle embaralha ordem
- [x] Reset progress confirma + limpa tudo
- [x] SM-2: first flip marca reviewed, status learning
- [x] Progress persiste reload
- [x] Troca idioma reconstrói cards
- [x] Atalhos: Space/Enter flip, ←/→ nav, F flip

### Internacionalização
- [x] PT/EN em todas as 3 páginas
- [x] Questões, explicações, descrições cenários bilíngues
- [x] Seletor idioma no header funciona
- [x] Persistência idioma (não implementada — usa default PT)

### Temas
- [x] Light/Dark toggle
- [x] Persistência localStorage
- [x] Detecta prefers-color-scheme inicial
- [x] Cores SAP teal mantidas em ambos temas

---

## Problemas Conhecidos / Limitações

Resolvidos na revisão de dezembro/2026:
- Idioma salvo em `localStorage` (`cjsd-lang`), com fallback para o idioma do navegador.
- Correção por conjunto (`isAnswerCorrect`), válida para múltipla escolha; opções embaralhadas por questão (`q.order`).
- `@media print` para a tela de resultados; região `aria-live` para avisos do timer e toasts.
- Filtros de revisão (todas, erradas, marcadas, em branco); "erradas" não inclui questões em branco.
- 14 questões dos bancos originais (`hub05`, `bp01`–`bp05`, `dg01`–`dg08`, `mcp08`) tinham a versão PT truncada (só pergunta e resposta correta); tradução completada.
- Flashcards com id estável (`concept.id`), progresso em `cjsd-flashcards-progress-v2` (o progresso da chave antiga não é migrado).

Ainda em aberto:
1. **Questões multi-select:** 41 das 450 usam `multi: true` (cerca de 9%); a maioria é de escolha única.
2. **`assets/js/app.js`:** arquivo legado ainda no repositório, sem uso; pode ser apagado.

---

## Próximos Passos Sugeridos

### Prioridade Alta
- [x] Persistência de idioma, correção multi-select, `@media print`, ARIA live para o timer

### Prioridade Média
- [ ] Adicionar mais questões multi-select realistas
- [x] Filtro de revisão por marcadas/erradas/em branco
- [ ] Adicionar estatísticas de tempo por questão
- [ ] Exportar resultados (JSON/PDF)

### Prioridade Baixa
- [ ] Modo "Study" no simulado (sem timer, feedback imediato)
- [ ] Questões baseadas em casos/imagens
- [ ] Integração com backend para leaderboard
- [ ] PWA manifest + service worker para offline

---

## Comandos Úteis

```bash
# Servidor local
cd C:\Users\kelvin\Desktop\C_JSD\simulador
python -m http.server 8080

# Git
git status
git add .
git commit -m "msg"
git push origin main

# Testes Playwright (se configurado)
npx playwright test

# Verificar arquivos
find . -type f ! -path "./.git/*" | sort
```

---

## Referências

- **SAP C_JSD Exam Guide:** https://learning.sap.com/learning-journeys/joule-studio-developer
- **Joule Studio Transcripts:** SAP Learning Hub / SAP Community
- **Anthropic CCAR-F Simulator:** Referência de arquitetura
- **SM-2 Algorithm:** SuperMemo (https://www.supermemo.com/en/archives1990-2015/english/ol/sm2)
- **SAP Brand Guidelines:** Teal #0fa958

---

## Autor e Licença

**Desenvolvido para a comunidade SAP** como ferramenta de estudo não oficial.

**Licença:** MIT — veja `LICENSE`

**Disclaimer:** *Simulado não oficial. Não afiliado à SAP SE. Baseado em conteúdo público do Joule Studio. Não garante aprovação no exame oficial.*

---

*Documentação gerada em 2026-12-02 — Versão 1.0.0*