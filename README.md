# Finance Tracker

A personal finance tracking app built as a hands-on exploration of **AI-assisted development with Claude Code**. Started from a broken React starter (intentional bugs, no UI polish, minimal features) and iteratively improved using Claude as a pair programmer.

![React](https://img.shields.io/badge/React-19-61dafb?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646cff?style=flat&logo=vite)
![Recharts](https://img.shields.io/badge/Recharts-3-22b5bf?style=flat)

## Features

- **Income & expense tracking** — add, categorize, and delete transactions
- **Live summary** — total income, expenses, and balance with color-coded display
- **Spending chart** — bar chart breakdown of expenses by category (recharts)
- **Filter panel** — filter transactions by type and category
- **Dark hi-tech UI** — high-contrast design with CSS variable token system, custom monospace data font, and glow accents

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | React 19 + Vite 7 |
| Visualization | Recharts 3 |
| Styling | Plain CSS with CSS custom properties |
| State | In-memory `useState` (no backend) |
| Fonts | Rajdhani + Share Tech Mono (Google Fonts) |

## Getting Started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
npm run lint       # ESLint
```

## What Was Built With Claude Code

This project was developed iteratively with [Claude Code](https://claude.ai/code), Anthropic's AI coding CLI. The workflow covered:

- **Bug triage** — identified and fixed three critical data bugs via an independent code-review agent: incorrect transaction type in seed data, negative balance rendering with wrong sign position, and stale closure in state updaters
- **Feature development** — added a recharts spending chart using live documentation fetched via the context7 MCP server
- **UI redesign** — full CSS overhaul from a plain Vite scaffold to a dark, high-contrast interface using a CSS variable design token system
- **Component refactoring** — split a monolithic `App.jsx` into focused components (`TransactionForm`, `TransactionList`, `SpendingChart`, `Summary`)
- **Verification** — used Playwright headless browser screenshots to confirm visual changes before committing

The entire development history is preserved in git — each commit represents a discrete AI-assisted task.

## Project Structure

```
src/
├── App.jsx              # root — holds transactions state
├── Summary.jsx          # income / expense / balance cards
├── TransactionForm.jsx  # controlled form, owns its own state
├── TransactionList.jsx  # filter + table, derives filtered list
├── SpendingChart.jsx    # recharts bar chart, expense categories
├── App.css              # design token system + all component styles
└── index.css            # global reset + body background
```

## License

MIT
