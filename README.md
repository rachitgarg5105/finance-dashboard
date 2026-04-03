# Finance Dashboard

A responsive **personal finance dashboard** for a simulated balance, monthly income/expenses, and spending breakdowns. Built with **Next.js 15** (App Router), **React 19**, and **TypeScript**. Data is **client-only** (mock seed + optional **localStorage**)—no API required for the demo.

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind" />
</p>

## Features

- **Overview** — Total balance, this month’s income and expenses.
- **Charts** — Balance trend (area) and spending by category (donut); change **month** for the category view.
- **Transactions** — Search, category/type filters, sort by date or amount (**INR**).
- **Roles** — **Viewer** (read-only) vs **Admin** (add/edit in a modal); simulated in the UI only.
- **Insights** — Top category, month-over-month deltas, savings rate, short copy.
- **Export** — **CSV** / **JSON** for the filtered list; dark/light theme, toasts, empty states.

---

## Tech stack

| Layer | Notes |
|--------|--------|
| Framework | Next.js 15 (App Router) |
| UI | React 19, Tailwind CSS |
| Charts | Recharts |
| State | Zustand + `persist` (localStorage) |
| Dates | date-fns |

## Getting started

Requires **Node.js 18.18+** (20 LTS recommended) and npm.

```bash
npm install
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** (or the port in the terminal). Switch **Admin** / **Viewer** and theme from the header.

```bash
npm run build   # production bundle
npm start       # run after build
npm run lint
```

## Project layout

```
src/app/                 # App Router: pages, layout, styles, not-found
src/components/finance/  # Dashboard UI
src/lib/                 # Mock data, helpers, export
src/store/               # Zustand
src/types/
```

Extended stack notes and **Vercel** steps: [`FRAMEWORK.md`](./FRAMEWORK.md).

## Deployment

Import the repo on **[Vercel](https://vercel.com)** as a **Next.js** project. No env vars needed. For a monorepo, set **Root Directory** to this app folder—see **`FRAMEWORK.md`**.

## Data notes

- **Currency:** INR (`en-IN`).
- **Balance:** Starting value in `src/lib/mockData.ts` plus net of all transactions.
- **“This month”** follows the device **calendar month** (`new Date()`).
- **Persistence:** Browser **localStorage**; clearing site data or another profile resets it.

**Scripts:** `npm run` → `dev` · `build` · `start` · `lint`. Add a **`LICENSE`** when you publish with explicit terms.
