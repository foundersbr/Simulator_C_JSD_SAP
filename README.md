# SAP C_JSD (Joule Studio Developer) Certification Simulator

Um simulador de exame completo e bilíngue (PT/EN) para a certificação **SAP Certified Associate — Joule Studio Developer (C_JSD)**, construído com arquitetura inspirada no simulador Anthropic CCAR-F.

![SAP C_JSD Simulator](https://img.shields.io/badge/SAP-C_JSD-0fa958?style=for-the-badge&logo=sap&logoColor=white)
![Status](https://img.shields.io/badge/status-complete-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)

## 📋 Visão Geral

Este projeto replica fielmente o formato do exame oficial SAP C_JSD:
- **50 questões** baseadas no conteúdo oficial dos transcritos do Joule Studio
- **90 minutos** de duração
- **Pontuação mínima para aprovação: 65%**
- **7 domínios** cobrindo todos os tópicos do exame
- **Totalmente bilíngue** (Português/Inglês)

## ✨ Funcionalidades

### 🎯 Simulado (Exam Mode)
- **Timer de 90 minutos** com avisos visuais (amarelo ≤15min, vermelho ≤5min)
- **Navegador de questões** com indicadores visuais (respondida, marcada, não respondida)
- **Questões baseadas em cenários** com contexto de domínio
- **Suporte a múltipla escolha e múltipla resposta** (com indicação "Selecione todas que se aplicam")
- **Modo revisão** após finalização com filtros por cenário/domínio
- **Persistência automática** no LocalStorage (retome onde parou)
- **Pontuação escalonada** com breakdown por cenário e domínio
- **Atalhos de teclado**: ←/→ navegação, F marcar, 1-4 selecionar opção

### 🗂️ Flashcards (Study Mode)
- **Algoritmo SM-2** de repetição espaçada
- **Animação 3D flip** suave
- **Filtros** por cenário, status (novo/aprendendo/dominado) e domínio
- **Grade de progresso** por cenário com barras visuais
- **Embaralhar cards** e **resetar progresso**
- **Atalhos de teclado**: Espaço/Enter virar, ←/→ navegar, F virar
- **Persistência** de progresso no LocalStorage

### 🌐 Internacionalização Completa
- **Português (PT-BR)** e **Inglês (EN)** em toda a interface
- Questões, explicações e descrições de cenários em ambos os idiomas
- Seletor de idioma no header com persistência

### 🎨 Design System
- **Tema claro/escuro** com CSS custom properties
- **Branding SAP** (teal #0fa958)
- **Responsivo** (mobile-first, breakpoints em 640px, 1024px, 1440px)
- **Acessibilidade** (ARIA labels, focus visible, semantic HTML)

## 🏗️ Arquitetura

```
simulador/
├── index.html              # Home page com 2 cards de certificação
├── c_jsd.html              # Página do simulado (exam engine)
├── flashcards.html         # Página de flashcards (study mode)
├── assets/
│   ├── css/
│   │   └── style.css       # Design system completo (~1200 linhas)
│   └── js/
│       ├── app.js          # Inicialização principal
│       ├── i18n.js         # Sistema i18n + config do exame
│       ├── contexts.js     # Plano do exame + metadados
│       ├── engine.js       # Motor do exame (timer, navegação, scoring)
│       ├── home.js         # Renderização cards home
│       ├── flashcards.js   # Lógica flashcards + SM-2
│       └── bank/           # 6 bancos de questões (50 total)
│           ├── joule-studio.js           # 8 questões
│           ├── agents-workflows.js       # 15 questões
│           ├── mcp-integration.js        # 8 questões
│           ├── ai-agent-hub.js           # 6 questões
│           ├── deployment-governance.js  # 8 questões
│           └── best-practices.js         # 5 questões
```

## 📚 Domínios do Exame (Blueprint SAP C_JSD)

| Domínio | Peso | Questões | Cenário |
|---------|------|----------|---------|
| Joule Studio Fundamentals | 15% | 8 | Joule Studio Overview |
| AI Agents Development | 25% | 12 | Building AI Agents |
| Workflows & N8n Integration | 20% | 10 | Workflows with N8n |
| MCP Servers & Integration | 15% | 8 | MCP Server Integration |
| AI Agent Hub & Governance | 10% | 5 | AI Agent Hub Governance |
| Deployment & Runtime | 10% | 5 | Deployment & Observability |
| Clean Core & Best Practices | 5% | 2 | SAP Clean Core Practices |

**Total: 50 questões**

## 🚀 Como Executar

### Opção 1: Servidor Local Simples
```bash
cd simulador
python -m http.server 8080
# Abra http://localhost:8080
```

### Opção 2: VS Code Live Server
1. Instale a extensão "Live Server"
2. Clique com botão direito em `index.html` → "Open with Live Server"

### Opção 3: Node.js http-server
```bash
cd simulador
npx http-server -p 8080
```

## 🧪 Testes

### Testes E2E com Playwright
```bash
# Instalar dependências
npm install @playwright/test

# Instalar navegadores
npx playwright install chromium

# Executar testes
npx playwright test test.spec.js
```

### Testes Manuais Checklist
- [ ] Home page carrega com 2 cards (Simulado 📝, Flashcards 🗂️)
- [ ] Troca de idioma PT/EN funciona em todas as páginas
- [ ] Toggle tema claro/escuro persiste no localStorage
- [ ] Simulado: inicia, timer conta regressivamente, navegação funciona
- [ ] Simulado: marca/desmarca questões, navegação por teclado
- [ ] Simulado: finaliza exame, mostra resultados com breakdown
- [ ] Simulado: modo revisão com filtros por cenário/domínio
- [ ] Simulado: resume progresso salvo ao recarregar
- [ ] Flashcards: vira card (clique/teclado), mostra resposta/explicação
- [ ] Flashcards: filtros por cenário/status/domínio funcionam
- [ ] Flashcards: progresso SM-2 persiste, grid atualiza
- [ ] Flashcards: embaralhar e resetar progresso funcionam

## 📦 Deploy no GitHub Pages

O deploy é feito automaticamente pelo GitHub Actions quando há push para a branch principal do repositório. O workflow publica os arquivos estáticos deste projeto no GitHub Pages.

- Repositório: [foundersbr/sap-c-jsd-simulator](https://github.com/foundersbr/sap-c-jsd-simulator)
- Site: https://foundersbr.github.io/sap-c-jsd-simulator/

## 🛠️ Tecnologias

- **Vanilla HTML/CSS/JS** — Zero dependências, performance máxima
- **CSS Custom Properties** — Theming dinâmico
- **LocalStorage API** — Persistência client-side
- **ES6 Modules pattern** — IIFE para encapsulamento
- **Playwright** — Testes E2E (opcional)

## 📝 Fonte das Questões

Todas as questões são baseadas nos **transcritos oficiais do Joule Studio** (disponíveis publicamente no SAP Learning e SAP Community), cobrindo:

- **Joule Studio Overview**: Ambiente de desenvolvimento IA da SAP
- **Building AI Agents**: Python padrão, LLM planning/reasoning, consulta S/4HANA
- **Workflows with N8n**: Canvas visual, geração por linguagem natural, Task Center
- **MCP Server Integration**: Model Context Protocol, protocolo aberto
- **AI Agent Hub Governance**: Gestão centralizada, lifecycle agentes
- **Deployment & Observability**: Runtime gerenciado, tracing, security policies
- **SAP Clean Core**: React/Next.js, data model, services, API calls

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'feat: adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

MIT License — veja [LICENSE](LICENSE) para detalhes.

## ⚠️ Disclaimer

> **Simulado não oficial.** Não afiliado à SAP SE. Baseado em conteúdo público do Joule Studio. Este simulado é uma ferramenta de estudo e não garante aprovação no exame oficial.

## 🙏 Créditos

- Arquitetura inspirada no **Anthropic CCAR-F Simulator**
- Questões derivadas de **transcritos oficiais SAP Joule Studio**
- Algoritmo **SM-2** para repetição espaçada (SuperMemo)
- Design system com **SAP Brand Guidelines** (teal #0fa958)

---

**Boa sorte no exame C_JSD!** 🎓

*Desenvolvido para a comunidade SAP.*

## 👋 About the author

Hi, my name is **Kelvin**. I started this project to help people who struggle to prepare for SAP certifications. I have already earned my first SAP certification, and this one, C_JSD, is currently free.

**Want to support me?** I don't need money. What I need is an **opportunity** to move abroad from Brazil and keep growing my knowledge.

I'm looking for **SAP Basis** or **Junior AI Engineer** roles in Europe: **Portugal, France, Spain, Switzerland, Germany, Italy and Austria**.

Unfortunately I don't hold European citizenship, so the company would most likely need to sponsor my visa, but I guarantee a return on that investment. Growth opportunities in Brazil are limited.

If you'd like to help, **please refer me at your company**. It would mean a lot to me!