# SAP C_JSD (Joule Studio Developer) Certification Simulator

🇬🇧 [Read in English](README.md)

Um simulador de exame completo e bilíngue (PT/EN) para a certificação **SAP Certified Associate — Joule Studio Developer (C_JSD)**, construído com arquitetura inspirada no simulador Anthropic CCAR-F.

![SAP C_JSD Simulator](https://img.shields.io/badge/SAP-C_JSD-0fa958?style=for-the-badge&logo=sap&logoColor=white)
![Status](https://img.shields.io/badge/status-complete-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)

## 👋 Sobre o autor

Olá, me chamo **Kelvin**. Iniciei este projeto para ajudar quem tem dificuldade em se preparar para as certificações SAP. Já conquistei minha primeira certificação SAP, e esta, a C_JSD, está gratuita.

**Quer me apoiar?** Não preciso de dinheiro, e sim de uma **oportunidade** para sair do Brasil e expandir meu conhecimento.

Procuro vagas de **SAP Basis** ou **Engenheiro de IA Júnior** na Europa: **Portugal, França, Espanha, Suíça, Alemanha, Itália e Áustria**.

Infelizmente não tenho cidadania europeia, então provavelmente a empresa precisará patrocinar meu visto, mas garanto retorno financeiro. As oportunidades de crescimento no Brasil são poucas.

Se quiser me ajudar, **me indique na sua empresa**. Isso me ajudaria muito!

## 📋 Visão Geral

Este projeto replica fielmente o formato do exame oficial SAP C_JSD:
- **50 questões por simulado**, sorteadas de um banco de **450 questões** bilíngues baseadas na documentação oficial do Joule Studio e da plataforma SAP Business AI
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
- **Visual inspirado no SAP Learning** (azul #0070F2, fonte 72 com fallback Arial)
- **Responsivo** (breakpoints em 420px, 768px e 1024px)
- **Acessibilidade** (ARIA labels, focus visible, semantic HTML)

## 🏗️ Arquitetura

```
simulador/
├── index.html              # Home page com 2 cards de certificação
├── c_jsd.html              # Página do simulado (exam engine)
├── flashcards.html         # Página de flashcards (study mode)
├── assets/
│   ├── css/
│   │   └── style.css       # Design system (tokens claro/escuro, responsivo, print)
│   └── js/
│       ├── i18n.js         # i18n PT/EN, config do exame, tema e toast
│       ├── contexts.js     # Plano do exame + metadados
│       ├── engine.js       # Motor do exame (timer, navegação, scoring)
│       ├── home.js         # Home: estatísticas, última tentativa, blueprint
│       ├── flashcards.js   # Lógica flashcards + SM-2
│       └── bank/           # 13 bancos de questões (450 no total)
│           ├── joule-studio.js           # 8 questões
│           ├── agents-workflows.js       # 15 questões (agents + workflows)
│           ├── mcp-integration.js        # 8 questões
│           ├── ai-agent-hub.js           # 6 questões
│           ├── deployment-governance.js  # 8 questões
│           ├── best-practices.js         # 5 questões
│           ├── extra-joule-studio.js     # 70 questões (plataforma SAP Business AI e Joule Studio)
│           ├── extra-agents.js           # 75 questões (ciclo de vida e extensões de agentes)
│           ├── extra-workflows.js        # 60 questões (n8n, Idea Board, First Workflow)
│           ├── extra-mcp-context.js      # 55 questões (MCP, A2A e fontes de contexto)
│           ├── extra-agent-hub.js        # 45 questões (SAP AI Agent Hub e governança)
│           ├── extra-deployment.js       # 55 questões (testes, implantação e runtime)
│           └── extra-best-practices.js   # 40 questões (boas práticas)
```

## 📚 Domínios do Exame (Blueprint SAP C_JSD)

O simulado sorteia, a cada tentativa, uma quantidade fixa de questões por cenário (`examPlan` em `assets/js/contexts.js`) entre todas as questões do banco:

| Cenário | Questões por simulado | Questões no banco |
|---------|----------------------|-------------------|
| Joule Studio Fundamentals | 8 | 78 |
| AI Agents Development | 8 | 83 |
| Workflows & N8n Integration | 7 | 67 |
| MCP Servers & Integration | 8 | 63 |
| AI Agent Hub & Governance | 6 | 51 |
| Deployment & Runtime | 8 | 63 |
| Clean Core & Best Practices | 5 | 45 |

**Total: 50 questões por simulado, de um banco de 450** (41 de múltipla resposta, "Escolha duas")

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

### Testes automatizados
```bash
node --test exam.regression.test.cjs
```
São 19 testes, sem dependências: configuração do exame, embaralhamento e correção das opções, restauração de sessão, chaves de idioma, algoritmo SM-2 e integridade do banco (450 questões, ids únicos, PT/EN completos).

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

1. **Push para repositório GitHub**
```bash
git init
git add .
git commit -m "feat: initial SAP C_JSD simulator"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/sap-c-jsd-simulator.git
git push -u origin main
```

2. **Ativar GitHub Pages**
   - Settings → Pages → Source: "Deploy from a branch"
   - Branch: `main` / Folder: `/ (root)`
   - Save

3. **Acessar**: `https://SEU_USUARIO.github.io/sap-c-jsd-simulator/`

## 🛠️ Tecnologias

- **Vanilla HTML/CSS/JS** — Zero dependências, performance máxima
- **CSS Custom Properties** — Theming dinâmico
- **LocalStorage API** — Persistência client-side
- **ES6 Modules pattern** — IIFE para encapsulamento
- **node:test** — Testes de regressão sem dependências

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
- Visual inspirado no **SAP Learning** (learning.sap.com)

---

**Boa sorte no exame C_JSD!** 🎓

*Desenvolvido para a comunidade SAP.*