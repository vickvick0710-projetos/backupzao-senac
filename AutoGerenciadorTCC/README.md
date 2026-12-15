# 🚀 AutoGerenciadorTCC (MVP v1.0)
> **Ferramenta de autogerenciamento inteligente para estudantes de ADS que trabalham, estudam e desenvolvem o TCC em tempo fragmentado.**

---

## 📌 Visão Geral do MVP
O **AutoGerenciadorTCC** foi desenhado para resolver o maior inimigo do estudante que trabalha: o **atrito de recomeço** (*"onde foi que eu parei?"*) e a **paralisia de decisão** (*"tenho só 30 minutos livres agora, o que eu faço?"*).

A aplicação funciona como um **Copiloto Pessoal** que ajuda a estruturar, fragmentar e acompanhar o desenvolvimento do TCC (equilibrando a escrita da monografia/relatório técnico e o desenvolvimento prático do software/MVP).

---

## 🎯 Funcionalidades Principais do MVP

### 1. Wizard de Configuração em 3 Passos (Você no Comando)
- **Passo 1 (TCC & Prazo):** Definição do título/tema do TCC, data limite de depósito e chave opcional do Google Gemini.
- **Passo 2 (Rotina Real Livre):** Cadastro dos seus blocos de horários livres reais na semana (almoço, noite livre, sábado) com cálculo automático da carga horária semanal útil.
- **Passo 3 (Grandes Entregas):** Cadastro das entregas centrais de Escrita e Prática com suas estimativas em dias ou horas.

### 2. Menu de Navegação Integrado
- **💬 Copiloto (Chat Inteligente):**
  - IA orientadora treinada para sugerir micro-ações de 15 a 45 minutos.
  - Botões de atalho rápido: *"O que fazer hoje?"*, *"Tenho 30 min agora"*, *"Como fragmentar minhas telas do Figma?"*.
  - Respostas práticas em Markdown com dicas para os primeiros 5 minutos de foco.
- **📋 Entregas & Tarefas:**
  - Lista das grandes entregas cadastradas com barra de progresso visual.
  - Botão **"Dividir em 15m"** com IA para fragmentar qualquer entrega ampla em 3 micro-passos sequenciais.
  - Checklists para marcar o que já foi concluído.
- **⏰ Grade Semanal:**
  - Painel visual dos seus horários livres (Segunda a Domingo).
  - Cálculo de dedicação semanal.
- **⚡ Foco Rápido & Timer:**
  - Cronômetro de foco embutido.
  - **Handover Rápido (10s):** Salva o que foi feito e o próximo passo imediato sem burocracia, alimentando o card *"Onde você parou"*.

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia |
| :--- | :--- |
| **Interface / Frontend** | React 19 + Vite 6 + Tailwind CSS |
| **Ícones & UX** | Lucide React |
| **Inteligência Artificial** | Google Gemini 1.5 Flash API (com fallback local inteligente) |
| **Armazenamento** | `localStorage` reativo (persistência no navegador) |
| **Mobile & PWA** | PWA Manifest (`manifest.json`) + Service Worker (`sw.js`) |

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- Node.js instalado (v18 ou superior).

### Passo a Passo
1. Clone ou acesse a pasta do projeto:
   ```bash
   cd AutoGerenciadorTCC
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Acesse no navegador:
   ```
   http://localhost:3000/
   ```

### Gerar Pacote de Produção
Para compilar a aplicação otimizada para deploy (Vercel, Netlify, Firebase Hosting ou GitHub Pages):
```bash
npm run build
```
Os arquivos finais para publicação serão gerados na pasta `/dist`.

---

## 📂 Estrutura de Arquivos

```text
AutoGerenciadorTCC/
├── public/
│   ├── manifest.json       # Manifesto PWA para instalação no celular
│   └── sw.js               # Service Worker para Push e suporte offline
├── src/
│   ├── components/
│   │   ├── SetupWizard.jsx         # Tela 1: Wizard em 3 passos
│   │   ├── Navbar.jsx              # Menu de navegação superior e responsivo
│   │   ├── CopilotChat.jsx         # Tela 2: Chat Copiloto inteligente
│   │   ├── CompanionSummary.jsx    # Card lateral (Onde parei + Entregas)
│   │   ├── DeliverablesBoard.jsx   # Aba de Entregas, Checklists e Fragmentação
│   │   ├── RoutineManager.jsx      # Aba de Grade Semanal
│   │   └── FocusModal.jsx          # Timer de Foco com Handover de 10s
│   ├── services/
│   │   └── geminiService.js        # Integração com API Google Gemini Flash
│   ├── App.jsx                     # Componente raiz e gerenciador de estado
│   └── main.jsx                    # Ponto de entrada React
├── package.json
└── tailwind.config.js
```

---

*Desenvolvido para apoiar a jornada de TCC em Análise e Desenvolvimento de Sistemas (IFBA - Santo Antônio de Jesus).*
