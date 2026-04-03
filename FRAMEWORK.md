# Framework & stack

Everything in **this folder** is the **Next.js** application (App Router).

| Layer | Technology |
|-------|------------|
| **Framework** | **Next.js 15** — `src/app/`, `next.config.ts` |
| **UI** | **React 19** |
| **Language** | **TypeScript** — `tsconfig.json` |
| **Styling** | **Tailwind CSS** — `tailwind.config.ts`, `src/app/globals.css` |
| **Charts** | Recharts |
| **State** | Zustand (with `persist` for local storage) |
| **Dates** | date-fns |



## Layout (quick map)

```
nextjs-finance-dashboard/
├── src/app/              ← Next.js routes & layout
├── src/components/finance/
├── src/lib/              ← mock data, finance helpers, export
├── src/store/            ← Zustand store
├── src/types/
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

## Deploying to Vercel

This app is a standard **Next.js (App Router)** project. Vercel detects it automatically.

1. Push this folder to **GitHub**, **GitLab**, or **Bitbucket** (include `package.json` and lockfile if you use one).
2. In the [Vercel dashboard](https://vercel.com), choose **Add New → Project** and import the repository.
3. Leave **Framework Preset** as **Next.js**. Defaults are fine:
   - **Build Command:** `next build` (from `npm run build`)
   - **Output:** handled by Next.js (no static `out/` unless you add `output: 'export'`, which this project does not use).
4. **Environment variables:** none are required for the current code (data is mock + `localStorage` in the browser).
5. Deploy. The production URL will serve `/` with the finance dashboard.

**Monorepo:** If this app lives in a subfolder, set **Root Directory** in the Vercel project settings to that folder (e.g. `finance-dashboard`).

**CLI (optional):** `npm i -g vercel` then run `vercel` in the project root and follow the prompts.
