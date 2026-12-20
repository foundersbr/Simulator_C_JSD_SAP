# SAP C_JSD (Joule Studio Developer) Certification Simulator

🇧🇷 [Leia em português](README.pt-BR.md)

A complete, bilingual (EN/PT) practice exam for the **SAP Certified Associate — Joule Studio Developer (C_JSD)** certification, with an architecture inspired by the Anthropic CCAR-F simulator.

![SAP C_JSD Simulator](https://img.shields.io/badge/SAP-C_JSD-0070F2?style=for-the-badge&logo=sap&logoColor=white)
![Status](https://img.shields.io/badge/status-complete-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)

## 👋 About the author

Hi, my name is **Kelvin**. I started this project to help people who struggle to prepare for SAP certifications. I have already earned my first SAP certification, and this one, C_JSD, is currently free.

**Want to support me?** I don't need money. What I need is an **opportunity** to move abroad from Brazil and keep growing my knowledge.

I'm looking for **SAP Basis** or **Junior AI Engineer** roles in Europe: **Portugal, France, Spain, Switzerland, Germany, Italy and Austria**.

Unfortunately I don't hold European citizenship, so the company would most likely need to sponsor my visa, but I guarantee a return on that investment. Growth opportunities in Brazil are limited.

If you'd like to help, **please refer me at your company**. It would mean a lot to me!

## 📋 Overview

This project mirrors the format of the official SAP C_JSD exam:
- **50 questions per attempt**, drawn from a bank of **450 bilingual questions** based on the official Joule Studio and SAP Business AI platform documentation
- **90 minutes** duration
- **Passing score: 65%**
- **7 domains** covering every exam topic
- **Fully bilingual** (English/Portuguese)

## ✨ Features

### 🎯 Practice exam (Exam Mode)
- **90-minute timer** with visual warnings (yellow ≤15 min, red ≤5 min)
- **Question navigator** with status indicators (answered, flagged, blank)
- **Scenario-based questions** with domain context
- **Single- and multiple-answer questions** ("Choose two.")
- **Answer options shuffled** on every attempt
- **Review mode** after finishing, with filters (all, wrong, flagged, blank)
- **Automatic saving** to LocalStorage (resume where you left off)
- **Score breakdown** by domain
- **Keyboard shortcuts**: ←/→ navigate, F flag, 1-4 select an option

### 🗂️ Flashcards (Study Mode)
- **SM-2** spaced-repetition algorithm
- Smooth **3D flip animation**
- **Filters** by scenario and status (new / learning / mastered)
- **Progress per scenario** with visual bars
- **Shuffle cards** and **reset progress**
- **Keyboard shortcuts**: Space/Enter flip, ←/→ navigate
- Progress **saved** to LocalStorage

### 🌐 Full internationalization
- **English (EN)** and **Portuguese (PT-BR)** across the whole interface
- Questions, explanations and scenario descriptions in both languages
- Language selector in the header, remembered between visits

### 🎨 Design
- **Light/dark theme** built on CSS custom properties
- **Look inspired by SAP Learning** (blue #0070F2, "72" font with Arial fallback)
- **Responsive** (breakpoints at 420px, 768px and 1024px)
- **Accessibility** (ARIA labels, visible focus, semantic HTML, reduced motion)

## 🏗️ Architecture

```
simulador/
├── index.html              # Home page
├── c_jsd.html              # Practice exam (exam engine)
├── flashcards.html         # Flashcards (study mode)
├── exam.regression.test.cjs  # Regression tests (node:test)
├── assets/
│   ├── css/
│   │   └── style.css       # Design system (light/dark tokens, responsive, print)
│   └── js/
│       ├── i18n.js         # EN/PT strings, exam config, theme and toast
│       ├── contexts.js     # Exam plan + metadata
│       ├── engine.js       # Exam engine (timer, navigation, scoring)
│       ├── home.js         # Home: stats, last attempt, blueprint
│       ├── flashcards.js   # Flashcard logic + SM-2
│       └── bank/           # 13 question banks (450 in total)
│           ├── joule-studio.js           # 8 questions
│           ├── agents-workflows.js       # 15 questions (agents + workflows)
│           ├── mcp-integration.js        # 8 questions
│           ├── ai-agent-hub.js           # 6 questions
│           ├── deployment-governance.js  # 8 questions
│           ├── best-practices.js         # 5 questions
│           ├── extra-joule-studio.js     # 70 questions (SAP Business AI platform and Joule Studio)
│           ├── extra-agents.js           # 75 questions (agent lifecycle and extensions)
│           ├── extra-workflows.js        # 60 questions (n8n, Idea Board, First Workflow)
│           ├── extra-mcp-context.js      # 55 questions (MCP, A2A and context sources)
│           ├── extra-agent-hub.js        # 45 questions (SAP AI Agent Hub and governance)
│           ├── extra-deployment.js       # 55 questions (testing, deployment and runtime)
│           └── extra-best-practices.js   # 40 questions (best practices)
```

## 📚 Exam domains

Each attempt draws a fixed number of questions per scenario (`examPlan` in `assets/js/contexts.js`) from the full bank:

| Scenario | Questions per attempt | Questions in bank |
|----------|----------------------|-------------------|
| Joule Studio Fundamentals | 8 | 78 |
| AI Agents Development | 8 | 83 |
| Workflows & N8n Integration | 7 | 67 |
| MCP Servers & Integration | 8 | 63 |
| AI Agent Hub & Governance | 6 | 51 |
| Deployment & Runtime | 8 | 63 |
| Clean Core & Best Practices | 5 | 45 |

**Total: 50 questions per attempt, from a bank of 450** (41 multiple-answer questions, "Choose two.")

## 🚀 Running locally

The site is plain static files; any local web server works.

### Option 1: Python
```bash
cd simulador
python -m http.server 8080
# Open http://localhost:8080
```

### Option 2: VS Code Live Server
1. Install the "Live Server" extension
2. Right-click `index.html` → "Open with Live Server"

### Option 3: Node.js http-server
```bash
cd simulador
npx http-server -p 8080
```

## 🧪 Tests

### Automated tests
```bash
node --test exam.regression.test.cjs
```
19 dependency-free tests: exam configuration, option shuffling and scoring, session restore, language keys, the SM-2 algorithm and question-bank integrity (450 questions, unique ids, complete EN/PT text).

### Manual checklist
- [ ] Home page loads with the exam and flashcard cards
- [ ] EN/PT language switch works on every page
- [ ] Light/dark theme toggle is remembered in localStorage
- [ ] Exam: starts, timer counts down, navigation works
- [ ] Exam: flag/unflag questions, keyboard navigation
- [ ] Exam: finishing shows results with the domain breakdown
- [ ] Exam: review mode filters work
- [ ] Exam: saved progress resumes after reload
- [ ] Flashcards: flip (click/keyboard) shows answer and explanation
- [ ] Flashcards: scenario/status filters work
- [ ] Flashcards: SM-2 progress is saved and the grid updates
- [ ] Flashcards: shuffle and reset progress work

## 📦 Deploying to GitHub Pages

1. **Push to a GitHub repository**
```bash
git init
git add .
git commit -m "feat: initial SAP C_JSD simulator"
git branch -M main
git remote add origin https://github.com/YOUR_USER/sap-c-jsd-simulator.git
git push -u origin main
```

2. **Enable GitHub Pages**
   - Settings → Pages → Source: "Deploy from a branch"
   - Branch: `main` / Folder: `/ (root)`
   - Save

3. **Open**: `https://YOUR_USER.github.io/sap-c-jsd-simulator/`

## 🛠️ Tech stack

- **Vanilla HTML/CSS/JS**: no dependencies, fast to load
- **CSS custom properties**: light/dark theming
- **LocalStorage API**: client-side persistence
- **IIFE modules**: encapsulation without a build step
- **node:test**: dependency-free regression tests

## 📝 Question sources

All questions are based on **public Joule Studio and SAP Business AI material** (SAP Learning and SAP Community), covering:

- **Joule Studio Overview**: SAP's AI development environment
- **Building AI Agents**: standard Python, LLM planning/reasoning, querying S/4HANA, agent extensions
- **Workflows with n8n**: visual canvas, natural-language generation, Task Center
- **MCP Server Integration**: Model Context Protocol, A2A, context sources
- **AI Agent Hub Governance**: centralized management, agent lifecycle
- **Deployment & Observability**: managed runtime, tracing, security policies
- **SAP Clean Core**: React/Next.js, data model, services, API calls

## 🤝 Contributing

1. Fork the project
2. Create a branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'feat: add new feature'`)
4. Push the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## 📄 License

MIT License. See [LICENSE](LICENSE) for details.

## ⚠️ Disclaimer

> **Unofficial practice exam.** Not affiliated with SAP SE. Based on public Joule Studio content. This simulator is a study tool and does not guarantee a pass on the official exam.

## 🙏 Credits

- Architecture inspired by the **Anthropic CCAR-F Simulator**
- Questions derived from **public SAP Joule Studio material**
- **SM-2** spaced-repetition algorithm (SuperMemo)
- Visual style inspired by **SAP Learning** (learning.sap.com)

---

**Good luck on the C_JSD exam!** 🎓

*Built for the SAP community.*
