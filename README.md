# FlowBoard — AI-Powered Kanban Dashboard

A production-grade project management dashboard with AI task intelligence, drag-and-drop Kanban, real-time insights, and full dark/light theme support.

## ✦ Features

- **Kanban Board** — 5-column DnD board (Backlog → Done) with optimistic updates
- **AI Analyze** — Claude auto-sets priority, status, labels & effort for any task
- **AI Breakdown** — Decomposes a task into actionable subtasks with effort estimates
- **AI Suggest** — Recommends missing tasks based on your existing board
- **Dark / Light Theme** — Toggle with smooth transitions, persisted to localStorage
- **Insights Panel** — Sprint velocity, board status, priority mix, activity chart, overdue alerts
- **Task Modal** — Full form with subtask checklist, assignee selector, label picker

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

App runs at: http://localhost:5173

## 📁 Project Structure

```
flowboard/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                    # Entry point, providers
    ├── App.jsx                     # Root layout, state wiring
    ├── constants/
    │   └── index.js                # Columns, labels, assignees, priorities
    ├── styles/
    │   ├── themes.js               # Dark & light theme token objects
    │   └── GlobalStyles.jsx        # CSS variables injection & animations
    ├── store/
    │   ├── ThemeContext.jsx         # Theme provider + CSS variable injection
    │   └── BoardContext.jsx         # Tasks state (useReducer), board actions
    ├── hooks/
    │   ├── useToast.js             # Toast notification system
    │   └── useAI.js               # AI feature orchestration
    ├── services/
    │   └── aiService.js           # Claude API calls (prioritize/breakdown/suggest)
    ├── utils/
    │   └── index.js               # genId, fmtDate, isOverdue, clsx
    └── components/
        ├── UI/
        │   └── index.jsx          # Avatar, PriorityBadge, LabelChip, Spinner, Toast, ThemeToggle
        ├── Board/
        │   ├── Header.jsx         # App header with search, filter, theme toggle
        │   ├── KanbanColumn.jsx   # Column with drop zone
        │   └── AISuggestionsBanner.jsx
        ├── Task/
        │   ├── TaskCard.jsx       # Draggable task card
        │   └── TaskModal.jsx      # Create/edit modal with AI tools
        └── Insights/
            └── InsightsPanel.jsx  # Right sidebar analytics
```

## 🎨 Theming

Themes are defined in `src/styles/themes.js` as plain JS objects with design tokens. `ThemeContext` injects them as CSS custom properties onto `:root`, allowing smooth CSS transitions between themes.

To add a new theme, export a new token object from `themes.js` and add a toggle option in `ThemeContext`.

## 🤖 AI Integration

All AI calls go through `src/services/aiService.js` which hits `https://api.anthropic.com/v1/messages`. The API key is handled by the Claude.ai artifact proxy — no `.env` setup needed when running as an artifact. For standalone deployment, add your key to the fetch headers.
