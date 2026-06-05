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

This is a single-file React app (`src/App.jsx`) with no routing, no backend, and no persistence — all state is in-memory via `useState`.

**Known bugs (intentional, part of a course):**
- `amount` is stored as a string, so `reduce` over amounts uses string concatenation instead of numeric addition — totals display incorrectly.
- "Freelance Work" seed data is marked `type: "expense"` but `category: "salary"`, which is inconsistent.

**State shape:** A single `transactions` array holds all records. Each transaction has `{ id, description, amount, type, category, date }`. Filters (`filterType`, `filterCategory`) are derived client-side from this array.

**Styling:** Plain CSS in `src/App.css` and `src/index.css`. CSS classes `income-amount`, `expense-amount`, and `balance-amount` control color-coded display in both the summary cards and the transaction table.
