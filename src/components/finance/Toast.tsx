"use client";

import { useEffect } from "react";
import { useFinanceStore } from "@/store/useFinanceStore";

export default function Toast() {
  const toast = useFinanceStore((s) => s.toast);
  const clearToast = useFinanceStore((s) => s.clearToast);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => {
      clearToast();
    }, 2500);
    return () => window.clearTimeout(id);
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center sm:justify-end sm:px-6">
      <div className="pointer-events-auto flex max-w-xs items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-lg shadow-slate-900/10 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 sm:mr-4">
        <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
        <p>{toast.message}</p>
      </div>
    </div>
  );
}

