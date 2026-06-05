# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install      # install dependencies
npm run dev      # start dev server at http://localhost:5173
npm run build    # production build
npm run lint     # run ESLint
npm run preview  # preview production build
```

Node.js is installed via Homebrew at `/opt/homebrew/bin/node`. If `npm` is not on PATH, use `/opt/homebrew/bin/npm`.

## Architecture

React + Vite app with no routing, no backend, and no persistence — all state is in-memory via `useState`.

**Component tree:**
- `App` — holds the `transactions` array (the only shared state) and the static `categories` constant. Passes data down; never reads filter or form state.
  - `Summary` — receives `transactions`, computes `totalIncome`, `totalExpenses`, and `balance` internally.
  - `TransactionForm` — owns its own form state (`description`, `amount`, `type`, `category`). Calls `onAdd(transaction)` prop on submit.
  - `TransactionList` — owns filter state (`filterType`, `filterCategory`). Receives `transactions` and `categories` as props; derives `filtered` locally.

**Transaction shape:** `{ id, description, amount: number, type: "income"|"expense", category, date }`. `amount` is always a number — `parseFloat` is applied on form submit.

**Styling:** Plain CSS in `src/App.css` and `src/index.css`. CSS classes `income-amount`, `expense-amount`, and `balance-amount` control color-coded display in both the summary cards and the transaction table.
