"use client";

import dynamic from "next/dynamic";

const FinanceDashboard = dynamic(
  () => import("@/components/finance/FinanceDashboard"),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-600 dark:bg-slate-950 dark:text-slate-400">
        Loading dashboard…
      </div>
    ),
  }
);

/** Client-only wrapper so `ssr: false` is valid (not allowed in Server Components). */
export default function FinanceDashboardLoader() {
  return <FinanceDashboard />;
}

